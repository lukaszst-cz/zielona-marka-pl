import type { Metadata } from "next";
import Link from "../SafeLink";
import { SiteHeader, SiteFooter } from "../SiteChrome";

export const metadata: Metadata = {
  title: "Przykłady zaplecza firmy",
  description: "Demonstracje paneli obsługi klientów, transportu, warsztatów i zleceń marki Zielona Marka. Przetestuj przykładowe procesy firmowe online.",
  alternates: { canonical: "/przyklady-zaplecza" },
  openGraph: {
    type: "website",
    url: "/przyklady-zaplecza",
    title: "Przykłady paneli i zaplecza dla firm | Zielona Marka",
    description: "Demonstracyjne panele obsługi zapytań, zleceń i transportu. Zobacz działanie przykładowych procesów bez danych prawdziwych klientów.",
    images: ["/og-zielona-marka-20261230.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Przykłady paneli i zaplecza dla firm | Zielona Marka",
    description: "Demonstracyjne panele obsługi zapytań, zleceń i transportu. Zobacz działanie przykładowych procesów bez danych prawdziwych klientów.",
    images: ["/og-zielona-marka-20261230.jpg"],
  },
};
export default function ExamplesPage() {
  return <><SiteHeader /><main className="zm-public"><section className="page-hero shell"><span className="eyebrow">DEMONSTRACJE / DANE PRZYKŁADOWE</span><h1>Zobacz pracę firmy <em>od środka.</em></h1><p>Zajrzyj za kulisy przykładowej firmy: zobacz zlecenia, statusy, dokumenty i plan dnia. To demonstracje; nie systemy działające u klientów.</p></section><section className="section shell"><div className="section-head"><div><span className="section-no">CO POKAZUJĄ DEMONSTRACJE</span><h2>Nie gotowy system „dla każdego”, tylko sposób porządkowania konkretnego procesu.</h2></div><p>Jedna firma planuje transport, druga pracę serwisu, trzecia zamówienia. Każdy panel pokazuje fragment takiej codzienności, wyłącznie na przykładowych danych.</p></div><div className="seo-grid"><div><span className="section-no">OD STRONY DO ZAPLECZA</span><h2>Najważniejsze jest połączenie tego, co wysyła klient, z tym, co później robi firma.</h2></div><div><p>Przy prawdziwym projekcie najpierw pytam, kto odbiera zgłoszenie, kto odpowiada za zlecenie i jakie etapy występują w firmie. Dopiero do tego dobieram widoki, powiadomienia i dostęp.</p><p>Demonstracje służą do sprawdzenia kierunku i rozmowy o procesie. Nie zawierają prawdziwych danych osobowych, aktywnych kont klientów ani produkcyjnych integracji. Każdy właściwy system wymaga osobnego zakresu, zasad dostępu, kopii bezpieczeństwa i testów.</p></div></div><div className="extra-grid"><article><h2>Transport i dyspozycja</h2><p>Zlecenia, statusy i dokumenty w centrum operacyjnym.</p><Link href="/demo/transport">Otwórz centrum operacyjne ↗</Link><p><Link href="/demo/routeflow/">Najpierw zobacz stronę firmy ↗</Link></p></article><article><h2>Restauracja</h2><p>Przykładowe zaplecze obsługi lokalu i codziennych zgłoszeń.</p><Link href="/demo/bistro">Otwórz demo zaplecza ↗</Link></article><article><h2>Studio wellness</h2><p>Demonstracja obsługi klientów i wizyt w studiu.</p><Link href="/demo/natura">Otwórz demo zaplecza ↗</Link></article><article><h2>Nieruchomości</h2><p>Klienci, lokale, prezentacje i etapy sprzedaży w jednym widoku.</p><Link href="/demo/dom">Otwórz demo zaplecza ↗</Link></article><article><h2>Warsztat samochodowy</h2><p>Status napraw, plan pracy i rozliczenia na danych demonstracyjnych.</p><Link href="/demo/auto-naprawa/portal/">Otwórz demo zaplecza ↗</Link></article></div><p className="legal-note">Chcesz zobaczyć implementację? <a href="https://github.com/lukaszst-cz/operations-office-portfolio" target="_blank" rel="noreferrer">Zobacz kod na GitHubie ↗</a></p></section></main><SiteFooter /></>;
}
