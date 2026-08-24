import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (
    !body ||
    typeof body.name !== "string" ||
    !body.name.trim() ||
    typeof body.email !== "string" ||
    !body.email.trim() ||
    typeof body.message !== "string" ||
    !body.message.trim()
  ) {
    return NextResponse.json(
      { ok: false, error: "Missing required fields." },
      { status: 400 },
    );
  }

  // Delivery isn't wired up to a real email service yet.
  // Plug in a provider (e.g. Resend) here before relying on this in production.
  console.log("New NegiFlow contact submission:", {
    name: body.name,
    email: body.email,
    company: body.company ?? "",
    message: body.message,
  });

  return NextResponse.json({ ok: true });
}
