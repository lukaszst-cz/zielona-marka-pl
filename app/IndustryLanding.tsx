import Link from "./SafeLink";
import LeadFlowDemo from "./LeadFlowDemo";
import WorkflowPreview from "./WorkflowPreview";
import RelatedServices from "./RelatedServices";
import { GuideFaq } from "./GuideElements";
import { QuickWhatsApp, SiteFooter, SiteHeader } from "./SiteChrome";

type Variant = "auto" | "home" | "beauty";

const data = {
  auto: {
    eyebrow: "STRONY DLA WARSZTATÓW I DETAILINGU",
    title: "Klient opisuje auto i usterkę. Ty dostajesz konkretne zgłoszenie.",
    lead: "Strona warsztatu może zebrać markę i model pojazdu, objawy, zdjęcia oraz oczekiwany termin jeszcze przed pierwszym telefonem.",
    outcomes: ["mniej niepełnych pytań o cenę", "zdjęcia i dane auta przy zgłoszeniu", "czytelna oferta usług i obszar działania", "telefon, formularz i Google w jednej ścieżce"],
    related: "Warsztaty mechaniczne, detailing, wulkanizacja, klimatyzacja, blacharstwo, lakiernictwo, serwisy motocykli i pomoc drogowa.",
  },
  home: {
    eyebrow: "STRONY DLA WYKONAWCÓW I INSTALATORÓW",
    title: "Lokalizacja, zakres prac i zdjęcia przed pierwszą wyceną.",
    lead: "Klient przekazuje informacje, których naprawdę potrzebujesz: rodzaj zlecenia, pilność, miejsce, oczekiwany termin i zdjęcia.",
    outcomes: ["mniej wielokrotnego dopytywania", "lepsza wstępna kwalifikacja zleceń", "widoczny obszar dojazdu", "porządek w zapytaniach z Google i Facebooka"],
    related: "Hydraulicy, elektrycy, klimatyzacja, pompy ciepła, remonty, serwis AGD, dachy, elewacje, ogrodzenia, brukarstwo i meble na wymiar.",
  },
  beauty: {
    eyebrow: "STRONY DLA BEAUTY I USŁUG NA TERMIN",
    title: "Od znalezienia usługi do rezerwacji bez szukania informacji.",
    lead: "Klient poznaje zabiegi, efekty i przygotowanie do wizyty na stronie marki, a termin rezerwuje w Booksy, innym systemie albo przez prosty formularz, zależnie od wyboru salonu.",
    outcomes: ["czytelna oferta i portfolio poza marketplace", "opcjonalny widget lub przycisk Booksy", "rezerwacja przez używany system albo formularz", "sprzedaż kosmetyków, voucherów lub zestawów"],
    related: "Salony kosmetyczne, fryzjerzy i barberzy, paznokcie, brwi i rzęsy, masaż, wellness, trenerzy, fizjoterapia oraz inne usługi umawiane na termin.",
  },
} as const;

const industryMeta = {
  auto: {
    path: "/strony-dla-warsztatow",
    crumb: "Strony dla warsztatów",
    serviceName: "Strony internetowe dla warsztatów samochodowych i studiów detailingu",
    faq: [
      ["Czy formularz warsztatu może zbierać model auta, VIN i zdjęcia usterki?", "Tak. Formularz układamy dokładnie pod Twój warsztat: marka, model, rocznik, opis objawów, zdjęcia z telefonu oraz preferowany dzień wizyty."],
      ["Ile kosztuje strona internetowa dla warsztatu lub studia detailingu?", "Wizytówka zaczyna się od 899 zł netto, strona jednostronicowa z formularzem od 1 449 zł netto, a pełna strona firmowa do 6 podstron od 2 999 zł netto. Hosting na start i SSL są w cenie."],
      ["Czy strona pomoże zdobywać klientów z Map Google w okolicy?", "Tak. Przygotowujemy lokalne dane strukturalne Schema.org, spójny numer telefonu, obszar działania i szybkie ładowanie na telefonie, które wzmacniają Profil Firmy Google."],
      ["Czy mogę zacząć od oceny obecnej strony warsztatu?", "Tak. Możesz uruchomić nasz bezpłatny skaner strony w 3 sekundy albo wysłać adres witryny do krótkiej ręcznej oceny."],
    ],
  },
  home: {
    path: "/strony-dla-firm-uslugowych",
    crumb: "Strony dla firm usługowych",
    serviceName: "Strony internetowe dla firm remontowych, budowlanych i instalatorów",
    faq: [
      ["Czy klient może przesłać przez stronę zdjęcia i adres zlecenia do wyceny?", "Tak. Formularz wyceny działa wygodnie z telefonu i zbiera rodzaj prac, lokalizację, zdjęcia oraz oczekiwany termin przed oddzwonieniem."],
      ["Ile trwa wdrożenie strony dla firmy remontowej lub instalacyjnej?", "Strona jednostronicowa powstaje zwykle w 5 do 8 dni roboczych, a rozbudowana strona firmowa w 10 do 14 dni roboczych, łącznie z napisaniem tekstów po krótkiej rozmowie."],
      ["Czy muszę płacić co miesiąc za utrzymanie i hosting strony?", "Na start nie. Hosting prostej strony firmowej i certyfikat SSL są w cenie pakietu. Jeśli warunki hostingu się zmienią, uprzedzimy Cię 30 dni wcześniej i bezpłatnie przeniesiemy stronę. Opłacasz jedynie roczne odnowienie własnej domeny u rejestratora, a stała opieka jest dobrowolna."],
      ["Czy strona będzie dobrze widoczna w mojej okolicy w Google?", "Tak. Tworzymy przejrzystą strukturę usług, lokalne nagłówki, dane Schema.org, mapę strony oraz plik llms.txt dla Google i wyszukiwarek AI."],
    ],
  },
  beauty: {
    path: "/strony-dla-beauty",
    crumb: "Strony dla branży beauty",
    serviceName: "Strony internetowe dla salonów kosmetycznych, fryzjerów i branży beauty",
    faq: [
      ["Czy mogę połączyć własną stronę salonu z Booksy lub innym kalendarzem?", "Tak. Osadzamy przycisk lub widget rezerwacji Booksy (albo innego systemu), nie duplikując kalendarza. Własna strona buduje niezależną markę salonu i zbiera ruch z Google."],
      ["Czy na stronie salonu mogę pokazać cennik zabiegów i efekty przed i po?", "Tak. Układamy przejrzysty cennik, opis przygotowania do wizyty, galerię efektów oraz odpowiedzi na najczęstsze pytania klientek."],
      ["Ile kosztuje strona internetowa dla salonu beauty?", "Wizytówka kosztuje od 899 zł netto, strona jednostronicowa od 1 449 zł netto, a pełna strona firmowa z tekstami i powiązaniem z Profilem Firmy Google od 2 999 zł netto."],
      ["Czy można dodać sprzedaż voucherów prezentowych lub kosmetyków?", "Tak. Jako opcjonalny dodatek wdrażamy prosty mini sklep na vouchery, zestawy prezentowe albo wybrane kosmetyki salonu."],
    ],
  },
} as const;

export default function IndustryLanding({ variant }: { variant: Variant }) {
  const c = data[variant];
  const m = industryMeta[variant];
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: m.serviceName,
      provider: { "@type": "ProfessionalService", name: "Zielona Marka", url: "https://zielona-marka.pl", telephone: "+48 450 458 466" },
      areaServed: { "@type": "Country", name: "Polska" },
      url: `https://zielona-marka.pl${m.path}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: m.faq.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Strona główna", item: "https://zielona-marka.pl/" },
        { "@type": "ListItem", position: 2, name: m.crumb, item: `https://zielona-marka.pl${m.path}` },
      ],
    },
  ];
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} /><SiteHeader /><main className="zm-public">
    <section className={`industry-sales-hero industry-sales-${variant}`}><div className="shell"><span className="eyebrow"><i />{c.eyebrow}</span><h1>{c.title}</h1><p>{c.lead}</p><div className="hero-actions"><a className="button" href="#demo">Wypróbuj formularz <span>↓</span></a><Link className="text-link" href="/kontakt">Zapytaj o wdrożenie <span>↗</span></Link></div></div></section>
    <section className="section shell industry-outcomes"><div><span className="section-no">CO ZYSKUJE FIRMA</span><h2>Nie tylko nowy wygląd. Lepszy pierwszy kontakt.</h2><p>{c.related}</p></div><ul>{c.outcomes.map((item, index) => <li key={item}><b>0{index + 1}</b>{item}</li>)}</ul></section>
    {variant === "auto" && <section className="section shell industry-explainer"><div><span className="section-no">STRONA WARSZTATU W PRAKTYCE</span><h2>Klient wie, gdzie trafić. Ty wiesz, czego dotyczy sprawa.</h2></div><div><p>Kierowca chce wiedzieć, czy zajmujesz się jego autem i kiedy może przyjechać. Strona pokazuje usługi, opinie i wygodny kontakt, a formularz może zebrać opis usterki, zdjęcia oraz dogodny termin.</p><p>Gdy zgłoszeń przybywa, przyda się lista spraw z prostymi statusami: „do wyceny”, „umówione”, „zakończone”. To może być niewielki CRM, bez funkcji, których warsztat nie potrzebuje.</p></div></section>}
    <section className="section leadflow-section" id="demo"><div className="shell leadflow-grid"><div><span className="section-no">ZOBACZ ŚCIEŻKĘ KLIENTA</span><h2>{variant === "beauty" ? "Strona pomaga wybrać usługę, a sposób rezerwacji dobieramy do salonu." : "Krótki formularz zamienia ogólne pytanie w uporządkowane zgłoszenie."}</h2><p>{variant === "beauty" ? "Jeśli salon używa Booksy, osadzamy jego widget lub przycisk i nie kopiujemy kalendarza. Jeśli nie chce Booksy, możemy podłączyć inny system, formularz prośby o termin, telefon albo WhatsApp." : "To bezpieczna demonstracja, wpisane dane pozostają w przeglądarce i nie są wysyłane. W prawdziwej wersji zgłoszenie trafia do e-maila lub panelu firmy."}</p></div><LeadFlowDemo variant={variant} /></div></section>
    <WorkflowPreview variant={variant} />
    {variant === "beauty" && <section className="section shell beauty-commerce"><div><span className="section-no">REZERWACJE + SPRZEDAŻ PRODUKTÓW</span><h2>Booksy jest opcją. Własna marka i sprzedaż nie zależą od jednej platformy.</h2><p>Salon nie musi rezygnować z Booksy ani innego kalendarza. Własna strona może pokazywać usługi i ceny, a dodatkowo oferować vouchery, kosmetyki czy zestawy na prezent.</p></div><div><Link className="button" href="/oferta#wiecej">Zobacz Mini sklep <span>↗</span></Link><small>Integracja Booksy i sklep są oddzielnymi, opcjonalnymi rozszerzeniami.</small></div></section>}
    {variant === "home" && <section className="section shell service-decision"><div><span className="section-no">STRONA, KTÓRA POMAGA WYBRAĆ WYKONAWCĘ</span><h2>Klient dostaje odpowiedzi przed pierwszym telefonem.</h2><p>Klient szybciej podejmie decyzję, gdy zobaczy obszar dojazdu, przykłady wykonanych prac, sposób wyceny i prosty formularz kontaktu.</p></div><ul><li><b>Oferta</b><span>konkretne rodzaje prac i sytuacje klienta</span></li><li><b>Zaufanie</b><span>prawdziwe zdjęcia, proces i warunki współpracy</span></li><li><b>Zapytanie</b><span>lokalizacja, termin, opis oraz zdjęcia w jednym miejscu</span></li></ul></section>}
    <section className="section shell industry-package"><div><span className="section-no">REKOMENDOWANY PAKIET</span><h2>Strona firmowa</h2><p>Strona do 6 podstron, formularz dopasowany do branży, powiązanie z Profilem Firmy Google, teksty przygotowane po rozmowie, wersja na telefon i hosting na start bez opłat miesięcznych. Po publikacji 30 dni drobnych poprawek i 3 miesiące usuwania błędów. Masz już stronę? <Link href="/darmowy-audyt">Sprawdź ją w 3 sekundy za darmo ↗</Link>.</p></div><div><strong>od 2 999 zł netto</strong><span>zwykle 10–14 dni roboczych</span><small>30% na start · 70% po odbiorze, przed publikacją</small><Link className="button" href="/kontakt">Porozmawiajmy o Twojej firmie <b>↗</b></Link></div></section>
    <GuideFaq items={m.faq} />
    {variant === "auto" && <RelatedServices items={[{ href: "/poradnik/strona-internetowa-dla-warsztatu-co-powinna-zawierac", label: "Co powinna zawierać strona warsztatu?", text: "Praktyczna lista: usługi, telefon, lokalizacja, formularz, zdjęcia i lokalna widoczność." }, { href: "/strony-internetowe", label: "Widoczność lokalna", text: "Zobacz, jak połączyć stronę warsztatu z rzeczywistym obszarem działania." }, { href: "/maly-crm-dla-firm", label: "Porządek po zgłoszeniu", text: "Uporządkuj kontakty, wyceny, terminy i statusy po wysłaniu formularza." }]} />}
    {variant === "beauty" && <RelatedServices items={[{ href: "/poradnik/strona-internetowa-dla-salonu-beauty-co-powinna-zawierac", label: "Co powinna zawierać strona salonu beauty?", text: "Oferta, ceny, efekty, rezerwacja, przygotowanie do wizyty i lokalna widoczność w jednym miejscu." }, { href: "/oferta#wiecej", label: "Vouchery i produkty", text: "Zobacz wariant mini sklepu dla wybranych produktów, zestawów i voucherów." }, { href: "/strony-internetowe", label: "Widoczność lokalna", text: "Połącz stronę z rzeczywistym obszarem działania salonu i Profilem Firmy Google." }]} />}
    {variant === "home" && <RelatedServices items={[{ href: "/poradnik/co-powinna-miec-strona-firmy-uslugowej", label: "Co powinna mieć strona firmy usługowej?", text: "Zakres usług, realizacje, obszar działania, formularz wyceny i lokalna widoczność w jednym miejscu." }, { href: "/modernizacja-strony", label: "Masz już stronę?", text: "Sprawdź, czy lepiej ją poprawić, czy zbudować od nowa." }, { href: "/maly-crm-dla-firm", label: "Co po wysłaniu formularza?", text: "Uporządkuj kontakt, wycenę i następny krok." }]} />}
  </main><QuickWhatsApp /><SiteFooter /></>;
}
