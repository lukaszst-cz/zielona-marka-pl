import { privateJson } from "../request-security.mjs";

const origin = "https://zielona-marka-archiwum-heu6.onrender.com";

export function archiveHeaders(type) {
  return {
    "Content-Type": type,
    "Cache-Control": "private, no-store, max-age=0",
    "Vary": "Cookie",
    "Pragma": "no-cache",
    "X-Robots-Tag": "noindex, nofollow, noarchive",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "SAMEORIGIN",
    "Referrer-Policy": "no-referrer",
    "Content-Security-Policy": "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'self'",
  };
}

export function rewriteArchivePage(html) {
  const marker = "fetch('/api/state'";
  if (!html.includes(marker)) throw new Error("Nieobsługiwana wersja rejestru");
  return html.replaceAll(marker, "fetch('/api/studio/archive/state'");
}

function archiveError(message, status, page) {
  if (!page) return privateJson({ error: message }, { status });
  return new Response(`<!doctype html><html lang="pl"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Archiwum projektów</title><body style="background:#08281b;color:#f5f8f1;font:16px/1.65 Arial,sans-serif;padding:24px"><h1 style="font-size:24px">Archiwum chwilowo niedostępne</h1><p>${message}</p><a style="color:#b0f36c" href="/api/studio/archive">Spróbuj ponownie</a></body></html>`, { status, headers: archiveHeaders("text/html; charset=utf-8") });
}

export async function forwardArchive(request, { page, owner, password, fetcher = fetch }) {
  if (!owner) return privateJson({ error: "Brak dostępu" }, { status: 403 });
  if (page ? request.method !== "GET" : !["GET", "POST"].includes(request.method)) return privateJson({ error: "Niedozwolona metoda" }, { status: 405 });
  if (request.method === "POST") {
    if (request.headers.get("origin") !== new URL(request.url).origin || request.headers.get("x-archive-request") !== "1" || request.headers.get("content-type") !== "application/json") {
      return privateJson({ error: "Niedozwolone źródło żądania" }, { status: 403 });
    }
  }
  if (typeof password !== "string" || password.length < 24) return archiveError("Skonfiguruj sekret STUDIO_ARCHIVE_PASSWORD w Cloudflare, używając istniejącego hasła archiwum.", 503, page);
  const bytes = new TextEncoder().encode("archiwum:" + password);
  const auth = btoa(Array.from(bytes, byte => String.fromCharCode(byte)).join(""));
  const headers = { Authorization: "Basic " + auth, "Cache-Control": "no-store" };
  if (request.method === "POST") Object.assign(headers, { Origin: origin, "Content-Type": "application/json", "X-Archive-Request": "1" });
  try {
    const upstream = await fetcher(origin + (page ? "/" : "/api/state"), { method: request.method, headers, body: request.method === "POST" ? request.body : undefined, redirect: "error", cache: "no-store" });
    if (upstream.status === 401 || upstream.status === 403) return archiveError("Sprawdź połączenie i hasło istniejącego archiwum.", 503, page);
    if (page) {
      if (!upstream.ok || !upstream.headers.get("content-type")?.startsWith("text/html")) return archiveError("Usługa archiwum nie odpowiedziała poprawnie.", 502, true);
      return new Response(rewriteArchivePage(await upstream.text()), { headers: archiveHeaders("text/html; charset=utf-8") });
    }
    if (!upstream.headers.get("content-type")?.startsWith("application/json")) return archiveError("Usługa archiwum nie odpowiedziała poprawnie.", 502, false);
    return new Response(upstream.body, { status: upstream.status, headers: archiveHeaders("application/json; charset=utf-8") });
  } catch {
    return archiveError("Nie udało się połączyć z istniejącym rejestrem. Sprawdź jego usługę i ponów próbę.", 502, page);
  }
}
