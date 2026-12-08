/* ---------------------------------------------------------------------------
   Public receipts: what other people said, quoted exactly, with a link.

   Quotes are verbatim, trimmed only at sentence boundaries. `data` marks an
   independent data source, shown on the ink card with its headline figure.
--------------------------------------------------------------------------- */

export const POSTS = {
  "afriflux-dec": {
    author: "Afriflux",
    role: "Independent stablecoin data",
    date: "4 Dec 2026",
    data: true,
    figure: "2.1×",
    quote:
      "₦2.15bn ($1.58M) of cNGN was deposited into @useazza wallets in the first three days of December. That is 2.1x Azza's best full month (September 2026, $764K).",
    reach: "4,700 views",
    href: "https://x.com/Afriflux_XYZ/status/2128866925111648742",
  },
  sophia: {
    author: "Sophia Dew",
    role: "On X",
    date: "12 Nov 2025",
    quote: "truly one of my favorite wallets\neasy to use, fast to onboard, and normie friendly",
    reach: "39,000 views",
    href: "https://x.com/sophiadew/status/1988724433679237126",
  },
  tonyy: {
    author: "Tonyy",
    role: "Azza user since 2025",
    date: "3 Dec 2026",
    quote: "Great product ngl (seeing I didn’t have to leave WhatsApp to p2p my money).",
    reach: "680 views",
    href: "https://x.com/Tonyyofficial24/status/2128595091950289395",
  },
};

export const postsOf = (ids = []) => ids.map((id) => POSTS[id] && { id, ...POSTS[id] }).filter(Boolean);
