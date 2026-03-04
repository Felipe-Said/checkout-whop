import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-guard";

export async function POST(req: NextRequest) {
  const denied = await requireAdmin(); if (denied) return denied;
  const body = await req.json();
  await prisma.product.deleteMany({ where: { id: { in: body.ids || [] } } });
  return NextResponse.json({ ok: true });
}
