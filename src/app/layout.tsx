import type { Metadata, Viewport } from "next";
import { Geist_Mono, Manrope, Public_Sans } from "next/font/google";
import { CookieConsentProvider } from "@/components/cookie-consent/CookieConsentProvider";
import { CookieConsentScript } from "@/components/cookie-consent/CookieConsentScript";
import { CookieBanner } from "@/components/cookie-consent/CookieBanner";
import { CookiePreferencesModal } from "@/components/cookie-consent/CookiePreferencesModal";
import { ConditionalAnalytics } from "@/components/cookie-consent/ConditionalAnalytics";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import { HashScroll } from "@/components/HashScroll";
import "./globals.css";

// The same three faces the app uses, so a screenshot of the product sits
// in a marketing page without the type changing underneath it.
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const title = "AI Automation for Small Businesses — NegiFlow";
// Kept under ~160 characters so Google shows it without truncation.
const description =
  "NegiFlow designs and implements practical AI agents and automated workflows around the way your business already runs, and builds AI products for small businesses.";
const socialDescription =
  "Practical AI agents and automated workflows, designed around your business and implemented for you.";

// Canonical URLs and Open Graph urls are set per page: metadata merges
// shallowly, so anything set here would be inherited by every route.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: "%s — NegiFlow",
  },
  description,
  applicationName: SITE_NAME,
  keywords: [
    "AI automation agency",
    "AI automation for businesses",
    "AI implementation",
    "business process automation",
    "AI agents for business",
    "workflow automation",
    "automated social media posting",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title,
    description: socialDescription,
    url: "/",
    siteName: SITE_NAME,
    type: "website",
    locale: "en_AU",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: socialDescription,
  },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  // NDS background/default in dark mode (neutral-950).
  themeColor: "#0a0a0a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-AU"
      // Dark by default. The header switch (ThemeToggle) can change it to
      // light, and THEME_INIT_SCRIPT applies a saved choice before paint.
      data-theme="dark"
      // Lets Next.js switch smooth scrolling off during page changes, so
      // links to another page's section land in the right place.
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${publicSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <CookieConsentScript />
      </head>
      <body className="min-h-svh bg-paper text-ink antialiased selection:bg-action selection:text-on-action">
        <CookieConsentProvider>
          <HashScroll />
          {children}
          <CookieBanner />
          <CookiePreferencesModal />
          <ConditionalAnalytics />
        </CookieConsentProvider>
      </body>
    </html>
  );
}
