// Optional narrative sections for the shared case-study template.
// Only include statements supported by the project record or owner-confirmed facts.
export const CASE_STUDIES = {
  bench: {
    context: {
      eyebrow: "The problem",
      title: "Work should not be tied to one provider or one machine.",
      body: "My AI-assisted development work was becoming dependent on a single provider and laptop. Usage limits or outages could stop progress, and work stayed on the machine I had started it on.",
    },
    contribution: {
      eyebrow: "My contribution",
      title: "A workbench for persistent, reviewable agent work.",
      body: "I designed and built Bench as a server-controlled workbench. Tasks, sessions, branches and context persist across providers, while the same work can be opened from a Mac, phone or tablet.",
    },
    approach: {
      eyebrow: "Technical approach",
      title: "One server, several native and web clients.",
      body: "The server is written in Go. The Mac and Android applications are native, while the web client uses Preact and htm. Bench drives Claude Code sessions through the Agent SDK stream-json protocol and coordinates work, git and browser access from the server.",
    },
    evidence: {
      eyebrow: "What you can inspect",
      title: "The product in use",
      body: "The demo, architecture diagrams and selected screens show device control, task review, approvals and the underlying system structure.",
    },
  },
  "globachain-merchant": {
    context: {
      eyebrow: "The product",
      title: "Let businesses accept cryptocurrency payments.",
      body: "GlobaChain's merchant payment gateway gives businesses a way to accept payments in crypto.",
    },
    contribution: {
      eyebrow: "My contribution",
      title: "I led the gateway development.",
      body: "My recorded contribution was leading development of the merchant payment gateway. The screens below provide the available product evidence.",
    },
  },
  "shiga-digital": {
    context: {
      eyebrow: "The product",
      title: "A non-custodial wallet with fiat on- and off-ramps.",
      body: "Shiga Digital was built around helping people buy, sell and hold crypto through a non-custodial wallet.",
    },
    contribution: {
      eyebrow: "My contribution",
      title: "Frontend, wallet integration and backend.",
      body: "I built the frontend, integrated the wallet and implemented the backend. The gallery documents the available wallet and funding flows.",
    },
  },
  plotpeer: {
    context: {
      eyebrow: "The product",
      title: "A marketplace for tokenised real estate.",
      body: "Plotpeer explored a marketplace where people could invest in tokenised real estate.",
    },
    contribution: {
      eyebrow: "My contribution",
      title: "Development lead across the product and smart contracts.",
      body: "I led development of the marketplace and wrote its frontend and smart-contract standards. The screens below show the marketplace, property purchase and wallet-funding experience.",
    },
  },
};
