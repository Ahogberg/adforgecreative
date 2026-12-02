import type { HostedGuide } from './hosted-guides';
import { countEvents, readLeads, type LeadRecord } from './guide-events';
import { emailFrame, escapeHtml } from './guide-mail';
import { brand } from './brand';

const DAY = 24 * 60 * 60 * 1000;

export type GuideReport = {
  since: Date;
  until: Date;
  leads: LeadRecord[];
  downloads: number;
  bookingClicks: number;
  totalLeads: number;
};

export async function buildReport(guide: HostedGuide, until = new Date(), days = 30): Promise<GuideReport> {
  const since = new Date(until.getTime() - days * DAY);
  const [leads, downloads, bookingClicks, totalLeads] = await Promise.all([
    readLeads(guide.slug, since, until),
    countEvents(guide.slug, 'download', since, until),
    countEvents(guide.slug, 'booking', since, until),
    countEvents(guide.slug, 'lead'),
  ]);
  return { since, until, leads, downloads, bookingClicks, totalLeads };
}

/** Day number since the page went live, or null if it has no live date. */
export function daysLive(guide: HostedGuide, now = new Date()): number | null {
  if (!guide.liveSince) return null;
  return Math.floor((now.getTime() - new Date(`${guide.liveSince}T00:00:00Z`).getTime()) / DAY);
}

const fmt = (d: Date) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

function stat(value: number, label: string) {
  return `<td style="padding:14px 18px;border:1px solid #e6e1d8;border-radius:4px;text-align:left;vertical-align:top">
<div style="font-size:30px;font-weight:700;line-height:1">${value}</div>
<div style="font-size:13px;color:#6b665c;margin-top:6px">${label}</div></td>`;
}

export function reportEmail(guide: HostedGuide, report: GuideReport): { subject: string; html: string } {
  const g = guide.guide;
  const firstName = guide.client.name;
  const leadRows = report.leads.length
    ? report.leads
        .map((l) => `<li style="margin:0 0 6px">${escapeHtml(l.name)}${l.company ? `, ${escapeHtml(l.company)}` : ''} <span style="color:#8a847a">· ${escapeHtml(l.email)} · ${fmt(new Date(l.at))}</span></li>`)
        .join('')
    : '<li>No new downloads this period.</li>';
  const next = guide.nextEpisodes
    .slice(0, 3)
    .map((e) => `<li style="margin:0 0 8px"><strong>${escapeHtml(e.title)}</strong><br><span style="color:#4a463f">${escapeHtml(e.why)}</span></li>`)
    .join('');

  const html = emailFrame(`
<p style="font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:#6b665c;margin:0 0 6px">30-day report · ${fmt(report.since)}–${fmt(report.until)}</p>
<h1 style="font-size:24px;line-height:1.2;margin:0 0 18px">${escapeHtml(g.title)}</h1>
<table role="presentation" cellspacing="8" style="border-collapse:separate;margin:0 -8px 18px"><tr>
${stat(report.leads.length, 'new leads')}${stat(report.downloads, 'guide downloads')}${stat(report.bookingClicks, 'clicks to book a call')}
</tr></table>
<p style="margin:0 0 6px"><strong>Who downloaded it</strong></p>
<ul style="padding-left:18px;margin:0 0 20px">${leadRows}</ul>
<p style="margin:0 0 4px">${report.totalLeads === 1 ? '1 person has' : `${report.totalLeads} people have`} downloaded the guide since it went live. Each one has already had the guide by email, and you can reply to any lead notification to reach them directly.</p>
<p style="margin:22px 0 6px"><strong>Next from your archive</strong></p>
<p style="margin:0 0 8px;color:#4a463f">These episodes would each make a strong next guide:</p>
<ol style="padding-left:18px;margin:0 0 20px">${next}</ol>
<p style="margin:0">Reply with the one you'd like next and we'll have it live within 48 hours.</p>
<p style="margin:20px 0 0;color:#8a847a;font-size:13px">${escapeHtml(brand.name)} · prepared for ${escapeHtml(firstName)}</p>`);

  return { subject: `Your 30-day guide report: ${report.leads.length} new leads`, html };
}

export function firstLeadEmail(guide: HostedGuide, lead: { name: string; email: string; company: string }): { subject: string; html: string } {
  const preview = guide.status === 'preview' ? ' (preview page)' : '';
  const who = `${lead.name}${lead.company ? ` at ${lead.company}` : ''}`;
  const html = emailFrame(`
<p style="font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:#6b665c;margin:0 0 6px">Your guide is working${preview}</p>
<h1 style="font-size:24px;line-height:1.2;margin:0 0 16px">Your first download just came in.</h1>
<p style="margin:0 0 14px"><strong>${escapeHtml(who)}</strong> downloaded <em>${escapeHtml(guide.guide.title)}</em>.</p>
<p style="margin:0 0 14px">Email: <a href="mailto:${escapeHtml(lead.email)}">${escapeHtml(lead.email)}</a></p>
<p style="margin:0 0 14px">They have the guide in their inbox now, with a link to ${escapeHtml(guide.client.bookingLabel.toLowerCase())}. A short personal note from you in the next day or two is the best way to turn this into a conversation. Reply to this email and it goes straight to them.</p>
<p style="margin:0;color:#8a847a;font-size:13px">From here, you'll get a short note for every new download and a report every 30 days.</p>`);
  return { subject: `First download: ${who}`, html };
}
