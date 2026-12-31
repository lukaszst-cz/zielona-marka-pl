"use client";

import { useEffect, useRef, useState } from "react";
import Link from "./SafeLink";
import LaunchOfferGate from "./LaunchOfferGate";
import { launchOffer } from "./launch-offer";
import "./assistant-contact.css";
import { ContactEmailHelp } from "./EmailContact";
import { useInquirySubmission, InquirySubmissionStatus } from "./useInquirySubmission";

const goals = ["Nowa strona", "Modernizacja strony", "Formularz wyceny", "Mały CRM", "Asystent zapytań", "Ceny i terminy"];
const industries = ["Warsztat / detailing", "Remonty / instalacje", "Beauty / wizyty", "Inna firma usługowa"];

export default function DemoAssistant() {
  const [open, setOpen] = useState(false);
  const [goal, setGoal] = useState("");
  const [industry, setIndustry] = useState("");
  const submission = useInquirySubmission("Asystent zapytań");
  const { draft } = submission;
  const closeButton = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus();
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); trigger.current?.focus(); } };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [open]);

  useEffect(() => {
    const openAssistant = () => setOpen(true);
    document.querySelectorAll("[data-open-demo-assistant]").forEach(element => element.addEventListener("click", openAssistant));
    return () => document.querySelectorAll("[data-open-demo-assistant]").forEach(element => element.removeEventListener("click", openAssistant));
  }, []);

  return <div className={`demo-assistant ${open ? "is-open" : ""}`}>
    <button ref={trigger} className="demo-assistant-trigger" type="button" onClick={() => setOpen(value => !value)} aria-label="Wypróbuj asystenta" aria-expanded={open} aria-controls="demo-assistant-panel">
      <span aria-hidden="true">✦</span><b>Wypróbuj asystenta</b><small>demonstracja ZM</small>
    </button>
    {open && <section className="demo-assistant-panel" id="demo-assistant-panel" role="dialog" aria-label="Demonstracyjny asystent zapytań marki Zielona Marka">
      <header><div><span>DEMO · ZIELONA MARKA</span><b>Asystent zapytań</b></div><button ref={closeButton} type="button" onClick={() => { setOpen(false); trigger.current?.focus(); }} aria-label="Zamknij asystenta">×</button></header>
      <div className="demo-assistant-body" aria-live="polite">
        <div className="bot-message"><b>Cześć!</b><p>Jestem demonstracyjnym asystentem działającym według przygotowanego scenariusza. Pomogę określić, czego potrzebuje Twoja firma.</p><small>Nie udaję człowieka i nie podaję wiążącej wyceny.</small></div>
        {!goal && <div className="assistant-step"><p>Co chcesz poprawić?</p><div className="assistant-options">{goals.map(item => <button key={item} type="button" onClick={() => setGoal(item)}>{item}</button>)}</div></div>}
        {goal && !industry && <div className="assistant-step"><div className="user-message">{goal}</div><p>W jakiej branży działasz?</p><div className="assistant-options">{industries.map(item => <button key={item} type="button" onClick={() => setIndustry(item)}>{item}</button>)}</div><button className="assistant-back" type="button" onClick={() => setGoal("")}>← Wróć</button></div>}
        {goal && industry && <div className="assistant-step"><div className="user-message">{industry}</div>
          {goal === "Ceny i terminy" && <div className="bot-message"><p><b>Orientacyjnie:</b> Wizytówka od 899 zł netto, Strona jednostronicowa od 1 449 zł netto, Strona firmowa od 2 999 zł netto, Strona rozbudowana od 4 499 zł netto. Terminy liczę od kompletu materiałów, a dokładną cenę potwierdzam w ofercie po rozmowie.</p><LaunchOfferGate><p><b>Do {launchOffer.until}:</b> Wizytówka {launchOffer.card.price} netto, a Strona jednostronicowa {launchOffer.onePage.price} netto, w zamian za zgodę na pokazanie strony w portfolio i krótką opinię o współpracy. Termin ustalamy przy zamówieniu.</p></LaunchOfferGate><small>30% na start, 70% po odbiorze, przed publikacją. Hosting na start jest w cenie pakietu, bez opłat miesięcznych.</small></div>}
          <p>Zostaw kontakt i opisz sprawę. Zapiszę zgłoszenie i odpowiem na podany e-mail.</p>
          <form className="assistant-lead-form" data-analytics-form="asystent" method="post" action={submission.action} encType={submission.encType} onSubmit={(event) => void submission.submit(event)}>
            <input className="form-trap" name="_honey" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <input type="hidden" name="cel" value={goal} />
            <input type="hidden" name="branza" value={industry} />
            <label>Imię<input name="name" required autoComplete="name" /></label>
            <label>E-mail<input name="email" required type="email" autoComplete="email" /></label>
            <label>Firma <span>(opcjonalnie)</span><input name="company" autoComplete="organization" /></label>
            <label>Telefon <span>(opcjonalnie)</span><input name="phone" type="tel" autoComplete="tel" /></label>
            <label className="assistant-form-wide">Co jest dziś największym problemem?<textarea name="message" rows={3} /></label>
            <label className="assistant-consent assistant-form-wide"><input type="checkbox" required name="consent" value="yes" /> <span>Akceptuję <Link href="/polityka-prywatnosci">politykę prywatności</Link> i proszę o kontakt.</span></label>
            <button className="button assistant-form-wide" type="submit" disabled={submission.disabled} >{submission.label}<span>↗</span></button>
            <InquirySubmissionStatus state={submission.state} />
    <ContactEmailHelp draft={draft} />
          </form>
          <button className="assistant-back" type="button" onClick={() => setIndustry("")}>← Zmień branżę</button>
        </div>}
        <div className="assistant-demo-links"><Link href="/strony-dla-warsztatow">Demo dla warsztatu</Link><Link href="/strony-dla-firm-uslugowych">Demo dla wykonawcy</Link><Link href="/strony-dla-beauty">Demo beauty</Link></div>
      </div>
      <footer>To demonstracja scenariusza. Wdrożenie wymaga zatwierdzonej bazy wiedzy i kontaktu z człowiekiem.</footer>
    </section>}
  </div>;
}
