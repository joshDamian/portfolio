# Portfolio content model

The portfolio is a personal publication, not a CV rendered as cards. Content and presentation should remain separate.

## Project inventory

The source of truth is `src/data/projects.json`. Each entry may contain:

- `name`, `description`, `timestamp`: catalogue identity and summary.
- `image`, `url`, `linkIsExternal`: cover and destination.
- `id`, `role`, `mediaFolder`, `showcase`: optional detailed project route and media.
- `video`, `diagrams`: optional richer media.
- `hidden`: keep an entry in the inventory without publishing it.

Do not create a case study just because a project exists. A short project entry is a valid state.

## Work ownership

`src/v2/data/workTypes.js` separates work context from employment history:

- `product`: a product the owner built as a founder/product owner.
- `client`: work delivered for a client, including client engagements undertaken through Blocverse.
- `independent`: self-directed work.
- `other`: a visible fallback for work whose context has not yet been verified.

The taxonomy is intentionally conservative. When ownership is uncertain, leave the item as `other` until confirmed. Do not infer a company role from a project card.

## Homepage curation

Edit `src/v2/data/portfolio.js` to reorder or replace `FEATURED_PROJECT_IDS`. The homepage layout consumes this list; the layout should not become the place where project selection is maintained.

## Case-study extension

The current project schema supports a title, summary, role, external destination, diagrams, video and screenshots. Longer stories should be added as optional structured content rather than forced into every project:

- Context: the user, business or technical problem.
- Contribution: what Joshua personally shaped, decided or implemented.
- Approach: product and engineering decisions, constraints and trade-offs.
- Outcome: only verified outcomes, with a definition and timeframe for metrics.
- Evidence: product screens, demos, diagrams, links or written artefacts.

A section should be omitted when the source material does not support it. Never fill gaps with invented metrics, outcomes or ownership claims.

## Publication layer

Pinboard remains its own personal collection and is not classified as project work. Future essays or notes should be first-class content with their own title, date, summary and body, rather than being mixed into project records. A Now page should only be published when its current statements have been confirmed and can be maintained.
