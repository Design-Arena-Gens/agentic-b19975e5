import { NextRequest, NextResponse } from 'next/server';
import { config } from '@/lib/config';
import { addToQueue } from '@/lib/state';
import { listNewVideos } from '@/lib/video';

export async function POST(req: NextRequest) {
  const files = await listNewVideos(config.CONTENT_DIR);
  const results = [] as any[];
  for (const f of files) {
    const r = await addToQueue(f);
    results.push({ file: f, ...r });
  }
  return NextResponse.json({ ok: true, scanned: files.length, results });
}
