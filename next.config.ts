import type { NextConfig } from "next";
import { LEGACY_SERVICE_REDIRECTS } from "./src/lib/catalogue/legacy-redirects";
import { REQUIRED_ENV, turnstileTestKeysIn } from "./src/lib/env-requirements";

const isDev = process.env.NODE_ENV !== "production";

// A production deploy without these would build fine and then reject every
// enquiry. Fail the Vercel production build instead, and warn everywhere
// else. NEXT_PUBLIC_ values are inlined at build time, so a missing one
// can't be fixed by adding it after the build.
const missingEnv = REQUIRED_ENV.filter((name) => !process.env[name]);
if (missingEnv.length && process.env.NODE_ENV === "production") {
  const message = `Missing environment variables: ${missingEnv.join(", ")}. The contact and enquiry forms need them, and ALERT_WEBHOOK_URL is how a broken form gets noticed (see .env.example).`;
  if (process.env.VERCEL_ENV === "production") throw new Error(message);
  console.warn(`Warning: ${message}`);
}

// Cloudflare's test keys (as in .env.example) answer for "example.com", so
// on the live site every submission would fail the hostname check. Refuse
// to ship them.
const testKeys = turnstileTestKeysIn(process.env);
if (testKeys.length && process.env.VERCEL_ENV === "production") {
  throw new Error(
    `${testKeys.join(" and ")} hold Cloudflare's Turnstile test keys. Set the real keys from the Cloudflare dashboard in Vercel's Production environment.`,
  );
}

// Without nonces on purpose: every page is statically generated, and a
// nonce-based policy would make each one render per request. That's also
// why script-src keeps 'unsafe-inline' rather than a list of hashes: besides
// our own two inline scripts (theme, consent defaults), Next.js inlines
// 25-45 flight-data scripts per page whose contents change per page and per
// build, so no fixed set of hashes can cover them. (JSON-LD isn't executed,
// so script-src doesn't apply to it.)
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
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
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
