/* ---------------------------------------------------------------------------
   Career record for the home page and About.

   One entry per organisation. `impact` points at records in impact.js, so a
   role's headline result is the same figure the rest of the site shows.
   Titles are portfolio-facing descriptions of the work, as Josh set them:
   Blocverse is "Product Engineer", 2021–2025, and UseAzza stays separate.
--------------------------------------------------------------------------- */

export const ROLES = [
  {
    role: "Co-founder and CTO",
    org: "UseAzza",
    href: "https://www.useazza.com",
    period: "Jan 2025 – present",
    summary: "Building Azza, a stablecoin bank for everyday people that runs inside WhatsApp.",
    impact: ["azza-users", "azza-volume"],
    points: [
      "Lead the product and engineering of Azza Bot, and work on the API behind it.",
      "Run growth campaigns to bring in new users and reach new markets.",
      "Ship early, learn from what does not work, and adjust the product.",
    ],
  },
  {
    role: "Product Engineer",
    org: "Blocverse",
    href: "https://blocverse.com",
    period: "Jul 2021 – 2025",
    summary: "A software agency that builds Web3 products for clients.",
    impact: ["blocverse-led-revenue"],
    points: [
      "Took client projects from first requirements to a shipped product: GlobaChain, Shiga, Mintero and African Valuables Collective.",
      "Turned each client's business goals into product requirements and a technical design.",
      "Led development of BlocLearn, the Blocverse education platform.",
    ],
  },
];

/* Shorter entries: they explain the path, but carry no case study. */
export const EARLIER = [
  {
    role: "Entrepreneur",
    org: "Antler",
    period: "Oct – Dec 2022",
    text: "Three months of design thinking with other founders, starting from the user's problem.",
  },
  {
    role: "Co-founder",
    org: "Ecorun",
    period: "Jul 2020 – Mar 2021",
    text: "A store-management system for people selling on social media. The first thing I built that people used.",
  },
  {
    role: "Community member",
    org: "Google Developer Student Club, AE-FUNAI",
    period: "Oct 2020 – 2023",
    text: "Ran a six-week dev and design bootcamp.",
  },
];

export const RECOGNITION = [
  { year: "2025", event: "Tatum MCP Hackathon", result: "2nd place, $300", project: "Wallet Mind Map Analyzer", id: "wallet-mind-map" },
  { year: "2024", event: "Neo X Grind Hackathon", result: "2nd place, $2,000", project: "Onchain Buddy", note: "Built solo" },
  { year: "2023", event: "Lisk SDK Hackathon", result: "1st place, $6,500", project: "Pollify" },
  { year: "2022", event: "Hack the Mara", result: "Winner, $20,000", project: "Uwazi" },
  { year: "2022", event: "Encode × Polygon Hackathon", result: "Runner-up, $1,000", project: "BlocTix" },
];
