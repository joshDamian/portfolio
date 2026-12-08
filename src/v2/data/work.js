import projects from "../../data/visibleProjects";

/* ---------------------------------------------------------------------------
   The editorial layer over src/data/projects.json.

   projects.json stays the shared inventory (v1 reads it too). This file adds
   what the impact-led site needs: what kind of work each project was, the
   context it was done in, Josh's role, the figures that belong to it, and the
   case-study story. Keys are each project's slug (its id, or its name in
   kebab-case).

   Only facts Josh has stated are written here. A story section with nothing
   true to say is left out, and the case-study page does not render it.
   See docs/content-model.md for how to add a project or a figure.
--------------------------------------------------------------------------- */

export const WORK_TYPES = [
  { id: "product", label: "Product", plural: "Products" },
  { id: "client", label: "Client work", plural: "Client work" },
  { id: "independent", label: "Independent", plural: "Independent" },
  { id: "hackathon", label: "Hackathon", plural: "Hackathons" },
  // Projects whose client or ownership status is not confirmed yet.
  { id: "early", label: "Early Web3 work", plural: "Early Web3 work" },
];

const BLOCVERSE = "Through Blocverse";

const WORK = {
  "amebo-archive": {
    type: "independent",
    context: "Independent project",
    role: "Solo builder",
    outcome:
      "A searchable record of Naija internet culture, with a daily trend script and a person checking every entry before it goes up.",
  },
  moments: { type: "independent", context: "Independent project" },
  bench: {
    type: "independent",
    context: "Independent project",
    role: "Solo builder",
    outcome:
      "One server that keeps Claude Code sessions, tasks and branches across providers, opened from a Mac, a phone or a tablet.",
    story: {
      context:
        "My work with AI kept getting locked to one provider and one laptop. A usage limit or an outage stopped everything, and when I left the laptop the work stayed there.",
      did: [
        "Designed and built the whole product alone.",
        "Wrote the server in Go: one process that holds the API, the web app, the Claude sessions, the git work and the terminals.",
        "Built native Mac and Android apps, and a web client in Preact and htm.",
        "Added device control, so Bench can use apps on a phone for you.",
      ],
      decisions: [
        "Run on a server you control, so the work outlives any one laptop.",
        "Drive each session as a claude process over the Agent SDK's stream-json protocol, so sessions can move between providers.",
      ],
    },
  },
  useazza: {
    id: "azza",
    type: "product",
    title: "Azza",
    context: "Co-founded product, UseAzza",
    role: "Co-founder and CTO",
    period: "Dec 2024 – present",
    summary:
      "A stablecoin wallet and payments product that runs inside WhatsApp. I lead its product and engineering.",
    impact: ["azza-users", "azza-volume", "azza-chains"],
    linkLabel: "Visit Azza",
    story: {
      context:
        "Azza is a stablecoin bank for everyday people. It lives in a chat people already use, so paying and holding stablecoins does not need a new app.",
      did: [
        "Lead the product and engineering of Azza Bot.",
        "Work on the API behind the WhatsApp bot.",
        "Run growth campaigns to bring in new users and reach new markets.",
      ],
      decisions: [
        "Ship early, learn from what does not work, and adjust the product.",
        "Keep paying with Azza simple, and pleasant to use.",
      ],
    },
  },
  "globachain-merchant": {
    type: "client",
    client: "GlobaChain",
    context: BLOCVERSE,
    role: "Development lead",
    outcome: "A gateway that lets businesses accept payments in crypto.",
    story: {
      context: "GlobaChain, a Blocverse client, needed a way for merchants to take crypto payments.",
      did: ["Led development of the merchant payment gateway, from the dashboard to collections, refunds and withdrawals."],
    },
  },
  "globachain-on-off-ramp-widget": {
    type: "client",
    client: "GlobaChain",
    context: BLOCVERSE,
    role: "Development lead",
    outcome: "A widget where people buy and sell crypto.",
  },
  taas: { type: "early", role: "Smart contracts and frontend" },
  "shiga-digital": {
    type: "client",
    client: "Shiga",
    context: BLOCVERSE,
    role: "Development lead",
    outcome: "A non-custodial wallet where people buy, sell and hold crypto.",
    story: {
      context: "Shiga, a Blocverse client, wanted a non-custodial wallet with on-ramps and off-ramps.",
      did: ["Built the frontend, the wallet integration and the backend."],
    },
  },
  plotpeer: {
    type: "early",
    role: "Development lead",
    outcome: "A marketplace for investing in tokenized real estate.",
    story: {
      did: ["Led development of the marketplace.", "Wrote its frontend and its smart-contract standards."],
    },
  },
  mintero: {
    type: "client",
    client: "Mintero",
    context: BLOCVERSE,
    role: "Frontend and proof of concept",
  },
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
  "african-valuables-collective": {
    type: "client",
    client: "African Valuables Collective",
    context: BLOCVERSE,
    role: "Landing page and token gating",
    impact: ["avc-sales"],
  },
  solsmurfs: { type: "early", role: "Landing page and Solana minting" },
};

export const slugOf = (project) =>
  project.id || project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/* projects.json merged with the editorial layer, newest first. */
export const CATALOG = projects.map((project) => {
  const slug = slugOf(project);
  const extra = WORK[slug] || {};
  const merged = { ...project, ...extra, slug, type: extra.type || "early" };
  merged.title = extra.title || project.name;
  merged.summary = extra.summary || project.description;
  merged.year = String(project.timestamp || "").split(/\s+/).pop();
  if ("url" in extra) merged.url = extra.url;
  return merged;
});

export const CASE_STUDIES = CATALOG.filter((item) => item.id);

export const typeLabel = (id) => WORK_TYPES.find((type) => type.id === id)?.label || "Project";

/* The home page's selected work, in order: owned product, independent depth,
   then client delivery. */
export const FEATURED = ["azza", "bench", "globachain-merchant", "shiga-digital"]
  .map((id) => CATALOG.find((item) => item.id === id))
  .filter(Boolean);
