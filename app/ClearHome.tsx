import Link from "./SafeLink";
import StaticImage from "./StaticImage";
import ForestHero from "./ForestHero";
import HomeShowcase from "./HomeShowcase";
import HomeMockupForm from "./HomeMockupForm";
import HomeWhatsAppFloat from "./HomeWhatsAppFloat";
import LaunchOfferGate from "./LaunchOfferGate";
import { launchOffer } from "./launch-offer";
import { SiteFooter, SiteHeader, WhatsAppIcon } from "./SiteChrome";
import "./home-v5.css";
import "./clear-home.css";

const whatsappUrl = "https://wa.me/48603806833?text=Dzie%C5%84%20dobry%2C%20chc%C4%99%20porozmawia%C4%87%20o%20stronie%20dla%20mojej%20firmy.";

const facts = [
  ["0 zł", "za podgląd pierwszego ekranu"],
  [<LaunchOfferGate key="cena" fallback="od 899 zł netto">{launchOffer.card.price} netto</LaunchOfferGate>, "za stronę wizytówkę"],
  ["2 do 4 dni", "robocze na wizytówkę od przekazania materiałów"],
  ["30 dni", "drobnych poprawek po publikacji, bez dopłat"],
] as const;

const benefits = [
  ["Cała oferta w jednym miejscu", "Każda usługa ma swój opis i zdjęcia, a jeśli chcesz, także cenę. Najważniejsze jest na początku, reszta zawsze pod ręką."],
  ["Twoja praca z bliska", "Pokazujesz realizacje, sposób pracy i to, czym się wyróżniasz. Klient wie, czego się spodziewać."],
  ["Jeden link do wszystkiego", "Podajesz go w wizytówce Google, na Facebooku, Instagramie, w wiadomości i na samochodzie."],
  ["Prosta droga do kontaktu", "Klient czyta, ogląda i od razu dzwoni albo pisze. Telefon jest zawsze pod ręką."],
] as const;

const reasons = [
  ["Efekt zobaczysz, zanim zapłacisz", "Pierwszy ekran projektuję za darmo, na podstawie Twojej oferty. Nie podoba Ci się? Nie płacisz ani złotówki."],
  ["Nic bez Twojej zgody", "Zakres i termin ustalamy przed startem, a strona trafia do internetu dopiero, gdy ją zaakceptujesz."],
  ["Hosting na start bez opłat", "Na start nie płacisz za hosting. Gdyby to się zmieniło, uprzedzę Cię 30 dni wcześniej i bezpłatnie przeniosę stronę tam, gdzie wskażesz."],
  ["Masz mnie, nie infolinię", "Rozmawiasz z osobą, która odpowiada za Twoją stronę. Odpowiadam najpóźniej następnego dnia roboczego."],
] as const;

const services = [
  ["Pierwsza strona", "Zbieram Twoją ofertę w jednym miejscu: usługi, zdjęcia, telefon i dojazd. Ty mówisz, co jest ważne, ja układam to na stronie.", "Zobacz pakiety", "/oferta#pakiety"],
  ["Nowe życie obecnej strony", "Odświeżam wygląd, porządkuję ofertę i ułatwiam kontakt. Adres strony i wszystko, co działa, zostaje.", "Zobacz, jak to wygląda", "/modernizacja-strony"],
  ["Materiały do druku", "Wizytówki, ulotki i gazetki w stylu Twojej strony. Sam nie drukuję, ale przygotuję pliki pod każdą drukarnię i mogę jakąś polecić.", "Zobacz zakres i ceny", "/dtp"],
] as const;

const projects = [
  { title: "SOLIDOM", branch: "Firma budowlana", text: "Czytelna oferta i galeria realizacji.", image: "solidom-ekran", width: 1600, height: 1200, href: "/portfolio/solidom" },
  { title: "UVSET 360°", branch: "Drukarnia", text: "Porównanie technologii, galeria druku i kalkulator dla firm.", image: "uvset-360-ekran", width: 1200, height: 750, href: "/portfolio/uvset-360" },
  { title: "KORDON Barber Studio", branch: "Barber", text: "Usługi z cennikiem, kosmetyki i pokazowa rezerwacja wizyty.", image: "kordon-barber-studio-ekran", width: 1374, height: 773, href: "/portfolio/kordon-barber-studio" },
  { title: "NAVORO HURT", branch: "Hurtownia", text: "Katalog produktów, gazetka i lista do wyceny.", image: "navoro-hurt-ekran", width: 1600, height: 1200, href: "/portfolio/navoro-hurt" },
  { title: "Black Harbor", branch: "Detailing i auta", text: "Duże zdjęcia i pakiety usług.", image: "black-harbor-ekran", width: 1600, height: 1200, href: "/portfolio/black-harbor" },
  { title: "ELTRAVIA", branch: "Elektryk", text: "Zakres usług i narzędzia dla wykonawców.", image: "eltravia", width: 1600, height: 1200, href: "/portfolio/eltravia" },
] as const;

const offerScope = [
  "6 lub 7 sekcji, na przykład usługi, realizacje, o firmie i kontakt",
  "Formularz z powiadomieniem na e-mail, WhatsApp i klikalny telefon",
  "Teksty piszę ja, na podstawie krótkiej ankiety",
  "Widok na telefon, hosting i SSL na start",
] as const;

const steps = [
  ["Opowiadasz o ofercie", "Co robisz, dla kogo i co wychodzi Ci najlepiej. Wystarczy kilka zdań albo krótka rozmowa."],
  ["Dostajesz makietę", "Widzisz, jak może wyglądać pierwszy ekran Twojej strony."],
  ["Ustalamy zakres i cenę", "Ty decydujesz, czy idziemy dalej i w którym pakiecie."],
  ["Akceptujesz i publikuję", "Sprawdzasz gotową stronę, a ja uruchamiam ją pod Twoim adresem."],
] as const;

const included = [
  ["Każdy ekran", "Strona działa na telefonie, tablecie i komputerze."],
  ["Hosting i SSL na start", "W cenie pakietu, bez miesięcznych opłat."],
  ["Domena na Ciebie", "Jesteś jej właścicielem i opłacasz ją u rejestratora."],
  ["Ustawienia pod Google", "Tytuł, opis, nagłówki i mapa witryny."],
  ["30 dni poprawek", "Drobne zmiany po publikacji, łącznie do godziny pracy."],
  ["Błędy naprawiam za darmo", "Przez 3 miesiące od publikacji, jeśli wynikły z mojej pracy."],
] as const;

const aftercare = [
  ["Pilnuję, czy strona działa", "Dostępność kontroluję automatycznie co minutę, a formularz kilka razy na dobę. Gdy coś przestanie działać, dowiesz się ode mnie."],
  ["Raport co miesiąc", "Dostajesz link, pod którym widzisz dostępność i szybkość strony, wykonane prace i to, co warto poprawić."],
  ["Od 79 zł netto miesięcznie", "Opieka jest dobrowolna. Możesz zacząć w dowolnym momencie i zrezygnować z końcem miesiąca."],
  ["Zmiany bez abonamentu", "Nowe zdjęcie, cena albo tekst? Zlecasz je osobno, 150 zł netto za godzinę pracy."],
] as const;

const packages = [
  ["Wizytówka", "Jedna strona, 3 sekcje: oferta, o firmie i kontakt. Teksty i zdjęcia dostarczasz Ty.", "899 zł", "2 do 4 dni robocze od przekazania materiałów", "Wizytówka"],
  ["Strona jednostronicowa", "6 lub 7 sekcji z formularzem i WhatsAppem. Teksty piszę na podstawie ankiety.", "1 449 zł", "7 do 14 dni roboczych", "Strona jednostronicowa"],
  ["Strona firmowa", "Do 6 podstron, osobny opis każdej usługi i galeria realizacji.", "2 999 zł", "10 do 14 dni roboczych", "Strona firmowa"],
  ["Strona rozbudowana", "Do 12 podstron, także dla miast i dzielnic, w których działasz.", "4 499 zł", "3 do 4 tygodnie", "Strona rozbudowana"],
] as const;

const promo: Record<string, string | undefined> = { [launchOffer.card.name]: launchOffer.card.price, [launchOffer.onePage.name]: launchOffer.onePage.price };

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export function ClearHome() {
  return <main className="zm-v5 zc-home">
    <a className="zmh-skip" href="#dlaczego">Przejdź do treści</a>
    <div className="zmh-forest">
      <div className="zmh-opening"><ForestHero /><SiteHeader />
        <section className="zmh-hero zc-wrap" aria-labelledby="hero-title"><div className="zmh-hero-copy">
          <h1 id="hero-title"><span className="zc-kicker">Strony internetowe dla małych firm z&nbsp;Marek, Warszawy i&nbsp;okolic</span>{" "}Masz dobrą firmę. <em>Pokażmy ją z&nbsp;dobrej strony.</em></h1>
          <p className="zc-lead">Klient trafia na Ciebie w&nbsp;Google, na Facebooku albo Instagramie. Zrobię Ci stronę, na której zobaczy wszystko, co oferujesz: usługi, realizacje, ceny i&nbsp;prosty kontakt.</p>
          <div className="zc-actions"><Link className="zc-button" href="#makieta">Zamów bezpłatną makietę <Arrow /></Link><Link className="zc-button zc-button-outline" href="#przyklady">Zobacz przykłady</Link></div>
          <LaunchOfferGate><Link className="zc-hero-offer" href="#oferta-na-start"><b>{launchOffer.onePage.price} netto zamiast {launchOffer.onePage.regularPrice}</b> <span>za stronę jednostronicową, do 31&nbsp;stycznia</span></Link></LaunchOfferGate>
        </div>
        </section>
        <dl className="zc-facts zc-wrap">{facts.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </div>

        <section className="zc-section zc-wrap zc-split" id="dlaczego" aria-labelledby="dlaczego-title">
          <div><p className="zc-kicker">Po co Ci strona</p>
          <h2 id="dlaczego-title">Google i Facebook przyprowadzają klienta. <em>Strona pokazuje mu całą ofertę.</em></h2></div>
          <dl className="zc-benefits">{benefits.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
        </section>
        <section className="zc-section zc-wrap" id="oferta" aria-labelledby="oferta-title">
          <p className="zc-kicker">Jak mogę pomóc</p>
          <h2 id="oferta-title">Zaczynamy od tego, <em>czego dziś potrzebujesz</em></h2>
          <div className="zc-services">{services.map(([title, text, action, href]) => <Link className="zc-card" key={title} href={href}><h3>{title}</h3><p>{text}</p><span>{action} <Arrow /></span></Link>)}</div>
          <p className="zc-note">Stronę można rozbudować o <Link href="/oferta#wiecej">sklep i płatności</Link> albo <Link href="/maly-crm-dla-firm">prosty system do obsługi klientów (CRM)</Link>.</p>
        </section>

      <section className="zc-section zc-wrap" id="przyklady" aria-labelledby="przyklady-title">
        <p className="zc-kicker">Przykłady</p>
        <div className="zc-heading"><h2 id="przyklady-title">Tak można pokazać ofertę <em>w&nbsp;Twojej branży</em></h2><p>To moje projekty pokazowe dla różnych branż, a nie zlecenia klientów. Każdy pokazuje ofertę inaczej, bo każda firma ma inne atuty.</p></div>
        <HomeShowcase projects={projects} />
        <Link className="zc-link" href="/portfolio">Zobacz wszystkie projekty <Arrow /></Link>
      </section>

      <LaunchOfferGate><section className="zc-section zc-wrap" id="oferta-na-start" aria-labelledby="oferta-na-start-title">
        <div className="zc-offer">
          <div>
            <p className="zc-kicker">Oferta na start, do {launchOffer.until}</p>
            <h2 id="oferta-na-start-title">Dopłać 100&nbsp;zł do wizytówki <em>i&nbsp;miej większą stronę</em></h2>
            <p>Skąd taka cena? Buduję portfolio realizacji dla prawdziwych firm. Ty płacisz mniej, a&nbsp;w&nbsp;zamian proszę o&nbsp;zgodę na pokazanie Twojej strony w&nbsp;moim portfolio i&nbsp;krótką, szczerą opinię o&nbsp;współpracy.</p>
            <p>Zakres pozostaje pełny, taki sam jak w&nbsp;zwykłej cenie. W&nbsp;stronie jednostronicowej dostajesz:</p>
            <ul>{offerScope.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className="zc-offer-price">
            <p>{launchOffer.onePage.name}</p>
            <strong>{launchOffer.onePage.price} <small>netto</small></strong>
            <p>zamiast <s>{launchOffer.onePage.regularPrice}</s>, zostaje Ci {launchOffer.onePage.saving}</p>
            <Link className="zc-button" href={launchOffer.onePage.contactHref}>Biorę tę ofertę <Arrow /></Link>
            <div className="zc-offer-card">
              <p>{launchOffer.card.name}: <b>{launchOffer.card.price} netto</b> zamiast <s>{launchOffer.card.regularPrice}</s></p>
              <Link className="zc-link" href={launchOffer.card.contactHref}>Wybieram wizytówkę <Arrow /></Link>
            </div>
            <small>Liczy się zamówienie potwierdzone do {launchOffer.until}. Termin realizacji ustalamy przy zamówieniu. Bezpłatną makietę zobaczysz przed decyzją.</small>
          </div>
        </div>
      </section></LaunchOfferGate>

      <section className="zc-section zc-wrap" id="jak-to-dziala" aria-labelledby="kroki-title">
        <p className="zc-kicker">Krok po kroku</p>
        <h2 id="kroki-title">Od pierwszej wiadomości <em>do gotowej strony</em></h2>
        <ol className="zc-steps">{steps.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </section>

      <section className="zc-section zc-wrap" id="cennik" aria-labelledby="cennik-title">
        <p className="zc-kicker">Cennik</p>
        <div className="zc-heading"><h2 id="cennik-title">Ceny poznajesz, <em>zanim zadzwonisz</em></h2><p>Ceny netto za opisany zakres. Na wyższy pakiet możesz przejść później, dopłacając różnicę.</p></div>
        <div className="zc-packages">{packages.map(([title, scope, price, time, query]) => <article className="zc-card" key={title}>
          <h3>{title}</h3><strong>od {price}</strong>{promo[query] && <LaunchOfferGate><a className="zc-price-note" href="#oferta-na-start">Do 31&nbsp;stycznia: {promo[query]}</a></LaunchOfferGate>}<p>{scope}</p><small>{time}</small>
          <Link className="zc-link" href={`/kontakt?pakiet=${encodeURIComponent(query)}`} aria-label={`Zapytaj o pakiet ${title}`}>Zapytaj o ten pakiet <Arrow /></Link>
        </article>)}</div>
        <div className="zc-included">
          <h3>To dostajesz w każdym pakiecie</h3>
          <ul>{included.map(([title, text]) => <li key={title}><strong>{title}</strong><span>{text}</span></li>)}</ul>
          <p>Odświeżenie obecnej strony wyceniam po bezpłatnej ocenie. <Link href="/oferta#pakiety">Porównaj pakiety</Link></p>
        </div>
      </section>

      <section className="zc-section zc-wrap zc-trust" id="zasady" aria-labelledby="zasady-title">
        <div>
          <p className="zc-kicker">Uczciwe zasady</p>
          <h2 id="zasady-title">Najpierw widzisz, <em>potem decydujesz</em></h2>
          <dl className="zc-benefits">{reasons.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
        </div>
        <aside className="zc-aftercare" id="po-publikacji" aria-labelledby="po-publikacji-title">
          <p className="zc-kicker">Po publikacji</p>
          <h2 id="po-publikacji-title">Wiesz, co dzieje się <em>z&nbsp;Twoją stroną</em></h2>
          <dl>{aftercare.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
          <Link className="zc-link" href="/opieka-nad-strona#przykladowy-raport">Zobacz przykładowy raport <Arrow /></Link>
        </aside>
      </section>

      <section className="zc-section zc-wrap" id="o-mnie" aria-labelledby="o-mnie-title">
        <div className="zc-about">
          <figure><StaticImage src="/lukasz-zielona-marka-o-mnie-20261230.webp" width={640} height={800} alt="Łukasz Staniewicz, Zielona Marka" /></figure>
          <div>
            <p className="zc-kicker">Kto za tym stoi</p>
            <h2 id="o-mnie-title">Cześć, jestem Łukasz. <em>To&nbsp;ja&nbsp;poprowadzę Twój&nbsp;projekt.</em></h2>
            <p>Prowadzę w Markach studio stron internetowych Zielona Marka. Najpierw pytam, co oferujesz i komu, a potem układam to tak, żeby klient łatwo zrozumiał, dlaczego warto do Ciebie przyjść. Pracuję dla firm z <Link href="/strony-internetowe-marki">Marek</Link>, <Link href="/strony-internetowe/zabki">Ząbek</Link>, <Link href="/strony-internetowe">Warszawy i okolic</Link>, a zdalnie w całej Polsce.</p>
            <Link className="zc-link" href="/jak-pracuje">Zobacz, jak pracuję <Arrow /></Link>
          </div>
        </div>
      </section>

      <section className="zc-section zc-wrap zc-contact" id="makieta" aria-labelledby="makieta-title">
        <div id="kontakt">
          <p className="zc-kicker">Bezpłatna makieta</p>
          <h2 id="makieta-title">Opowiedz, co robisz. <em>Pokażę Ci pierwszy ekran.</em></h2>
          <p>Napisz w kilku zdaniach, co oferujesz. Odpiszę najpóźniej następnego dnia roboczego i powiem, kiedy zobaczysz pierwszy ekran swojej strony.</p>
          <p>To bezpłatny podgląd, a nie gotowa strona. Do niczego Cię nie zobowiązuje.</p>
          <p className="zc-direct">Wolisz zadzwonić albo napisać?<a href="tel:+48450458466">+48 450 458 466</a><a className="zc-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />WhatsApp: 603 806 833</a></p>
        </div>
        <div id="krotki-brief"><HomeMockupForm /></div>
      </section>
    </div>
    <HomeWhatsAppFloat href={whatsappUrl} />
    <SiteFooter />
  </main>;
}
