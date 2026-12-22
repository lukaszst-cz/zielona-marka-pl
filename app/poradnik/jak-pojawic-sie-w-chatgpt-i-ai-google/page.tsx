import type { Metadata } from "next";
import Link from "../../SafeLink";
import RelatedServices from "../../RelatedServices";
import { GuideAuthor, GuideBreadcrumbs, GuideFaq } from "../../GuideElements";
import { QuickWhatsApp, SiteFooter, SiteHeader } from "../../SiteChrome";

export const metadata: Metadata = {
  title: "Jak pojawić się w ChatGPT i Google AI? Przewodnik dla małej firmy",
  description:
    "Praktyczny przewodnik dla lokalnych firm: jak przygotować stronę WWW (llms.txt, Schema.org, szybki kod i konkretne FAQ), żeby ChatGPT, Perplexity i Google AI polecały Twoją ofertę.",
  alternates: { canonical: "/poradnik/jak-pojawic-sie-w-chatgpt-i-ai-google" },
  openGraph: {
    type: "article",
    title: "Jak sprawić, żeby ChatGPT i Google AI polecały Twoją firmę?",
    description:
      "6 konkretnych kroków GEO i SEO dla lokalnej firmy usługowej: plik llms.txt, dane strukturalne, szybkość na telefonie i przejrzyste odpowiedzi.",
    url: "/poradnik/jak-pojawic-sie-w-chatgpt-i-ai-google",
    publishedTime: "2026-12-22",
    modifiedTime: "2026-12-22",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Jak pojawić się w ChatGPT i Google AI, poradnik marki Zielona Marka",
      },
    ],
  },
};

const steps = [
  [
    "Dodaj plik llms.txt z krótką mapą oferty",
    "Wyszukiwarki AI (ChatGPT, Perplexity, Claude) coraz częściej szukają w katalogu głównym pliku /llms.txt. W 15 liniach czystego tekstu podaj, czym zajmuje się firma, w jakich miastach działasz, linki do kluczowych podstron i dane kontaktowe.",
  ],
  [
    "Uporządkuj dane strukturalne Schema.org (JSON-LD)",
    "Dodaj w kodzie strony oficjalne dane LocalBusiness, Service oraz FAQPage. Dzięki temu boty Google i AI od razu widzą obszar działania, zakres usług, telefon i konkretne odpowiedzi bez zgadywania.",
  ],
  [
    "Pisz konkretne odpowiedzi na pytania klientów",
    "Klienci wpisują w ChatGPT całe zdania typu: ile kosztuje usługa, ile trwa realizacja i czy firma dojeżdża do Marek lub Warszawy. Krótka, jasna odpowiedź w 2 do 4 zdaniach pod nagłówkiem H2 ma największą szansę na zacytowanie.",
  ],
  [
    "Zadbaj o indeksowanie w Bing przez IndexNow",
    "ChatGPT Search korzysta w dużej mierze z indeksu wyszukiwarki Bing. Podpięcie darmowego protokołu IndexNow sprawia, że nowe wpisy i zaktualizowane ceny trafiają do indeksu tego samego dnia zamiast po kilku tygodniach.",
  ],
  [
    "Zadbaj o szybkość na telefonie i czysty kod",
    "Ciężkie szablony i nieczytelny kod utrudniają botom odczyt treści. Lżejsze arkusze stylów, poprawne opisy alt przy zdjęciach oraz jeden główny nagłówek H1 podnoszą ocenę zarówno w Google, jak i w systemach AI.",
  ],
  [
    "Publikuj własne dane i łącz podstrony linkami wewnętrznymi",
    "Modele AI najchętniej cytują strony z oryginalnymi liczbami, przykładami i przejrzystą strukturą. Dobrym przykładem jest nasz żywy raport kondycji stron małych firm, połączony z podstronami branżowymi i lokalnymi.",
  ],
] as const;

const faq = [
  [
    "Czy pozycjonowanie pod ChatGPT (GEO) zastępuje tradycyjne SEO w Google?",
    "Nie, oba obszary wzajemnie się wzmacniają. Szybka strona z dobrą strukturą nagłówków, linkowaniem wewnętrznym i konkretnymi odpowiedziami zyskuje jednocześnie w klasycznym Google, w Google AI Overviews oraz w ChatGPT i Perplexity.",
  ],
  [
    "Ile kosztuje przygotowanie małej strony pod widoczność w AI?",
    "W podstawowym zakresie (plik llms.txt, dane strukturalne Schema.org, poprawa nagłówków i sekcji FAQ) to często element standardowej modernizacji strony lub pakietu SEO od kilkuset złotych netto.",
  ],
  [
    "Jak sprawdzić, czy moja obecna strona jest gotowa pod wyszukiwarki AI?",
    "Możesz to przetestować bezpłatnie w 3 sekundy w naszym skanerze na stronie zielona-marka.pl/darmowy-audyt. Otrzymasz osobną ocenę Widoczności AI oraz listę konkretnych braków.",
  ],
  [
    "Czy lokalna firma z Marek, Ząbek lub Warszawy ma szansę wyprzedzić duże portale w AI?",
    "Tak. W pytaniach lokalnych modele AI szukają sprawdzonych, jasno opisanych firm z konkretnym obszarem działania, cennikiem i aktualnymi danymi kontaktowymi. Większość małych firm w Polsce nadal nie ma nawet pliku llms.txt.",
  ],
] as const;

export default function AiSeoGuidePage() {
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": "https://zielona-marka.pl/poradnik/jak-pojawic-sie-w-chatgpt-i-ai-google#article",
    headline: "Jak sprawić, żeby ChatGPT i Google AI polecały Twoją lokalną firmę?",
    description: metadata.description,
    image: "https://zielona-marka.pl/og.jpg",
    datePublished: "2026-12-22",
    dateModified: "2026-12-22",
    author: { "@id": "https://zielona-marka.pl/#lukasz-st-cz" },
    publisher: { "@id": "https://zielona-marka.pl/#business" },
    mainEntityOfPage: "https://zielona-marka.pl/poradnik/jak-pojawic-sie-w-chatgpt-i-ai-google",
  };
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Strona główna", item: "https://zielona-marka.pl/" },
      { "@type": "ListItem", position: 2, name: "Poradniki", item: "https://zielona-marka.pl/poradnik" },
      {
        "@type": "ListItem",
        position: 3,
        name: "Jak pojawić się w ChatGPT i Google AI?",
        item: "https://zielona-marka.pl/poradnik/jak-pojawic-sie-w-chatgpt-i-ai-google",
      },
    ],
  };
  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <>
      <SiteHeader />
      <main className="zm-public guide-page">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />
        <article>
          <header className="page-hero shell">
            <GuideBreadcrumbs current="Widoczność w ChatGPT i Google AI" />
            <span className="eyebrow">
              <i />
              PORADNIK SEO I AI (GEO) · 2026
            </span>
            <h1>
              Jak sprawić, żeby <em>ChatGPT i Google AI</em> polecały Twoją firmę?
            </h1>
            <p>
              Coraz więcej klientów zamiast klikać w 10 linków w Google pyta wprost ChatGPT, Perplexity lub podsumowania AI o polecanego specjalistę z okolicy. Z naszego zestawienia{" "}
              <Link href="/raport-kondycji-stron">raport kondycji stron w Polsce</Link> wynika, że ponad 85% stron małych firm nadal nie jest na to przygotowanych.
            </p>
            <div className="hero-actions">
              <Link className="button" href="/darmowy-audyt">
                Sprawdź gotowość swojej strony pod AI <span>↗</span>
              </Link>
              <a className="text-link" href="#kroki">
                Zobacz 6 kroków wdrożenia <span>↓</span>
              </a>
            </div>
          </header>

          <section className="section shell guide-intro">
            <div>
              <span className="section-no">DLACZEGO TERAZ</span>
              <h2>Łatwiej wyprzedzić konkurencję w AI niż w zatłoczonych reklamach.</h2>
            </div>
            <p>
              Wiele lokalnych stron z okolic takich jak <Link href="/strony-internetowe-marki">Marki, Ząbki, Wołomin i Warszawa</Link> nie ma podstawowej struktury danych ani szybkiej wersji mobilnej. Jeśli uporządkujesz treści, dodasz plik <code>llms.txt</code> i zadbasz o jasny proces, możesz szybko zyskać przewagę bez przepalania budżetu reklamowego. Swoją wstępną koncepcję układu możesz też od razu ułożyć w narzędziu{" "}
              <Link href="/projektuj-strone">ZM Studio (projektuj stronę)</Link>.
            </p>
          </section>

          <section className="section guide-reasons" id="kroki">
            <div className="shell">
              <div className="section-head">
                <div>
                  <span className="section-no">6 KONKRETNYCH KROKÓW</span>
                  <h2>Co wdrożyć na stronie, żeby boty AI rozumiały Twoją ofertę.</h2>
                </div>
                <p>Wszystkie poniższe elementy wdrażamy w standardzie 100/100 marki Zielona Marka.</p>
              </div>
              <ol>
                {steps.map(([title, text], index) => (
                  <li key={title}>
                    <b>{String(index + 1).padStart(2, "0")}</b>
                    <div>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className="section shell guide-check">
            <div>
              <span className="section-no">CHECKLISTA STARTOWA</span>
              <h2>Jak sprawdzić efekty krok po kroku?</h2>
              <p>
                Zacznij od szybkiego testu technicznego w <Link href="/darmowy-audyt">darmowym skanerze strony</Link>. Jeśli strona ma dobrą bazę, wystarczy <Link href="/modernizacja-strony">modernizacja strony</Link> oraz <Link href="/opieka-nad-strona">stała opieka 24/7</Link>, która pilnuje, by nowe wpisy były na bieżąco zgłaszane do wyszukiwarek. Przykłady czystego zaplecza i paneli zobaczysz także w dziale <Link href="/przyklady-zaplecza">przykłady zaplecza</Link>.
              </p>
            </div>
            <ul>
              <li>
                <b>1.</b> Uruchom darmowy test swojej domeny (wynik w 3 sekundy).
              </li>
              <li>
                <b>2.</b> Dodaj plik /llms.txt oraz dane Schema.org (LocalBusiness + FAQ).
              </li>
              <li>
                <b>3.</b> Zadbaj o podstrony pod konkretne usługi i miasta działania.
              </li>
              <li>
                <b>4.</b> Podłącz IndexNow i Google Search Console do śledzenia zapytań.
              </li>
              <li>
                <b>5.</b> Utrzymuj wynik 100/100 w szybkości, SEO, RODO i bezpieczeństwie.
              </li>
            </ul>
          </section>

          <GuideFaq items={faq} />
          <div className="shell">
            <GuideAuthor published="22.12.2026" updated="22.12.2026" />
          </div>

          <section className="section guide-cta">
            <div className="shell">
              <span className="section-no">BEZPŁATNY PIERWSZY KROK</span>
              <h2>Sprawdź, czy ChatGPT i Google dobrze widzą Twoją stronę.</h2>
              <p>
                Uruchom bezpłatny skaner na stronie marki Zielona Marka i porównaj swój wynik ze standardem 100/100.
              </p>
              <Link className="button" href="/darmowy-audyt">
                Przetestuj stronę za darmo <span>↗</span>
              </Link>
            </div>
          </section>
        </article>

        <RelatedServices
          items={[
            {
              href: "/darmowy-audyt",
              label: "Bezpłatny skaner strony",
              text: "Sprawdź w 3 sekundy SEO, szybkość, RODO i widoczność w AI.",
            },
            {
              href: "/raport-kondycji-stron",
              label: "Raport kondycji stron",
              text: "Zobacz aktualne statystyki najczęstszych błędów na stronach małych firm.",
            },
            {
              href: "/modernizacja-strony",
              label: "Modernizacja strony",
              text: "Gdy obecna witryna wymaga przyspieszenia i dopasowania pod Google oraz AI.",
            },
          ]}
        />
      </main>
      <QuickWhatsApp />
      <SiteFooter />
    </>
  );
}
