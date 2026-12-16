import { getStudioOwner } from "../../../studio/auth";
import { forwardArchive } from "../../../studio/archive-proxy.mjs";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const owner = await getStudioOwner();
  const { env } = await import("cloudflare:workers");
  const token = (env as unknown as { STUDIO_ARCHIVE_TOKEN?: string }).STUDIO_ARCHIVE_TOKEN;
  return forwardArchive(request, { page: true, owner, token });
}
