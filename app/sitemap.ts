import type { MetadataRoute } from "next";
import { portfolioItems } from "./portfolio/catalog";
import { listBrandArticles } from "../lib/brand-publications.mjs";
export const dynamic = "force-dynamic";


export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let published: {slug:string;published_at:string}[] = [];
  try { const { env } = await import("cloudflare:workers"); published = await listBrandArticles((env as unknown as {DB:unknown}).DB); } catch { /* Zachowaj podstawową mapę przy braku bindingu. */ }
  const base = "https://zielona-marka.pl";
  const localCities = ["zabki", "zielonka", "kobylka", "wolomin", "radzymin", "targowek", "bialoleka", "warszawa"];
  return [
    ...(published.length ? [{url: `${base}/poradnik/nowe`, lastModified: new Date(published[0].published_at)}] : []),
    ...published.map(article => ({url: `${base}/poradnik/${article.slug}`, lastModified: new Date(article.published_at)})),
    { url: base, lastModified: new Date("2026-11-17"), changeFrequency: "weekly", priority: 1 },
    { url: `${base}/oferta`, lastModified: new Date("2026-11-18"), changeFrequency: "weekly", priority: .9 },
    { url: `${base}/cennik-dodatkow`, lastModified: new Date("2026-11-18"), changeFrequency: "monthly", priority: .8 },
    { url: `${base}/warunki-wspolpracy`, lastModified: new Date("2026-11-18"), changeFrequency: "monthly", priority: .6 },
    { url: `${base}/opieka-nad-strona`, lastModified: new Date("2026-10-14"), changeFrequency: "monthly", priority: .78 },
    { url: `${base}/dtp`, lastModified: new Date("2026-10-14"), changeFrequency: "monthly", priority: .82 },
    { url: `${base}/projektuj-strone`, lastModified: new Date("2026-10-14"), changeFrequency: "monthly", priority: .84 },
    { url: `${base}/poradnik/ile-kosztuje-projekt-gazetki`, lastModified: new Date("2026-10-14"), changeFrequency: "monthly", priority: .78 },
    { url: `${base}/przyklady-zaplecza`, lastModified: new Date("2026-10-07"), changeFrequency: "monthly", priority: .7 },
    { url: `${base}/raport-qa`, lastModified: new Date("2026-10-08"), changeFrequency: "monthly", priority: .65 },
    { url: `${base}/standardy-jakosci`, lastModified: new Date("2026-10-15"), changeFrequency: "monthly", priority: .8 },
    { url: `${base}/standard-jakosci`, lastModified: new Date("2026-10-14"), changeFrequency: "monthly", priority: .72 },
    { url: `${base}/standard-dtp`, lastModified: new Date("2026-10-14"), changeFrequency: "monthly", priority: .72 },
    { url: `${base}/modernizacja-strony`, lastModified: new Date("2026-11-17"), changeFrequency: "weekly", priority: .9 },
    { url: `${base}/bezplatna-koncepcja-strony`, lastModified: new Date("2026-10-15"), changeFrequency: "weekly", priority: .88 },
    { url: `${base}/portfolio`, lastModified: new Date("2026-11-09"), changeFrequency: "weekly", priority: .9 },
    ...portfolioItems.map(item => ({ url: `${base}/portfolio/${item.slug}`, lastModified: new Date("2026-11-17"), changeFrequency: "monthly" as const, priority: item.featured ? .78 : .66 })),
    { url: `${base}/realizacje/transportflow`, lastModified: new Date("2026-10-05"), changeFrequency: "monthly", priority: .72 },
    { url: `${base}/praktyczne-narzedzia`, lastModified: new Date("2026-10-05"), changeFrequency: "monthly", priority: .8 },
    { url: `${base}/projekty-flow`, lastModified: new Date("2026-11-17"), changeFrequency: "monthly", priority: .72 },
    { url: `${base}/spokojny-pc-plus`, lastModified: new Date("2026-10-08"), changeFrequency: "monthly", priority: .68 },
    { url: `${base}/poradnik`, lastModified: new Date("2026-10-14"), changeFrequency: "weekly", priority: .82 },
    { url: `${base}/poradnik/jak-przygotowac-pdf-do-druku`, lastModified: new Date("2026-10-14"), changeFrequency: "monthly", priority: .78 },
    { url: `${base}/poradnik/jak-uporzadkowac-zapytania-klientow`, lastModified: new Date("2026-10-14"), changeFrequency: "monthly", priority: .78 },
    { url: `${base}/poradnik/dlaczego-strona-firmy-nie-przynosi-zapytan`, lastModified: new Date("2026-10-07"), changeFrequency: "monthly", priority: .8 },
    { url: `${base}/poradnik/ile-kosztuje-strona-dla-malej-firmy`, lastModified: new Date("2026-10-07"), changeFrequency: "monthly", priority: .8 },
    { url: `${base}/poradnik/strona-internetowa-dla-warsztatu-co-powinna-zawierac`, lastModified: new Date("2026-10-07"), changeFrequency: "monthly", priority: .82 },
    { url: `${base}/poradnik/strona-internetowa-dla-salonu-beauty-co-powinna-zawierac`, lastModified: new Date("2026-10-07"), changeFrequency: "monthly", priority: .82 },
    { url: `${base}/poradnik/co-powinna-miec-strona-firmy-uslugowej`, lastModified: new Date("2026-10-07"), changeFrequency: "monthly", priority: .82 },
    { url: `${base}/usprawnienia-firmy`, lastModified: new Date("2026-10-07"), changeFrequency: "monthly", priority: .8 },
    { url: `${base}/jak-pracuje`, lastModified: new Date("2026-10-07"), changeFrequency: "monthly", priority: .75 },
    { url: `${base}/kontakt`, lastModified: new Date("2026-11-09"), changeFrequency: "monthly", priority: .75 },
    { url: `${base}/strony-internetowe`, lastModified: new Date("2026-11-17"), changeFrequency: "weekly", priority: .92 },
    { url: `${base}/strony-internetowe-marki`, lastModified: new Date("2026-11-17"), changeFrequency: "weekly", priority: .9 },
    { url: `${base}/strony-dla-warsztatow`, lastModified: new Date("2026-10-07"), changeFrequency: "weekly", priority: .85 },
    { url: `${base}/strony-dla-firm-uslugowych`, lastModified: new Date("2026-10-07"), changeFrequency: "weekly", priority: .85 },
    { url: `${base}/strony-dla-beauty`, lastModified: new Date("2026-10-07"), changeFrequency: "weekly", priority: .85 },
    { url: `${base}/asystent-zapytan`, lastModified: new Date("2026-10-07"), changeFrequency: "weekly", priority: .85 },
    { url: `${base}/maly-crm-dla-firm`, lastModified: new Date("2026-11-09"), changeFrequency: "weekly", priority: .9 },
    { url: `${base}/en`, lastModified: new Date("2026-10-07"), changeFrequency: "weekly", priority: .7 },
    { url: `${base}/realizacje/natura-studio`, lastModified: new Date("2026-10-09"), changeFrequency: "monthly", priority: .6 },
    { url: `${base}/realizacje/bistro-forma`, lastModified: new Date("2026-10-09"), changeFrequency: "monthly", priority: .6 },
    { url: `${base}/realizacje/dom-dobry`, lastModified: new Date("2026-10-09"), changeFrequency: "monthly", priority: .6 },
    ...localCities.map(city => ({ url: `${base}/strony-internetowe/${city}`, lastModified: new Date("2026-11-17"), changeFrequency: "monthly" as const, priority: .82 })),
  ];
}
