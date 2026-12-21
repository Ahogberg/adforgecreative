'use client';

import Link from 'next/link';
import { track } from '@vercel/analytics';
import {
  useEffect,
  type AnchorHTMLAttributes,
  type ComponentProps,
} from 'react';

type EventData = Record<string, string | number | boolean | null>;

export function trackFunnel(name: string, data?: EventData) {
  track(name, data);
}

export function TrackEvent({
  name,
  location,
}: {
  name: string;
  location?: string;
}) {
  useEffect(() => {
    track(name, location ? { location } : undefined);
  }, [name, location]);
  return null;
}

export function TrackedLink({
  event,
  eventData,
  onClick,
  ...props
}: ComponentProps<typeof Link> & { event: string; eventData?: EventData }) {
  return (
    <Link
      {...props}
      onClick={(click) => {
        track(event, eventData);
        onClick?.(click);
      }}
    />
  );
}

export function TrackedAnchor({
  event,
  eventData,
  onClick,
  children,
  href,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & {
  event: string;
  eventData?: EventData;
  href: string;
}) {
  return (
    <a
      {...props}
      href={href}
      onClick={(click) => {
        track(event, eventData);
        onClick?.(click);
      }}
    >
      {children}
    </a>
  );
}
