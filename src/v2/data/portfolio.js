// Homepage curation is data, not page layout. Reorder IDs to change the selection.
export const FEATURED_PROJECT_IDS = [
  "african-valuables-collective",
  "mintero",
  "shiga-digital",
  "globachain-merchant",
  "bench",
];

export const FEATURED_PRODUCT = {
  name: "Azza",
  context: "Co-founded product · UseAzza",
  description: "A WhatsApp-first stablecoin payments product for everyday payments across Africa.",
  image: "/project-images/useazza-framed.png",
  imageAlt: "Azza product interface",
  href: "https://www.useazza.com",
};

// Metrics are first-class content in the homepage system.
// Values and attribution are explicit so the presentation can be reused
// when the portfolio's featured evidence changes.
export const HOME_METRICS = [
  {
    id: "azza-users",
    value: "12,000+",
    label: "users",
    context: "Azza",
  },
  {
    id: "azza-onchain-activity",
    value: "$20M+",
    label: "gross on-chain activity",
    context: "Azza",
  },
  {
    id: "blocverse-revenue-contribution",
    value: "70%",
    label: "of annual agency revenue",
    context: "Blocverse · 2021–2025",
    detail: "Revenue represented by projects I led.",
  },
];
