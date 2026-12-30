import type { Metadata } from "next";
import Link from "../SafeLink";
import ContactForm from "../ContactForm";
import { GuideFaq } from "../GuideElements";
import RelatedServices from "../RelatedServices";
import { QuickWhatsApp, SiteFooter, SiteHeader } from "../SiteChrome";

export const metadata: Metadata = { title: "Modernizacja stron internetowych dla firm", description: "Modernizacja stron firmowych w Markach, Ząbkach i okolicach. Ocena witryny, treści, szybkości i podstaw SEO. Sprawdź zakres zmian.", alternates: { canonical: "/modernizacja-strony" },
  openGraph: { type: "website", url: "/modernizacja-strony", title: "Modernizacja stron internetowych dla firm | Zielona Marka", description: "Modernizacja stron firmowych w Markach, Ząbkach i okolicach. Ocena witryny, treści, szybkości i podstaw SEO. Sprawdź zakres zmian.", images: [{ url: "/og-zielona-marka-20261230.jpg", width: 1200, height: 630, alt: "Zielona Marka: strony internetowe, DTP i rozwiązania dla firm" }] },
  twitter: { card: "summary_large_image", title: "Modernizacja stron internetowych dla firm | Zielona Marka", description: "Modernizacja stron firmowych w Markach, Ząbkach i okolicach. Ocena witryny, treści, szybkości i podstaw SEO. Sprawdź zakres zmian.", images: ["/og-zielona-marka-20261230.jpg"] }, };

const symptoms = ["strona źle wygląda na telefonie", "oferta jest nieczytelna albo zbyt ogólna", "telefon i formularz nie są pod ręką", "klienci nie wiedzą, co zrobić dalej", "treści są nieaktualne", "strona działa wolno", "dane w Google i na stronie są niespójne", "nie wiadomo, skąd przychodzą zapytania"];
const fixes = ["odświeżenie układu, zdjęć i hierarchii treści", "pierwszy ekran z jasną ofertą i kontaktem", "klikalny telefon, WhatsApp i formularz", "wersja mobilna zaprojektowana świadomie", "sprawdzenie linków, formularzy oraz szybkości", "podstawy technicznego SEO i uporządkowane dane firmy"];

const modernizationFaq = [
  ["Czy podczas modernizacji strony stracę dotychczasowe pozycje w Google?", "Chronię istniejące adresy podstron, ustawiam przekierowania 301 dla zmienionych ścieżek, zachowuję poprawne tagi canonical oraz zgłaszam zaktualizowaną mapę witryny po publikacji."],
  ["Czy muszę zmieniać domenę lub skrzynki e-mail przy przebudowie strony?", "Nie. Twoja obecna domena oraz firmowe skrzynki pocztowe działają bez przerw. Zmieniam wyłącznie warstwę strony WWW i dbam o poprawną konfigurację DNS."],
  ["Ile trwa modernizacja strony firmowej?", "Proste odświeżenie i przyspieszenie istniejącej strony zajmuje zwykle 5 do 10 dni roboczych. Pełna przebudowa nowej struktury firmowej trwa najczęściej 2 do 4 tygodni."],
  ["Kiedy lepiej poprawić obecną stronę, a kiedy zbudować ją od nowa?", "Poprawki opłacają się, gdy strona szybko działa i wymaga głównie lepszej oferty, kontaktu oraz wersji mobilnej. Budowa od nowa wygrywa przy wolnym, przestarzałym kodzie lub nieaktualnych wtyczkach."],
  ["Jak sprawdzić, co obecnie hamuje moją stronę?", "Możesz uruchomić mój bezpłatny skaner strony w 3 sekundy albo wysłać adres witryny poniżej. Wskażę konkretne błędy szybkości, SEO, RODO i widoczności w AI."],
] as const;

export default function ModernizationPage() {
  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: modernizationFaq.map(([question, answer]) => ({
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
      { "@type": "ListItem", position: 2, name: "Modernizacja strony", item: "https://zielona-marka.pl/modernizacja-strony" },
    ],
  };
  return <><SiteHeader /><main className="zm-public">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
    <section className="page-hero shell"><span className="eyebrow"><i />MODERNIZACJA STRONY</span><h1>Modernizacja stron internetowych, <em>od oceny do lepszej strony firmowej.</em></h1><p>Nie trzeba wyrzucać działającej strony tylko dlatego, że ma kilka lat. Najpierw sprawdzę, co warto zachować, a co naprawdę utrudnia klientom kontakt.</p><div className="hero-actions"><Link className="button" href="/darmowy-audyt">Sprawdź stronę w 3 sekundy <span>↗</span></Link><a className="text-link" href="#miniaudyt">Poproś o ręczną ocenę ↓</a></div></section>
    <section className="section shell"><div className="section-head"><div><span className="section-no">ROZPOZNAJ PROBLEM</span><h2>Jeśli znasz choć dwa z tych objawów, warto przyjrzeć się stronie.</h2></div><p>Nowe kolory nie rozwiążą problemu, jeśli klient nie może znaleźć usługi lub numeru telefonu. Zacznijmy od tego, co powinno działać łatwiej.</p></div><div className="symptom-grid">{symptoms.map((symptom, index) => <article key={symptom}><b>{String(index + 1).padStart(2, "0")}</b><span>{symptom}</span></article>)}</div></section>
    <section className="section dark-section"><div className="shell rebuild-grid"><div><span className="section-no">CO ZMIENIAM</span><h2>Najpierw klient musi zrozumieć ofertę. <em>Dopiero potem zachwycać się wyglądem.</em></h2></div><ul className="check-list light-list">{fixes.map((fix) => <li key={fix}>{fix}</li>)}</ul></div></section>
    <section className="section shell decision-grid"><article><span>WARIANT 01</span><h2>Poprawiam obecną stronę</h2><p>Wybieram go, gdy techniczny fundament jest dobry, a problemem są przede wszystkim treść, wygląd, kontakt i wersja mobilna.</p><ul><li>krótszy czas realizacji</li><li>mniej kosztów</li><li>zachowanie obecnego adresu i treści</li></ul></article><article><span>WARIANT 02</span><h2>Buduję od nowa</h2><p>To lepsza opcja, gdy strona jest bardzo wolna, trudna w edycji, niebezpieczna lub jej układ nie pozwala już spokojnie rosnąć.</p><ul><li>nowa struktura i kierunek wizualny</li><li>czyste przygotowanie do Google</li><li>prostsza rozbudowa w przyszłości</li></ul></article></section>
    <section className="section shell local-city-value"><div><span className="section-no">SEO PODCZAS PRZEBUDOWY</span><h2>Co z adresami i widocznością starej strony?</h2></div><div><p>Przed modernizacją sprawdzam, które podstrony już istnieją w Google i jakie adresy prowadzą do ważnych usług. Gdy zmieniam strukturę, przygotowuję przekierowania 301, adresy kanoniczne i aktualną mapę witryny. Po publikacji trzeba sprawdzić indeksowanie i działanie kontaktu.</p><p>Zmiana strony może przejściowo wpłynąć na pozycje w wyszukiwarce. Dlatego zakres i ryzyko oceniam przed wdrożeniem. Zobacz także, jak wygląda <Link href="/strony-internetowe-marki">projektowanie stron w Markach ↗</Link> i <Link href="/strony-internetowe/zabki">oferta dla firm z Ząbek ↗</Link>.</p></div></section>
    <section className="section contact-section" id="miniaudyt"><div className="shell contact-grid"><div><span className="section-no">BEZPŁATNA MINI OCENA</span><h2>Wyślij adres strony. Wskażę, od czego warto zacząć.</h2><p>Podeślij adres strony, sprawdzę, jak wygląda na telefonie, czy oferta jest czytelna i jak łatwo do Ciebie napisać. Możesz też zobaczyć <Link href="/raport-kondycji-stron">raport kondycji stron małych firm</Link> lub przetestować układ w <Link href="/projektuj-strone">kreatorze ZM Studio</Link>.</p><Link className="text-link" href="/oferta">Zobacz pakiety modernizacji <span>↗</span></Link></div><div><ContactForm audit /></div></div></section>
    <GuideFaq items={modernizationFaq} />
    <RelatedServices items={[{ href: "/poradnik/dlaczego-strona-firmy-nie-przynosi-zapytan", label: "Samodzielna diagnoza", text: "Sprawdź siedem powodów, przez które strona może nie zdobywać zapytań." }, { href: "/strony-dla-firm-uslugowych", label: "Strona dla usług", text: "Zobacz ścieżkę od oferty do konkretnego zgłoszenia." }, { href: "/portfolio", label: "Układy i demonstracje", text: "Porównaj rozwiązania przygotowane dla różnych sytuacji biznesowych." }]} />
  </main><QuickWhatsApp /><SiteFooter /></>;
}
