import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { whopClient } from "@/lib/whop";

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const productId = String(form.get("productId") || "");
  const variantId = String(form.get("variantId") || "") || null;
  const email = String(form.get("email") || "");
  const fullName = String(form.get("fullName") || "");

  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product) return NextResponse.json({ error: "Produto inválido" }, { status: 400 });

  const shippingAddress = product.isPhysical
    ? {
        street: form.get("shippingStreet"),
        number: form.get("shippingNumber"),
        district: form.get("shippingDistrict"),
        city: form.get("shippingCity"),
        state: form.get("shippingState"),
        zip: form.get("shippingZip"),
        country: form.get("shippingCountry"),
        phone: form.get("shippingPhone")
      }
    : null;

  const order = await prisma.order.create({
    data: {
      productId,
      variantId,
      amount: product.price,
      currency: product.currency,
      status: "PENDING",
      country: String(form.get("shippingCountry") || ""),
      email,
      fullName,
      shippingAddress
    }
  });

  const session = await whopClient.createCheckoutSession({
    orderId: order.id,
    product: { id: product.id, name: product.name, price: Number(product.price), currency: product.currency },
    buyer: { email, fullName },
    shipping: shippingAddress || undefined
  });

  return NextResponse.redirect(new URL(session.checkoutUrl, req.url));
}
