# Checkout Whop (Shopify-like)

## Rodar local
1. `npm install`
2. `cp .env.example .env`
3. `npx prisma migrate dev --name init`
4. `npm run dev`

## Variáveis de ambiente
Veja `.env.example`:
- `DATABASE_URL`
- `ADMIN_USER`
- `ADMIN_PASS`
- `ADMIN_SESSION_SECRET`
- `WHOP_API_KEY`
- `WHOP_WEBHOOK_SECRET`
- `ADDRESS_PROVIDER`
- `ADDRESS_API_KEY`
- `NEXT_PUBLIC_CHECKOUT_URL`

## Deploy
Este repositório agora inclui arquivos para deploy em múltiplos provedores:
- `vercel.json` (Vercel)
- `railway.json` (Railway)
- `render.yaml` (Render)
- `Dockerfile` + `.dockerignore` (deploy via container)

### Vercel
1. Conecte o repo na Vercel.
2. Configure as env vars do `.env.example`.
3. Defina `NEXT_PUBLIC_CHECKOUT_URL` com a URL final do deploy.
4. Faça deploy.

### Railway
1. Crie projeto no Railway e conecte o repo.
2. Railway detectará `railway.json`.
3. Configure env vars e banco Postgres.
4. Deploy automático no push.

### Render
1. Crie novo Web Service no Render.
2. Use `render.yaml` (Blueprint) ou configure manualmente build/start.
3. Configure env vars e banco Postgres.
4. Health check: `/api/health`.

### Docker (genérico)
```bash
docker build -t checkout-whop .
docker run -p 3000:3000 --env-file .env checkout-whop
```

## Teste manual de checkout
1. Crie um produto em `/admin`.
2. Abra `/checkout?productId=...`.
3. Para produto físico, preencha endereço (autocomplete + campos editáveis).
4. Envie para criar pedido `PENDING`.
5. Simule webhook em `/api/webhooks/whop` para trocar status.

## Script Shopify (Liquid personalizado)
- No admin, copie o script gerado por produto.
- Cole no bloco "Liquid personalizado" da PDP.
- O script esconde o botão padrão, injeta botão Buy e redireciona para:
  - `https://SEU_DOMINIO/checkout?productId=...&variant=...` quando houver mapeamento.
  - sem `variant` quando não encontrar a seleção.

## Exemplo de payload webhook (mock)
```json
{
  "orderId": "clx123",
  "status": "PAID"
}
```

```json
{
  "orderId": "clx123",
  "status": "DENIED"
}
```
