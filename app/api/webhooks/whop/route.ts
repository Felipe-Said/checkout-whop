import { NextRequest, NextResponse } from "next/server";
import { whopClient } from "@/lib/whop";

export async function POST(req: NextRequest) {
  const raw = await req.text();
  const signature = req.headers.get("x-whop-signature");
  const valid = whopClient.verifyWebhook(signature, raw);
  if (!valid && process.env.WHOP_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "invalid signature" }, { status: 401 });
  }

  const payload = JSON.parse(raw);
  const order = await whopClient.handleWebhook({ orderId: payload.orderId, status: payload.status });
  return NextResponse.json({ ok: true, orderId: order.id });
}
