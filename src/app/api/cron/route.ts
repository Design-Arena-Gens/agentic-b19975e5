import { NextRequest, NextResponse } from 'next/server';
import { NextURL } from 'next/dist/server/web/next-url';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  // Trigger scan then upload once per invocation
  const base = new NextURL(req.url).origin;
  const scanRes = await fetch(base + '/api/scan', { method: 'POST' });
  const uploadRes = await fetch(base + '/api/upload', { method: 'POST' });
  const scanJson = await scanRes.json();
  const uploadJson = await uploadRes.json();
  return NextResponse.json({ ok: true, scan: scanJson, upload: uploadJson });
}
