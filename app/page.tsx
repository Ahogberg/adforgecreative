/* oxlint-disable next/no-img-element -- vinext's next/image shim currently throws during client hydration */
import { Check } from 'lucide-react';
import { MainNav, SiteFooter } from './site-chrome';
import { PodcastFinder } from './podcast-finder';
import { Reveal } from './reveal';
import { DrawWhenSeen } from './draw-when-seen';
import { TrackedLink } from './funnel';
import { funnelEvents } from './funnel-events';

// Sample content: The Exit Room is a fictional show, labelled as a sample wherever it appears.
const transcript: Array<[string, string]> = [
  ['13:56', 'A lot of founders think the deal lives or dies on price, and sure, price matters. But in most processes, it’s not the number that breaks it.'],
  ['14:19', 'It’s the uncertainty. Buyers are trying to reduce risk, and every unknown creates work for them: more diligence, more questions, more time.'],
  ['14:32', 'Buyers don’t walk away from price. They walk away from surprises.'],
  ['14:47', 'So the job is to surface the issues early, get ahead of them, and make the story as clear and predictable as possible.'],
  ['15:11', 'That’s what gives buyers confidence, and it’s what keeps a good process on track.'],
];

const guideToc = ['The five most common deal risks', 'How buyers evaluate risk', 'What to fix before you go to market', 'A pre-process checklist', 'A 30-day action plan'];

type PlanItem = { kind: string; time: string; line: string };
const dow = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const items: Record<number, PlanItem> = {
  1: { kind: 'Guide', time: '14:32', line: 'Buyers don’t walk away from price.' },
  5: { kind: 'Post', time: '13:56', line: 'It’s not the number that breaks it.' },
  9: { kind: 'Email', time: '14:19', line: 'Every unknown creates work for them.' },
  11: { kind: 'Carousel', time: '14:47', line: 'Surface the issues early.' },
  17: { kind: 'Clip', time: '14:32', line: 'They walk away from surprises.' },
  19: { kind: 'Post', time: '15:11', line: 'It’s what keeps a good process on track.' },
  23: { kind: 'Email', time: '15:11', line: 'That’s what gives buyers confidence.' },
};
const themes = ['Set the perspective', 'Develop the idea', 'Show it in practice', 'Bring it together'];
const plan = themes.map((theme, w) => ({
  n: w + 1,
  theme,
  days: dow.map((d, i) => {
    const date = 1 + w * 7 + i;
    return { dow: d, date, col: i + 1, item: items[date] };
  }),
}));

const priceItems = [
  'A free preview first: the guide cover, two to three spreads, and two LinkedIn posts',
  'One episode you already recorded, up to 90 minutes',
  'The full campaign, delivered within 72 hours of payment and complete intake',
  'Revisions until you would publish it',
];

export default function Home() {
  return (
    <main>
      <MainNav />

      {/* 1 — The editor's desk: one line from a recording becomes everything else. */}
      <section className="desk container wide" aria-labelledby="desk-title">
        <div className="desk-intro">
          <h1 id="desk-title"><span className="h1-line">You record an episode.</span> <span className="h1-line">We build the campaign.</span></h1>
          <p className="desk-lede">Afterword turns two recordings a month from your US advisory firm into finished campaigns, in your own words. I choose the argument, check the quotes and edit every campaign.</p>
          <PodcastFinder />
          <div className="desk-sign">
            <img src="/home/portrait.webp" alt="Andreas Högberg" width="64" height="64" />
            <span className="desk-sign-text">
              <span className="desk-signature">Edited by Andreas Högberg</span>
              <span className="desk-pilot">A free preview first. <span className="nowrap">The full first campaign is $499.</span></span>
            </span>
          </div>
        </div>

        <div className="desk-cards">
          <DrawWhenSeen as="article" className="desk-card transcript" aria-label="Sample transcript, The Exit Room episode 42">
            <header className="desk-card-head">
              <div>
                <p className="desk-card-title">The Exit Room, episode 42</p>
                <p className="caps">Transcript (sample)</p>
              </div>
              <p className="caps with-icon">Editor&apos;s notes
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z" /><path d="M13.5 6.5l4 4" /></svg>
              </p>
            </header>
            <ol className="transcript-lines">
              {transcript.map(([time, line]) => (
                <li key={time} className={time === '14:32' ? 'is-kept' : undefined}>
                  <time>{time}</time>
                  <p>{time === '14:32' ? <mark>{line}</mark> : line}</p>
                </li>
              ))}
            </ol>
          </DrawWhenSeen>

          <article className="desk-card desk-becomes" aria-label="What the underlined line becomes">
            <header className="desk-card-head">
              <p className="desk-card-title">This line becomes…</p>
              <p className="caps with-icon">From episode 42
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><circle cx="12" cy="11" r="2.2" /><path d="M8.5 14.5a5 5 0 1 1 7 0M6 17a8.5 8.5 0 1 1 12 0" /><path d="M12 13.5V21" /></svg>
              </p>
            </header>
            <div className="becomes-grid">
              <div className="mini-cover">
                <p className="caps">A founder&apos;s guide</p>
                <p className="mini-cover-title">Buyers don&apos;t walk away from price. They walk away from surprises.</p>
                <p className="mini-cover-sub">How to reduce deal risk and keep your process on track.</p>
                <img src="/home/cover-hills.webp" alt="" />
              </div>
              <div className="mini-post">
                <div className="mini-post-author">
                  <span className="mini-avatar" aria-hidden="true">ER</span>
                  <span><strong>The Exit Room</strong><small>Sample post · LinkedIn</small></span>
                  <span className="mini-dots" aria-hidden="true">···</span>
                </div>
                <p className="mini-post-title">Buyers don&apos;t walk away from price. They walk away from surprises.</p>
                <p className="mini-post-body">In episode 42 of The Exit Room, we talk about why uncertainty, not valuation, is what most often derails a deal, and what founders can do about it.</p>
                <div className="mini-post-actions" aria-hidden="true"><span>Like</span><span>Comment</span><span>Repost</span><span>Send</span></div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 2 — The guide, opened. */}
      <section className="story story-guide" id="how" aria-labelledby="guide-title">
        <Reveal className="container wide">
          <div className="story-head">
            <h2 id="guide-title">Your best episode, made into something your clients keep.</h2>
            <p>Every campaign starts with one recording. I find the argument in it and set it as a designed <span className="nowrap">8–16&nbsp;page</span> guide in your brand, with every quote checked against the minute it was said.</p>
          </div>
          {/* The open book is composed type plus a photograph, announced as one image. */}
          {/* oxlint-disable-next-line jsx-a11y/prefer-tag-over-role */}
          <div className="spread spread-book" role="img" aria-label="Sample guide spread: Why buyers walk away, from The Exit Room episode 42">
            <div className="spread-page spread-left">
              <div className="spread-running"><span>The Exit Room, episode 42</span><span className="sample-tag">Sample</span></div>
              <p className="spread-title">Why buyers walk away</p>
              <p className="spread-sub">Five deal risks that derail otherwise strong companies, and how to address them before you go to market.</p>
              <img src="/home/spread-hills.webp" alt="" loading="lazy" />
            </div>
            <div className="spread-page spread-right">
              <div className="spread-running"><span>A practical guide for founders</span><span>3</span></div>
              <blockquote>
                <p>“So the job is to surface the issues early, get ahead of them, and make the story as clear and predictable as possible.”</p>
                <footer><time>14:47</time> in the recording</footer>
              </blockquote>
              <p className="caps spread-toc-head">In this guide</p>
              <ol className="spread-toc">
                {guideToc.map((item, i) => <li key={item}><span>{String(i + 1).padStart(2, '0')}</span>{item}</li>)}
              </ol>
            </div>
          </div>
          <p className="story-foot">The Exit Room is a sample show. <TrackedLink className="text-link" href="/sample" event={funnelEvents.sampleClick} eventData={{ location: 'home', target: 'page' }}>See a real sample campaign, guide included →</TrackedLink></p>
        </Reveal>
      </section>

      {/* 3 — The month around it. */}
      <section className="story story-plan" aria-labelledby="plan-title">
        <Reveal className="container wide">
          <div className="story-head">
            <h2 id="plan-title">One episode. A month that holds together.</h2>
            <p>The guide is the anchor. Posts, emails, a carousel and clips carry the same argument through the month, each on its own day, each tied to a minute of the recording.</p>
          </div>
          <div className="plan">
            <div className="plan-bar"><span className="sample-tag">Sample</span><strong>The Exit Room, episode 42</strong><span className="caps">30-day publishing plan</span></div>
            <div className="plan-days" aria-hidden="true"><span /><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span></div>
            <ol className="plan-weeks">
              {plan.map(week => (
                <li key={week.n} className="plan-week">
                  <div className="plan-week-label"><span className="caps">Week {week.n}</span><em>{week.theme}</em></div>
                  {week.days.map(day => (
                    <div key={day.date} className={`plan-cell${day.item ? ' has-item' : ''}`} style={{ gridColumn: day.col + 1 }}>
                      <span className="plan-date"><span className="plan-dow">{day.dow} </span>{day.date}</span>
                      {day.item && (
                        <div className="plan-item">
                          <p><strong>{day.item.kind}</strong><time>{day.item.time}</time></p>
                          <q>{day.item.line}</q>
                        </div>
                      )}
                    </div>
                  ))}
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </section>

      {/* 4 — The person behind it. */}
      <section className="story story-editor paper-two" aria-labelledby="editor-title">
        <Reveal className="container editor-letter">
          <img src="/editor-portrait.webp" alt="Andreas Högberg, founder and editor of Afterword" loading="lazy" />
          <div>
            <h2 id="editor-title">One person reads every word before you do.</h2>
            <p>I started Afterword because I kept watching small firms give a genuinely good hour of talk to forty people, and then never use it again. The recording sat in a folder. The insight went nowhere.</p>
            <p>AI handles transcription and first passes. Then I read all of it, check every quote against the recording, fix the argument, and sign off before you see anything. I take a few clients and would rather turn down a project than hand over something I would not publish myself.</p>
            <p className="editor-sign"><strong>Andreas Högberg</strong><span>Founder and editor, Afterword</span></p>
          </div>
        </Reveal>
      </section>

      <section className="pricing pricing-calm" id="pricing" aria-labelledby="pricing-title"><div className="container pricing-grid">
        <div className="pricing-copy"><h2 id="pricing-title">See the work first. Then a fixed monthly price.</h2><p>I send a free preview from a recording you already have: the guide cover, two to three spreads, and two LinkedIn posts. The full first campaign is $499. The scope is fixed, so there are no hours to track and nothing to negotiate. Anything outside it, I quote before I start.</p><div className="ladder" aria-label="Membership"><p className="ladder-title">Membership</p><p>Two recordings a month, $1,500, cancel anytime. Each campaign comes back within 72 hours, with as many revisions as you need.</p></div></div>
        <div className="price-card"><div className="price-head"><span><small>Afterword</small><b>Full first campaign</b></span><strong>$499<small> once</small></strong></div><ul>{priceItems.map(item => <li key={item}><Check size={18} />{item}</li>)}</ul><TrackedLink className="button button-primary button-full" href="/apply" event={funnelEvents.ctaClick} eventData={{ location: 'pricing' }}>Start with a free preview</TrackedLink><p>Free preview first. Membership is two recordings a month, $1,500.</p></div>
      </div></section>

      <section className="faq-section container"><div><h2>Questions I get asked</h2></div><div className="faq-list">
        <details><summary>Do we need a sales call?</summary><p>No. Apply with a source link and your commercial context. I reply by email with the campaign direction and a free preview: the guide cover, two to three spreads, and two LinkedIn posts. If you would publish the full campaign, it is $499, paid by card, without a meeting.</p></details>
        <details><summary>What counts as a source asset?</summary><p>A recorded podcast episode, webinar, workshop, keynote, interview, or presentation with enough original expertise to develop a useful point of view.</p></details>
        <details><summary>Does AI write everything?</summary><p>Automation handles transcription, extraction, first drafts, consistency checks, and production. I stay responsible for the narrative, factual flags, and final quality.</p></details>
        <details><summary>How many episodes can we send?</summary><p>Two recordings a month, for $1,500. I work on one at a time, and each comes back within 72 hours of complete intake. Episodes run up to 90 minutes; longer recordings I split or quote first.</p></details>
        <details><summary>Do you make video?</summary><p>Yes. Every campaign includes short animated clips of your key figure and strongest line, in your brand and sized for LinkedIn. If you send the video or audio file, I also cut captioned clips of the speaker, with every quote checked against the recording.</p></details>
        <details><summary>Can you match our brand?</summary><p>Yes. I build a reusable profile from your website, brand files, approved examples, tone, and the decisions you make during review.</p></details>
        <details><summary>What if we don’t like the preview?</summary><p>Then you don’t pay. The preview is built from a recording you already have, before any payment. If you would publish the full campaign, it is $499. If not, we part ways and you owe nothing.</p></details>
        <details><summary>Is this a long-term contract?</summary><p>No. It is a monthly membership you can pause or cancel anytime. Keep it while you are recording, stop when you are not.</p></details>
      </div></section>

      <section className="final-cta paper-two"><h2>Send me a recording and I’ll send a free preview</h2><p>A public link and your website are enough. If it is a fit, I send a free preview of the campaign I would build: the guide cover, two to three spreads, and two LinkedIn posts.</p><TrackedLink className="button button-primary" href="/apply" event={funnelEvents.ctaClick} eventData={{ location: 'home_final' }}>Start with a free preview</TrackedLink></section>
      <SiteFooter />
    </main>
  );
}
