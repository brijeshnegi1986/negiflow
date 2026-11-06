"use client";

import Image from "next/image";
import { useRef, useState, type FormEvent } from "react";
import { Check } from "./ui/icons";
import { buttonStyles } from "./ui/Button";
import { TurnstileWidget, type TurnstileHandle } from "./TurnstileWidget";
import { Field, TURNSTILE_SITE_KEY, inputClasses } from "./ui/form-fields";
import { ENQUIRY_FIELDS, type EnquiryIntent } from "@/lib/enquiry";
import { CONTACT_EMAIL } from "@/lib/site";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

const MAX_LENGTH = Object.fromEntries(ENQUIRY_FIELDS.map((f) => [f.name, f.maxLength]));

const COPY: Record<EnquiryIntent, { requirements: string; placeholder: string; submit: string }> = {
  enquiry: {
    requirements: "What would you like it to do?",
    placeholder: "e.g. How the work happens today, the tools you use, and what you'd like to change",
    submit: "Send enquiry",
  },
  interest: {
    requirements: "Anything you'd like it to do?",
    placeholder: "Tell us what you'd use it for, if you like",
    submit: "Register interest",
  },
};

/** Enquire about a custom build, or register interest in a product in
 * development. The automation arrives pre-selected from the product page. */
export function EnquiryForm({
  intent,
  automation,
  options,
}: {
  intent: EnquiryIntent;
  automation: string;
  options: string[];
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [selected, setSelected] = useState(automation);
  const turnstileRef = useRef<TurnstileHandle>(null);
  const copy = COPY[intent];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setStatus("submitting");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, intent, turnstileToken }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
    } catch {
      setStatus("error");
      // Tokens are single-use, so a failed attempt needs a fresh challenge.
      turnstileRef.current?.reset();
      setTurnstileToken(null);
    }
  }

  if (status === "success") {
    return (
      <div
        id="enquiry-form"
        role="status"
        className="flex min-h-80 scroll-mt-28 flex-col items-center justify-center rounded-2xl border border-line bg-surface p-10 text-center"
      >
        <span className="flex size-12 items-center justify-center rounded-full bg-green-tint text-green-ink">
          <Check className="size-5" />
        </span>
        {intent === "interest" ? (
          <>
            <p className="mt-5 text-xl font-semibold text-ink">Thanks. You&rsquo;re on the list for {selected}.</p>
            <p className="mt-2 max-w-sm text-pretty text-[0.9375rem] leading-relaxed text-ink-2">
              We&rsquo;ll email you when it&rsquo;s ready to try, and won&rsquo;t use your details for anything else.
            </p>
          </>
        ) : (
          <>
            <p className="mt-5 text-xl font-semibold text-ink">Thanks. We&rsquo;ve got your enquiry about {selected}.</p>
            <p className="mt-2 max-w-sm text-pretty text-[0.9375rem] leading-relaxed text-ink-2">
              We&rsquo;ll read it and reply personally within 1 business day.
            </p>
          </>
        )}
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <form
      id="enquiry-form"
      onSubmit={handleSubmit}
      aria-describedby="enquiry-form-note"
      className="scroll-mt-28 rounded-2xl border border-line bg-surface p-5 shadow-[0_24px_48px_-32px_rgba(30,34,53,0.25)] sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="enquiry-name" label="Name">
          <input id="enquiry-name" name="name" type="text" required autoComplete="name" maxLength={MAX_LENGTH.name} className={inputClasses} />
        </Field>
        <Field id="enquiry-business" label="Business name">
          <input id="enquiry-business" name="businessName" type="text" required autoComplete="organization" maxLength={MAX_LENGTH.businessName} className={inputClasses} />
        </Field>
        <Field id="enquiry-email" label="Email">
          <input id="enquiry-email" name="email" type="email" required autoComplete="email" inputMode="email" maxLength={MAX_LENGTH.email} placeholder="you@company.com" className={inputClasses} />
        </Field>
        <Field id="enquiry-website" label="Website" optional>
          <input id="enquiry-website" name="website" type="text" autoComplete="url" inputMode="url" maxLength={MAX_LENGTH.website} placeholder="yourbusiness.com" className={inputClasses} />
        </Field>
        <Field id="enquiry-automation" label="Automation" className="sm:col-span-2">
          <select
            id="enquiry-automation"
            name="automation"
            required
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
            className={cn(inputClasses, "select-chevron appearance-none pr-10")}
          >
            {options.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </Field>
        <Field id="enquiry-requirements" label={copy.requirements} optional={intent === "interest"} className="sm:col-span-2">
          <textarea
            id="enquiry-requirements"
            name="requirements"
            required={intent === "enquiry"}
            rows={4}
            maxLength={MAX_LENGTH.requirements}
            placeholder={copy.placeholder}
            className={cn(inputClasses, "resize-y")}
          />
        </Field>
      </div>

      <TurnstileWidget ref={turnstileRef} siteKey={TURNSTILE_SITE_KEY} onToken={setTurnstileToken} className="mt-8" />

      {status === "error" && (
        <p role="alert" className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          Something went wrong sending that. Please try again, or email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium underline">
            {CONTACT_EMAIL}
          </a>
          .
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
              submitting && "disabled:cursor-wait disabled:border-action disabled:bg-action disabled:text-on-action",
            ),
          })}
        >
          {submitting ? (
            <>
              <Image src="/icons/progress-activity-inverse.svg" alt="" width={20} height={20} className="size-5 animate-spin" />
              Sending…
            </>
          ) : (
            copy.submit
          )}
        </button>
        <p id="enquiry-form-note" aria-live="polite" className="text-xs leading-5 text-ink-3 sm:max-w-56">
          {turnstileToken || submitting
            ? "No obligation. We reply within 1 business day, and only use your details to reply to this enquiry."
            : "Running a quick security check before you can send…"}
        </p>
      </div>
    </form>
  );
}
