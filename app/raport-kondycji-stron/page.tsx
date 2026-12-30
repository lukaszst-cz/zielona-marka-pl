import type { Metadata } from "next";
import Link from "../SafeLink";
import { QuickWhatsApp, SiteFooter, SiteHeader } from "../SiteChrome";
import LiveBenchmarkNumbers from "./LiveBenchmarkNumbers";

export const metadata: Metadata = {
  title: "Raport kondycji stron małych firm w Polsce",
  description:
    "Aktualne statystyki stron małych firm w Polsce: średni wynik SEO, gotowość na wyszukiwarki AI (ChatGPT, Perplexity), szybkość mobilna oraz RODO.",
  alternates: { canonical: "/raport-kondycji-stron" },
  openGraph: {
    title: "Raport kondycji stron małych firm w Polsce | Zielona Marka",
    description:
      "Zobacz najczęstsze błędy techniczne na stronach małych firm i porównaj własną witrynę ze standardem 100/100 marki Zielona Marka.",
    images: [{ url: "/og-zielona-marka-20261230.jpg", alt: "Raport kondycji stron internetowych marki Zielona Marka" }],
  },
};

export default function WebsiteConditionReportPage() {
  const datasetJsonLd = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "Raport kondycji technicznej stron internetowych małych firm w Polsce",
    description:
      "Anonimowe zestawienie parametrów technicznych, SEO, szybkości mobilnej, zgodności z RODO oraz widoczności w wyszukiwarkach AI dla polskich małych i średnich firm.",
    url: "https://zielona-marka.pl/raport-kondycji-stron",
    inLanguage: "pl-PL",
    isAccessibleForFree: true,
    creator: {
      "@type": "Organization",
      name: "Zielona Marka",
      url: "https://zielona-marka.pl",
    },
  };

  const breadcrumbsJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Strona główna", item: "https://zielona-marka.pl/" },
      { "@type": "ListItem", position: 2, name: "Raport kondycji stron", item: "https://zielona-marka.pl/raport-kondycji-stron" },
    ],
  };

  return (
    <>
      <SiteHeader />
      <main className="zm-public legal shell">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([datasetJsonLd, breadcrumbsJsonLd]) }}
        />
        <span className="section-no">DANE NA ŻYWO · BADANIE TECHNICZNE STRON FIRMOWYCH</span>
        <h1>Kondycja stron internetowych małych firm w Polsce.</h1>
        <p className="legal-lead">
          Poniższe zestawienie pokazuje anonimowe wyniki automatycznych przeglądów technicznych wykonywanych przez system monitoringu WebControl marki Zielona Marka. Sprawdzamy 6 praktycznych obszarów: bezpieczeństwo HTTPS, widoczność w Google (SEO), szybkość na telefonie, gotowość pod odpowiedzi AI (ChatGPT i Perplexity), wymogi RODO oraz wygodę kontaktu dla klienta.
        </p>

        <LiveBenchmarkNumbers />

        <section style={{ marginTop: "28px", display: "grid", gap: "14px" }}>
          <h2>Co oznaczają te liczby dla lokalnej firmy usługowej?</h2>
          <p>
            Większość klientów szuka dziś usług lokalnych na smartfonie. Dotyczy to zarówno branż technicznych, takich jak <Link href="/strony-dla-warsztatow">strony internetowe dla warsztatów samochodowych</Link>, jak i usług osobistych, takich jak <Link href="/strony-dla-beauty">strony dla salonów beauty</Link> oraz szeroko pojęte <Link href="/strony-dla-firm-uslugowych">strony dla firm usługowych</Link> w miastach pokroju <Link href="/strony-internetowe-marki">Marki i okolice Warszawy</Link>.
          </p>
          <p>
            Gdy strona ładuje się zbyt wolno, nie ma czytelnego przycisku telefonu albo nie posiada poprawnych nagłówków i pliku <code>llms.txt</code> dla wyszukiwarek AI, potencjalny klient wraca do wyników wyszukiwania i wybiera konkurenta. W wielu przypadkach nie trzeba budować wszystkiego od zera: dobrze przeprowadzona <Link href="/modernizacja-strony">modernizacja strony internetowej</Link> oraz późniejsza <Link href="/opieka-nad-strona">stała opieka nad stroną 24/7</Link> pozwalają utrzymać wynik 100/100 przez cały rok.
          </p>
          <p>
            Praktyczne wskazówki dla właścicieli firm publikujemy także regularnie w dziale <Link href="/poradnik">poradnik o stronach firmowych</Link>.
          </p>

          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", alignItems: "center", marginTop: "10px" }}>
            <Link className="button" href="/darmowy-audyt">
              Sprawdź własną stronę w 3 sekundy za darmo <span>↗</span>
            </Link>
            <Link className="text-link" href="/oferta">
              Zobacz pakiety i cennik marki Zielona Marka ↗
            </Link>
          </div>
        </section>
      </main>
      <QuickWhatsApp />
      <SiteFooter />
    </>
  );
}
