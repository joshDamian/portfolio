# Content model

The site is a skeleton for an impact-led portfolio. Layout and content are separate: changing a figure, a project or the home page selection is a data edit, never a layout change.

## Where things live

| What | File |
|---|---|
| Every number the site shows | `src/v2/data/impact.js` |
| The three figures in the home hero | `HOME_LEDGER` in `impact.js` |
| Project inventory (shared with v1) | `src/data/projects.json` |
| Kind of work, client, role, outcome line, case-study story | `src/v2/data/work.js` |
| Home page selected work, in order | `FEATURED` in `work.js` |
| Career timeline and recognition | `src/v2/data/career.js` |

## Kinds of evidence

Every figure has a `kind`, shown on cards and case studies:

| kind | Means | Example |
|---|---|---|
| `outcome` | What the work changed | 12,000+ Azza users |
| `client` | How big the business behind the work was, at the time | $50M+ a month through Shiga's desk |
| `usage` | How much Josh relies on a tool he built, measured from its records | 35 automatic resumes in Bench |
| `finding` | What an experiment measured, including a "no" | −0.081% per trade, no edge |
| `recognition` | A prize or placement | $20,000, Hack the Mara |

A figure may come from Josh, from his own records (say how it was measured in `note`), or from a public source (add `source: { label, href }`, which the case study cites).

## Add or change a figure

Add a record to `IMPACT`:

```js
"bench-stars": {
  value: "1,200",
  label: "GitHub stars on the Bench repository.",
  short: "GitHub stars",
  owner: "Bench",
  note: "GitHub, December 2026",
}
```

Then reference its id where it belongs: `impact: ["bench-stars"]` on a project in `work.js`, on a role in `career.js`, or in `HOME_LEDGER`. The same record then shows everywhere, so the pages cannot disagree.

Rules:
- Publish a figure only with a known source. Write the source in `note`.
- `label` finishes the sentence that starts with the figure, and says what it counts.
- Do not mix measures. Gross on-chain activity is not user-attributable volume.

## Add a project

1. Add the entry to `projects.json` (name, description, image, timestamp, url). Give it an `id` and a `showcase` if it gets a case study.
2. Add its slug to `WORK` in `work.js` with at least `type` and `role`. The types are `product`, `client`, `independent`, `hackathon` and `early`.
3. For a case study, give it an `id` and a `story`. The parts, all optional, render in this order: `context`, `client`, `problem`, `decisions` (a list of `{ choice, why, tradeoff }`), `built` (a list) and `learned`. The page leaves out any part that is missing, so do not fill a part with guesses. A decision without its trade-off is weaker but still true; a guessed trade-off is not allowed.
4. Run `node scripts/make-images.mjs` (with `sharp` available) to make the WebP copies of new images.

## Still to confirm

See the questions file Claude prepared on 2026-12-08: the client projects still need their decisions, trade-offs and lessons, and several figures need confirming.
