"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check } from "./ui/icons";
import { TurnstileWidget, type TurnstileHandle } from "./TurnstileWidget";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

const inputClasses =
  "w-full rounded-xl border border-line-strong bg-paper px-4 py-3 text-[0.9375rem] text-ink placeholder:text-ink-4 outline-none transition-colors duration-200 focus:border-blue focus:ring-2 focus:ring-blue/15";

const TURNSTILE_SITE_KEY =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ??
  process.env.CLOUDFLARE_TURNSTILE_SITE_KEY ??
  "0x4AAAAAAFAyESJf8uKYt5K6";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const turnstileRef = useRef<TurnstileHandle>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: data.get("name"),
      email: data.get("email"),
      company: data.get("company"),
      message: data.get("message"),
      turnstileToken,
    };

      console.info("NegiFlow Turnstile token:", {
        tokenPresent: typeof turnstileToken === "string" && turnstileToken.length > 0,
        tokenLength: turnstileToken?.length ?? 0,
      });

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      // Tokens are single-use, so a failed attempt needs a fresh challenge.
      turnstileRef.current?.reset();
    }
  }

  if (status === "success") {
    return (
      <div
        id="contact-form"
        className="flex h-full min-h-72 scroll-mt-24 flex-col items-center justify-center rounded-2xl border border-line bg-surface p-10 text-center"
      >
        <span className="flex size-11 items-center justify-center rounded-full bg-blue-tint text-blue">
          <Check className="size-5" />
        </span>
        <p className="mt-5 font-display text-xl font-semibold text-ink">
          Message sent.
        </p>
        <p className="mt-2 max-w-xs text-pretty text-[0.9375rem] leading-relaxed text-ink-2">
          Thanks for reaching out — I&rsquo;ll get back to you personally,
          usually within a couple of days.
        </p>
      </div>
    );
  }

  return (
    <form
      id="contact-form"
      onSubmit={handleSubmit}
      className="scroll-mt-24 rounded-2xl border border-line bg-surface p-7 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-sm font-medium text-ink-2">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Jordan Lee"
            className={inputClasses}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-sm font-medium text-ink-2">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="jordan@company.com"
            className={inputClasses}
          />
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-2">
        <label htmlFor="company" className="text-sm font-medium text-ink-2">
          Company{" "}
          <span className="font-normal text-ink-3">(optional)</span>
        </label>
        <input
          id="company"
          name="company"
          type="text"
          autoComplete="organization"
          placeholder="Company or team name"
          className={inputClasses}
        />
      </div>

      <div className="mt-5 flex flex-col gap-2">
        <label htmlFor="message" className="text-sm font-medium text-ink-2">
          What are you trying to solve?
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="A report that eats up hours every week, an idea for an agent, a process that's still done by hand..."
          className={cn(inputClasses, "resize-none")}
        />
      </div>

      <TurnstileWidget
        ref={turnstileRef}
        siteKey={TURNSTILE_SITE_KEY}
        onToken={setTurnstileToken}
        className="mt-5"
      />

      {status === "error" && (
        <p className="mt-4 text-sm text-red-600">
          Something went wrong sending that — try again, or email directly
          below.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting" || !turnstileToken}
        className="group relative mt-7 inline-flex items-center gap-2.5 rounded-lg bg-linear-to-r from-blue to-blue-ink py-2.5 pl-6 pr-1.5 text-[0.9375rem] font-semibold text-on-brand transition-[filter] duration-300 hover:brightness-90 disabled:opacity-60"
      >
        <span>{status === "submitting" ? "Sending…" : "Send message"}</span>
        <span className="flex size-6 items-center justify-center rounded-md bg-on-brand/15 transition-all duration-300 ease-out group-hover:bg-on-brand/25">
          <ArrowUpRight className="size-3.5 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </button>
    </form>
  );
}
