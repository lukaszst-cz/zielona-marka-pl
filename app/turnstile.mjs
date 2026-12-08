// Weryfikacja Cloudflare Turnstile po stronie serwera.
// Bez TURNSTILE_SECRET_KEY formularz działa jak dotąd, żeby wdrożenie kodu
// przed utworzeniem widżetu w panelu Cloudflare niczego nie zablokowało.

const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export function turnstileEnabled(env) {
  return Boolean(env?.TURNSTILE_SECRET_KEY && env?.TURNSTILE_SITE_KEY);
}

export async function verifyTurnstile(env, token, remoteIp, fetcher = fetch) {
  if (!turnstileEnabled(env)) return true;
  const value = String(token ?? "").trim();
  if (!value || value.length > 2048) return false;
  const body = new FormData();
  body.set("secret", env.TURNSTILE_SECRET_KEY);
  body.set("response", value);
  if (remoteIp) body.set("remoteip", remoteIp);
  try {
    const response = await fetcher(VERIFY_URL, { method: "POST", body, signal: AbortSignal.timeout(8000) });
    if (!response.ok) return false;
    const result = await response.json();
    return result?.success === true;
  } catch {
    return false;
  }
}
