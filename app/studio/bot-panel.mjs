import {campaignSpam, opportunities, searchReport, prospects} from "../bots.mjs";

export function mountBots(root, data, restore, create) {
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
  add(root,"p","Nowe zapytania z nazwą firmy Google i frazą „Read the news and” w treści: "+matches.length+". Sprawdzisz je w zakładce Zapytania. Zapytania trafiają do kwarantanny dopiero po włączeniu trybu quarantine na serwerze; do tego czasu wzorzec jest tylko obserwowany.");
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
  add(root,"h2","Firmy z ClientFindera");
  const link=add(root,"a","Pobierz leads.csv z WebControl");
  link.href="https://webcontrol.webcontrol-cloudflare.workers.dev/api/leads.csv";
  link.target="_blank";
  link.rel="noopener noreferrer";
  add(root,"p","Wczytaj eksport po zalogowaniu do WebControl. Pomijam nazwy obecne w CRM. Zapis kontaktu odświeży panel i wyczyści szkice. Nie wysyła wiadomości. To kontakty do ręcznej weryfikacji: zanim napiszesz do firmy z materiałem ofertowym, sprawdź podstawę prawną kontaktu (zgoda lub uzasadniony interes przy kontakcie służbowym).");
  const upload=add(root,"input");
  upload.type="file";
  upload.accept=".csv";
  upload.style.maxWidth="100%";
  upload.setAttribute("aria-label","Firmy z WebControl");
  const preview=add(root,"div");
  upload.onchange=async()=>{
    preview.replaceChildren();
    const file=upload.files[0];
    if(!file) return;
    try{
      if(file.size>3000000) throw Error("Limit pliku to 3 MB.");
      const list=prospects(await file.text(),data.leads);
      add(preview,"p","Nowe firmy: "+list.length);
      for(const x of list){
        const row=card(preview,x.company+" · "+x.priority+" · "+(x.score||"brak oceny"));
        add(row,"p",x.url+" · "+x.email+" · "+x.phone);
        add(row,"p",x.issues);
        if(x.pitch) add(row,"p",x.pitch);
        const form=add(row,"form");
        const fields={company:x.company,name:x.company,email:x.email,phone:x.phone,
          nextAction:("Zweryfikuj możliwość kontaktu · "+x.url+" · "+x.issues).slice(0,500)};
        for(const [name,value] of Object.entries(fields)){
          const field=add(form,"input");
          Object.assign(field,{type:"hidden",name,value});
        }
        const save=add(form,"button","Dodaj do CRM","button");
        form.onsubmit=async event=>{
          event.preventDefault();
          save.disabled=true;
          try{await create("lead",form);}
          catch{add(row,"p","Sprawdź połączenie i stan CRM.");}
          finally{save.disabled=false;}
        };
      }
    }catch(error){preview.textContent=error.message;}
  };
  add(root,"span","SEO","section-no");
  add(root,"h2","Szanse w Google (import ręczny)");
  const live=add(root,"a","Dane na żywo z Search Console, propozycje title/meta i linkowanie: panel WebControl");
  live.href="https://webcontrol.webcontrol-cloudflare.workers.dev/";
  live.target="_blank";
  live.rel="noopener noreferrer";
  add(root,"p","WebControl jest głównym źródłem danych SEO (połączony z Search Console, śledzi pozycje i mierzy efekt zmian). Ten import to tryb zapasowy do szybkiego przeglądu pliku bez logowania. Wczytaj CSV z tabeli Zapytania lub Strony w Search Console. Plik pozostaje w przeglądarce. Filtr obejmuje min. 30 wyświetleń, pozycje 11–20 lub pierwszą dziesiątkę z CTR poniżej 3%.");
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