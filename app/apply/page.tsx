import type { Metadata } from 'next';
import { brand } from '@/lib/brand';
import { SubpageNav } from '../site-chrome';
import { ApplicationForm } from './application-form';

export const metadata: Metadata = {
  title: 'Apply for Afterword',
  description: 'Share one podcast episode or recording. A free preview comes first. The full first campaign is $499, and membership is $1,500 a month for two recordings.',
};

export default async function ApplyPage({ searchParams }: {
  searchParams: Promise<{ ref?: string; episode?: string }>;
}) {
  const { ref, episode } = await searchParams;
  return (
    <main>
      <SubpageNav />
      <section className="apply-layout container">
        <div className="apply-copy">
          <p className="section-label">Async application · no calendar link</p>
          <h1>{ref && episode ? 'Get a free preview from your selected episode' : 'Start without a sales call. We’ll find the campaign.'}</h1>
          <p>
            Give us the commercial context and one podcast episode or other recording. Within 24 hours,
            we reply by email with the angle we would develop and a clear fit decision. If it
            fits, we send a free preview of the first campaign. The full campaign is $499;
            membership is $1,500 a month for two recordings after that.
          </p>
          <div className="apply-summary">
            <span>Full first campaign</span>
            <strong>$499, once</strong>
            <ul>
              <li>Free preview from your recording</li>
              <li>Membership, two recordings a month, $1,500</li>
              <li>One podcast episode or other recording, up to 90 minutes</li>
              <li>Designed guide, 8 posts with visuals, a carousel and motion clips</li>
              <li>3 emails and landing-page copy</li>
              <li>Delivered within 72 hours of payment and complete intake</li>
              <li>Revisions until you would publish it</li>
              <li>No discovery or sales meeting required</li>
            </ul>
          </div>
        </div>
        <ApplicationForm apiUrl={brand.apiUrl} contactEmail={brand.contactEmail} />
      </section>
    </main>
  );
}
