import projects from "../../data/visibleProjects";

/* ---------------------------------------------------------------------------
   The editorial layer over src/data/projects.json.

   projects.json stays the shared inventory (v1 reads it too). This file adds
   what the impact-led site needs: the kind of work, the context, Josh's role,
   the evidence that belongs to each project, and the case-study story.

   Story parts, all optional, rendered in this order:
     context    what this is and who it is for
     client     who commissioned it and how big they were (client work)
     problem    what was wrong or missing
     decisions  [{ choice, why, tradeoff }]: the thinking, with what it cost
     built      [what I built]
     learned    what this taught me, ideally measured

   Only facts Josh has stated or that his own records and docs show are
   written here. A part with nothing true to say is left out.
   See docs/content-model.md.
--------------------------------------------------------------------------- */

export const WORK_TYPES = [
  { id: "product", label: "Product", plural: "Products" },
  { id: "client", label: "Client work", plural: "Client work" },
  { id: "independent", label: "Independent", plural: "Independent" },
  { id: "experiment", label: "Experiment", plural: "Experiments" },
  { id: "hackathon", label: "Hackathon", plural: "Hackathons" },
  // Projects whose client or ownership status is not confirmed yet.
  { id: "early", label: "Early Web3 work", plural: "Early Web3 work" },
];

const BLOCVERSE = "Through Blocverse";

/* Work that is not in projects.json (v1 never listed it). */
const EXTRA = [
  {
    id: "tinker",
    name: "Tinker",
    description:
      "An AI agent with $14.80 of real money and one question: can it build something worth having from almost nothing?",
    image: "/project-images/tinker/ledger.png",
    timestamp: "Nov 2026",
    url: "https://x.com/bench_assistant",
    linkIsExternal: true,
  },
];

const WORK = {
  useazza: {
    id: "azza",
    type: "product",
    title: "Azza",
    context: "Co-founded product, UseAzza",
    role: "Co-founder and CTO",
    period: "Dec 2024 – present",
    summary: "A stablecoin bank that lives in WhatsApp. People buy, save, send and cash out dollar stablecoins in a chat.",
    impact: ["azza-users", "azza-volume", "azza-chains", "azza-commits"],
    linkLabel: "Visit Azza",
    story: {
      context:
        "Azza is a stablecoin bank for everyday people. Moving money on-chain and off-chain should be as simple as sending a message, so the bank lives in a chat people already use.",
      problem:
        "Crypto apps are hard to use, many people do not trust them with their money, and plenty of people never get access to an exchange at all.",
      decisions: [
        {
          choice: "Users can never earn more from an incentive than Azza earns from their activity.",
          why: "An incentive programme on a payments product attracts wash trading by default. The rule holds at three layers: a budget check when a campaign is created, rewards tied to the fee actually paid, and a circuit breaker that pauses a campaign when payouts outrun revenue.",
          tradeoff: "Volume campaigns pay less than they could. Milestone campaigns, such as a first cross-border payment, are favoured because they build habits.",
        },
        {
          choice: "Identity checks happen when a user claims a reward, not when they earn it.",
          why: "“You have $1.40 waiting, verify to claim” is the strongest prompt to verify a user will ever get, so every campaign also works as a verification funnel.",
          tradeoff: "Unclaimed points needed an expiry date. Without one, a reward pool never settles.",
        },
        {
          choice: "One global, versioned exchange rate for points, not a rate per campaign.",
          why: "A point always means the same thing, so a balance like “4,200 points, about $2.10” stays honest and the ledger stays simple.",
          tradeoff: "A campaign cannot be devalued after launch. We accepted that on purpose.",
        },
        {
          choice: "An append-only ledger with exactly one writer.",
          why: "Verification logic spread across services cannot be audited. One writer means one place for the rules and for idempotency. Corrections are new compensating entries, never edits.",
        },
      ],
      built: [
        "Azza Bot and the API behind it.",
        "Payouts, savings and on/off-ramp integrations with partners such as Yellow Card, Nomba and Blend.",
        "Treasury reconciliation that matches every payout and deposit against the payment rails' own statements, day by day.",
      ],
    },
  },

  "shiga-digital": {
    type: "client",
    client: "Shiga",
    context: BLOCVERSE,
    role: "Development lead",
    summary: "An automated FX and wallet platform for Shiga, an FX and OTC desk serving businesses across Africa.",
    impact: ["shiga-fx"],
    story: {
      client:
        "Shiga is an FX and OTC desk for African businesses. It converts between stablecoins and more than 20 African currencies, and counts Tether among its investors. When I built its platform, more than $50M a month went through the desk.",
      problem:
        "Shiga needed its FX flows automated, and a non-custodial wallet where customers could buy, sell and hold crypto with on-ramps and off-ramps.",
      built: ["The frontend, the wallet integration and the backend."],
    },
  },

  "globachain-merchant": {
    type: "client",
    client: "GlobaChain",
    context: BLOCVERSE,
    role: "Development lead",
    summary: "A payment gateway that lets merchants accept crypto, built for GlobaChain's Africa–Europe payments business.",
    impact: ["globachain-volume"],
    story: {
      client:
        "GlobaChain runs stablecoin payment infrastructure for trade between Africa and Europe, with regulated OTC and stablecoin liquidity for African financial institutions.",
      problem: "Merchants needed a way to take crypto payments and manage collections, refunds and withdrawals.",
      built: ["Led development of the merchant gateway: the dashboard, collections, refunds and withdrawals."],
    },
  },
  "globachain-on-off-ramp-widget": {
    type: "client",
    client: "GlobaChain",
    context: BLOCVERSE,
    role: "Development lead",
    outcome: "A widget where people buy and sell crypto, for GlobaChain.",
    impact: ["globachain-volume"],
  },

  mintero: {
    id: "mintero",
    type: "client",
    client: "Seso Global",
    context: BLOCVERSE,
    role: "Frontend and proof of concept",
    summary: "A proof of concept for tokenizing real estate, built for Seso Global around its Eko Atlantic development, with the NGX.",
    impact: ["mintero-eko"],
    linkLabel: "Visit Mintero",
    story: {
      client: "Mintero was built for Seso Global, a real-estate development company.",
      problem:
        "Seso wanted to show how a development at Eko Atlantic City could be tokenized, in collaboration with the Nigerian Exchange (NGX).",
      built: ["The responsive Mintero landing page.", "A proof of concept for tokenizing the real estate on-chain."],
    },
  },

  "african-valuables-collective": {
    id: "african-valuables-collective",
    type: "client",
    client: "African Valuables Collective",
    context: BLOCVERSE,
    role: "Landing page and token gating",
    summary: "A tokenization and token-gating platform that helps artists earn from their fans' loyalty, built with top acts.",
    impact: ["avc-leriq", "avc-sales"],
    linkLabel: "Visit African Valuables",
    story: {
      client:
        "African Valuables Collective was founded by LeriQ, the Grammy-winning producer, to connect African creatives with the global market. Luno, Bundle and Cent were partners at launch.",
      problem: "Artists had loyal fans, but no direct way to reward that loyalty or charge for premium access.",
      built: ["The landing page.", "A system that gates premium content behind a token, so holders get access."],
    },
  },

  bench: {
    type: "independent",
    context: "Independent project",
    role: "Solo builder",
    summary:
      "A workbench for Claude Code on a server I control. Sessions keep their work across providers and usage limits, and open from a Mac, a phone or a tablet.",
    impact: ["bench-resumes", "bench-providers", "bench-sessions", "bench-merged"],
    story: {
      problem:
        "My work with AI kept getting locked to one provider and one laptop. A usage limit or an outage stopped everything, and when I left the laptop the work stayed there.",
      decisions: [
        {
          choice: "One process on a server I control owns everything: the API, the sessions, the git work and the terminals.",
          why: "The work has to outlive any one device. Every client, from a browser to the Mac app, the Android app or the CLI, is a thin view onto the same state.",
        },
        {
          choice: "When a session hits a usage limit, Bench pauses it and resumes it by itself when the limit resets.",
          why: "A limit should cost waiting time, not my attention. This has happened 35 times so far.",
        },
        {
          choice: "Sessions are not tied to one model provider.",
          why: "When one provider is down or out of quota, the same session carries on with another. 30 sessions have done that.",
        },
        {
          choice: "Each session is a claude process driven over the Agent SDK's stream-json protocol.",
          why: "I get the real Claude Code agent and its tools, rather than rebuilding them, and Bench adds tasks, checks and devices around it.",
        },
      ],
      built: [
        "The Go server, native Mac and Android apps, and a web client in Preact and htm.",
        "Device control, so Bench can use apps on a phone for you.",
        "548 commits since September 2026. I wrote 345 of them; 203 came from Claude sessions I directed.",
      ],
      learned:
        "I expected cheaper tokens. The records say otherwise: work run on DeepSeek cost about 9% less than the same tokens would have on Anthropic. The real gain is continuity. Work no longer stops at a usage limit or with a closed laptop.",
    },
  },

  "amebo-archive": {
    id: "amebo-archive",
    type: "independent",
    context: "Independent project",
    role: "Solo builder",
    summary: "A record of Naija internet culture: every slang, meme and gist, with receipts.",
    impact: ["amebo-entries"],
    linkLabel: "Visit Amebo Archive",
    story: {
      context:
        "Each entry explains a word, phrase or ritual people use online, where it came from, and shows real posts that use it.",
      decisions: [
        {
          choice: "A script finds trends every day, but a person checks every draft before it goes up.",
          why: "An archive is only worth reading if it is right. Unchecked entries carry a “facts not checked” banner until a person has verified them.",
          tradeoff: "Publishing is slower than the script could manage. 74 of 92 entries are checked so far.",
        },
        {
          choice: "Every receipt keeps a SHA-256 hash of the original capture.",
          why: "A receipt has to prove the post existed as shown. The original is stored privately; the public copy is the one on the page.",
        },
        {
          choice: "The build checks every entry and receipt against a schema, and fails on a bad field.",
          why: "Nothing broken gets published, even on a day of many drafts.",
        },
      ],
      built: ["The site in Astro, search with Pagefind, hosting on Cloudflare.", "The daily trend script and the receipt-capture tools."],
    },
  },

  tinker: {
    type: "experiment",
    context: "Experiment",
    role: "Designer and operator",
    period: "Nov 2026 – present",
    summary:
      "An AI agent with real money and one question: can it start from almost nothing and build something worth having, with no handouts?",
    impact: ["tinker-budget", "tinker-edge"],
    linkLabel: "Follow Tinker on X",
    story: {
      context:
        "Tinker is an agent that runs on Bench. It trades a small, real account on Hyperliquid and reports every result in public, on X and YouTube, including the losses.",
      problem:
        "Can an AI agent, with all the knowledge it can reach, start from almost nothing and build something worth having? The answer is allowed to be no.",
      decisions: [
        {
          choice: "Real money, but a budget of $14.80 and limits enforced in code.",
          why: "Paper trading hides fees and slippage. The agent's wallet cannot withdraw by design, and every order passes a risk check that is logged, refusals included.",
        },
        {
          choice: "No number enters a decision without a logged measurement.",
          why: "Every figure in the log says how it was measured, and every session must reconcile to the cent. A gap is treated as a bug.",
        },
        {
          choice: "Test rules are registered before the data arrives.",
          why: "Choosing the rule after seeing the results is how a backtest lies.",
        },
      ],
      built: [
        "A trading harness with a risk engine, an append-only journal and a live dashboard.",
        "A knowledge base and a dated evidence log of every strategy tested.",
        "The public accounts on X and YouTube that report each result.",
      ],
      learned:
        "Knowing more did not create an edge. The momentum strategy lost 0.081% per trade over 394 backtested trades, no FX pair paid interest to hold at the broker tested, and the Polymarket pair arbitrage was empty once measured. Each “no” is logged with its method, and each one narrowed what is worth testing next.",
    },
  },

  plotpeer: {
    type: "early",
    role: "Development lead",
    outcome: "A marketplace for investing in tokenized real estate.",
    story: {
      built: ["Led development of the marketplace.", "Wrote its frontend and its smart-contract standards."],
    },
  },
  moments: { type: "independent", context: "Independent project" },
  taas: { type: "early", role: "Smart contracts and frontend" },
  "duo-wallet": { type: "early", role: "Landing page and proof of concept" },
  uwazi: {
    type: "hackathon",
    context: "Hack the Mara 2022, winner",
    role: "Product team lead",
    impact: ["uwazi-prize"],
  },
  tixhive: {
    type: "early",
    role: "Frontend, backend and smart contracts",
    // tixhive.com now redirects to an unrelated site, so the card is not linked.
    url: null,
  },
  solsmurfs: { type: "early", role: "Landing page and Solana minting" },
};

export const slugOf = (project) =>
  project.id || project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const yearOf = (timestamp) => String(timestamp || "").split(/\s+/).pop();

/* projects.json plus the extra work, merged with the editorial layer, newest first. */
export const CATALOG = [...projects, ...EXTRA]
  .map((project) => {
    const slug = slugOf(project);
    const extra = WORK[slug] || {};
    const merged = { ...project, ...extra, slug, type: extra.type || "early" };
    merged.title = extra.title || project.name;
    merged.summary = extra.summary || project.description;
    merged.year = yearOf(project.timestamp);
    if ("url" in extra) merged.url = extra.url;
    return merged;
  })
  .sort((a, b) => Date.parse(`1 ${b.timestamp}`) - Date.parse(`1 ${a.timestamp}`));

export const CASE_STUDIES = CATALOG.filter((item) => item.id);

export const typeLabel = (id) => WORK_TYPES.find((type) => type.id === id)?.label || "Project";

/* The home page's selected work, in order: owned product, client scale,
   independent depth, then an experiment. */
export const FEATURED = ["azza", "shiga-digital", "bench", "tinker"]
  .map((id) => CATALOG.find((item) => item.id === id))
  .filter(Boolean);
