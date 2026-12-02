// Transactional email for hosted guides, sent through Resend's HTTP API.
const FROM = process.env.GUIDE_FROM_EMAIL || 'Afterword <guides@afterwordmonthly.com>';

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

export async function sendMail(to: string, subject: string, html: string, replyTo?: string): Promise<boolean> {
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

/** Shared email frame: plain, readable, no tracking pixels. */
export function emailFrame(body: string): string {
  return `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.55;color:#1c1b18;max-width:580px">${body}</div>`;
}
