// POST /api/checkout: starts a hosted invAIse checkout and redirects the buyer to it.
import { NextResponse } from 'next/server';
import { InvaiseApiError } from '@invaise/sdk';
import { invaise } from '@/lib/invaise';

export async function POST(request: Request) {
  const form = await request.formData();
  const appUrl = process.env.APP_URL ?? new URL(request.url).origin;
  try {
    const session = await invaise.checkout.start({
      activity_id: Number(process.env.INVAISE_PRODUCT_ID),
      quantity: Number(form.get('quantity') ?? 1),
      success_url: `${appUrl}/?checkout=success`,
      cancel_url: `${appUrl}/?checkout=cancelled`,
    });
    return NextResponse.redirect(session.checkout_url, 303);
  } catch (err) {
    if (err instanceof InvaiseApiError) {
      // e.g. 410 not_on_sale, 409 checkout_paused (the body has a message for the buyer)
      return NextResponse.json({ error: err.code, message: err.message }, { status: err.status });
    }
    throw err;
  }
}
