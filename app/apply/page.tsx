import type { Metadata } from 'next';
import { brand } from '@/lib/brand';
import { SubpageNav } from '../site-chrome';
import { ApplicationForm } from './application-form';

export const metadata: Metadata = {
  title: 'Start an Afterword pilot',
  description: 'Share one podcast episode or recording and start a $500 Afterword pilot, with your money back if you would not publish it.',
};

export default async function ApplyPage({ searchParams }: {
  searchParams: Promise<{ ref?: string; episode?: string }>;
}) {
  const { ref, episode } = await searchParams;
  const fromPreview = Boolean(ref && episode);
  return (
    <main>
      <SubpageNav />
      <section className="apply-layout container">
        <div className="apply-copy">
          {fromPreview ? (
            <>
              <p className="section-label">Your campaign preview · Next step</p>
              <h1>Apply for your $500 pilot</h1>
              <p>
                Your episode is already selected. Tell us who you want to reach and what they should
                do next. We’ll confirm the fit by email within 24 hours and ask for the recording
                or transcript before payment. You won’t be charged when you submit this form.
              </p>
            </>
          ) : (
            <>
              <p className="section-label">Async application · no calendar link</p>
              <h1>Start without a sales call. We&apos;ll find the campaign.</h1>
              <p>
                Give us the commercial context and one podcast episode or other recording. Within 24 hours,
                we reply by email with the angle we would develop and a clear fit decision. If it
                fits, you pay $500 for the pilot and we build your first campaign. Money back if you
                wouldn&apos;t publish it.
              </p>
            </>
          )}
          <div className="apply-summary">
            <span>Afterword pilot</span>
            <strong>$500, once</strong>
            <ul>
              <li>One podcast episode or other recording, up to 90 minutes</li>
              <li>Designed guide, 8 posts with visuals, a carousel and motion clips</li>
              <li>3 emails and landing-page copy</li>
              <li>Delivered within 72 hours of payment and complete intake</li>
              <li>Revisions until you would publish it</li>
              <li>Money back if you wouldn&apos;t publish it</li>
              <li>No discovery or sales meeting required</li>
            </ul>
          </div>
        </div>
        <ApplicationForm apiUrl={brand.apiUrl} contactEmail={brand.contactEmail} />
      </section>
    </main>
  );
}
