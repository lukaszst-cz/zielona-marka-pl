import { privateJson, limitedRequestBody } from "../request-security.mjs";
import { github, validate } from "./archive-storage.mjs";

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

function archiveError(message, status, page, code) {
  const diagnostic = typeof code === 'string' && /^(?:GH_(?:REPO|REF|PAGE|CLIENT|STATE|WRITE)_(?:[1-5][0-9]{2}|TIMEOUT|TRANSPORT|BODY)|ARCHIVE_(?:TOKEN|TEMPLATE|STATE|REPO_PRIVATE|REWRITE|UNKNOWN))$/.test(code) ? code : null;
  if (!page) return privateJson({ error: diagnostic ? `${message} Kod: ${diagnostic}.` : message, ...(diagnostic ? { diagnostic } : {}) }, { status });
  return new Response(`<!doctype html><html lang="pl"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Archiwum projektów</title><body style="background:#08281b;color:#f5f8f1;font:16px/1.65 Arial,sans-serif;padding:24px"><h1 style="font-size:24px">Archiwum chwilowo niedostępne</h1><p>${message}</p>${diagnostic ? `<p>Kod diagnostyczny: <code>${diagnostic}</code></p>` : ''}<a style="color:#b0f36c" href="/api/studio/archive">Spróbuj ponownie</a></body></html>`, { status, headers: archiveHeaders("text/html; charset=utf-8") });
}

export async function forwardArchive(request, { page, owner, token, makeApi = github }) {
  if (!owner) return privateJson({ error: "Brak dostępu" }, { status: 403 });
  if (page ? request.method !== "GET" : !["GET", "POST"].includes(request.method)) return privateJson({ error: "Niedozwolona metoda" }, { status: 405 });
  if (request.method === "POST" && (request.headers.get("origin") !== new URL(request.url).origin || request.headers.get("x-archive-request") !== "1" || request.headers.get("content-type") !== "application/json")) return privateJson({ error: "Niedozwolone źródło żądania" }, { status: 403 });
  if (typeof token !== "string" || !token.trim()) return archiveError("Skonfiguruj sekret STUDIO_ARCHIVE_TOKEN w Cloudflare, aby połączyć istniejące prywatne repozytorium.", 503, page, 'ARCHIVE_TOKEN');
  try {
    const api = makeApi(token);
    if (page) {
      const html = await api.page();
      let rewritten;
      try { rewritten = rewriteArchivePage(html); }
      catch { throw Object.assign(new Error('Niezgodny klient rejestru.'), { archiveCode: 'ARCHIVE_REWRITE' }); }
      return new Response(rewritten, { headers: archiveHeaders("text/html; charset=utf-8") });
    }
    if (request.method === "GET") return privateJson(await api.load());
    const limit = 100 * 1024 * 1024;
    if (Number(request.headers.get("content-length")) > limit) return privateJson({ error: "Za duże żądanie" }, { status: 413 });
    let payload;
    try { payload = await (await limitedRequestBody(request, limit)).json(); }
    catch (error) { return privateJson({ error: error instanceof RangeError ? "Za duże żądanie" : "Nieprawidłowy JSON" }, { status: error instanceof RangeError ? 413 : 400 }); }
    return privateJson(await api.save(validate(payload)));
  } catch (error) {
    const status = [400, 403, 409, 413, 502].includes(error?.status) ? error.status : 502;
    return archiveError(status === 409 ? "Konflikt wersji. Odśwież archiwum przed zapisem." : "Nie udało się wykonać operacji w rejestrze. Przekaż kod diagnostyczny administratorowi.", status, page, error?.archiveCode || 'ARCHIVE_UNKNOWN');
  }
}
