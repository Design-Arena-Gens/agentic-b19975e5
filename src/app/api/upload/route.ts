import { NextRequest, NextResponse } from 'next/server';
import { dequeueEligible, markFailed, markPublished, markUploading } from '@/lib/state';
import { extractFrameThumbnail, ensureWatermark } from '@/lib/video';
import { generateAIHints, loadSidecarMetadata, mergeMetadata } from '@/lib/metadata';
import { notifySummary } from '@/lib/notify';
import { uploadShort } from '@/lib/youtube';
import path from 'path';

export async function POST(req: NextRequest) {
  const now = Date.now();
  const item = await dequeueEligible(now);
  if (!item) {
    return NextResponse.json({ ok: true, message: 'No eligible items' });
  }
  await markUploading(item.id);

  try {
    const sidecar = await loadSidecarMetadata(item.path);
    const ai = await generateAIHints(item.path);
    const meta = mergeMetadata(sidecar, ai);

    const thumbTmp = path.join('/tmp', path.basename(item.path) + '.jpg');
    const thumbPath = await extractFrameThumbnail(item.path, thumbTmp, 0.6);

    const wmPath = await ensureWatermark(item.path, undefined);

    const videoId = await uploadShort({
      filePath: wmPath,
      title: meta.title,
      description: meta.description,
      tags: meta.tags,
      thumbnailPath: thumbPath,
    });

    await markPublished(item.id, videoId, meta.title);
    await notifySummary(`✅ Uploaded: ${meta.title} (https://youtube.com/shorts/${videoId})`);
    return NextResponse.json({ ok: true, uploaded: item.filename, videoId });
  } catch (err: any) {
    await markFailed(item.id, String(err?.message || err));
    await notifySummary(`❌ Failed upload for ${item.filename}: ${String(err?.message || err)}`);
    return NextResponse.json({ ok: false, error: String(err?.message || err) }, { status: 500 });
  }
}
