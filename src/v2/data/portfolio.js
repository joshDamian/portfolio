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
  evidence: "12k+ users · 9+ blockchains · $20M+ gross on-chain activity",
  evidenceStatus: "Owner-provided figures; definitions and reporting date require final confirmation before public display.",
};

// Keep metric definitions, attribution and verification state alongside values.
// Azza figures are intentionally withheld from the proof strip until the
// gross-activity/user definitions, reporting date and source are reconciled.
export const HOME_METRICS = [
  {
    id: "blocverse-revenue-contribution",
    value: "70%",
    label: "of annual agency revenue",
    context: "Blocverse · 2021–2025",
    detail: "Revenue represented by projects I led.",
    attribution: "Owner-reported",
    sourceUrl: null,
    verificationStatus: "owner-reported",
  },
];
