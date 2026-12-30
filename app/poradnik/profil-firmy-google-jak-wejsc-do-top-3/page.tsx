import type { Metadata } from "next";
import Link from "../../SafeLink";
import RelatedServices from "../../RelatedServices";
import { GuideAuthor, GuideBreadcrumbs, GuideFaq } from "../../GuideElements";
import { QuickWhatsApp, SiteFooter, SiteHeader } from "../../SiteChrome";

export const metadata: Metadata = {
  title: "Profil Firmy Google: jak wejść do TOP 3?",
  description:
    "Praktyczny poradnik dla lokalnych firm: 7 kroków optymalizacji Profilu Firmy Google, spójność NAP, opinie i wpisy, które pomagają wejść do TOP 3.",
  alternates: { canonical: "/poradnik/profil-firmy-google-jak-wejsc-do-top-3" },
  openGraph: {
    type: "article",
    title: "Profil Firmy Google: jak wejść do TOP 3 w Mapach Google?",
    description:
      "7 konkretnych elementów lokalnego SEO: kategorie, spójne dane NAP, opinie 5 gwiazdek, regularne wpisy i szybka strona WWW.",
    url: "/poradnik/profil-firmy-google-jak-wejsc-do-top-3",
    publishedTime: "2026-12-22",
    modifiedTime: "2026-12-22",
    images: [{ url: "/og-zielona-marka-20261230.jpg", width: 1200, height: 630, alt: "Profil Firmy Google i lokalne SEO marki Zielona Marka" }],
  },
};

const steps = [
  [
    "Dokładna kategoria główna i 2 do 4 kategorii dodatkowych",
    "Kategoria główna to najsilniejszy sygnał w Mapach Google. Zamiast ogólnej etykiety wybierz dokładną specjalizację (np. Warsztat samochodowy, Firma remontowa, Salon kosmetyczny), a usługi poboczne wpisz w kategoriach dodatkowych.",
  ],
  [
    "100% spójności danych NAP (Nazwa, Adres, Telefon)",
    "Nazwa firmy, numer telefonu, kod pocztowy i obszar działania muszą być identyczne na stronie WWW, w stopce, w danych strukturalnych Schema.org LocalBusiness oraz w Profilu Firmy Google. Rozbieżności obniżają zaufanie algorytmu.",
  ],
  [
    "Regularne opinie klientów i odpowiedzi z nazwą usługi",
    "Google premiuje stały napływ nowych opinii, nie jednorazowy zryw raz na rok. Proś o opinię od razu po udanym zleceniu (najwygodniej przez kartę QR lub krótki link) i odpowiadaj na każdą recenzję w ciągu 48 godzin.",
  ],
  [
    "Krótki wpis w wizytówce co 1 do 2 tygodni",
    "Aktywne profile z nowymi wpisami, zdjęciami z realizacji i aktualnymi godzinami otwarcia częściej utrzymują się w TOP 3. Wystarczy jedno zdjęcie z pracy i 3 zdania z przyciskiem kierującym na stronę WWW.",
  ],
  [
    "Prawdziwe zdjęcia z realizacji zamiast zdjęć ze stocka",
    "Zdjęcia zespołu, lokalu, auta firmowego i gotowych realizacji przed i po budują realne zaufanie. Klienci na telefonie częściej klikają przycisk Zadzwoń, gdy widzą prawdziwą firmę z okolicy.",
  ],
  [
    "Szybka strona internetowa powiązana z wizytówką",
    "Google ocenia również stronę docelową podpiętą do profilu. Jeśli strona ładuje się wolno, rozjeżdża się na telefonie albo brakuje na niej podstron lokalnych, wizytówka traci przewagę nad konkurencją.",
  ],
  [
    "Uzupełniona zakładka Usługi, Produkty oraz Pytania i odpowiedzi",
    "Dodaj wszystkie główne usługi z krótkim opisem i widełkami cenowymi. W sekcji Pytania i odpowiedzi możesz samodzielnie opublikować 4 najczęstsze pytania klientów, dzięki czemu profil odpowiada jeszcze przed telefonem.",
  ],
] as const;

const faq = [
  [
    "Ile czasu zajmuje wejście do TOP 3 w Mapach Google?",
    "Pierwsze wzrosty wyświetleń i telefonów widać zazwyczaj po 4 do 8 tygodniach od uporządkowania kategorii, spójności danych NAP, dodania zdjęć i uruchomienia regularnych opinii oraz wpisów.",
  ],
  [
    "Czy Profil Firmy Google jest bezpłatny?",
    "Tak. Założenie i prowadzenie Profilu Firmy Google jest całkowicie bezpłatne. Płatna może być wyłącznie pomoc w profesjonalnym uporządkowaniu profilu, obsłudze wpisów i połączeniu ze stroną WWW.",
  ],
  [
    "Czy mogę prowadzić wizytówkę Google bez stacjonarnego biura dla klientów?",
    "Tak. Firmy działające z dojazdem (np. remonty, hydraulik, elektryk, projektowanie stron) ustawiają tzw. obszar obsługiwany zamiast publicznego adresu biura, podając konkretne miasta i dzielnice.",
  ],
  [
    "Jak sprawdzić, czy moja strona dobrze wspiera wizytówkę Google?",
    "Uruchom mój bezpłatny skaner na stronie darmowego audytu. W 3 sekundy sprawdzisz szybkość mobilną, dane strukturalne Schema.org, klikalny telefon i podstawy lokalnego SEO.",
  ],
] as const;

export default function GbpTop3GuidePage() {
  const url = "https://zielona-marka.pl/poradnik/profil-firmy-google-jak-wejsc-do-top-3";
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: "Profil Firmy Google: jak wejść do TOP 3 w Mapach Google?",
    description: metadata.description,
    image: "https://zielona-marka.pl/og-zielona-marka-20261230.jpg",
    datePublished: "2026-12-22",
    dateModified: "2026-12-22",
    author: { "@id": "https://zielona-marka.pl/#lukasz-st-cz" },
    publisher: { "@id": "https://zielona-marka.pl/#business" },
    mainEntityOfPage: url,
  };
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Strona główna", item: "https://zielona-marka.pl/" },
      { "@type": "ListItem", position: 2, name: "Poradniki", item: "https://zielona-marka.pl/poradnik" },
      { "@type": "ListItem", position: 3, name: "Profil Firmy Google: jak wejść do TOP 3?", item: url },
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
            <GuideBreadcrumbs current="Profil Firmy Google: TOP 3" />
            <span className="eyebrow">
              <i />
              PORADNIK LOKALNEGO SEO · MAPY GOOGLE
            </span>
            <h1>
              Profil Firmy Google: <em>jak wejść do TOP 3 w swojej okolicy?</em>
            </h1>
            <p>
              Trzy pierwsze wyniki w Mapach Google zbierają większość lokalnych telefonów od klientów z okolicy.
              Sprawdź 7 konkretnych ustawień wizytówki i strony WWW, które naprawdę decydują o widoczności lokalnej.
            </p>
            <div className="hero-actions">
              <a className="button" href="#kroki">
                Zobacz 7 kroków <span>↓</span>
              </a>
              <Link className="text-link" href="/darmowy-audyt">
                Sprawdź swoją stronę w 3 sekundy <span>↗</span>
              </Link>
            </div>
          </header>

          <aside className="shell zm-guide-highlights" aria-label="Krótka odpowiedź">
            <div>
              <span>01 / FUNDAMENT</span>
              <h2>Kategoria + NAP</h2>
              <p>Dokładna kategoria główna i w 100% identyczny telefon oraz obszar na stronie i w Google.</p>
            </div>
            <div>
              <span>02 / AKTYWNOŚĆ</span>
              <h2>Opinie i wpisy</h2>
              <p>Stały napływ opinii z odpowiedziami i 1 krótki wpis co 1 do 2 tygodni dają sygnał żywej firmy.</p>
            </div>
            <div>
              <span>03 / STRONA WWW</span>
              <h2>Wsparcie techniczne</h2>
              <p>Szybka strona mobilna z danymi Schema.org LocalBusiness i lokalną treścią wzmacnia całą wizytówkę.</p>
            </div>
          </aside>

          <section className="section guide-reasons" id="kroki">
            <div className="shell">
              <div className="section-head">
                <div>
                  <span className="section-no">7 KROKÓW LOKALNEGO SEO</span>
                  <h2>Co poprawić w Profilu Firmy Google i na stronie?</h2>
                </div>
                <p>
                  Nie potrzebujesz drogich agencji ani sztucznych sztuczek. Liczy się konsekwencja, kompletne dane
                  oraz szybka, wiarygodna strona powiązana z wizytówką.
                </p>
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
              <span className="section-no">POŁĄCZENIE WIZYTÓWKI ZE STRONĄ</span>
              <h2>Wizytówka Google i strona WWW działają razem.</h2>
              <p>
                Zobacz mój <Link href="/raport-kondycji-stron">raport kondycji stron małych firm</Link>, sprawdź
                pakiety <Link href="/opieka-nad-strona">obsługi Profilu Google i lokalnej widoczności</Link> oraz
                zobacz, jak układam <Link href="/strony-internetowe-marki">strony dla lokalnych firm w Markach i Warszawie</Link>.
              </p>
            </div>
            <ul>
              <li><b>1.</b> Sprawdź spójność numeru telefonu i godzin na stronie i w Google.</li>
              <li><b>2.</b> Podlinkuj w wizytówce szybką stronę z czytelną ofertą na telefonie.</li>
              <li><b>3.</b> Uruchom prostą prośbę o opinię po każdym zakończonym zleceniu.</li>
              <li><b>4.</b> Publikuj regularny krótki wpis z realizacji co 7 do 14 dni.</li>
            </ul>
          </section>

          <GuideFaq items={faq} />
          <div className="shell">
            <GuideAuthor published="22.12.2026" updated="22.12.2026" />
          </div>

          <section className="section guide-cta">
            <div className="shell">
              <span className="section-no">SPRAWDŹ SWOJĄ WIDOCZNOŚĆ</span>
              <h2>Przetestuj swoją stronę w 3 sekundy zanim zainwestujesz w reklamy.</h2>
              <p>
                Mój skaner sprawdzi podstawy SEO, lokalnych danych Schema.org, szybkości na telefonie oraz gotowości
                pod wyszukiwarki AI całkowicie bezpłatnie.
              </p>
              <Link className="button" href="/darmowy-audyt">
                Uruchom bezpłatny audyt <span>↗</span>
              </Link>
            </div>
          </section>
        </article>
        <RelatedServices
          items={[
            {
              href: "/opieka-nad-strona",
              label: "Obsługa Profilu Google",
              text: "Regularne wpisy, kontrola danych firmy i miesięczne raporty widoczności od 299 zł netto.",
            },
            {
              href: "/oferta",
              label: "Strony internetowe: cennik",
              text: "Zobacz 4 pakiety stron WWW z powiązaniem z Profilem Firmy Google i hostingiem na start w cenie.",
            },
            {
              href: "/poradnik/jak-pojawic-sie-w-chatgpt-i-ai-google",
              label: "Widoczność w ChatGPT i AI",
              text: "Sprawdź, jak przygotować stronę lokalnej firmy pod polecenia asystentów AI.",
            },
          ]}
        />
      </main>
      <QuickWhatsApp />
      <SiteFooter />
    </>
  );
}
