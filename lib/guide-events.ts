import { randomUUID } from 'node:crypto';
import { get, list, put } from '@vercel/blob';

// Events for hosted guides, stored as small private JSON blobs:
//   guide-events/{slug}/{type}/{ISO time}-{uuid}.json
// Counting only lists pathnames; lead details are read only for reports.

export type GuideEventType = 'lead' | 'download' | 'booking';
export type LeadRecord = { name: string; email: string; company: string; at: string };

const ROOT = 'guide-events';

export function eventsEnabled(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

export async function recordEvent(slug: string, type: GuideEventType, data: Record<string, unknown> = {}): Promise<boolean> {
  if (!eventsEnabled()) {
    console.warn('[hosted-guide] BLOB_READ_WRITE_TOKEN missing; event not stored', { slug, type });
    return false;
  }
  const at = new Date().toISOString();
  try {
    await put(`${ROOT}/${slug}/${type}/${at}-${randomUUID()}.json`, JSON.stringify({ ...data, at }), {
      access: 'private',
      contentType: 'application/json',
      addRandomSuffix: false,
    });
    return true;
  } catch (error) {
    console.error('[hosted-guide] could not store event', { slug, type, error });
    return false;
  }
}

async function listEvents(slug: string, type: GuideEventType) {
  const blobs: { pathname: string; uploadedAt: Date }[] = [];
  let cursor: string | undefined;
  do {
    const page = await list({ prefix: `${ROOT}/${slug}/${type}/`, cursor, limit: 1000 });
    blobs.push(...page.blobs.map((b) => ({ pathname: b.pathname, uploadedAt: new Date(b.uploadedAt) })));
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  return blobs;
}

function inRange(date: Date, since?: Date, until?: Date) {
  return (!since || date >= since) && (!until || date < until);
}

export async function countEvents(slug: string, type: GuideEventType, since?: Date, until?: Date): Promise<number> {
  if (!eventsEnabled()) return 0;
  return (await listEvents(slug, type)).filter((b) => inRange(b.uploadedAt, since, until)).length;
}

export async function readLeads(slug: string, since?: Date, until?: Date): Promise<LeadRecord[]> {
  if (!eventsEnabled()) return [];
  const blobs = (await listEvents(slug, 'lead')).filter((b) => inRange(b.uploadedAt, since, until));
  const leads = await Promise.all(
    blobs.map(async (b) => {
      const result = await get(b.pathname, { access: 'private' });
      if (!result || result.statusCode !== 200) return null;
      return JSON.parse(await new Response(result.stream).text()) as LeadRecord;
    }),
  );
  return leads.filter((l): l is LeadRecord => l !== null).sort((a, b) => a.at.localeCompare(b.at));
}
