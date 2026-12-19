# invAIse SDK example: Next.js

A minimal Next.js (App Router) app that uses [`@invaise/sdk`](../../js) to

1. start a hosted checkout (`app/api/checkout/route.ts`),
2. activate, validate and deactivate a licence key (`app/api/license/route.ts`),
3. receive and verify webhooks (`app/api/webhooks/invaise/route.ts`).

All invAIse calls run on the server; the secrets are never sent to the browser.

## Run it

```bash
npm install
cp .env.example .env.local   # fill in the values (see below)
npm run dev                  # http://localhost:3000
```

| Variable | Where in invAIse |
|---|---|
| `INVAISE_BASE_URL` | `https://app.invaise.com` (or a test server you were given) |
| `INVAISE_CHECKOUT_KEY`, `INVAISE_CHECKOUT_SECRET` | Brands → (brand) → Checkout API |
| `INVAISE_PRODUCT_ID` | the product's id (on the product, and in its shortcode) |
| `INVAISE_LICENSE_KEY`, `INVAISE_LICENSE_SECRET` | Organisation → Products & licences → License API |
| `INVAISE_WEBHOOK_SECRET` | Organisation → Products & licences → Product lines → Webhook |
| `APP_URL` | this app's address (success and cancel URLs) |

For webhooks invAIse needs a public https URL: deploy the app (or use a tunnel), enter `https://<your app>/api/webhooks/invaise` under **Product lines → Webhook**, and click **Send test event**; the app logs `[invaise] webhook.test evt_…`.
