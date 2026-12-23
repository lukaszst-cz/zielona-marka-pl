import type { Metadata } from "next";
import Link from "../../SafeLink";
import { SiteHeader, SiteFooter } from "../../SiteChrome";
import { listBrandArticles } from "../../../lib/brand-publications.mjs";
import "../../blog.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title:"Najnowsze poradniki dla firm",
  description:"Aktualne materiały o stronach internetowych, kontakcie z klientami i prowadzeniu firmy.",
  alternates:{canonical:"/poradnik/nowe"},
};
type Article={slug:string;title:string;published_at:string};
export default async function NewBrandArticles(){
  const { env }=await import("cloudflare:workers");
  const articles:Article[]=await listBrandArticles((env as unknown as {DB:unknown}).DB);
  return <><SiteHeader/><main className="zm-public guide-page zm-blog-page"><section className="page-hero shell">
    <Link href="/poradnik">Wszystkie poradniki</Link><h1>Najnowsze poradniki</h1>
    <p>Nowe materiały zatwierdzone przed publikacją.</p></section><section className="section shell">
    {articles.length?<ul>{articles.map(a=><li key={a.slug}><Link href={"/poradnik/"+a.slug}>{a.title}</Link>{" "}<time dateTime={a.published_at}>{a.published_at.slice(0,10)}</time></li>)}</ul>:<p>Nie dodano jeszcze nowych artykułów. <Link href="/poradnik">Przejdź do biblioteki poradników.</Link></p>}
  </section></main><SiteFooter/></>;
}
