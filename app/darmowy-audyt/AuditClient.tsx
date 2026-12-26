"use client";

import { useState, type FormEvent } from "react";
import Link from "../SafeLink";

interface AuditResult {
  url: string;
  host: string;
  overall: number;
  ms: number;
  scores: {
    security: number;
    seo: number;
    performance: number;
    geo: number;
    legal: number;
    conversion: number;
  };
  findings: string[];
  recommended_packages: Array<{ name: string; reason: string }>;
  audit_url: string;
}

const API_URL = "https://webcontrol.webcontrol-cloudflare.workers.dev/api/public-audit";

export default function AuditClient() {
  const [url, setUrl] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [hp, setHp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<AuditResult | null>(null);
  const [orderValue, setOrderValue] = useState(400);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setResult(null);
    setLoading(true);
    try {
      const r = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: url.trim(),
          name: name.trim(),
          email: email.trim(),
          website_hp: hp,
        }),
      });
      const data = (await r.json().catch(() => ({}))) as { error?: string } & Partial<AuditResult>;
      if (!r.ok) {
        throw new Error(data.error || "Nie udało się przeskanować tej strony. Sprawdź adres URL.");
      }
      setResult(data as AuditResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Wystąpił błąd podczas skanowania.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ display: "grid", gap: "24px", marginTop: "24px" }}>
      <form
        onSubmit={onSubmit}
        style={{
          background: "rgba(255,255,255,0.06)",
          border: "1px solid rgba(154, 212, 174, 0.28)",
          borderRadius: "16px",
          padding: "24px",
          display: "grid",
          gap: "14px",
        }}
      >
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "12px" }}>
          <label style={{ display: "grid", gap: "6px", fontSize: "14px" }}>
            <span>Adres Twojej strony WWW *</span>
            <input
              type="text"
              required
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="np. https://twojafirma.pl"
              style={{ padding: "12px 14px", borderRadius: "10px", border: "1px solid rgba(154,212,174,0.35)", background: "rgba(10,24,17,0.65)", color: "#fff" }}
            />
          </label>
          <label style={{ display: "grid", gap: "6px", fontSize: "14px" }}>
            <span>Nazwa firmy (opcjonalnie)</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="np. Auto Serwis Marek"
              maxLength={100}
              style={{ padding: "12px 14px", borderRadius: "10px", border: "1px solid rgba(154,212,174,0.35)", background: "rgba(10,24,17,0.65)", color: "#fff" }}
            />
          </label>
          <label style={{ display: "grid", gap: "6px", fontSize: "14px" }}>
            <span>Twój e-mail do kontaktu (opcjonalnie)</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="kontakt@twojafirma.pl"
              maxLength={120}
              style={{ padding: "12px 14px", borderRadius: "10px", border: "1px solid rgba(154,212,174,0.35)", background: "rgba(10,24,17,0.65)", color: "#fff" }}
            />
          </label>
        </div>

        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={hp}
          onChange={(e) => setHp(e.target.value)}
          aria-hidden="true"
          style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px" }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
          <button type="submit" className="button" disabled={loading}>
            {loading ? "Skanuję stronę na żywo..." : "Sprawdź stronę za darmo"} <span>↗</span>
          </button>
          <small style={{ opacity: 0.8 }}>
            Bezpłatny test trwa ok. 3 sekundy. Bez rejestracji i bez zobowiązań.
          </small>
        </div>

        {error && (
          <p role="alert" style={{ color: "#fca5a5", margin: 0, fontWeight: 600 }}>
            {error}
          </p>
        )}
      </form>

      {result && (
        <section
          aria-live="polite"
          style={{
            background: "rgba(14, 34, 24, 0.88)",
            border: "1px solid rgba(114, 212, 152, 0.45)",
            borderRadius: "16px",
            padding: "28px",
            display: "grid",
            gap: "20px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
            <div>
              <small style={{ textTransform: "uppercase", letterSpacing: "0.06em", opacity: 0.75 }}>
                Wynik szybkiego audytu dla {result.host}
              </small>
              <h2 style={{ margin: "6px 0 0", fontSize: "34px" }}>
                {result.overall} / 100 pkt
              </h2>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: "14px", opacity: 0.85 }}>Czas odpowiedzi serwera: <strong>{result.ms} ms</strong></div>
              <a
                className="text-link"
                href={result.audit_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Otwórz pełną kartę mini-audytu ↗
              </a>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(145px, 1fr))", gap: "10px" }}>
            {[
              ["Bezpieczeństwo", result.scores.security],
              ["Widoczność SEO", result.scores.seo],
              ["Szybkość", result.scores.performance],
              ["Widoczność AI", result.scores.geo],
              ["RODO i cookies", result.scores.legal],
              ["Konwersja", result.scores.conversion],
            ].map(([label, val]) => (
              <div
                key={String(label)}
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(154,212,174,0.22)",
                  borderRadius: "12px",
                  padding: "12px 14px",
                }}
              >
                <strong style={{ display: "block", fontSize: "22px" }}>{val}/100</strong>
                <span style={{ fontSize: "12px", opacity: 0.8 }}>{label}</span>
              </div>
            ))}
          </div>

          <div
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(114,212,152,0.3)",
              borderRadius: "12px",
              padding: "14px 16px",
              display: "grid",
              gap: "8px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", fontSize: "14px" }}>
              <span><strong>Porównanie:</strong> Twoja strona ({result.overall}/100) vs standard Zielona Marka (100/100)</span>
              <a
                className="text-link"
                href="/raport/f1e193c61bffd92417b767f63f3b1388"
                target="_blank"
                rel="noopener noreferrer"
              >
                Zobacz nasz żywy raport na przykładzie zielona-marka.pl ↗
              </a>
            </div>
            <p style={{ margin: 0, fontSize: "13px", opacity: 0.85 }}>
              {result.overall < 80
                ? "Wykryte braki techniczne i mobilne często powodują, że 30% do 50% klientów na telefonie zamyka stronę jeszcze przed kliknięciem telefonu lub formularza."
                : "Strona ma dobrą bazę. Usunięcie wskazanych niżej drobnych braków może poprawić widoczność w Google oraz w odpowiedziach ChatGPT i Perplexity."}
            </p>
            <div
              style={{
                marginTop: "6px",
                padding: "12px 14px",
                borderRadius: "10px",
                background: "rgba(10, 24, 17, 0.55)",
                border: "1px solid rgba(154,212,174,0.22)",
                display: "grid",
                gap: "8px",
              }}
            >
              <label style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", fontSize: "13px" }}>
                <span>Średnia wartość 1 zlecenia w Twojej firmie:</span>
                <strong>{orderValue.toLocaleString("pl-PL")} zł</strong>
              </label>
              <input
                type="range"
                min={100}
                max={5000}
                step={50}
                value={orderValue}
                onChange={(e) => setOrderValue(Number(e.target.value) || 400)}
                aria-label="Średnia wartość jednego zlecenia w złotych"
                style={{ width: "100%", accentColor: "#72d498" }}
              />
              {(() => {
                const minLeads = result.overall < 60 ? 4 : result.overall < 80 ? 3 : 2;
                const maxLeads = result.overall < 60 ? 6 : result.overall < 80 ? 5 : 3;
                return (
                  <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", fontSize: "13px" }}>
                    <span>Szacowane utracone zapytania: <strong>{minLeads} do {maxLeads} / mies.</strong></span>
                    <span>
                      Ucieka ok.{" "}
                      <strong style={{ color: "#fde68a" }}>
                        {(orderValue * minLeads).toLocaleString("pl-PL")} do {(orderValue * maxLeads).toLocaleString("pl-PL")} zł/mies.
                      </strong>
                    </span>
                  </div>
                );
              })()}
            </div>
          </div>

          <div>
            <h3 style={{ margin: "0 0 10px" }}>Wykryte elementy do poprawy</h3>
            {result.findings.length > 0 ? (
              <ul style={{ margin: 0, paddingLeft: "20px", display: "grid", gap: "6px" }}>
                {result.findings.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            ) : (
              <p style={{ margin: 0 }}>
                Podstawowe parametry techniczne wyglądają dobrze. Możemy wykonać pogłębiony audyt SEO, szybkości i konwersji.
              </p>
            )}
          </div>

          {result.recommended_packages.length > 0 && (
            <div>
              <h3 style={{ margin: "0 0 10px" }}>Od czego warto zacząć</h3>
              <ul style={{ margin: 0, paddingLeft: "20px", display: "grid", gap: "6px" }}>
                {result.recommended_packages.map((pkg) => (
                  <li key={pkg.name}>
                    <strong>{pkg.name}:</strong> {pkg.reason}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", alignItems: "center" }}>
            <Link className="button" href="/kontakt">
              Omów wyniki i poproś o wycenę <span>↗</span>
            </Link>
            <Link className="text-link" href="/opieka-nad-strona">
              Zobacz stałą opiekę 24/7 marki Zielona Marka ↗
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
