# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: founders and partners of small, founder-led US advisory firms (about 5–50 people) with no marketing team or agency: fractional CFOs, exit-planning and M&A advisors, RevOps and sales consultancies, and increasingly financial advisors (RIAs) and small law firms. They host their own podcast or appear as guests on others'.

Situation: they arrive from a short, personal cold email or a partner referral that names one of their own episodes. They are busy, sceptical of agencies and new to Afterword. The job on the site is to decide whether to trust Afterword with one episode for a free preview, then a $499 first campaign, without a sales call.

Secondary: partners (networks and accelerators for fractional CFOs and exit planners, podcast producers) who would refer clients.

## Product Purpose

Afterword turns expertise the firm has already recorded, mainly podcast episodes, into a tailored campaign that brings in conversations with business owners. One episode becomes a branded guide, a hosted guide page with a form and booking link, LinkedIn posts, an email sequence, motion clips and, when the client supplies video, captioned speaker clips, held together by a strategy for the firm's archive.

Success for the client: they feel they have received a strategy that holds, a considered plan for what their back catalogue becomes, not loose deliverables. Measured outcomes are downloads, leads and booked calls.

Success for Afterword: $499 first campaigns that convert to a $1,500 monthly membership for two recordings a month.

## Positioning

- Built from the firm's own recorded words, not new content: every quote and number is checked against the recording.
- Tailored before purchase: the prospect sees a guide made from their own episode, in their own brand, and a map of the five archive episodes worth turning into guides.
- Live, not a folder of files: the guide page is hosted by Afterword and goes live within 72 hours, so the client never needs to hand over passwords. The client gets a note for the first download and a 30-day report with leads, downloads, booking clicks and the next episodes to make.
- Editor-led: Andreas, the founder, is the named editor who approves every delivery and takes few clients at a time.

## Operating Context

- Sales path: cold email (no link in the first message) or partner referral → reply → free preview (guide cover, two to three spreads, and two LinkedIn posts) and a private guide page → $499 first campaign paid via Stripe → full package within 72 hours of payment and complete intake → membership of two recordings a month at $1,500 offered after delivery.
- No sales calls; questions are handled by email.
- The client reviews in a view-only review link; downloads unlock on payment.
- Hosted guide pages live at afterwordmonthly.com/g/{firm}.

## Capabilities and Constraints

- Offer (updated 2026-12-17): membership is two recordings a month for $1,500, cancel anytime. Each campaign is delivered within 72 hours of complete intake, with revisions until the client would publish. We work on one recording at a time. Fair use: recordings up to 90 minutes, one active request per membership, formats outside the package quoted separately. Further recordings beyond the two are quoted before we start.
- Entry offer: a free preview from a recording the prospect already has (guide cover, two to three spreads, and two LinkedIn posts). The preview is the clean file served at /preview/{token}. The full first campaign is a one-time US$499, paid before production. If they do not buy it, they owe nothing.
- Source: podcast episodes first; webinars and other recordings are accepted.
- Package today: guide (PDF), hosted guide page, LinkedIn posts, email sequence, carousel, motion clips (animated key figure and strongest line), captioned speaker clips when a video file is supplied, editorial brief, 30-day plan and archive map.
- Open: whether the package includes a produced short film (60–90 s) as the main video. Not decided; do not promise it until it is.
- Language: English; US audience.
- Existing stack: Next.js (App Router) on Vercel, repo Ahogberg/adforgecreative. Production engine adforge-render on Railway.

## Brand Commitments

- Name: Afterword (product name Afterword Monthly), site afterwordmonthly.com.
- Andreas Högberg is the named founder and editor; the site carries his portrait and a signed founder note. Small on purpose: few clients, every word read before it goes out.
- Voice: plain, calm, specific, no hype; claims only what can be shown.

## Evidence on Hand

- Founder portrait: public/editor-portrait.webp. Founder note on the home page.
- A clearly fictional sample campaign on /sample.
- Real sample guides exist for prospects (Willow Virtual CFO, Keep What You Earn, Marsh Creek Advisors, Baker CFO Advisory, AgencyCFO), but they were made unsolicited: they must not be shown publicly without each firm's permission.
- No clients, testimonials, logos, case studies or results yet. Do not invent any.

## Product Principles

1. The client's own words are the material; nothing is claimed that is not in the recording.
2. Show, don't describe: the strongest proof is a guide made from the visitor's own episode.
3. Strategy over deliverables: every piece serves one argument and a plan for the archive.
4. No friction and no access: no sales call, no passwords, live within 72 hours.
5. A person stands behind it: one named editor, few clients, nothing shipped that he would not publish.

## Accessibility & Inclusion

Visitors are typically older, busy professionals on desktop and phone: body text and small text must meet WCAG AA contrast (4.5:1), and motion must respect reduced-motion preferences.
