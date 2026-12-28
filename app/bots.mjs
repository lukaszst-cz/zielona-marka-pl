export function campaignSpam(company, message) {
  return /^google$/i.test(company.trim()) &&
    /\bread\s+the\s+news\s+and\b/i.test(message.normalize("NFKC"));
}

export function opportunities(rows) {
  return rows.filter(x => x.status === "Nowe" && !campaignSpam(x.company,x.message))
    .map(x => {
      const topics = [
        [/rezerwac/i,"system rezerwacji","Jakie usługi i terminy mają być dostępne online?"],
        [/sklep|płatno|platno/i,"sklep internetowy","Ile produktów ma być dostępnych w dniu uruchomienia?"],
        [/crm/i,"CRM","Jakie etapy obsługi klienta powinien obejmować system?"],
        [/pozycjon|seo/i,"pozycjonowanie","Na jakich miejscowościach i usługach najbardziej Państwu zależy?"],
        [/formularz(e|y)|formularza/i,"formularze","Gdzie mają trafiać zgłoszenia i kto będzie je obsługiwał?"]
      ];
      const [,topic,question] = topics.find(([pattern])=>pattern.test(x.message)) ||
        [null,"projekt strony","Jakie zadanie ma spełniać strona?"];
      const signals = [
        [40,/wycen|ofert|koszt|ile zapłac/i.test(x.message),"pytanie o cenę"],
        [25,/termin.{0,8}\d|do końca|piln/i.test(x.message),"termin"],
        [20,!!x.budget && /\d/.test(x.budget),"budżet"],
        [15,/\b(Marki|Ząbki|Kobyłka|Wołomin|Radzymin)\b/i.test(x.message),"lokalnie"]
      ].filter(([,match])=>match);
      return { ...x, topic, points:signals.reduce((n,[v])=>n+v,0),
        reasons:signals.map(s=>s[2]).join(", "),
        draft:"Dzień dobry,\n\ndziękuję za zapytanie o "+topic+". "+question+
          " Czy mają Państwo przykłady rozwiązań, które się sprawdzają? Na tej podstawie przygotuję zakres prac i wycenę.\n\nPozdrawiam\nŁukasz\nhttps://zielona-marka.pl/" };
    }).sort((a,b)=>b.points-a.points || b.id-a.id);
}

// Eksport tabeli zapytań z Search Console, kolumny w kolejności Google.
export function searchReport(source) {
  const [header,...lines] = source.trim().split(/\r?\n/);
  const sep = header.includes("\t") ? "\t" : header.includes(";") ? ";" : ",";
  if (!/klikni|clicks/i.test(header) || !/pozyc|position/i.test(header) ||
      !/zapyt|quer|stron|pages/i.test(header)) throw Error("Wybierz tabelę Zapytania lub Strony z Search Console.");
  const results = [];
  for (const line of lines) {
    if (!line.trim()) continue;
    const fields = [""];
    let quoted = false;
    for (let i=0;i<line.length;i++) {
      const c=line[i];
      if(c==='"' && quoted && line[i+1]==='"'){fields[fields.length-1]+=c;i++;}
      else if(c==='"') quoted=!quoted;
      else if(c===sep && !quoted) fields.push("");
      else fields[fields.length-1]+=c;
    }
    const [label,clicks,views,,position] = fields;
    const n=Number(views), k=Number(clicks), p=Number(position?.replace(",","."));
    if(quoted || fields.length!==5 || !label || !clicks || !Number.isInteger(n) || !Number.isInteger(k) ||
       k<0 || k>n || !Number.isFinite(p) || p<=0) throw Error("Sprawdź dane w wierszu "+(results.length+2)+".");
    results.push({label,views:n,position:p,ctr:n?k/n:0,
      action:p>10?"Sprawdź treść i linkowanie wewnętrzne":"Porównaj tytuł i opis z intencją zapytania"});
  }
  return results.filter(x=>x.views>=30 && x.position<=20 && (x.position>10 || x.ctr<0.03))
    .sort((a,b)=>b.views-a.views);
}
export function prospects(csv, leads) {
  const rows=[];
  let row=[], value="", quoted=false;
  for(let i=0;i<csv.length;i++){
    const c=csv[i];
    if(c==='"' && quoted && csv[i+1]==='"'){value+=c;i++;}
    else if(c==='"') quoted=!quoted;
    else if(!quoted && c===","){row.push(value);value="";}
    else if(!quoted && c==="\n"){rows.push([...row,value.trim()]);value="";row=[];}
    else value+=c;
  }
  if(value || row.length) rows.push([...row,value]);
  if(quoted || rows.shift()?.join(",").trim()!=="id,nazwa,url,email,telefon,priorytet,punkty,cms,adres,problemy,wiadomosc_ofertowa")
    throw Error("Wybierz plik leads.csv z WebControl.");
  const seen=new Set(leads.map(x=>x.company.trim().toLowerCase()));
  const found=[];
  for(const columns of rows){
    if(columns.length===1 && !columns[0]) continue;
    if(columns.length!==11) throw Error("Niepełny wiersz w leads.csv.");
    const [,company,url,email,phone,priority,score,,,issues,pitch]=columns;
    const key=company.trim().toLowerCase();
    if(!key || seen.has(key)) continue;
    seen.add(key);
    found.push({company,url,email,phone,priority,score,issues,pitch});
  }
  return found;
}