---
name: Afterword
description: One recorded episode, read in full by a named editor, made into a finished campaign in the client's own words, every time they release one.
colors:
  forest: "#1f4d3a"
  forest-hover: "#17392b"
  forest-tint: "#e4ece5"
  forest-on-paper-label: "#b9d3c3"
  paper: "#f6f2ea"
  paper-2: "#efe9dd"
  card: "#fffdf8"
  card-tint: "#f3ede2"
  ink: "#1c1b18"
  ink-2: "#2f2c26"
  ink-3: "#4a463f"
  muted: "#6b665c"
  muted-2: "#6e695f"
  rule: "rgba(28, 27, 24, .14)"
  error: "#7a382f"
  error-border: "#8b4b42"
typography:
  display:
    fontFamily: "Libre Caslon Text, Georgia, serif"
    fontSize: "clamp(40px, 3.95vw, 78px)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Libre Caslon Text, Georgia, serif"
    fontSize: "clamp(34px, 3.6vw, 60px)"
    fontWeight: 400
    lineHeight: 1.06
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Libre Caslon Text, Georgia, serif"
    fontSize: "clamp(19px, 1.55vw, 26px)"
    fontWeight: 400
    lineHeight: 1.2
  editorial-body:
    fontFamily: "Libre Caslon Text, Georgia, serif"
    fontSize: "clamp(18px, 1.45vw, 22px)"
    fontWeight: 400
    lineHeight: 1.55
  lede:
    fontFamily: "Figtree, Arial, sans-serif"
    fontSize: "clamp(17px, 1.3vw, 21px)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Figtree, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.65
  body-small:
    fontFamily: "Figtree, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Figtree, Arial, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    letterSpacing: "0.14em"
  caption:
    fontFamily: "Figtree, Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 400
rounded:
  control: "3px"
  tile: "4px"
  card: "6px"
  panel: "8px"
  pill: "999px"
spacing:
  gutter: "clamp(20px, 5vw, 64px)"
  gutter-wide: "clamp(20px, 2.8vw, 48px)"
  container: "1240px"
  container-wide: "1480px"
  section: "clamp(72px, 9vw, 140px)"
  section-fixed: "120px"
  section-phone: "64px"
  grid-gap: "clamp(40px, 6vw, 96px)"
components:
  button-primary:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    padding: "0 22px"
    height: "50px"
  button-primary-hover:
    backgroundColor: "{colors.forest-hover}"
    textColor: "{colors.paper}"
  button-small:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    padding: "0 18px"
    height: "42px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 22px"
    height: "50px"
  input-finder:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 16px 0 48px"
    height: "46px"
  card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "22px"
  desk-card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "clamp(16px, 1.3vw, 22px) clamp(18px, 1.5vw, 26px)"
  sample-tag:
    backgroundColor: "{colors.forest-tint}"
    textColor: "{colors.forest}"
    rounded: "{rounded.pill}"
    padding: "3px 9px"
  price-card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "40px"
---

# Design System: Afterword

## Overview

**Creative North Star: "The Editor's Desk"**

Afterword looks like the desk of one careful editor: warm paper, a serif that reads like a printed book, a transcript with one line underlined in green, and the things that line becomes laid out beside it. The world is calm and specific. It shows the work being done on a recording rather than describing a service, and it puts a real person, Andreas Högberg, at the centre as the named editor who signs it.

Density is low and the rhythm is slow: generous section padding, wide gutters, hairline rules instead of boxes wherever a list will do. Depth comes from paper on paper (cream ground, off-white cards, a slightly darker paper band) with soft, long, warm shadows reserved for objects that are meant to feel physical: the desk cards, the guide cover, the open book, the price card. Colour is almost entirely neutral; a single dark forest green marks what matters.

The voice is first person and plain. Andreas speaks as "I" in the ledes, the editor letter and the FAQ ("Questions I get asked"); the firm speaks as "we" only in the headline. Claims stay inside what can be shown. Demonstration content is synthetic and always labelled as a sample.

**Key Characteristics:**
- Cream paper ground, off-white cards, one darker paper band for the editor letter, pricing and closing call.
- Libre Caslon for everything that is read as writing (headlines, titles, quotes, the editor letter, running heads, prices); Figtree for everything that is read as interface.
- Forest green only on the kept line, actions and price.
- Depicted artifacts (transcript, guide cover, LinkedIn post, book spread, month plan) carry the story instead of feature cards.
- One motion: the underline draws once when seen.
- Real editor portrait only; every generated raster carries provenance; every synthetic piece of content says SAMPLE.

## Colors

A warm, near-monochrome paper palette with one deep forest green.

### Primary
- **Forest Ink Green** (`forest`): the kept line's underline and its timestamp, every primary button, the price, numerals in ordered lists (finder picks, guide contents), the quote rule in the guide spread, text links, and the dot after the wordmark. Hover deepens to **Night Forest** (`forest-hover`).
- **Pressed Sage** (`forest-tint`): the quiet ground behind green text: the SAMPLE tag, highlighted transcript passages on the review page, the focus halo on the finder input. The kept line itself uses a 9% forest wash rather than this tint.
- **Lichen** (`forest-on-paper-label`): small text set on a forest ground (guide cover meta on the sample page). Use only on forest.

### Neutral
- **Warm Paper** (`paper`): the page ground everywhere, and text on forest buttons.
- **Second Paper** (`paper-2`): the band that sets apart the editor letter, homepage pricing and the closing call.
- **Card White** (`card`): cards, the finder input, the price card, application form.
- **Card Tint** (`card-tint`): inset tiles inside cards (plan items, source tiles, comment cards).
- **Ink** (`ink`), **Ink 2** (`ink-2`), **Ink 3** (`ink-3`): headline text, transcript and card body, and running body copy respectively. Body paragraphs default to Ink 3.
- **Muted** (`muted`, `muted-2`): captions, timestamps, labels, fineprint. Both pass AA on paper and card.
- **Hairline** (`rule`): dividers and list rules. Card borders use the same ink at 8 to 12% alpha.

### Error
- **Brick** (`error`, border `error-border`): form and finder error text and the invalid input border. Never decorative.

### Named Rules
**The Kept Line Rule.** Forest green appears on the kept line, on actions and on the price, plus the small structural marks that point at them (list numerals, quote rule, links). It never fills a section background on the homepage, never tints a heading and never decorates. If a screen has more green than one button, one price and one underline, something is wrong.

**The Paper On Paper Rule.** Surfaces separate by tone (paper, second paper, card, card tint) and hairlines before they separate by shadow.

## Typography

**Display Font:** Libre Caslon Text (with Georgia, serif), regular, italic and bold loaded; only regular and italic are used.
**Body Font:** Figtree (with Arial, sans-serif).

**Character:** A bookish transitional serif over a friendly, clear grotesque. Caslon carries anything that is the client's words or the editor's voice; Figtree carries controls, metadata and explanation.

### Hierarchy
- **Display** (400, clamp(40px, 3.95vw, 78px), line-height 1, -0.025em): the homepage headline, set as two sentence units with the break between sentences. Subpage h1s use clamp(40px, 4.6vw, 68px).
- **Headline** (400, clamp(34px, 3.6vw, 60px), 1.06): story section heads, max 760px wide. Closing call uses `text-wrap: balance`.
- **Title** (400, clamp(19px, 1.55vw, 26px), 1.2): card titles, plan bar, price card name. Guide and post titles inside depicted artifacts scale up to 28 to 36px.
- **Editorial body** (Caslon 400, clamp(18px, 1.45vw, 22px), 1.55): the editor letter only, max 620px.
- **Italic Caslon**: the editor's signature, pull quotes, guide running heads, week themes and plan quotes. Italic means a voice or a quotation, not emphasis.
- **Lede** (Figtree 400, clamp(17px, 1.3vw, 21px), 1.5, Ink 2): one paragraph under the display headline, max 740px.
- **Body** (Figtree 400, 17px, 1.65, Ink 3): section intros and pricing copy, max about 450 to 480px. Card and FAQ body runs at 15 to 16px.
- **Label** (Figtree 500, 12px, 0.14em, uppercase, Muted): metadata inside depicted artifacts and cards: "Transcript (sample)", "From episode 42", weekday headers, "Week 1", "In this guide".
- **Caption** (Figtree 13 to 14px, Muted): fineprint, story footnotes, timestamps. Timestamps use tabular numerals.

### Named Rules
**The Written Word Rule.** If the text is something someone said or wrote (a quote, a headline, a letter, a guide title, a price), it is set in Caslon. If it is something you click or scan, it is Figtree.

**The Label Inside Rule.** Uppercase tracked labels live inside cards and depicted objects as metadata. They never sit above a section headline as a kicker.

## Layout

Two containers: the standard 1240px and a wide 1480px for the homepage desk and story sections, with fluid side gutters (clamp(20px, 5vw, 64px); wide uses clamp(20px, 2.8vw, 48px); 20px on phones). Sections breathe at clamp(72px, 9vw, 140px) on the homepage story and 120px elsewhere, dropping to 64px under 600px.

Composition is asymmetric two-column almost everywhere (roughly 0.8 to 1.2 splits with a clamp(40px, 6vw, 96px) gap): editor letter, pricing, FAQ. The homepage desk is a text column over a full-width band of two cards (about 45:47.5). Story heads are left aligned over the artifact they introduce; the only centred block is the closing call.

Responsive behaviour: at 1100px the desk cards stack; at 900px every two-column layout becomes one column, nav links hide (the green apply button stays), the open book becomes two separate photographed pages, and the month plan becomes a list of only the days that have an item; at 600px the transcript shows the kept line with one line either side, the post loses its body, button rows go full width and the finder button sits under the input.

## Elevation & Depth

A hybrid: flat tonal layering by default, with soft, long, warm-tinted shadows (rgba(60, 50, 30, …)) on objects that stand in for physical things. Shadows never use pure black on paper, and never offset hard.

### Shadow Vocabulary
- **Resting card** (`box-shadow: 0 1px 0 rgba(28, 27, 24, .03)`): desk cards; essentially flat.
- **Paper object** (`box-shadow: 0 10px 26px rgba(60, 50, 30, .1)`): the guide cover and post inside the desk card.
- **Lifted sheet** (`box-shadow: 0 24px 60px -24px rgba(60, 50, 30, .28)`): the homepage price card.
- **Floating panel** (`box-shadow: 0 24px 60px rgba(60, 50, 30, .1)`): delivery card, application form, confirmation card on subpages.
- **Finder result** (`box-shadow: 0 18px 44px rgba(60, 50, 30, .08)`).

### Named Rules
**The Physical Object Rule.** A shadow means "this is a thing you could hold": a guide, a post, a book, a price sheet. Lists, plans and FAQs sit flat on rules.

## Shapes

Small, tight corners that read as print and paper rather than app chrome: 3px on buttons, inputs and the inner guide cover; 4px on inset tiles; 6px on content cards and the price card; 8px on the large desk and plan panels. The SAMPLE tag is the one pill. Portraits are circles in the signature row and 6px rounded 4:5 rectangles in the editor letter. Lists are divided by hairline rules, not boxed. The open book on the homepage is a photographed blank spread with live type set on it, its edges feathered into the paper with a mask.

## Components

### Buttons
Quiet, solid and rectangular.
- **Shape:** nearly square corners (3px).
- **Primary:** forest ground, paper text, Figtree 600 at 15px, 50px tall (42px small, 46px in the finder). Every primary call to action says the offer: "Start with a free preview".
- **Hover / Focus:** background deepens to Night Forest and the button lifts 1px over 0.2s; focus shows a 2px forest outline offset 3px.
- **Secondary:** transparent with a 22% ink hairline that darkens to ink on hover. Used on subpages only.

### Sample Tag
- **Style:** Pressed Sage pill, forest text, Figtree 600 11px uppercase with 0.14em tracking.
- **Use:** on every block of synthetic demonstration content that does not already say "(sample)" in its own label.

### Cards / Containers
- **Corner Style:** 6px content cards, 8px panels.
- **Background:** Card White, with Card Tint for inset tiles.
- **Shadow Strategy:** see Elevation; resting cards are flat.
- **Border:** ink at 8 to 12% alpha.
- **Internal Padding:** 16 to 26px fluid; price card 40px (28px on phones).

### Inputs / Fields
- **Style:** Card White (paper on the application form), 20 to 22% ink hairline, 3px corners, Figtree 15 to 16px, a 20px line icon inset at 16px on the finder.
- **Focus:** border turns forest with a 1px forest ring and a 2px Pressed Sage halo.
- **Error:** Brick border and a Brick message below, written as what to do next; the error clears as soon as the visitor types.

### Navigation
Wordmark "Afterword." in Caslon 24px (the full stop in forest), then three Figtree 15px links in Ink 2 that turn forest on hover, then the small primary apply button pushed right. A single hairline under the bar, 64px tall (60px on phones). Under 900px only the wordmark and the button remain.

### The Desk (signature)
A transcript card and a "This line becomes…" card side by side. The transcript lists timestamped lines; the kept line's timestamp turns forest and its text sits on a 9% forest wash with a 2px forest underline. Beside it, the same sentence is already set as a guide cover (paper gradient, Caslon title, watercolour hills cropped at the foot) and as a LinkedIn-style post with a forest monogram avatar.

### The Open Book
Live Caslon type set on a photographed blank softbound spread: italic running heads over a hairline, a large title, an italic subtitle and an inset watercolour on the left; a pull quote with a 3px forest rule, a forest timestamp citing the minute, and a two-column numbered contents list on the right.

### The Month Plan
A calendar panel with a labelled bar, uppercase weekday headers, week rows labelled with an italic Caslon theme, and Card Tint items showing the format, the source timestamp and the quoted line in italic Caslon.

### Price Card
Card White sheet on the Second Paper band: Caslon name, a large forest Caslon price with a small Figtree unit, forest check icons on the inclusions, a full-width primary button, and one line of Muted fineprint.

### Motion
One gesture: the kept line's underline draws from left to right once (1.1s, cubic-bezier(.6, 0, .2, 1), 0.2s delay) when the transcript card scrolls 40% into view, and only if it started below the fold. Above the fold it rests already drawn. Story sections may settle in once (32px rise, 0.9s, cubic-bezier(.2, .7, .2, 1)), again only if they start below the fold. Content is visible by default and nothing is gated on JavaScript. Under `prefers-reduced-motion: reduce` everything is static and the underline is simply present.

### Imagery
- The only photograph of a person is the real portrait of Andreas Högberg (signature crop and editor letter). No generated people, ever.
- Generated rasters (watercolour hills, the blank book spread and its single-page crops) are illustration or material only, never evidence. Each ships with a sibling `.json` provenance file naming its tool, model, job and prompt, or the asset it was derived from.
- Synthetic demonstration content (the show "The Exit Room", its transcript, guide, post and plan) is labelled SAMPLE or "(sample)" wherever it appears, with a footnote stating it is a sample show.

## Do's and Don'ts

### Do:
- **Do** keep forest green to the kept line, actions and the price (The Kept Line Rule).
- **Do** set quotes, headlines, titles, the editor letter and prices in Libre Caslon, and controls and metadata in Figtree.
- **Do** demonstrate the work with depicted artifacts built from one quoted line, each tied to its minute in the recording.
- **Do** write in the first person as Andreas, the named editor, and keep claims inside what is shown.
- **Do** label every synthetic example SAMPLE, and give every generated raster a provenance file.
- **Do** keep motion to the single underline draw and a once-only settle, both static under reduced motion and both visible without JavaScript.
- **Do** separate surfaces with paper tones and hairlines first, and use warm, long, soft shadows only on physical objects.

### Don't:
- **Don't** use a generated or stock photo of a person, or invent clients, testimonials, logos, results or follower counts.
- **Don't** paint homepage sections forest green or use green for headings or decoration.
- **Don't** put uppercase tracked labels above section headlines as kickers.
- **Don't** fall back to a headline over a grid of feature cards or a bulleted deliverables list where an artifact can show the work.
- **Don't** add hard offset shadows, black shadows on paper, or rounded corners beyond 8px on containers.
- **Don't** animate anything else on scroll, loop motion, or hide content until it animates.
