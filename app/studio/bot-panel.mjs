import {campaignSpam, opportunities, searchReport} from "../bots.mjs";

export function mountBots(root, data, restore) {
  root.replaceChildren();
  root.style.cssText="display:grid;grid-template-columns:minmax(0,1fr);gap:18px;overflow-wrap:anywhere";
  function add(parent,tag,text="",className="") {
    const node=document.createElement(tag);
    node.textContent=text;
    node.className=className;
    parent.append(node);
    return node;
  }
  function card(parent,title) {
    const item=add(parent,"details");
    item.style.cssText="padding:14px 0;border-bottom:1px solid #879a8a66";
    add(item,"summary",title).style.cursor="pointer";
    return item;
  }
  const held=data.inquiries.filter(x=>x.status==="Kwarantanna");
  const matches=data.inquiries.filter(x=>x.status==="Nowe" && campaignSpam(x.company,x.message));
  add(root,"span","OCHRONA FORMULARZA","section-no");
  add(root,"h2","Kwarantanna · "+held.length);
  add(root,"p","Nowe zapytania z nazwą firmy Google i frazą „Read the news and” w treści: "+matches.length+". Sprawdzisz je w zakładce Zapytania.");
  for(const x of held){
    const row=card(root,"#"+x.id+" · "+x.name+" · "+x.email);
    add(row,"p",campaignSpam(x.company,x.message)?"Wzorzec kampanii „Read the news”":"Przeniesiono do kwarantanny");
    add(row,"p",x.message).style.whiteSpace="pre-wrap";
    add(row,"button","Przywróć do zapytań bez wysyłki","button").onclick=async()=>{
      try{await restore(x.id);}catch{add(row,"p","Błąd połączenia. Odśwież panel.");}
    };
  }
  const queue=opportunities(data.inquiries);
  add(root,"span","SPRZEDAŻ","section-no");
  add(root,"h2","Do odpowiedzi · "+queue.length);
  add(root,"p","Kolejność według treści nowych zapytań. Sprawdź szkic przed użyciem. Zmiany w szkicu są tymczasowe.");
  for(const x of queue){
    const row=card(root,x.points+" pkt · "+(x.company||x.name)+" · "+x.topic+" · #"+x.id);
    add(row,"p",x.reasons || "Brak dodatkowych sygnałów");
    add(row,"p",x.message).style.whiteSpace="pre-wrap";
    const area=add(row,"textarea");
    area.setAttribute("aria-label","Szkic odpowiedzi nr "+x.id);
    area.style.cssText="width:100%;box-sizing:border-box;font:inherit;padding:12px";
    area.rows=9;
    area.value=x.draft;
    const copy=add(row,"button","Kopiuj szkic","button");
    copy.onclick=async()=>{
      try{await navigator.clipboard.writeText(area.value);copy.textContent="Skopiowano";}
      catch{area.select();copy.textContent="Skopiuj zaznaczony tekst ręcznie";}
    };
  }
  add(root,"span","SEO","section-no");
  add(root,"h2","Szanse w Google");
  add(root,"p","Wczytaj CSV z tabeli Zapytania lub Strony w Search Console. Plik pozostaje w przeglądarce. Filtr obejmuje min. 30 wyświetleń, pozycje 11–20 lub pierwszą dziesiątkę z CTR poniżej 3%.");
  const input=add(root,"input");
  input.type="file";
  input.accept=".csv,.tsv";
  input.style.maxWidth="100%";
  input.setAttribute("aria-label","Eksport Search Console");
  const output=add(root,"div");
  output.setAttribute("aria-live","polite");
  input.onchange=async()=>{
    output.replaceChildren();
    const file=input.files[0];
    if(!file) return;
    if(file.size>3000000){output.textContent="Limit pliku to 3 MB.";return;}
    try{
      const results=searchReport(await file.text());
      add(output,"p","Wyniki: "+results.length+". Pokazano do 50 pozycji według liczby wyświetleń.");
      for(const x of results.slice(0,50)){
        add(output,"h3",x.label);
        add(output,"p",x.views+" wyświetleń · poz. "+x.position+" · CTR "+(100*x.ctr).toFixed(1)+"%");
        add(output,"p",x.action);
      }
    }catch(error){output.textContent=error.message;}
  };
}