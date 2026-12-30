import type { NextConfig } from "next";

const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self' mailto:",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://static.cloudflareinsights.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data: https://fonts.gstatic.com",
  "media-src 'self'",
  "connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://www.googletagmanager.com https://cloudflareinsights.com",
  "worker-src 'self' blob:",
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  htmlLimitedBots: /.*/,
  async redirects() { return [{ source: "/informacje-prawne", destination: "https://zielona-marka.pl/#fakturowanie", permanent: true }, { source: "/chatbot-dla-firm", destination: "https://zielona-marka.pl/asystent-zapytan", permanent: true }, { source: "/opieka-nad-strona/raport", destination: "https://zielona-marka.pl/opieka-nad-strona", permanent: true }]; },
  async headers() {
    const privatePaths = ["/studio", "/studio/:path*", "/status", "/status/:path*", "/demo", "/demo/:path*", "/umowa-przykladowa", "/koncepcja-zielonej-marki"];
    const securityHeaders = [
      {key: "X-Content-Type-Options", value: "nosniff"},
      {key: "Referrer-Policy", value: "strict-origin-when-cross-origin"},
      {key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()"},
      {key: "X-Frame-Options", value: "SAMEORIGIN"},
      {key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains"},
      {key: "Content-Security-Policy", value: contentSecurityPolicy},
    ];
    return [{source: "/api/studio/:path*", headers: [{key:"Cache-Control",value:"private, no-store, max-age=0"},{key:"X-Robots-Tag",value:"noindex, nofollow"}]}, {source: "/downloads/:path*", headers: [{key: "Content-Type", value: "application/pdf"}, {key: "Content-Disposition", value: "inline"}]}, {source: "/brand-review-v5/:path*", headers: [{key: "Cache-Control", value: "public, max-age=31536000, immutable"}]}, {source: "/brand-review-v3/:path*", headers: [{key: "Cache-Control", value: "public, max-age=31536000, immutable"}]}, {source: "/", headers: securityHeaders}, {source: "/:path*", headers: securityHeaders}, ...privatePaths.map((source) => ({
      source,
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }, { key: "Cache-Control", value: "private, no-store, max-age=0" }],
    }))];
  },
};

export default nextConfig;
