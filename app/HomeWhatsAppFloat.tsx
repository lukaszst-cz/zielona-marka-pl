"use client";

import { useEffect, useState } from "react";
import { WhatsAppIcon } from "./SiteChrome";

/** Znika tylko przy formularzu i stopce, gdzie WhatsApp jest już pod ręką. */
export default function HomeWhatsAppFloat({ href }: { href: string }) {
  const [view, setView] = useState({ visible: false, firstScreen: true });
  useEffect(() => {
    const inView = new Set<Element>();
    const hero = document.querySelector(".zc-facts");
    const contact = document.querySelectorAll("#makieta, .zm-footer");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) inView.add(entry.target); else inView.delete(entry.target); });
      setView({
        visible: ![...contact].some((element) => inView.has(element)),
        firstScreen: hero !== null && (inView.has(hero) || window.scrollY < 100),
      });
    });
    if (hero) observer.observe(hero);
    contact.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  return <a className={`zc-whatsapp-float${view.visible ? " is-visible" : ""}${view.firstScreen ? " is-first-screen" : ""}`} href={href} target="_blank" rel="noopener noreferrer" aria-label="Napisz na WhatsApp"><WhatsAppIcon /><span>Napisz na WhatsApp</span></a>;
}
