// POST /api/webhooks/invaise: receives invAIse webhooks (Product line -> Webhook URL).
// The SDK verifies signatures with Web Crypto, so this also works with `export const runtime = 'edge'`.
import { InvaiseSignatureError } from '@invaise/sdk';
import { invaise } from '@/lib/invaise';

export async function POST(request: Request) {
  const raw = await request.text(); // the raw body: verify before parsing
  let event;
  try {
    event = await invaise.webhooks.constructEvent(raw, request.headers.get('invaise-signature'));
  } catch (err) {
    if (err instanceof InvaiseSignatureError) return new Response('bad signature', { status: 400 });
    throw err;
  }
  // Answer within 10 seconds. Store event.id and skip ids you already handled (retries keep the id).
  switch (event.type) {
    case 'subscription.created':
    case 'subscription.activated':
    case 'subscription.reactivated':
      console.log(`[invaise] give access: ${event.customer?.email} (${event.product.product_code ?? event.product.name})`);
      break;
    case 'subscription.suspended':
    case 'subscription.ended':
      console.log(`[invaise] remove access: ${event.customer?.email}`);
      break;
    case 'license.activated':
    case 'license.deactivated':
      console.log(`[invaise] ${event.type} ${event.license?.key} on ${event.data.domain}`);
      break;
    default:
      console.log(`[invaise] ${event.type} ${event.id}`);
  }
  return new Response(null, { status: 204 });
}
