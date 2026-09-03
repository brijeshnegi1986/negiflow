import type { Metadata } from "next";
import { Manrope, JetBrains_Mono, Bricolage_Grotesque } from "next/font/google";
import { CookieConsentProvider } from "@/components/cookie-consent/CookieConsentProvider";
import { CookieConsentScript } from "@/components/cookie-consent/CookieConsentScript";
import { CookieBanner } from "@/components/cookie-consent/CookieBanner";
import { CookiePreferencesModal } from "@/components/cookie-consent/CookiePreferencesModal";
import { ConditionalAnalytics } from "@/components/cookie-consent/ConditionalAnalytics";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const siteUrl = "https://negiflow.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "NegiFlow — AI Workflows Built Around Your Business",
    template: "%s — NegiFlow",
  },
  description:
    "NegiFlow designs and implements AI workflows that automate the repetitive work slowing your business down — built around your tools, your processes and your team.",
  keywords: [
    "NegiFlow",
    "AI workflows",
    "business automation",
    "workflow automation",
    "AI implementation",
    "automate repetitive work",
  ],
  openGraph: {
    title: "NegiFlow — AI Workflows Built Around Your Business",
    description:
      "We design and implement AI workflows that automate the repetitive work slowing your business down.",
    url: siteUrl,
    siteName: "NegiFlow",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NegiFlow — AI Workflows Built Around Your Business",
    description:
      "We design and implement AI workflows that automate the repetitive work slowing your business down.",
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
      className={`${manrope.variable} ${bricolage.variable} ${jetbrainsMono.variable} scroll-pt-24`}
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
