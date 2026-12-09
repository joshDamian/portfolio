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
  // Projects whose client or ownership status is not confirmed yet.
  { id: "early", label: "Early Web3 work", plural: "Early Web3 work" },
];

const BLOCVERSE = "Through Blocverse";

const WORK = {
  useazza: {
    id: "azza",
    type: "product",
    title: "Azza",
    context: "Co-founded product, UseAzza",
    role: "Co-founder and CTO",
    period: "Dec 2024 – present",
    summary:
      "A stablecoin bank that lives in WhatsApp. People buy, save, send and cash out dollar stablecoins in a chat, and an AI understands what they mean.",
    impact: ["azza-users", "azza-volume", "azza-chains"],
    claim: "people bank in stablecoins without leaving WhatsApp.",
    evidence: ["azza-deposits", "azza-dec-deposits", "azza-share", "azza-ignition"],
    linkLabel: "Visit Azza",
    story: {
      context:
        "Azza is a stablecoin bank for everyday people. Moving money should be as simple as sending a message, so the bank lives in a chat people already use, and people talk to it in their own words.",
      problem:
        "A chat that moves money needs an AI that understands loose, everyday phrasing, but can never be trusted with the money itself. One wrong address, balance or amount from a model is a real loss.",
      architecture: {
        title: "Three layers, one rule",
        rule: "The model understands and phrases. Code decides and moves money.",
        layers: [
          {
            name: "Understand",
            what: "A model works out what the person wants and collects the missing details over several messages. Say \u201csend USDC instead\u201d and it keeps everything else you already gave.",
          },
          {
            name: "Act",
            what: "Plain code, one processor for each of 34 actions, does the money work: balances, payouts, swaps. No model decides anything in this layer.",
          },
          {
            name: "Reply",
            what: "A model turns the result into a natural WhatsApp message, in the tone of the conversation.",
          },
        ],
      },
      decisions: [
        {
          choice: "Three layers: a model understands, code acts, a model replies.",
          over: "Our first version: one AI agent that read the whole conversation, picked tools and acted on its own. It was costly, and long conversations overwhelmed it with context.",
          cost: "More moving parts, and conversation state to carry between messages, which later needed its own expiry rules.",
        },
        {
          choice: "Facts about money come only from the system. The model may phrase a reply, never produce an address, balance or account number.",
          over: "Letting the fallback model answer whatever the classifier could not place.",
          cost: "Keyword routes to maintain, and some loose phrasings get \u201cuse this command\u201d instead of an answer.",
        },
        {
          choice: "Small models for narrow tasks, and no model at all where a keyword is enough.",
          over: "Running every step on the largest model.",
          cost: "Narrow models misfile fields more easily, so each schema had to describe its fields precisely and the test set had to grow.",
        },
        {
          choice: "Unfinished requests expire: 30 minutes for an intent, 1 hour for remembered details, 10 minutes for a pending confirmation.",
          over: "Keeping a conversation's context until the user cancels.",
          cost: "A user who comes back late starts some requests again. Without expiry, a days-old amount or recipient could resurface in a new payment.",
        },
      ],
      timeline: [
        { when: "Mar 2026", what: "Model providers made swappable, and \u201cno predefined action\u201d became an answer the classifier can give." },
        { when: "Apr 2026", what: "The three layers replace the single agent. Approved past replies are retrieved as examples, so good answers teach the next ones." },
        { when: "Apr 2026", what: "About 70% fewer tokens: smaller models for schema-bound steps, a keyword router, and a classifier list cut from 43 choices to 30." },
        { when: "May 2026", what: "The guard: no model may produce user data. Address requests are routed before any model sees them." },
        { when: "Jun 2026", what: "The extractor sees the question as well as the answer, so \u201cBitcoin\u201d after \u201cWhich network?\u201d lands in the right field." },
        { when: "Aug 2026", what: "Expiry for stale requests and sessions, and the old single-agent pipeline deleted after every import was traced." },
        { when: "Nov 2026", what: "Faster replies: payment details extracted while the classifier runs, hiding about 1.5 seconds, and every model call capped at 10 seconds." },
      ],
      posts: ["superteam", "dada", "sophia-interview", "kago", "sophia", "caleb"],
      built: [
        "The three-layer AI pipeline and its evaluation set.",
        "Payout routing that scores providers on health, cost and speed, with fallbacks when one fails.",
        "A web fallback that keeps people transacting when WhatsApp cannot deliver messages.",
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
    claim: "a month went through the FX desk I automated, off WhatsApp and onto a platform.",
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
    client: "GlobaChain, now Zynta",
    summary: "A payment gateway that lets merchants accept crypto, built for GlobaChain's Africa–Europe payments business.",
    impact: ["globachain-volume"],
    claim: "in volume, by GlobaChain's own count, at the payments business I built a merchant gateway for.",
    story: {
      client:
        "GlobaChain runs stablecoin payment infrastructure for trade between Africa and Europe, with regulated OTC and stablecoin liquidity for African financial institutions.",
      problem: "Merchants needed a way to take crypto payments and manage collections, refunds and withdrawals.",
      built: ["Led development of the merchant gateway: the dashboard, collections, refunds and withdrawals."],
    },
  },
  "globachain-on-off-ramp-widget": {
    type: "client",
    client: "GlobaChain, now Zynta",
    context: BLOCVERSE,
    role: "Development lead",
    outcome: "A widget where people buy and sell crypto, for GlobaChain.",
  },

  mintero: {
    id: "mintero",
    type: "client",
    client: "Seso Global",
    context: BLOCVERSE,
    role: "Frontend and proof of concept",
    summary: "A proof of concept for Seso Global, a real-estate developer: tokens backed by a property's value that investors can buy as shares.",
    impact: ["seso-sales"],
    claim: "in property sales at Seso Global, the developer I built a tokenization proof of concept for.",
    linkLabel: "Visit Mintero",
    story: {
      client:
        "Mintero was built for Seso Global, a real-estate developer. As of 2021 Seso had $15M in property sales and had raised a $600K pre-seed round.",
      problem:
        "Seso wanted to know whether it could run a platform that issues tokens backed by a property's value, sold to investors as shares in an investment vehicle.",
      built: ["The responsive Mintero landing page.", "A proof of concept for tokenizing the real estate on-chain."],
      learned:
        "The proof of concept showed that the assets could be securitised, and that existing standards for tokenizing real-world assets work with regulators.",
    },
  },

  "african-valuables-collective": {
    id: "african-valuables-collective",
    type: "client",
    client: "African Valuables Collective",
    context: BLOCVERSE,
    role: "Landing page and token gating",
    summary: "A token-gating platform that helps artists earn from their fans' loyalty. Holders of LeriQ's Rough Diamond NFTs unlocked exclusive music.",
    impact: ["avc-sales", "avc-collection"],
    evidence: ["avc-sales", "avc-collection", "avc-leriq"],
    claim: "in NFT sales for LeriQ, with a holders-only EP featuring Bnxn.",
    linkLabel: "Visit African Valuables",
    story: {
      client:
        "African Valuables Collective was founded by LeriQ, the Grammy-winning producer, to connect African creatives with the global market. Luno, Bundle and Cent were partners at launch.",
      problem: "Artists had loyal fans, but no direct way to reward that loyalty or charge for premium access.",
      built: [
        "The landing page and the minting dApp for the Rough Diamond collection on Polygon.",
        "Token gating: owning a Rough Diamond NFT unlocked three exclusive songs featuring Bnxn, Tomi Thomas and LeriQ.",
        "A sale contract with an allowlist, a per-wallet mint limit and protection against re-entrancy.",
      ],
    },
  },

  bench: {
    type: "independent",
    context: "Independent project",
    role: "Solo builder",
    summary:
      "A workbench for Claude Code on a server I control. Sessions keep their work across providers and usage limits, and open from a Mac, a phone or a tablet.",
    impact: ["bench-tokens", "bench-resumes", "bench-providers"],
    claim: "tokens of AI work ran through it in 8 weeks, across 206 sessions on 11 projects.",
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
    summary:
      "A record of Naija internet culture: every slang, meme and gist, with receipts. An engine finds what people are talking about, reads the conversation, and files it where it belongs.",
    impact: ["amebo-entries", "amebo-receipts", "amebo-hunts"],
    evidence: ["amebo-new-themes", "amebo-audit"],
    claim: "entries in two weeks, each built from real posts and checked before it is marked verified.",
    linkLabel: "Visit Amebo Archive",
    story: {
      context:
        "Each entry explains a word, phrase or ritual people use online, where it came from, and the real posts that show it. Single posts are receipts, not entries. An entry is the conversation they add up to.",
      problem:
        "A trend script could say what was loud, but a trend is not an entry. Turning one into a sourced, well-filed entry took my judgement: where to look, how people were reacting, and which existing theme it belonged to. Without my nudges, the process found nothing. The point was to make it run without me.",
      decisions: [
        {
          choice: "A hunt engine: a scout lists every conversation under a trend and ranks them, then a deep hunt reads one topic in depth.",
          over: "Treating the trend script's output as the archive. It says what is loud, not what people are saying about it.",
          cost: "Searches are slow and capped: 80 a day, 25 seconds apart, through one X account.",
        },
        {
          choice: "Depth over breadth: each topic gets its own 14 searches, and the rest wait in a queue ranked by signal strength.",
          over: "One search budget shared by every topic at once. In the first runs that left most themes with 3 to 8 lines.",
          cost: "Weaker topics wait, sometimes for days, until a run reaches them.",
        },
        {
          choice: "My own nudges, written down as the hunt's method: read quotes and replies, look back for earlier episodes, treat a theme as a zone of conversation, and include everything a receipt backs.",
          over: "Leaving what counts as interesting to a model's own judgement.",
          cost: "A written method to keep current, and a check in code on every quote, count, date and link before anything is filed.",
        },
        {
          choice: "A librarian that places every new conversation with the whole archive in view. It joins an existing theme by default, and starts a new one only with a written reason why the two closest do not fit.",
          over: "Letting each hunt name its own theme. All 21 hunts so far had started a new one; none joined an existing theme.",
          cost: "An extra step in every run, at $0.06 to $0.09 a placement.",
        },
        {
          choice: "The librarian proposes; nothing a reader sees changes without my yes. Each proposal waits on a Library page with its evidence.",
          over: "Letting it reorganise the archive by itself.",
          cost: "Changes wait for my review. The chain applies the approved ones at its next run.",
        },
      ],
      timeline: [
        { when: "23 Nov 2026", what: "The archive starts. Receipts are captured with scripts, and a trend script drafts entries for review." },
        { when: "2 Dec 2026", what: "The trend script is recast as a raw signal. I work one trend, Chowdeck's raise, by hand to define the process end to end." },
        { when: "3 Dec 2026", what: "The hunt engine: scout, deep hunt, the written method, and checks in code. Its first entries replace the hand-made ones." },
        { when: "4 Dec 2026", what: "The chain runs by itself every 15 minutes and stops with a reason when it must. The review board is rebuilt to follow every run, step by step." },
        { when: "7 Dec 2026", what: "Themes regrouped, such as Presidential elections, and the librarian added. Its first topic audit proposed 18 fixes, and Politics got its own page." },
      ],
      built: [
        "The site in Astro, with Pagefind search, on Cloudflare.",
        "The hunt engine and the chain that runs it every 15 minutes.",
        "The review board that monitors the chain, and the Library page for the librarian's proposals.",
        "Receipt capture that keeps each original private, with a hash, and publishes a safe copy.",
      ],
    },
  },


  plotpeer: {
    type: "client",
    client: "a Blocverse client",
    context: BLOCVERSE,
    role: "Development lead",
    outcome: "A proof of concept for investing in tokenized real estate, built for research and validation.",
    story: {
      built: [
        "Led development of the marketplace, and wrote its frontend and smart-contract standards.",
        "A token factory that issues one token per property from a shared template, with a controller for transfer compliance and a treasury.",
        "Investor identity checks through Shufti Pro, and social-login wallets through Magic.",
      ],
    },
  },
  moments: { type: "independent", context: "Independent project" },
  uwazi: {
    // Shown in the experiments journal, not in Work.
    type: "experiment",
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
/* Not in Work: Uwazi lives in the experiments journal, and TAAS and Duo
   Wallet were dropped by Josh (answers form, 2026-12-08). */
const LEFT_OUT = ["uwazi", "taas", "duo-wallet"];

export const CATALOG = projects.filter((project) => !LEFT_OUT.includes(slugOf(project)))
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

/* The home page's selected work, in order. */
export const FEATURED = ["azza", "shiga-digital", "bench", "african-valuables-collective"]
  .map((id) => CATALOG.find((item) => item.id === id))
  .filter(Boolean);
