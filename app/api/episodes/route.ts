import { NextResponse } from 'next/server';
import { FeedError, heuristicPicks, modelPicks, readFeed } from '@/lib/podcast-feed';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 30;

// POST { url } -> { show, total, picks[], method }. The URL is used for this request only.
export async function POST(request: Request) {
  let url = '';
  try {
    const body = (await request.json()) as { url?: unknown };
    url = typeof body.url === 'string' ? body.url.slice(0, 2048) : '';
  } catch {
    return NextResponse.json({ error: 'Send a podcast link.' }, { status: 400 });
  }
  if (!url.trim()) return NextResponse.json({ error: 'Paste a podcast link first.' }, { status: 400 });

  try {
    const { show, episodes } = await readFeed(url);
    const fromModel = await modelPicks(show, episodes);
    const picks = fromModel ?? heuristicPicks(episodes);
    return NextResponse.json(
      { show, total: episodes.length, picks, method: fromModel ? 'editor-model' : 'heuristic' },
      { headers: { 'cache-control': 'no-store' } },
    );
  } catch (err) {
    if (err instanceof FeedError) return NextResponse.json({ error: err.message }, { status: err.status });
    return NextResponse.json({ error: 'Something went wrong reading that feed. Try the RSS link instead.' }, { status: 500 });
  }
}
