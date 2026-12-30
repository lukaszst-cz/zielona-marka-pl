"use client";

import { useEffect, useRef, useState } from "react";
import Link from "./SafeLink";
import StaticImage from "./StaticImage";
import { trackAnalyticsEvent } from "./CookieConsent";

export type ShowcaseProject = { title: string; branch: string; text: string; image: string; width: number; height: number; href: string };

const SLIDE_MS = 5000;

export default function HomeShowcase({ projects }: { projects: readonly ShowcaseProject[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [held, setHeld] = useState(false);
  const [inView, setInView] = useState(false);
  const running = playing && inView && !held;
  const current = projects[active];

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const start = requestAnimationFrame(() => setPlaying(!matchMedia("(prefers-reduced-motion: reduce)").matches));
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(element);
    return () => { cancelAnimationFrame(start); observer.disconnect(); };
  }, []);

  useEffect(() => {
    if (!running) return;
    const next = (active + 1) % projects.length;
    new Image().src = `/portfolio/kadry/${projects[next].image}.webp`;
    const timer = setTimeout(() => setActive(next), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [running, active, projects]);

  return <div ref={root} className={`zc-showcase${running ? " is-running" : ""}`} onPointerEnter={(event) => { if (event.pointerType === "mouse") setHeld(true); }} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
    <div className="zc-showcase-stage">
      <Link href={current.href} aria-label={`Zobacz projekt ${current.title}`}>
        <StaticImage key={current.image} src={`/portfolio/kadry/${current.image}.webp`} srcSet={`/portfolio/kadry/${current.image}-w800.webp 800w, /portfolio/kadry/${current.image}.webp ${current.width}w`} sizes="(max-width: 900px) 94vw, 800px" width={current.width} height={current.height} alt={`Pierwszy ekran strony ${current.title}`} />
      </Link>
      <div className="zc-showcase-info"><div><h3>{current.title}</h3><p>{current.text}</p></div><Link className="zc-link" href={current.href}>Zobacz projekt <span aria-hidden="true">↗</span></Link></div>
    </div>
    <div className="zc-showcase-side">
      <p>Wybierz branżę</p>
      <ul>{projects.map((project, index) => <li key={project.image}><button type="button" aria-pressed={index === active} onClick={() => { setActive(index); setPlaying(false); trackAnalyticsEvent("select_industry", { industry: project.branch }); }}>{project.branch}</button></li>)}</ul>
      <button className="zc-showcase-toggle" type="button" onClick={() => setPlaying((value) => !value)}>{playing ? "Zatrzymaj pokaz" : "Włącz pokaz"}</button>
    </div>
  </div>;
}
