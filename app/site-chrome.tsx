import Link from 'next/link';
import { brand } from '@/lib/brand';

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
          <Link href="/sample">Sample campaign</Link>
          <a href="#pricing">Pricing</a>
        </div>
        <Link className="button button-small button-primary nav-cta" href="/apply">Start with a free preview</Link>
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
        {apply && <Link className="button button-small button-primary" href="/apply">Apply</Link>}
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
            <Link href="/sample">Sample campaign</Link>
            <Link href="/review">How review works</Link>
            <Link href="/apply">Apply</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/privacy">Privacy</Link>
          </div>
        </div>
        <a className="contact-link" href={`mailto:${brand.contactEmail}`}>{brand.contactEmail}</a>
      </div>
    </footer>
  );
}
