"use client";

import { useState } from "react";

type Props = {
  locale: string;
  required: boolean;
};

export function AddressForm({ locale, required }: Props) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<{ placeId: string; label: string }[]>([]);

  async function handleSearch(value: string) {
    setQuery(value);
    if (!value) return setSuggestions([]);
    const res = await fetch(`/api/address/autocomplete?q=${encodeURIComponent(value)}&locale=${locale}`);
    const data = await res.json();
    setSuggestions(data.suggestions || []);
  }

  async function useSuggestion(placeId: string) {
    const res = await fetch(`/api/address/details?placeId=${encodeURIComponent(placeId)}`);
    const data = await res.json();
    const map: Record<string, string> = {
      street: "shippingStreet",
      number: "shippingNumber",
      district: "shippingDistrict",
      city: "shippingCity",
      state: "shippingState",
      zip: "shippingZip",
      country: "shippingCountry"
    };
    Object.entries(map).forEach(([k, id]) => {
      const input = document.getElementById(id) as HTMLInputElement | null;
      if (input && data[k]) input.value = data[k];
    });
    setSuggestions([]);
  }

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium">Endereço (autocomplete)</label>
      <input value={query} onChange={(e) => handleSearch(e.target.value)} className="shopify-input" placeholder="Digite seu endereço" />
      {!!suggestions.length && (
        <div className="rounded-md border bg-white">
          {suggestions.map((s) => (
            <button className="block w-full border-b px-3 py-2 text-left text-sm" type="button" key={s.placeId} onClick={() => useSuggestion(s.placeId)}>
              {s.label}
            </button>
          ))}
        </div>
      )}
      <div className="grid grid-cols-2 gap-2">
        <input id="shippingStreet" name="shippingStreet" className="shopify-input" placeholder="Rua" required={required} />
        <input id="shippingNumber" name="shippingNumber" className="shopify-input" placeholder="Número" required={required} />
        <input id="shippingDistrict" name="shippingDistrict" className="shopify-input" placeholder="Bairro" />
        <input id="shippingCity" name="shippingCity" className="shopify-input" placeholder="Cidade" required={required} />
        <input id="shippingState" name="shippingState" className="shopify-input" placeholder="Estado" required={required} />
        <input id="shippingZip" name="shippingZip" className="shopify-input" placeholder="CEP/ZIP" required={required} />
      </div>
      <input id="shippingCountry" name="shippingCountry" className="shopify-input" placeholder="País" required={required} />
      <input name="shippingPhone" className="shopify-input" placeholder="Telefone" required={required} />
    </div>
  );
}
