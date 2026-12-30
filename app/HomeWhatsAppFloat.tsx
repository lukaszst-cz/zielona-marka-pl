"use client";

import { useEffect, useState } from "react";
import { WhatsAppIcon } from "./SiteChrome";

/** Widoczny po minięciu pierwszego ekranu, znika przy formularzu i stopce, gdzie kontakt jest już pod ręką. */
export default function HomeWhatsAppFloat({ href }: { href: string }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const blockers = document.querySelectorAll(".zmh-hero-copy, #makieta, .zm-footer");
    const inView = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) inView.add(entry.target); else inView.delete(entry.target); });
      setVisible(inView.size === 0);
    });
    blockers.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  return <a className={`zc-whatsapp-float${visible ? " is-visible" : ""}`} href={href} target="_blank" rel="noopener noreferrer" aria-label="Napisz na WhatsApp"><WhatsAppIcon /><span>Napisz na WhatsApp</span></a>;
}
