// One SDK client for the whole app, built from server-side environment variables.
// Import this only in server code (route handlers, server components, server actions).
import 'server-only';
import Invaise from '@invaise/sdk';

export const invaise = new Invaise({
  baseUrl: process.env.INVAISE_BASE_URL,
  checkout: { key: process.env.INVAISE_CHECKOUT_KEY ?? '', secret: process.env.INVAISE_CHECKOUT_SECRET ?? '' },
  license: { key: process.env.INVAISE_LICENSE_KEY ?? '', secret: process.env.INVAISE_LICENSE_SECRET ?? '' },
  webhookSecret: process.env.INVAISE_WEBHOOK_SECRET,
});
