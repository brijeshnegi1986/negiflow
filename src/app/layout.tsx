import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { CookieConsentProvider } from "@/components/cookie-consent/CookieConsentProvider";
import { CookieConsentScript } from "@/components/cookie-consent/CookieConsentScript";
import { CookieBanner } from "@/components/cookie-consent/CookieBanner";
import { CookiePreferencesModal } from "@/components/cookie-consent/CookiePreferencesModal";
import { ConditionalAnalytics } from "@/components/cookie-consent/ConditionalAnalytics";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

// Inter — the NegiFlow Design System v1.0 typeface.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  // Optical size axis: large headlines render with Inter Display's tighter
  // spacing and finer details, body text with the text cut.
  axes: ["opsz"],
  display: "swap",
});

const title = "AI Automation Agency in Australia — NegiFlow";
// Kept under ~160 characters so Google shows it without truncation.
const description =
  "NegiFlow is an Australian AI automation agency. We design, implement and monitor practical AI agents and workflows that work with the tools you already use.";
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
    "business automation services",
    "AI automation Australia",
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
  themeColor: "#f7f8fa",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-AU"
      className={`${inter.variable} scroll-pt-20`}
      suppressHydrationWarning
    >
      <head>
        <CookieConsentScript />
      </head>
      <body className="min-h-svh bg-paper text-ink antialiased selection:bg-blue selection:text-white">
        <CookieConsentProvider>
          {children}
          <CookieBanner />
          <CookiePreferencesModal />
          <ConditionalAnalytics />
        </CookieConsentProvider>
      </body>
    </html>
  );
}
