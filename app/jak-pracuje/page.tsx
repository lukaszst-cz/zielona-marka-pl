import QualityBadge from "../QualityBadge";
import type { Metadata } from "next";
import Image from "next/image";
import Script from "next/script";
import Link from "../SafeLink";
import { QuickWhatsApp, SiteFooter, SiteHeader } from "../SiteChrome";
import { processSteps } from "../site-data";

export const metadata: Metadata = {
  title: "Jak wygląda współpraca nad stroną",
  description: "Jasny proces od briefu do publikacji strony: projekt, poprawki, kontrola jakości, przygotowanie do Google i opieka.",
  alternates: { canonical: "/jak-pracuje" },
  openGraph: {
    type: "website",
    url: "/jak-pracuje",
    title: "Jak wygląda współpraca nad stroną | Zielona Marka",
    description: "Od pierwszego briefu, przez projekt i kontrolę jakości, po publikację strony. Sprawdź jasne zasady współpracy z marką Zielona Marka.",
    images: ["/og-zielona-marka-20261230.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jak wygląda współpraca nad stroną | Zielona Marka",
    description: "Od pierwszego briefu, przez projekt i kontrolę jakości, po publikację strony. Sprawdź jasne zasady współpracy z marką Zielona Marka.",
    images: ["/og-zielona-marka-20261230.jpg"],
  },
};

const faq = [
  ["Czy muszę od razu wiedzieć, czego potrzebuje moja firma?", "Nie. Wystarczy opisać, co dziś zabiera czas, gdzie klientom trudno się skontaktować albo jakie informacje giną po drodze. Na tej podstawie wspólnie ustalimy, czy pierwszym krokiem ma być strona, formularz, rezerwacja, mały CRM czy tylko poprawa obecnego rozwiązania."],
  ["Czy musimy spotykać się osobiście?", "Nie. Współpraca może odbywać się przez Google Meet, telefon, e-mail i WhatsApp. Działam lokalnie, ale realizuję projekty zdalnie dla firm z całej Polski."],
  ["Czy mogę samodzielnie edytować treść?", "Tak, jeśli projekt tego wymaga. Przed startem wybieram prosty sposób aktualizacji, np. WordPress, albo ustalamy zakres opieki nad stroną."],
  ["Ile propozycji projektu otrzymam?", "Przygotowuję jeden, dopasowany kierunek projektu. Zamiast wybierać przypadkowy szablon, dopracowujemy rozwiązanie przygotowane dla Twojej firmy."],
  ["Ile poprawek obejmuje projekt?", "W Wizytówce jest jedna runda poprawek, w pozostałych pakietach dwie. Nowe funkcje, kolejne podstrony lub zmiana kierunku po akceptacji są wyceniane osobno przed rozpoczęciem."],
  ["Czy strona będzie widoczna w Google?", "Przygotowuję techniczne podstawy: strukturę, opisy, wersję mobilną, szybkość i możliwość zgłoszenia strony do Google. Pomagam też przygotować wizytówkę Google dla firmy lokalnej. Nie obiecuję konkretnej pozycji, ponieważ zależy ona też od konkurencji i dalszych działań."],
  ["Ile kosztuje strona internetowa dla małej firmy?", "Do wyboru są cztery pakiety: Wizytówka od 899 zł netto, Strona jednostronicowa od 1 449 zł netto, Strona firmowa od 2 999 zł netto i Strona rozbudowana od 4 499 zł netto. Hosting na start jest w cenie, a domenę rejestruję na Ciebie i płacisz ją rejestratorowi. Dodatki są w cenniku dodatków, a opieka jest opcjonalna. Końcową cenę potwierdzam przed rozpoczęciem."],
  ["Ile kosztuje utrzymanie domeny i hostingu?", "Hosting na start jest w cenie pakietu, bez opłat miesięcznych. Domenę opłacasz u rejestratora według jego cennika. Opieka marki Zielona Marka jest opcjonalna, a pełny koszt obliczysz w kalkulatorze."],
  ["Czy można zamówić wizytówki i ulotki do druku?", "Tak. Przygotowuję projekty i pliki zgodne z wymaganiami każdej drukarni. Sam nie drukuję, ale mogę drukarnię polecić. Druk zamawiasz w niej osobno."],
  ["Czy robisz strony dla firm lokalnych?", "Tak. Strona może pokazać obszar działania, najważniejsze usługi, telefon, WhatsApp, mapę oraz prostą drogę do zapytania. Współpracuję także z firmami z całej Polski."],
  ["Czy mogę mieć stronę bez WordPressa?", "Tak. WordPress dobieram tylko wtedy, gdy firma chce samodzielnie często zmieniać treści. Prostsza, szybsza strona może działać bez panelu WordPress, a aktualizacje mogę wykonywać w ramach opieki."],
  ["Czy stronę można później rozbudować o mały CRM?", "Tak. Mały CRM to proste zaplecze dla firmy: porządek w zapytaniach, statusach zleceń, klientach i najważniejszych liczbach. Zaczynamy od funkcji, które naprawdę oszczędzają czas, zamiast budować rozbudowany system na zapas."],
  ["Co oznacza QA?", "QA (ang. Quality Assurance) oznacza zapewnianie jakości. Najprościej: przed przekazaniem strony sprawdzam, czy poprawnie wygląda i działa na telefonie oraz komputerze, czy formularze wysyłają wiadomości, a przyciski i linki prowadzą we właściwe miejsca. Wykryte błędy poprawiam i sprawdzam ponownie."],
  ["Co dzieje się po publikacji?", "Przekazuję uzgodnione dostępy i instrukcję. Przez 30 dni wprowadzam drobne poprawki, a przez 3 miesiące bezpłatnie usuwam błędy w moim wykonaniu. Dalsza opieka jest opcjonalna."],
  ["Jak wygląda płatność 30/70?", "30% zaliczki po akceptacji zakresu i umowy rezerwuje termin i rozpoczyna pracę. Pozostałe 70% jest płatne po akceptacji gotowej wersji i kontroli jakości (QA), przed publikacją na domenie lub serwerze klienta."],
  ["Kto jest właścicielem domeny i strony?", "Domena, konto hostingu, konto płatności i inne konta powinny należeć do klienta. Po rozliczeniu klient otrzymuje uzgodniony efekt pracy oraz dostępy."],
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map(([name, text]) => ({
    "@type": "Question",
    name,
    acceptedAnswer: { "@type": "Answer", text },
  })),
};

export default function HowWeWorkPage() {
  return <><Script id="jak-pracuje-faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} /><SiteHeader /><main className="zm-public">
    <section className="page-hero shell"><span className="eyebrow"><i />JAK PRACUJĘ</span><h1>Jasne decyzje od pierwszej rozmowy <em>do działającej strony.</em></h1><p>Nie zostajesz sam z technicznymi decyzjami. Na każdym etapie wiesz, co przygotowuję, czego potrzebuję od Ciebie i kiedy pokażę efekt do akceptacji.</p><Link className="button" href="/kontakt">Zacznij od briefu <span>↗</span></Link></section>
    <section className="section about-intro"><div className="shell about-intro-grid"><div><span className="section-no">POZNAJMY SIĘ</span><h2>Strona ma ułatwiać kontakt, a nie tylko dobrze wyglądać.</h2></div><div><p>Prowadzę działalność od 2011 roku, a od 2014 roku rozwijam strony i narzędzia w kodzie. Pomagam firmom uporządkować pierwsze wrażenie, zebrać konkretne zapytania i spokojniej prowadzić klienta od wejścia na stronę do kontaktu.</p><p>Projektuję strony, formularze i proste zaplecza, a przed publikacją przechodzę drogę klienta sam, na telefonie i komputerze. Sprawdzam, czy można łatwo znaleźć ofertę, zadzwonić i wysłać wiadomość.</p></div></div><div className="shell about-proof-list"><article><span>01</span><h3>Najpierw cel</h3><p>Najpierw słucham, jak działa Twoja firma. Dopiero potem proponuję rozwiązanie.</p></article><article><span>02</span><h3>Potem kontrola</h3><p>Przed publikacją sprawdzam widoki, linki, formularze i podstawowe ścieżki kontaktu.</p></article><article><span>03</span><h3>Po starcie pomiar</h3><p>Za zgodą odwiedzających konfiguruję GA4, aby było widać źródła wejść i działania prowadzące do kontaktu.</p></article></div></section>
    <section className="section shell"><div className="section-head"><div><span className="section-no">PROCES</span><h2>Od pomysłu do publikacji.</h2></div><p>Terminy zależą od pakietu i od tego, kiedy dostarczysz komplet materiałów. Wizytówka i strona jednostronicowa trwają zwykle do 14 dni roboczych, strony firmowe i rozbudowane dłużej. Sklepy i systemy mają terminy ustalane osobno.</p></div><div className="timeline">{processSteps.map(([number, title, description]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div></section>
    <section className="section meeting-section"><div className="shell meeting-grid"><div><span className="section-no">SPOTKANIE ONLINE I PRZYGOTOWANIE PROJEKTU</span><h2>Jedna rozmowa może uporządkować cały kierunek.</h2><p>Możemy połączyć się przez Google Meet. Pokażę na ekranie, jak strona może wyglądać i którędy klient dotrze do najważniejszych informacji.</p><p>Po rozmowie spiszę zakres prac, kolejność i decyzje do podjęcia, wszystko w jednym miejscu.</p><Link className="button" href="/kontakt">Umów krótką rozmowę <span>↗</span></Link></div><figure className="meeting-visual"><Image src="/lukasz-zielona-marka-jak-pracuje-20260908.webp" width={1672} height={941} alt="Łukasz pracujący nad stroną internetową i kodem" unoptimized /><figcaption>Projektowanie strony, sprawdzanie widoku i praca nad kodem.</figcaption></figure></div></section>
    <section className="section qa-section"><div className="shell qa-grid"><div><span className="section-no">SPRAWDZAM STRONĘ PRZED PUBLIKACJĄ</span><h2>Strona jest testowana, zanim zacznie pracować na Twoją firmę.</h2><p className="spaced-copy">QA (ang. <i>Quality Assurance</i>) oznacza <b>zapewnianie jakości</b>. To nie tylko ostatni test: najpierw ustalam, co ma działać, potem sprawdzam stronę na różnych urządzeniach, poprawiam błędy i potwierdzam wynik. Przed publikacją otrzymujesz zrozumiałe podsumowanie.</p><QualityBadge /></div><div><ul className="check-list"><li>telefon, tablet i komputer</li><li>formularze, e-mail, numer telefonu i WhatsApp</li><li>linki, przekierowania i podstawowe błędy</li><li>szybkość oraz stabilność</li><li>przygotowanie do Google i mapa strony</li><li>podstawowa dostępność oraz czytelność</li></ul><p><b>Lighthouse</b> to test Google sprawdzający m.in. szybkość, dostępność i techniczną jakość strony. Jest narzędziem kontroli, a nie gwarancją pozycji w wyszukiwarce.</p><Link className="text-link" href="/raport-qa">Zobacz przykładowy raport kontroli jakości <span>↗</span></Link><p style={{marginTop:20}}><Link className="text-link" href="/standard-jakosci">Pełny standard pracy i jakości dla WWW, DTP i systemów <span>↗</span></Link></p></div></div></section>
    <section className="section technology-section"><div className="shell"><div className="section-head"><div><span className="section-no">CO DAJE TO TWOJEJ FIRMIE</span><h2>Najpierw efekt dla firmy, dopiero potem narzędzia.</h2></div><p>Najpierw ustalamy, co ma się zmienić: więcej zapytań, mniej telefonów albo większy porządek. Dopiero potem dobieram sposób wykonania.</p></div><div className="technology-grid"><article><span>01 / ZAPYTANIA</span><h3>Klient łatwo się z&nbsp;Tobą kontaktuje</h3><p>Czytelna strona, wygodny formularz i&nbsp;przyciski do kontaktu działają dobrze na telefonie i&nbsp;komputerze.</p></article><article><span>02 / REZERWACJE</span><h3>Wizyta bez chaosu</h3><p>Kalendarz, Booksy albo prosty formularz terminu prowadzą klienta do rezerwacji bez budowania drugiego systemu na siłę.</p></article><article><span>03 / SPRZEDAŻ</span><h3>Bezpieczne zakupy</h3><p>Płatność za produkt, voucher lub prostą usługę przyjmujesz przez znanego operatora. Konto u&nbsp;operatora zawsze należy do&nbsp;Ciebie.</p></article><article><span>04 / PORZĄDEK</span><h3>Zapytania nie giną</h3><p>Klienci, zlecenia i&nbsp;następne kroki są w&nbsp;jednym miejscu, a&nbsp;powtarzalne czynności wykonują się same.</p></article><article><span>05 / EDYCJA</span><h3>Zmiany bez dotykania kodu</h3><p>Tam, gdzie to potrzebne, samodzielnie poprawiasz teksty, zdjęcia i&nbsp;aktualności, a&nbsp;układ strony pozostaje spójny.</p></article><article><span>06 / KONTROLA</span><h3>Gotowe do startu</h3><p>Przed publikacją sprawdzam działanie, czytelność i&nbsp;ścieżkę kontaktu. Po starcie możesz zobaczyć, skąd przychodzą zapytania.</p></article></div></div></section>
    <section className="section shell technical-checks"><div className="section-head"><div><span className="section-no">CO SPRAWDZAM PRZED PUBLIKACJĄ</span><h2>Techniczne sprawy bez technicznego języka.</h2></div><p>To elementy, które pomagają stronie być czytelną dla ludzi, Google i urządzeń mobilnych.</p></div><div className="technical-check-grid"><article><span>01</span><h3>Informacje dla Google</h3><p>Każda ważna podstrona dostaje własny tytuł, opis i właściwy adres. Dzięki temu wyszukiwarka lepiej rozumie, czego dotyczy strona.</p></article><article><span>02</span><h3>Jedna właściwa wersja adresu</h3><p>Ustawiam główny adres strony, aby nie powstawały kopie pod różnymi wariantami domeny.</p></article><article><span>03</span><h3>Obrazek przy udostępnianiu</h3><p>Przygotowuję grafikę i opis, które pokazują się po wklejeniu linku na Facebooku, w Messengerze czy SMS-ie.</p></article><article><span>04</span><h3>Mapa strony i kontrola dostępu</h3><p>Strona otrzymuje mapę dla wyszukiwarek. Prywatne zaplecze i wersje demonstracyjne są oznaczone tak, aby nie trafiały do wyników Google.</p></article></div></section>
    <section className="section shell seo-grid"><div><span className="section-no">GOTOWA DO DALSZEGO SEO</span><h2>Po starcie nie trzeba naprawiać podstaw.</h2></div><div><p>Strona otrzymuje logiczną strukturę, poprawne adresy, tytuły i opisy, mapę strony, wersję mobilną, szybkie działanie i możliwość podłączenia narzędzi Google.</p><p>Widoczność w Google rozwija się później przez treści, lokalną wiarygodność, opinie i dalsze działania. Uczciwie nie gwarantuję konkretnej pozycji.</p></div></section>
    <section className="section rules-section"><div className="shell rules-grid"><article><span>30%</span><h3>Zaliczka na start</h3><p>Po akceptacji zakresu i umowy rezerwuję termin oraz rozpoczynam pracę.</p></article><article><span>70%</span><h3>Przed publikacją</h3><p>Po odbiorze gotowej wersji i sprawdzeniu jej działania, przed publikacją na serwerze klienta.</p></article><article><span>02</span><h3>Dwie rundy poprawek</h3><p>Uwagi zbieram i wprowadzam w jasno określonym zakresie.</p></article><article><span>14</span><h3>Dni wsparcia startowego</h3><p>Po publikacji pomagam spokojnie przejść przez pierwsze dni działania strony.</p></article></div></section>
    <section className="section shell faq-page"><div className="section-head"><div><span className="section-no">FAQ</span><h2>Najważniejsze odpowiedzi przed startem.</h2></div><p>Krótko, konkretnie i bez technicznego żargonu.</p></div><div className="faq-list">{faq.map(([question, answer], index) => <details key={question} open={index === 0}><summary><span>{String(index + 1).padStart(2, "0")}</span>{question}<i>+</i></summary><p>{answer}</p></details>)}</div></section>
  </main><QuickWhatsApp /><SiteFooter /></>;
}




