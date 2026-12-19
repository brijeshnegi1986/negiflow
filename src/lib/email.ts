import { Resend } from "resend";
import { emailEnv } from "./env";
import { reportError } from "./monitoring";

// Constructed lazily, inside the handler — not at module scope. Next
// evaluates route modules during `next build`'s page-data-collection step
// for every route regardless of whether that environment has secrets
// configured yet (e.g. a fresh deploy target before env vars are set), and
// the Resend SDK throws in its constructor if the key is missing. A
// module-scope `new Resend(...)` therefore failed the *entire build*, not
// just one route, the moment the key wasn't present somewhere upstream.
let resend: Resend | null = null;
function getResendClient() {
  if (!resend) {
    const { apiKey } = emailEnv();
    if (!apiKey) return null;
    resend = new Resend(apiKey);
  }
  return resend;
}

// Minimal escaping — this text is interpolated into an HTML email body.
function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export type FormEmailResult =
  | { ok: true }
  | { ok: false; status: 500 | 502; error: string };

/** Sends a form submission to the team inbox, one labelled block per answer. */
export type FormEmail = {
  subject: string;
  replyTo: string;
  rows: { label: string; value: string }[];
};

export async function sendFormEmail(
  { subject, replyTo, rows }: FormEmail,
  { form }: { form?: string } = {},
): Promise<FormEmailResult> {
  const client = getResendClient();
  const { apiKey, from, to } = emailEnv();
  if (!client || !from || !to) {
    await reportError("email-not-configured", {
      form,
      missing: [!apiKey && "RESEND_API_KEY", !from && "CONTACT_EMAIL_FROM", !to && "CONTACT_EMAIL_TO"].filter(Boolean),
    });
    return { ok: false, status: 500, error: "Email delivery isn't configured." };
  }

  try {
    const { error } = await client.emails.send({
      from,
      to,
      replyTo,
      subject,
      html: rows
        .map((r) => `<p><strong>${escapeHtml(r.label)}</strong><br />${escapeHtml(r.value).replace(/\n/g, "<br />")}</p>`)
        .join("\n"),
      text: rows.map((r) => `${r.label}:\n${r.value}`).join("\n\n"),
    });
    if (error) {
      await reportError("email-send-failed", { form, provider: "resend", name: error.name, message: error.message });
      return { ok: false, status: 502, error: "Failed to send message." };
    }
  } catch (err) {
    await reportError("email-send-failed", { form, provider: "resend", error: String(err) });
    return { ok: false, status: 502, error: "Failed to send message." };
  }
  return { ok: true };
}
