"use client";

import Link from "./SafeLink";
import { ContactEmailHelp } from "./EmailContact";
import { useInquirySubmission, InquirySubmissionStatus } from "./useInquirySubmission";
import { trackAnalyticsEvent } from "./CookieConsent";

export default function HomeMockupForm() {
  const submission = useInquirySubmission("Bezpłatna makieta ze strony głównej");
  const label = submission.state.kind === "idle" || submission.state.kind === "error" ? "Zamów bezpłatną makietę" : submission.label;
  return <form className="zc-form" data-analytics-form="homepage_mockup" method="post" action={submission.action} encType={submission.encType} onSubmit={(event) => { trackAnalyticsEvent("form_submit_attempt", { form_name: "homepage_mockup", page_path: window.location.pathname }); void submission.submit(event); }}>
    <input className="form-trap" name="_honey" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
    <div className="zc-form-row">
      <label>Imię<input required name="name" maxLength={120} autoComplete="name" /></label>
      <label>E-mail<input required name="email" maxLength={254} type="email" autoComplete="email" /></label>
    </div>
    <label>Co oferuje Twoja firma?<textarea required name="message" maxLength={8000} rows={4} placeholder="Np. montuję i serwisuję klimatyzację w Markach i okolicach. Chcę pokazać realizacje i ceny montażu." /></label>
    <div className="zc-form-row">
      <label><span>Telefon <small>(opcjonalnie)</small></span><input name="phone" maxLength={40} type="tel" autoComplete="tel" /></label>
      <label><span>Obecna strona <small>(opcjonalnie)</small></span><input name="website" maxLength={500} type="text" inputMode="url" autoComplete="url" /></label>
    </div>
    <label className="zc-consent"><input required type="checkbox" name="consent" value="yes" /><span>Zapoznałem/-am się z <Link href="/polityka-prywatnosci">polityką prywatności</Link> i proszę o kontakt.</span></label>
    <button className="zc-button" type="submit" disabled={submission.disabled}>{label}</button>
    <InquirySubmissionStatus state={submission.state} />
    <ContactEmailHelp draft={submission.draft} />
  </form>;
}
