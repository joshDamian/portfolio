# Content research for the portfolio

Gathered 2026-12-08 from Josh's answers (`portfolio-answers.md`), his repos, the research folder, Google Docs he linked, and public posts. Every item says where it came from. Nothing here is published until it goes through `src/v2/data/`.

## Azza (the incentives spec stays private)

Hard decisions from Josh's own commits in `Azza-whatsapp-bot`:

1. **Payout routing as data, with fallbacks.** Providers are scored on health, cost and speed. Business ordering, such as "prefer Redbiller, then PalmPay, then SafeHaven for NGN", lives in a `routing_policies` table, not in code. Each routing decision stores why the other providers were rejected (commits of 2026-03-25 and 2026-03-27). Fallbacks: SafeHaven when the Redbiller NGN onramp fails, and manual KES and ZAR providers. This applies the Shiga lesson about not depending on one provider.
2. **A web fallback when WhatsApp cannot send** (2026-06-15). azza-web is a browser chat: phone number plus transaction PIN (bcrypt, rate-limited), a JWT session, a WebSocket per phone. Every bot-side change is additive and behind a feature flag.
3. **The AI is never trusted with money data** (2026-05-04). The fallback model once invented a wallet address for a user who asked in loose phrasing, and the user sent funds to it. Fix: the prompt forbids the model from producing any user data, and "wallet address" phrasings are routed before the model sees them. **Ask Josh before publishing this incident.**
4. **Duplicate wallet race** (2026-06-16). Up to 5 concurrent callers could each create an address. Fix: a Redis lock per user and network, a synchronous database write before the lock is released, and `onConflictDoNothing` as a final net.
5. **AI calls capped at 10 seconds and one retry** (2026-11-09), so a stalled provider cannot hold a WhatsApp reply open for minutes.
6. **Webhooks over polling** for withdrawal notifications (2026-02-26).
7. Moved the whole data layer from Xata to Drizzle in about a week (2026-02-23 to 2026-02-27).

Public receipts on X (search "useazza", 2026-12-08):

- Afriflux, an independent data account, 2026-12-04, 4,700 views: "₦2.15bn ($1.58M) of cNGN was deposited into @useazza wallets in the first three days of December. That is 2.1x Azza's best full month (September 2026, $764K)." https://x.com/Afriflux_XYZ/status/2128866925111648742
- Afriflux, 2026-12-08: "Azza took 70% of all African stablecoin deposits at the venues we track this year, $3.42M between 1 Jan and 6 Dec, all of it in cNGN." https://x.com/Afriflux_XYZ/status/2130240985221173754
- The Sweep (via @rogueboykillua), 2026-12-07: Azza recorded its largest week in the last 99 weeks. https://x.com/rogueboykillua/status/2129854117174452422
- @sophiadew, 2025-11-12, 39K views: "truly one of my favorite wallets, easy to use, fast to onboard, and normie friendly". https://x.com/sophiadew/status/1988724433679237126
- @Tonyyofficial24, 2026-12-03: "I have been using @useazza for my p2p transaction... Great product ngl (seeing I didn't have to leave WhatsApp to p2p my money)." https://x.com/Tonyyofficial24/status/2128595091950289395
- @calebtwting, 2026-12-02: "switch to @useazza, do all trx on WhatsApp, fast too, I promise". https://x.com/calebtwting/status/2128051909898711467
- @lucylovelyn, 2026-04-23: "As a content creator, I live online… but WhatsApp is still home. So being able to send, spend & convert crypto right inside WhatsApp? Yeah… that changed things." https://x.com/lucylovelyn/status/2047388319596904707
- Superteam Singapore, 2025-11-13, 92K views: feature on Azza and its founder at the Ignition demo day. https://x.com/SuperteamSG/status/1988909709043364209

## Shiga (from Josh, plus his design doc)

- More than $50M a month through the desk when the project was commissioned (Shiga's own reports). Before: a manual OTC desk run over WhatsApp. Aims: 24/7 availability, better records, less time per trade, fewer errors.
- Decisions: self-custody MPC wallets with social login (Magic) over a custodial service, which cost some speed and needed gasless transactions on several chains. Chains prioritised from Shiga's own traffic, with BTC left to the OTC desk because its trades are large. Steered the client away from a poorly documented ramp provider; conforming the core to one provider's behaviour became the long-run bottleneck.
- Design doc "Multichain Wallet Manager using Magic SDK": one network-aware Magic client per chain (a single client cannot serve two chains), a shared adapter interface for every wallet action, and a singleton wallet manager. It runs client-side only, because the MPC wallet is authorised in the browser.
- Would do differently: a provider-agnostic FX core that owns rates, currencies, a provider registry, wallets and security, with contracts that every provider integration must meet.

## GlobaChain (now Zynta, same owners)

- Self-reported $40M all-time volume (Stellar Community Fund), probably the first year as an OTC desk, around when the work was commissioned.

## Mintero (name Seso only)

- The proof of concept showed that Seso could run a platform issuing RWA-backed tokens that represent shares in a property-backed investment vehicle, that the assets could be securitised, and that existing RWA tokenization standards work with regulators.
- Seso scale as of 2021: $15M in property sales, a $600K pre-seed (June 2021) from Kepple Africa Ventures, Rising Tide Africa and Moabi Group.

## African Valuables Collective

- About $100K in NFT sales in 2022 (Josh). The token-gated piece was a private, holder-only EP with LeriQ and Bnxn.
- avc-dapp: the Rough Diamond genesis collection had 3,333 NFTs in 13 variations on Polygon. The pre-sale on 12 Aug 2022 sold out. Holding one unlocked three exclusive songs with Bnxn, Tomi Thomas and LeriQ. The gate is an ERC-721 `balanceOf > 0` check in the dApp.
- avc_contracts: a sale contract with an allowlist, a per-address mint limit, a re-entrancy guard and owner withdrawal.

## Plotpeer (Blocverse client, proof of concept)

- plotpeer-dapp: a token factory issues one token per property from a shared token template, with a default token controller (for transfer compliance), an admin and a treasury. Investor KYC through Shufti Pro with a webhook. A Safe treasury. Magic social-login wallets.

## Hackathons, now experiments

- Uwazi, Hack the Mara 2022, winner, $20,000. Proposal: funds from donors reach Maasai Mara landowners who lease land to conservancies. USSD for landowners (low internet and smartphone use), the web for donors, USDC on Polygon so every donation is public, land listed as NFTs with geo-coordinates, KYC on both sides.
- Pollify, Lisk SDK Hackathon 2023, 1st place, $6,500. Entered out of curiosity, to learn Lisk. Lisk had no interface for DAO members to vote on proposals.
- BlocTix, Encode × Polygon 2022, runner-up, $1,000. Renamed TixHive and run as a product after the win.
- Onchain Buddy, Neo X Grind 2024, 2nd place, about $2,500 (check the CV), solo. A WhatsApp bot for wallet balances, transaction lookups, activity alerts and chart images, with LLM chat. https://onchain-buddy.vercel.app/ and https://github.com/joshDamian/onchain-buddy

## Tinker (question: can AI trade perpetuals while turning a profit?)

From `research/trading` state and journals, 2026-12-08:

- Program history: Nov 17, $15 start; a funding-carry hedge unwound after 40 minutes. Nov 17 to 20, the 1-hour EMA momentum sleeve: 8 live trades, −$2.81, then measured on 7 months of candles (−0.081% per trade over 394 trades) and halted. Nov 20 to 21, trend "tickets": measured, no edge. Nov 21 to 22, Polymarket pair arbitrage (empty), basket gaps (worth cents), and two funding tests (both failed). Nov 22 to 23, learning trades with a written thesis (HYPE short, −0.53, the thesis was wrong). From Nov 24, the "stream" program: it follows 5-minute moves on volume across the top 20 perps, with a stop, a target and a 60-minute time stop.
- Stream: 405 signals, 346 refused, 44 trades closed, 26 wins and 18 losses. About −$1.5 net after $4.11 in fees, once the logged correction to trade 17 is applied. Roughly break-even.
- Capital in by Dec 1: $47.41. Equity before today's deposit: $41.74.
- **Dashboard bug:** about $53.55 arrived around 18:00 UTC today with no trade open. `state/deposits.json` does not list it, so the owner page shows +$47.88 (+101%), which is wrong. Add the deposit to the file.
- Shadow book ($500 paper twin): 22 closed, 23% win rate, −7.27%, against BTC hold at about −24%.
