"use client";

import { useEffect, useState } from "react";

interface BenchmarkData {
  updated_at: string;
  live_scans_recorded: number;
  average_health_score: number;
  zielona_marka_standard: number;
  metrics: {
    missing_ai_llms_pct: number;
    slow_or_mobile_issues_pct: number;
    missing_meta_or_h1_pct: number;
    missing_alt_descriptions_pct: number;
    security_or_rodo_gaps_pct: number;
  };
  top_issues: string[];
}

const INITIAL: BenchmarkData = {
  updated_at: "2026-12-22",
  live_scans_recorded: 18,
  average_health_score: 54,
  zielona_marka_standard: 100,
  metrics: {
    missing_ai_llms_pct: 88,
    slow_or_mobile_issues_pct: 46,
    missing_meta_or_h1_pct: 61,
    missing_alt_descriptions_pct: 72,
    security_or_rodo_gaps_pct: 53,
  },
  top_issues: [
    "Brak pliku llms.txt i danych strukturalnych pod ChatGPT oraz Perplexity",
    "Brak opisów meta description lub duplikaty nagłówków H1 w Google",
    "Zbyt ciężkie zdjęcia i arkusze stylów spowalniające wersję na telefon",
    "Brak opisów alternatywnych (alt) przy grafikach i zdjęciach realizacji",
    "Niepełne nagłówki bezpieczeństwa HTTPS lub brak polityki cookies i RODO",
  ],
};

export default function LiveBenchmarkNumbers() {
  const [data, setData] = useState<BenchmarkData>(INITIAL);

  useEffect(() => {
    let active = true;
    fetch("https://webcontrol.webcontrol-cloudflare.workers.dev/api/public-benchmark")
      .then((r) => (r.ok ? (r.json() as Promise<Partial<BenchmarkData>>) : null))
      .then((d) => {
        if (active && d && typeof d.average_health_score === "number") {
          setData(d as BenchmarkData);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const cards = [
    ["Średni wynik stron małych firm", `${data.average_health_score} / 100`, "Standard Zielona Marka wynosi 100 / 100 w 10 kategoriach"],
    ["Brak gotowości pod AI (ChatGPT, Perplexity)", `${data.metrics.missing_ai_llms_pct}%`, "Brak pliku llms.txt oraz uporządkowanych danych Schema.org"],
    ["Braki w opisach zdjęć (atrybuty alt)", `${data.metrics.missing_alt_descriptions_pct}%`, "Utrudnia wyszukiwanie grafik i dostępność cyfrową"],
    ["Braki SEO (meta description lub H1)", `${data.metrics.missing_meta_or_h1_pct}%`, "Obniża klikalność w wynikach wyszukiwania Google"],
    ["Luki w HTTPS, nagłówkach lub RODO", `${data.metrics.security_or_rodo_gaps_pct}%`, "Brak HSTS, polityki prywatności lub regulaminu"],
    ["Problemy z szybkością na telefonie", `${data.metrics.slow_or_mobile_issues_pct}%`, "Zbyt ciężkie zasoby lub wolny czas odpowiedzi serwera"],
  ];

  return (
    <section style={{ display: "grid", gap: "20px", marginTop: "24px" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "14px",
        }}
      >
        {cards.map(([title, num, desc]) => (
          <article
            key={title}
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(154, 212, 174, 0.28)",
              borderRadius: "14px",
              padding: "18px",
            }}
          >
            <strong style={{ display: "block", fontSize: "30px", color: "#b0f36c" }}>{num}</strong>
            <h2 style={{ fontSize: "16px", margin: "6px 0" }}>{title}</h2>
            <p style={{ margin: 0, fontSize: "13px", opacity: 0.85 }}>{desc}</p>
          </article>
        ))}
      </div>

      <div
        style={{
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(154, 212, 174, 0.24)",
          borderRadius: "14px",
          padding: "20px",
        }}
      >
        <h2 style={{ marginTop: 0, fontSize: "20px" }}>5 najczęstszych błędów wykrywanych w audytach</h2>
        <ol style={{ margin: "10px 0 8px", paddingLeft: "20px", display: "grid", gap: "8px" }}>
          {data.top_issues.map((issue) => (
            <li key={issue}>{issue}</li>
          ))}
        </ol>
        <small style={{ opacity: 0.75 }}>
          Ostatnia aktualizacja zestawienia: {data.updated_at} · Anonimowe dane zbiorcze z systemu WebControl marki Zielona Marka.
        </small>
      </div>
    </section>
  );
}
