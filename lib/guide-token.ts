import { createHmac, timingSafeEqual } from 'node:crypto';

// Signed, expiring download links so the PDF is only reachable after the form.
const DAY = 24 * 60 * 60 * 1000;

function secret(): string {
  const value = process.env.GUIDE_TOKEN_SECRET;
  if (value) return value;
  if (process.env.NODE_ENV === 'production') throw new Error('GUIDE_TOKEN_SECRET is not set');
  return 'dev-only-guide-secret';
}

function sign(payload: string): string {
  return createHmac('sha256', secret()).update(payload).digest('base64url');
}

export function createDownloadToken(slug: string, days = 30): string {
  const payload = `${slug}.${Date.now() + days * DAY}`;
  return `${payload}.${sign(payload)}`;
}

export function verifyDownloadToken(slug: string, token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 3) return false;
  const [tokenSlug, expires, signature] = parts;
  if (tokenSlug !== slug || !/^\d+$/.test(expires) || Number(expires) < Date.now()) return false;
  const expected = Buffer.from(sign(`${tokenSlug}.${expires}`));
  const given = Buffer.from(signature);
  return expected.length === given.length && timingSafeEqual(expected, given);
}
