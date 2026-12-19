import { NextResponse } from "next/server";
import { verifyTurnstileToken } from "./turnstile";
import { sendFormEmail, type FormEmail } from "./email";
import { reportError } from "./monitoring";
import { rateLimit } from "./rate-limit";

/** What a form endpoint answers with. On a 400, `field` names the input to
 *  fix, so the form can point at it. */
export type FormResponseBody = { ok: true } | { ok: false; error: string; field?: string };

type Parsed<T> = { ok: true; data: T } | { ok: false; field: string };

/** Per client IP and form: enough for someone correcting a typo, not for a
 *  script. Turnstile is still the main gate. */
const RATE_LIMIT = { limit: 5, windowMs: 10 * 60 * 1000 };

function json(body: FormResponseBody, status = 200, headers?: HeadersInit) {
  return NextResponse.json(body, { status, headers });
}

function clientIp(request: Request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || null;
}

/**
 * The steps every lead form shares: rate limit, parse and validate the body,
 * verify Turnstile, then email the team. Each route supplies only how to
 * parse its payload and what the email should say.
 */
export async function handleFormPost<T>(
  request: Request,
  {
    form,
    parse,
    email,
  }: {
    /** Short name for logs and alerts, e.g. "discovery". */
    form: string;
    parse: (body: unknown) => Parsed<T>;
    email: (data: T) => FormEmail;
  },
) {
  const ip = clientIp(request);
  const limited = rateLimit(`${form}:${ip ?? "unknown"}`, RATE_LIMIT);
  if (!limited.ok) {
    return json(
      { ok: false, error: "Too many attempts. Please wait a few minutes and try again." },
      429,
      { "Retry-After": String(limited.retryAfterSeconds) },
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = parse(body);
  if (!parsed.ok) {
    return json({ ok: false, error: "Please check this field and try again.", field: parsed.field }, 400);
  }

  const turnstileToken = body && typeof body === "object" ? (body as Record<string, unknown>).turnstileToken : undefined;
  const turnstile = await verifyTurnstileToken(turnstileToken, ip);
  if (!turnstile.ok) {
    switch (turnstile.reason) {
      case "not-configured":
        await reportError("turnstile-not-configured", { form, ...turnstile.detail });
        return json({ ok: false, error: "Verification isn't configured." }, 500);
      case "unavailable":
        await reportError("turnstile-unavailable", { form, ...turnstile.detail });
        return json({ ok: false, error: "We couldn't run the security check just now. Please try again in a minute." }, 503);
      default:
        await reportError("turnstile-rejected", { form, reason: turnstile.reason, ...turnstile.detail });
        return json({ ok: false, error: "Verification failed. Please try again." }, 403);
    }
  }

  const sent = await sendFormEmail(email(parsed.data), { form });
  if (!sent.ok) return json({ ok: false, error: sent.error }, sent.status);

  return json({ ok: true });
}
