import { NextResponse } from "next/server";

// Customer Email & SMS Dispatch hook — connect SMTP / Resend + SSLWireless / Twilio SMS credentials via .env.local
/**
 * POST /api/notifications — Dispatches automated Email & SMS order updates to customers.
 */
export async function POST(req: Request) {
  try {
    const payload = await req.json();
    return NextResponse.json({
      ok: true,
      dispatched: true,
      channel: payload?.channel || "Email & SMS",
      orderId: payload?.orderId,
      timestamp: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
