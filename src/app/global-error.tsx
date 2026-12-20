"use client"; // Error boundaries must be Client Components.

import { ErrorScreen } from "@/components/ErrorScreen";
import "./globals.css";

/** Replaces the root layout when the layout itself fails, so it brings its
 *  own document, styles and theme (dark, the site's default). */
export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en-AU" data-theme="dark">
      <body className="min-h-svh bg-paper text-ink antialiased">
        <title>Something went wrong — NegiFlow</title>
        <ErrorScreen error={error} retry={retry} />
      </body>
    </html>
  );
}
