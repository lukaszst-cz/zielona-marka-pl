import { NextResponse } from "next/server";

const WEBCONTROL_ORIGIN = "https://webcontrol.webcontrol-cloudflare.workers.dev";

export async function GET(
  _request: Request,
  context: { params: Promise<{ token: string }> }
) {
  const { token } = await context.params;
  if (!/^[a-f0-9]{32}$/.test(token || "")) {
    return new NextResponse("Nieprawidłowy link raportu.", {
      status: 404,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  }

  try {
    const upstream = await fetch(`${WEBCONTROL_ORIGIN}/client/${token}`, {
      headers: { "User-Agent": "ZielonaMarka-ReportProxy/1.0" },
      signal: AbortSignal.timeout(15000),
    });
    const html = await upstream.text();
    return new NextResponse(html, {
      status: upstream.status,
      headers: {
        "Content-Type": upstream.headers.get("content-type") || "text/html; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  } catch {
    return new NextResponse("Raport jest chwilowo niedostępny. Spróbuj ponownie za chwilę.", {
      status: 502,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  }
}
