import { NextResponse } from "next/server";
import { Resend } from "resend";
import { verifyTurnstileToken } from "@/lib/turnstile";
import { DISCOVERY_FIELDS, parseDiscoveryPayload } from "@/lib/discovery";

// Constructed lazily, inside the handler — not at module scope. Next
// evaluates this module during `next build`'s page-data-collection step
// for every route regardless of whether that environment has secrets
// configured yet (e.g. a fresh deploy target before env vars are set), and
// the Resend SDK throws in its constructor if the key is missing. A
// module-scope `new Resend(...)` therefore failed the *entire build*, not
// just this route, the moment the key wasn't present somewhere upstream.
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

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  const parsed = parseDiscoveryPayload(body);
  if (!parsed.ok) {
    return NextResponse.json(
      { ok: false, error: "Missing or invalid fields.", field: parsed.field },
      { status: 400 },
    );
  }

  const remoteIp = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const turnstile = await verifyTurnstileToken(body?.turnstileToken, remoteIp);
  if (!turnstile.ok) {
    if (turnstile.reason === "not-configured") {
      return NextResponse.json(
        { ok: false, error: "Verification isn't configured." },
        { status: 500 },
      );
    }
    return NextResponse.json(
      { ok: false, error: "Verification failed. Please try again." },
      { status: 403 },
    );
  }

  const client = getResendClient();
  const from = process.env.CONTACT_EMAIL_FROM;
  const to = process.env.CONTACT_EMAIL_TO;
  if (!client || !from || !to) {
    console.error("Contact form: email delivery isn't configured (missing RESEND_API_KEY, CONTACT_EMAIL_FROM, or CONTACT_EMAIL_TO).");
    return NextResponse.json(
      { ok: false, error: "Email delivery isn't configured." },
      { status: 500 },
    );
  }

  const data = parsed.data;
  const answered = DISCOVERY_FIELDS.filter((f) => data[f.name]);

  try {
    const { error } = await client.emails.send({
      from,
      to,
      replyTo: data.email,
      subject: `Workflow discovery: ${data.businessName} (${data.name})`,
      html: answered
        .map(
          (f) =>
            `<p><strong>${escapeHtml(f.label)}</strong><br />${escapeHtml(data[f.name]).replace(/\n/g, "<br />")}</p>`,
        )
        .join("\n"),
      text: answered.map((f) => `${f.label}:\n${data[f.name]}`).join("\n\n"),
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { ok: false, error: "Failed to send message." },
        { status: 502 },
      );
    }
  } catch (err) {
    console.error("Contact form send failed:", err);
    return NextResponse.json(
      { ok: false, error: "Failed to send message." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
