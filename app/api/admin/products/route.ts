import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-guard";

export async function GET() {
  const denied = await requireAdmin(); if (denied) return denied;
  const products = await prisma.product.findMany({ include: { variants: true }, orderBy: { createdAt: "desc" } });
  return NextResponse.json({ products });
}

export async function POST(req: NextRequest) {
  const denied = await requireAdmin(); if (denied) return denied;
  const body = await req.json();
  const product = await prisma.product.create({
    data: {
      name: body.name,
      description: body.description,
      price: body.price,
      currency: body.currency,
      isPhysical: body.isPhysical,
      variants: body.variants?.length
        ? { create: body.variants.map((v: any) => ({ name: v.name, priceOverride: v.priceOverride || null, sku: v.sku || null, shopifyVariantId: v.shopifyVariantId || null })) }
        : undefined
    },
    include: { variants: true }
  });
  return NextResponse.json({ product });
}
