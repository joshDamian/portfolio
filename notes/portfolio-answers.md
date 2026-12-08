# Portfolio answers

Saved 2026-12-08T19:48:43.402Z.

## Shiga

- **Monthly volume:** $50M+ monthly
- **Monthly volume (period):** as of when the project was commissioned
- **Monthly volume (source):** Shiga's own reports
- **Before:** They ran a manual OTC desk over Whatsapp
- **Change:** The automation was aimed at 24/7 availability, better record keeping, Reducing the time per trade, errors.
- **Decisions:** Hard decisions:
  - deciding between a self-custody and a custodial wallet service. Went with a self-custody wallet powered by a social-login MPC-based wallet (Magic then), trade-offs were a fraction of speed and a more predictable transaction chain for offramps (vs. if it was custodial, also had to introduce gasless transaction support, across different chains). 
  - deciding the right direction for multi-chain support, and what chains to prioritize. 
  Decision: We looked at the existing data Shiga digital had and prioritized based on their current demand/traffic. Rejected chains that were expensive to run with the model we designed but had potential volume. for instance, BTC. They could still take BTC trades via the OTC desk, considering that most of the BTC volume they handle aren't micro transactions anyways.
  - Scouting the right/reliable provider partnerships; The client insisted on a shaky, sparsely documented ramp provider that had existing partnerships with, however we had to point them in the direction of a better option. Beyond this, the mechanism for the third party provider integration was a hard decision because we had to make key parts of the internal system conform to the provider's behavior, which was a bottleneck in the long run. 
  
  https://docs.google.com/document/d/1AFejQ-B_7lezJu3_rh0sDSgzxoMWh6a94Fplh3GjRRU/edit?usp=sharing
- **Differently:** Design a provider agnostic integration layer, where the main system is grounded as an FX system that can plug in multiple providers with extensive routing algorithms and provider management system. Thus reliability isn't dependent on 1 provider, nor core system behavior dependent on one third party. 
  
  The FX system owns key components like rates, currency support, a provider registry, wallet system, security. Then defines contracts that third-party integrations need to conform to, to fit within the system.

## GlobaChain

- **Zynta:** Yes, same stuff, with a new direction and new product offerings
- **Volume:** The self-reported volume was likely within their first operational year as an OTC desk.
- **Volume (period):** When the project was commissioned
- **Volume (source):** Their own records
- **Merchants (period):** When the project was commissioned and built
- **Merchants (source):** Their own records

## Mintero

- **Public:** Name Seso only
- **Proved:** The prove of concept proved that they could operate a platform that allowed creating RWA-backed tokens that investors could purchase to represent shares in an investment vehicle backed by a real estate property's value. It also proved that it was possible to securitize the assets and that existing RWA tokenization standards work well with regulators.
- **Seso scale (period):** As of 2021
- **Seso scale:** $15 million in property sales, Seso Global has raised $600K in disclosed funding across 1 funding deal. The latest was announced on 16 June 2021 (Pre-seed). Its investors include Kepple Africa Ventures, Rising Tide Africa and Moabi Group.

## African Valuables Collective

- **Acts:** Leriq (listed on the public website), Buju Bnxn
- **NFT sales:** Pegged NFT sales at around, $100k, the piece of art token-gated were a private, token-holder access only EP with Leriq and Buju (Bnxn)
- **NFT sales (period):** 2022
- **Decisions:** You can checkout how the token-gating worked here:
  https://github.com/Blocverse01/avc_contracts/tree/main
  https://github.com/Blocverse01/avc-dapp

## Plotpeer

- **Owner:** Blocverse client
- **Standard:** I honestly don't remember, but here's the repo, see if you can pick out anything worth highlighting: https://github.com/Blocverse01/plotpeer-dapp
- **Scale:** It was proof of concept to be honest, I think they also needed it for research and validation

## Other client and early work

- **Keep:** TixHive | SolSmurfs

## Azza

- **Whose decisions:** Mine
- **Spec public:** No
- **Story:** Should I show you receipts, like a tweet or something?
- **User outcome:** IMO, Azza has better hard decisions to show than the incentives spec. Can you look through my actual commit history and identify such cases?

## Experiments: hackathons

- **Uwazi:** Mara hackathon details and requirements: https://zindi.world/competitions/hack-the-mara-hackathon-challenge.
  
  Project proposal: https://docs.google.com/document/d/1ZV-RTVFt5ctnkfTYO6DDKbc--njEsleU28NWo0C52JI/edit?usp=sharing
- **Pollify:** $6500
  I honestly participated out of curiosity and to learn about the Lisk Blockchain.. For the project itself, I thought of idea because I realized that the Lisk blockchain had no existing interface for DAO members within the blockchain network to participate in voting on proposal.
- **BlocTix:** BlocTix was what was built and submitted for the hackathon, it was rebranded to TixHive (the product that we tried to operate/run after winning the hackathon). 
  Hackathon prize was $1000.
- **Onchain Buddy:** Onchain Buddy's prize money was $2,500 I think... What's in the CV should be accurate. 
  
  https://onchain-buddy.vercel.app/
  
  About it:
  Onchain Buddy is a WhatsApp-based chatbot that provides real-time blockchain data and notifications for developers, researchers, and enthusiasts. Users can query wallet balances (both native tokens and ERC-20), track transaction details by hash, subscribe to wallet activity notifications, and retrieve essential network statistics across EVM-based chains like Ethereum and Arbitrum. The bot also offers customizable visual analytics, generating charts and dashboards based on on-chain activity, which are delivered as shareable images. Powered by LLM integration, it enables natural language interaction for seamless user experience.
  
  https://github.com/joshDamian/onchain-buddy

## Experiments: research

- **Show:** Tinker trading
- **Losses:** Yes
- **Others:** The experiment logs is slightly outdated and might not truly reflect the information we should be passing across, I'd advice you do this, check the live trading journal, do an actual computation of the signals gathered, taken, wins and losses (basically P&L). Document how the trading philosophy and strategy has shifted over time, with the outcomes so far. 
  Set the question as a something grounded around "Can AI trade perptuals, while turning over profit?"

## Home page

- **Hero figures:** Keep: Azza users, Azza volume, Blocverse 70%
