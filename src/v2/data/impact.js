/* ---------------------------------------------------------------------------
   Impact records: every number the portfolio shows lives here, once.

   A record is published only if Josh supplied it, it was measured from his
   own records (Bench's database, git history, the Tinker log), or a cited
   public source states it. See docs/content-model.md.

     value    the figure as displayed ("12,000+")
     label    the rest of the sentence that says what the figure counts
     short    a few words for cards and rows
     kind     outcome | client | usage | finding | recognition
     owner    the product, company or project the figure belongs to
     note     where the figure comes from; kept for the record, not shown
     source   optional { label, href } shown as a public citation
--------------------------------------------------------------------------- */

export const KINDS = {
  outcome: "Outcome",
  client: "Client scale",
  usage: "Usage",
  finding: "Finding",
  recognition: "Recognition",
};

export const IMPACT = {
  /* Azza */
  "azza-users": {
    value: "12,000+",
    label: "people use Azza, the WhatsApp stablecoin wallet I co-founded and lead engineering for.",
    short: "Azza users",
    kind: "outcome",
    owner: "Azza",
    note: "Josh's achievement board.",
  },
  "azza-volume": {
    value: "$20M+",
    label: "in gross on-chain activity through Azza, across 9+ blockchains.",
    short: "gross on-chain activity",
    kind: "outcome",
    owner: "Azza",
    note: "Dune. Gross activity, not user-attributable volume (Afriflux is a separate measure).",
  },
  "azza-chains": {
    value: "9+",
    label: "blockchains supported by Azza Bot.",
    short: "blockchains",
    kind: "outcome",
    owner: "Azza",
    note: "Josh's achievement board.",
  },


  "azza-deposits": {
    value: "$6.5M",
    label: "in customer deposits into Azza, measured on-chain and attributed to users, at about $80 a deposit. A separate measure from gross on-chain activity.",
    short: "customer deposits, all time",
    kind: "outcome",
    owner: "Azza",
    note: "Afriflux venue page, data through 7 Dec 2026: $6.50M lifetime retail volume, average deposit $80.00.",
    source: { label: "Afriflux, Dec 2026", href: "https://www.afriflux.xyz/venues/azza" },
  },
  "azza-ignition": {
    value: "1 of 6",
    label: "finalists at Superteam's Ignition demo day, at Token2049 Singapore in October 2025.",
    short: "Ignition demo day finalists",
    kind: "recognition",
    owner: "Azza",
    note: "Blockworks coverage of the Ignition demo day (also: $5.7M volume over 8 months, about 7,000 users, no marketing spend, as reported then). Blockworks blocks automated reading; wording checked via search results only.",
    source: { label: "Blockworks", href: "https://blockworks.co/news/token2049-singapore-dev-projects" },
  },
  "azza-dec-deposits": {
    value: "$1.58M",
    label: "in cNGN was deposited into Azza wallets in the first three days of December 2026, 2.1 times Azza's best full month.",
    short: "deposited in 3 days",
    kind: "outcome",
    owner: "Azza",
    note: "Afriflux, an independent stablecoin data account, 4 Dec 2026.",
    source: { label: "Afriflux, 4 Dec 2026", href: "https://x.com/Afriflux_XYZ/status/2128866925111648742" },
  },
  "azza-share": {
    value: "70%",
    label: "of all African stablecoin deposits at the venues Afriflux tracks in 2026 went to Azza: $3.42M from 1 January to 6 December.",
    short: "of tracked African stablecoin deposits",
    kind: "outcome",
    owner: "Azza",
    note: "Afriflux 2026 report card, 8 Dec 2026.",
    source: { label: "Afriflux report card", href: "https://x.com/Afriflux_XYZ/status/2130240985221173754" },
  },
  "azza-token-cut": {
    value: "~70%",
    label: "fewer tokens spent by the AI pipeline after the April 2026 rework, from smaller models, a keyword router and a shorter classifier prompt.",
    short: "fewer AI tokens",
    kind: "outcome",
    owner: "Azza",
    note: "Josh's commit of 2026-04-03, which states the estimate.",
    source: { label: "Azza commit history, Apr 2026" },
  },

  /* Blocverse */


  "blocverse-led-revenue": {
    value: "~$140K",
    label: "in revenue I contributed to Blocverse, the consulting agency, through the client projects I led, 2021 to 2025.",
    short: "revenue contributed, 2021–2025",
    kind: "outcome",
    owner: "Blocverse",
    note: "Josh's estimate, 2026-12-08: Blocverse revenue about $200K for 2021 to 2025; 70% of it from projects he led. Blocverse is fine with it being public.",
    source: { label: "Estimate by Josh, Dec 2026" },
  },

  /* Client scale: the size of the business behind the work, at the time. */
  "shiga-fx": {
    value: "$50M+",
    label: "a month went through Shiga's FX and OTC desk when I built its platform.",
    short: "monthly FX volume at Shiga",
    kind: "client",
    owner: "Shiga",
    note: "Supplied by Josh, as at the time of the build.",
    source: { label: "Shiga OTC desk", href: "https://docs.shiga.io/Product/Otcdesk/Otcoverview" },
  },
  "globachain-volume": {
    value: "$40M",
    label: "in all-time volume across GlobaChain's OTC, swaps and merchant services, by its own count.",
    short: "GlobaChain volume, self-reported",
    kind: "client",
    owner: "GlobaChain",
    note: "GlobaChain's Stellar Community Fund submission: $40M over 10 months. Self-reported and undated. Confirm with Josh.",
    source: { label: "Stellar Community Fund", href: "https://communityfund.stellar.org/submissions/recuYdA4IXkFUtuLI" },
  },
  "seso-sales": {
    value: "$15M",
    label: "in property sales at Seso Global as of 2021, the real-estate developer behind Mintero.",
    short: "property sales at Seso",
    kind: "client",
    owner: "Mintero",
    note: "Supplied by Josh, as of 2021. Name Seso only.",
  },
  "avc-leriq": {
    value: "LeriQ",
    label: "the Grammy-winning producer, founded African Valuables Collective, with Luno, Bundle and Cent as partners.",
    short: "Grammy-winning founder",
    kind: "client",
    owner: "African Valuables Collective",
    note: "Music In Africa and BellaNaija launch coverage, 2022.",
    source: { label: "Music In Africa", href: "https://musicinafrica.net/magazine/nigerian-producer-launch-nft-platform-african-creatives/" },
  },
  "avc-sales": {
    value: "~$100K",
    label: "in NFT sales in 2022, including a token-gated, holders-only EP with LeriQ and Bnxn.",
    short: "NFT sales in 2022",
    kind: "outcome",
    owner: "African Valuables Collective",
    note: "Supplied by Josh: about $100K in 2022.",
  },
  "avc-collection": {
    value: "3,333",
    label: "NFTs in the Rough Diamond genesis collection, in 13 variations. The pre-sale sold out.",
    short: "NFTs in the genesis collection",
    kind: "outcome",
    owner: "African Valuables Collective",
    note: "avc-dapp collection copy; pre-sale 12 Aug 2022 marked sold out.",
    source: { label: "African Valuables dApp", href: "https://github.com/Blocverse01/avc-dapp" },
  },

  /* Usage: Josh's own tools, measured from their records. */
  "bench-tokens": {
    value: "6.8B",
    label: "tokens of AI work ran through Bench in 8 weeks, across 206 sessions on 11 projects. The count includes cache reads.",
    short: "AI tokens in 8 weeks",
    kind: "usage",
    owner: "Bench",
    note: "Bench database, 12 Oct to 8 Dec 2026: 6,736,068,534 input tokens (cache reads and writes included, per server-go/bench/runtime.go line 1103) plus 27,340,281 output tokens. Worth $2,379 at API prices.",
    source: { label: "Bench's own database, Dec 2026" },
  },
  "bench-sessions": {
    value: "205",
    label: "working sessions across 11 projects in 8 weeks, on 45 of the 57 days.",
    short: "sessions in 8 weeks",
    kind: "usage",
    owner: "Bench",
    note: "Bench database, 2026-10-12 to 2026-12-07.",
  },
  "bench-resumes": {
    value: "35",
    label: "times a session hit a usage limit and Bench resumed it by itself when the limit reset.",
    short: "automatic resumes",
    kind: "usage",
    owner: "Bench",
    note: "Bench database: 'Bench is resuming this session' notices, to 2026-12-07.",
  },
  "bench-providers": {
    value: "30",
    label: "sessions carried on across two model providers, Anthropic and DeepSeek, without losing their context.",
    short: "sessions across providers",
    kind: "usage",
    owner: "Bench",
    note: "Bench database: sessions whose model usage spans more than one provider family.",
  },

  "amebo-entries": {
    value: "92",
    label: "entries in the first two weeks, 74 of them checked by a person.",
    short: "entries in two weeks",
    kind: "usage",
    owner: "Amebo Archive",
    note: "amebo-archive repo, 2026-11-23 to 2026-12-07.",
  },
  "amebo-receipts": {
    value: "1,151",
    label: "real posts captured as receipts, each with a hash of the original.",
    short: "receipts captured",
    kind: "usage",
    owner: "Amebo Archive",
    note: "receipts/meta in the amebo-archive repo, 2026-12-08.",
  },
  "amebo-new-themes": {
    value: "21 of 21",
    label: "hunts had started a theme of their own before the librarian; none had joined an existing one.",
    short: "hunts that started their own theme",
    kind: "finding",
    owner: "Amebo Archive",
    note: "Librarian, part 1 commit, 2026-12-07.",
    source: { label: "Amebo Archive git history" },
  },
  "amebo-audit": {
    value: "18",
    label: "wrong or weak topics found by the librarian's first audit, each proposed as a fix that waits for my yes.",
    short: "topic fixes proposed",
    kind: "finding",
    owner: "Amebo Archive",
    note: "Topics commit, 2026-12-07: the first audit proposed 18 fixes.",
    source: { label: "Amebo Archive git history" },
  },
  "amebo-hunts": {
    value: "16",
    label: "hunts the chain ran on its own in its first four days, 4 to 7 December 2026, each sent to me for review.",
    short: "hunts the chain ran by itself",
    kind: "usage",
    owner: "Amebo Archive",
    note: "\"Hunt chain:\" commits in the amebo-archive repo, 2026-12-04 to 2026-12-07.",
    source: { label: "Amebo Archive git history" },
  },

  /* Findings: what an experiment measured. */
  "tinker-budget": {
    value: "$14.80",
    label: "was the whole starting budget, with limits enforced in code: 1x leverage, 3 trades a day, a 20% daily loss cap.",
    short: "starting budget",
    kind: "finding",
    owner: "Tinker",
    note: "research/trading/README.md.",
  },
  "tinker-edge": {
    value: "−0.081%",
    label: "per trade over 394 backtested trades: the momentum strategy had no edge, so I halted it.",
    short: "per trade, no edge",
    kind: "finding",
    owner: "Tinker",
    note: "research/trading/kb/log.md, 2026-11-20.",
  },

  /* Recognition */
  "uwazi-prize": {
    value: "$20,000",
    label: "prize for winning Hack the Mara 2022 with Uwazi.",
    short: "Hack the Mara prize",
    kind: "recognition",
    owner: "Uwazi",
    note: "Josh's achievement board.",
  },
};

/* The three figures the home page leads with, in order. */
export const HOME_LEDGER = ["azza-users", "azza-volume", "blocverse-led-revenue"];

export const impactOf = (ids = []) => ids.map((id) => IMPACT[id]).filter(Boolean);
export const kindLabel = (kind) => KINDS[kind] || "";
