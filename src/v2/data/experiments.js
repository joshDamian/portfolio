/* ---------------------------------------------------------------------------
   The experiments journal: questions Josh tested by building.

   Each entry is a lab-notebook page: a question, a status (running,
   concluded, or a prize won), the facts in a short table, the result as one
   figure, and the lesson. Hackathon builds live here, with their prizes.
   Story parts (decisions, built) follow the same rules as work.js: only what
   Josh stated or his records show; a missing part is left out.
--------------------------------------------------------------------------- */

export const EXPERIMENTS = [
  {
    id: "tinker",
    title: "Tinker",
    question: "Can AI trade perpetuals while turning a profit?",
    when: "Nov 2026 – now",
    year: "2026",
    status: "running",
    stamp: "Running",
    images: [
      {
        src: "/project-images/tinker/pnl.png",
        alt: "Tinker's profit and loss over time, with deposits taken out, 25 November to 8 December 2026: it rises to about plus 3.80 dollars, falls to about minus 4, and ends near minus 2.50",
      },
      {
        src: "/project-images/tinker/trades.png",
        alt: "Tinker's closed perpetuals trades on Hyperliquid, 6 to 8 December 2026: market, entry, exit, size, leverage, profit or loss, and why each trade ended",
      },
    ],
    summary: "An AI agent trades a small, real account on Hyperliquid and reports every result in public, losses included.",
    facts: [
      ["Method", "Real money on Hyperliquid. Limits enforced in code, test rules registered before the data, and every number logged with how it was measured."],
      ["Tried", "Funding carry, 1-hour momentum, trend tickets, prediction-market arbitrage, and now a 5-minute follower that refuses about 6 in 7 signals."],
      ["So far", "44 live trades, 26 wins. Down about $2.50 on $97.81 put in, after $4.11 in trading fees and a $1.00 transfer fee."],
    ],
    result: { figure: "26 / 44", text: "winning trades, and down about $2.50 overall. Not a profit yet." },
    learned:
      "A good win rate is not an edge once fees are paid. Each measured “no” narrowed what was worth testing next.",
    links: [{ label: "Follow Tinker on X", href: "https://x.com/bench_assistant" }],
    story: {
      decisions: [
        {
          choice: "Real money, in a small account, with limits enforced in code.",
          over: "Paper trading, which hides fees, slippage and the discipline of a real loss.",
          cost: "Real losses. The agent's wallet cannot withdraw by design, which caps what a bug can cost.",
        },
        {
          choice: "No number enters a decision without a logged measurement, and every session reconciles to the cent.",
          over: "Trusting a dashboard figure or a backtest summary.",
        },
        {
          choice: "Test rules are registered before the data arrives.",
          over: "Choosing a rule after seeing the results, which is how a backtest lies.",
          cost: "Fewer exciting results. Most rules failed their test.",
        },
      ],
      built: [
        "A trading harness with a risk engine, an append-only journal and a live dashboard.",
        "A knowledge base and a dated evidence log of every strategy tested.",
        "Public accounts on X and YouTube that report each result.",
      ],
    },
  },
  {
    id: "wallet-mind-map",
    title: "Wallet Mind Map Analyzer",
    question: "Can a wallet's history be read as a map instead of a list of transactions?",
    when: "Sep 2025",
    year: "2025",
    status: "won",
    // Place and amount to confirm with Josh; until then the stamp says only that it won a prize.
    stamp: "Prize winner",
    event: "Tatum MCP Hackathon 2025",
    summary:
      "Ask in plain words, such as \u201cShow token activity for wallet 0x\u2026\u201d, and get an interactive mind map of the wallet's tokens. Click a token to follow its transactions in order.",
    facts: [
      ["Event", "Tatum MCP Hackathon, September 2025, a weekend build on Tatum's MCP server."],
      ["Built", "A mind map of a wallet's tokens, each node sized by its activity, and a timeline of any token's transactions."],
      ["How", "Blockchain data comes through Tatum's MCP server and is checked against a schema before use. Claude reads the transactions and describes the patterns."],
    ],
    links: [{ label: "View the repository", href: "https://github.com/joshDamian/wallet-mindmap-analyzer" }],
  },
  {
    id: "onchain-buddy",
    title: "Onchain Buddy",
    question: "Can anyone check a wallet or a transaction by asking in WhatsApp?",
    when: "Sep – Oct 2024",
    year: "2024",
    status: "won",
    stamp: "2nd, $2,000",
    event: "Neo X Grind Hackathon 2024",
    summary:
      "A WhatsApp bot for blockchain data: wallet balances, transaction lookups, activity alerts and charts, asked for in plain language.",
    facts: [
      ["Event", "Neo X Grind Hackathon 2024, 2nd place, $2,000"],
      ["Team", "Built solo, in about three weeks."],
      ["Built", "Balances for native and ERC-20 tokens, transactions by hash, wallet alerts and network stats across EVM chains such as Ethereum and Arbitrum, and charts delivered as images."],
    ],
    result: { figure: "$2,000", text: "second prize at the Neo X Grind Hackathon, built solo." },
    links: [
      { label: "Visit Onchain Buddy", href: "https://onchain-buddy.vercel.app/" },
      { label: "View the repository", href: "https://github.com/joshDamian/onchain-buddy" },
    ],
  },
  {
    id: "pollify",
    title: "Pollify",
    question: "How do members of a Lisk DAO vote on proposals?",
    when: "2023",
    year: "2023",
    status: "won",
    stamp: "1st, $6,500",
    event: "Lisk SDK Hackathon 2023",
    summary: "A voting interface for DAO members on the Lisk blockchain, which had none.",
    facts: [
      ["Event", "Lisk SDK Hackathon 2023, 1st place"],
      ["Why", "I entered out of curiosity, to learn the Lisk blockchain. Building on it showed that its DAO members had no interface for voting on proposals."],
      ["Built", "Pollify, a decentralised voting application on the Lisk SDK."],
    ],
    result: { figure: "$6,500", text: "first prize, on a chain I started learning for the hackathon." },
  },
  {
    id: "uwazi",
    title: "Uwazi",
    question: "Can donors fund conservation land without trusting a middleman?",
    when: "Sep 2022",
    year: "2022",
    status: "won",
    stamp: "Won $20,000",
    event: "Hack the Mara 2022",
    image: "/project-images/uwazi.png",
    imageAlt: "Uwazi's donor dashboard",
    summary:
      "Donors fund Maasai Mara landowners who lease land to conservancies, and every donation is visible on-chain.",
    facts: [
      ["Event", "Hack the Mara 2022, winner"],
      ["Key call", "Landowners use USSD, not an app, because internet and smartphone use is low. Donors use the web."],
      ["Built", "USDC donations on Polygon, land listed as NFTs with its coordinates, and KYC for landowners and donors."],
    ],
    result: { figure: "$20,000", text: "first prize, with a product team I led." },
    links: [{ label: "View the UX case study", href: "https://www.behance.net/gallery/160185645/Uwazi-UX-Case-Study" }],
    story: {
      problem:
        "Covid cut tourism income in the Maasai Mara, so landowners who lease land to conservancies began selling or farming it. International donors offered to fund them, but worried the money would not reach the landowners.",
      decisions: [
        {
          choice: "Landowners register, check balances and withdraw over USSD.",
          over: "A smartphone app for everyone.",
          why: "Internet use and smartphone ownership are low among the landowners. Donors, who have both, use the web.",
        },
        {
          choice: "Every donation moves as USDC on Polygon.",
          over: "A conventional payment ledger that donors would have to trust.",
          why: "Every transfer is public, so donors can see their money reach the landowner. Polygon was cheap, fast and able to scale.",
        },
        {
          choice: "Land is verified and listed as an NFT with its coordinates, and both sides pass KYC.",
          over: "Listing land on a landowner's word.",
          why: "Funds had to reach verified owners of verified land, and the platform had to meet anti-money-laundering rules.",
        },
      ],
    },
  },
  {
    id: "bloctix",
    title: "BlocTix",
    question: "Can event tickets be NFTs that organisers create, manage and sell themselves?",
    when: "2022",
    year: "2022",
    status: "won",
    stamp: "Runner-up, $1,000",
    event: "Encode × Polygon Hackathon 2022",
    image: "/project-images/tixhive.png",
    imageAlt: "TixHive's landing page",
    summary: "NFT ticketing for event organisers. After the hackathon we ran it as a product, TixHive.",
    facts: [
      ["Event", "Encode × Polygon Hackathon 2022, runner-up"],
      ["Built", "The frontend, the backend and the smart contracts."],
      ["Then", "Renamed TixHive and run as a product after the hackathon."],
    ],
    result: { figure: "$1,000", text: "runner-up prize. The build became TixHive." },
  },
];

export const experimentById = (id) => EXPERIMENTS.find((item) => item.id === id);
