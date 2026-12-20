"use client";

import { useRef, useState } from "react";
import type { TurnstileHandle } from "../TurnstileWidget";

export type FormStatus = "idle" | "submitting" | "success" | "error";

export type FormError = {
  message: string;
  /** The input the server rejected, when there is one to point at. */
  field?: string;
};

/** Field-level messages for what the server can reject. */
const FIELD_MESSAGES: Record<string, string> = {
  email: "Enter a valid email address, like you@company.com.",
  website: "Enter a web address, like yourbusiness.com.",
  automation: "Pick an automation from the list.",
  interest: "Pick an option from the list, or leave it on \u201cNot sure yet\u201d.",
};
const DEFAULT_FIELD_MESSAGE = "Please check this answer. It may be missing or too long.";

const MESSAGES = {
  network: "We couldn\u2019t reach our server. Check your connection and try again.",
  verification: "The security check didn\u2019t go through. Please try again.",
  server: "Our form isn\u2019t working right now. Please try again shortly.",
  generic: "Something went wrong sending that. Please try again.",
} as const;

type ServerBody = { ok?: boolean; error?: string; field?: string };

/**
 * Submission state shared by the lead forms: posts JSON to `endpoint` with
 * the Turnstile token, maps the server's answer to a message, and on a field
 * error shows it beside that field and moves focus there. `fieldId` maps a
 * payload field name to the id of its control.
 */
export function useFormSubmit(endpoint: string, fieldId: (name: string) => string = (name) => name) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [error, setError] = useState<FormError | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const turnstileRef = useRef<TurnstileHandle>(null);

  function fail(next: FormError) {
    setError(next);
    setStatus("error");
    // Tokens are single-use, so a failed attempt needs a fresh challenge.
    turnstileRef.current?.reset();
    setTurnstileToken(null);
    if (next.field) {
      // Wait for the message to render before moving focus to the field.
      requestAnimationFrame(() => document.getElementById(fieldId(next.field!))?.focus());
    }
  }

  async function submit(payload: Record<string, unknown>): Promise<boolean> {
    setStatus("submitting");
    setError(null);

    let res: Response;
    try {
      res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, turnstileToken }),
      });
    } catch {
      fail({ message: MESSAGES.network });
      return false;
    }

    if (res.ok) {
      setStatus("success");
      return true;
    }

    const body = (await res.json().catch(() => ({}))) as ServerBody;
    const field =
      typeof body.field === "string" && document.getElementById(fieldId(body.field)) ? body.field : undefined;
    if (res.status === 400 && field) {
      fail({ message: FIELD_MESSAGES[field] ?? DEFAULT_FIELD_MESSAGE, field });
    } else if ((res.status === 429 || res.status === 413) && body.error) {
      fail({ message: body.error });
    } else if (res.status === 403) {
      fail({ message: MESSAGES.verification });
    } else if (res.status >= 500) {
      fail({ message: res.status === 503 && body.error ? body.error : MESSAGES.server });
    } else {
      fail({ message: MESSAGES.generic });
    }
    return false;
  }

  /** aria attributes for a control, marking it invalid when it's the one the
   *  server rejected. Spread onto the input, select or textarea. */
  function fieldProps(name: string, describedBy?: string) {
    const invalid = error?.field === name;
    const ids = [describedBy, invalid ? `${fieldId(name)}-error` : undefined].filter(Boolean).join(" ");
    return {
      "aria-invalid": invalid || undefined,
      "aria-describedby": ids || undefined,
    } as const;
  }

  function fieldError(name: string) {
    return error?.field === name ? error.message : undefined;
  }

  return {
    status,
    submitting: status === "submitting",
    error,
    submit,
    turnstileToken,
    setTurnstileToken,
    turnstileRef,
    fieldProps,
    fieldError,
  };
}
