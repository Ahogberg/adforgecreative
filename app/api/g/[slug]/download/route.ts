import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { getHostedGuide } from '@/lib/hosted-guides';
import { verifyDownloadToken } from '@/lib/guide-token';
import { recordEvent } from '@/lib/guide-events';

export const runtime = 'nodejs';

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getHostedGuide(slug);
  const token = new URL(request.url).searchParams.get('t') ?? '';
  if (!guide || !verifyDownloadToken(slug, token)) {
    return new Response('This download link is invalid or has expired.', { status: 404 });
  }
  await recordEvent(slug, 'download');
  const file = await readFile(path.join(process.cwd(), 'content', 'guides', guide.guide.pdfFile));
  return new Response(new Uint8Array(file), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${guide.guide.downloadName}"`,
      'Cache-Control': 'private, no-store',
      'X-Robots-Tag': 'noindex',
    },
  });
}
