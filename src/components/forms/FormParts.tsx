"use client";

import Image from "next/image";
import type { ReactNode, RefObject } from "react";
import { Check } from "../ui/icons";
import { buttonStyles } from "../ui/Button";
import { TurnstileWidget, type TurnstileHandle } from "../TurnstileWidget";
import { TURNSTILE_SITE_KEY } from "@/lib/public-config";
import { CONTACT_EMAIL } from "@/lib/site";
import { cn } from "@/lib/utils";
import type { FormError } from "./useFormSubmit";

export const formCardClasses =
  "scroll-mt-28 rounded-2xl border border-line bg-surface p-5 shadow-[0_24px_48px_-32px_rgba(30,34,53,0.25)] sm:p-8";

/** The confirmation that replaces a form once it has been sent. */
export function FormSuccess({ id, className, children }: { id: string; className?: string; children: ReactNode }) {
  return (
    <div
      id={id}
      role="status"
      className={cn(
        "flex scroll-mt-28 flex-col items-center justify-center rounded-2xl border border-line bg-surface p-10 text-center",
        className,
      )}
    >
      <span className="flex size-12 items-center justify-center rounded-full bg-green-tint text-green-ink">
        <Check className="size-5" />
      </span>
      {children}
    </div>
  );
}

export function FormSuccessTitle({ children }: { children: ReactNode }) {
  return <p className="mt-5 text-xl font-semibold text-ink">{children}</p>;
}

export function FormSuccessBody({ children }: { children: ReactNode }) {
  return <p className="mt-2 max-w-sm text-pretty text-[0.9375rem] leading-relaxed text-ink-2">{children}</p>;
}

/** Turnstile challenge, error message, submit button and the note beside it. */
export function FormFooter({
  noteId,
  submitLabel,
  submitting,
  error,
  turnstileRef,
  turnstileToken,
  onToken,
}: {
  noteId: string;
  submitLabel: string;
  submitting: boolean;
  error: FormError | null;
  turnstileRef: RefObject<TurnstileHandle | null>;
  turnstileToken: string | null;
  onToken: (token: string | null) => void;
}) {
  return (
    <>
      <TurnstileWidget ref={turnstileRef} siteKey={TURNSTILE_SITE_KEY} onToken={onToken} className="mt-8" />

      {error && (
        <p
          role="alert"
          className="mt-5 rounded-lg border border-danger/30 bg-danger-tint px-4 py-3 text-sm text-danger"
        >
          {error.message}{" "}
          {!error.field && (
            <>
              You can also email{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium underline">
                {CONTACT_EMAIL}
              </a>
              .
            </>
          )}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={submitting || !turnstileToken}
          aria-busy={submitting}
          className={buttonStyles({
            size: "lg",
            className: cn(
              "w-full sm:w-auto",
              // Design-system "Loading" state keeps the primary fill.
              submitting && "disabled:cursor-wait disabled:border-action disabled:bg-action disabled:text-on-action",
            ),
          })}
        >
          {submitting ? (
            <>
              <Image
                src="/icons/progress-activity-inverse.svg"
                alt=""
                width={20}
                height={20}
                className="size-5 animate-spin"
              />
              Sending…
            </>
          ) : (
            submitLabel
          )}
        </button>
        <p id={noteId} aria-live="polite" className="text-xs leading-5 text-ink-3 sm:max-w-56">
          {turnstileToken || submitting
            ? "No obligation. We reply within 1 business day, and only use your details to reply to this enquiry."
            : "Running a quick security check before you can send…"}
        </p>
      </div>
    </>
  );
}
