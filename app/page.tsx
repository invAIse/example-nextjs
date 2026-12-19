import { LicenseForm } from './license-form';

export default async function Home({ searchParams }: { searchParams: Promise<{ checkout?: string }> }) {
  const { checkout } = await searchParams;
  return (
    <main>
      <h1>invAIse SDK example</h1>
      {checkout === 'success' && <p role="status">Thank you! Your payment is being processed; a webhook tells this app when it is done.</p>}
      {checkout === 'cancelled' && <p role="status">Checkout cancelled.</p>}

      <h2>1. Buy</h2>
      <form action="/api/checkout" method="post">
        <label>
          Users <input name="quantity" type="number" min={1} defaultValue={1} style={{ width: 60 }} />
        </label>{' '}
        <button type="submit">Buy now</button>
      </form>

      <h2>2. Licence key</h2>
      <LicenseForm />

      <h2>3. Webhooks</h2>
      <p>
        Point your product line&apos;s webhook at <code>/api/webhooks/invaise</code> and use <b>Send test event</b>; this app
        verifies the signature and logs the event.
      </p>
    </main>
  );
}
