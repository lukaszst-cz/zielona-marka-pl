"use client";

import { useEffect, useRef } from "react";

type TurnstileApi = {
  render(container: HTMLElement, options: Record<string, unknown>): string;
  remove(widgetId: string): void;
};

declare global {
  interface Window { turnstile?: TurnstileApi }
}

const SCRIPT_URL = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
let siteKeyRequest: Promise<string | null> | null = null;
let scriptRequest: Promise<void> | null = null;

function loadSiteKey() {
  siteKeyRequest ??= fetch("/api/inquiries", { headers: { Accept: "application/json" } })
    .then(response => response.json() as Promise<{ turnstileSiteKey?: unknown }>)
    .then(result => typeof result.turnstileSiteKey === "string" && result.turnstileSiteKey ? result.turnstileSiteKey : null)
    .catch(() => null);
  return siteKeyRequest;
}

function loadScript() {
  scriptRequest ??= new Promise<void>((resolve, reject) => {
    if (window.turnstile) return resolve();
    const script = document.createElement("script");
    script.src = SCRIPT_URL;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => { scriptRequest = null; reject(new Error("Turnstile unavailable")); };
    document.head.appendChild(script);
  });
  return scriptRequest;
}

/** Widżet Cloudflare Turnstile. Dodaje do formularza ukryte pole cf-turnstile-response. */
export default function TurnstileField() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let widgetId: string | null = null;
    let cancelled = false;
    loadSiteKey().then(async siteKey => {
      if (!siteKey || cancelled) return;
      await loadScript();
      if (cancelled || !container.current || !window.turnstile) return;
      widgetId = window.turnstile.render(container.current, { sitekey: siteKey, language: "pl", size: "flexible", appearance: "interaction-only" });
    }).catch(() => undefined);
    return () => {
      cancelled = true;
      if (widgetId && window.turnstile) window.turnstile.remove(widgetId);
    };
  }, []);

  return <div className="form-turnstile form-wide" ref={container} />;
}
