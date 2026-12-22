import Link from "../SafeLink";
import { SiteHeader, SiteFooter } from "../SiteChrome";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Regulamin świadczenia usług drogą elektroniczną",
  description: "Regulamin korzystania z serwisu internetowego Zielona Marka, formularzy zapytań, konfiguratora oraz zasad zgłaszania reklamacji.",
  alternates: { canonical: "/regulamin" },
  robots: { index: false, follow: true },
};

export default function RegulaminPage() {
  return (
    <><SiteHeader /><main className="zm-public legal shell">
      <span className="section-no">INFORMACJE PRAWNE · AKTUALIZACJA 22.12.2026</span>
      <h1>Regulamin świadczenia usług drogą elektroniczną</h1>
      <p className="legal-lead">
        Niniejszy regulamin określa zasady korzystania z serwisu internetowego
        zielona-marka.pl, w tym z formularzy kontaktowych, konfiguratora strony
        oraz Strefy Klienta.
      </p>
      <section>
        <h2>1. Usługodawca i kontakt</h2>
        <p>
          Serwis internetowy zielona-marka.pl prowadzony jest przez Łukasza
          Staniewicza działającego pod marką Zielona Marka (Marki, woj.
          mazowieckie). Kontakt z Usługodawcą jest możliwy poprzez e-mail{" "}
          <a href="mailto:kontakt@zielona-marka.pl">kontakt@zielona-marka.pl</a>
          {" oraz telefonicznie pod numerem "}
          <a href="tel:+48450458466">+48 450 458 466</a>. Szczegóły fakturowania
          zleceń komercyjnych opisane są{" "}
          <a href="#fakturowanie">w stopce serwisu</a> oraz na stronie{" "}
          <Link href="/warunki-wspolpracy">Warunki współpracy</Link>.
        </p>

        <h2>2. Rodzaj i zakres usług elektronicznych</h2>
        <p>
          Usługodawca udostępnia użytkownikom nieodpłatnie następujące usługi
          świadczone drogą elektroniczną: przeglądanie treści informacyjnych
          i oferty, korzystanie z kalkulatorów i konfiguratora podglądu strony,
          przesyłanie zapytań o wycenę lub bezpłatną koncepcję przez formularze
          kontaktowe oraz dostęp do podglądu postępu projektu w Strefie Klienta.
        </p>

        <h2>3. Wymagania techniczne</h2>
        <p>
          Do prawidłowego korzystania z serwisu niezbędne jest urządzenie z
          dostępem do sieci Internet oraz aktualna przeglądarka internetowa z
          włączoną obsługą JavaScript. Do wysłania zapytania przez formularz
          wymagane jest posiadanie aktywnego adresu poczty elektronicznej.
        </p>

        <h2>4. Zasady korzystania z serwisu</h2>
        <p>
          Użytkownik zobowiązuje się do korzystania z serwisu zgodnie z
          przepisami prawa polskiego, dobrymi obyczajami oraz poszanowaniem
          praw osób trzecich. Zakazane jest dostarczanie przez użytkownika
          treści o charakterze bezprawnym, spamu oraz podejmowanie działań
          zakłócających poprawne działanie serwisu.
        </p>

        <h2>5. Realizacja projektów i warunki handlowe</h2>
        <p>
          Wysłanie formularza kontaktowego lub konfiguracji ma charakter
          zapytania informacyjnego i nie stanowi zawarcia umowy. Szczegółowe
          zasady realizacji stron WWW, projektów DTP, płatności oraz praw
          autorskich regulują odrębne{" "}
          <Link href="/warunki-wspolpracy">Warunki współpracy</Link> oraz
          indywidualne ustalenia stron.
        </p>

        <h2>6. Postępowanie reklamacyjne</h2>
        <p>
          Reklamacje dotyczące działania usług elektronicznych udostępnianych w
          serwisie można zgłaszać drogą elektroniczną na adres{" "}
          <a href="mailto:kontakt@zielona-marka.pl">kontakt@zielona-marka.pl</a>.
          Zgłoszenie powinno zawierać opis problemu oraz dane kontaktowe do
          odpowiedzi. Usługodawca rozpatruje reklamacje w terminie do 14 dni od
          dnia ich otrzymania.
        </p>

        <h2>7. Ochrona danych osobowych i pliki cookie</h2>
        <p>
          Zasady przetwarzania danych osobowych (RODO) oraz wykorzystywania
          plików cookie opisuje odrębna{" "}
          <Link href="/polityka-prywatnosci">Polityka prywatności</Link>.
        </p>

        <h2>8. Postanowienia końcowe</h2>
        <p>
          W sprawach nieuregulowanych w niniejszym regulaminie zastosowanie mają
          przepisy prawa polskiego, w szczególności ustawy z dnia 18 lipca 2002
          r. o świadczeniu usług drogą elektroniczną oraz Kodeksu cywilnego.
        </p>
      </section>
      <Link className="button" href="/">Wróć na stronę <span>←</span></Link>
    </main><SiteFooter /></>
  );
}
