"use client";

import { AddressForm } from "@/components/address-form";

export function CheckoutPage({ locale, messages, product }: { locale: string; messages: any; product: any }) {
  const isPhysical = product?.isPhysical ?? true;

  return (
    <div className="mx-auto grid min-h-screen max-w-6xl grid-cols-1 bg-white md:grid-cols-[1fr_420px]">
      <form action="/api/checkout/init" method="POST" className="space-y-6 p-8">
        <h1 className="text-2xl font-semibold">{messages.checkout.title}</h1>
        <input type="hidden" name="productId" value={product?.id || ""} />
        <div className="space-y-2">
          <h2 className="font-medium">{messages.checkout.contact}</h2>
          <input name="email" className="shopify-input" placeholder="Email" required />
          <input name="fullName" className="shopify-input" placeholder="Nome completo" required />
        </div>
        {isPhysical && (
          <div>
            <h2 className="mb-2 font-medium">{messages.checkout.shipping}</h2>
            <AddressForm locale={locale} required={isPhysical} />
          </div>
        )}
        <button className="w-full rounded-md bg-black py-3 font-medium text-white">{messages.checkout.pay}</button>
      </form>
      <aside className="border-l bg-[#fafafa] p-8">
        <h3 className="mb-4 text-lg font-medium">{messages.checkout.summary}</h3>
        <div className="rounded-md border bg-white p-4">
          <p className="font-medium">{product?.name || "Produto"}</p>
          <p className="text-sm text-gray-600">{product?.description || "Descrição"}</p>
          <p className="mt-3 text-lg font-semibold">{product?.currency || "USD"} {product?.price || "0.00"}</p>
        </div>
      </aside>
    </div>
  );
}
