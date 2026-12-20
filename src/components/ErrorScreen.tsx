"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Container } from "./ui/Container";
import { Logomark } from "./ui/Logomark";
import { buttonStyles } from "./ui/Button";
import { CONTACT_EMAIL } from "@/lib/site";

/** What a visitor sees when a page fails to render: used by app/error.tsx
 *  and app/global-error.tsx. Client-only, so it can't use the full site
 *  header (that's built on the server from the catalogue). */
export function ErrorScreen({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    // Shows up in the browser console and in Vercel's client error logs.
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-svh flex-col">
      <header className="border-b border-line">
        <Container className="flex h-16 items-center lg:h-18">
          <Link href="/" aria-label="NegiFlow home" className="rounded">
            <Logomark variant="auto" className="h-7 w-auto sm:h-8" />
          </Link>
        </Container>
      </header>
      <main id="main" className="flex-1">
        <section aria-labelledby="error-title" className="pt-24 pb-24 sm:pt-32 sm:pb-32">
          <Container>
            <p className="eyebrow inline-flex items-center gap-2 text-ink-3">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-ink-4" />
              Something went wrong
            </p>
            <h1
              id="error-title"
              className="mt-5 max-w-3xl text-balance text-[2.5rem] leading-[1.02] font-semibold tracking-[-0.04em] text-ink sm:text-6xl"
            >
              This page didn&rsquo;t load properly.
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-ink-2">
              The fault is on our end. Try again, and if it keeps happening, email{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-ink underline decoration-action underline-offset-4 transition-colors hover:decoration-action-hover"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => retry()} className={buttonStyles({ size: "lg" })}>
                Try again
              </button>
              <Link href="/" className={buttonStyles({ variant: "secondary", size: "lg" })}>
                Go to the homepage
              </Link>
            </div>
          </Container>
        </section>
      </main>
    </div>
  );
}
