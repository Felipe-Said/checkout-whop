import crypto from "crypto";
import { OrderStatus, PushcutType } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { notifyPushcut } from "@/lib/pushcut";

type CheckoutInput = {
  orderId: string;
  product: { id: string; name: string; price: number; currency: string };
  variant?: { id: string; name: string } | null;
  buyer: { email: string; fullName: string };
  shipping?: Record<string, unknown>;
};

export const whopClient = {
  async createCheckoutSession(input: CheckoutInput) {
    if (!process.env.WHOP_API_KEY) {
      return { provider: "mock", checkoutUrl: `/checkout/success?orderId=${input.orderId}` };
    }

    return { provider: "whop", checkoutUrl: `/checkout/success?orderId=${input.orderId}` };
  },

  verifyWebhook(signature: string | null, payload: string) {
    const secret = process.env.WHOP_WEBHOOK_SECRET;
    if (!secret || !signature) return false;
    const digest = crypto.createHmac("sha256", secret).update(payload).digest("hex");
    return signature === digest;
  },

  async handleWebhook(payload: { orderId: string; status: OrderStatus }) {
    const order = await prisma.order.update({
      where: { id: payload.orderId },
      data: { status: payload.status }
    });

    if (payload.status === "PAID") {
      await notifyPushcut(PushcutType.SALE_PAID, "Venda paga", `Pedido ${order.id} aprovado`);
    }

    if (payload.status === "DENIED") {
      await notifyPushcut(PushcutType.SALE_DENIED, "Venda negada", `Pedido ${order.id} negado`);
    }

    return order;
  }
};
