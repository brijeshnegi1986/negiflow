import type { Metadata } from "next";
import { Fraunces, Manrope, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const siteUrl = "https://negiflow.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "NegiFlow — AI Agents, Automation & Intelligent Workflows",
    template: "%s — NegiFlow",
  },
  description:
    "NegiFlow designs and builds custom AI agents, automations and intelligent workflows that help businesses reduce repetitive work, connect systems and get more done.",
  keywords: [
    "NegiFlow",
    "AI agents",
    "AI automation",
    "workflow automation",
    "intelligent workflows",
    "AI agency",
    "custom AI agents",
    "business automation",
  ],
  openGraph: {
    title: "NegiFlow — AI Agents, Automation & Intelligent Workflows",
    description:
      "If you can describe the work you want done, we can explore how an AI agent or automated workflow could help do it.",
    url: siteUrl,
    siteName: "NegiFlow",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NegiFlow — AI Agents, Automation & Intelligent Workflows",
    description:
      "If you can describe the work you want done, we can explore how an AI agent or automated workflow could help do it.",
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
      className={`${fraunces.variable} ${manrope.variable} ${plexMono.variable} scroll-pt-24`}
    >
      <body className="min-h-svh bg-paper text-ink antialiased selection:bg-blue selection:text-paper">
        {children}
      </body>
    </html>
  );
}
