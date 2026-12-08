// Homepage selection lives here rather than in the page component.
// Reorder or replace IDs to change the featured work without changing layout.
export const FEATURED_PROJECT_IDS = [
  "bench",
  "amebo-archive",
  "globachain-merchant",
];

// Metric content is kept separate from presentation so figures, definitions,
// attribution and evidence can be updated without rewriting the homepage.
export const HOME_METRICS = [
  {
    value: "12,000+",
    label: "users",
    context: "Azza · reported December 2026",
    detail: "People using the WhatsApp-first payments product.",
    href: "https://useazza.com",
    sourceLabel: "Azza",
  },
  {
    value: "$20M+",
    label: "on-chain volume",
    context: "Azza · across 9+ blockchains",
    detail: "Cumulative on-chain transaction volume processed by Azza.",
    href: "https://useazza.com",
    sourceLabel: "Azza",
  },
  {
    value: "70%",
    label: "of annual revenue",
    context: "Blocverse · 2021–2025",
    detail: "Share of agency annual revenue represented by projects I led.",
    sourceLabel: "Owner-reported",
  },
];
