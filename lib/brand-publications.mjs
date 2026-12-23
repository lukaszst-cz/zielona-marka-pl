const root='https://zielona-marka.pl';
const allowedSlugs=new Set(['test-formularza','kontakt-z-telefonu','porzadek-realizacji','przekazanie-strony','crm-bez-chaosu','zdjecia-na-www','aktualizacja-oferty','druk-i-www']);
const response=(body,status=200)=>Response.json(body,{status,headers:{'cache-control':'no-store'}});
async function equalSecret(a,b) {
  const digest=async s=>new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)));
  const x=await digest(a),y=await digest(b);let diff=0;
  for(let i=0;i<x.length;i++)diff|=x[i]^y[i];return diff===0;
}
async function smallJson(request) {
  const reader=request.body?.getReader();
  if(!reader) throw Error('missing body');
  const chunks=[];let total=0;
  try {
    while(true){const {done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>48000)throw Error('too large');chunks.push(value);}
  } finally {await reader.cancel().catch(()=>{});}
  const bytes=new Uint8Array(total);let offset=0;
  for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length;}
  return JSON.parse(new TextDecoder().decode(bytes));
}
function sourceUrl(value){
  try{const u=new URL(value);return u.origin===root&&!u.username&&!u.password&&!u.search&&!u.hash?u.href:null;}catch{return null;}
}
export async function publishBrandArticle(request,env){
  if(typeof env.BRAND_PUBLISH_TOKEN!=='string'||env.BRAND_PUBLISH_TOKEN.length<32||!env.DB)return response({error:'Not configured'},503);
  const auth=request.headers.get('authorization')||'';
  if(auth.length>1024||!await equalSecret(auth,'Bearer '+env.BRAND_PUBLISH_TOKEN))return response({error:'Unauthorized'},401);
  if(!request.headers.get('content-type')?.toLowerCase().startsWith('application/json'))return response({error:'Expected JSON'},415);
  let p;try{p=await smallJson(request);}catch{return response({error:'Invalid body'},400);}
  if(!p||typeof p.id!=='string'||p.id.length>200||!allowedSlugs.has(p.slug)||!p.id.endsWith(':'+p.slug+':blog')||request.headers.get('idempotency-key')!==p.id||
    typeof p.title!=='string'||p.title.trim().length<8||p.title.length>180||typeof p.body!=='string'||p.body.length<40||p.body.length>12000||!sourceUrl(p.evidence_url))return response({error:'Invalid article'},400);
  const values=[p.id,p.slug,p.title.trim(),p.body.trim(),sourceUrl(p.evidence_url)];
  try {
    await env.DB.prepare('INSERT OR IGNORE INTO brand_blog_publications(id,slug,title,body,evidence_url,published_at) VALUES(?,?,?,?,?,?)').bind(...values,new Date().toISOString()).run();
    const row=await env.DB.prepare('SELECT * FROM brand_blog_publications WHERE id=?').bind(p.id).first();
    if(!row||[row.id,row.slug,row.title,row.body,row.evidence_url].some((v,i)=>v!==values[i])) return response({error:'Publication identifier or slug already used'},409);
    return response({published:true,id:row.id,url:root+'/poradnik/'+row.slug});
  }catch{return response({error:'Storage unavailable'},503);}
}
export async function getBrandArticle(db,slug){
  if(!allowedSlugs.has(slug)||!db)return null;
  try{return await db.prepare('SELECT slug,title,body,evidence_url,published_at FROM brand_blog_publications WHERE slug=?').bind(slug).first();}catch{return null;}
}
export async function listBrandArticles(db){
  if(!db)return [];
  try{return (await db.prepare('SELECT slug,title,published_at FROM brand_blog_publications ORDER BY published_at DESC LIMIT 100').all()).results||[];}catch{return [];}
}
