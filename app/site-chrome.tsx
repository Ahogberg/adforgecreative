import Link from 'next/link';
import { brand } from '@/lib/brand';
import { TrackedLink } from './funnel';
import { funnelEvents } from './funnel-events';

export function Wordmark() {
  return (
    <Link className="wordmark" href="/" aria-label={`${brand.name} home`}>
      {brand.name}<span>.</span>
    </Link>
  );
}

export function MainNav() {
  return (
    <header className="site-header">
      <nav className="site-nav container wide" aria-label="Primary navigation">
        <Wordmark />
        <div className="nav-links">
          <a href="#how">How it works</a>
          <TrackedLink href="/sample" event={funnelEvents.sampleClick} eventData={{ location: 'nav', target: 'page' }}>Sample campaign</TrackedLink>
          <a href="#pricing">Pricing</a>
        </div>
        <TrackedLink className="button button-small button-primary nav-cta" href="/apply" event={funnelEvents.ctaClick} eventData={{ location: 'nav' }}>Start with a free preview</TrackedLink>
      </nav>
    </header>
  );
}

export function SubpageNav({ apply = true }: { apply?: boolean }) {
  return (
    <nav className="site-nav container">
      <Wordmark />
      <div className="subnav-links">
        <Link className="back-link" href="/">← Back to the service</Link>
        {apply && <TrackedLink className="button button-small button-primary" href="/apply" event={funnelEvents.ctaClick} eventData={{ location: 'subnav' }}>Apply</TrackedLink>}
      </div>
    </nav>
  );
}

export function SiteFooter({ note }: { note?: string }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Wordmark />
        <div className="footer-center">
          {note && <p>{note}</p>}
          <div className="footer-links">
            <TrackedLink href="/sample" event={funnelEvents.sampleClick} eventData={{ location: 'footer', target: 'page' }}>Sample campaign</TrackedLink>
            <Link href="/review">How review works</Link>
            <TrackedLink href="/apply" event={funnelEvents.ctaClick} eventData={{ location: 'footer' }}>Apply</TrackedLink>
            <Link href="/terms">Terms</Link>
            <Link href="/privacy">Privacy</Link>
          </div>
        </div>
        <a className="contact-link" href={`mailto:${brand.contactEmail}`}>{brand.contactEmail}</a>
      </div>
    </footer>
  );
}
