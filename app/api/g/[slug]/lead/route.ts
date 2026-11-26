import { getHostedGuide, type HostedGuide } from '@/lib/hosted-guides';
import { createDownloadToken } from '@/lib/guide-token';
import { brand } from '@/lib/brand';

export const runtime = 'nodejs';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FROM = process.env.GUIDE_FROM_EMAIL || `Afterword <guides@afterwordmonthly.com>`;

type Lead = { name: string; email: string; company: string };

function clean(value: FormDataEntryValue | null, max = 120): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function escape(value: string): string {
  return value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

async function send(to: string, subject: string, html: string, replyTo?: string) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.warn('[hosted-guide] RESEND_API_KEY missing; email not sent', { to, subject });
    return false;
  }
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: FROM, to: [to], subject, html, ...(replyTo ? { reply_to: replyTo } : {}) }),
  });
  if (!response.ok) console.error('[hosted-guide] Resend error', response.status, await response.text());
  return response.ok;
}

function guideEmail(guide: HostedGuide, lead: Lead, link: string) {
  const g = guide.guide;
  const c = guide.client;
  return `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.55;color:#1c1b18;max-width:560px">
<p>Hi ${escape(lead.name.split(' ')[0] || 'there')},</p>
<p>Here is your copy of <strong>${escape(g.title)}</strong> from ${escape(c.name)}.</p>
<p><a href="${link}" style="display:inline-block;background:${guide.theme.dark};color:#fff;padding:12px 20px;border-radius:3px;text-decoration:none;font-weight:600">Download the guide (PDF)</a></p>
<p>The link works for 30 days.</p>
<p>If you'd like to talk it through for your own business, ${escape(c.name)} is one reply away: <a href="${c.bookingUrl}">${escape(c.bookingLabel)}</a>.</p>
</div>`;
}

function leadEmail(guide: HostedGuide, lead: Lead) {
  return `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.55;color:#1c1b18">
<p><strong>New download: ${escape(guide.guide.title)}</strong>${guide.status === 'preview' ? ' (preview page, not live)' : ''}</p>
<p>Name: ${escape(lead.name)}<br>Email: ${escape(lead.email)}<br>Company: ${escape(lead.company || '—')}</p>
<p>They have received the guide by email. Reply to this message to write to them directly.</p>
</div>`;
}

export async function POST(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getHostedGuide(slug);
  if (!guide) return Response.json({ error: 'Not found' }, { status: 404 });

  const data = await request.formData();
  if (clean(data.get('website'))) return Response.json({ ok: true }); // honeypot
  const lead: Lead = { name: clean(data.get('name')), email: clean(data.get('email'), 200).toLowerCase(), company: clean(data.get('company')) };
  if (!lead.name || !EMAIL.test(lead.email)) {
    return Response.json({ error: 'Please add your name and a valid email address.' }, { status: 400 });
  }

  const token = createDownloadToken(slug);
  const link = `${brand.siteUrl}/api/g/${slug}/download?t=${encodeURIComponent(token)}`;
  const [sentGuide] = await Promise.all([
    send(lead.email, `Your guide: ${guide.guide.title}`, guideEmail(guide, lead, link), guide.status === 'live' ? guide.client.leadRecipient : undefined),
    send(guide.client.leadRecipient, `New guide download: ${lead.name}${lead.company ? `, ${lead.company}` : ''}`, leadEmail(guide, lead), lead.email),
  ]);

  // The visitor always gets the guide: by email when possible, otherwise directly.
  return Response.json({ ok: true, emailed: sentGuide, downloadUrl: sentGuide ? undefined : `/api/g/${slug}/download?t=${encodeURIComponent(token)}` });
}
