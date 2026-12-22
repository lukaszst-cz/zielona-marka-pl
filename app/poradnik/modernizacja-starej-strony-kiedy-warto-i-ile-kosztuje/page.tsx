import type { Metadata } from "next";
import Link from "../../SafeLink";
import RelatedServices from "../../RelatedServices";
import { GuideAuthor, GuideBreadcrumbs, GuideFaq } from "../../GuideElements";
import { QuickWhatsApp, SiteFooter, SiteHeader } from "../../SiteChrome";

export const metadata: Metadata = {
  title: "Modernizacja starej strony WWW: kiedy poprawić, a kiedy zrobić od nowa?",
  description:
    "Sprawdź, jak bezpiecznie zmodernizować starą stronę firmową bez utraty pozycji w Google, ile to kosztuje i kiedy lepiej zbudować nową witrynę od zera.",
  alternates: { canonical: "/poradnik/modernizacja-starej-strony-kiedy-warto-i-ile-kosztuje" },
  openGraph: {
    type: "article",
    title: "Modernizacja starej strony internetowej: kiedy warto i ile kosztuje?",
    description:
      "Prosta checklista dla właściciela firmy: zachowanie domeny i linków SEO, przyspieszenie na telefonie i realne koszty modernizacji.",
    url: "/poradnik/modernizacja-starej-strony-kiedy-warto-i-ile-kosztuje",
    publishedTime: "2026-12-22",
    modifiedTime: "2026-12-22",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Modernizacja starej strony internetowej, poradnik marki Zielona Marka" }],
  },
};

const criteria = [
  [
    "Kiedy wystarczy szybka modernizacja techniczna",
    "Gdy układ strony jest czytelny i aktualny, ale kuleją elementy techniczne: wolne ładowanie na telefonie, brak opisów meta i alt, błędy RODO, brak pliku llms.txt lub słabe nagłówki H1.",
  ],
  [
    "Kiedy lepiej zbudować nową, lekką stronę pod tą samą domeną",
    "Gdy stara strona powstała ponad 5 lat temu, rozjeżdża się na smartfonach, opiera się na ciężkim szablonie z kilkudziesięcioma wtyczkami albo każda zmiana tekstu grozi awarią.",
  ],
  [
    "Jak nie stracić dotychczasowej pozycji w Google",
    "Zawsze zachowujemy tę samą domenę, przenosimy najważniejsze adresy podstron albo ustawiamy czyste przekierowania 301 oraz zachowujemy tytuły i treści, na które strona już się wyświetla.",
  ],
  [
    "Co daje największy skok zapytań po modernizacji",
    "Wyraźny przycisk telefonu na górze ekranu, uproszczona oferta z widełkami cenowymi, szybsze otwieranie strony poniżej 1 sekundy oraz czytelny formularz kontaktowy bez zbędnych pól.",
  ],
  [
    "Ile realnie trwa i kosztuje modernizacja",
    "Szybka naprawa techniczna i SEO to zwykle 2 do 4 dni roboczych (od 490 zł netto). Pełne odświeżenie wyglądu i kodu z zachowaniem domeny trwa zazwyczaj 7 do 14 dni roboczych.",
  ],
] as const;

const faq = [
  [
    "Czy podczas modernizacji moja stara strona przestanie działać?",
    "Nie. Nową lub odświeżoną wersję przygotowujemy na osobnym adresie testowym. Dopiero po Twojej pełnej akceptacji przełączamy domenę, dzięki czemu strona i poczta działają bez przerwy.",
  ],
  [
    "Czy przy modernizacji stracę firmowe adresy e-mail?",
    "Nie. Konfiguracja rekordów pocztowych (MX, SPF, DMARC) pozostaje nienaruszona, a dodatkowo sprawdzamy jej poprawność automatycznym monitoringiem poczty.",
  ],
  [
    "Jak sprawdzić przed podjęciem decyzji, co dokładnie wymaga poprawy?",
    "Wpisz swój adres w darmowym skanerze na zielona-marka.pl/darmowy-audyt. W 3 sekundy dostaniesz ocenę 6 obszarów oraz konkretne wskazówki.",
  ],
] as const;

export default function ModernizationGuidePage() {
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": "https://zielona-marka.pl/poradnik/modernizacja-starej-strony-kiedy-warto-i-ile-kosztuje#article",
    headline: "Modernizacja starej strony internetowej: kiedy warto poprawić, a kiedy zrobić od nowa?",
    description: metadata.description,
    image: "https://zielona-marka.pl/og.jpg",
    datePublished: "2026-12-22",
    dateModified: "2026-12-22",
    author: { "@id": "https://zielona-marka.pl/#lukasz-st-cz" },
    publisher: { "@id": "https://zielona-marka.pl/#business" },
    mainEntityOfPage: "https://zielona-marka.pl/poradnik/modernizacja-starej-strony-kiedy-warto-i-ile-kosztuje",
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
        name: "Modernizacja starej strony WWW",
        item: "https://zielona-marka.pl/poradnik/modernizacja-starej-strony-kiedy-warto-i-ile-kosztuje",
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
            <GuideBreadcrumbs current="Modernizacja starej strony WWW" />
            <span className="eyebrow">
              <i />
              PORADNIK · MODERNIZACJA I SEO
            </span>
            <h1>
              Modernizacja <em>starej strony WWW</em>: poprawić czy zrobić od nowa?
            </h1>
            <p>
              Wiele firm ma już stronę od kilku lat, ale czuje, że przestała przynosić telefony. Zobacz prosty sposób oceny, co da się szybko naprawić, a kiedy lepiej postawić lekką, nowoczesną wersję pod tą samą domeną.
            </p>
            <div className="hero-actions">
              <Link className="button" href="/darmowy-audyt">
                Przetestuj swoją stronę w 3 sekundy <span>↗</span>
              </Link>
              <Link className="text-link" href="/modernizacja-strony">
                Zobacz usługę modernizacji <span>↗</span>
              </Link>
            </div>
          </header>

          <section className="section shell guide-intro">
            <div>
              <span className="section-no">DANE Z AUDYTÓW</span>
              <h2>Zanim zdecydujesz, sprawdź twarde liczby.</h2>
            </div>
            <p>
              W naszym zestawieniu <Link href="/raport-kondycji-stron">raport kondycji stron małych firm w Polsce</Link> widać, że ponad połowa starszych witryn traci klientów nie przez sam wygląd, ale przez wolne działanie na telefonie, braki SEO oraz brak przygotowania pod wyszukiwarki AI (więcej w poradniku{" "}
              <Link href="/poradnik/jak-pojawic-sie-w-chatgpt-i-ai-google">jak pojawić się w ChatGPT i Google AI</Link>).
            </p>
          </section>

          <section className="section guide-reasons" id="kryteria">
            <div className="shell">
              <div className="section-head">
                <div>
                  <span className="section-no">5 KRYTERIÓW DECYZJI</span>
                  <h2>Jak podjąć rozsądną decyzję bez przepłacania.</h2>
                </div>
                <p>Każdą modernizację w Zielona Marka planujemy tak, aby zachować domenę, pocztę i historię w Google.</p>
              </div>
              <ol>
                {criteria.map(([title, text], index) => (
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

          <GuideFaq items={faq} />
          <div className="shell">
            <GuideAuthor published="22.12.2026" updated="22.12.2026" />
          </div>

          <section className="section guide-cta">
            <div className="shell">
              <span className="section-no">BEZPŁATNY TEST</span>
              <h2>Sprawdź wynik swojej obecnej strony i porównaj ze standardem 100/100.</h2>
              <p>
                Po modernizacji możesz też włączyć <Link href="/opieka-nad-strona">stałą opiekę 24/7</Link>, dzięki której 27 botów pilnuje szybkości, SSL, poczty i bezpieczeństwa każdego dnia.
              </p>
              <Link className="button" href="/darmowy-audyt">
                Uruchom bezpłatny skaner strony <span>↗</span>
              </Link>
            </div>
          </section>
        </article>

        <RelatedServices
          items={[
            {
              href: "/modernizacja-strony",
              label: "Modernizacja strony WWW",
              text: "Odświeżenie wyglądu, szybkości i SEO bez utraty domeny.",
            },
            {
              href: "/darmowy-audyt",
              label: "Bezpłatny skaner strony",
              text: "Sprawdź w 3 sekundy obecny wynik swojej strony.",
            },
            {
              href: "/opieka-nad-strona",
              label: "Opieka nad stroną 24/7",
              text: "Ciągły monitoring i comiesięczny raport kondycji strony.",
            },
          ]}
        />
      </main>
      <QuickWhatsApp />
      <SiteFooter />
    </>
  );
}
