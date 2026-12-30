"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { trackAnalyticsEvent } from "./CookieConsent";

export default function SiteTracking() {
  const pathname = usePathname();
  const lastPageView = useRef<string | null>(null);

  useEffect(() => {
    if (pathname === "/studio" || pathname.startsWith("/studio/")) return;
    const sendPageView = () => {
      const pageKey = `${pathname}:${document.title}`;
      if (lastPageView.current === pageKey) return;
      lastPageView.current = pageKey;
      trackAnalyticsEvent("page_view", { page_path: pathname, page_title: document.title });
    };
    window.addEventListener("zm-analytics-ready", sendPageView);
    if ((window as Window & { __zmAnalyticsReady?: boolean }).__zmAnalyticsReady) sendPageView();
    return () => window.removeEventListener("zm-analytics-ready", sendPageView);
  }, [pathname]);

  useEffect(() => {
    if (pathname === "/studio" || pathname.startsWith("/studio/")) return;
    let sent50 = false;
    let sent90 = false;
    const onScroll = () => {
      const available = document.documentElement.scrollHeight - window.innerHeight;
      if (available <= 0) return;
      const depth = Math.round(window.scrollY / available * 100);
      if (!sent50 && depth >= 50) { sent50 = true; trackAnalyticsEvent("scroll_depth", { percent_scrolled: 50 }); }
      if (!sent90 && depth >= 90) { sent90 = true; trackAnalyticsEvent("scroll_depth", { percent_scrolled: 90 }); }
    };
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      const analyticsHref = href.split("?")[0];
      if (href.startsWith("/poradnik") && !pathname.startsWith("/poradnik")) trackAnalyticsEvent("guide_entry_click", { link_url: analyticsHref, source_path: pathname });
      if (pathname.startsWith("/poradnik") && href.startsWith("/") && !href.startsWith("/poradnik")) trackAnalyticsEvent("guide_cta_click", { link_url: analyticsHref, source_path: pathname, link_text: (link.textContent ?? "").trim().slice(0, 80) });
      const linkText = (link.textContent ?? "").trim().slice(0, 80);
      const packageName = new URL(link.href, window.location.href).searchParams.get("pakiet");
      if (packageName) trackAnalyticsEvent("select_package", { package_name: packageName.slice(0, 80), source_path: pathname });
      if (/#(makieta|zgloszenie)$/.test(href)) trackAnalyticsEvent("cta_mockup", { link_text: linkText, source_path: pathname });
      if (href.startsWith("tel:")) { trackAnalyticsEvent("contact_click", { method: "phone", link_url: analyticsHref, source_path: pathname }); trackAnalyticsEvent("click_phone", { link_url: analyticsHref, source_path: pathname }); }
      else if (href.startsWith("mailto:")) { trackAnalyticsEvent("contact_click", { method: "email", link_url: analyticsHref, source_path: pathname }); trackAnalyticsEvent("click_email", { link_url: analyticsHref, source_path: pathname }); }
      else if (href.includes("wa.me/")) { trackAnalyticsEvent("contact_click", { method: "whatsapp", link_url: analyticsHref, source_path: pathname }); trackAnalyticsEvent("click_whatsapp", { link_url: analyticsHref, source_path: pathname }); }
      else if (link.target === "_blank") trackAnalyticsEvent("outbound_click", { link_url: link.href.split("?")[0], source_path: pathname });
      else if (href.includes("/kontakt") || href.startsWith("#lokalny-kontakt")) { trackAnalyticsEvent("cta_click", { link_url: analyticsHref, link_text: linkText, source_path: pathname }); trackAnalyticsEvent("cta_contact", { link_url: analyticsHref, link_text: linkText, source_path: pathname }); }
    };
    const reading = new Map<Element, number>();
    const sections = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
      window.clearTimeout(reading.get(target));
      if (!isIntersecting) return;
      reading.set(target, window.setTimeout(() => {
        sections.unobserve(target);
        trackAnalyticsEvent("section_view", { section_id: target.id, page_path: pathname });
      }, 1500));
    }), { rootMargin: "-45% 0px -45% 0px" });
    if (pathname === "/") document.querySelectorAll("main section[id]").forEach((section) => sections.observe(section));
    const startedForms = new Set<HTMLFormElement>();
    const onFormFocus = (event: FocusEvent) => {
      const form = (event.target as Element | null)?.closest<HTMLFormElement>("form[data-analytics-form]");
      if (!form || startedForms.has(form)) return;
      startedForms.add(form);
      const formName = form.dataset.analyticsForm || "unknown";
      trackAnalyticsEvent("form_start", { form_name: formName, page_path: pathname });
      trackAnalyticsEvent("lead_start", { form_name: formName, page_path: pathname });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick);
    document.addEventListener("focusin", onFormFocus);
    return () => { sections.disconnect(); reading.forEach((timer) => window.clearTimeout(timer)); window.removeEventListener("scroll", onScroll); document.removeEventListener("click", onClick); document.removeEventListener("focusin", onFormFocus); };
  }, [pathname]);

  return null;
}
