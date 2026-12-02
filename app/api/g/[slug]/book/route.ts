import { getHostedGuide } from '@/lib/hosted-guides';
import { recordEvent } from '@/lib/guide-events';

export const runtime = 'nodejs';

// Counts clicks on the client's booking link, then sends the visitor on to it.
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getHostedGuide(slug);
  if (!guide) return new Response('Not found', { status: 404 });
  await recordEvent(slug, 'booking');
  return new Response(null, { status: 302, headers: { Location: guide.client.bookingUrl, 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });
}
