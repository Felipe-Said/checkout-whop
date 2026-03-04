import { cookies } from "next/headers";
import { CheckoutPage } from "@/components/checkout-page";
import { normalizeLocale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { prisma } from "@/lib/prisma";

export default async function Checkout({ searchParams }: { searchParams: { productId?: string; variant?: string } }) {
  const locale = normalizeLocale(cookies().get("locale")?.value);
  const messages = getMessages(locale);
  const product = searchParams.productId
    ? await prisma.product.findUnique({ where: { id: searchParams.productId } })
    : null;

  return <CheckoutPage locale={locale} messages={messages} product={product} />;
}
