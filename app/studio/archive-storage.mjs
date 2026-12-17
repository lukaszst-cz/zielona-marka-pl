import { createHash, randomUUID } from "node:crypto";
import { Buffer } from "node:buffer";

const REPO='lukaszst-cz/zielona-marka-archiwum-projektow';
const BASE='https://api.github.com/repos/'+REPO;
const STATE='rejestr/dane.json';
const MB=1024*1024;
const sha256=b=>createHash('sha256').update(b).digest('hex');
const json=b=>JSON.stringify(b,null,2)+'\n';
const categories=['01-stan-wyjsciowy','02-propozycja','03-korespondencja','04-wspolpraca','05-realizacja'];
const aliases={smb:'smb-jedrzejuk',pianka:'piankaelectro'};
const folder=id=>Object.hasOwn(aliases,id)?aliases[id]:id;
const fail=(status,message,archiveCode)=>Object.assign(new Error(message),{status,archiveCode});
const validId=s=>typeof s==='string'&&/^[a-zA-Z0-9_-]{1,100}$/.test(s)&&!['__proto__','constructor','prototype'].includes(s);
const str=(s,max=10000)=>typeof s==='string'&&s.length<=max;
const safeName=s=>s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-zA-Z0-9._-]/g,'_').replace(/^\.+/,'').slice(0,120)||'plik';
export function validate(data){
  if(!data||!Array.isArray(data.projects)||data.projects.length<1||data.projects.length>500||!str(data.revision,64)||!/^[a-f0-9]{40}$/.test(data.revision))throw fail(400,'Nieprawidłowy rejestr.');
  const ids=new Set(), folders=new Set();
  for(const p of data.projects){
    if(!p||!validId(p.id)||ids.has(p.id)||!str(p.name,300)||!p.name.trim()||!p.phases||!Array.isArray(p.history))throw fail(400,'Nieprawidłowa karta firmy.');
    if(folders.has(folder(p.id)))throw fail(400,'Powielony katalog firmy.');
    ids.add(p.id);folders.add(folder(p.id));
    if(p.history.some(h=>!h||!str(h.date,100)||!str(h.text,20000)))throw fail(400,'Nieprawidłowa historia firmy.');
    for(const k of ['a','b','c']){
      const s=p.phases[k];
      if(!s||!Array.isArray(s.images))throw fail(400,'Nieprawidłowy etap.');
      for(const i of s.images)if(!i||!str(i.data,48*MB)||!/^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(i.data))throw fail(400,'Nieprawidłowy obraz.');
    }
  }
  if(Buffer.byteLength(JSON.stringify(data.projects))>60*MB)throw fail(413,'Rejestr przekracza 60 MB.');
  if(data.evidence){
    const e=data.evidence;
    if(!ids.has(e.projectId)||!categories.includes(e.category)||!str(e.name,250)||!e.name.trim()||!str(e.note,2000)||!str(e.date,10)||!/^(\d{4}-\d{2}-\d{2})?$/.test(e.date))throw fail(400,'Nieprawidłowe metadane pliku.');
    if(e.category==='03-korespondencja'){
      if(e.base64!==undefined||!/^[a-f0-9]{64}$/.test(e.sha256||'')||!Number.isSafeInteger(e.size)||e.size<1)throw fail(400,'Korespondencja: dozwolona tylko suma i metadane.');
    }else{
      if(/\.(eml|msg|mbox|pst|ost|pem|key|env)$/i.test(e.name)||/(^|[.])env([.]|$)/i.test(e.name))throw fail(400,'Plik poufny lub klucz: przechowuj poza repozytorium.');
      if(!str(e.base64,48*MB)||!/^[A-Za-z0-9+/]+={0,2}$/.test(e.base64))throw fail(400,'Nieprawidłowy plik.');
      const bytes=Buffer.from(e.base64,'base64');
      if(!bytes.length||bytes.length>35*MB||bytes.toString('base64')!==e.base64)throw fail(400,'Nieprawidłowy rozmiar lub kodowanie pliku.');
    }
  }
  return data;
}
export function archivePlan(data,recordedAt=new Date().toISOString(),id=randomUUID(),previous=[]){
  validate(data);
  const next=new Map(data.projects.map(p=>[p.id,p]));
  for(const old of previous){
    const current=next.get(old.id);
    if(!current)throw fail(409,'Nie można usunąć istniejącej karty firmy.');
    const counts=new Map();
    for(const entry of current.history){const key=JSON.stringify([entry.date,entry.text]);counts.set(key,(counts.get(key)||0)+1);}
    for(const entry of old.history){const key=JSON.stringify([entry.date,entry.text]);const count=counts.get(key)||0;if(!count)throw fail(409,'Zmiana usunęłaby wcześniejszą historię firmy.');counts.set(key,count-1);}
  }
  const state=json({version:1,projects:data.projects});
  const event={version:1,id,recordedAt,previousCommit:data.revision,statePath:STATE,stateSha256:sha256(state)};
  const entries=[{path:STATE,bytes:Buffer.from(state)}];
  const old=new Map(previous.map(p=>[p.id,JSON.stringify(p)]));
  event.projects=data.projects.filter(p=>old.get(p.id)!==JSON.stringify(p)).map(p=>({id:p.id,cardSha256:sha256(JSON.stringify(p))}));
  if(data.evidence){
    const e=data.evidence;
    const directory='projekty/'+folder(e.projectId)+'/'+e.category+'/'+id;
    const bytes=e.category==='03-korespondencja'?null:Buffer.from(e.base64,'base64');
    const path=bytes?directory+'/plik/'+safeName(e.name):null;
    event.evidence={projectId:e.projectId,category:e.category,originalName:e.name,declaredDate:e.date||null,note:e.note,size:bytes?bytes.length:e.size,sha256:bytes?sha256(bytes):e.sha256,path,verification:bytes?'sha256-server':'sha256-client-only'};
    if(bytes)entries.push({path,bytes});
    entries.push({path:directory+'/metadane.json',bytes:Buffer.from(json(event.evidence))});
  }
  for(const p of event.projects)entries.push({path:'projekty/'+folder(p.id)+'/historia-zdarzen/'+id+'.json',bytes:Buffer.from(json({recordedAt,cardSha256:p.cardSha256,stateSha256:event.stateSha256,eventPath:'archiwum/zdarzenia/'+id+'.json'}))});
  entries.push({path:'archiwum/zdarzenia/'+id+'.json',bytes:Buffer.from(json(event))});
  return {entries,event};
}
export function patchPage(html,client){
  const save=/async function save\(\)\{try\{await dbPut\(projects\);[^\n]+\n/;
  const init=/\(async\(\)=>\{try\{db=await openDB\(\);[^\n]+\n/;
  if(!save.test(html)||!init.test(html)||!html.includes('</script></body></html>'))throw Error('Kod rejestru zmienił się; sprawdź integrację.');
  const guards=['function route(){','incoming.forEach(p=>map.set(p.id,p))'];
  if(!guards.every(x=>html.includes(x))||!html.includes('(${im.date}, ${im.kind}).`});await save();renderDetail()})}'))throw Error('Kod importu lub zrzutów zmienił się; sprawdź integrację.');
  return html.replace(save,()=> 'async function save(evidence){return archiveSave(evidence)}\n')
    .replace(init,()=>client+'\narchiveStart();\n')
    .replace('function route(){','function route(){if(!archiveReady)return;')
    .replace('incoming.forEach(p=>map.set(p.id,p))','incoming.forEach(p=>map.set(p.id,mergeArchiveImport(map.get(p.id),p)))')
    .replace('Zastąpić ich lokalne wersje? Pozostałe firmy pozostaną bez zmian.','Zaktualizować dane tych kart? Dotychczasowa historia oraz zrzuty pozostaną zachowane. Pozostałe firmy pozostaną bez zmian.')
    .replace('Zapis lokalny. Aby zachować dane wraz ze zrzutami, regularnie eksportuj kopię JSON. Nie udostępniaj jej publicznie.','Zapis do prywatnego GitHub. Każda zatwierdzona zmiana tworzy commit. Kopie JSON przechowuj bezpiecznie.')
    .replace('Plik pozostanie w lokalnej bazie, bez przesyłania na serwer. Kolejne zrzuty nie nadpisują poprzednich.','Plik zostanie zapisany w prywatnym repozytorium. Kolejne zrzuty nie nadpisują poprzednich.')
    .replace('Usunąć ten zrzut z lokalnej karty? Zachowaj wcześniej kopię.','Ukryć zrzut w bieżącej karcie? Poprzedni zapis pozostanie w historii Git.')
    .replace('Usunięto zrzut z lokalnej karty.','Ukryto zrzut w bieżącej karcie.')
    .replace('(${im.date}, ${im.kind}).`});await save();renderDetail()})}', '(${im.date}, ${im.kind}).`});await save({projectId:p.id,category:({a:"01-stan-wyjsciowy",b:"02-propozycja",c:"05-realizacja"})[k],name:file.name,date:im.date,note:im.kind+" | "+im.device+" | "+im.url,base64:data.slice(data.indexOf(",")+1)});renderDetail()})}');
}
export function github(token,fetcher=(url,options)=>globalThis.fetch(url,options)){
  const request=async(path,method='GET',body,raw=false,missing=false)=>{
    const stage=path===''?'REPO':path.startsWith('/git/ref')?'REF':path.startsWith('/contents/rejestr/index.html')?'PAGE':path.startsWith('/contents/backend/client.js')?'CLIENT':path.startsWith('/contents/'+STATE)?'STATE':'WRITE';
    const started=Date.now();
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),60000);
    let res;
    try {
      res=await fetcher(BASE+path,{method,headers:{Authorization:'Bearer '+token.trim(),Accept:raw?'application/vnd.github.raw+json':'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28','User-Agent':'studio-archive','Content-Type':'application/json'},body:body===undefined?undefined:JSON.stringify(body),redirect:'manual',signal:controller.signal});
      console.info('studio-archive github',{method,stage,status:res.status,durationMs:Date.now()-started});
      if(missing&&res.status===404)return null;
      if(!res.ok)throw fail([409,422].includes(res.status)?409:502,'GitHub odrzucił operację (HTTP '+res.status+'). Sprawdź dostęp i odśwież rejestr.','GH_'+stage+'_'+res.status);
      try {
        return await (raw?res.text():res.json());
      } catch {
        throw fail(502,'Nie udało się odczytać odpowiedzi GitHub.','GH_'+stage+'_BODY');
      }
    } catch(error) {
      if(error?.archiveCode)throw error;
      const kind=controller.signal.aborted?'TIMEOUT':'TRANSPORT';
      console.error('studio-archive github transport',{method,stage,kind,durationMs:Date.now()-started});
      throw fail(502,'Nie udało się połączyć z GitHub.','GH_'+stage+'_'+kind);
    } finally {
      clearTimeout(timer);
    }
  };
  const head=async()=>{const r=await request('/git/ref/heads/main');return r.object.sha};
  const check=async()=>{const r=await request('');if(r.private!==true||r.full_name!==REPO)throw fail(403,'Repozytorium musi pozostać prywatne.','ARCHIVE_REPO_PRIVATE');};
  return {
    async page(){await check();const revision=await head();const [html,client]=await Promise.all([request('/contents/rejestr/index.html?ref='+revision,'GET',undefined,true),request('/contents/backend/client.js?ref='+revision,'GET',undefined,true)]);try{return patchPage(html,client);}catch{throw fail(502,'Niezgodny format interfejsu rejestru.','ARCHIVE_TEMPLATE');}},
    async load(){await check();const revision=await head();const raw=await request('/contents/'+STATE+'?ref='+revision,'GET',undefined,true,true);let projects=null;if(raw!==null){try{projects=JSON.parse(raw).projects;validate({revision,projects});}catch{throw fail(502,'Nieprawidłowy format zapisanego rejestru.','ARCHIVE_STATE');}}return {revision,projects};},
    async save(data){
      validate(data);await check();const parent=await head();
      if(parent!==data.revision)throw fail(409,'Repozytorium zmieniło się od otwarcia. Odśwież stronę przed ponownym zapisem.');
      const raw=await request('/contents/'+STATE+'?ref='+parent,'GET',undefined,true,true);
      const previous=raw===null?[]:JSON.parse(raw).projects;
      if(!Array.isArray(previous))throw fail(409,'Nieprawidłowy zapis poprzedniej wersji.');
      const plan=archivePlan(data,undefined,undefined,previous);
      const commit=await request('/git/commits/'+parent);
      const tree=[];
      for(const entry of plan.entries){
        const blob=await request('/git/blobs','POST',{encoding:'base64',content:entry.bytes.toString('base64')});
        tree.push({path:entry.path,mode:'100644',type:'blob',sha:blob.sha});
      }
      const nextTree=await request('/git/trees','POST',{base_tree:commit.tree.sha,tree});
      const next=await request('/git/commits','POST',{message:data.evidence?'Archiwizuj materiał projektu':'Aktualizuj rejestr projektów',tree:nextTree.sha,parents:[parent]});
      await request('/git/refs/heads/main','PATCH',{sha:next.sha,force:false});
      return {revision:next.sha,event:plan.event};
    }
  };
}
