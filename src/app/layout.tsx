import type { Metadata } from "next";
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

const title = "NegiFlow — AI Automation & Implementation for Businesses";
const description =
  "Stop doing work that AI can handle. NegiFlow designs and implements practical AI agents and automated workflows around the way your business actually works — set up, integrated and monitored for you.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: "%s — NegiFlow",
  },
  description,
  keywords: [
    "AI automation for businesses",
    "AI implementation",
    "business process automation",
    "AI agents for business",
    "workflow automation",
    "business automation services",
    "AI automation Australia",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description:
      "Practical AI agents and automated workflows, designed around your business and implemented for you.",
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_AU",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description:
      "Practical AI agents and automated workflows, designed around your business and implemented for you.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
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
