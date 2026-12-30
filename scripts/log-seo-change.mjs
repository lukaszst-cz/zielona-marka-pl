// Dopisuje zmianę SEO do rejestru WebControl, żeby SEO Impact miał punkt odniesienia.
// Użycie: WEBCONTROL_TOKEN=... npm run seo:log -- --title "Opis zmiany" --url https://zielona-marka.pl/strona --kind tresc
// Token jest czytany tylko ze zmiennej środowiskowej i nigdy nie jest wypisywany.
const KINDS = ["tytul", "meta", "tresc", "linkowanie", "techniczne", "schema", "inne"];
const args = new Map();
for (let i = 2; i < process.argv.length; i += 2) {
  if (!process.argv[i].startsWith("--")) {
    console.error("Nieznany argument: " + process.argv[i]);
    process.exit(2);
  }
  args.set(process.argv[i].slice(2), process.argv[i + 1]);
}
const token = process.env.WEBCONTROL_TOKEN;
const base = process.env.WEBCONTROL_URL || "https://webcontrol.webcontrol-cloudflare.workers.dev";
const title = String(args.get("title") || "").trim();
const kind = args.get("kind") || "inne";
if (!token) {
  console.error("Brak zmiennej WEBCONTROL_TOKEN.");
  process.exit(2);
}
if (!title || title.length > 200) {
  console.error("Podaj --title (1-200 znaków).");
  process.exit(2);
}
if (!KINDS.includes(kind)) {
  console.error("--kind musi być jednym z: " + KINDS.join(", "));
  process.exit(2);
}
const body = {
  site_id: args.get("site") || "zielona-marka",
  change_date: args.get("date") || new Date().toISOString().slice(0, 10),
  title,
  url: args.get("url") || "",
  kind,
  notes: args.get("notes") || "",
};
const res = await fetch(base + "/api/seo/changes", {
  method: "POST",
  headers: { Authorization: "Bearer " + token, "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(body),
});
const out = await res.json().catch(() => ({}));
if (!res.ok) {
  console.error("Błąd " + res.status + ": " + (out.error || "nieznany"));
  process.exit(1);
}
console.log("Zapisano w rejestrze zmian SEO (id " + out.id + ").");
