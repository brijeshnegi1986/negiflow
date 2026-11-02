"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Check } from "./ui/icons";
import { buttonStyles } from "./ui/Button";
import { TurnstileWidget, type TurnstileHandle } from "./TurnstileWidget";
import { FREQUENCY_OPTIONS, TEAM_SIZE_OPTIONS, DISCOVERY_FIELDS } from "@/lib/discovery";
import { INTEREST_OPTIONS } from "@/lib/services";
import { INTEREST_EVENT } from "@/lib/interest";
import { CONTACT_EMAIL } from "@/lib/site";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

const inputClasses =
  "w-full rounded-lg border border-line-strong bg-surface px-3.5 py-2.5 text-[0.9375rem] leading-6 text-ink placeholder:text-ink-4 outline-none transition-colors duration-200 hover:border-edge-strong focus:border-action focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

const TURNSTILE_SITE_KEY =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ??
  process.env.CLOUDFLARE_TURNSTILE_SITE_KEY ??
  "0x4AAAAAAFAyESJf8uKYt5K6";

const MAX_LENGTH = Object.fromEntries(DISCOVERY_FIELDS.map((f) => [f.name, f.maxLength]));

function Field({
  id,
  label,
  hint,
  optional,
  children,
  className,
}: {
  id: string;
  label: string;
  hint?: string;
  optional?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-sm leading-5 font-medium text-ink">
        {label}
        {optional && <span className="font-normal text-ink-3"> (optional)</span>}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="-mt-0.5 text-xs leading-5 text-ink-3">
          {hint}
        </p>
      )}
      {children}
    </div>
  );
}

function Select({ id, options, placeholder, value, onChange, required }: {
  id: string;
  options: string[];
  placeholder: string;
  value?: string;
  onChange?: (v: string) => void;
  required?: boolean;
}) {
  return (
    <select
      id={id}
      name={id}
      required={required}
      {...(value !== undefined
        ? { value, onChange: (e: React.ChangeEvent<HTMLSelectElement>) => onChange?.(e.target.value) }
        : { defaultValue: "" })}
      className={cn(inputClasses, "select-chevron appearance-none pr-10")}
    >
      <option value="" disabled={required}>
        {placeholder}
      </option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}

export function DiscoveryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [interest, setInterest] = useState("");
  const turnstileRef = useRef<TurnstileHandle>(null);

  // "Get Started" buttons elsewhere on the page announce what they were
  // attached to, so the form arrives pre-filled with that context.
  useEffect(() => {
    function onInterest(event: Event) {
      const detail = (event as CustomEvent<string>).detail;
      if (INTEREST_OPTIONS.includes(detail)) setInterest(detail);
    }
    window.addEventListener(INTEREST_EVENT, onInterest);
    return () => window.removeEventListener(INTEREST_EVENT, onInterest);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, interest, turnstileToken }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
      setInterest("");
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
        id="discovery-form"
        role="status"
        className="flex min-h-96 scroll-mt-28 flex-col items-center justify-center rounded-2xl border border-line bg-surface p-10 text-center"
      >
        <span className="flex size-12 items-center justify-center rounded-full bg-green-tint text-green-ink">
          <Check className="size-5" />
        </span>
        <p className="mt-5 text-xl font-semibold text-ink">Thanks. We&rsquo;ve got your workflow.</p>
        <p className="mt-2 max-w-sm text-pretty text-[0.9375rem] leading-relaxed text-ink-2">
          We&rsquo;ll read through how it works today and reply personally with
          where automation could fit, usually within a couple of business days.
        </p>
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <form
      id="discovery-form"
      onSubmit={handleSubmit}
      aria-describedby="discovery-form-note"
      className="scroll-mt-28 rounded-2xl border border-line bg-surface p-5 shadow-[0_24px_48px_-32px_rgba(30,34,53,0.25)] sm:p-8"
    >
      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="eyebrow mb-5 text-ink-3">About you</legend>
        <Field id="name" label="Name">
          <input id="name" name="name" type="text" required autoComplete="name" maxLength={MAX_LENGTH.name} className={inputClasses} />
        </Field>
        <Field id="businessName" label="Business name">
          <input id="businessName" name="businessName" type="text" required autoComplete="organization" maxLength={MAX_LENGTH.businessName} className={inputClasses} />
        </Field>
        <Field id="email" label="Work email" className="sm:col-span-2">
          <input id="email" name="email" type="email" required autoComplete="email" inputMode="email" maxLength={MAX_LENGTH.email} placeholder="you@company.com" className={inputClasses} />
        </Field>
        <Field id="businessDescription" label="What does your business do?" className="sm:col-span-2">
          <input
            id="businessDescription"
            name="businessDescription"
            type="text"
            required
            maxLength={MAX_LENGTH.businessDescription}
            placeholder="e.g. Physiotherapy clinic with three practitioners"
            className={inputClasses}
          />
        </Field>
      </fieldset>

      <div aria-hidden="true" className="my-8 border-t border-line" />
      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="eyebrow mb-5 text-ink-3">About the work</legend>
        <Field id="process" label="What process would you like to automate?" className="sm:col-span-2">
          <textarea
            id="process"
            name="process"
            required
            rows={3}
            maxLength={MAX_LENGTH.process}
            placeholder="e.g. Turning booking emails into calendar entries and confirmations"
            className={cn(inputClasses, "resize-y")}
          />
        </Field>
        <Field
          id="currentProcess"
          label="How is it handled today?"
          hint="Walk us through the steps, and the tools involved."
          className="sm:col-span-2"
        >
          <textarea
            id="currentProcess"
            name="currentProcess"
            required
            rows={4}
            aria-describedby="currentProcess-hint"
            maxLength={MAX_LENGTH.currentProcess}
            placeholder="e.g. Someone reads each email, checks the Google Calendar, copies details into a spreadsheet, then replies…"
            className={cn(inputClasses, "resize-y")}
          />
        </Field>
        <Field id="frequency" label="How often does it happen?">
          <Select id="frequency" options={FREQUENCY_OPTIONS} placeholder="Select frequency" required />
        </Field>
        <Field id="teamSize" label="People involved (approx.)">
          <Select id="teamSize" options={TEAM_SIZE_OPTIONS} placeholder="Select team size" required />
        </Field>
        <Field id="interest" label="Interested in" optional className="sm:col-span-2">
          <Select
            id="interest"
            options={INTEREST_OPTIONS}
            placeholder="Not sure yet. Recommend something."
            value={interest}
            onChange={setInterest}
          />
        </Field>
        <Field id="additional" label="Anything else we should know?" optional className="sm:col-span-2">
          <textarea
            id="additional"
            name="additional"
            rows={3}
            maxLength={MAX_LENGTH.additional}
            className={cn(inputClasses, "resize-y")}
          />
        </Field>
      </fieldset>

      <TurnstileWidget
        ref={turnstileRef}
        siteKey={TURNSTILE_SITE_KEY}
        onToken={setTurnstileToken}
        className="mt-8"
      />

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
            "Show Me What Could Be Automated"
          )}
        </button>
        <p id="discovery-form-note" aria-live="polite" className="text-xs leading-5 text-ink-3 sm:max-w-56">
          {turnstileToken || submitting
            ? "No obligation. We’ll only use your details to reply to this enquiry."
            : "Running a quick security check before you can send…"}
        </p>
      </div>
    </form>
  );
}
