/* oxlint-disable next/no-img-element -- vinext's next/image shim currently throws during client hydration */
import Link from 'next/link';
import { Check } from 'lucide-react';
import { MainNav, SiteFooter } from './site-chrome';
import { PodcastFinder } from './podcast-finder';
import { Reveal } from './reveal';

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
  'One source recording, up to 75 minutes',
  'One designed 8–16 page guide',
  'Eight LinkedIn posts, each with a visual',
  'One LinkedIn carousel',
  'Motion clips, plus captioned speaker clips from video',
  'An editorial brief and a 30-day publishing plan',
  'Three nurture emails',
  'One landing-page copy package',
  'Brand, source, and layout quality checks',
  'One consolidated revision round',
  'A map of your back catalogue when you join',
];

export default function Home() {
  return (
    <main>
      <MainNav />

      {/* 1 — The editor's desk: one line from a recording becomes everything else. */}
      <section className="desk container wide" aria-labelledby="desk-title">
        <div className="desk-intro">
          <h1 id="desk-title">We listen to every minute.<br />You keep the best ones.</h1>
          <p className="desk-lede">Afterword turns one podcast episode from your US advisory firm into a tailored month of content in your own words. I listen to every minute and pick the lines worth keeping.</p>
          <PodcastFinder />
          <div className="desk-sign">
            <img src="/home/portrait.webp" alt="Andreas Högberg" width="64" height="64" />
            <span className="desk-signature">Edited by Andreas Högberg</span>
            <span className="desk-pilot">Start with a $500 pilot. Money back if you wouldn&apos;t publish it.</span>
          </div>
        </div>

        <div className="desk-cards">
          <article className="desk-card transcript" aria-label="Sample transcript, The Exit Room episode 42">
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
          </article>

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
            <p className="section-label">01 · The guide</p>
            <h2 id="guide-title">Your best episode, made into something your clients keep.</h2>
            <p>Every month starts with one recording. Your editor finds the argument in it and sets it as a designed 8–16 page guide in your brand, with every quote checked against the minute it was said.</p>
          </div>
          <div className="spread" role="img" aria-label="Sample guide spread: Why buyers walk away, from The Exit Room episode 42">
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
          <p className="story-foot">The Exit Room is a sample show. <Link className="text-link" href="/sample">See a real sample month, guide included →</Link></p>
        </Reveal>
      </section>

      {/* 3 — The month around it. */}
      <section className="story story-plan" aria-labelledby="plan-title">
        <Reveal className="container wide">
          <div className="story-head">
            <p className="section-label">02 · The month</p>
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
          <ul className="package-line">
            <li>A designed 8–16 page guide</li>
            <li>Eight LinkedIn posts with visuals</li>
            <li>A LinkedIn carousel</li>
            <li>Motion clips, plus captioned speaker clips when you send the video</li>
            <li>Three nurture emails</li>
            <li>Landing-page copy</li>
            <li>An editorial brief and this 30-day plan, as a calendar file</li>
          </ul>
        </Reveal>
      </section>

      {/* 4 — The person behind it. */}
      <section className="story story-editor paper-two" aria-labelledby="editor-title">
        <Reveal className="container editor-letter">
          <img src="/editor-portrait.webp" alt="Andreas Högberg, founder and editor of Afterword" loading="lazy" />
          <div>
            <p className="section-label">03 · The editor</p>
            <h2 id="editor-title">One person reads every word before you do.</h2>
            <p>I started Afterword because I kept watching small firms give a genuinely good hour of talk to forty people, and then never use it again. The recording sat in a folder. The insight went nowhere.</p>
            <p>We use AI for transcription and first passes. Then I read all of it, check every quote against the recording, fix the argument, and sign off before you see anything. I take a few clients and would rather turn down a project than hand over something I would not publish myself.</p>
            <p className="editor-sign"><strong>Andreas Högberg</strong><span>Founder and editor, Afterword</span></p>
          </div>
        </Reveal>
      </section>

      <section className="pricing" id="pricing"><div className="container pricing-grid">
        <div><p className="section-label">Pricing</p><h2>Start with one episode. Stay if it works.</h2><p>The pilot is your first campaign, built from an episode or webinar you have already recorded. The scope is fixed, so there are no hours to track and nothing to negotiate. Anything outside it is quoted before we start.</p><div className="risk-free"><strong>Money back if you wouldn&apos;t publish it</strong><p>Pay $500, get your guide and package within 48 hours of complete intake. If you would not publish it, you get your money back.</p></div><div className="ladder" aria-label="Monthly plans after the pilot"><p className="ladder-title">After the pilot, if you want to continue</p><div className="addons"><div><span>Start</span><b>$750/mo</b></div><div><span>Full month, everything listed here</span><b>$1,500/mo</b></div><div><span>Additional source asset</span><b>+$950</b></div></div><p className="ladder-note">Founding rate: $900/month for the first three monthly clients.</p></div></div>
        <div className="price-card"><div className="price-head"><span><small>Afterword pilot</small><b>One episode, one campaign</b></span><strong>$500<small> once</small></strong></div><ul>{priceItems.map(item => <li key={item}><Check size={18} />{item}</li>)}</ul><Link className="button button-primary button-full" href="/apply">Start with a $500 pilot</Link><p>Money back if you wouldn&apos;t publish it · review link within 48 hours of complete intake.</p></div>
      </div></section>

      <section className="faq-section container"><div><p className="section-label">Before you apply</p><h2>Questions we get asked</h2></div><div className="faq-list">
        <details><summary>Do we need a sales call?</summary><p>No. Apply with a source link and your commercial context. We reply by email with the campaign direction, you pay $500 for the pilot, and we build your first campaign. If you want to continue after that, you start a monthly plan by card, without a meeting.</p></details>
        <details><summary>What counts as a source asset?</summary><p>A recorded podcast episode, webinar, workshop, keynote, interview, or presentation with enough original expertise to develop a useful point of view.</p></details>
        <details><summary>Does AI write everything?</summary><p>Automation handles transcription, extraction, first drafts, consistency checks, and production. Your editor remains responsible for the narrative, factual flags, and final quality.</p></details>
        <details><summary>Do you make video?</summary><p>Yes. Every month includes short animated clips of your key figure and strongest line, in your brand and sized for LinkedIn. If you send the video or audio file, we also cut captioned clips of the speaker, with every quote checked against the recording.</p></details>
        <details><summary>Can you match our brand?</summary><p>Yes. We establish a reusable profile from your website, brand files, approved examples, tone, and the decisions you make during review.</p></details>
        <details><summary>What if we don&apos;t like the first campaign?</summary><p>Then you get your money back. The pilot is built from a recording you already have. If you would not publish it, we refund the $500 and part ways.</p></details>
        <details><summary>Is this a long-term contract?</summary><p>No. It is a monthly service. The deliberately fixed scope makes it easy to continue when it is useful and stop when it is not.</p></details>
      </div></section>

      <section className="final-cta paper-two"><h2>Send us a recording and we&apos;ll tell you what we&apos;d make of it</h2><p>A public link and your website are enough. Within a day you get an email with the guide we would build from it and a straight answer on fit.</p><Link className="button button-primary" href="/apply">Start with a $500 pilot</Link></section>
      <SiteFooter />
    </main>
  );
}
