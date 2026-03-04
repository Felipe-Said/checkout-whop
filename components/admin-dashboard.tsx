"use client";

import { useEffect, useMemo, useState } from "react";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { buildLiquidScript } from "@/components/liquid-script";

type Product = { id: string; name: string; price: string; currency: string; isPhysical: boolean; variants: any[] };

export function AdminDashboard() {
  const [stats, setStats] = useState<any>({ byDay: [], byHour: [], byCountry: [], totalRevenue: 0, totalSales: 0 });
  const [products, setProducts] = useState<Product[]>([]);
  const [pushcuts, setPushcuts] = useState<any[]>([]);
  const [selected, setSelected] = useState<string[]>([]);

  const salesToday = useMemo(() => stats.byDay.find((d: any) => d.date === new Date().toISOString().slice(0, 10))?.sales || 0, [stats]);
  const sales7d = useMemo(() => stats.byDay.slice(-7).reduce((a: number, b: any) => a + b.sales, 0), [stats]);

  async function load() {
    const [s, p, pc] = await Promise.all([
      fetch("/api/admin/stats").then((r) => r.json()),
      fetch("/api/admin/products").then((r) => r.json()),
      fetch("/api/admin/pushcut").then((r) => r.json())
    ]);
    setStats(s);
    setProducts(p.products || []);
    setPushcuts(pc.endpoints || []);
  }

  useEffect(() => { load(); }, []);

  async function createProduct(formData: FormData) {
    await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formData.get("name"),
        description: formData.get("description"),
        price: Number(formData.get("price")),
        currency: formData.get("currency"),
        isPhysical: formData.get("isPhysical") === "on",
        variants: []
      })
    });
    load();
  }

  return (
    <main className="mx-auto max-w-7xl space-y-6 p-6">
      <h1 className="text-2xl font-semibold">Admin</h1>
      <section className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <div className="rounded border bg-white p-4">Faturamento total: ${stats.totalRevenue?.toFixed?.(2) || 0}</div>
        <div className="rounded border bg-white p-4">Vendas hoje: {salesToday}</div>
        <div className="rounded border bg-white p-4">Vendas 7d: {sales7d}</div>
      </section>

      <section className="rounded border bg-white p-4">
        <h2 className="mb-3 font-medium">Vendas por dia</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={stats.byDay}><XAxis dataKey="date" /><YAxis /><Tooltip /><Line dataKey="sales" stroke="#111" /></LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="rounded border bg-white p-4">
        <h2 className="mb-3 font-medium">Criar produto</h2>
        <form action={async (fd) => createProduct(fd)} className="grid grid-cols-2 gap-2">
          <input className="shopify-input" name="name" placeholder="Nome" required />
          <input className="shopify-input" name="price" placeholder="Preço" type="number" step="0.01" required />
          <input className="shopify-input col-span-2" name="description" placeholder="Descrição" />
          <input className="shopify-input" name="currency" defaultValue="USD" placeholder="Moeda" required />
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="isPhysical" /> Produto físico</label>
          <button className="col-span-2 rounded bg-black py-2 text-white">Criar</button>
        </form>
      </section>

      <section className="rounded border bg-white p-4">
        <h2 className="mb-3 font-medium">Produtos</h2>
        <button className="mb-2 rounded border px-3 py-1" onClick={async () => { await fetch('/api/admin/products/bulk-delete', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ids: selected }) }); setSelected([]); load(); }}>Apagar selecionados</button>
        <div className="space-y-3">
          {products.map((p) => (
            <div key={p.id} className="rounded border p-3">
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2"><input type="checkbox" checked={selected.includes(p.id)} onChange={(e) => setSelected(e.target.checked ? [...selected, p.id] : selected.filter((id) => id !== p.id))} />{p.name} ({p.currency} {p.price})</label>
                <button className="text-red-600" onClick={async () => { await fetch(`/api/admin/products/${p.id}`, { method: 'DELETE' }); load(); }}>Apagar</button>
              </div>
              <textarea readOnly className="mt-2 h-36 w-full rounded border p-2 text-xs" value={buildLiquidScript(p.id, p.variants)} />
            </div>
          ))}
        </div>
      </section>

      <section className="rounded border bg-white p-4">
        <h2 className="mb-3 font-medium">PushCut</h2>
        <form className="mb-3 flex gap-2" action={async (fd) => { await fetch('/api/admin/pushcut', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url: fd.get('url'), type: fd.get('type') }) }); load(); }}>
          <input className="shopify-input" name="url" placeholder="https://api.pushcut.io/..." required />
          <select className="shopify-input" name="type"><option value="SALE_PAID">Venda paga</option><option value="SALE_DENIED">Venda negada</option></select>
          <button className="rounded bg-black px-4 text-white">Salvar</button>
        </form>
        {pushcuts.map((p) => <div key={p.id} className="flex justify-between border-b py-2 text-sm"><span>{p.type} - {p.url}</span><button onClick={async () => { await fetch(`/api/admin/pushcut/${p.id}`, { method: 'DELETE' }); load(); }}>remover</button></div>)}
      </section>
    </main>
  );
}
