import type { Metadata } from "next";
import Link from "../SafeLink";
import WebsiteConfigurator from "../WebsiteConfigurator";
import { SiteHeader, SiteFooter, QuickWhatsApp } from "../SiteChrome";
import "../full-site-builder.css";

export const metadata: Metadata = {
  title: "Kreator całej strony WWW i wycena. ZM Studio",
  description: "Zobacz pełną przykładową stronę WWW od nagłówka po stopkę. Dobierz branżę, kolory, sekcje i funkcje. Oblicz budżet wykonania oraz koszt pierwszego i trzech lat.",
  alternates: { canonical: "/projektuj-strone" },
  openGraph: { type: "website", url: "/projektuj-strone", title: "Kreator całej strony WWW i wycena. ZM Studio | Zielona Marka", description: "Zobacz pełną przykładową stronę WWW od nagłówka po stopkę. Dobierz branżę, kolory, sekcje i funkcje. Oblicz budżet wykonania oraz koszt pierwszego i trzech lat.", images: [{ url: "/og-zielona-marka-20261230.jpg", width: 1200, height: 630, alt: "Zielona Marka: strony internetowe, DTP i rozwiązania dla firm" }] },
  twitter: { card: "summary_large_image", title: "Kreator całej strony WWW i wycena. ZM Studio | Zielona Marka", description: "Zobacz pełną przykładową stronę WWW od nagłówka po stopkę. Dobierz branżę, kolory, sekcje i funkcje. Oblicz budżet wykonania oraz koszt pierwszego i trzech lat.", images: ["/og-zielona-marka-20261230.jpg"] },
};

export default function Page() {
  return <><SiteHeader/><main className="zm-public">
    <section className="page-hero shell"><span className="eyebrow"><i/> ZM STUDIO / KONFIGURATOR STRONY WWW</span><h1>Wybierz styl strony. <em>Zobacz, jak może wyglądać Twoja firma w internecie.</em></h1>
      <p>Sprawdź różne pomysły na stronę swojej firmy. Wybierz branżę, kolory i potrzebne sekcje, zobaczysz przykładowy układ oraz orientacyjny koszt projektu i utrzymania. Bez zakładania konta.</p>
      <div className="hero-actions"><a href="#zm-konfigurator" className="button">Przejdź do konfiguratora ↗</a><Link href="/oferta#kalkulator-pelnego-kosztu" className="text-link">Koszt pierwszego i kolejnych lat ↗</Link></div>
    </section>
    <section id="zm-konfigurator" className="section shell"><div className="section-head"><div><span className="section-no">INTERAKTYWNY PODGLĄD</span><h2>Zaprojektuj całą stronę i od razu poznaj orientacyjny koszt.</h2></div><p>Możesz obejrzeć cały przykładowy układ, od menu po stopkę. Pamiętaj, to podgląd koncepcji, a nie gotowa strona do opublikowania.</p></div><WebsiteConfigurator /></section>
    <section className="section mini-shop-section"><div className="shell mini-shop-grid"><div><span className="section-no">PEŁNA PRZEJRZYSTOŚĆ</span><h2>Hosting na start jest w cenie. Domena jest Twoja.</h2><p>Kalkulator pokaże cenę wybranego pakietu, dodatków i opcjonalnej usługi miesięcznej. Hosting na start nie ma opłat miesięcznych, a domenę rejestruję na Ciebie.</p><Link className="button" href="/oferta#kalkulator-pelnego-kosztu">Policz orientacyjny koszt ↗</Link></div><div><h3>Możesz też zacząć od:</h3><ul className="check-list"><li>Wizytówka, prosta strona na start</li><li>Strona jednostronicowa, kompletna oferta na jednej stronie</li><li>Strona firmowa, do 6 podstron</li><li>Materiały drukowane, wizytówki, foldery i gazetki</li></ul><Link href="/dtp">Zobacz DTP i materiały drukowane ↗</Link></div></div></section>
  </main><QuickWhatsApp/><SiteFooter/></>;
}
