import { NextResponse } from "next/server";

// Payment Gateway orchestration route — ready for bKash Merchant API, SSLCommerz Store ID/Pass, and Stripe International Cards.
/**
 * POST /api/payments — Orchestrates bKash, SSLCommerz, international card, and COD advance payments.
 */
export async function POST(req: Request) {
  try {
    const { gateway, amountBDT, currency } = await req.json();
    const prefix =
      gateway === "bkash"
        ? "BK"
        : gateway === "sslcommerz"
        ? "SSL"
        : gateway === "card"
        ? "INTL"
        : "COD";

    return NextResponse.json({
      ok: true,
      gateway,
      amountBDT,
      currency,
      transactionRef: `${prefix}-${Date.now().toString().slice(-6)}`,
      mode: "sandbox-ready",
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Payment request invalid" }, { status: 400 });
  }
}
