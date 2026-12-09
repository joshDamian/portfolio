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
  superteam: {
    author: "Superteam Singapore",
    role: "Startup programme",
    date: "13 Nov 2025",
    quote:
      "Meet @ToochukwuOkoro2, founder of @useazza, who turned firsthand experience with financial exclusion into an AI-powered WhatsApp wallet bringing banking to millions across Africa.",
    reach: "92,500 views",
    href: "https://x.com/SuperteamSG/status/1988909709043364209",
  },
  dada: {
    author: "Benjamin Dada",
    role: "Tech journalist",
    date: "8 Nov 2025",
    quote:
      "Fun fact: it took the eNaira 28 months to hit \u20a629.3B (~$18M). @cngn_co is doing that in 9 months.\nTwo things are driving growth: @BasedWestAfrica & fast-growing blockchain-native fintechs like @useazza",
    reach: "73,000 views",
    href: "https://x.com/DadaBen_/status/1987083357071515918",
  },
  "sophia-interview": {
    author: "Sophia Dew",
    role: "Interviewed the founder",
    date: "7 Nov 2025",
    quote:
      "interviewed the founder of @useazza, simplifying stablecoin payments via whatsapp\nlive in 4 countries, 9k+ users, and over $6m in volume... keep an eye on this project",
    reach: "70,000 views",
    href: "https://x.com/sophiadew/status/1986792434790211778",
  },
  kago: {
    author: "Eddie Kago",
    role: "On Jesse Pollak, who leads Base",
    date: "4 Sep 2025",
    quote:
      "Great shoutouts from @jessepollak to top payment products built on Base in Africa at the Magma Builder Summit\u2026\nIt was great to hear Jesse shoutout as key products making payments seamless in Kenya, and Nigeria:\n- Azza: @useazza",
    note: "Jesse Pollak replied with a salute.",
    reach: "7,150 views",
    href: "https://x.com/BasedKago/status/1963692556522279278",
  },
  sophia: {
    author: "Sophia Dew",
    role: "On X",
    date: "12 Nov 2025",
    quote: "truly one of my favorite wallets\neasy to use, fast to onboard, and normie friendly",
    reach: "39,000 views",
    href: "https://x.com/sophiadew/status/1988724433679237126",
  },
  caleb: {
    author: "@calebtwting",
    role: "Azza user",
    date: "2 Dec 2026",
    quote: "switch to @useazza, do all trx on WhatsApp, fast too, I promise",
    reach: "590 views",
    href: "https://x.com/calebtwting/status/2128051909898711467",
  },

};

export const postsOf = (ids = []) => ids.map((id) => POSTS[id] && { id, ...POSTS[id] }).filter(Boolean);
