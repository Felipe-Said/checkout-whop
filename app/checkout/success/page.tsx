export default function SuccessPage({ searchParams }: { searchParams: { orderId?: string } }) {
  return (
    <main className="mx-auto mt-20 max-w-lg rounded bg-white p-8 text-center shadow">
      <h1 className="text-2xl font-semibold">Pagamento iniciado</h1>
      <p className="mt-2 text-gray-600">Pedido: {searchParams.orderId}</p>
      <p className="mt-2 text-sm">Aguarde confirmação do webhook da Whop.</p>
    </main>
  );
}
