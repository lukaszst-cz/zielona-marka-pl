"use client";

import { mountBots } from "./bot-panel.mjs";
import Link from "../SafeLink";
import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";

type Lead = { id:number; name:string; company:string; email:string; value:number; stage:string; nextAction:string; dueDate:string|null; source:string };
type Project = { id:number; title:string; clientName:string; clientEmail:string; clientCompany:string; clientAddress:string; clientNip:string; type:string; description:string; scope:string; nextStep:string; clientNote:string; imageUrl:string; status:string; price:number; deadline:string|null; startDate:string|null; progress:number; published:boolean; websiteUrl:string; publicCode:string; contractStatus:string; contractNumber:string; providerName:string; providerAddress:string; providerNip:string };
type Task = { id:number; title:string; projectId:number|null; status:string; priority:string; dueDate:string|null };
type Inquiry = { notificationState?:string; id:number; name:string; email:string; company:string; budget:string; message:string; status:string; createdAt:string };
type Data = { leads:Lead[]; projects:Project[]; tasks:Task[]; inquiries:Inquiry[] };
const empty:Data = { leads:[], projects:[], tasks:[], inquiries:[] };
const tabs = [["pulpit","Pulpit"],["zapytania","Zapytania"],["boty","Boty"],["sprzedaz","Sprzedaż"],["projekty","Projekty"],["zadania","Zadania"]];
const leadStages = ["Nowy kontakt","Brief","Oferta","Decyzja","Realizacja","Zakończony","Utracony"];
const projectStages = ["Planowanie","Treści","Projekt graficzny","Wdrożenie","Testy","Opublikowany","Opieka"];

export default function StudioClient({ ownerEmail }:{ ownerEmail:string }) {
  const [data,setData] = useState<Data>(empty);
  const [tab,setTab] = useState("pulpit");
  const [loading,setLoading] = useState(true);
  const [loadError,setLoadError] = useState(false);
  const [refreshError,setRefreshError] = useState(false);
  const [notice,setNotice] = useState("");
  const loadedOnce = useRef(false);
  const load = useCallback(async(silent=false)=>{
    if(!silent && !loadedOnce.current) setLoading(true);
    try {
      const res=await fetch("/api/studio",{cache:"no-store"});
      if(!res.ok) throw new Error("studio request failed");
      setData(await res.json());
      loadedOnce.current = true;
      setLoadError(false);
      setRefreshError(false);
    } catch {
      if(silent || loadedOnce.current) setRefreshError(true);
      else setLoadError(true);
    } finally {
      if(!silent) setLoading(false);
    }
  },[]);
  useEffect(()=>{
    void load();
    const refresh = () => { if(document.visibilityState === "visible") void load(true); };
    const timer = window.setInterval(refresh, 60_000);
    document.addEventListener("visibilitychange", refresh);
    return () => { window.clearInterval(timer); document.removeEventListener("visibilitychange", refresh); };
  },[load]);
  const kpi = useMemo(()=>({ pipeline:data.leads.filter(x=>!["Zakończony","Utracony"].includes(x.stage)).reduce((s,x)=>s+x.value,0), active:data.projects.filter(x=>!["Opublikowany","Opieka"].includes(x.status)).length, newInquiries:data.inquiries.filter(x=>x.status==="Nowe").length, urgent:data.tasks.filter(x=>x.status!=="Gotowe"&&x.priority==="Pilne").length }),[data]);
  async function create(entity:string, form:HTMLFormElement){ const payload=Object.fromEntries(new FormData(form)); const res=await fetch("/api/studio",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({entity,...payload,published:payload.published==="on"})}); if(res.ok){form.reset();flash("Zapisano");await load()} else flash("Nie udało się zapisać"); }
  async function addQaTasks(project:Project){
    const tasks = [
      "QA: sprawdź stronę na telefonie i komputerze",
      "QA: sprawdź formularze, e-mail i komunikaty błędów",
      "QA: sprawdź linki, meta dane i indeksowanie",
      "QA: sprawdź szybkość oraz podstawową dostępność",
      "Przygotuj przekazanie, instrukcję i kopię końcową",
    ];
    const results = await Promise.all(tasks.map(title => fetch("/api/studio", {
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({entity:"task",title,projectId:project.id,priority:"Wysoki"}),
    })));
    if(results.every(result => result.ok)){flash("Dodano checklistę QA");await load()}else flash("Nie udało się dodać całej checklisty");
  }
  async function patch(entity:string,id:number,changes:Record<string,unknown>){ const res=await fetch(`/api/studio/${entity}/${id}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(changes)}); if(res.ok){flash("Zaktualizowano");await load()} else {flash("Nie udało się zapisać zmiany")} }
  async function remove(entity:string,id:number){ if(!confirm("Usunąć ten rekord?"))return; const res=await fetch(`/api/studio/${entity}/${id}`,{method:"DELETE"}); if(res.ok){flash("Usunięto");await load()} }
  function flash(text:string){setNotice(text);setTimeout(()=>setNotice(""),1800)}
  if(loading) return <main className="studio-loading">Ładuję zaplecze marki Zielona Marka…</main>;
  if(loadError) return <main className="studio-loading" role="alert"><div><p>Nie udało się pobrać danych zaplecza. To nie oznacza, że skrzynka jest pusta.</p><button className="button" type="button" onClick={()=>void load()}>Spróbuj ponownie</button></div></main>;
  return <main className="studio-app studio-admin zm-public">
    <aside className="studio-sidebar"><div className="studio-panel-name"><span className="section-no">PRYWATNE ZAPLECZE</span><strong>Panel administratora</strong></div><nav>{tabs.map(([id,label])=><button key={id} className={tab===id?"active":""} onClick={()=>setTab(id)}><span>{id==="pulpit"?"⌂":id==="zapytania"?"↗":id==="sprzedaz"?"◎":id==="projekty"?"▦":"✓"}</span>{label}{id==="zapytania"&&kpi.newInquiries>0?<b>{kpi.newInquiries}</b>:null}</button>)}<Link className="studio-archive-nav" href="/studio/archiwum"><span aria-hidden="true">▤</span>Archiwum projektów</Link></nav><div className="studio-account"><small>Zalogowany administrator</small><span>{ownerEmail}</span><form method="post" action="/api/studio/session"><input type="hidden" name="_action" value="logout"/><button type="submit">Wyloguj</button></form></div></aside>
    <div className="studio-content"><header><div><span className="section-no">ZAPLECZE OPERACYJNE</span><h1>{tabs.find(x=>x[0]===tab)?.[1]}</h1></div><div className="studio-header-links"><button type="button" onClick={()=>void load()}>Odśwież dane ↻</button><a href="/studio/archiwum">Archiwum projektów ↗</a><a href="/umowa-przykladowa">Wzór umowy ↗</a><a href="/">Podgląd strony ↗</a></div></header>{refreshError&&<div className="studio-refresh-error" role="status">Nie udało się odświeżyć danych. Pokazuję ostatnio pobraną wersję. <button type="button" onClick={()=>void load()}>Spróbuj ponownie</button></div>}{notice&&<div className="toast">{notice}</div>}
      {tab==="boty"&&<Bots data={data} create={create} patch={patch}/>}
      {tab==="pulpit"&&<Dashboard data={data} kpi={kpi} setTab={setTab}/>} 
      {tab==="zapytania"&&<Inquiries rows={data.inquiries.filter(x=>x.status!=="Kwarantanna")} patch={patch} remove={remove}/>} 
      {tab==="sprzedaz"&&<Leads rows={data.leads} create={create} patch={patch} remove={remove}/>} 
      {tab==="projekty"&&<Projects rows={data.projects} create={create} patch={patch} remove={remove} addQaTasks={addQaTasks}/>}
      {tab==="zadania"&&<Tasks rows={data.tasks} projects={data.projects} create={create} patch={patch} remove={remove}/>} 
    </div>
  </main>;
}

function Dashboard({data,kpi,setTab}:{data:Data;kpi:{pipeline:number;active:number;newInquiries:number;urgent:number};setTab:(x:string)=>void}){return <><section className="admin-kpis"><article><span>Pipeline sprzedaży</span><b>{kpi.pipeline.toLocaleString("pl-PL")} zł</b><small>{data.leads.length} kontaktów</small></article><article><span>Aktywne projekty</span><b>{kpi.active}</b><small>{data.projects.filter(x=>x.published).length} w portfolio</small></article><article><span>Nowe zapytania</span><b>{kpi.newInquiries}</b><button onClick={()=>setTab("zapytania")}>Otwórz skrzynkę →</button></article><article><span>Pilne zadania</span><b>{kpi.urgent}</b><button onClick={()=>setTab("zadania")}>Zobacz zadania →</button></article></section><section className="admin-two"><div className="admin-card"><div className="admin-head"><div><span className="section-no">TERAZ</span><h2>Projekty w toku</h2></div><button onClick={()=>setTab("projekty")}>Wszystkie</button></div>{data.projects.filter(x=>!["Opublikowany","Opieka"].includes(x.status)).slice(0,5).map(x=><div className="dash-row" key={x.id}><div><b>{x.title}</b><small>{x.clientName} · {x.status}</small></div><div className="mini-progress"><i style={{width:`${x.progress}%`}}/></div><strong>{x.progress}%</strong></div>)}{!data.projects.length&&<Empty text="Dodaj pierwszy projekt w zakładce Projekty."/>}</div><div className="admin-card"><div className="admin-head"><div><span className="section-no">NAJBLIŻSZE</span><h2>Zadania i terminy</h2></div></div>{data.tasks.filter(x=>x.status!=="Gotowe").slice(0,6).map(x=><div className="dash-row" key={x.id}><span className={`priority ${x.priority.toLowerCase()}`}>{x.priority}</span><div><b>{x.title}</b><small>{x.dueDate||"Bez terminu"}</small></div></div>)}{!data.tasks.length&&<Empty text="Dodaj pierwsze zadanie."/>}</div></section><Workflow setTab={setTab}/></>}

function Workflow({setTab}:{setTab:(tab:string)=>void}){const steps=[["01","Odbierz brief","Zapytanie ze strony lub kontakt ręczny trafia do skrzynki.","zapytania"],["02","Zapisz szansę","Dodaj wartość, następny krok i termin w sprzedaży.","sprzedaz"],["03","Zarejestruj projekt","Nadaj kod klienta, zakres, termin i status umowy.","projekty"],["04","Dopilnuj QA","Dodaj gotową checklistę przed przekazaniem projektu.","zadania"]] as const;return <section className="admin-card studio-workflow"><div className="admin-head"><div><span className="section-no">JAK PRACOWAĆ W STUDIO</span><h2>Jeden prosty obieg zlecenia.</h2></div></div><div>{steps.map(([number,title,description,tab])=><button key={number} onClick={()=>setTab(tab)}><b>{number}</b><span><strong>{title}</strong><small>{description}</small></span><i>↗</i></button>)}</div><p>Nie dodawaj danych klientów do GitHuba ani do portfolio bez ich zgody. Publiczny kod statusu pokazuje wyłącznie jeden projekt.</p></section>}

function Inquiries({rows,patch,remove}:{rows:Inquiry[];patch:Function;remove:Function}){return <section className="admin-card"><div className="admin-head"><div><span className="section-no">SKRZYNKA ZE STRONY</span><h2>Zapytania klientów</h2></div></div><div className="inquiry-grid">{rows.map(x=><article key={x.id} className={x.status==="Nowe"?"new":""}><div className="inquiry-top"><div><b>{x.name}{x.company?` · ${x.company}`:""}</b><a href={`mailto:${x.email}`}>{x.email}</a></div><select value={x.status} onChange={e=>patch("inquiry",x.id,{status:e.target.value})}><option>Nowe</option><option>Kwarantanna</option><option>W kontakcie</option><option>Zamknięte</option></select></div><p>{x.message}</p><p role="status"><b>Powiadomienie e-mail: </b>{x.notificationState==="sent"?"przyjęte przez serwer pocztowy":x.notificationState==="pending"?"oczekuje na potwierdzenie, sprawdź pocztę przed ponowieniem":x.notificationState==="failed"?"brak potwierdzenia, sprawdź pocztę i obsłuż zgłoszenie z panelu":"brak historycznego potwierdzenia w rejestrze"}</p><footer><span>Budżet: {x.budget||"nie podano"}</span><span>{new Date(x.createdAt).toLocaleDateString("pl-PL")}</span><button onClick={()=>remove("inquiry",x.id)}>Usuń</button></footer></article>)}{!rows.length&&<Empty text="Nowe formularze ze strony pojawią się tutaj."/>}</div></section>}

function Leads({rows,create,patch,remove}:{rows:Lead[];create:Function;patch:Function;remove:Function}){return <><FormCard title="Dodaj kontakt sprzedażowy"><form onSubmit={e=>{e.preventDefault();create("lead",e.currentTarget)}} className="admin-form"><label>Imię<input name="name" required/></label><label>Firma<input name="company" required/></label><label>E-mail<input name="email" type="email"/></label><label>Wartość<input name="value" type="number" min="0"/></label><label>Następny krok<input name="nextAction" defaultValue="Skontaktować się"/></label><label>Termin<input name="dueDate" type="date"/></label><button className="button">Dodaj kontakt <span>+</span></button></form></FormCard><section className="admin-card"><div className="admin-table"><div className="admin-table-head"><span>Klient</span><span>Wartość</span><span>Etap</span><span>Następny krok</span><span/></div>{rows.map(x=><div className="admin-table-row" key={x.id}><div><b>{x.company}</b><small>{x.name} · {x.email}</small></div><strong>{x.value.toLocaleString("pl-PL")} zł</strong><select value={x.stage} onChange={e=>patch("lead",x.id,{stage:e.target.value})}>{leadStages.map(s=><option key={s}>{s}</option>)}</select><input value={x.nextAction} onChange={e=>patch("lead",x.id,{nextAction:e.target.value})}/><button className="icon-button" onClick={()=>remove("lead",x.id)}>×</button></div>)}</div></section></>}

function Projects({rows,create,patch,remove,addQaTasks}:{rows:Project[];create:Function;patch:Function;remove:Function;addQaTasks:(project:Project)=>Promise<void>}){return <><FormCard title="Dodaj projekt lub realizację"><form onSubmit={e=>{e.preventDefault();create("project",e.currentTarget)}} className="admin-form project-form"><label>Nazwa projektu<input name="title" required/></label><label>Osoba kontaktowa<input name="clientName" required/></label><label>E-mail klienta<input name="clientEmail" type="email"/></label><label>Firma klienta<input name="clientCompany"/></label><label>Rodzaj<select name="type"><option>Strona firmowa</option><option>Landing page</option><option>Portfolio</option><option>WordPress</option><option>Panel klienta</option><option>Dashboard KPI</option><option>Automatyzacja procesu</option></select></label><label>Wartość netto<input name="price" type="number" min="0"/></label><label>Start<input name="startDate" type="date"/></label><label>Termin<input name="deadline" type="date"/></label><label className="wide">Zakres do umowy<textarea name="scope" rows={3} required/></label><label>Następny krok<input name="nextStep" defaultValue="Ustalenie kolejnego etapu"/></label><label className="publish-check"><input name="published" type="checkbox"/> Pokaż w portfolio</label><button className="button">Zarejestruj i nadaj kod <span>+</span></button></form></FormCard><div className="project-admin-grid">{rows.map(x=><article className="project-admin-card" key={x.id}><div className="project-admin-top"><span>{x.type}</span><label><input type="checkbox" checked={x.published} onChange={e=>patch("project",x.id,{published:e.target.checked})}/> Portfolio</label></div><h3>{x.title}</h3><p>{x.clientCompany||x.clientName} · {x.price.toLocaleString("pl-PL")} zł</p><div className="project-access"><small>KOD KLIENTA</small><b>{x.publicCode||"kod po migracji"}</b>{x.publicCode&&<a href={`/status/${x.publicCode}`} target="_blank">Otwórz widok klienta ↗</a>}</div><div className="project-controls"><select value={x.status} onChange={e=>patch("project",x.id,{status:e.target.value})}>{projectStages.map(s=><option key={s}>{s}</option>)}</select><label>Postęp: {x.progress}%<input type="range" min="0" max="100" step="5" value={x.progress} onChange={e=>patch("project",x.id,{progress:Number(e.target.value)})}/></label><label>Następny krok<input defaultValue={x.nextStep} onBlur={e=>patch("project",x.id,{nextStep:e.target.value})}/></label><label>Informacja dla klienta<textarea defaultValue={x.clientNote} onBlur={e=>patch("project",x.id,{clientNote:e.target.value})}/></label><label>Status umowy<select value={x.contractStatus} onChange={e=>patch("project",x.id,{contractStatus:e.target.value})}><option>Szkic</option><option>Wysłana</option><option>Podpisana</option><option>Wymaga zmian</option></select></label></div><details className="contract-settings"><summary>Dane umowy i klienta</summary><label>Firma klienta<input defaultValue={x.clientCompany} onBlur={e=>patch("project",x.id,{clientCompany:e.target.value})}/></label><label>Adres klienta<input defaultValue={x.clientAddress} onBlur={e=>patch("project",x.id,{clientAddress:e.target.value})}/></label><label>NIP klienta<input defaultValue={x.clientNip} onBlur={e=>patch("project",x.id,{clientNip:e.target.value})}/></label><label>E-mail klienta<input defaultValue={x.clientEmail} onBlur={e=>patch("project",x.id,{clientEmail:e.target.value})}/></label><label>Dane wykonawcy<input defaultValue={x.providerName} onBlur={e=>patch("project",x.id,{providerName:e.target.value})}/></label><label>Adres wykonawcy<input defaultValue={x.providerAddress} onBlur={e=>patch("project",x.id,{providerAddress:e.target.value})}/></label><label>NIP wykonawcy<input defaultValue={x.providerNip} onBlur={e=>patch("project",x.id,{providerNip:e.target.value})}/></label><label>Zakres<textarea defaultValue={x.scope} onBlur={e=>patch("project",x.id,{scope:e.target.value})}/></label></details><footer><button className="qa-template" onClick={()=>addQaTasks(x)}>Dodaj checklistę QA</button>{x.publicCode?<a href={`/status/${x.publicCode}/umowa`} target="_blank">Umowa {x.contractNumber||""} ↗</a>:<span>Brak kodu</span>}<button onClick={()=>remove("project",x.id)}>Usuń</button></footer></article>)}{!rows.length&&<Empty text="Dodaj pierwszy projekt, a kod klienta powstanie automatycznie."/>}</div></>}

function Tasks({rows,projects,create,patch,remove}:{rows:Task[];projects:Project[];create:Function;patch:Function;remove:Function}){return <><FormCard title="Dodaj zadanie"><form onSubmit={e=>{e.preventDefault();create("task",e.currentTarget)}} className="admin-form"><label className="wide">Zadanie<input name="title" required/></label><label>Projekt<select name="projectId"><option value="">Bez projektu</option>{projects.map(x=><option key={x.id} value={x.id}>{x.title}</option>)}</select></label><label>Priorytet<select name="priority"><option>Normalny</option><option>Wysoki</option><option>Pilne</option></select></label><label>Termin<input name="dueDate" type="date"/></label><button className="button">Dodaj zadanie <span>+</span></button></form></FormCard><section className="admin-card task-list">{rows.map(x=><article key={x.id}><button className={`task-check ${x.status==="Gotowe"?"done":""}`} onClick={()=>patch("task",x.id,{status:x.status==="Gotowe"?"Do zrobienia":"Gotowe"})}>✓</button><div><b>{x.title}</b><small>{projects.find(p=>p.id===x.projectId)?.title||"Bez projektu"} · {x.dueDate||"bez terminu"}</small></div><span className={`priority ${x.priority.toLowerCase()}`}>{x.priority}</span><select value={x.status} onChange={e=>patch("task",x.id,{status:e.target.value})}><option>Do zrobienia</option><option>W toku</option><option>Gotowe</option></select><button className="icon-button" onClick={()=>remove("task",x.id)}>×</button></article>)}{!rows.length&&<Empty text="Dodaj zadania do realizacji."/>}</section></>}

function FormCard({title,children}:{title:string;children:React.ReactNode}){return <section className="admin-card form-card"><div className="admin-head"><div><span className="section-no">NOWY REKORD</span><h2>{title}</h2></div></div>{children}</section>}
function Empty({text}:{text:string}){return <div className="admin-empty"><span>○</span><p>{text}</p></div>}

function Bots({data,patch,create}:{data:Data;patch:Function;create:Function}) {
  const root = useRef<HTMLDivElement>(null);
  const latest = useRef({patch,create});
  useEffect(()=>{latest.current={patch,create};},[patch,create]);
  useEffect(()=>{
    if (root.current) mountBots(root.current, data, (id:number)=>latest.current.patch("inquiry",id,{status:"Nowe"}),
      (entity:string,form:HTMLFormElement)=>latest.current.create(entity,form));
  },[data]);
  return <div ref={root} className="admin-card" />;
}
