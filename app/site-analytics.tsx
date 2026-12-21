'use client';

import { Analytics, type BeforeSendEvent } from '@vercel/analytics/next';

const PRIVATE_QUERY_KEYS = ['feed', 'episode', 'ref'] as const;

function redactAnalyticsUrl(event: BeforeSendEvent): BeforeSendEvent {
  try {
    const url = new URL(event.url);
    for (const key of PRIVATE_QUERY_KEYS) url.searchParams.delete(key);
    return { ...event, url: url.toString() };
  } catch {
    return event;
  }
}

export function SiteAnalytics() {
  return <Analytics beforeSend={redactAnalyticsUrl} />;
}
