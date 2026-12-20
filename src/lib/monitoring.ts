import "server-only";
import { alertWebhookUrl } from "./env";

// Error reporting for the lead-capture path. Every report is written as one
// structured JSON line tagged "negiflow-alert", so a Vercel log drain or log
// alert can match on it, and is also posted to ALERT_WEBHOOK_URL when set, so
// a broken contact form reaches a person even if email itself is the thing
// that broke. Never include submitted form content: only the event name and
// operational details (status codes, error codes, which setting is missing).

export type AlertEvent =
  | "email-not-configured"
  | "email-send-failed"
  | "turnstile-not-configured"
  | "turnstile-unavailable"
  | "turnstile-mismatch"
  | "turnstile-rejected";

/** Events worth waking someone for. Turnstile rejections are logged but not
 *  posted: bots fail challenges all day. */
const NOTIFY: ReadonlySet<AlertEvent> = new Set([
  "email-not-configured",
  "email-send-failed",
  "turnstile-not-configured",
  "turnstile-unavailable",
  "turnstile-mismatch",
]);

export async function reportError(event: AlertEvent, details: Record<string, unknown> = {}) {
  const entry = { tag: "negiflow-alert", event, ...details, at: new Date().toISOString() };
  console.error(JSON.stringify(entry));

  const webhook = alertWebhookUrl();
  if (!webhook || !NOTIFY.has(event)) return;

  const text = `NegiFlow website: ${event}${details.form ? ` (${String(details.form)} form)` : ""}. Leads may not be arriving; check the Vercel logs.`;
  try {
    await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // `text` is read by Slack, `content` by Discord.
      body: JSON.stringify({ text, content: text }),
      signal: AbortSignal.timeout(3000),
    });
  } catch (err) {
    console.error(JSON.stringify({ tag: "negiflow-alert", event: "alert-webhook-failed", error: String(err) }));
  }
}
