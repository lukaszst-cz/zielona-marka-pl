import { publishBrandArticle } from "../../../lib/brand-publications.mjs";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const { env } = await import("cloudflare:workers");
  return publishBrandArticle(request, env);
}
