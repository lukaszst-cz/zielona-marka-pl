import { getStudioOwner } from "../../../../studio/auth";
import { forwardArchive } from "../../../../studio/archive-proxy.mjs";

export const dynamic = "force-dynamic";

async function handle(request: Request) {
  const owner = await getStudioOwner();
  const { env } = await import("cloudflare:workers");
  const password = (env as unknown as { STUDIO_ARCHIVE_PASSWORD?: string }).STUDIO_ARCHIVE_PASSWORD;
  return forwardArchive(request, { page: false, owner, password });
}

export { handle as GET, handle as POST };
