import type { Metadata } from 'next';
import Link from 'next/link';
import { brand } from '@/lib/brand';
import { SubpageNav } from '../site-chrome';
import { TrackEvent, TrackedLink } from '../funnel';
import { funnelEvents } from '../funnel-events';

export const metadata: Metadata = { title: 'Application received — Afterword', robots: { index: false, follow: false } };

export default async function ThankYouPage({ searchParams }: { searchParams: Promise<{ ref?: string }> }) {
  const params = await searchParams;
  const reference = params.ref?.trim();

  return <main>
    <TrackEvent name={funnelEvents.thankYou} />
    <SubpageNav apply={false} />
    <section className="container thankyou-layout"><div className="thankyou-copy"><p className="section-label">Application received</p><h1>Thank you. Andreas reads it today.</h1><p>You will hear from us by email within 24 hours with a straight answer on fit. If it is a fit, we send a free preview of the campaign we would build from your recording. A confirmation is on its way to your work email.</p><div className="next-steps"><span>1.</span><p><strong>Today.</strong> Your recording and website are read by one person.</p><span>2.</span><p><strong>Within 24 hours.</strong> An email with the angle and a fit decision.</p><span>3.</span><p><strong>If you like the preview.</strong> The full first campaign is $499. Your private review link arrives within 72 hours (business days) of payment and complete intake.</p><span>4.</span><p><strong>After that.</strong> Membership is $1,500 a month for two recordings.</p></div><div className="button-row" style={{marginTop: 36}}><TrackedLink className="button button-primary" href="/sample" event={funnelEvents.sampleClick} eventData={{ location: 'thank_you', target: 'page' }}>Read a sample month</TrackedLink><Link className="button button-secondary" href="/review">See how review works</Link></div><p className="fineprint">{reference ? <>Reference {reference}. </> : null}Reply to the confirmation email to add anything.</p></div>
      <aside className="confirmation-card"><small>What lands in your inbox</small><h2>We have your application.</h2><p>Thanks for trusting us with your source material. Andreas will review the recording, your website, and the commercial context you shared.</p><p>The next email will contain a proposed guide angle, and a clear fit decision. If it fits, we send a free preview of the first campaign. No calendar link.</p><div className="confirmation-meta"><span><strong>From:</strong> Andreas at Afterword</span><span><strong>Reply to:</strong> <a className="text-link" href={`mailto:${brand.contactEmail}`}>{brand.contactEmail}</a></span></div></aside>
    </section>
  </main>;
}
