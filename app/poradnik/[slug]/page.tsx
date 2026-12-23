import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "../../SafeLink";
import { SiteHeader, SiteFooter } from "../../SiteChrome";
import { getBrandArticle } from "../../../lib/brand-publications.mjs";
import "../../blog.css";
import "../../blog-layout-unification.css";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };
type Article = { slug: string; title: string; body: string; evidence_url: string; published_at: string };
async function articleFor(slug: string): Promise<Article | null> {
  const { env } = await import("cloudflare:workers");
  return getBrandArticle((env as unknown as { DB: unknown }).DB, slug);
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await articleFor((await params).slug);
  if (!article) return { robots: { index: false, follow: false } };
  return {
    title: article.title,
    description: article.body.split("\n\n")[0].slice(0, 155),
    alternates: { canonical: "/poradnik/" + article.slug },
    openGraph: { type: "article", title: article.title, url: "/poradnik/" + article.slug, publishedTime: article.published_at },
  };
}
export default async function BrandArticlePage({ params }: Props) {
  const article = await articleFor((await params).slug);
  if (!article) notFound();
  return <><SiteHeader /><main className="zm-public guide-page zm-blog-page">
    <section className="page-hero shell">
      <nav aria-label="Ścieżka"><Link href="/poradnik">Poradniki</Link> / <Link href="/poradnik/nowe">Najnowsze</Link></nav>
      <h1>{article.title}</h1>
      <p><time dateTime={article.published_at}>{new Date(article.published_at).toLocaleDateString("pl-PL",{timeZone:"Europe/Warsaw"})}</time></p>
    </section>
    <section className="section shell"><article style={{maxWidth:"760px",lineHeight:"1.75",whiteSpace:"pre-wrap"}}>
      {article.body.split("\n\n").map((paragraph,index)=><p key={index}>{paragraph}</p>)}
      <p><a href={article.evidence_url}>Zobacz powiązaną usługę</a></p>
    </article></section>
  </main><SiteFooter /></>;
}
