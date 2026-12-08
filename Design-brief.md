# Design brief

**For:** a hiring manager, a founder looking for a technical partner, or a client lead. They arrive from a CV, a LinkedIn profile or a referral, and they give the first screen about 5 to 10 seconds before they decide whether to scroll.
**Core action:** see the proof, then open one case study or send an email.
**Vibe:** clear sky, evidence-led, personal. Calm like a well-kept record, not loud like a dashboard.
**Shell:** page-shell with a top bar: wordmark, 5 links (Work, About, Pinboard, Contact), and no second action. A personal site has few routes, so a sidebar has no job.

## The idea

The portfolio is a record of shipped work. Every claim on it has four parts: a figure, what it counts, whose it is, and where it comes from. The signature element is the impact ledger: large serif figures set as a list on one left edge, each followed by one plain sentence that says what the number means. It sits in the first screen. Everything below the hero points back to it. Selected work leads with the outcome, case studies end with the evidence, and the experience timeline shows one result for each role.

Research behind this (December 2026):
- Reviewers decide on the first screen. Identity and the strongest proof must be visible without scrolling (TheLadders eye-tracking, 7.4 s first pass; portfolio-review guidance converges on 5 to 10 s).
- 3 to 5 deep case studies beat a long catalogue. Each one names the role, the problem, the decision and the result, and ideally what you would change (product.engineer, salari.dev, PM-portfolio guides).
- A specific number with its context beats a vague claim. "Shipped to 2M users" beats "Built with React".

## Direction, round 2 (Josh's note, 2026-12-08)

When anyone can build anything quickly, what is worth showing is the thinking: the problem, the approach chosen over the alternatives, the trade-offs accepted, and evidence of what it changed. Every project answers "what did this change, and how do we know?".

- **Four kinds of evidence, labelled as such.**
  - Outcome: what the work changed (Azza users, the Blocverse revenue share).
  - Client scale: the size of the business that commissioned the work, at the time (Shiga's FX volume). It says what was at stake, not what Josh's code produced.
  - Usage: how much Josh relies on a tool he built for himself (Bench sessions and automatic resumes).
  - Finding: what an experiment measured, including a "no" (Tinker's momentum strategy had no edge).
- **The key evidence sits on the card.** Every project card and work row shows its headline figure or fact, with its kind, before the description.
- **Experiments are first-class.** They show the learning process. Each one states the question, the method, what was measured and what Josh learned. A negative result is reported as plainly as a positive one.
- **Case studies show the thinking.** The order is: context, scale of the client, the problem, approach and decisions (each decision with its alternative and the trade-off), what I built, outcome and evidence (each figure with its source), and what I learned. A part with no real content is left out; it is never filled with generic text.

## Content rules (they apply to every view)

- A number appears only if Josh supplied it, it was measured from his own records (Bench's database, git history, the Tinker log), or a cited public source states it. Each metric is a record in `src/v2/data/impact.js` with value, label, kind, owner and source, and it is stored once and reused.
- Work types: Product (co-founded), Client work through Blocverse, Independent, Experiment, Hackathon, and Early Web3 work (projects whose client or owner status is not yet confirmed). The labels live in `src/v2/data/work.js`.
- Blocverse is the agency context for client work. The portfolio-facing role is Product Engineer, 2021–2025. UseAzza is a separate company.
- No eyebrows, no mono costume, no accent word. Mono is kept for figures and dates only.

## View: Home (`/`)
**Mode:** Experience. The work and its proof lead from the first screen, and the interface recedes. One authored motion moment: the ledger rows settle in once on first paint (opacity and an 8px rise, staggered 60 ms), and are visible without scripts.
**Job:** in one screen, say who Josh is and show the 3 numbers that prove it, then route to the work.
**Pattern:** page-shell plus a composed hero (no stock pattern). Selected work adapts list-detail rows rather than a cards grid, because each item needs room for an outcome sentence.
**Primary action:** "See the work", the accent pill under the ledger. "Email me" is a plain link beside it.
**Hierarchy:** 1. the headline "I build software people use."; 2. the ledger figures; 3. the polaroid; 4. selected work outcomes.
**States:**
- Empty: there is no ledger without impact records. With zero records the ledger is not rendered and the hero keeps its headline and actions.
- Loading: none. The content is static and bundled.
- Error: none at runtime. A missing image falls back to its alt text inside a reserved box.
- Happy path: 3 ledger rows, 4 selected-work rows, 2 experience rows, 4 recognitions.
- Worst case: 1 or 5 ledger rows. The list holds at any count, and a long label wraps under its figure at 390.
**Layout - desktop (1440):** a 1120 column. Hero grid `minmax(0,1fr) 300px`. Left column: h1 at --step-5 (2 lines), then the ledger (3 rows with hairline separators; figure column 11ch, sentence column the rest), then the actions. Right column: the polaroid and the clock note. Below it: Selected work, 4 rows of image 46% and text 54%. Then Experience and Recognition in 2 columns. Then a closing contact band.
**Layout - phone (390):** a single column. The h1 is at about 46px, the ledger figure sits above its sentence, the polaroid moves under the actions and shrinks to 200px, and work rows put the image on top. The actions sit side by side and wrap.
**Motion:** only the ledger settles. Card hover is limited to border and image scale, behind `(hover:hover)`. Under reduced motion there is no travel.
**Avoid:** the hero-metric tile row (this is a list with meaning, not tiles), eyebrows, the pulsing dot, the same fade-up on every section, accent-word styling.
**Chosen, not asked:**
- Headline: kept Josh's own line, "I build software people use.", because "people use" is the impact claim and the ledger proves it. There is no sub-paragraph, as Josh asked.
- The ledger shows Azza users, Azza gross on-chain activity and the Blocverse revenue share. These are the three strongest supplied figures, and they span both roles.

## View: Work (`/projects`)
**Mode:** Experience.
**Job:** browse everything Josh has built, by kind of work.
**Pattern:** cards-grid with filter chips. The type filter is written to `?type=`.
**Primary action:** none. Each card is a link (to a case study or an external site).
**Hierarchy:** 1. the title; 2. the outcome line, if there is one; 3. the type and context; 4. the year.
**States:**
- Empty: a filter with no results says "No projects of this kind yet" and offers "Show all".
- Loading and error: none.
- Happy path: 15 projects, 6 types.
- Worst case: a title over 30 characters wraps to 2 lines, and the outcome line is clamped at 2 lines with the full text kept for screen readers.
**Layout - desktop:** h1, then one intro line, then the chip row, then a 2-column grid. Cards show the type and context as plain text above the title (in sentence case, not caps), and the outcome in --text.
**Layout - phone:** a single column, and the chips wrap.
**Motion:** none beyond hover.
**Avoid:** the icon-tile grid, a hover lift on every card, middle-dot meta strings.

## View: Case study (`/projects/:id`)
**Mode:** Read.
**Job:** judge Josh's contribution to one project.
**Pattern:** a long-form article. Sections render only when there is content for them.
**Primary action:** the project's live link ("Visit Azza", "View the repository"). It is absent when there is none.
**Hierarchy:** 1. the title and one-line summary; 2. "Outcome", the impact figures for this project; 3. role, type, year and status; 4. the story sections: Context, What I did, Decisions, Result; 5. the screens.
**States:** an unknown id gets the branded not-found view with links to Work and Home. A project with no outcome hides that block.
**Layout - desktop:** the header in the 1120 column. Prose capped at 65ch. The outcome block is the ledger component at a smaller step. The facts sit in a dl beside the lead. Then the gallery, as it is today.
**Layout - phone:** everything stacks, and the dl becomes 2 columns.
**Motion:** none. The lightbox opens instantly.
**Avoid:** a gallery standing in for the story, and invented narrative. A section with no facts is left out.

## View: About (`/about`)
**Mode:** Read.
**Job:** understand how Josh works and his career, with one result for each role.
**Primary action:** "Email me".
**Hierarchy:** 1. the intro in Josh's words; 2. the timeline (role, organisation, dates, an impact line, then up to 3 bullets); 3. recognition.
**States:** a role without an impact line still renders.
**Layout:** prose at 65ch, then the timeline as a dl-like list with a 9rem date column on desktop. On a phone the date sits above.

## View: Contact (`/contact`)
**Mode:** Operate.
**Job:** start a conversation.
**Primary action:** "Send message". The email address is also shown in full and can be copied.
**States:** idle, sending ("Sending…"), sent, and error. The error says the message did not go through and offers the email link pre-filled with the message.

## View: Pinboard (`/pinboard`)
Unchanged in this pass, apart from the shared shell. Its job is personal, and it stays out of the work taxonomy.

## View: Not found (catch-all)
**Mode:** Read. It says the page is missing, with "Go to the work" as the primary action and Home as a link, inside the shared shell.
