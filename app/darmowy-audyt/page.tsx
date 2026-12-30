import type { Metadata } from "next";
import { QuickWhatsApp, SiteFooter, SiteHeader } from "../SiteChrome";
import AuditClient from "./AuditClient";

export const metadata: Metadata = {
  title: "Bezpłatny skaner i szybki audyt strony WWW",
  description: "Sprawdź w 3 sekundy kondycję swojej strony firmowej: bezpieczeństwo HTTPS, SEO, szybkość, widoczność w AI (ChatGPT, Perplexity), RODO i konwersję.",
  alternates: { canonical: "/darmowy-audyt" },
  openGraph: {
    title: "Bezpłatny skaner strony WWW | Zielona Marka",
    description: "Sprawdź w 3 sekundy, co obniża pozycję Twojej strony w Google i odstrasza klientów z telefonu.",
    images: [{ url: "/og-zielona-marka-20261230.jpg", alt: "Bezpłatny skaner strony WWW marki Zielona Marka" }],
  },
};

export default function FreeAuditPage() {
  return (
    <>
      <SiteHeader />
      <main className="zm-public legal shell">
        <span className="section-no">BEZPŁATNE NARZĘDZIE · WYNIK W 3 SEKUNDY</span>
        <h1>Sprawdź swoją stronę za darmo.</h1>
        <p className="legal-lead">
          Wpisz adres swojej strony internetowej, a system monitoringu marki Zielona Marka sprawdzi ją w 6 kluczowych obszarach: bezpieczeństwo, widoczność w Google (SEO), szybkość, widoczność w AI, RODO oraz elementy kontaktu z klientem.
        </p>
        <AuditClient />
      </main>
      <QuickWhatsApp />
      <SiteFooter />
    </>
  );
}
