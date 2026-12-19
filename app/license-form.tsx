'use client';
import { useState } from 'react';

export function LicenseForm() {
  const [result, setResult] = useState<string>('');
  async function run(action: 'activate' | 'validate' | 'deactivate', form: HTMLFormElement) {
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const res = await fetch('/api/license', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action, ...data }) });
    setResult(JSON.stringify(await res.json(), null, 2));
  }
  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <p><input name="license_key" placeholder="XXXX-XXXX-XXXX-XXXX" required style={{ width: '100%' }} /></p>
      <p><input name="domain" placeholder="Domain or device id (leave empty for a SaaS check)" style={{ width: '100%' }} /></p>
      <p>
        {(['activate', 'validate', 'deactivate'] as const).map((a) => (
          <button key={a} type="button" onClick={(e) => run(a, e.currentTarget.form!)} style={{ marginRight: 8 }}>{a}</button>
        ))}
      </p>
      {result && <pre id="result" style={{ background: '#f1f5f9', padding: 12, overflowX: 'auto' }}>{result}</pre>}
    </form>
  );
}
