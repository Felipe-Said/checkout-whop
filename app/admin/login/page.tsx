"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const [error, setError] = useState("");
  const router = useRouter();

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user: form.get("user"), pass: form.get("pass") })
    });
    if (!res.ok) return setError("Credenciais inválidas");
    router.push("/admin");
  }

  return (
    <main className="mx-auto mt-20 max-w-md rounded bg-white p-6 shadow">
      <h1 className="mb-4 text-xl font-semibold">Admin login</h1>
      <form className="space-y-3" onSubmit={onSubmit}>
        <input className="shopify-input" name="user" placeholder="User" />
        <input className="shopify-input" name="pass" type="password" placeholder="Password" />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button className="w-full rounded bg-black py-2 text-white">Entrar</button>
      </form>
    </main>
  );
}
