import type { NextConfig } from "next";
import { LEGACY_SERVICE_REDIRECTS } from "./src/lib/catalogue/legacy-redirects";
import { REQUIRED_ENV } from "./src/lib/env";

const isDev = process.env.NODE_ENV !== "production";

// A production deploy without these would build fine and then reject every
// enquiry. Fail the Vercel production build instead, and warn everywhere
// else. NEXT_PUBLIC_ values are inlined at build time, so a missing one
// can't be fixed by adding it after the build.
const missingEnv = REQUIRED_ENV.filter((name) => !process.env[name]);
if (missingEnv.length && process.env.NODE_ENV === "production") {
  const message = `Missing environment variables: ${missingEnv.join(", ")}. The contact and enquiry forms won't work without them (see .env.example).`;
  if (process.env.VERCEL_ENV === "production") throw new Error(message);
  console.warn(`Warning: ${message}`);
}

// Without nonces on purpose: every page is statically generated, and a
// nonce-based policy would make each one render per request. Inline scripts
// (theme, consent defaults, JSON-LD) are first-party and static.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com${isDev ? " 'unsafe-eval' https://va.vercel-scripts.com" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "media-src 'self' blob:",
  "font-src 'self'",
  `connect-src 'self' https://challenges.cloudflare.com${isDev ? " ws:" : ""}`,
  "frame-src https://challenges.cloudflare.com",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" },
  // No includeSubDomains/preload: those commit every subdomain to HTTPS for
  // two years, which is a domain-wide decision, not a website one.
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      ...Object.entries(LEGACY_SERVICE_REDIRECTS).map(([slug, destination]) => ({
        source: `/services/${slug}`,
        destination,
        permanent: true,
      })),
      { source: "/services", destination: "/custom-ai-agents", permanent: true },
    ];
  },
};

export default nextConfig;
