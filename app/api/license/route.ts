// POST /api/license { action: "activate" | "validate" | "deactivate", license_key, domain? }
// Your app would call this from its own settings screen; the Licence API secret stays on the server.
import { NextResponse } from 'next/server';
import { InvaiseConnectionError } from '@invaise/sdk';
import { invaise } from '@/lib/invaise';

export async function POST(request: Request) {
  const { action, license_key, domain } = await request.json();
  if (typeof license_key !== 'string' || !license_key) return NextResponse.json({ error: 'license_key is required' }, { status: 400 });
  try {
    if (action === 'activate') return NextResponse.json(await invaise.licenses.activate({ license_key, domain }));
    if (action === 'deactivate') return NextResponse.json(await invaise.licenses.deactivate({ license_key, domain }));
    // validate: leave domain out for a SaaS product ("licence check without domain activation")
    return NextResponse.json(await invaise.licenses.validate({ license_key, domain: domain || undefined }));
  } catch (err) {
    if (err instanceof InvaiseConnectionError) {
      // invAIse not reachable: let a paying customer in and log it (good practice from the Licence API docs).
      console.error('invAIse unreachable, licence check skipped:', err.message);
      return NextResponse.json({ valid: true, status: 'unchecked' });
    }
    throw err;
  }
}
