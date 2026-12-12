import type { Metadata } from 'next';
import Link from 'next/link';
import { brand } from '@/lib/brand';
import { SubpageNav } from '../site-chrome';

export const metadata: Metadata = { title: 'Application received — Afterword', robots: { index: false, follow: false } };

export default async function ThankYouPage({ searchParams }: { searchParams: Promise<{ ref?: string }> }) {
  const params = await searchParams;
  const reference = params.ref?.trim();

  return <main>
    <SubpageNav apply={false} />
    <section className="container thankyou-layout"><div className="thankyou-copy"><p className="section-label">Application received</p><h1>Thank you. Andreas reads it today.</h1><p>You will hear from us by email within 24 hours with the guide we would build from your recording and a straight answer on fit. A confirmation is on its way to your work email.</p><div className="next-steps"><span>1.</span><p><strong>Today.</strong> Your recording and website are read by one person.</p><span>2.</span><p><strong>Within 24 hours.</strong> An email with the angle and a fit decision.</p><span>3.</span><p><strong>If it fits.</strong> Send us the recording and pay $500 for the pilot. Your private review link arrives within 72 hours (business days) of payment and complete intake.</p><span>4.</span><p><strong>After review.</strong> If you wouldn&apos;t publish it, you get your money back.</p></div><div className="button-row" style={{marginTop: 36}}><Link className="button button-primary" href="/sample">Read a sample month</Link><Link className="button button-secondary" href="/review">See how review works</Link></div><p className="fineprint">{reference ? <>Reference {reference}. </> : null}Reply to the confirmation email to add anything.</p></div>
      <aside className="confirmation-card"><small>What lands in your inbox</small><h2>We have your application.</h2><p>Thanks for trusting us with your source material. Andreas will review the recording, your website, and the commercial context you shared.</p><p>The next email will contain a proposed guide angle, and a clear fit decision. If it fits, you pay $500 for the pilot and we build your first campaign, with your money back if you wouldn&apos;t publish it. No calendar link.</p><div className="confirmation-meta"><span><strong>From:</strong> Andreas at Afterword</span><span><strong>Reply to:</strong> <a className="text-link" href={`mailto:${brand.contactEmail}`}>{brand.contactEmail}</a></span></div></aside>
    </section>
  </main>;
}
