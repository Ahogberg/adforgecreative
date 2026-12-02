import { timingSafeEqual } from 'node:crypto';
import { hostedGuides, getHostedGuide } from '@/lib/hosted-guides';
import { buildReport, daysLive, reportEmail } from '@/lib/guide-report';
import { sendMail } from '@/lib/guide-mail';

export const runtime = 'nodejs';

// Daily job (vercel.json cron). Sends each live guide's report on day 30, 60, 90 ...
// Manual use with the same secret:
//   ?slug=willow&view=1  returns the report as HTML without sending it
//   ?slug=willow&send=1  sends it now
function authorized(request: Request): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const given = Buffer.from(request.headers.get('authorization') ?? '');
  const expected = Buffer.from(`Bearer ${secret}`);
  return given.length === expected.length && timingSafeEqual(given, expected);
}

export async function GET(request: Request) {
  if (!authorized(request)) return new Response('Unauthorized', { status: 401 });
  const url = new URL(request.url);
  const slug = url.searchParams.get('slug');

  if (slug) {
    const guide = getHostedGuide(slug);
    if (!guide) return new Response('Not found', { status: 404 });
    const { subject, html } = reportEmail(guide, await buildReport(guide));
    if (url.searchParams.get('view')) return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
    if (url.searchParams.get('send')) return Response.json({ slug, sent: await sendMail(guide.client.leadRecipient, subject, html) });
    return Response.json({ slug, subject });
  }

  const sent: string[] = [];
  for (const guide of Object.values(hostedGuides)) {
    const days = daysLive(guide);
    if (guide.status !== 'live' || days === null || days < 30 || days % 30 !== 0) continue;
    const { subject, html } = reportEmail(guide, await buildReport(guide));
    if (await sendMail(guide.client.leadRecipient, subject, html)) sent.push(guide.slug);
  }
  return Response.json({ sent });
}
