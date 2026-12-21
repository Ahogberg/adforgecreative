'use client';

import { useEffect, useState, type SyntheticEvent } from 'react';
import { useRouter } from 'next/navigation';
import { trackFunnel } from '../funnel';
import { funnelEvents } from '../funnel-events';

export function ApplicationForm({ apiUrl, contactEmail }: { apiUrl: string; contactEmail: string }) {
  const router = useRouter();
  const [state, setState] = useState<'idle' | 'sending' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [fallback, setFallback] = useState('');
  // An episode chosen in the podcast finder arrives as ?feed=…&episode=… and is carried into the application.
  const [chosen, setChosen] = useState<{ feed: string; episode: string }>({ feed: '', episode: '' });
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    // oxlint-disable-next-line react/react-compiler -- the query string is only available after mount
    setChosen({ feed: (params.get('feed') ?? '').slice(0, 1000), episode: (params.get('episode') ?? '').slice(0, 300) });
  }, []);

  async function submit(event: SyntheticEvent<HTMLFormElement, SubmitEvent>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const referral = new URLSearchParams(window.location.search).get('ref') ?? '';
    if (referral) data.set('referral', referral);

    const mailto = mailtoLink(contactEmail, data, referral);
    const sourceType = field(data, 'sourceType') || 'unknown';
    const startTiming = field(data, 'startTiming') || 'unknown';
    trackFunnel(funnelEvents.applySubmit, {
      source: sourceType,
      timing: startTiming,
      episode: chosen.episode ? 'selected' : 'none',
      referral: referral ? 'preview' : 'none',
    });
    if (!apiUrl) {
      trackFunnel(funnelEvents.applyError, { reason: 'email' });
      window.location.href = mailto;
      return;
    }

    setState('sending');
    setMessage('');
    setFallback('');
    try {
      const response = await fetch(`${apiUrl.replace(/\/$/, '')}/api/intake`, { method: 'POST', body: data });
      if (response.status === 429) throw new Error('Too many applications from this network right now.');
      if (!response.ok) throw new Error('We could not submit the application.');
      const result = await response.json() as { projectId: string };
      trackFunnel(funnelEvents.applySuccess, { source: sourceType });
      // Only a short reference goes in the address bar; the email address stays out of browser history.
      router.push(`/thank-you?ref=${encodeURIComponent(result.projectId.slice(0, 8))}`);
    } catch (error) {
      // Never lose an application: offer the same answers as a prefilled email.
      trackFunnel(funnelEvents.applyError, { reason: error instanceof TypeError ? 'network' : responseReason(error) });
      setState('error');
      const reason = error instanceof TypeError ? 'We could not reach our server.' : error instanceof Error ? error.message : 'Something went wrong.';
      setMessage(`${reason} Your answers are still here.`);
      setFallback(mailto);
    }
  }

  return (
    <form className="application-form" onSubmit={submit}>
      <div className="form-heading">
        <span>Your application</span>
        <h2>Tell us what you know.</h2>
        <p>No polished brief required. A useful source and a real offer are enough.</p>
      </div>
      <div className="field-grid two">
        <label>Company<input name="companyName" required minLength={2} placeholder="Northstar Advisory" /></label>
        <label>Your name<input name="contactName" required minLength={2} placeholder="Maya Chen" /></label>
      </div>
      <div className="field-grid two">
        <label>Work email<input name="contactEmail" type="email" required placeholder="maya@company.com" /></label>
        <label>Company website<input name="website" type="url" required placeholder="https://company.com" /></label>
      </div>
      <div className="field-grid two">
        <label>Source type<select name="sourceType" defaultValue="podcast"><option value="podcast">Podcast episode</option><option value="webinar">Webinar</option><option value="workshop">Workshop</option><option value="keynote">Keynote</option><option value="interview">Interview</option><option value="presentation">Presentation</option></select></label>
        <label>Link to the episode<input key={chosen.feed} name="sourceUrl" type="url" defaultValue={chosen.feed} placeholder="https://..." /></label>
      </div>
      {chosen.episode && <p className="form-fineprint">Chosen episode: <strong>{chosen.episode}</strong><input type="hidden" name="episodeTitle" value={chosen.episode} /></p>}
      <p className="form-fineprint">Before you pay anything, we ask you for the audio file or a transcript of the episode, so the campaign is built from the recording itself.</p>
      <label>Who should this campaign help?<textarea name="audience" required minLength={3} placeholder="Operations leaders at 50–500 person professional-services firms" /></label>
      <label>What do you sell?<textarea name="offer" required minLength={3} placeholder="The offer and the business problem it solves" /></label>
      <label>What should the reader do next?<input name="callToAction" required minLength={3} placeholder="Book a 30-minute assessment" /></label>
      <label>Preferred start<select name="startTiming" defaultValue="this-month"><option value="this-month">This month</option><option value="next-month">Next month</option><option value="exploring">Just exploring</option></select></label>
      <label>Who is the expert in the recording? <small>Optional</small><input name="expertName" placeholder="Maya Chen, Managing Partner" /></label>
      <label>Three of their own LinkedIn posts <small>Optional, but the best way to get their voice right</small><textarea name="voiceExamples" rows={6} placeholder={'Paste posts they wrote themselves.\n---\nSeparate posts with a line of three dashes.'} /></label>
      <label>Voice notes <small>Optional</small><textarea name="toneNotes" placeholder="Direct, evidence-led, warm; avoid hype" /></label>
      <label className="form-confirm"><input name="priceConfirmed" type="checkbox" required /><span>I understand the first campaign is $499 and the membership is $1,500/month for two recordings. This application does not take payment. <a href="/terms" target="_blank" rel="noreferrer">Read the terms</a>.</span></label>
      <input type="hidden" name="primaryColor" value="#1F4D3A" />
      <button className="button button-primary form-submit" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : apiUrl ? 'Send application' : 'Open email application'}
      </button>
      {message && <output className={`form-message ${state}`}>{message}{fallback && <> <a href={fallback}>Send it by email instead</a>.</>}</output>}
      <p className="form-fineprint">We reply within 24 hours. No sales call required. Prefer a blank email? Write to <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p>
    </form>
  );
}

function mailtoLink(contactEmail: string, data: FormData, referral: string): string {
  const body = [
    `Company: ${field(data, 'companyName')}`,
    `Name: ${field(data, 'contactName')}`,
    `Email: ${field(data, 'contactEmail')}`,
    `Website: ${field(data, 'website')}`,
    `Source: ${field(data, 'sourceUrl')}`,
    `Episode: ${field(data, 'episodeTitle')}`,
    `Audience: ${field(data, 'audience')}`,
    `Offer: ${field(data, 'offer')}`,
    `CTA: ${field(data, 'callToAction')}`,
    `Expert: ${field(data, 'expertName')}`,
    `Voice examples:\n${field(data, 'voiceExamples').slice(0, 1200)}`,
    `Preferred start: ${field(data, 'startTiming')}`,
    referral ? `Preview reference: ${referral}` : '',
  ].join('\n');
  return `mailto:${contactEmail}?subject=${encodeURIComponent('Afterword application')}&body=${encodeURIComponent(body)}`;
}

function field(data: FormData, name: string): string {
  const value = data.get(name);
  return typeof value === 'string' ? value : '';
}

function responseReason(error: unknown): string {
  if (error instanceof Error && error.message.includes('Too many applications')) return 'rate_limit';
  return 'server';
}
