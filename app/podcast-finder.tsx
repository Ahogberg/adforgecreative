'use client';

import { useId, useState, type SyntheticEvent } from 'react';
import { TrackedLink, trackFunnel } from './funnel';
import { funnelEvents } from './funnel-events';

type Pick = { title: string; published?: string; minutes?: number; reason: string };
type Result = { show: string; total: number; picks: Pick[] };
type State = { kind: 'idle' } | { kind: 'loading' } | { kind: 'error'; message: string } | { kind: 'done'; result: Result };

function LinkIcon() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1" />
      <path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1" />
    </svg>
  );
}

export function PodcastFinder() {
  const [url, setUrl] = useState('');
  const [state, setState] = useState<State>({ kind: 'idle' });
  const inputId = useId();
  const statusId = useId();

  async function onSubmit(event: SyntheticEvent<HTMLFormElement, SubmitEvent>) {
    event.preventDefault();
    if (!url.trim()) {
      setState({ kind: 'error', message: 'Paste your podcast link first: Apple Podcasts, your show page, or the RSS feed.' });
      return;
    }
    setState({ kind: 'loading' });
    trackFunnel(funnelEvents.finderSubmit);
    try {
      const res = await fetch('/api/episodes', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ url }) });
      const data = (await res.json()) as Result & { error?: string };
      if (!res.ok) {
        trackFunnel(funnelEvents.finderResult, { outcome: 'error' });
        setState({ kind: 'error', message: data.error ?? 'We could not read that feed.' });
      } else {
        const result = data as Result;
        trackFunnel(funnelEvents.finderResult, { outcome: result.picks.length === 0 ? 'empty' : 'success', picks: result.picks.length });
        setState({ kind: 'done', result });
      }
    } catch {
      trackFunnel(funnelEvents.finderResult, { outcome: 'error' });
      setState({ kind: 'error', message: 'We could not reach the server. Check your connection and try again.' });
    }
  }

  return (
    <div className="finder">
      <form className="finder-form" onSubmit={onSubmit} noValidate>
        <label className="sr-only" htmlFor={inputId}>Your podcast link</label>
        <div className="finder-field">
          <LinkIcon />
          <input
            id={inputId}
            type="url"
            inputMode="url"
            autoComplete="url"
            placeholder="Paste your podcast link"
            value={url}
            onChange={e => { setUrl(e.target.value); if (state.kind === 'error') setState({ kind: 'idle' }); }}
            aria-describedby={statusId}
            aria-invalid={state.kind === 'error'}
          />
        </div>
        <button className="button button-primary finder-button" type="submit" disabled={state.kind === 'loading'}>
          {state.kind === 'loading' ? 'Reading your feed…' : 'Find my best episodes'}
        </button>
      </form>

      <output id={statusId} className="finder-status" aria-live="polite">
        {state.kind === 'loading' && <p className="finder-note">Reading every episode in your feed. This takes a few seconds.</p>}
        {state.kind === 'error' && <p className="finder-error">{state.message}</p>}
        {state.kind === 'done' && (
          <div className="finder-result">
            {state.result.picks.length === 0 ? (
              <p className="finder-note">We read {state.result.total} episodes but none look like guide material yet. Send us the recording you are proudest of instead.</p>
            ) : (
              <>
                <p className="finder-result-head"><strong>{state.result.show || 'Your show'}</strong> · {state.result.picks.length} strongest of {state.result.total} episodes</p>
                <ol>
                  {state.result.picks.map(p => (
                    <li key={p.title}>
                      <span className="finder-title">{p.title}</span>
                      <span className="finder-meta">{[p.minutes && `${p.minutes} min`, p.published].filter(Boolean).join(' · ')}</span>
                      <span className="finder-reason">{p.reason}</span>
                      <TrackedLink className="text-link finder-use" href={applyHref(url, p.title)} event={funnelEvents.episodeSelect} eventData={{ location: 'finder_episode' }}>Use this episode</TrackedLink>
                    </li>
                  ))}
                </ol>
              </>
            )}
            <div className="finder-next">
              <TrackedLink className="button button-primary" href={applyHref(url, state.result.picks[0]?.title)} event={funnelEvents.episodeSelect} eventData={{ location: 'finder' }}>Start a free preview with one of these</TrackedLink>
              <span>The full first campaign is $499.</span>
            </div>
          </div>
        )}
      </output>
    </div>
  );
}

/** The application, prefilled with the feed and the strongest pick, so the choice is not lost. */
function applyHref(feed: string, episode?: string): string {
  const params = new URLSearchParams();
  if (feed.trim()) params.set('feed', feed.trim());
  if (episode) params.set('episode', episode);
  const query = params.toString();
  return query ? `/apply?${query}` : '/apply';
}
