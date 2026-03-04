import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-3xl p-10">
      <h1 className="mb-4 text-3xl font-semibold">Checkout Whop</h1>
      <div className="flex gap-3">
        <Link className="rounded bg-black px-4 py-2 text-white" href="/checkout">Ir para checkout</Link>
        <Link className="rounded border px-4 py-2" href="/admin/login">Admin</Link>
      </div>
    </main>
  );
}
