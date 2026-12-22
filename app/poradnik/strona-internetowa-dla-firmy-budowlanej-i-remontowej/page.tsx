import type { Metadata } from "next";
import Link from "../../SafeLink";
import RelatedServices from "../../RelatedServices";
import { GuideAuthor, GuideBreadcrumbs, GuideFaq } from "../../GuideElements";
import { QuickWhatsApp, SiteFooter, SiteHeader } from "../../SiteChrome";

export const metadata: Metadata = {
  title: "Strona internetowa dla firmy budowlanej i remontowej: co powinna zawierać?",
  description:
    "Praktyczny poradnik dla ekip remontowych, budowlanych i wykończeniowych: jakie elementy strony WWW budują zaufanie inwestorów i przynoszą konkretne zapytania z Google.",
  alternates: { canonical: "/poradnik/strona-internetowa-dla-firmy-budowlanej-i-remontowej" },
  openGraph: {
    type: "article",
    title: "Strona internetowa dla firmy budowlanej i remontowej | Zielona Marka",
    description:
      "Jak zaprojektować stronę ekipy remontowej lub budowlanej, żeby klient z telefonu od razu widział zakres prac, realizacje przed i po oraz obszar dojazdu.",
    url: "/poradnik/strona-internetowa-dla-firmy-budowlanej-i-remontowej",
    publishedTime: "2026-12-22",
    modifiedTime: "2026-12-22",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Strona internetowa dla firmy budowlanej i remontowej marki Zielona Marka" }],
  },
};

const essentials = [
  [
    "Jasny zakres prac i specjalizacja już na pierwszym ekranie",
    "Inwestor w kilka sekund sprawdza, czy robisz remonty mieszkań pod klucz, łazienki, elewacje, dachy czy stan surowy. Konkretna lista usług od razu odfiltrowuje nietrafione telefony.",
  ],
  [
    "Realizacje przed i po z krótkim opisem zakresu",
    "W branży budowlanej zdjęcia własnych realizacji sprzedają lepiej niż najdłuższy tekst. Wystarczy 6 do 10 wyraźnych zdjęć z informacją: miasto, metraż, zakres prac i czas trwania.",
  ],
  [
    "Obszar działania i konkretne miejscowości",
    "Klienci szukają ekip lokalnie, wpisując np. remont mieszkania Marki, wykończenia Ząbki lub ekipa remontowa Warszawa. Wymienienie miejscowości i powiatów pomaga w lokalnym SEO.",
  ],
  [
    "Prosty formularz wyceny i klikalny numer telefonu",
    "Właściciel mieszkania często dzwoni prosto z budowy lub z telefonu wieczorem. Przycisk Zadzwoń oraz krótki formularz (rodzaj prac, metraż, miasto, orientacyjny termin) skracają rozmowę o połowę.",
  ],
  [
    "Zasady współpracy, umowa i orientacyjne widełki",
    "Nawet krótka informacja o bezpłatnym pomiarze, umowie na piśmie, harmonogramie płatności etapami i gwarancji na wykonane prace buduje ogromną przewagę nad ogłoszeniami bez strony.",
  ],
  [
    "Szybka wersja mobilna, SEO i widoczność w AI",
    "Ciężkie galerie zdjęć potrafią zawiesić telefon na słabym zasięgu. Lekkie obrazy WebP z opisami alt, plik llms.txt i dane LocalBusiness sprawiają, że stronę polecają zarówno Google, jak i ChatGPT.",
  ],
] as const;

const faq = [
  [
    "Czy firma budowlana potrzebuje strony WWW, skoro ma zlecenia z polecenia?",
    "Tak. Nawet klient z polecenia wpisuje nazwę firmy w Google, żeby zobaczyć zdjęcia realizacji i upewnić się, że ma do czynienia z rzetelnym wykonawcą. Strona podnosi też stawkę, jaką możesz spokojnie zaproponować.",
  ],
  [
    "Ile kosztuje prosta strona dla firmy remontowej lub budowlanej?",
    "Przejrzysta strona wizytówka z galerią realizacji, opisem usług i formularzem wyceny zaczyna się od 899 zł netto, a rozbudowana strona firmowa z podstronami na usługi i miasta od 1 499 zł netto.",
  ],
  [
    "Co jeśli nie mam jeszcze profesjonalnych zdjęć z budów?",
    "Na start wystarczą czyste, wyraźne zdjęcia zrobione współczesnym telefonem w świetle dziennym. Pomagamy je odpowiednio wykadrować, skompresować i opisać pod Google.",
  ],
  [
    "Jak szybko strona może zacząć zdobywać zapytania lokalne?",
    "Podstawowe indeksowanie w Google i Bing (przez IndexNow) trwa zwykle kilka dni. Przy połączeniu strony z dobrze uzupełnioną wizytówką Google pierwsze zapytania pojawiają się często w pierwszych tygodniach.",
  ],
] as const;

export default function ConstructionGuidePage() {
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": "https://zielona-marka.pl/poradnik/strona-internetowa-dla-firmy-budowlanej-i-remontowej#article",
    headline: "Strona internetowa dla firmy budowlanej i remontowej: co powinna zawierać?",
    description: metadata.description,
    image: "https://zielona-marka.pl/og.jpg",
    datePublished: "2026-12-22",
    dateModified: "2026-12-22",
    author: { "@id": "https://zielona-marka.pl/#lukasz-st-cz" },
    publisher: { "@id": "https://zielona-marka.pl/#business" },
    mainEntityOfPage: "https://zielona-marka.pl/poradnik/strona-internetowa-dla-firmy-budowlanej-i-remontowej",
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
        name: "Strona dla firmy budowlanej i remontowej",
        item: "https://zielona-marka.pl/poradnik/strona-internetowa-dla-firmy-budowlanej-i-remontowej",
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
            <GuideBreadcrumbs current="Strona dla firmy budowlanej i remontowej" />
            <span className="eyebrow">
              <i />
              PORADNIK BRANŻOWY · BUDOWNICTWO I REMONTY
            </span>
            <h1>
              Strona dla firmy <em>budowlanej i remontowej</em>, która zdobywa zlecenia.
            </h1>
            <p>
              Inwestor szukający ekipy do remontu mieszkania lub budowy domu podejmuje decyzję wartą dziesiątki tysięcy złotych. Przejrzysta strona internetowa od razu odróżnia rzetelną firmę od przypadkowego ogłoszenia.
            </p>
            <div className="hero-actions">
              <Link className="button" href="/darmowy-audyt">
                Sprawdź swoją obecną stronę za darmo <span>↗</span>
              </Link>
              <Link className="text-link" href="/oferta">
                Zobacz pakiety i cennik <span>↗</span>
              </Link>
            </div>
          </header>

          <section className="section shell guide-intro">
            <div>
              <span className="section-no">PRZYKŁADY Z BRANŻY</span>
              <h2>Pokaż konkrety, nie ogólne hasła o najwyższej jakości.</h2>
            </div>
            <p>
              W portfolio marki Zielona Marka możesz podejrzeć gotowe przykłady układów i narzędzi wyceny dla firm z branży: <Link href="/portfolio/excel-budowa">koncepcja dla firmy budowlanej</Link>, <Link href="/portfolio/excel-remonty">koncepcja dla firmy remontowej</Link> oraz <Link href="/portfolio/excel-wycena">kalkulator wyceny usług</Link>. Zobacz też szerszy opis dla <Link href="/strony-dla-firm-uslugowych">firm usługowych</Link> oraz ofertę lokalną dla <Link href="/strony-internetowe-marki">Marek, Ząbek, Wołomina i Warszawy</Link>.
            </p>
          </section>

          <section className="section guide-reasons" id="elementy">
            <div className="shell">
              <div className="section-head">
                <div>
                  <span className="section-no">6 KLUCZOWYCH ELEMENTÓW</span>
                  <h2>Co musi znaleźć się na stronie ekipy budowlanej.</h2>
                </div>
                <p>Każdy z tych punktów bezpośrednio zwiększa liczbę konkretnych telefonów i zapytań o wycenę.</p>
              </div>
              <ol>
                {essentials.map(([title, text], index) => (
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
              <span className="section-no">KOLEJNY KROK</span>
              <h2>Chcesz odświeżyć stronę firmy budowlanej albo zacząć od zera?</h2>
              <p>
                Sprawdź swoją obecną witrynę w 3 sekundy albo ułóż wstępny układ w <Link href="/projektuj-strone">kreatorze ZM Studio</Link>.
              </p>
              <Link className="button" href="/bezplatna-koncepcja-strony">
                Zamów bezpłatną koncepcję strony <span>↗</span>
              </Link>
            </div>
          </section>
        </article>

        <RelatedServices
          items={[
            {
              href: "/strony-dla-firm-uslugowych",
              label: "Strony dla firm usługowych",
              text: "Zakres prac i przykłady rozwiązań dla lokalnych wykonawców.",
            },
            {
              href: "/poradnik/ile-kosztuje-strona-dla-malej-firmy",
              label: "Ile kosztuje strona?",
              text: "Porównanie prostej wizytówki i rozbudowanej strony firmowej.",
            },
            {
              href: "/maly-crm-dla-firm",
              label: "Mały CRM dla zapytań",
              text: "Uporządkuj wyceny, terminy pomiarów i kontakt z inwestorami.",
            },
          ]}
        />
      </main>
      <QuickWhatsApp />
      <SiteFooter />
    </>
  );
}
