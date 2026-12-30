import type { Metadata } from "next";
import Link from "../SafeLink";
import { QuickWhatsApp, SiteFooter, SiteHeader } from "../SiteChrome";

export const metadata: Metadata = {
  title: "Status opieki i monitoringu 24/7",
  description:
    "Aktualny status monitoringu 24/7 marki Zielona Marka: dostępność stron WWW, kontrola SSL, formularzy, RODO, SEO i widoczności w AI.",
  alternates: { canonical: "/status-opieki" },
  openGraph: {
    type: "website",
    url: "/status-opieki",
    title: "Status opieki i monitoringu 24/7 | Zielona Marka",
    description:
      "Sprawdź, jak działa nasz całodobowy monitoring stron internetowych (dostępność co minutę, certyfikaty SSL, formularze i SEO).",
    images: [{ url: "/og-zielona-marka-20261230.jpg", width: 1200, height: 630, alt: "Monitoring 24/7 Zielona Marka" }],
  },
};

const checks = [
  ["Dostępność 24/7 (co minutę)", "Sprawdzamy kod odpowiedzi HTTP, czas ładowania oraz obecność właściwej treści na stronie co 60 sekund."],
  ["Certyfikat SSL i termin domeny", "Pilnujemy ważności HTTPS oraz odnowień domen z wyprzedzeniem 30, 14 i 7 dni przed wygaśnięciem."],
  ["Formularze kontaktowe i telefony", "Automatycznie weryfikujemy, czy formularz wysyła zgłoszenia, a numer telefonu i WhatsApp są klikalne."],
  ["SEO, Schema.org i widoczność w AI", "Kontrolujemy mapę strony, brak błędów 404, dane strukturalne LocalBusiness, FAQPage oraz otwarty dostęp dla wyszukiwarek AI."],
  ["Bezpieczeństwo, RODO i kopia treści", "Wykrywamy podejrzane skrypty, brak polityki cookies oraz regularnie archiwizujemy kopię tekstową najważniejszych podstron."],
] as const;

export default function CareStatusPage() {
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Strona główna", item: "https://zielona-marka.pl/" },
      { "@type": "ListItem", position: 2, name: "Status opieki 24/7", item: "https://zielona-marka.pl/status-opieki" },
    ],
  };

  return (
    <>
      <SiteHeader />
      <main className="zm-public legal shell">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
        />
        <span className="section-no">MONITORING 24/7 · INFRASTRUKTURA ZIELONA MARKA</span>
        <h1>Status opieki technicznej i monitoringu 24/7.</h1>
        <p className="legal-lead">
          Wszystkie objęte opieką strony internetowe działają pod stałą kontrolą automatycznego systemu monitoringu
          Zielona Marka (kontrola dostępności co 60 sekund, bezpieczeństwo, formularze, SEO i widoczność w AI).
        </p>

        <section
          style={{
            margin: "24px 0",
            padding: "20px 22px",
            borderRadius: 14,
            border: "1px solid rgba(34, 111, 72, 0.3)",
            background: "rgba(34, 111, 72, 0.06)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 14,
          }}
        >
          <div>
            <strong style={{ display: "block", fontSize: 18 }}>
              Aktualny stan monitoringu
            </strong>
            <span style={{ fontSize: 14, opacity: 0.85 }}>
              Strona wzorcowa zielona-marka.pl. Plakietka obok pokazuje stan na teraz, pobierany
              prosto z systemu monitoringu, razem z dostępnością z ostatnich 30 dni.
            </span>
          </div>
          <img
            src="https://webcontrol.webcontrol-cloudflare.workers.dev/badge/zielona-marka.svg"
            alt="Aktualny status monitoringu 24/7 Zielona Marka"
            width={270}
            height={24}
          />
        </section>

        <h2>Co dokładnie pilnuje system opieki 24/7?</h2>
        <ol style={{ display: "grid", gap: 12, paddingLeft: 20 }}>
          {checks.map(([title, desc]) => (
            <li key={title}>
              <strong>{title}:</strong> {desc}
            </li>
          ))}
        </ol>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 26 }}>
          <Link className="button" href="/opieka-nad-strona">
            Zobacz pakiety opieki od 79 zł <span>↗</span>
          </Link>
          <Link className="text-link" href="/darmowy-audyt">
            Przetestuj swoją stronę za darmo ↗
          </Link>
          <Link className="text-link" href="/raport-kondycji-stron">
            Zobacz raport kondycji stron ↗
          </Link>
        </div>
      </main>
      <QuickWhatsApp />
      <SiteFooter />
    </>
  );
}
