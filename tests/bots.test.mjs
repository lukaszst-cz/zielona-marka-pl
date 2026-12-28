import test from "node:test";
import assert from "node:assert/strict";
import {campaignSpam, opportunities, searchReport, prospects} from "../app/bots.mjs";

test("kampania wymaga dwóch sygnałów",()=>{
 assert.ok(campaignSpam(" GOOGLE ","READ THE NEWS AND earn"));
 assert.ok(!campaignSpam("Google","Poproszę o wycenę"));
 assert.ok(!campaignSpam("ABC","Read the news and more"));
});
test("priorytety pomijają kwarantannę, kampanię i zamknięte zapytania",()=>{
 const row={company:"ABC",status:"Nowe",message:"Sklep",id:2};
 const list=opportunities([row,{...row,status:"Kwarantanna"},{...row,status:"Zamknięte"},
 {...row,company:"google",message:"Read the news and more"},{...row,id:1,message:"Wycena CRM Marki"}]);
 assert.deepEqual(list.map(x=>x.id),[1,2]);
 assert.match(list[0].draft,/CRM/);
});
test("Search Console obsługuje przecinki i polskie liczby",()=>{
 assert.equal(searchReport('Top queries,Clicks,Impressions,CTR,Position\n"abc, def",1,100,1%,5\na,30,100,30%,2')[0].label,"abc, def");
 assert.equal(searchReport("Zapytania;Kliknięcia;Wyświetlenia;CTR;Pozycja\nabc;3;100;3%;11,2")[0].position,11.2);
 assert.throws(()=>searchReport("a,b,c"));
});
test("import ClientFindera pomija duplikaty i zachowuje wielowierszowe szkice",()=>{
 const csv='\uFEFFid,nazwa,url,email,telefon,priorytet,punkty,cms,adres,problemy,wiadomosc_ofertowa\r\n1,"A, B",,,,A,75,,,,"tekst\nkolejny"\r\n2,Firma,,,,B,45,,,,';
 const list=prospects(csv,[{company:"firma"}]);
 assert.equal(list.length,1);
 assert.equal(list[0].pitch,"tekst\nkolejny");
 assert.throws(()=>prospects("nieznany",[]));
});