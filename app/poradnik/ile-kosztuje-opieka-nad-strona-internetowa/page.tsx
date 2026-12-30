import type { Metadata } from "next";
import Link from "../../SafeLink";
import RelatedServices from "../../RelatedServices";
import { GuideAuthor, GuideBreadcrumbs, GuideFaq } from "../../GuideElements";
import { QuickWhatsApp, SiteFooter, SiteHeader } from "../../SiteChrome";

export const metadata: Metadata = {
  title: "Ile kosztuje opieka nad stroną internetową?",
  description:
    "Porównanie kosztów opieki nad stroną WWW od 79 zł netto miesięcznie: monitoring 24/7, SSL, kopie, aktualizacje oraz kiedy wystarczy jednorazowa pomoc.",
  alternates: { canonical: "/poradnik/ile-kosztuje-opieka-nad-strona-internetowa" },
  openGraph: {
    type: "article",
    title: "Ile kosztuje opieka nad stroną internetową i kiedy warto?",
    description:
      "Realne koszty utrzymania i opieki nad stroną firmową: monitoring 24/7, SSL, kopie zapasowe, WordPress vs nowoczesne lekkie strony.",
    url: "/poradnik/ile-kosztuje-opieka-nad-strona-internetowa",
    publishedTime: "2026-12-22",
    modifiedTime: "2026-12-22",
    images: [{ url: "/og-zielona-marka-20261230.jpg", width: 1200, height: 630, alt: "Opieka nad stroną internetową marki Zielona Marka" }],
  },
};

const tiers = [
  [
    "79 do 150 zł netto / mies.: Monitoring 24/7 i spokój techniczny",
    "Kontrola dostępności strony co minutę, pilnowanie certyfikatu SSL, terminu odnowienia domeny, działania formularza kontaktowego i comiesięczny raport stanu witryny. Idealne dla lekkich stron firmowych.",
  ],
  [
    "200 do 450 zł netto / mies.: Opieka nad WordPressem + aktualizacje",
    "Niezbędne, gdy strona stoi na WordPressie z wtyczkami: regularne kopie zapasowe, bezpieczne aktualizacje wtyczek i motywu, usuwanie luk bezpieczeństwa oraz drobne poprawki treści w abonamencie.",
  ],
  [
    "499 do 900 zł netto / mies.: Opieka + rozwój lokalnego SEO i Google",
    "Poza pełnym monitoringiem obejmuje regularne wpisy w Profilu Firmy Google, nowe treści poradnikowe lub ofertowe na stronę oraz comiesięczny plan wzrostu widoczności w Google i AI.",
  ],
  [
    "0 zł abonamentu: Jednorazowe zlecenia na żądanie",
    "Jeśli strona jest nowoczesna, bez ciężkich wtyczek i rzadko zmieniasz cennik, nie musisz płacić co miesiąc. Płacisz tylko wtedy, gdy faktycznie potrzebujesz nowej sekcji albo zmiany oferty.",
  ],
] as const;

const faq = [
  [
    "Czy każda strona firmowa wymaga płatnej opieki miesięcznej?",
    "Nie. Strony oparte o WordPress z wieloma wtyczkami wymagają stałych aktualizacji bezpieczeństwa. Nowoczesne, lekkie strony bez bazy wtyczek są bezobsługowe, więc stała opieka jest w pełni dobrowolna.",
  ],
  [
    "Co się stanie, jeśli nikt nie pilnuje strony przez rok?",
    "Najczęstsze problemy to wygasły certyfikat SSL (czerwone ostrzeżenie w przeglądarce), niedziałający formularz po aktualizacji poczty, nieodnowiona domena albo spadek szybkości na telefonie.",
  ],
  [
    "Czy w cenie opieki jest domena i hosting?",
    "W Zielona Marka hosting strony firmowej i certyfikat SSL są na start w cenie wykonania strony, bez opłat miesięcznych. Jedynym obowiązkowym kosztem rocznym jest przedłużenie własnej domeny u rejestratora.",
  ],
  [
    "Jak sprawdzić, czy moja obecna strona ma ukryte awarie?",
    "Możesz uruchomić mój bezpłatny skaner na stronie darmowego audytu. W 3 sekundy sprawdzisz dostępność, certyfikat SSL, szybkość, błędy SEO i gotowość pod RODO.",
  ],
] as const;

export default function WebsiteCareCostGuidePage() {
  const url = "https://zielona-marka.pl/poradnik/ile-kosztuje-opieka-nad-strona-internetowa";
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: "Ile kosztuje opieka nad stroną internetową i kiedy warto?",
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
      { "@type": "ListItem", position: 3, name: "Ile kosztuje opieka nad stroną internetową?", item: url },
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
            <GuideBreadcrumbs current="Ile kosztuje opieka nad stroną?" />
            <span className="eyebrow">
              <i />
              PORADNIK KOSZTÓW UTRZYMANIA · OPIEKA WWW
            </span>
            <h1>
              Ile kosztuje <em>opieka nad stroną internetową</em> i kiedy warto?
            </h1>
            <p>
              Podstawowy monitoring 24/7 zaczyna się od 79 zł netto miesięcznie, obsługa rozbudowanego WordPressa to
              zwykle 200 do 450 zł, a pakiet z rozwojem lokalnego SEO kosztuje od 499 zł netto. Zobacz, za co naprawdę
              płacisz i kiedy abonament nie jest potrzebny.
            </p>
            <div className="hero-actions">
              <a className="button" href="#przedzialy">
                Porównaj przedziały cenowe <span>↓</span>
              </a>
              <Link className="text-link" href="/opieka-nad-strona">
                Zobacz pakiety opieki Zielona Marka <span>↗</span>
              </Link>
            </div>
          </header>

          <aside className="shell zm-guide-highlights" aria-label="Podsumowanie kosztów">
            <div>
              <span>01 / MONITORING 24/7</span>
              <h2>od 79 zł netto</h2>
              <p>Automatyczne pilnowanie działania strony, SSL, domeny, formularza i raport 30 dni.</p>
            </div>
            <div>
              <span>02 / PROFIL GOOGLE</span>
              <h2>od 299 zł netto</h2>
              <p>Regularne wpisy w Mapach Google, kontrola danych firmy i raport telefonów oraz wyświetleń.</p>
            </div>
            <div>
              <span>03 / BEZ ABONAMENTU</span>
              <h2>150 zł / godz.</h2>
              <p>Pojedyncze zmiany treści lub zdjęć zlecane tylko wtedy, gdy tego potrzebujesz.</p>
            </div>
          </aside>

          <section className="section guide-reasons" id="przedzialy">
            <div className="shell">
              <div className="section-head">
                <div>
                  <span className="section-no">REALNE WIDEŁKI RYNKOWE</span>
                  <h2>Cztery modele utrzymania strony firmowej.</h2>
                </div>
                <p>
                  Zanim podpiszesz abonament na opiekę, sprawdź, czy płacisz za realne bezpieczeństwo i rozwój, czy za
                  utrzymywanie starej technologii, którą taniej jest raz dobrze zmodernizować.
                </p>
              </div>
              <ol>
                {tiers.map(([title, text], index) => (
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
              <span className="section-no">POLICZ KOSZT NA 3 LATA</span>
              <h2>Nie przepłacaj za utrzymanie wolnej strony.</h2>
              <p>
                Sprawdź mój pełny cennik <Link href="/opieka-nad-strona">opieki nad stroną i kosztów utrzymania</Link>,
                porównaj opcje <Link href="/modernizacja-strony">modernizacji istniejącej witryny</Link>, przetestuj
                nowy układ w <Link href="/projektuj-strone">kreatorze ZM Studio</Link> albo zobacz{" "}
                <Link href="/oferta#kalkulator-pelnego-kosztu">kalkulator pełnego kosztu strony</Link>.
              </p>
            </div>
            <ul>
              <li><b>1.</b> Upewnij się, że domena jest zarejestrowana bezpośrednio na Twoją firmę.</li>
              <li><b>2.</b> Sprawdź, ile kosztuje odnowienie domeny i hostingu w drugim roku.</li>
              <li><b>3.</b> Zadbaj o automatyczne alerty przy awarii strony lub wygasaniu SSL.</li>
              <li><b>4.</b> Przetestuj formularz kontaktowy co najmniej raz w miesiącu.</li>
            </ul>
          </section>

          <GuideFaq items={faq} />
          <div className="shell">
            <GuideAuthor published="22.12.2026" updated="22.12.2026" />
          </div>

          <section className="section guide-cta">
            <div className="shell">
              <span className="section-no">BEZPŁATNY AUDYT W 3 SEKUNDY</span>
              <h2>Sprawdź, w jakiej kondycji jest dziś Twoja strona.</h2>
              <p>
                Uruchom mój darmowy skaner i od razu zobacz wynik bezpieczeństwa, szybkości, SEO oraz gotowości pod AI
                wobec standardu 100/100 marki Zielona Marka.
              </p>
              <Link className="button" href="/darmowy-audyt">
                Sprawdź stronę za darmo <span>↗</span>
              </Link>
            </div>
          </section>
        </article>
        <RelatedServices
          items={[
            {
              href: "/opieka-nad-strona",
              label: "Pakiety opieki od 79 zł",
              text: "Monitoring 24/7, obsługa Profilu Google i lokalna widoczność bez długich umów.",
            },
            {
              href: "/poradnik/ile-kosztuje-strona-dla-malej-firmy",
              label: "Ile kosztuje nowa strona?",
              text: "Porównaj 4 poziomy wykonania strony i koszty, które pojawiają się po pierwszym roku.",
            },
            {
              href: "/poradnik/profil-firmy-google-jak-wejsc-do-top-3",
              label: "Profil Firmy Google TOP 3",
              text: "7 kroków lokalnego SEO, które wzmacniają widoczność Twojej firmy w Mapach Google.",
            },
          ]}
        />
      </main>
      <QuickWhatsApp />
      <SiteFooter />
    </>
  );
}
