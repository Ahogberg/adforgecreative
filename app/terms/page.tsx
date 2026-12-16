import type { Metadata } from 'next';
import { SiteFooter, SubpageNav } from '../site-chrome';
import { brand } from '@/lib/brand';

export const metadata: Metadata = {
  title: 'Terms — Afterword',
  description: 'The terms for the Afterword pilot and the membership: scope, delivery, payment, cancellation and ownership.',
};

export default function TermsPage() {
  return <main>
    <SubpageNav />
    <section className="subpage-hero container">
      <div>
        <p className="section-label">Terms</p>
        <h1>One request at a time, as many as you need.</h1>
      </div>
      <p className="hero-side">These terms apply when you start an Afterword Monthly membership. They are written to be read, not to be found later.</p>
    </section>

    <section className="paper-two">
      <div className="container legal-page">
        <p className="legal-updated">Last updated 9 December 2026</p>

        <section>
          <h2>Who you are working with</h2>
          <p>Afterword Monthly is provided by Andreas Högberg, operating under the name Afterword (“we”). You (“the client”) are the business that applies and pays for the membership. Contact <a href={`mailto:${brand.contactEmail}`}>{brand.contactEmail}</a> about anything in these terms.</p>
        </section>

        <section>
          <h2>What the membership includes</h2>
          <p>You send us requests, one at a time. A request is either a new recording you own or have the right to use (a podcast episode, webinar, workshop or talk), or changes to a campaign we have made for you. From each recording we produce one campaign:</p>
          <ul>
            <li>A designed guide (typically 8–16 pages) as a PDF.</li>
            <li>Eight LinkedIn posts, each with a visual, and a LinkedIn carousel.</li>
            <li>Three emails and labelled landing-page copy.</li>
            <li>Short motion clips, and captioned speaker clips when you send the audio or video file.</li>
          </ul>
          <p>There is no monthly cap on requests. We work on one request at a time: when we deliver it, you send the next. You may queue further recordings, and we start each one when the previous request is delivered.</p>
          <p><strong>Fair use.</strong></p>
          <ul>
            <li>A recording may be up to 90 minutes. Longer recordings are split into separate requests or quoted before we start.</li>
            <li>One request is active at a time per membership. Several requests sent together are worked through in order.</li>
            <li>Formats outside the campaign above, such as a produced short film, a website build or paid-ad management, are quoted separately before any work starts.</li>
          </ul>
        </section>

        <section>
          <h2>Delivery and revisions</h2>
          <p>We send a private review link within 72 hours of payment and complete intake: the recording, your website, and answers to the intake questions. We count calendar hours, including weekends. Revisions are unlimited: send your changes together in one note each time, and we apply them and send the campaign back, usually within 72 hours. While a campaign is in revision, it is your active request.</p>
          <p>Every quote and figure is checked against your recording. You remain responsible for approving the content before you publish it, including any claims about your own business, clients or results.</p>
        </section>

        <section>
          <h2>Price and payment</h2>
          <p>You start with a pilot: one campaign built from one recording you already have, for US$500, paid in advance through our payment provider. We start production once the payment and complete intake have been received, and send the review link within 72 hours. If you would not publish the campaign, tell us and we refund the US$500 in full; the campaign then stays ours, so please do not publish or reuse it, and we take down any guide page we host for it. The pilot is offered once per firm, to firms we accept.</p>
          <p>Paying is not a decision to publish. Nothing we host for you, such as the guide page, its PDF and its sign-up form, goes public until you have approved the campaign.</p>
          <p>After the pilot you can continue on the membership described above at US$1,500 per month. If your review offers a pilot credit, open membership checkout within 14 days of the first review link being sent. The $500 credit applies once, bringing the first month to $1,000. Revisions do not restart the window. Subsequent months cost $1,500. The membership is billed in advance each month, and we work on requests while the membership is paid.</p>
          <p>Prices exclude any taxes that apply to you, such as VAT or sales tax, which are added where required.</p>
        </section>

        <section>
          <h2>Cancelling</h2>
          <p>There is no minimum term. You can cancel at any time by email; the cancellation takes effect at the end of the month you have paid for, and you are not charged again. A request in progress when the membership ends is completed. Apart from the pilot guarantee above, paid months are not refunded once we have delivered a request in that month. If we deliver nothing in a month you have paid for because of us, we refund that month in full.</p>
          <p>We may end the membership with 30 days’ notice, or immediately if payment fails and is not resolved within 14 days, or if a recording would require us to publish unlawful or misleading content.</p>
        </section>

        <section>
          <h2>Ownership and use</h2>
          <p>You keep all rights to your recordings and materials. Once the pilot or membership month is paid for, the finished files we deliver in it are yours to use, edit and publish without restriction or attribution.</p>
          <p>We keep the right to our templates, design system, software and methods, which are not transferred. Client campaigns are confidential: we never publish your work or name you as a client without your written permission.</p>
        </section>

        <section>
          <h2>Your materials and confidentiality</h2>
          <p>You confirm that you have the right to give us the recordings, logos and other materials you send. We use them only to deliver your membership, keep them confidential, and process personal information as described in our <a href="/privacy">privacy notice</a>. We use carefully selected software providers, including AI services, to transcribe and draft; they process your material only to provide that service to us.</p>
        </section>

        <section>
          <h2>Liability</h2>
          <p>We deliver the service with reasonable care and skill. To the extent the law allows, our total liability for any claim relating to the membership is limited to the fees you paid in the three months before the claim, and neither party is liable for indirect losses such as lost profit or lost business. Nothing in these terms limits liability that cannot be limited by law.</p>
        </section>

        <section>
          <h2>Changes to these terms</h2>
          <p>If we change these terms, we will email active clients at least 30 days before the change takes effect. You can cancel before then if you do not accept the change.</p>
        </section>
      </div>
    </section>
    <SiteFooter />
  </main>;
}
