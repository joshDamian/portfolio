# Design

The tokens are the `.v2-root` custom properties at the top of `src/v2/v2.css` (Clear Sky). New component styles live in `src/v2/redesign.css` and use only those tokens.

**For:** hiring managers, founders and client leads evaluating Josh. **Core action:** see the proof, then read a case study or email. **Vibe:** clear sky, evidence-led, personal.

## Decisions
- Type: Instrument Serif for display and figures; Geist for body and controls. IBM Plex Mono only for dates and data, never for labels.
- Borders, not shadows, for structure. Shadows only on the pinned paper objects (the polaroid and clock) and on floating UI (menu, dialogs).
- The radius per level is 8 / 14 / 20, plus pills for buttons and chips.
- Smallest text: 14px (--step--1, clamp from 0.875rem) for metadata such as dates, roles and captions. Body text is 16.96px (--step-0). The design gate runs with `bodyPx: 14` for this reason: metadata is a deliberate smaller step, and running text never uses it.

## Waivers
- `overused-font`: Geist is part of the existing identity that Josh signed off on, and the brief keeps the identity. It is paired with Instrument Serif, which carries the character.
- `hero-metric`: Josh's stated goal is a metric-led portfolio. The ledger is a list, not a tile row. Each figure carries its owner, scope and source, with no accent on one of them.
- `glass`: only the sticky nav bar is blurred, over scrolling content. This was already the case.

## Known gate findings
- The pinboard artwork (paper, film, ticket and book pins) uses literal colours and off-grid spacing. The pinboard is unchanged in this pass; tokenising its art is a separate job.
- Tailwind's preflight reset (`*, ::before`, `button`, `::placeholder`) writes literal colours. v1 and v2 both rely on it for box-sizing and resets.
