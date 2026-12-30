import type { Metadata } from "next";
import Link from "../SafeLink";
import { GuideFaq } from "../GuideElements";
import { QuickWhatsApp, SiteFooter, SiteHeader } from "../SiteChrome";
import "../total-cost.css";

export const metadata: Metadata = {
  title: "Opieka nad stroną, hosting i koszty utrzymania",
  description: "Ile kosztuje utrzymanie strony WWW? Porównaj opiekę od 79 zł netto miesięcznie, hosting, domenę i SSL. Sprawdź pełny koszt w kalkulatorze.",
  alternates: { canonical: "/opieka-nad-strona" },
  openGraph: { type: "website", url: "/opieka-nad-strona", title: "Opieka nad stroną, hosting i koszty utrzymania | Zielona Marka", description: "Ile kosztuje utrzymanie strony WWW? Porównaj opiekę od 79 zł netto miesięcznie, hosting, domenę i SSL. Sprawdź pełny koszt w kalkulatorze.", images: [{ url: "/og-zielona-marka-20261230.jpg", width: 1200, height: 630, alt: "Zielona Marka: strony internetowe, DTP i rozwiązania dla firm" }] },
  twitter: { card: "summary_large_image", title: "Opieka nad stroną, hosting i koszty utrzymania | Zielona Marka", description: "Ile kosztuje utrzymanie strony WWW? Porównaj opiekę od 79 zł netto miesięcznie, hosting, domenę i SSL. Sprawdź pełny koszt w kalkulatorze.", images: ["/og-zielona-marka-20261230.jpg"] },
};

const care = [
  {
    label: "MONITORING", title: "Opieka nad stroną", price: "od 79 zł",
    forWhom: "Dla każdej strony, która ma działać bez niespodzianek.",
    benefit: "Wiesz, czy strona jest dostępna i czy nie kończy się ważność certyfikatu lub domeny.",
    points: ["Kontrola dostępności strony i certyfikatu SSL", "Kontrola daty odnowienia domeny, gdy dane są dostępne", "Informacja o zauważonych problemach"],
    difference: "Sam monitoring. Zmiany treści i naprawy wyceniam osobno, 150 zł netto za godzinę.",
    note: "Opieka jest opcjonalna i można ją wypowiedzieć do końca miesiąca."
  },
  {
    label: "GOOGLE / DANE FIRMY", title: "Profil Google", price: "od 299 zł",
    forWhom: "Dla firm, które chcą regularnie pojawiać się w Mapach Google i mieć aktualne dane.",
    benefit: "Profil firmy w Google jest aktualny i regularnie uzupełniany.",
    points: ["2 krótkie wpisy w Profilu Firmy Google miesięcznie", "Kontrola godzin, telefonu, adresu, kategorii i zdjęć", "Miesięczny raport: wyświetlenia, telefony i kliknięcia"],
    difference: "Obejmuje samą obsługę profilu. Założenie lub uporządkowanie zaniedbanego profilu wyceniam osobno, od 390 zł.",
    note: "Zakładam, że dostarczasz informacje i zdjęcia. Nie gwarantuję pozycji w wynikach."
  },
  {
    label: "GOOGLE / STRONA", title: "Lokalna widoczność", price: "od 499 zł",
    forWhom: "Dla firm, które chcą regularnie wzmacniać obecność w okolicy.",
    benefit: "Profil i strona są regularnie uzupełniane o treści związane z Twoimi usługami i obszarem działania.",
    points: ["4 krótkie wpisy w Profilu Firmy Google miesięcznie", "Jeden tekst na stronę miesięcznie, około 400–600 słów", "Miesięczny raport i propozycja działań na kolejny miesiąc"],
    difference: "W porównaniu z Profilem Google dochodzą teksty na stronę i 4 wpisy zamiast 2.",
    note: "Nie gwarantuję pozycji w wynikach wyszukiwania, bo o nich decyduje Google."
  },
] as const;

const careFaq = [
  ["Czy opieka nad stroną jest obowiązkowa po jej zrobieniu?", "Nie. Opieka jest całkowicie dobrowolna i można ją uruchomić w dowolnym momencie albo wypowiedzieć z końcem miesiąca bez okresu wiążącego."],
  ["Co dokładnie sprawdza monitoring 24/7 Zielona Marka?", "Automatyczne boty sprawdzają co minutę dostępność strony, ważność certyfikatu SSL, termin odnowienia domeny, działanie formularza kontaktowego, bezpieczeństwo oraz podstawowe wskaźniki SEO i widoczności w AI."],
  ["Czy w pakiecie opieki dostaję miesięczny raport?", "Tak. Klient otrzymuje czytelny link do żywego raportu stanu strony (dostępność 30 dni, szybkość, wykonane prace oraz priorytety SEO), który można w każdej chwili zapisać jako PDF."],
  ["Ile kosztuje pojedyncza zmiana na stronie bez abonamentu?", "Pojedyncze zmiany treści, cennika lub zdjęć wyceniam przed rozpoczęciem pracy według stawki 150 zł netto za godzinę, bez konieczności podpisywania stałej umowy."],
  ["Czy mogę objąć opieką stronę zrobioną wcześniej przez kogoś innego?", "Tak. Zaczynamy od krótkiego sprawdzenia technicznego (możesz je uruchomić bezpłatnie w 3 sekundy na stronie darmowego audytu), a następnie dobieram zakres monitoringu lub modernizacji."],
  ["Co się dzieje, gdy coś przestanie działać?", "Automatyczna kontrola zgłasza problem do mnie, a ja informuję Cię i ustalamy naprawę. Gdy strona przestaje działać, odzywam się do 4 godzin w dni robocze. Zwykłe zgłoszenia, na przykład prośbę o zmianę treści, potwierdzam do jednego dnia roboczego. Czas reakcji oznacza kontakt i zajęcie się sprawą, a nie gotową naprawę, bo ta zależy od przyczyny. Naprawy i zmiany poza abonamentem wyceniam przed pracą według stawki 150 zł netto za godzinę."],
  ["Czy ktoś zmienia treść mojej strony bez mojej wiedzy?", "Nie. Kontrole tylko czytają stronę. Propozycje zmian, na przykład tytułów i opisów widocznych w Google, przygotowuję do Twojej akceptacji. Nic nie jest publikowane ani wysyłane do Twoich klientów bez Twojej zgody."],
] as const;

export default function CarePage() {
  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: careFaq.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Strona główna", item: "https://zielona-marka.pl/" },
      { "@type": "ListItem", position: 2, name: "Opieka nad stroną", item: "https://zielona-marka.pl/opieka-nad-strona" },
    ],
  };
  return <><SiteHeader /><main className="zm-public">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
    <section className="page-hero shell"><span className="eyebrow"><i />PO PUBLIKACJI / PRZEJRZYSTE KOSZTY</span><h1>Strona działa. <em>Opieka jest opcjonalna.</em></h1><p>Za projekt strony płacisz raz. Hosting na start jest w cenie pakietu, bez opłat miesięcznych, a domena jest Twoja. Opieka i obsługa Google są opcjonalne i rozliczane miesięcznie.</p><div className="hero-actions"><Link className="button" href="/oferta#kalkulator-pelnego-kosztu">Oblicz pełny koszt <span>↗</span></Link><Link className="text-link" href="/darmowy-audyt">Sprawdź swoją stronę za darmo ↗</Link><a className="text-link" href="#pakiety-opieki">Porównaj opiekę ↓</a></div></section>
    <section className="section shell" id="pakiety-opieki"><div className="section-head"><div><span className="section-no">TRZY USŁUGI MIESIĘCZNE</span><h2>Wybierz tylko to, czego potrzebujesz.</h2></div><p>Ceny są orientacyjne i podane netto za miesiąc. Zanim podejmiesz decyzję, ustalimy zakres pomocy, technologie i czas reakcji. Nie musisz wybierać abonamentu.</p></div>
      <div className="extra-grid care-plans">{care.map((item, index) => <article className="care-plan-card" key={item.title}><span className="section-no">{item.label}</span><h3>{item.title}</h3><strong className="zm-care-price">{item.price} <small>netto / mies.</small></strong><p className="care-plan-audience">{item.forWhom}</p><p className="care-plan-benefit"><strong>Co zyskujesz?</strong> {item.benefit}</p><h4 className="zm-package-list-label">Co obejmuje pakiet?</h4><ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul><p className="care-plan-difference"><strong>{index === 0 ? "Najważniejsze:" : "Za wyższą cenę:"}</strong> {item.difference}</p><p className="legal-note"><strong>Ważne:</strong> {item.note}</p><Link href={"/kontakt?pakiet=" + encodeURIComponent(item.title)}>Zapytaj o {item.title} ↗</Link></article>)}</div><p className="care-plans-disclaimer">W każdym pakiecie ustalamy obsługiwany system, sposób zgłaszania problemów i harmonogram kontroli. Niewykorzystane minuty nie przechodzą automatycznie na kolejny miesiąc, warunki potwierdzam w ofercie.</p>
    </section>
    <section className="section mini-shop-section" id="hosting-domena"><div className="shell mini-shop-grid"><div><span className="section-no">KTO ZA CO PŁACI</span><h2>Hosting na start jest w cenie pakietu, domena jest Twoja.</h2><p>Strony stoją na mojej infrastrukturze, na start bez opłat miesięcznych. Jeśli warunki hostingu się zmienią, uprzedzę Cię 30 dni wcześniej i bezpłatnie przeniosę stronę. Domena jest rejestrowana na Ciebie, a jej koszt płacisz rejestratorowi. Pomagam podłączyć DNS i HTTPS oraz uruchomić stronę. Na życzenie przenoszę stronę na Twoje konto u dostawcy hostingu.</p><Link className="button" href="/oferta#kalkulator-pelnego-kosztu">Policz orientacyjny koszt <span>↗</span></Link></div>
      <div><h3>Elementy rachunku</h3><ul className="check-list"><li>Domena, opłata za rejestrację i osobna, niekiedy znacznie wyższa opłata za odnowienie</li><li>Hosting prostej strony u mnie: na start w cenie pakietu, bez opłat miesięcznych</li><li>HTTPS i SSL: w cenie pakietu</li><li>Skrzynki pocztowe, kopie, licencje i płatne dodatki, według wybranego operatora</li><li>Opieka marki Zielona Marka: osobna, dobrowolna usługa</li></ul><p className="legal-note">Przykład ceny domeny .pl: OVHcloud podaje 16,69 zł netto za rejestrację i 58,99 zł netto za odnowienie; cyber_Folks 9,90 zł i 179 zł netto. Ceny zależą od dnia zamówienia, promocji i dostawcy. Źródła: <a href="https://www.ovhcloud.com/pl/domains/tld/pl/" target="_blank" rel="noreferrer">cennik OVHcloud ↗</a> i <a href="https://cyberfolks.pl/domeny/cennik/" target="_blank" rel="noreferrer">cennik cyber_Folks ↗</a>.</p></div></div></section>
    <section className="section shell" id="rozwoj"><div className="section-head"><div><span className="section-no">ROZWÓJ W TWOIM TEMPIE</span><h2>Zmiany i nowe funkcje bez obowiązkowego abonamentu.</h2></div><p>Potrzebujesz nowego zdjęcia, zmiany cennika albo kolejnej podstrony? Możesz zlecić to osobno, bez przechodzenia na stały abonament.</p></div><div className="extra-grid"><article><h3>Nowe treści i podstrony</h3><p>Oferta, przykłady realizacji i widoczność lokalna. Zakres ustalamy przed rozpoczęciem.</p><Link href="/modernizacja-strony">Modernizacja strony ↗</Link> <Link href="/strony-internetowe/zabki">Strony internetowe w Ząbkach ↗</Link></article><article><h3>Formularze, sprzedaż i rezerwacje</h3><p>Wyceny online, vouchery, sklep lub kalendarz zapisów, zakres i koszt ustalamy osobno.</p><Link href="/oferta#wiecej">Zobacz rozwiązania ↗</Link></article><article><h3>DTP i materiały firmowe</h3><p>Ulotki, wizytówki i gazetki mogą korzystać z tych samych kolorów i treści co strona.</p><Link href="/dtp">Sprawdź DTP ↗</Link></article></div></section>
    <section className="section shell price-rules"><div><span className="section-no">BEZ UKRYTYCH OPŁAT</span><h2>Przed podpisaniem umowy ustalamy odpowiedzialność.</h2></div><ol><li><b>Własność kont</b>, domena, hosting i usługi zewnętrzne na dane klienta.</li><li><b>Zakres opieki</b>, jasno wskazuję co obejmuje abonament, a co dodatkowe zlecenie.</li><li><b>Koszty odnowienia</b>, pokazuję pierwszy i kolejny rok, nie tylko promocyjną cenę.</li><li><b>Bez gwarancji pozycji Google</b>, utrzymanie techniczne nie oznacza abonamentu na SEO.</li></ol></section>
    <section className="section shell" id="co-sprawdzam"><div className="section-head"><div><span className="section-no">CO SPRAWDZAM</span><h2>Co dokładnie sprawdzam na Twojej stronie.</h2></div><p>Automatyczne kontrole działają w tle i zgłaszają problemy mnie. Zakres zależy od wybranej usługi i ustalamy go przed startem. Nie obiecuję braku awarii, tylko szybką informację o nich i reakcję do 4 godzin w dni robocze. Propozycje zmian przygotowuję do Twojej akceptacji, a nic nie jest publikowane ani wysyłane do Twoich klientów bez Twojej zgody.</p></div>
      <div className="extra-grid care-plans">
        <article className="care-plan-card"><span className="section-no">DOSTĘPNOŚĆ I BEZPIECZEŃSTWO</span><h3>Czy strona działa i jest bezpieczna</h3><ul className="check-list"><li>Czy strona odpowiada: kontrola co minutę</li><li>Certyfikat SSL i nagłówki bezpieczeństwa: co kilka godzin</li><li>Podejrzane skrypty i wycieki typowe dla CMS-ów: kilka razy na dobę</li><li>Termin odnowienia domeny</li></ul></article>
        <article className="care-plan-card"><span className="section-no">DZIAŁANIE STRONY</span><h3>Czy klient może się z Tobą skontaktować</h3><ul className="check-list"><li>Formularz kontaktowy: kilka razy na dobę</li><li>Szybkość ładowania i działanie na telefonie: co kilka godzin</li><li>Konfiguracja poczty domeny: raz na dobę</li><li>Martwe linki: raz w tygodniu</li></ul></article>
        <article className="care-plan-card"><span className="section-no">WIDOCZNOŚĆ W GOOGLE</span><h3>Czy Google i asystenci AI dobrze czytają stronę</h3><ul className="check-list"><li>Mapa witryny, robots.txt i dane strukturalne</li><li>Obrazy, teksty alternatywne i spójność nazwy, adresu i telefonu</li><li>Dostęp asystentów AI do strony</li><li>Dane z Search Console: zapytania i szanse na poprawę</li></ul></article>
      </div>
    </section>
    <section className="section shell" id="przykladowy-raport"><div className="section-head"><div><span className="section-no">RAPORT CO MIESIĄC</span><h2>Dostajesz podsumowanie tego, co się wydarzyło.</h2></div><p>Raport powstaje z pomiarów zebranych przez cały miesiąc. Dostajesz link do strony, którą otworzysz na telefonie albo zapiszesz jako PDF. Poniżej przykład z mojej własnej strony, stan na 30 grudnia 2026.</p></div>
      <div className="extra-grid care-plans">
        <article className="care-plan-card"><span className="section-no">PRZYKŁADOWE LICZBY</span><h3>Moja strona w grudniu 2026</h3><ul className="check-list"><li>Dostępność strony przez 30 dni: 99,97%</li><li>Łączny przestój: 11 minut</li><li>Średni czas usunięcia awarii: 2,8 minuty</li><li>Ogólny wskaźnik kondycji: 100 na 100</li></ul></article>
        <article className="care-plan-card"><span className="section-no">CO ZNAJDZIESZ W RAPORCIE</span><h3>Sześć stałych części</h3><ul className="check-list"><li>Ogólny wskaźnik i ocena w dziesięciu obszarach</li><li>Dostępność, przestój i czas usunięcia awarii</li><li>Wykonane prace z datami i czasem</li><li>Pozycje w Google dla najważniejszych fraz</li><li>Plan naprawczy z priorytetami</li><li>Historia zgłoszeń z ostatnich 30 dni</li></ul></article>
      </div>
      <p className="legal-note">Liczby w przykładzie dotyczą mojej strony i zmieniają się z miesiąca na miesiąc. Nie obiecuję, że Twoja strona osiągnie takie same wyniki. Raport chętnie pokażę w całości przed podjęciem decyzji.</p>
    </section>
    <GuideFaq items={careFaq} />
  </main><QuickWhatsApp /><SiteFooter /></>;
}
