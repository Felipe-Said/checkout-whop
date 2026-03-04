import { NextRequest, NextResponse } from "next/server";
import { createAdminSession, validateAdminCredentials } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const valid = validateAdminCredentials(body.user, body.pass);
  if (!valid) return NextResponse.json({ error: "invalid credentials" }, { status: 401 });
  await createAdminSession();
  return NextResponse.json({ ok: true });
}
