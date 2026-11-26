'use client';

import { useState, type SyntheticEvent } from 'react';

type Props = { slug: string; bookingUrl: string; bookingLabel: string; clientName: string; preview: boolean };

export function GuideForm({ slug, bookingUrl, bookingLabel, clientName, preview }: Props) {
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [downloadUrl, setDownloadUrl] = useState('');

  async function submit(event: SyntheticEvent<HTMLFormElement, SubmitEvent>) {
    event.preventDefault();
    setState('sending');
    setMessage('');
    try {
      const response = await fetch(`/api/g/${slug}/lead`, { method: 'POST', body: new FormData(event.currentTarget) });
      const result = (await response.json()) as { error?: string; emailed?: boolean; downloadUrl?: string };
      if (!response.ok) throw new Error(result.error || 'Something went wrong.');
      setDownloadUrl(result.downloadUrl ?? '');
      setState('done');
    } catch (error) {
      setState('error');
      setMessage(error instanceof TypeError ? 'We could not reach the server. Please try again.' : (error as Error).message);
    }
  }

  if (state === 'done') {
    return (
      <div className="hg-form hg-done" role="status">
        <p className="hg-form-label">{downloadUrl ? 'Your guide is ready' : 'Check your inbox'}</p>
        <h2>{downloadUrl ? 'Download it below.' : 'The guide is on its way.'}</h2>
        {downloadUrl ? (
          <a className="hg-button" href={downloadUrl}>Download the guide (PDF)</a>
        ) : (
          <p>We sent a download link to your email. It works for 30 days.</p>
        )}
        <div className="hg-next">
          <p>Want to score your own expansion with {clientName}?</p>
          <a className="hg-button hg-button-outline" href={bookingUrl}>{bookingLabel}</a>
        </div>
      </div>
    );
  }

  return (
    <form className="hg-form" onSubmit={submit} noValidate>
      <p className="hg-form-label">Get the free guide</p>
      <label>
        <span>Name</span>
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        <span>Work email</span>
        <input name="email" type="email" autoComplete="email" inputMode="email" required />
      </label>
      <label>
        <span>Company <em>(optional)</em></span>
        <input name="company" autoComplete="organization" />
      </label>
      <label className="hg-hp" aria-hidden="true">
        <span>Website</span>
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <button className="hg-button" type="submit" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : 'Send me the guide'}
      </button>
      {state === 'error' && <p className="hg-error" role="alert">{message}</p>}
      <p className="hg-fine">
        {preview
          ? 'Preview: submissions go to Afterword, not to the firm.'
          : `We'll email you the guide. ${clientName} may follow up; unsubscribe any time.`}
      </p>
    </form>
  );
}
