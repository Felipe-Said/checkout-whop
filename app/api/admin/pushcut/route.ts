import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-guard";

export async function GET() {
  const denied = await requireAdmin(); if (denied) return denied;
  const endpoints = await prisma.pushcutEndpoint.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json({ endpoints });
}

export async function POST(req: NextRequest) {
  const denied = await requireAdmin(); if (denied) return denied;
  const body = await req.json();
  const endpoint = await prisma.pushcutEndpoint.create({ data: { url: body.url, type: body.type } });
  return NextResponse.json({ endpoint });
}
