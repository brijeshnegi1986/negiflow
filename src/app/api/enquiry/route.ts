import { NextResponse } from "next/server";
import { verifyTurnstileToken } from "@/lib/turnstile";
import { ENQUIRY_FIELDS, parseEnquiryPayload } from "@/lib/enquiry";
import { sendFormEmail } from "@/lib/email";
import { productByName } from "@/lib/catalogue";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  const parsed = parseEnquiryPayload(body, (name) => productByName(name) !== undefined);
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
      return NextResponse.json({ ok: false, error: "Verification isn't configured." }, { status: 500 });
    }
    return NextResponse.json({ ok: false, error: "Verification failed. Please try again." }, { status: 403 });
  }

  const data = parsed.data;
  const kind = data.intent === "interest" ? "Registered interest" : "Automation enquiry";
  const sent = await sendFormEmail({
    subject: `${kind}: ${data.automation}, ${data.businessName} (${data.name})`,
    replyTo: data.email,
    rows: ENQUIRY_FIELDS.filter((f) => data[f.name]).map((f) => ({ label: f.label, value: data[f.name] })),
  });
  if (!sent.ok) {
    return NextResponse.json({ ok: false, error: sent.error }, { status: sent.status });
  }

  return NextResponse.json({ ok: true });
}
