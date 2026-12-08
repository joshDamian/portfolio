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
3. For a case study, add `story`: `context` (a sentence), `did` (a list), `decisions` (a list). Each part is optional. The page leaves out any part that is missing, so do not fill a part with guesses.
4. Run `node scripts/make-images.mjs` (with `sharp` available) to make the WebP copies of new images.

## Still to confirm

- The work type of TAAS, Plotpeer, Duo Wallet, TixHive and SolSmurfs. They are filed as "Early Web3 work" until their client or ownership status is known.
- `avc-sales` ($20K+ NFT sales) comes from an earlier CV summary. Confirm it or remove it.
- Outcome figures for the client projects (GlobaChain, Shiga, Mintero) and for Bench and Amebo Archive. Each card and case study shows a figure as soon as one is added.
