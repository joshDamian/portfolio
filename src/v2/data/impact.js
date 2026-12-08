/* ---------------------------------------------------------------------------
   Impact records: every number the portfolio shows lives here, once.

   A record is published only if Josh supplied it. Each one says what it
   counts, whose it is and where it comes from, so a figure never appears as a
   bare boast and the same claim cannot drift between pages.

     value    the figure as displayed ("12,000+")
     label    the rest of the sentence that says what the figure counts
     owner    the product, company or project the figure belongs to
     note     where the figure comes from; kept for the record, not shown
     href     optional public link where a visitor can see the owner
--------------------------------------------------------------------------- */

export const IMPACT = {
  "azza-users": {
    value: "12,000+",
    label: "people use Azza, the WhatsApp stablecoin wallet I co-founded and lead engineering for.",
    short: "Azza users",
    owner: "Azza",
    note: "Azza user records",
    href: "https://www.useazza.com",
  },
  "azza-volume": {
    value: "$20M+",
    label: "in gross on-chain activity through Azza, across 9+ blockchains.",
    short: "gross on-chain activity",
    owner: "Azza",
    note: "On-chain data (Dune). Gross activity, not user-attributable volume (Afriflux is a separate measure).",
  },
  "azza-chains": {
    value: "9+",
    label: "blockchains supported by Azza Bot.",
    short: "blockchains",
    owner: "Azza",
    note: "Azza",
  },
  "blocverse-revenue": {
    value: "70%",
    label: "of Blocverse's annual revenue came from the client projects I led.",
    short: "of agency revenue",
    owner: "Blocverse",
    note: "Blocverse revenue, as reported by Josh",
  },
  "uwazi-prize": {
    value: "$20,000",
    label: "prize for winning Hack the Mara 2022 with Uwazi.",
    short: "Hack the Mara prize",
    owner: "Uwazi",
    note: "Hack the Mara 2022",
  },
  "avc-sales": {
    value: "$20K+",
    label: "in NFT sales on the African Valuables Collective platform.",
    short: "NFT sales",
    owner: "African Valuables Collective",
    note: "Josh's CV",
  },
};

/* The three figures the home page leads with, in order. */
export const HOME_LEDGER = ["azza-users", "azza-volume", "blocverse-revenue"];

export const impactOf = (ids = []) => ids.map((id) => IMPACT[id]).filter(Boolean);
