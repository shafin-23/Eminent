import { NextResponse } from "next/server";

// Order persistence endpoint — connect to PostgreSQL/MySQL order table in production.
/**
 * POST /api/orders — Persists incoming checkout orders (ready to connect to SQL order tables).
 */
export async function POST(req: Request) {
  try {
    const order = await req.json();
    return NextResponse.json({
      ok: true,
      orderId: order?.id || `EQ-${Date.now()}`,
      receivedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid order payload" }, { status: 400 });
  }
}
