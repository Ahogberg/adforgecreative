import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getHostedGuide, hostedGuides } from '@/lib/hosted-guides';
import { brand } from '@/lib/brand';
import { GuideForm } from './guide-form';
import './hosted-guide.css';

export function generateStaticParams() {
  return Object.keys(hostedGuides).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const guide = getHostedGuide((await params).slug);
  if (!guide) return {};
  return {
    title: `${guide.guide.title} | ${guide.client.name}`,
    description: guide.guide.subtitle,
    robots: guide.status === 'preview' ? { index: false, follow: false } : undefined,
    openGraph: { title: guide.guide.title, description: guide.guide.subtitle, images: [{ url: guide.guide.cover }] },
    twitter: { card: 'summary_large_image', title: guide.guide.title, description: guide.guide.subtitle, images: [guide.guide.cover] },
  };
}

export default async function HostedGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const guide = getHostedGuide((await params).slug);
  if (!guide) notFound();
  const { client, theme, guide: g } = guide;
  const preview = guide.status === 'preview';
  const vars = {
    '--hg-accent': theme.accent,
    '--hg-accent-ink': theme.accentInk,
    '--hg-dark': theme.dark,
    '--hg-paper': theme.paper,
  } as CSSProperties;

  return (
    <div className="hg" id="top" style={vars}>
      {preview && (
        <div className="hg-banner">
          Preview prepared by {brand.name} for {client.name}. This page is not public and is not indexed.
        </div>
      )}

      <header className="hg-top hg-wrap">
        <a className="hg-client" href={client.website}>{client.name}</a>
        <a className="hg-toplink" href={client.bookingUrl}>{client.bookingLabel} →</a>
      </header>

      <section className="hg-hero hg-wrap">
        <div className="hg-copy">
          <p className="hg-eyebrow">{g.eyebrow} · {g.pages} pages</p>
          <h1>{g.title}</h1>
          <p className="hg-sub">{g.subtitle}</p>
          <p className="hg-by">
            By <strong>{g.expert}</strong>, {g.expertRole}
            <span>{g.source}</span>
          </p>
          <GuideForm
            slug={guide.slug}
            bookingUrl={client.bookingUrl}
            bookingLabel={client.bookingLabel}
            clientName={client.name}
            preview={preview}
          />
        </div>
        <div className="hg-cover">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={g.cover} alt={`Cover of the guide ${g.title}`} width={911} height={1288} />
        </div>
      </section>

      <section className="hg-learn">
        <div className="hg-wrap hg-learn-grid">
          <div>
            <p className="hg-eyebrow">Inside the guide</p>
            <h2>What you&apos;ll be able to decide</h2>
            <p className="hg-audience">{g.audience}</p>
          </div>
          <ol>
            {g.learn.map((item) => <li key={item}>{item}</li>)}
          </ol>
        </div>
      </section>

      <section className="hg-pages hg-wrap" aria-label="Pages from the guide">
        {g.previews.map((p) => (
          <figure key={p.src}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.src} alt={p.caption} width={580} height={820} loading="lazy" />
            <figcaption>{p.caption}</figcaption>
          </figure>
        ))}
      </section>

      <section className="hg-quote">
        <div className="hg-wrap">
          <blockquote>“{g.quote.text}”</blockquote>
          <p>{g.quote.by}</p>
        </div>
      </section>

      <section className="hg-cta hg-wrap">
        <h2>Get the scorecard before you sign the lease.</h2>
        <a className="hg-button" href="#top">Get the free guide</a>
        <p>Already weighing a second location? <a href={client.bookingUrl}>{client.bookingLabel}</a>.</p>
      </section>

      <footer className="hg-foot hg-wrap">
        <span>© {new Date().getFullYear()} {client.name}</span>
        <span>Guide page by <a href={brand.siteUrl}>{brand.name}</a></span>
      </footer>
    </div>
  );
}
