# Afterword

The public site for Afterword Monthly: a productized editorial service for expert-led B2B companies. A free preview comes first, the full first campaign is $499, and membership is $1,500 a month for two recordings. The repository keeps its original `adforgecreative` name.

## Positioning

**Two recordings a month. One finished campaign each.**

A free preview comes first. The full first campaign is $499. Membership is $1,500 a month for two recordings, delivered within 72 hours, with revisions until you would publish. Each recording becomes one premium guide, eight LinkedIn posts, three nurture emails, landing-page copy and clips. Fair use: recordings up to 90 minutes, one active request at a time.

The site deliberately sells accountable delivery rather than access to AI. It explains source traceability, reusable brand memory, editorial QA, and finished assets as the reasons to buy instead of managing ChatGPT internally.

## Local development

```bash
npm install
npm run dev
```

The site runs at `http://localhost:3000`. Configure `.env` from `.env.example`.

The application form posts directly to the production engine's `/api/intake` (`NEXT_PUBLIC_ADFORGE_API_URL`, defaulting to the live Railway engine in `lib/brand.ts`). If the engine cannot be reached, the form keeps the answers and offers the same application as a prefilled email.

## Validation

```bash
npm run lint
npm run build
```

The generated Open Graph image lives at `public/og.png`. The previous static site is preserved under `legacy/index.html` for reference. Brand name, contact email, and canonical URL are centralized in `lib/brand.ts`.

## Analytics

Vercel Web Analytics is loaded from the root layout. Custom funnel events are defined in `app/funnel-events.ts`. Enable Web Analytics for the `adforgecreative` project in the Vercel dashboard before production traffic is recorded. Custom events require a Pro or Enterprise plan.
