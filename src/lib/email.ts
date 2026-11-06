import { Resend } from "resend";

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
    if (!process.env.RESEND_API_KEY) return null;
    resend = new Resend(process.env.RESEND_API_KEY);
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
export async function sendFormEmail({
  subject,
  replyTo,
  rows,
}: {
  subject: string;
  replyTo: string;
  rows: { label: string; value: string }[];
}): Promise<FormEmailResult> {
  const client = getResendClient();
  const from = process.env.CONTACT_EMAIL_FROM;
  const to = process.env.CONTACT_EMAIL_TO;
  if (!client || !from || !to) {
    console.error("Form email: delivery isn't configured (missing RESEND_API_KEY, CONTACT_EMAIL_FROM, or CONTACT_EMAIL_TO).");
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
      console.error("Resend error:", error);
      return { ok: false, status: 502, error: "Failed to send message." };
    }
  } catch (err) {
    console.error("Form email send failed:", err);
    return { ok: false, status: 502, error: "Failed to send message." };
  }
  return { ok: true };
}
