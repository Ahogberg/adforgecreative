import { getHostedGuide, type HostedGuide } from '@/lib/hosted-guides';
import { createDownloadToken } from '@/lib/guide-token';
import { countEvents, recordEvent } from '@/lib/guide-events';
import { emailFrame, escapeHtml, sendMail } from '@/lib/guide-mail';
import { firstLeadEmail } from '@/lib/guide-report';
import { brand } from '@/lib/brand';

export const runtime = 'nodejs';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Lead = { name: string; email: string; company: string };

function clean(value: FormDataEntryValue | null, max = 120): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function guideEmail(guide: HostedGuide, lead: Lead, link: string) {
  const g = guide.guide;
  const c = guide.client;
  const book = `${brand.siteUrl}/api/g/${guide.slug}/book`;
  return emailFrame(`
<p>Hi ${escapeHtml(lead.name.split(' ')[0] || 'there')},</p>
<p>Here is your copy of <strong>${escapeHtml(g.title)}</strong> from ${escapeHtml(c.name)}.</p>
<p><a href="${link}" style="display:inline-block;background:${guide.theme.dark};color:#fff;padding:12px 20px;border-radius:3px;text-decoration:none;font-weight:600">Download the guide (PDF)</a></p>
<p>The link works for 30 days.</p>
<p>If you'd like to talk it through for your own business: <a href="${book}">${escapeHtml(c.bookingLabel)}</a>.</p>`);
}

function leadEmail(guide: HostedGuide, lead: Lead, total: number) {
  return emailFrame(`
<p><strong>New download: ${escapeHtml(guide.guide.title)}</strong>${guide.status === 'preview' ? ' (preview page, not live)' : ''}</p>
<p>Name: ${escapeHtml(lead.name)}<br>Email: ${escapeHtml(lead.email)}<br>Company: ${escapeHtml(lead.company || '—')}</p>
<p>They have received the guide by email. Reply to this message to write to them directly.</p>
${total > 0 ? `<p style="color:#8a847a;font-size:13px">${total} downloads so far.</p>` : ''}`);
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

  const stored = await recordEvent(slug, 'lead', lead);
  const total = stored ? await countEvents(slug, 'lead') : 0;

  const token = createDownloadToken(slug);
  const link = `${brand.siteUrl}/api/g/${slug}/download?t=${encodeURIComponent(token)}`;
  const notice =
    total === 1
      ? firstLeadEmail(guide, lead)
      : { subject: `New guide download: ${lead.name}${lead.company ? `, ${lead.company}` : ''}`, html: leadEmail(guide, lead, total) };

  const [sentGuide] = await Promise.all([
    sendMail(lead.email, `Your guide: ${guide.guide.title}`, guideEmail(guide, lead, link), guide.status === 'live' ? guide.client.leadRecipient : undefined),
    sendMail(guide.client.leadRecipient, notice.subject, notice.html, lead.email),
  ]);

  // The visitor always gets the guide: by email when possible, otherwise directly.
  return Response.json({ ok: true, emailed: sentGuide, downloadUrl: sentGuide ? undefined : `/api/g/${slug}/download?t=${encodeURIComponent(token)}` });
}
