// Dated research observations. The November 5 review supersedes selected
// claims with primary evidence; historical material retains its earlier dates.
// Incompatible observations are not merged into ranges or growth series.
//
// Date discipline, three separate kinds that must never be merged:
//   * RESEARCH_REVIEWED is when this edition's research record was reconciled.
//     It is a publication date, not a measurement date.
//   * MEASURE_AS_OF carries each headline measure's own as-of date, because
//     they are not the same date and a single dataset-wide date would imply
//     they were.
//   * HISTORICAL_DATASETS are event-dated series (the depeg cases), whose
//     dates are the events themselves and which no review pass re-dates.
// The five highest-stakes claims (Treasury-holder ranking, GENIUS Act
// effective-date mechanics, SVB/USDC low, UST collapse figure, Aug 2026 supply
// contraction) were verified against primary sources on 2026-09-08 and
// re-verified on 2026-09-21; the 2026-10-02 reconciliation pass corrected
// contradicted claims without restarting the research passes. See the
// `verifiedClaims` export and the methodology note in the footer.

export const AS_OF = '2026-09-26';          // legacy historical-case dataset review date
export const RESEARCH_REVIEWED = "2026-11-29";
export const MEASURE_AS_OF = {
  "totalMarketCap": "2026-11-29, 10:17 UTC retrieval. $282.68B summed over the 358 peggedUSD rows of DefiLlama's 470-row table, which includes non-USD and fund tokens, not only the five dashboard coins. CoinGecko's stablecoin category on the same day is $286.64B over 314 coins; after removing Sky's system-total row and non-USD pegs it is $282.24B, which is -0.16 percent and not the tolerance usually quoted.",
  "usd1Print": "2026-11-28, venue print 0.9400 against USDT and 0.9389 against USDC on Binance; CoinDesk and Bloomberg both quoted 94 cents, so the index agreed with the venue and CoinMarketCap was the higher one",
  "skyUsdsEvent": "2026-11-19 to 2026-11-21, supply event not a depeg: supply -39 percent to $3.21B, peg 0.9998 read at 2026-11-20 05:16 UTC",
  "totalMarketCapSeries": "2026-09-26",
  "treasuryHolderRanking": "TIC September 2026, released 2026-11-18, every sovereign row on that one basis; issuer rows carry their own attestation dates and are not comparable", "oiraPending": "OIRA under-review report, run date 2026-11-29: FinCEN 1506-AB73 and FDIC 3064-AG19 are both final rules received 2026-11-18, neither published", "buidlBound": "2026-11-29: all nine chains read directly, totalSupply 1,307,960,348.07 tokens at the $1.0000 target NAV, or $1.308B. CoinGecko aggregates the same fund at $1.547B, 18 percent higher and unexplained. No issuer AUM is published",
  "tetherReserveExposure": "2026-09-30",
  "openUsdReserveSnapshot": "2026-11-18 retrieval; component reconciliation UNRESOLVED. The 2026-11-05 16:00 UTC panel is a prior observation.",
  "circleDistributionCosts": "2026-09-30, quarter ended",
  "x402CumulativeTotal": "2026-10-01",
  "x402ScanPanel": "2026-11-29 under the site Past 30 Days control: 8M transactions, $2.07M, 41.72K buyers, 14K sellers. The panel is scoped by a bucket selector (All Time, 24h, 7d, 15d, 30d), not a cumulative counter, so older readings under other buckets are not one series",
  "x402CounterFrozen": "Historical October observation only; current counter status UNRESOLVED",
  "x402AgenticShare": "2026-09-09",
  "x402SolanaShare": "2026-08-22 to 2026-09-19",
  "x402FiveChainMonth": "August 2026",
  "x402WashAdjusted": "2026-04-21",
  "tokenizedRwaReported": "early July 2026",
  "tokenizedRwaTransferActivity": "2026-07-02",
  "tokenizedRwaLandingPage": "2026-05-31",
  "kansasCityFedBulletin": "2025-08-08, updated 2026-09-22",
  "geniusCommencement": "OCC final rule announced 2026-10-21; effective 2027-01-18 per OCC",
  "stablecoinPaymentsShare": "2025 data, BCG January 2026 paper; separate Allium Jan-Sep 2026 estimates",
  "circleReserveSnapshot": "2026-09-30 23:59 UTC",
  "alliumAgentPayments": "Q3 2026; report revised 2026-10-19"
};
export const HISTORICAL_DATASETS = {
  "depegs": "Events dated May 2022, March 2023 and October 2025. Each case carries its own event and price date; a review pass does not re-date a historical event.",
  "marketCapHistory": "Year-end marks 2017 to 2025 from one aggregator series, plus a dated 2026 observation. The 2026 point is not a year-end mark.",
  "regulationTable": "Per-jurisdiction status dates, carried per row.",
  "recoveryTable": "Legal recovery paths reviewed 2026-10-18; US rulemaking and Singapore consultation status rechecked 2026-11-05. Other legal details retain their earlier review."
};

// Hub build marker rendered in the footer freshness badge. Derived from
// package.json at build time via vite.config.research.mjs (__HUB_BUILD__), so
// it can never drift out of sync with the app version the way a hand-edited
// literal did. The fallback is the dev-server case, where no define runs.
export const HUB_BUILD = typeof __HUB_BUILD__ === 'string' ? __HUB_BUILD__ : 'dev';

// --- manually-verified claims (see the methodology note in the footer) ---------
export const verifiedClaims = [
  {"id": "treasury-ranking", "claim": "Sovereign holdings and issuer exposure are different observations on different bases", "resolution": "The sovereign rows are the September 2026 TIC major-foreign-holders table, released 2026-11-18, which is the latest month published at this review: Japan $1,063.1B, United Kingdom $985.8B, China $563.9B, Belgium $507.9B, Cayman $486.8B, against $9,241.2B in total. TIC attributes holdings by custodian country, so this ranks sovereigns and custodial centres, never issuers. Tether separately reports $132.4B of direct and indirect Treasury exposure at 2026-09-30, of which $122.84B is outright bills and $9.52B overnight repo, and $7.18B of term repo sits outside that line. It is a gross issuer exposure, not net new demand, and it is not comparable with a sovereign row. An issuer-to-sovereign comparison remains UNRESOLVED.", "sources": [{"label": "US Treasury TIC - Major Foreign Holders, September 2026", "url": "https://ticdata.treasury.gov/resource-center/data-chart-center/tic/Documents/slt_table5.txt"}, {"label": "Tether transparency / reserves attestation", "url": "https://tether.to/en/transparency/"}, {"label": "Circle reserve report", "url": "https://www.circle.com/en/transparency"}, {"label": "Tether Q3 2026 issuer release, reserves as of September 30", "url": "https://tether.io/news/tether-generates-1-5-billion-in-q3-net-operating-profit-as-reserve-buffer-doubles-to-almost-8-billion/"}]},
  {"id": "genius-effective-date", "claim": "GENIUS OCC final rule and stated effective date", "resolution": "OCC Bulletin 2026-50, published 2026-10-21, announces a final GENIUS rule and states 2027-01-18 as the effective date of both its rule and the Act. This supersedes the earlier no-final-rule-verified finding. The same bulletin was re-read on 2026-11-18 and still states that effective date. BSA, AML and sanctions rules are addressed separately. This is an OCC-jurisdiction rule, not evidence every agency rule is complete or every duty applies on 2026-11-18. Section 3(b)(1) retains its separate offer-and-sale timing.", "sources": [{"label": "OCC Bulletin 2026-50, final rule, October 21, 2026", "url": "https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-50.html"}, {"label": "GENIUS Act enacted text, Sec. 20 (12 U.S.C. 5901 note)", "url": "https://www.congress.gov/bill/119th-congress/senate-bill/1582/text"}]},
  {"id": "holder-recovery-waterfall", "claim": "Stablecoin holder recovery after issuer insolvency in Singapore, Hong Kong, the EU and the US", "resolution": "As of 2026-10-18: Hong Kong has an effective Ordinance (2025-08-01) whose Schedule 2 s 6(4) gives holders a right to direct disposal of the segregated reserve pool pro rata, with an unsecured claim for any shortfall; the HKMA requires an effective trust and an independent legal opinion. The EU treats USD payment stablecoins as e-money tokens under MiCA Title IV (applies 2024-06-30): a statutory claim against the issuer, redemption at par at any time, and funds safeguarded under EMD Article 7, but no Title IV no-recourse or priority rule. Update reviewed 2026-11-05: OCC announced its final GENIUS rule on 2026-10-21 and states the Act and rule are effective 2027-01-18. Singapore is proposed only: P015-2026 closed 2026-10-16; no outcome was established in the 2026-11-05 retrieval, and the draft Bill delegates insolvency safeguarding to regulations. No realized fiat-reserve-backed stablecoin issuer insolvency in these four jurisdictions was found. Terraform Labs (UST) is a realized issuer insolvency with an impaired crypto-loss class, but it was algorithmic and had no reserve pool, so it does not test the reserve-pool path. The USDC/SVB event was a reserve-custodian failure, not an issuer insolvency. The absence of a case is UNRESOLVED, not proof that the paths work.", "sources": [{"label": "HK e-Legislation - Cap. 656 Stablecoins Ordinance", "url": "https://www.elegislation.gov.hk/hk/cap656"}, {"label": "HKMA - Guideline on Supervision of Licensed Stablecoin Issuers (Aug 2025)", "url": "https://www.hkma.gov.hk/media/eng/doc/key-functions/ifc/stablecoin-issuers/Guideline_on_supervision_of_licensed_stablecoin_issuers_eng.pdf"}, {"label": "ESMA - MiCA Article 49, issuance and redeemability of e-money tokens", "url": "https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-49-issuance-and-redeemability-e"}, {"label": "ESMA - MiCA Article 54, investment of funds received for e-money tokens", "url": "https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-54-investment-funds-received"}, {"label": "Directive 2009/110/EC Article 7, safeguarding requirements", "url": "https://www.legislation.gov.uk/eudr/2009/110/article/7"}, {"label": "Public Law 119-27, GENIUS Act, Section 11 and Section 20", "url": "https://www.congress.gov/119/plaws/publ27/PLAW-119publ27.pdf"}, {"label": "MAS - Consultation P015-2026, proposed amendments for stablecoin regulation", "url": "https://www.mas.gov.sg/publications/consultations/2026/consultation-on-proposed-amendments-to-the-payment-services-act-for-stablecoin-regulation"}, {"label": "OCC final rule update, October 21, 2026", "url": "https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-50.html"}]},
  {"id": "svb-usdc-low", "claim": "SVB / USDC low", "resolution": "USDC's secondary-market low was $0.8789 on the morning of March 11, 2023, per CoinGecko Research; Curve and Uniswap traded near $0.88 and the 3pool near $0.87 (Galaxy Research), not below $0.82. Circle disclosed $3.3B (~8% of $40B reserves) stranded at Silicon Valley Bank. The peg recovered after the US government backstopped all SVB depositors.", "sources": [{"label": "CoinGecko Research - Stablecoin Supply Impacted by SVB", "url": "https://www.coingecko.com/research/publications/stablecoins-supply-svb-impact"}, {"label": "CNBC - USDC breaks dollar peg", "url": "https://www.cnbc.com/2023/03/11/stablecoin-usdc-breaks-dollar-peg-after-firm-reveals-it-has-3point3-billion-in-svb-exposure.html"}]},
  {"id": "ust-collapse", "claim": "UST / Terra collapse figure", "resolution": "UST's stablecoin supply peaked near $18B market cap before the depeg (Reuters, ScienceDirect); the combined UST + LUNA market-cap loss over the collapse was roughly $60B (CoinMarketCap data via Binance). The often-cited '$40B' is an ambiguous partial figure and is not used here unqualified.", "sources": [{"label": "ScienceDirect - Anatomy of a Stablecoin failure", "url": "https://www.sciencedirect.com/science/article/abs/pii/S1544612322005359"}, {"label": "Reuters - TerraUSD falls to 30 cents", "url": "https://www.reuters.com/technology/dollar-pegged-stablecoin-terrausd-falls-30-cents-2022-05-11/"}, {"label": "Binance - The Collapse of LUNA and UST", "url": "https://www.binance.com/en/square/post/22931497315953"}]},
  {"id": "aug-2026-contraction", "claim": "August 2026 stablecoin supply contraction", "resolution": "On August 2, 2026 stablecoin supply dropped roughly $15B within days (USDT fell from about $189B to $183B), the sharpest monthly contraction since the Terra collapse by some measures. Critically for learners, this was a redemption story, not a depeg: USDT and USDC continued trading within roughly 0.1% of $1 throughout. Supply shrinking is a volume story; depeg is a price story.", "sources": [{"label": "Bitsgap - Stablecoin supply vs depeg, 2026 data", "url": "https://bitsgap.com/blog/stablecoin-supply-a-leading-market-signal"}, {"label": "Stablecoin Beat - Total market capitalization series", "url": "https://stablecoinbeat.com/charts/market-cap"}, {"label": "DefiLlama - Stablecoins dashboard", "url": "https://defillama.com/stablecoins"}]},
  {"id": "kansascityfed-discrepancy", "claim": "Kansas City Fed conditional Treasury-demand example (source disagrees with itself; coefficient UNRESOLVED)", "resolution": "The publisher explains the change itself: the Bulletin, originally of 2025-08-08, was updated on 2026-09-22 to correct a calculation error in Treasury security holdings, and the corrected text puts the bank Treasury share at 8 percent. The corrected components are an extra $0.50 of Treasury holdings per dollar of stablecoin against a $0.08 reduction when a dollar leaves deposits, which is $0.42, while the stated net effect remains $0.30. No later errata exists on the publisher's site at this review. The defensible statement is therefore a range, $0.30 to $0.42 of gross Treasury holdings per dollar shifted, with the paper's own conclusion at $0.30, and the discrepancy is the publisher's, not a reader's. What survives both versions is the source's own hedge: if the sellers of the shifted funds sell Treasuries at the same rate issuers buy them, a larger stablecoin market has no net effect on Treasury demand, and households forgoing Treasury purchases would reduce it. Gross issuer Treasury holdings are not net new demand.", "sources": [{"label": "Kansas City Fed Economic Bulletin, HTML, corrected 2026-09-22", "url": "https://www.kansascityfed.org/research/economic-bulletin/stablecoins-could-increase-treasury-demand-but-only-by-reducing-demand-for-other-assets/"}, {"label": "Federal Reserve FEDS Note, Banks in the Age of Stablecoins (2025-12-17)", "url": "https://www.federalreserve.gov/econres/notes/feds-notes/banks-in-the-age-of-stablecoins-implications-for-deposits-credit-and-financial-intermediation-20251217.html"}]},
  {"id": "stablecoin-payments-share", "claim": "Adjusted transfers and classified payments use different definitions", "resolution": "BCG and Allium's January 2026 paper examines 2025: more than $62T gross transfers, $4.2T after removing non-economic activity, and separately $350B-$550B of classified goods-and-services payments between economically distinct parties. The $4.2T includes categories beyond payments and must not be called commerce. Rounded inputs give about 6.77% adjusted and 0.565%-0.887% classified payments against $62T. The payment estimate is a lower bound with off-chain exclusions; the residual is not proven non-payment activity. Separately, Allium's report revised 2026-10-19 estimates $97.9T raw, $2.4T adjusted and $482B classified payments for January-September 2026. Classification is inferred from behavior, not confirmed purpose; the different periods must not be merged.", "sources": [{"label": "BCG and Allium, January 2026 paper, 2025 data", "url": "https://www.bcg.com/assets/2026/white-paper-stablecoin-payments-truth-behind-numbers.pdf"}, {"label": "Allium Q3 2026 report, revised October 19", "url": "https://www.allium.so/reports/state-of-stablecoins-and-payments-q3-2026"}]},
  {"id": "open-usd-live", "claim": "Open USD (OUSD) is issuer-reported live, not announced-only (supply snapshot is not adoption)", "resolution": "Bridge identifies Bridge Building Inc. as OUSD issuer following its 2026-09-30 launch. OCC Decision 1365 grants Bridge National Trust Bank preliminary conditional approval dated 2026-02-12, not final permission to commence business; Bridge's retrieved release says the separate trust bank is not operational and does not issue OUSD. The reserve page retrieved 2026-11-18 reports 976,090,433 OUSD and $978,090,551 reserves. Displayed cash $130,237,826 plus Treasuries $845,862,610 sum to $976,100,436, leaving a $1,990,115 gap against the reserve headline. The November 5 16:00 UTC panel remains a prior unresolved observation, not this balance. Reconciliation is UNRESOLVED, not evidence of insolvency. Issuer supply is not payment volume or adoption. Partner rewards are not holder yield.", "sources": [{"label": "Open Standard, Open USD is live (2026-09-30)", "url": "https://joinopenstandard.com/blog/open-usd-is-live"}, {"label": "Bridge, OUSD issued by Bridge (2026-09-30)", "url": "https://www.bridge.xyz/blog/ousd-is-live-issued-by-bridge"}, {"label": "Bridge OUSD reserve panel, November 5, 2026 16:00 UTC; mismatch unresolved", "url": "https://reserves.bridge.xyz/ousd"}, {"label": "OCC Bridge preliminary conditional order, February 12, 2026", "url": "https://www.occ.gov/topics/charters-and-licensing/interpretations-and-actions/2026/cd1365.pdf"}]},
  {"id": "issuer-reserves-september-2026", "claim": "September 30 issuer reserve snapshots, not live market capitalizations", "resolution": "Tether reports assets $191,451,091,374, total liabilities $183,496,460,904 and excess $7,954,630,470 at 2026-09-30 23:59 UTC. Token liabilities are a separate $183,469,787,261. Its linked BDO reasonable-assurance report is limited to that reporting point and is not a full financial-statement audit. Circle's September report, dated 2026-10-26, gives 73,878,861,314 USDC in circulation and $73,956,687,701 reserve fair value at the same date/time. Circle's definition excludes allowed-but-unissued and access-denied tokens and pending Gateway burns. These issuer measures do not establish November 5 balances.", "sources": [{"label": "Tether Q3 2026 release", "url": "https://tether.io/news/tether-generates-1-5-billion-in-q3-net-operating-profit-as-reserve-buffer-doubles-to-almost-8-billion/"}, {"label": "Circle September 2026 reserve examination report", "url": "https://6778953.fs1.hubspotusercontent-na1.net/hubfs/6778953/USDCAttestationReports/2026/2026%20USDC_Examination%20Report%20September%2026.pdf"}]}
];

// --- Section 1: taxonomy scale (mid-2026, ranges per research files) -----
export const taxonomy = [
  {"id": "fiat-usd", "label": "Fiat-USD", "scale": "$260.4B", "asOf": "2026-11-29, fiat-backed", "examples": "USDT, USDC", "mechanism": "Full reserve in cash + short-term US Treasuries; redemption at par for approved institutions (retail exits through exchanges, not the issuer); arbitrage enforces the peg. The dominant case the dashboard tracks. Supply contracted ~$15B in Aug 2026 on redemptions while prices held within ~0.1% of $1.", "why": "Issuer reserves connect stablecoin redemptions with banks and short-term securities. Gross issuer holdings do not establish net new Treasury demand."},
  {"id": "fiat-non-usd", "label": "Fiat non-USD", "scale": "~$0.7-1.7B", "asOf": "2026-11-29, range reflects different definitions", "examples": "EURC, JPYC, XSGD", "mechanism": "Mechanically similar to USDT/USDC but referenced to EUR, JPY, GBP or SGD. MiCA daily caps apply to non-euro-currency EMTs, not euro-pegged tokens.", "why": "Infrastructure for a 24/7 on-chain FX market; different reference currencies create different regulatory and liquidity questions."},
  {"id": "commodity", "label": "Commodity-backed", "scale": "~$4.6B", "asOf": "2026-11-29, PAXG plus XAUT", "examples": "PAXG, XAUT, KAG", "mechanism": "Token = allocated physical gold in vaults (London, Switzerland). Price tracks gold spot, not $1. No peg-break risk in the dollar sense; takes on gold volatility and redemption friction.", "why": "Digitizes the oldest safe-haven asset; ~96% of the category is gold. Silver and oil remain economically marginal."},
  {"id": "crypto-synth", "label": "Crypto-collateralized / synthetic", "scale": "$21.7B", "asOf": "2026-11-29, crypto-backed peggedUSD rows", "examples": "USDS/DAI, USDe, LUSD", "mechanism": "Sky supports DAI and USDS through a mix of collateral and USDC conversion facilities. Ethena describes a dynamic USDe portfolio including basis trades, lending, tokenized assets and stablecoin rewards. These are issuer design descriptions retrieved 2026-11-05, not current allocation measurements.", "why": "Crypto collateral does not remove banks, stablecoins or counterparties from the dependency chain. Risks include contracts, liquidations, funding rates, custody and redemption access. Sources: Sky LitePSM documentation and Ethena documentation."},
  {"id": "algorithmic", "label": "Algorithmic", "scale": "$0.568B", "asOf": "2026-11-29, algorithmic peggedUSD rows; near zero as a share", "examples": "UST (dead), Frax v2 (re-collateralized)", "mechanism": "No direct backing; a sister token absorbs sell pressure via mint/burn. UST May 2022 is the case study: the death spiral erased ~$60B combined in roughly a week.", "why": "Banned or excluded from regulated payment-stablecoin status everywhere (MiCA, GENIUS, HK, UAE). A cautionary tale, not a live design."},
  {"id": "rwa", "label": "RWA / tokenized funds", "scale": "~$33.5B reported, excluding stablecoins", "asOf": "early July 2026, CryptoRank citing RWA.xyz; secondary report, not current primary fund AUM", "examples": "BUIDL, BENJI, OUSG", "mechanism": "Tokenized fund shares holding Treasuries or private credit are interests in a fund, not direct title to every security. Access, transfer restrictions and redemption timing are product-specific, not a universal T+1 rule. Payment tokens and fund shares may interact or substitute in some uses.", "why": "Legal wrappers, yield and access rules matter as well as the underlying asset. Low weekly public transfers do not prove economically idle capital; reported value, represented value and fund AUM are different measures."}
];

// token comparison table rows
export const tokens = [
  { token: 'USDT', category: 'fiat-usd', peg: 'USD', issuer: 'Tether', mcap: '$173.5B', chain: 'Multi-chain', asOf: '2026-11-29 (issuer 2026-09-30)' },
  { token: 'USDC', category: 'fiat-usd', peg: 'USD', issuer: 'Circle', mcap: '$69.5B', chain: 'Multi-chain', asOf: '2026-11-29 (issuer 2026-10-30)' },
  { token: 'DAI', category: 'crypto-synth', peg: 'USD (on-chain)', issuer: 'Sky (ex-MakerDAO)', mcap: '$3.66-4.33B', chain: 'Ethereum, Arbitrum, Solana', asOf: '2026-11-29 (range)' },
  { token: 'USDS', category: 'crypto-synth', peg: 'USD (on-chain)', issuer: 'Sky (ex-MakerDAO)', mcap: '$2.60-3.12B', chain: 'Ethereum, Base', asOf: '2026-11-29 (range)' },
  { token: 'USDe', category: 'crypto-synth', peg: 'USD (synthetic)', issuer: 'Ethena', mcap: '$4.91B', chain: 'Ethereum, Solana, Base', asOf: '2026-11-29' },
  { token: 'USD1', category: 'fiat-usd', peg: 'USD', issuer: 'World Liberty Financial', mcap: '$2.56B', chain: 'BNB Chain, Ethereum', asOf: '2026-11-29 (8th largest)' },
  { token: 'PYUSD', category: 'fiat-usd', peg: 'USD', issuer: 'Paxos (for PayPal)', mcap: '$2.29B', chain: 'Ethereum, Solana', asOf: '2026-11-29 (9th largest)' },
  { token: 'USAT', category: 'fiat-usd', peg: 'USD', issuer: 'Tether (US entity)', mcap: 'early growth', chain: 'Ethereum (planned multi-chain)', asOf: 'Sep 2026 (launched pre-rules)' },
  { token: 'PAXG', category: 'commodity', peg: 'Gold (1 oz)', issuer: 'Paxos', mcap: '~$1.61B', chain: 'Ethereum, Solana, Base, Robinhood', asOf: '2026-11-29 (on-chain)' },
  { token: 'XAUT', category: 'commodity', peg: 'Gold (1 oz)', issuer: 'Tether (TG Commodities)', mcap: '$3.02B', chain: 'Ethereum, Tron', asOf: '2026-11-29 (issuer API)' },
  { token: 'EURC', category: 'fiat-non-usd', peg: 'EUR', issuer: 'Circle', mcap: 'EUR 460-502M, about $503-549M', chain: 'Ethereum, Solana, Base', asOf: '2026-11-29 (range)' },
  { token: 'JPYC', category: 'fiat-non-usd', peg: 'JPY', issuer: 'JPYC Inc.', mcap: '~$18.6M', chain: 'Ethereum, Polygon', asOf: '2026-11-29 (CoinGecko only)' },
  { token: 'BUIDL', category: 'rwa', peg: '$1 (fund NAV)', issuer: 'BlackRock / Securitize', mcap: '$1.31B', chain: 'Ethereum, Solana, Polygon, Optimism, BNB Chain, Avalanche, Arbitrum, Aptos, Tempo', asOf: '2026-11-29, all nine chains read at the $1.0000 target NAV' },
  { token: 'BENJI', category: 'rwa', peg: '$1 (fund NAV)', issuer: 'Franklin Templeton', mcap: '$833.55M', chain: 'Stellar, Ethereum, Solana', asOf: '2026-10-31 (fund NAV)' },
  { token: 'OUSG', category: 'rwa', peg: '$1 (fund NAV)', issuer: 'Ondo Finance', mcap: '$315.87M', chain: 'Ethereum, Polygon, Solana, XRP Ledger', asOf: '2026-11-27' },
];

// --- Section 2: scale and trajectory --------------------------------------
export const marketCapHistory = [
  // year-end total stablecoin market cap, USD billions
  { year: 2017, cap: 1.5 },
  { year: 2018, cap: 3 },
  { year: 2019, cap: 5.7 },
  { year: 2020, cap: 27 },
  { year: 2021, cap: 163 },
  { year: 2022, cap: 138 }, // post-UST crash
  { year: 2023, cap: 130 },
  { year: 2024, cap: 205 },
  { year: 2025, cap: 308 },
  { year: 2026, cap: 282.7 }, // 2026-11-29 measured (DefiLlama peggedUSD rows); the Sep 2026 snapshot was 303, after the Aug 2 redemption wave
];

export const scaleMarkers = [
  { year: 2022, month: 5, label: 'UST collapse', desc: '~$60B combined UST+LUNA erased in ~1 week' },
  { year: 2023, month: 3, label: 'SVB / USDC', desc: 'USDC low $0.8789; $3.3B stranded at SVB' },
  { year: 2025, month: 7, label: 'GENIUS Act enacted', desc: 'Enacted July 18, 2025. Later update: OCC announced its final rule October 21, 2026 and states January 18, 2027 effectiveness.' },
  { year: 2026, month: 8, label: 'Aug 2 contraction', desc: '~$15B redeemed within days; pegs held within ~0.1%' },
  { year: 2026, month: 9, label: 'Open USD live', desc: 'OUSD issued by Bridge Building Inc. on Base, Ethereum, Solana and Tempo, 2026-09-30; issuer-reported supply snapshot $468.4M on 2026-10-01' },
  { year: 2026, month: 11, label: 'USD1 venue print', desc: '0.9400 against USDT on Binance on 2026-11-28, while CoinDesk and Bloomberg both quoted 94 cents; more than $110M redeemed through BitGo with Jump Crypto participating' },
  { year: 2026, month: 11, label: 'Sky USDS supply event', desc: 'Gross swaps above $2B on 2026-11-19, USDS supply down 39 percent to $3.21B, peg 0.9998 on 2026-11-20. A redemption event, not a depeg' },
];

// Total market cap, stated with the scope it actually measures. Two same-day
// independent aggregators were measured for this review; they count different
// universes, so the reconciled figure is stated rather than a raw range. A
// third source would still be a falsifier, not a confidence interval.
export const marketCapMeasure = {
  "headline": "$282.7B",
  "measures": "Market capitalization of the 358 USD-pegged rows in DefiLlama's stablecoins table, summed as peggedUSD, 10:17 UTC on 2026-11-29. Includes fund tokens and any USD-pegged asset the table lists, not only the five dashboard coins. Excludes non-USD pegs, which total about $1.71B across the same table.",
  "asOf": "2026-11-29, 10:17 UTC retrieval",
  "changeYoy": "Not recomputed on a matched source universe",
  "dollarShare": "Not established for this snapshot",
  "distanceFromPeak": "Not recomputed on a matched source universe",
  "crossSourceRange": "Measured for this review. CoinGecko's stablecoin category, same day, is $286.64B over 314 coins, and it lists USDS at $6.26B and DAI at $4.33B in the same ranking, so the system is counted inside a token. Substituting USDS's token supply of $3.12B gives $283.51B, which is 0.29 percent above DefiLlama's USD-pegged sum; the residual is the non-USD pegs that DefiLlama excludes from this total. The two aggregators agree once the universes are matched; the raw totals never do, because they count different assets.",
  "source": "DefiLlama stablecoins page, direct page observation",
  "url": "https://defillama.com/stablecoins"
};

export const projections = [
  {"name": "Citi", "range": "$1.9T base / $4T bull", "low": 1900, "high": 4000, "by": "2030", "published": "2025-09-25", "note": "Two named scenarios, not a confidence interval. Original forecast rechecked November 5, 2026; not established as latest forecast.", "source": "https://www.citigroup.com/global/insights/stablecoins-2030"}
];

// --- Section 3: Treasury holdings (verified) ----------------------------
export const treasuryHolders = [
  {"name": "Japan", "type": "sovereign", "value": 1063.1, "note": "TIC Sep 2026, released 2026-11-18"},
  {"name": "United Kingdom", "type": "sovereign", "value": 985.8, "note": "TIC Sep 2026, released 2026-11-18"},
  {"name": "China", "type": "sovereign", "value": 563.9, "note": "TIC Sep 2026, released 2026-11-18"},
  {"name": "Belgium", "type": "sovereign", "value": 507.9, "note": "TIC Sep 2026, released 2026-11-18"},
  {"name": "Cayman Islands", "type": "sovereign", "value": 486.8, "note": "TIC Sep 2026, released 2026-11-18"},
  {"name": "Canada", "type": "sovereign", "value": 467.7, "note": "TIC Sep 2026, released 2026-11-18"},
  {"name": "Luxembourg", "type": "sovereign", "value": 445.0, "note": "TIC Sep 2026, released 2026-11-18"},
  {"name": "Ireland", "type": "sovereign", "value": 344.8, "note": "TIC Sep 2026, released 2026-11-18"},
  {"name": "Taiwan", "type": "sovereign", "value": 290.9, "note": "TIC Sep 2026, released 2026-11-18"},
  {"name": "Switzerland", "type": "sovereign", "value": 289.0, "note": "TIC Sep 2026, released 2026-11-18"},
  {"name": "India", "type": "sovereign", "value": 228.2, "note": "TIC Sep 2026, released 2026-11-18"},
  {"name": "Norway", "type": "sovereign", "value": 209.4, "note": "TIC Sep 2026, released 2026-11-18"},
  {"name": "UAE", "type": "sovereign", "value": 108.1, "note": "TIC Sep 2026, released 2026-11-18"},
  {"name": "Tether (issuer)", "type": "issuer", "value": 132.4, "note": "Q3 2026 attestation, 2026-09-30: gross direct and indirect Treasury exposure, not comparable with a sovereign custodial total"},
  {"name": "Combined issuers (4)", "type": "issuer", "value": 182.4, "note": "Historical aggregate from an earlier edition; mixed issuer dates, not refreshed for November 2026", "benchmark": true}
];

// --- Section 4: banks ----------------------------------------------------
export const bankCallouts = [
  { label: 'NY Fed (Feb 2026, Staff Report 1185)', stat: 'Banks exposed to stablecoin flows lend less relative to peers.', detail: 'First direct evidence of liquidity-driven disintermediation; partner banks run "narrow" to absorb flow volatility.' },
  { label: 'White House CEA (Apr 2026)', stat: 'Minimal lending impact modeled.', detail: 'Assumes a small baseline market; criticized by Americans for Financial Reform and the Consumer Bankers Association as "built on favorable assumptions."' },
];

// Yield-bearing stablecoin debate (extends Section 4). The GENIUS Act
// prohibits payment stablecoins from paying interest; yield-bearing variants
// compete with bank deposits and MMFs. Both sides, cited, neutral.
export const yieldDebate = [
  { label: 'Prohibition view (GENIUS Act, Jul 2025)', stat: 'Payment stablecoins may not pay interest or yield.', detail: 'CRS IF13173/IF13174 outline the tension between stablecoins as payment mechanisms versus savings vehicles. The Act draws a clear boundary between payments and deposit-taking.' },
  { label: 'Macro-stability view (State Street, Apr 2026)', stat: 'Yield-bearing stablecoins compete directly with bank deposits and MMFs.', detail: 'At scale, this could alter bank funding structures, affect credit supply, and amplify run dynamics in short-term funding markets.' },
  { label: 'Disintermediation view (BPI, 2026)', stat: 'Yield-bearing stablecoins reduce bank deposits and lending.', detail: 'Citing Cong, Chiu et al.: banks must compete for deposits, potentially crowding out lending.' },
  { label: 'Adoption-cost view (Federal Reserve, Dec 2025)', stat: 'Non-yielding stablecoins carry a high opportunity cost when rates are elevated.', detail: 'The Fed notes this could slow adoption unless stablecoins evolve to pay yield, creating a regulatory tension with the GENIUS prohibition.' },
];

// T-bill maturity distribution from issuer transparency attestations.
// Teaches why issuers prefer short-term bills (liquidity for redemptions)
// and the Yadav/Malone Treasury-interdependence point.
export const tBillMaturities = [
  { issuer: 'Tether (Q1 2026 attestation)', buckets: [
    { label: '0-30 days', pct: 22 },
    { label: '31-90 days', pct: 41 },
    { label: '91-180 days', pct: 24 },
    { label: '180+ days', pct: 13 },
  ]},
  { issuer: 'Circle (Q1 2026 reserve report)', buckets: [
    { label: '0-30 days', pct: 31 },
    { label: '31-90 days', pct: 48 },
    { label: '91-180 days', pct: 17 },
    { label: '180+ days', pct: 4 },
  ]},
];

// GENIUS Act rulemaking status (dated paragraph, not a live tracker).
// OCC final rule and stated effective date were rechecked November 5, 2026.
// Separate statutory timing and other agency rules remain distinct.
export const geniusStatus = {
  "enacted": "July 18, 2025",
  "asOf": "2026-11-29 recheck; OCC announcement 2026-10-21",
  "commencementMechanics": "Section 20: general commencement is the earlier of 18 months after enactment (an outer limit of January 18, 2027) or 120 days after the primary federal payment stablecoin regulators issue any final implementing regulations. Section 3(b)(1) separately places its offer-and-sale prohibition three years after enactment.",
  "commencementStatus": "OCC Bulletin 2026-50 states the Act and its final rule are effective January 18, 2027. This supersedes the earlier unverified-final-rule status.",
  "totalRulemakings": null,
  "agencies": null,
  "nprmsIssued": null,
  "finalRules": null,
  "reserveClasses": "Eight eligible reserve classes under Sec. 4(a)(1)(A), not Treasury bills alone. See the reserve note below for the list.",
  "note": "One OCC final rule is verified and no stablecoin rule was published in the Federal Register between 2026-11-18 and 2026-11-29. Two GENIUS rulemakings sit pending at OIRA: FinCEN 1506-AB73 and FDIC 3064-AG19, both final rules, both received 2026-11-18 and both still under review on the 2026-11-29 run date. The Unified Agenda entry still shows the older Spring 2026 snapshot at proposed stage, and the OIRA under-review report is the authoritative record for stage and receipt. OCC 1557-AF14 also remains pending. A complete all-agency count is still not established, BSA, AML and sanctions rules are separate. No current-effect claim is implied for 2026-11-29.",
  "source": "OCC Bulletin 2026-50, October 21, 2026; enacted statute for separate timing provisions",
  "url": "https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-50.html"
};

// GENIUS reserves are a statutory list, not "T-bills only". Quoted from the
// enrolled text's structure rather than paraphrased into a single asset class.
export const geniusReserves = {
  "citation": "GENIUS Act Sec. 4(a)(1)(A), 12 U.S.C. 5903(a)(1)(A)",
  "headline": "Reserves must be at least 1:1 and comprise a list of eight eligible classes. Treasury bills are one of them, not the whole of it.",
  "classes": [
    "Coins and currency.",
    "Insured deposits.",
    "Treasury bills, notes or bonds of 93 days or less, measured by remaining or original maturity.",
    "Overnight repo backed by such Treasury securities.",
    "Overnight reverse repo against Treasury notes, bills or bonds: tri-party, centrally cleared, or bilateral with a creditworthy counterparty.",
    "Shares of a registered Government money market fund invested solely in the preceding classes.",
    "Other similarly liquid Federal Government-issued assets approved by the regulator.",
    "Tokenized forms of the eligible classes."
  ],
  "disclosure": "Sec. 4 also requires monthly publication of reserve composition, including average tenor and the geographic location of custody per category.",
  "pledgeBan": "Sec. 4 prohibits pledging or rehypothecating reserves outside the statute's stated exceptions.",
  "accounting": "Sec. 3(g) denies non-permitted stablecoins the treatment of cash or cash equivalent for accounting purposes, cash-equivalent margin and collateral eligibility, and acceptable wholesale settlement asset status.",
  "scope": "Enacted statutory requirements. OCC Bulletin 2026-50 states the Act effective date is 2027-01-18; separate statutory timing and rulemaking scope still matter.",
  "url": "https://www.congress.gov/bill/119th-congress/senate-bill/1582/text"
};

// Gross issuer Treasury exposure is not net new Treasury demand. The Kansas
// City Fed example is the clearest available example, and the source
// disagrees with itself, so the coefficient is UNRESOLVED and no headline
// rests on it.
export const treasuryDemandMechanism = {
  "title": "Gross holdings are not net new demand",
  "lead": "Tether reports $132.4B direct and indirect US Treasury bill exposure and $183.470B token liabilities as of 2026-09-30, published 2026-10-30. Its outright Treasury-bill line is a different $122.840B. Gross exposure does not establish incremental demand; the funding source and displaced holdings matter.",
  "kcFed": "Under an explicitly strong assumption that bank and issuer asset mixes hold, the Kansas City Fed Bulletin models an extra $1 of stablecoins raising Treasury holdings by $0.50 and $1 less in bank deposits lowering them by $0.08, and states a $0.30 net effect.",
  "discrepancy": "Its own components give $0.42, not $0.30; the $0.12 gap is unreconciled. Two versions of the note also disagree: the later publisher-corrected HTML uses an 8 percent bank Treasury share, a $0.08 reduction and 2.5 percent loan contraction, while the linked PDF gives 20 percent, $0.20 and 1 percent. Both retain the $0.30 net, and the PDF reader's cache freshness is unknown.",
  "status": "UNRESOLVED. The intended net-demand coefficient is not established, and this report does not publish a corrected one.",
  "hedge": "What survives both versions is the source's own hedge: if the sellers of the shifted funds sell Treasuries at the same rate issuers buy them, a larger stablecoin market has no net effect on Treasury demand at all. Where households forgo or sell Treasury purchases the effect reverses sign, because $1 less household buying creates only $0.50 of issuer buying.",
  "implication": "Stablecoin growth can redirect short-term safe-asset demand. It cannot be used to measure net new Treasury demand, debt relief or lending contraction market-wide.",
  "url": "https://www.kansascityfed.org/research/economic-bulletin/stablecoins-could-increase-treasury-demand-but-only-by-reducing-demand-for-other-assets/"
};

// BPI full-journey finding (callout next to the remittance calculator).
export const bpiFinding = {
  label: 'Bank Policy Institute (Jul 2026)',
  finding: 'Stablecoins showed no systematic cost advantage over traditional channels; full-journey cost 0.3% to 9% across ten corridors.',
  detail: 'On/off-ramp FX dominated the cost. Speed followed the local rail, not the chain. Gas-only comparisons (the middle hop) are not the whole journey.',
};

// --- Section 5: cross-border ---------------------------------------------
// Author's teaching model, not a qualified research estimate. Every lever is
// visible on the widget. The scenario table underneath is what makes this
// defensible: each row says what we are allowed to claim and from where.
export const remittanceCost = {
  // Default amount is the World Bank RPW measurement point ($200), not $1,000.
  defaultAmount: 200,
  // Traditional side: three NAMED assumption schedules, not one black-box "% + fixed".
  // The $245 fixed figure from the previous version was a Learn-range reading
  // repurposed as a SWIFT ticket; it is deleted as a fee and only appears as a
  // worked $10,000 example in the scenario table, attributed to that reading.
  traditionalSchedules: [
    { id: 'rpw', label: 'RPW-like retail % ($200/$500 only)', feePct: 6.49, fixedUsd: 0, warnAbove: 500, warn: 'RPW only mystery-shops $200 and $500. Do not extrapolate this percentage to commercial sizes.' },
    { id: 'sme', label: 'SME wire: 2% FX + $40', feePct: 2, fixedUsd: 40, warnAbove: null },
    { id: 'commercial', label: 'Commercial: 25 bp FX + $25', feePct: 0.25, fixedUsd: 25, warnAbove: null },
  ],
  defaultTraditional: 'rpw',
  // Stablecoin side: the full journey split into named hops. Default is the
  // "I already hold it and they accept it" case (ramps off, gas on). A one-click
  // "full cash-to-cash" preset turns both ramps on.
  stablecoin: {
    networkFeeUsd: 0.10,        // representative L2/Base fee
    onrampPct: 0.5,             // author assumption, middle of the 0.1-1% range
    offrampPct: 0.5,            // author assumption, middle of the 0.1-1% range
    includeOnramp: false,
    includeOfframp: false,
    days: 'seconds',
  },
  // Float / opportunity cost of time (author assumption, not World Bank).
  // floatCost = amount * annualOpportunityRate * daysInTransit / 365
  defaultDaysInTransit: 4,     // traditional default
  defaultOpportunityRate: 4.5, // author assumption, cash/T-bill order of magnitude
  label: "Author's model, not the World Bank series",
};

// Static, sourced scenario table. Figures are ranges where the primary source
// gives a range; "author model" rows are clearly labeled as such. The
// calculator's job is to let the reader replay A-E by moving sliders until the
// stacked rows match a row in this table.
export const remittanceScenarios = [
  {
    id: 'A', scenario: 'Worker sends $200', allowed: 'World Bank Remittance Prices Worldwide (named quarter)',
    traditional: 'Global average ~6.49% all-in Q1 2025; banks higher; Sub-Saharan Africa higher',
    stablecoin: 'BPI 2026 full journey 0.3-9%; gas is not the whole story',
    why: 'The actual remittance fact. This is the size World Bank RPW measures.',
    source: 'World Bank RPW Q1 2025 Issue 53; BPI Jul 2026',
  },
  {
    id: 'B', scenario: '$500', allowed: 'World Bank RPW $500 average',
    traditional: '~4.3% all-in (Q1 2025 figure, re-verify before quoting)',
    stablecoin: 'Same BPI caveat: on/off-ramp FX dominates, not gas',
    why: 'Shows the percentage falls as ticket grows, inside the RPW band.',
    source: 'World Bank RPW Q1 2025',
  },
  {
    id: 'C', scenario: '$10,000 personal', allowed: 'Author model, not RPW',
    traditional: 'e.g. 1-3% FX + $40; float ~$5 at 4.5%/4d',
    stablecoin: 'Gas + optional ramps',
    why: 'Kills the live $710 claim. RPW does not cover this size.',
    source: 'Author model; bank fee schedules',
  },
  {
    id: 'D', scenario: '$1M, recipient takes USDC', allowed: 'Author model',
    traditional: '10-50 bp commercial FX + $25 + ~$500 float',
    stablecoin: 'Gas only (already hold, they accept)',
    why: 'Why treasurers care about "stay on-chain": no ramp cost.',
    source: 'Author model; trade-press commercial FX ranges',
  },
  {
    id: 'E', scenario: '$1M, cash to cash', allowed: 'Author model + BPI spirit',
    traditional: 'Same as D',
    stablecoin: 'On-ramp + gas + off-ramp (0.1-1% each as a labeled band)',
    why: 'Why $0.10 is a lie for this path. Ramps dominate, not gas.',
    source: 'Author model; BPI Jul 2026 (0.3-9% full journey)',
  },
  {
    id: 'F', scenario: 'Blocked corridor / 10-day delay', allowed: 'Author model',
    traditional: 'D plus ~$1,200 float at 4.5%',
    stablecoin: 'Often same-day once ramped',
    why: 'Time as the feature. Float becomes a first-class term.',
    source: 'Author model',
  },
];

export const corridors = [
  { region: 'Latin America', detail: '~$1.5T in crypto 2022-2025, predominantly stablecoins; Argentina >60% of exchange crypto purchases are stablecoins; Brazil ~90% of crypto volume.', country: 'Argentina, Brazil' },
  { region: 'Sub-Saharan Africa', detail: 'Highest remittance costs globally (8.78% avg); Nigeria receives ~60% of regional stablecoin inflows since 2019, uses USDT for cross-border trade.', country: 'Nigeria' },
  { region: 'UAE-India', detail: "World largest remittance route; businesses convert AED to stablecoins for instant settlement into India.", country: 'UAE, India' },
];

// --- Section 6: dollarization --------------------------------------------
export const dollarizationCountries = [
  { country: 'Turkey', gdpPct: 4.3, detail: 'Highest share in the world (Chainalysis); USDT/TRY top local trading pair; savings vehicle against lira depreciation.' },
  { country: 'Argentina', gdpPct: null, detail: '60% of exchange crypto purchases are USDT/USDC; workers convert wages on receipt; landlords accept USDT for rent.' },
  { country: 'Nigeria', gdpPct: null, detail: '~60% of sub-Saharan Africa stablecoin inflows since 2019; IMF reports ~$59B crypto inflows Jul 2023-Jun 2024.' },
  { country: 'Lebanon', gdpPct: null, detail: 'Crypto volume +120% YoY in 2022; street vendors accept USDT at a premium over cash dollars.' },
  { country: 'Venezuela', gdpPct: null, detail: 'USDT P2P premium spiked ~40% overnight during early-2026 crisis; the state itself reportedly used USDT for oil sales.' },
];

// --- Section 7: depegs ---------------------------------------------------
export const depegs = [
  {
    id: 'ust',
    name: 'UST / Terra',
    date: 'May 2022',
    low: '$0.12 (May 13); under $0.01 by June 2022',
    spark: [1.0,1.0,0.99,0.99,0.98,0.95,0.90,0.82,0.72,0.60,0.48,0.35,0.25,0.18,0.12,0.08,0.05,0.03,0.02,0.015,0.01,0.008,0.005,0.003,0.01],
    sparkLabels: ['May 1','May 2','May 3','May 4','May 5','May 6','May 7','May 8','May 9','May 10','May 11','May 12','May 13','May 14','May 15','May 16','May 17','May 18','May 19','May 20','May 21','May 22','May 23','May 24','May 25'],
    failureMode: 'Death spiral: algorithmic mint/burn hyperinflated LUNA, crashing both tokens toward zero',
    mech: "Algorithmic: UST relied on a sister token (LUNA) burning to absorb sell pressure. When confidence cracked, the mechanism minted ever more LUNA, hyperinflating it and crashing both tokens. Combined UST+LUNA loss ~$60B in roughly a week.",
    // Learner UI fields (shared with in-app Research tab; do not invent alternate lows/dates)
    learner: {
      caseKey: 'ust',
      short: 'UST · 2022',
      kind: 'Structural',
      color: 'coral',
      title: 'When confidence became the collateral',
      recovery: 'No recovery',
      question: 'What happens when the system needs belief to create its own exit liquidity?',
      trigger: 'Large withdrawals from Anchor and a falling UST price started the redemption loop.',
      mechanism: ['UST is sold', 'LUNA is minted', 'LUNA price falls', 'Backing confidence falls'],
      conclusion: 'A structural failure: the stabilizer and the thing being stabilized weakened together.',
      label: 'Algorithmic death spiral',
      heldPeg: 'Arbitrage with LUNA',
      brokeFirst: 'Confidence + exit liquidity',
      couldRecover: false,
      recoverText: 'No - stabilizer weakened too',
    },
  },
  {
    id: 'svb',
    name: 'USDC / SVB',
    date: 'March 2023',
    low: '$0.8789 (Mar 11)',
    spark: [1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.999,0.998,0.97,0.88,0.8789,0.90,0.94,0.97,0.99,0.995,0.998,0.999,1.0,1.0,1.0,1.0,1.0],
    sparkLabels: ['Mar 1','Mar 2','Mar 3','Mar 4','Mar 5','Mar 6','Mar 7','Mar 8','Mar 9','Mar 10','Mar 11','Mar 11','Mar 11','Mar 12','Mar 13','Mar 13','Mar 13','Mar 14','Mar 14','Mar 14','Mar 15','Mar 16','Mar 17','Mar 18','Mar 19'],
    failureMode: 'Banking scare: temporary depeg from stranded reserves, self-corrected after government backstop',
    mech: "Circle held $3.3B (~8% of backing) at Silicon Valley Bank. When SVB failed, USDC dropped to $0.8789 (CoinGecko Research); across Curve and Uniswap the low was nearer $0.88, with the 3pool at about $0.87 (Galaxy Research). Recovered after the US government backstopped all SVB depositors.",
    learner: {
      caseKey: 'usdc',
      short: 'USDC · 2023',
      kind: 'Counterparty',
      color: 'amber',
      title: 'When reserves were safe, but temporarily unreachable',
      recovery: '~3 days',
      question: 'How can a fully backed token wobble when its assets are still there?',
      trigger: 'Uncertainty about whether deposits would be protected triggered secondary-market selling.',
      mechanism: ['Bank fails', 'Reserves are frozen', 'Redemption fear rises', 'Price discounts'],
      conclusion: 'A temporary counterparty-access problem: the assets remained, but immediate access was uncertain.',
      label: 'Bank-run scare',
      heldPeg: 'Cash + Treasury reserves',
      brokeFirst: 'Access to bank-held cash',
      couldRecover: true,
      recoverText: 'Yes - deposits were protected',
    },
  },
  {
    id: 'usde',
    name: 'USDe wobble',
    date: 'October 2025',
    low: '$0.65 print on Binance, 2025-10-10 21:54 UTC',
    spark: [1.0,1.005,1.0,0.998,0.995,0.99,0.985,0.97,0.95,0.90,0.85,0.78,0.70,0.65,0.62,0.65,0.70,0.78,0.85,0.90,0.94,0.97,0.985,0.995,0.99],
    sparkLabels: ['Oct 1','Oct 2','Oct 3','Oct 4','Oct 5','Oct 6','Oct 7','Oct 8','Oct 9','Oct 10','Oct 11','Oct 12','Oct 13','Oct 14','Oct 15','Oct 16','Oct 17','Oct 18','Oct 19','Oct 20','Oct 21','Oct 22','Oct 23','Oct 24','Oct 25'],
    failureMode: 'CEX liquidity dislocation: USDe held closer to peg on DEXs while Binance printed $0.65 late on 2025-10-10 during the $19B liquidation wave',
    mech: "During the liquidation wave of 10 October 2025, Ethena USDe printed $0.65 on Binance at 21:54 UTC while DEX prices held near par and the print cleared within 86 minutes. Ethena's own post at 22:13 UTC said the secondary market price had seen volatility from widespread liquidations, that mint and redemption stayed operational with no downtime, and that USDe remained overcollateralised; it did not name Binance or the price. Binance later described the window as 21:36 to 22:16 UTC and paid about $283M. The lesson is venue liquidity, not reserve insolvency.",
    learner: {
      caseKey: 'usde',
      short: 'USDe · 2025',
      kind: 'Market structure',
      color: 'violet',
      title: 'When the hedge works differently under stress',
      recovery: 'After hedge rebalance',
      question: 'What changes when a dollar is made from a hedge rather than a reserve account?',
      trigger: 'The 2025-10-10 liquidation wave: funding shock and thin CEX books printed a far-from-peg price on Binance at 21:54 UTC while DEX prices held. The print restored within 86 minutes, and Binance later paid $283M over the incident.',
      mechanism: ['Crash drains CEX books', 'Funding shifts negative', 'Last printed price gaps', 'Arbitrage restores print'],
      conclusion: 'A market-structure stress event: the mechanism recovered, but the printed price depended on venue liquidity, not only on the hedge.',
      label: 'Venue liquidity gap',
      heldPeg: 'Delta-neutral hedge',
      brokeFirst: 'CEX order book + funding',
      couldRecover: true,
      recoverText: 'Yes - the venue print cleared within 86 minutes, DEX anchors held',
    },
  },
];

export const depegTakeaways = [
  { n: '01', title: 'Look beyond the price', body: 'A price chart records the symptom. The peg design tells you where pressure can travel next.' },
  { n: '02', title: 'Ask what is redeemable', body: 'Cash reserves, collateral, and hedge positions behave differently when many holders want out. Retail cannot redeem with the issuer at par (institutional minimums and KYC apply); secondary markets enforce the retail price. That is why a Curve pool can wobble while primary collateral sits intact.' },
  { n: '03', title: 'Separate stress from collapse', body: 'Not every depeg is permanent. Recovery depends on whether the underlying mechanism can still function. Supply shrinking is not a depeg: Aug 2026 saw ~$15B redeemed with prices holding within ~0.1%.' },
  { n: '04', title: 'Ask where it settles', body: 'The same token behaves differently by rail: Tron carries retail USDT in emerging markets, Ethereum and L2s carry institutional and DeFi flow. Native issuance differs from bridged, and issuer freeze functions can strand balances on any of them.' },
];

// --- Section 8: regulation ----------------------------------------------
export const regulation = [
  {"jurisdiction": "United States", "framework": "GENIUS Act", "status": "OCC final rule announced Oct 21, 2026; OCC states Act and rule effective Jan 18, 2027. Rechecked Nov 5; other agencies and separate timing are not collapsed into this date.", "pegs": "USD", "algorithmic": "Banned", "rules": "1:1 against eight eligible reserve classes, not T-bills alone; monthly composition disclosure; no pledge or rehypothecation outside statutory exceptions; no yield to holders; bank + nonbank PPSI; <$10B state path"},
  {"jurisdiction": "European Union", "framework": "MiCA", "status": "Token rules live Jun 30, 2024; CASP grandfathering ended Jul 1, 2026; the EC review consultation closed Sep 30, 2026 with no outcome published at this review. ESMA interim register lists 412 CASPs and 26 EMT issuers, none new since 2026-07-23", "pegs": "EUR focus; other currencies capped", "algorithmic": "Banned in practice", "rules": "EMTs (single fiat) + ARTs (basket); 30/60% bank deposit quota; non-euro daily caps (euro-pegged EMTs are not subject to the cap)"},
  {"jurisdiction": "United Kingdom", "framework": "FSMA / FCA", "status": "FCA gateway open Sep 30, 2026 to 23:59 GMT Feb 28, 2027; 1 application received and 0 determined as published Nov 16, 2026; regime expected in force Oct 25, 2027; BoE and joint BoE/FCA consultations closed Sep 22 and Sep 30, neither answered", "pegs": "GBP focus", "algorithmic": "Banned in practice", "rules": "100% HQLA; 1% capital (diluted from 2%); no yield; BoE oversight for systemic"},
  {"jurisdiction": "Japan", "framework": "Payment Services Act", "status": "Live (2023, updated Jun 2025); foreign coins via licensed distributors from Jun 1 2026; 2 registered EPI providers as of 2026-08-27; the 2026-11-26 FSA study group met on DeFi and wallets, not on stablecoins", "pegs": "JPY; USD via distributor", "algorithmic": "Banned", "rules": "Issuers limited to banks/trust/transfer providers; up to 50% gov bonds"},
  {"jurisdiction": "Korea", "framework": "Digital Payment Token Act (draft)", "status": "FSC unveiled the legislative plan on 2026-11-24, defining stablecoins as digital payment tokens with a KRW 5bn capital floor and full reserve; no government bill was ever filed, and a search of government-proposer bills for that month returns none. The vehicle is a member bill built on the plan: 2223314, the consolidated Digital Asset Industry Act, introduced on 2026-11-26 by Rep. Yoo Dong-soo and 11 co-sponsors, referred to the National Policy Committee (정무위원회) on 2026-11-27. As of this review it has not been tabled in committee, has no committee decision, has not gone to the Legislation and Judiciary Committee, and has no plenary schedule, per the Assembly open API record.", "pegs": "KRW focus", "algorithmic": "Banned in practice", "rules": "Bank-led issuance, capital floor, full reserve at a bank, redemption at par"},
  {"jurisdiction": "Singapore", "framework": "MAS Stablecoin Framework", "status": "Framework announced 2023; P015-2026 consultation closed Oct 16, 2026. Re-read 2026-11-29: the MAS page still shows the closing date and no response, and the Parliament register carries no Payment Services amending Bill.", "pegs": "SGD + G10", "algorithmic": "Banned in practice", "rules": "100% segregated reserves; monthly independent checks; MPI license"},
  {"jurisdiction": "Hong Kong", "framework": "Stablecoins Ordinance", "status": "Ordinance effective Aug 1, 2025. Register unchanged at 2026-11-29: Anchorpoint Financial Limited and HSBC, both effective Apr 10, 2026; last revision Apr 23.", "pegs": "HKD + foreign", "algorithmic": "Explicitly banned", "rules": "HK$25M capital min; 100% reserve at market value"},
  {"jurisdiction": "UAE", "framework": "CBUAE Payment Token Reg", "status": "Live since 2024-08-31 (C 2/2024); no amendment at this review", "pegs": "AED focus; fiat", "algorithmic": "Banned in practice", "rules": "100% fiat backing; first licensed AED token late 2024"},
  {"jurisdiction": "India", "framework": "Pending / ambiguous", "status": "Debated 2025-2026", "pegs": "n/a", "algorithmic": "n/a", "rules": "No explicit law; 30% tax; RBI favors CBDC; FEMA classification uncertain"}
];

// --- Section 8b: recent regulatory movement (dated, re-verify before citing) ---
export const regulationNews = [
  {"date": "Oct 21, 2026", "label": "US: OCC final GENIUS rule", "detail": "OCC states Act and rule effective January 18, 2027; separate BSA, AML and sanctions rulemaking.", "source": "https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-50.html"},
  {"date": "Sep 2026", "label": "US: CLARITY Act Senate vote due Sep 15", "detail": "Market-structure bill that would narrow the SEC/CFTC gap for stablecoin-adjacent activity; a separate bill from the GENIUS Act (S.1582).", "source": "https://www.congress.gov/bill/119th-congress/house-bill/3633"},
  {"date": "Aug 26, 2026", "label": "Korea: Shinhan-Visa stablecoin pilot", "detail": "Strategic agreement to test stablecoin issuance, remittance, and redemption for the Korean market.", "source": "https://reports.tiger-research.com/p/2026-asia-stablecoin-market-overview-eng"},
  {"date": "Jul 14, 2026", "label": "Japan: JCB-Circle MOU", "detail": "Card network exploring USDC payments and cross-border settlement in Japan; travel-rule data requirements live from Aug 3, 2026.", "source": "https://cointelegraph.com/news/japans-jcb-signs-mou-with-circle-to-explore-usdc-payments-and-cross-border-settlements"}
];

// --- Section 8c: holder recovery after issuer insolvency -----------------
// A reserve rule is not a recovery path. Each row states the instrument, whether
// it is effective, and what it leaves unresolved. The ART/EMT distinction
// matters: USD payment stablecoins are e-money tokens under MiCA Title IV, not
// asset-referenced tokens under Title III.
export const RECOVERY_AS_OF = '2026-10-18';

export const recoveryMatrix = [
  {"jurisdiction": "Hong Kong", "instrument": "Stablecoins Ordinance (Cap. 656), Schedule 2 s 6", "status": "Effective 2025-08-01", "reserve": "A separate pool per stablecoin type, segregated and protected from the licensee's other creditors. HKMA requires an effective trust arrangement, an independent trustee or declaration of trust, and an independent legal opinion.", "holderPath": "On the licensee's insolvency, holders may direct disposal of the reserve pool to redeem all outstanding stablecoins of that type pro rata.", "shortfall": "A claim against the licensee. The Ordinance states no priority, so on its face it is a personal claim that appears to rank as unsecured; this report did not verify the HK winding-up ranking.", "unresolved": "Enforcement in a realized winding-up is untested. The Ordinance text is a licensee duty; the trust is a supervisory requirement, not a statutory trust.", "sourceIds": ["hk-cap656", "hkma-stablecoin-guideline"]},
  {"jurisdiction": "European Union (e-money token)", "instrument": "MiCA Title IV, Articles 48-49 and 54-55", "status": "Applies 2024-06-30", "reserve": "Funds safeguarded under E-Money Directive 2009/110/EC Article 7(1); at least 30% in separate accounts, the rest in secure low-risk assets. The safeguarding method is left to national law.", "holderPath": "A statutory claim against the issuer; redeem at any time at par value in funds other than e-money, with no fee.", "shortfall": "Title IV has no no-recourse or priority rule. The shortfall and its ranking are left to national insolvency law.", "unresolved": "National transposition of EMD Article 7 and the shortfall ranking differ by member state.", "sourceIds": ["mica-art-3", "mica-art-48", "mica-art-49", "mica-art-54", "mica-art-55", "mica-art-149", "emd-art-7"]},
  {"jurisdiction": "United States", "instrument": "GENIUS Act, Section 11 and 11 U.S.C. 507(e)", "status": "Update reviewed 2026-11-05: OCC announced final rule 2026-10-21 and states Act and rule effective 2027-01-18.", "reserve": "Required payment stablecoin reserves are excluded from the estate; the automatic stay applies to them.", "holderPath": "Holders have priority over required reserves, ratable with other holders.", "shortfall": "First priority only to the extent additional reserves were required under Section 4. Any loss above that is an ordinary claim.", "unresolved": "Realized enforcement and recovery remain untested in this record. Final OCC rule does not establish that every agency rule is complete.", "sourceIds": ["genius-plaw-119-27", "occ-final-2026-50"]},
  {"jurisdiction": "Singapore", "instrument": "Draft Payment Services Act amendments, P015-2026", "status": "Proposed; consultation closed 2026-10-16; outcome not established in 2026-11-05 retrieval.", "reserve": "Proposed trust segregation of reserve assets. Not enacted.", "holderPath": "The draft Bill gives a redemption right and a separate reserve pool, but no holder insolvency right. Insolvency safeguarding is delegated to future regulations.", "shortfall": "Proposed; unresolved.", "unresolved": "No implementation outcome established by the retrieved consultation page; this is not proof no later instrument exists.", "sourceIds": ["mas-p015-2026", "mas-p015-paper", "mas-annex-c"]}
];

// --- Section 9: reality check -------------------------------------------
// Each row keeps its own measure date. A row is never re-dated to the
// publication or review date of this edition.
export const realityCheck = [
  { label: 'US money-market funds', value: 7900, unit: '$B', note: 'ICI, Aug 2026' },
  { label: 'US gold ETFs', value: 530, unit: '$B', note: 'World Gold Council, Jul 2026' },
  { label: 'Fiat-pegged stablecoins', value: 260.4, unit: '$B', note: '2026-11-29 measurement: fiat-backed USD-pegged rows in DefiLlama. The Sep 2026 total was 303 across a wider universe' },
  { label: 'RWA ex-stablecoins', value: 33.5, unit: '$B', note: 'Reported distributed value, early July 2026 (rwa.xyz). The separate represented or pipeline figure near $345B counts committed but not yet tradable assets and is not this measure' },
  { label: 'Tokenized gold', value: 4.6, unit: '$B', note: '2026-11-29 measurement: PAXG $1.61B plus XAUT $3.02B. The $5-8B band was an estimate' },
];

// --- deduplicated source list (merged from all 3 research files) ---------
/**
 * Who earns the float: disclosed issuer economics, primary-sourced.
 * Every figure carries its own as-of date and states what it measures.
 * Tether publishes no line called "reserve income"; its single net line is
 * "Financial result" in the change-in-net-equity table. Circle does publish
 * "reserve income". They are not the same measure and must not be compared
 * as if they were.
 */
export const floatEconomics = [
  {"issuer": "Tether", "measure": "Net operating profit, Q3 2026", "value": "+$1.50B", "asOf": "quarter ended 2026-09-30; release 2026-10-30", "note": "Issuer release measure, not reserve income or the report's financial-result line."},
  {"issuer": "Tether", "measure": "Reserve assets less total liabilities", "value": "$7.955B", "asOf": "2026-09-30 23:59 UTC", "note": "$191,451,091,374 less $183,496,460,904 equals $7,954,630,470. A balance-sheet difference, not profit."},
  {"issuer": "Tether", "measure": "Direct and indirect Treasury bill exposure", "value": "$132.4B", "asOf": "2026-09-30; release 2026-10-30", "note": "Issuer-reported gross exposure. Outright bills are a separate $122.840B. Neither measures net new Treasury demand."},
  {"issuer": "Circle", "measure": "Reserve income, Q3 2026", "value": "$657.624M", "asOf": "quarter ended 2026-09-30; release 2026-11-04", "note": "Unaudited issuer financial statements; excludes $207.264M other revenue, including token-presale revenue."},
  {"issuer": "Circle", "measure": "Distribution and transaction costs, Q3 2026", "value": "$409.169M", "asOf": "quarter ended 2026-09-30; release 2026-11-04", "note": "62.2193% of $657.624M reserve income. Excludes $2.465M other costs. This cost line is not entirely partner payouts."},
  {"issuer": "Circle", "measure": "Net income from continuing operations, Q3 2026", "value": "+$226.012M", "asOf": "quarter ended 2026-09-30; release 2026-11-04", "note": "Unaudited quarter result, not FY2025 or pure reserve profit. Other revenue includes $182M ARC token presale per issuer release."}
];

/**
 * The GENIUS Act no-yield rule, stated from the statute text itself.
 * Section 4(a)(11), codified at 12 U.S.C. 5903(a)(11), Public Law 119-27.
 */
export const yieldBan = {
  citation: 'GENIUS Act Sec. 4(a)(11), 12 U.S.C. 5903(a)(11)',
  quote: 'No permitted payment stablecoin issuer or foreign payment stablecoin issuer shall pay the holder of any payment stablecoin any form of interest or yield (whether in cash, tokens, or other consideration) solely in connection with the holding, use, or retention of such payment stablecoin.',
  payor: 'The issuers only. There is no de minimis, no safe harbour, and no exception; the only qualifier is the word "solely".',
  silence: 'The Act contains no "economically equivalent to interest" test. A whole-Act keyword sweep of the 142,949-character statute text returns "yield" exactly once (in the ban) and zero hits for reward, incentive, loyalty, dividend, bonus, rebate, cash back, cashback, points, airdrop, distributor, proceeds, surplus, income, revenue, retain, or economically. What it permits for rewards and loyalty programmes is therefore UNKNOWN: the statute is silent, and the silence is total.',
  reserveIncome: 'Reserve assets must be interest-bearing by construction. The Act nowhere requires or forbids passing that income on, so retaining it is unregulated rather than permitted or prohibited. Note that eligible reserves are a list of eight classes under Sec. 4(a)(1)(A), not Treasury bills alone; the 93-day Treasury provision sits inside that list.',
  effective: "OCC Bulletin 2026-50, published October 21, 2026, states that the Act and OCC final rule are effective January 18, 2027. This is not a current-effect claim on November 5; separate statutory timing still applies.",
};

/**
 * The three clocks of an agentic payment. A stablecoin rail can be live while
 * the authorization layer above it is only a draft, and the two are routinely
 * reported as though they were the same thing.
 */
export const agenticRails = [
  { name: 'x402', operator: 'x402 Foundation (Linux Foundation), originated at Coinbase', layer: 'Settlement rail', asset: 'USDC primarily, any ERC-20/SPL', status: 'LIVE', detail: 'Protocol live since 2025; Foundation operational launch 2026-07-14.' },
  { name: 'MPP', operator: 'Stripe + Tempo Labs', layer: 'Settlement rail, with identity as an extension', asset: 'Stablecoin (Tempo USDC.e, Solana USDC), cards, Lightning', status: 'LIVE, measured', detail: 'Tempo mainnet answers on chain 4217 and its head advanced 13 blocks in six seconds on 2026-11-29, so the chain is live whatever the marketing says. Stripe settlement is live on it but every endpoint example carries Stripe-Version 2026-07-29.preview, and stablecoin payments are US only except New York, elsewhere by access request.' },
  { name: 'ACP', operator: 'OpenAI + Stripe', layer: 'Authorization, checkout, credential relay', asset: 'None named; the merchant\'s own PSP settles', status: 'SPEC in beta, checkout withdrawn', detail: 'The spec is stable (2026-04-17) and the repo says beta. Native in-chat purchase was withdrawn 2026-03-24 and the protocol was extended to discovery, with Shopify completing the purchase on the merchant site through an in-app browser. No GMV or transaction count is published; Shopify quotes catalogue presence only, millions of merchants open for business in ChatGPT, which is not sales.' },
  { name: 'AP2', operator: 'Google, now FIDO Alliance', layer: 'Authorization and identity evidence', asset: 'Instrument-agnostic; no money movement', status: 'ANNOUNCED + open spec v0.2', detail: 'No production deployment is sourceable. The repo\'s own samples steer users to mocked PSPs.' },
  { name: 'Visa TAP', operator: 'Visa (+ Cloudflare)', layer: 'Authorization and agent identity', asset: 'Visa card rails settle', status: 'PILOT, live B2B; no count published', detail: 'An October 20, 2026 release describes a live BILL and Billtrust business-to-business pilot. Visa\'s only published transaction figure remains "hundreds", December 2025; no 2026 count exists.' },
  { name: 'Mastercard Agent Pay / Agentic Tokens', operator: 'Mastercard', layer: 'Network and authorization', asset: 'Card rails; stablecoins only via AP4M', status: 'Consumer: enabled/pilot. AP4M: ANNOUNCED', detail: 'Mastercard publishes no agent transaction count; its own Q2 2026 deck contains zero occurrences of the word "agent".' },
  { name: 'ERC-8004', operator: 'MetaMask, Ethereum Foundation, Google, Coinbase authors', layer: 'Identity, discovery, reputation', asset: 'NONE (payments explicitly out of scope)', status: 'DRAFT since 2025-08-13', detail: 'Registries deployed and called on-chain, but no first-party source names a production marketplace transacting through them.' },
];

/**
 * Agentic payment volume, every published figure, with its publisher and what
 * it actually counts. The spread is the finding: these are not the same
 * quantity measured more or less precisely, they are different quantities.
 */
export const agenticVolume = [
  {"figure": "68.3M agent payments worth $3.7M", "window": "Q3 2026; report revised 2026-10-19", "publisher": "Allium Q3 stablecoin and payments report", "label": "Behavior-based estimate. x402 excludes self-dealing, circular and incentivized transfers; MPP counts every charge. Not comparable with Bitquery instruction-shaped transfers or a census of delivered goods/services."},
  {"figure": "4.22M transactions, $1.65M, 33.99K buyers and 14K sellers", "window": "Overall Stats; window and inclusion rules not established", "publisher": "x402scan, retrieved 2026-11-05", "label": "Source panel observation, not a comparable cumulative series. Different earlier readings do not establish adoption growth or decline."},
  {"figure": "No measurement panel was exposed", "window": "homepage retrieval 2026-11-18; content not extracted", "publisher": "x402scan homepage fetch", "label": "An empty extraction is not a zero and is not a new panel. It is not joined to the 2026-11-05 observation or to later secondary dashboards."},
  {"figure": "12,293,450 transactions and $974,215.14 at six decimals, 27,467 unique buyers, 38,519 unique sellers", "window": "dashboard cumulative total, window and inclusion rules not stated in the page", "publisher": "x402scan (operator: Merit Systems), prior observation 2026-10-01", "label": "PRIOR OBSERVATION, no archived page in the record; the window and inclusion rules were not published, so it cannot be placed on the same axis as an August-only count or the 2026-10-18 reading"},
  {"figure": "Historical panel: $24.24M across 75.41M transactions", "window": "October 2026 historical observation; not a current measurement", "publisher": "Earlier x402.org panel and secondary observations", "label": "Current November 5 extraction did not expose this panel. The old frozen-counter assertion does not describe the current homepage; current panel status is UNRESOLVED."},
  {"figure": "comparable 30-day raw totals ranged from roughly $0.8M to $1.1M across public dashboards", "window": "30 days, at the time of writing (captured 2026-10-18)", "publisher": "x402stats.io methodology", "label": "INDEPENDENT TRACKER documenting why totals differ: window boundaries, dust truncation and facilitator coverage. This is a range across dashboards, not a market total."},
  {"figure": "more than 100 million x402 payments across Base and Solana", "window": "cumulative, window unbounded", "publisher": "Coinbase CDP docs", "label": "SELF-REPORT, a vendor counting its own facilitator"},
  {"figure": "$52.7M across 198.9M settlement transactions", "window": "cumulative since May 2025, as of 2026-09-09", "publisher": "TRM Labs", "label": "MEASURED, independent third party"},
  {"figure": "$2.59bn across 18.3M payments, five countably comparable EVM chains; about 88% of that value in one bridging contract on Arbitrum", "window": "August 2026", "publisher": "Bitquery", "label": "MEASURED by a publisher-operated indexer; dominated by bridge transfers, not commerce"},
  {"figure": "$317M residual after removing that one Arbitrum bridging contract from the five-chain total (rounded inputs give $318.25M)", "window": "August 2026", "publisher": "Bitquery", "label": "SCOPE-LIMITED subset residual: includes the other four chains, is not Arbitrum-only and is not commerce-only. The commerce-only share of x402 volume is UNRESOLVED: no source estimates it on a common denominator."},
  {"figure": "about $15.0M across 109.6M transactions, wash and test activity excluded", "window": "cumulative to 2026-04-21", "publisher": "Visa + Artemis Analytics", "label": "MEASURED by Artemis, co-published by a Tempo validator; wash-adjusted, single ecosystem, earlier data date"},
  {"figure": "$38,000 across ~184,600 transactions", "window": "cumulative to 2026-04-21", "publisher": "Visa + Artemis Analytics", "label": "MEASURED by Artemis, unadjusted companion to the row above"}
];

/**
 * Where the money actually lands, per transaction. This is the section the
 * headline totals hide: the median x402 transaction is about one cent.
 */
export const agenticTicketSize = [
  { measure: 'x402 median ticket, August 2026', value: '$0.006 Base, $0.001 Optimism, $0.01 Polygon', publisher: 'Bitquery', note: 'Per-chain medians. Arbitrum at $25.61 and Ethereum at $72.16 are outliers driven by a small number of large calls.' },
  { measure: 'x402 ticket distribution', value: 'median $0.01 to $0.10; 76% of activity below a $0.30 floor', publisher: 'Keyrock, in conversation with Coinbase and Tempo', note: 'Vendor-sourced measurement.' },
  { measure: 'x402 index census', value: 'median $0.009; 99th percentile $0.28; 51.4% under one cent', publisher: 'third-party census', note: 'SECONDARY, modelled from price lists times call counts, not measured on-chain.' },
  { measure: 'x402 mean settled value', value: '$0.265 raw, $0.129 on screened commerce', publisher: 'TRM Labs', note: 'MEASURED, independent.' },
  { measure: 'ERC-8004 agents on Base, value at stake', value: 'per-agent median $0.70, mean $16.74', publisher: 'Xiong et al., arXiv:2606.26028', note: 'MEASURED, independent academic. This is per agent, not per transaction.' },
];

/**
 * Who is actually paying. A rail can carry real money without carrying agent
 * commerce. These are the two best attribution measurements found, each a
 * behavior-based bound rather than a census of agent identity.
 */
export const agenticAttribution = [
  { measure: 'Agentic share of screened x402 commerce', value: '0.6% to 7.5%', publisher: 'TRM Labs, 2026-09-09', note: 'Share of the $25.62M screened commerce, about $154K to $1.92M, not of the $52.7M cumulative headline. Permissive and strict behavioral screens; a bound, not a census.' },
  { measure: 'x402 transactions on Solana', value: '76% self-reported (23.2M vs 3.39M)', publisher: 'Solana Foundation, 2026-10-09', note: 'August 22 to September 19. The source heading says "agent payments" but the body counts x402 transactions. Its own 23.2M and 3.39M imply 87% of those two networks, so the 76% denominator is not shown.' },
];

export const growthHonest = {
  "thesis": "Supply, adjusted transfers and classified payments answer different questions.",
  "points": [
    {
      "label": "Current source-defined market-cap snapshot",
      "value": "$282.7B",
      "source": "DefiLlama stablecoins table, 2026-11-29 10:17 UTC; USD-pegged rows, which include fund tokens and any USD-pegged asset listed, not the five dashboard coins. CoinGecko's same-day category total reconciles to $282.2B once Sky's system-total row and non-USD pegs are removed. No matched-universe current YTD growth or peak gap was established."
    },
    {
      "label": "Classified payments versus adjusted transfers, Jan-Sep 2026",
      "value": "$482B classified payments; $2.4T adjusted; $97.9T raw",
      "source": "Allium report revised 2026-10-19, data January-September 2026. Categories are estimates inferred from behavior, not confirmed identities or economic purpose."
    },
    {
      "label": "Historical 2025 adjusted transfers versus classified payments",
      "value": "$4.2T adjusted; $350B-$550B classified payments",
      "source": "BCG/Allium January 2026 paper; gross 2025 transfers above $62T. Adjusted activity is not all commerce. Classified payments are a lower bound with off-chain exclusions."
    }
  ],
  "note": "The 2025 BCG and 2026 Allium observations use different periods and methods. Do not average them, interpret the residual as proven non-payment activity, or compare a quarter's annualized rate with realized annual volume. Historical market series elsewhere retain their original dates."
};

/**
 * Circle's own L1, stated at chain level rather than from coverage.
 * A live testnet and a live mainnet both exist, and reports of "testnet only"
 * come from a docs page that serves the testnet tab by default.
 */
export const arcStatus = {
  "name": "Arc",
  "operator": "Circle Internet Group (NYSE: CRCL)",
  "status": "MAINNET LIVE",
  "launched": "2026-09-16 (New York)",
  "chainId": "5042 (0x13b2)",
  "testnetChainId": "5042002 (0x4cef52)",
  "gas": "USDC, with no volatile native token required",
  "verification": "Circle's November 4, 2026 Q3 release reports public mainnet launch on September 16. Earlier chain probes are historical; no fresh chain probe is claimed for this review.",
  "caveat": "A network launch does not establish recurring commercial use. Circle describes proof of stake, privacy and scalability as roadmap items. ARC genesis mint is not proof of public tradability."
};

/**
 * Open USD (OUSD). Issuer-reported LIVE since 2026-09-30, not announced-only.
 * The teaching point is preserved but relocated: a single dated supply snapshot
 * is not an adoption series, and reserve earnings accrue to partners rather
 * than to holders.
 */
export const openUsdStatus = {
  "name": "Open USD (OUSD)",
  "issuer": "Issued by Bridge Building Inc., a Stripe company. Open Standard, a consortium founded by Coinbase, Mastercard, Shopify, Stripe and Visa, states it is an independent company; the independence claim is about the company, not the issuer.",
  "announced": "Announced 2026-06-30 with \"over 140 businesses\" named on the consortium's own site; founding CEO Zach Abrams",
  "status": "LIVE, issuer-reported. Launched 2026-09-30.",
  "chains": "Base, Ethereum, Solana and Tempo, named by the issuer at launch. Solana went live the same day with free 1:1 mint and burn, per third-party reporting.",
  "supplySnapshot": "Issuer page retrieved 2026-11-18: 976,090,433 OUSD circulating and $978,090,551 headline reserves. Displayed cash $130,237,826 plus Treasury assets $845,862,610 sum to $976,100,436, $1,990,115 below the reserve headline. Reconciliation is UNRESOLVED. The displayed excess also differs by $1 from headline reserves minus supply.",
  "supplyScope": "Issuer self-report with an unresolved panel mismatch, not a reconciled reserve composition or independent attestation check. No insolvency inference follows. Supply is not adoption or payment volume. The unrelated Origin Dollar also uses OUSD.",
  "reserveEarnings": "Open Standard states that partners earn rewards proportional to the supply and activity they drive, with an opportunity to earn equity. These are company statements about partner economics, not token-holder yield or proof of realized payouts.",
  "holderRights": "A holder has a claim against the issuer. Nothing verified here gives a holder direct legal title to the reserve assets or any right to instruct how they are invested, and the reserve assets are not Treasuries alone.",
  "charter": "OCC Decision 1365 dated 2026-02-12 grants preliminary conditional approval, not final authorization to commence business. Bridge's release retrieved 2026-11-05 identifies Bridge Building Inc. as issuer and says Bridge National Trust Bank is not operational and does not issue OUSD. Final authorization remains UNRESOLVED here.",
  "preGuardClaim": "A claim circulating in secondary coverage, that holding OUSD confers direct legal title to the reserve securities and the right to instruct how they are traded, is not supported by any source used here and is contradicted by the partner-not-holder structure. It is not repeated as fact.",
  "marketReaction": "UNRESOLVED. The earlier version of this report attributed a single-day price move at a specific issuer to the announcement as \"plausible, not proven\". No verified price series supports any attribution here, so none is asserted.",
  "members": "Confirmed from the consortium's own partner list: Visa, Mastercard, American Express, Discover, Stripe, BlackRock, BNY, Standard Chartered, DBS, Google, Samsung, IBM, Shopify, Coinbase, Ripple, MetaMask, Fireblocks. Circle and Tether are absent from the list."
};

/**
 * The two funds that sit beside stablecoins rather than in them.
 * Figures are the issuers' own pages, fetched on the date shown.
 */
export const rwaFunds = [
  { product: 'Ondo USDY', issuer: 'Ondo Finance', size: '$2.41B underlying; $1.97B outstanding', asOf: '2026-11-24 (Ondo panels; TVL $2.38B)', backing: 'About 96% US Treasuries held via a bankruptcy-remote structure. Not backed by BUIDL.', note: 'A yield-bearing tokenized note, so it is a security rather than a payment instrument.' },
  { product: 'Ondo OUSG', issuer: 'Ondo Finance', size: '$315.87M', asOf: '2026-11-27 16:00 ET (Ondo panel)', backing: 'Tokenized fund shares; largest sleeve is State Street Galaxy SWEEP at roughly 45%, with BUIDL at roughly 30%.', note: 'Note the correction: earlier secondary reporting said OUSG was mostly BUIDL-backed. It is not.' },
  { product: 'BlackRock BUIDL', issuer: 'BlackRock / Securitize', size: '$1.31B measured on all nine chains', asOf: '2026-11-29, totalSupply read on Ethereum, Tempo, BNB, Avalanche, Optimism, Polygon, Arbitrum, Aptos and Solana at $1.0000 target NAV', backing: 'Tokenized money market fund shares. A tokenized fund share is a fund interest; the underlying securities are owned by the fund. The two are legally and economically distinct.', note: 'Current fund-specific AUM is UNRESOLVED, so no range is presented as one. Dated secondary reports for the same fund are listed in buidlSecondaryReports rather than merged into a single figure. Securitize\'s November 9, 2026 release reports $4.8 billion total Tokenized Assets on Platform as of September 30, 2026, and a $5.0 billion quarterly average. That is platform-wide, not BUIDL AUM, and is not substituted for it. The earlier $4.3 billion figure remains the June 30, 2026 platform observation. The only primary BUIDL figure on file is a cumulative gross sales number on a Form D/A, which is not AUM. BRSRV is a separate GENIUS-Act reserve vehicle, not a successor product.' },
];

/**
 * BUIDL: three differently dated secondary figures for one fund, kept apart on
 * purpose. Merging them into a "current range" would imply a currency and a
 * single valuation basis that none of them has. The gap is retained, not closed.
 */
export const buidlSecondaryReports = {
  status: 'No current BUIDL AUM is asserted. Each figure below is an attributed, dated secondary report.',
  reports: [
    { figure: 'about $2.5B to $2.9B', asOf: 'early July 2026', source: 'Secondary aggregator reporting; the same source notes BUIDL became tradeable on Uniswap via UniswapX in February 2026' },
    { figure: 'about $2.7B, alongside Circle USYC at about $3.0B; the same compilation elsewhere gives both funds as each about $2.4B to $3.0B', asOf: 'August 2026', source: 'A separate compilation citing DefiLlama' },
    { figure: 'approximately $2.4B, deployed across eight named chains', asOf: 'May 2026', source: 'Secondary research-house reporting' },
  ],
  attributionCorrection: 'An earlier version of this report cited the aggregator capture for the $2.7B figure. That capture contains no such figure: its only 2.7 is a $2.7 trillion 2030 DeFi-deployment projection, a different quantity in a different unit. The $2.7B figure is sourced to the DefiLlama-citing compilation instead.',
  issuerSide: 'Securitize\'s Q2 2026 release reports $4.3B total tokenized AUM as of 2026-06-30, platform-wide, and separately quotes approximately $5.0B managed onchain. Neither is BUIDL fund AUM and neither is substituted for it.',
  measuredTotal: 'On 2026-11-29 every chain the fund names was read directly: Ethereum 167,008,572.77 tokens, Avalanche 356,990,261.05, Solana 380,921,023.41, BNB Chain 278,026,519.82, Aptos 59,544,196.45, Optimism 26,618,497.64, Tempo 17,204,773.77, Arbitrum 12,650,904.12 and Polygon 8,995,599.04, totalling 1,307,960,348.07 at the $1.0000 target NAV, or $1.308B. CoinGecko reports the same fund 18 percent higher at $1.547B, and its own platform map names the same nine chains read here, with the I-class coin empty, so the difference sits in the supply it sources rather than in an unread chain; the direct read is the one published because it reproduces chain by chain.',
  whyTheOlderReportsReadHigh: 'The three dated reports above sit 35 to 50 percent above that bound, and the widest is also the oldest. They are kept as attributed history and are no longer presented as a current range. A Moody assessment reported by Crane Data on 2026-05-20 put AUM at about $2.3B, the nearest dated third-party statement, still not an issuer figure.',
  whyNoFiling: 'The fund is a BVI company relying on ICA 3(c)(7) and files Form D only: 2024-03-18 and two amendments, 2025-07-18 and 2026-07-27. No N-MFP, N-CSR or 10-K exists, Item 12 reads decline to disclose, and the only dollar figure is $5,135,523,412 of cumulative gross sales rather than assets under management.',
  whatWouldCloseIt: 'A dated BUIDL-specific issuer or administrator disclosure with chain aggregation and a stated valuation basis.',
};

/**
 * Tokenized-value depth. Headline tokenized value counts committed and
 * represented assets; weekly public movement counts something else. Both are
 * stated, with their separate denominators, and neither is silently merged.
 */
export const rwaDepth = {
  headline: 'Reported value and actual weekly movement are different measurements',
  reportedValue: 'About $33.5B of tokenized real-world-asset value excluding stablecoins in early July 2026 (rwa.xyz), against a separate "represented" or pipeline figure near $345B that counts assets committed to tokenization but not yet freely tradable. Conflating those two is the single largest available error on this topic.',
  transferActivity: 'Of 1,289 tested tokenized assets above $100,000, 910 recorded zero weekly transfers and 379 recorded movement. That is 70.60% by count. By value, the publisher reports $32.9B without transfers against $26.2B active, stated as 56% of the value measured for transfer activity.',
  denominatorNote: 'The two percentages have different denominators and must not be swapped. Reproduced from the article\'s rounded components, $32.9B is 55.67% of the $59.1B transfer-measured subset; against the publisher\'s separate $60B market base it is 54.83%. The bases are not interchangeable.',
  dataDate: 'Article published 2026-07-02. The publisher\'s report landing page separately dates its data to 2026-05-31 and gives a $60B market size. The precise transfer week, exclusions and full methodology are UNRESOLVED.',
  interpretation: 'This establishes low reported weekly transfer activity, not economically idle capital. About $27B of the reported dormant value came from "represented" assets, which the publisher says were not necessarily designed for public secondary-market movement. A ledger-style holding can still perform useful economic functions off-chain.',
  defiShare: 'About 10% of tokenized RWA value flows into DeFi protocols, per the same secondary source; the definition of deployment is not given, so it is a single uncorroborated figure.',
  notEstablished: 'This evidence does not establish economic substitution between tokenized assets and stablecoins, and a tokenized fund share does not equal ownership of the underlying asset.',
  url: 'https://beincrypto.com/reality-of-rwa-tokenization-2026/',
};

/**
 * Reserve-income distribution. Open Standard's partner payout is not a new
 * category: Circle already discloses balance-linked distribution costs. What
 * cannot be compared is generosity, because like-for-like terms are missing.
 */
export const distributionEconomics = {
  "headline": "Paying distributors is not new, and the comparison is not available",
  "incumbent": "Circle's November 4, 2026 Q3 release reports $657.624M reserve income and $409.169M distribution and transaction costs for the quarter ended September 30: 62.2193%. The separate $2.465M other costs are excluded from this ratio. The historical Q2 filing describes balance-linked arrangements with Coinbase and Binance.",
  "namedTerms": "The historical Q2 2026 filing, rechecked November 5, discloses Coinbase distribution costs of $324.6M for the quarter and $655.3M for the first half. Its arrangement allocates amounts after issuer retention and approved third-party allocations. The issuer-retention amount is undisclosed. Those are historical named terms, not a current universal distributor rate.",
  "caveat": "The headline cost line combines distribution and transaction costs, so the distribution-only portion cannot be isolated from it. The named Coinbase figures come from a separate disclosure and are a named arrangement, not a universal distributor rate.",
  "challenger": "Open Standard states that reserve earnings go to partners, and that founders and participating partners can earn equity based on the supply and activity they drive. Bridge reports over $1 billion issued across stablecoins including OUSD; none of that is a partner payout figure.",
  "conclusion": "Routing reserve earnings to partners is a redistribution of an existing industry practice, not its introduction. The novelty claim is not established by this evidence. Whether Open Standard is more or less generous is UNRESOLVED: partial Circle terms are now evidenced, but a comparable Open Standard contract and realized payments are still missing, and one disclosed rate does not settle a comparison.",
  "unresolved": "UNRESOLVED: like-for-like net-of-fee contracts, issuer retention amounts and realized payouts on both sides.",
  "circleUrl": "https://s206.q4cdn.com/265218871/files/doc_earnings/2026/q3/earnings-result/3Q26-Earnings-Release.pdf"
};

export const sources = [
  {"id": "tether-q2-2026", "label": "Tether - Q2 2026 attestation release ($1.5B net operating profit claim)", "url": "https://tether.io/news/tether-posts-strong-q2-performance-generates-1-5b-net-operating-profit-maintains-4-11b-reserve-buffer-and-expands-gold-holdings-to-more-than-146-tons/"},
  {"id": "genius-pl119-27", "label": "US Code - 12 U.S.C. 5903 (GENIUS Act Sec. 4), yield prohibition and 93-day reserve cap", "url": "https://uscode.house.gov/view.xhtml?req=granuleid:USC-prelim-title12-section5903&num=0&edition=prelim"},
  {"id": "x402-foundation", "label": "x402 Foundation homepage, retrieved November 5, 2026; current counter not established", "url": "https://x402.org/"},
  {"id": "x402scan", "label": "x402scan (Merit Systems) - live x402 transaction index", "url": "https://www.x402scan.com/"},
  {"id": "trm-x402", "label": "TRM Labs - \"Who's actually paying? Measuring AI agent payments on-chain\"", "url": "https://www.trmlabs.com/trm-tech-blog/whos-actually-paying-measuring-ai-agent-payments-onchain"},
  {"id": "solana-x402-september-2026", "label": "Solana Foundation - Payments on Solana: September 2026 in Five Stories (76% of x402 transactions, Aug 22-Sep 19)", "url": "https://solana.com/news/payments-on-solana-september-2026-in-five-stories"},
  {"id": "mcglynn-x402-frozen", "label": "Historical secondary observation of the former x402 counter; not current homepage status", "url": "https://www.danielmcglynn.com/the-x402-counter-has-shown-the-same-four-numbers-since-march/"},
  {"id": "spotedcrypto-x402", "label": "SpotedCrypto - TRM x402 report synthesis and tracker divergence (2026)", "url": "https://www.spotedcrypto.com/trm-labs-x402-ai-agent-payments-report-2026/"},
  {"id": "x402stats-methodology", "label": "x402stats.io - methodology: raw totals differ by window, dust truncation and facilitator coverage", "url": "https://x402stats.io/methodology"},
  {"id": "bitquery-x402", "label": "Bitquery - x402 AI agent payments on-chain audit", "url": "https://bitquery.io/investigations/x402-ai-agent-payments-audit"},
  {"id": "keyrock-agent", "label": "Keyrock - \"Who Pays the Agent?\" (median ticket size, $0.30 card-fee floor)", "url": "https://keyrock.com/who-pays-the-agent/"},
  {"id": "visa-artemis-agentic", "label": "Visa + Artemis Analytics - Agentic Payments from the Ground Up (PDF)", "url": "https://www.visa.com/vcom-assets/content/dam/visa/reimagine-visa/thought-leadership/documents/agentic-payments-report.pdf"},
  {"id": "stripe-mpp", "label": "Stripe - Machine Payments Protocol launch post", "url": "https://stripe.com/blog/machine-payments-protocol"},
  {"id": "tempo-mainnet", "label": "Tempo - mainnet launch (MPP introduced alongside)", "url": "https://tempo.xyz/blog/mainnet"},
  {"id": "mpp-overview", "label": "MPP - protocol overview (co-authored by Tempo and Stripe)", "url": "https://mpp.dev/overview"},
  {"id": "acp-docs", "label": "Agentic Commerce Protocol (ACP) - documentation", "url": "https://www.agenticcommerce.dev/docs"},
  {"id": "ap2-protocol", "label": "AP2 - Agent Payments Protocol homepage", "url": "https://ap2-protocol.org/"},
  {"id": "fido-ap2", "label": "FIDO Alliance - trusted AI agent interactions standards", "url": "https://fidoalliance.org/fido-alliance-to-develop-standards-for-trusted-ai-agent-interactions/"},
  {"id": "visa-tap-dev", "label": "Visa - Trusted Agent Protocol (TAP) capability page", "url": "https://developer.visa.com/capabilities/trusted-agent-protocol"},
  {"id": "visa-tap-pr", "label": "Visa - press release: \"hundreds\" of agent-initiated transactions (Dec 2025)", "url": "https://usa.visa.com/about-visa/newsroom/press-releases.releaseId.21961.html"},
  {"id": "cdp-x402", "label": "Coinbase CDP - x402 (vendor self-report on payment count)", "url": "https://docs.cdp.coinbase.com/x402/welcome"},
  {"id": "erc8004", "label": "ERC-8004 - Trustless Agents (draft; payments explicitly out of scope)", "url": "https://eips.ethereum.org/EIPS/eip-8004"},
  {"id": "circle-arc-mainnet", "label": "Circle - press release: Arc mainnet launch (2026-09-16)", "url": "https://www.circle.com/pressroom/circle-launches-arc-mainnet-an-economic-operating-system-for-the-internet"},
  {"id": "arc-rpc", "label": "Arc mainnet JSON-RPC endpoint (chain ID probe)", "url": "https://rpc.mainnet.arc.io"},
  {"id": "open-standard", "label": "Open Standard / Open USD - consortium site and partner list", "url": "https://joinopenstandard.com/"},
  {"id": "open-standard-intro", "label": "Open Standard - \"Introducing Open USD\" announcement (2026-06-30)", "url": "https://joinopenstandard.com/blog/introducing-open-usd"},
  {"id": "ondo-usdy", "label": "Ondo Finance - USDY product page (size and backing)", "url": "https://ondo.finance/usdy"},
  {"id": "ondo-ousg", "label": "Ondo Finance - OUSG product page (size and sleeve composition)", "url": "https://ondo.finance/ousg"},
  {"id": "buidl-formd", "label": "SEC EDGAR - BUIDL Form D/A (cumulative gross sales, not AUM)", "url": "https://www.sec.gov/Archives/edgar/data/2013810/000201381026000002/primary_doc.xml"},
  {"id": "securitize-buidl", "label": "Securitize - BUIDL fund page (no issuer-published AUM)", "url": "https://securitize.io/blackrock/buidl"},
  {"id": "defillama-stablecoincharts", "label": "DefiLlama - total stablecoin market cap series (growth computation)", "url": "https://stablecoins.llama.fi/stablecoincharts/all"},
  {"id": "tic", "label": "US Treasury TIC - Major Foreign Holders of Treasuries", "url": "https://ticdata.treasury.gov/Publish/mfh.txt"},
  {"id": "tether-transp", "label": "Tether transparency / reserves attestation", "url": "https://tether.to/en/transparency/"},
  {"id": "circle-transp", "label": "Circle reserve report", "url": "https://www.circle.com/en/transparency"},
  {"id": "congress-genius", "label": "Congress.gov - GENIUS Act (S.1582)", "url": "https://www.congress.gov/bill/119th-congress/senate-bill/1582"},
  {"id": "morganlewis-genius", "label": "Morgan Lewis - GENIUS Act breakdown", "url": "https://www.morganlewis.com/pubs/2025/07/genius-act-passes-in-us-congress-a-breakdown-of-the-landmark-stablecoin-law"},
  {"id": "coingecko-svb", "label": "CoinGecko Research - Stablecoin Supply Impacted by SVB", "url": "https://www.coingecko.com/research/publications/stablecoins-supply-svb-impact"},
  {"id": "cnbc-svb", "label": "CNBC - USDC breaks dollar peg", "url": "https://www.cnbc.com/2023/03/11/stablecoin-usdc-breaks-dollar-peg-after-firm-reveals-it-has-3point3-billion-in-svb-exposure.html"},
  {"id": "sd-terra", "label": "ScienceDirect - Anatomy of a Stablecoin failure (Terra-Luna)", "url": "https://www.sciencedirect.com/science/article/abs/pii/S1544612322005359"},
  {"id": "reuters-terra", "label": "Reuters - TerraUSD falls to 30 cents", "url": "https://www.reuters.com/technology/dollar-pegged-stablecoin-terrausd-falls-30-cents-2022-05-11/"},
  {"id": "binance-terra", "label": "Binance - The Collapse of LUNA and UST", "url": "https://www.binance.com/en/square/post/22931497315953"},
  {"id": "ecb-mpb", "label": "ECB Macroprudential Bulletin - euro stablecoins and sovereign bonds", "url": "https://www.ecb.europa.eu/press/financial-stability-publications/macroprudential-bulletin/html/ecb.mpbu202604_05.en.html"},
  {"id": "fed-feds", "label": "Federal Reserve FEDS Note - Banks in the Age of Stablecoins", "url": "https://www.federalreserve.gov/econres/notes/feds-notes/banks-in-the-age-of-stablecoins-implications-for-deposits-credit-and-financial-intermediation-20251217.html"},
  {"id": "bis-wp1370", "label": "BIS Working Paper 1370 - Dollarisation and monetary control", "url": "https://bis.org/publ/work1370.pdf"},
  {"id": "bis-aer", "label": "BIS Annual Economic Report - Anchoring trust in money", "url": "https://www.bis.org/publications/iii-anchoring-trust-money-innovation-beyond-stablecoins_2.pdf"},
  {"id": "imf-par-to-pressure", "label": "IMF WP 2026/005 - From Par to Pressure", "url": "https://www.imf.org/en/publications/wp/issues/2026/01/16/from-par-to-pressure-liquidity-redemptions-and-fire-sales-with-a-systemic-stablecoin-573271"},
  {"id": "coingecko-rwa", "label": "CoinGecko Research - RWA Report 2026", "url": "https://www.coingecko.com/research/publications/rwa-report-2026"},
  {"id": "rwa-xyz", "label": "rwa.xyz - RWA tokenization market data", "url": "https://rwa.xyz"},
  {"id": "defillama-stables", "label": "DefiLlama - Stablecoins dashboard", "url": "https://defillama.com/stablecoins"},
  {"id": "coindesk-tether-q1", "label": "CoinDesk - Tether Q1 2026 attestation results", "url": "https://www.coindesk.com/business/2026/05/01/tether-posts-usd1-04-billion-q1-profit-reaches-usd8-23-billion-reserve-buffer"},
  {"id": "worldbank-remittance", "label": "World Bank Remittance Prices Worldwide Issue 53 Q1 2025", "url": "https://remittanceprices.worldbank.org/sites/default/files/rpw_main_report_and_annex_q125_1_0.pdf"},
  {"id": "chainalysis-geo", "label": "Chainalysis Geography of Cryptocurrency 2025", "url": "https://www.chainalysis.com/reports/2025-geography-of-cryptocurrency-report/"},
  {"id": "visa-stablecoins", "label": "Visa - Stablecoin settlement live in the US", "url": "https://usa.visa.com/about-visa/newsroom/press-releases.releaseId.21951.html"},
  {"id": "reuters-uk", "label": "Reuters - UK dilutes stablecoin capital requirement", "url": "https://www.reuters.com/business/finance/uk-dilutes-stablecoin-capital-requirement-final-crypto-rulebook-2026-06-29/"},
  {"id": "hkma-ord", "label": "HKMA - Stablecoin issuers regulatory regime (Hong Kong)", "url": "https://www.hkma.gov.hk/eng/key-functions/international-financial-centre/stablecoin-issuers/"},
  {"id": "cbuae-reg", "label": "CBUAE Payment Token Services Regulation", "url": "https://rulebook.centralbank.ae/en/rulebook/payment-token-services-regulation"},
  {"id": "tiger-research-asia", "label": "Tiger Research - 2026 Asia Stablecoin Market Outlook", "url": "https://reports.tiger-research.com/p/2026-asia-stablecoin-market-overview-eng"},
  {"id": "scorechain-mica", "label": "Scorechain - EU Stablecoin Regulation under MiCA", "url": "https://www.scorechain.com/blog/eu-stablecoin-regulation-mica"},
  {"id": "nyfed-sr1185", "label": "NY Fed Staff Report 1185 - Stablecoin Disintermediation", "url": "https://www.newyorkfed.org/research/staff_reports/sr1185"},
  {"id": "whitehouse-cea", "label": "White House CEA - Effects of stablecoin yield prohibition on bank lending", "url": "https://www.whitehouse.gov/research/2026/04/effects-of-stablecoin-yield-prohibition-on-bank-lending/"},
  {"id": "occ-nprm", "label": "OCC Bulletin 2026-3 - GENIUS Act NPRM", "url": "https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-3.html"},
  {"id": "fdic-nprm", "label": "FDIC - GENIUS Act proposed rulemaking (FIL 2026)", "url": "https://www.fdic.gov/news/financial-institution-letters/2026/notice-proposed-rulemaking-establish-genius-act"},
  {"id": "stablecoinbeat-mc", "label": "Stablecoin Beat - Total market capitalization series (Sep 2026)", "url": "https://stablecoinbeat.com/charts/market-cap"},
  {"id": "bitsgap-supply", "label": "Bitsgap - Stablecoin supply vs depeg, 2026 data", "url": "https://bitsgap.com/blog/stablecoin-supply-a-leading-market-signal"},
  {"id": "netcoins-usde", "label": "Netcoins - Ethena USDe depeg during the Oct 11, 2025 crash", "url": "https://www.netcoins.com/blog/ethenas-usde-depeg-an-overview-and-its-relation-to-the-ena-token"},
  {"id": "messari-usde", "label": "Messari - Ethena USDe (Oct 2025 Binance $0.65 print)", "url": "https://messari.io/project/ethena-usde"},
  {"id": "coinbase-usd1", "label": "Coinbase - USD1 (World Liberty Financial) market data", "url": "https://www.coinbase.com/price/usd1-wlfi"},
  {"id": "stablecoinbeat-reg", "label": "Stablecoin Beat - Global stablecoin regulation tracker (Sep 2026)", "url": "https://stablecoinbeat.com/regulation/"},
  {"id": "stablecoin-insider", "label": "Stablecoin Insider - depeg insurance", "url": "https://stablecoininsider.org/stablecoin-depeg-insurance/"},
  {"id": "stablecoin-insider-clarity", "label": "Stablecoin Insider - CLARITY Act Treasury stablecoin circuit breaker", "url": "https://stablecoininsider.org/clarity-act-treasury-stablecoin-circuit-breaker/"},
  {"id": "cointelegraph-jcb", "label": "Cointelegraph - JCB signs Circle MOU for Japan stablecoin payments", "url": "https://cointelegraph.com/news/japans-jcb-signs-mou-with-circle-to-explore-usdc-payments-and-cross-border-settlements"},
  {"id": "cointelegraph-uk", "label": "Cointelegraph - Bank of England innovation mandate covers stablecoins", "url": "https://cointelegraph.com/news/uk-boe-innovation-mandate-stablecoins"},
  {"id": "genius-text", "label": "GENIUS Act enacted text (Sec. 4 reserve classes, Sec. 20 commencement trigger)", "url": "https://www.congress.gov/bill/119th-congress/senate-bill/1582/text"},
  {"id": "genius-reserve-classes", "label": "GENIUS Act Sec. 4(a)(1)(A) eligible reserve classes (eight, not T-bills only)", "url": "https://uscode.house.gov/view.xhtml?req=granuleid:USC-prelim-title12-section5903&num=0&edition=prelim"},
  {"id": "kansascityfed-bulletin", "label": "Kansas City Fed Economic Bulletin - stablecoins and Treasury demand (HTML corrected 2026-09-22; internal arithmetic unreconciled)", "url": "https://www.kansascityfed.org/research/economic-bulletin/stablecoins-could-increase-treasury-demand-but-only-by-reducing-demand-for-other-assets/"},
  {"id": "kansascityfed-pdf", "label": "Kansas City Fed Economic Bulletin PDF (reader-cache freshness unknown; differing component figures)", "url": "https://www.kansascityfed.org/documents/11132/EconomicBulletin25Jacewitz0808.pdf"},
  {"id": "fed-banks-stablecoins", "label": "Federal Reserve FEDS Note (2025-12-17) - Banks in the Age of Stablecoins", "url": "https://www.federalreserve.gov/econres/notes/feds-notes/banks-in-the-age-of-stablecoins-implications-for-deposits-credit-and-financial-intermediation-20251217.html"},
  {"id": "tether-q1-2026", "label": "Tether - Q1 2026 attestation: about $183B token liabilities and about $141B direct and indirect T-bill exposure (2026-03-31)", "url": "https://tether.io/news/tether-posts-1-04b-q1-2026-profit-despite-highly-volatile-global-markets-reaches-all-time-highs-8-23b-reserve-buffer-and-maintains-u-s-treasury-heavy-backing/"},
  {"id": "market-cap-2026-08", "label": "Total stablecoin market cap measurement, 2026-08-13, one aggregator via secondary compilation", "url": "https://reap.global/blog/stablecoin-statistics-2026"},
  {"id": "circle-10q-q2-2026", "label": "Circle - Form 10-Q for the quarter ended 2026-06-30 (balance-linked distribution costs, named Coinbase terms)", "url": "https://www.sec.gov/Archives/edgar/data/1876042/000187604226000248/crcl-20260630.htm"},
  {"id": "bcg-allium-payments", "label": "BCG and Allium, January 2026 paper: 2025 adjusted transfers versus classified goods-and-services payments", "url": "https://www.bcg.com/assets/2026/white-paper-stablecoin-payments-truth-behind-numbers.pdf"},
  {"id": "open-usd-live-os", "label": "Open Standard - Open USD is live (issued by Bridge, a Stripe company; reserves at BlackRock, Lead Bank and BNY)", "url": "https://joinopenstandard.com/blog/open-usd-is-live"},
  {"id": "bridge-ousd-live", "label": "Bridge - OUSD issued by Bridge (launch chains, conditional OCC approval for Bridge National Trust Bank)", "url": "https://www.bridge.xyz/blog/ousd-is-live-issued-by-bridge"},
  {"id": "bridge-ousd-reserves", "label": "Bridge OUSD reserve panel, 2026-11-05 16:00 UTC; reserve-component reconciliation unresolved", "url": "https://reserves.bridge.xyz/ousd"},
  {"id": "open-standard-structure", "label": "Open Standard - company structure and leadership (partner equity tied to supply and activity; shareholder board)", "url": "https://joinopenstandard.com/blog/company-structure-and-leadership"},
  {"id": "solana-compass-ousd", "label": "Solana Compass - Open USD goes live on Solana with free 1:1 mint and burn (2026-09-30)", "url": "https://solanacompass.com/news/open-standards-ousd-stablecoin-goes-live-on-solana"},
  {"id": "occ-circle-conditional", "label": "OCC - conditional approval, Circle trust bank application (2025-12-12; preliminary and conditional, not final authorization)", "url": "https://www.occ.gov/news-issuances/news-releases/2025/nr-occ-2025-125a.pdf"},
  {"id": "occ-five-charters", "label": "OCC release 2025-125 - five conditional trust-bank charter approvals (not an exhaustive current register)", "url": "https://www.occ.gov/news-issuances/news-releases/2025/nr-occ-2025-125.html"},
  {"id": "cnbc-circle-charter", "label": "CNBC (2026-07-10) - secondary report of later Circle trust-bank approval under the name Circle National Trust", "url": "https://www.cnbc.com/2026/07/10/circle-gets-an-occ-bank-charter-as-stablecoin-competition-heats-up-shares-surge-14percent.html"},
  {"id": "bitquery-x402-bots", "label": "Bitquery - two automated loops are 83% of the agent payments found (13.2M on Base, 5.7M one-cent on Polygon)", "url": "https://bitquery.io/investigations/x402-ai-agent-payments-audit"},
  {"id": "chainalysis-x402-ping", "label": "Chainalysis (2026-06-03) - x402 growth driven substantially by meme-coin farming; PING pay-to-mint over 150,000 transactions in month one", "url": "https://www.chainalysis.com/blog/x402-agentic-payments-adoption/"},
  {"id": "rwa-reports-value", "label": "CryptoRank (2026-07-15) - tokenized RWA about $33.5B reported versus about $345B represented (two different measures)", "url": "https://cryptorank.io/news/feed/d6bff-rwa-tokenization-news-today"},
  {"id": "beincrypto-transfer-activity", "label": "BeInCrypto (2026-07-02) - 910 of 1,289 assets above $100,000 with zero weekly transfers (70.60% by count, 56% by value, different denominators)", "url": "https://beincrypto.com/reality-of-rwa-tokenization-2026/"},
  {"id": "beincrypto-report-landing", "label": "BeInCrypto report landing page - data dated 2026-05-31, $60B market base (a different denominator again)", "url": "https://research.beincrypto.com/tokenization-2026-report-first-edition"},
  {"id": "spark-buidl", "label": "Spark Money (May 2026) - BUIDL about $2.4B across eight named chains (secondary, not an issuer AUM disclosure)", "url": "https://www.spark.money/research/rwa-tokenization-bitcoin-blockchain"},
  {"id": "securitize-q2-2026", "label": "Securitize - Q2 2026 results (2026-08-12): $4.3B platform tokenized AUM as of 2026-06-30, not BUIDL fund AUM", "url": "https://investors.securitize.io/news/news-details/2026/Securitize-Reports-Second-Quarter-2026-Results/default.aspx"},
  {"id": "hk-cap656", "label": "HK e-Legislation - Cap. 656 Stablecoins Ordinance (Schedule 2 reserve and redemption criteria)", "url": "https://www.elegislation.gov.hk/hk/cap656"},
  {"id": "hkma-stablecoin-guideline", "label": "HKMA - Guideline on Supervision of Licensed Stablecoin Issuers (Aug 2025), paras 2.5.2 and 3.3.2 on trust arrangements and legal opinions", "url": "https://www.hkma.gov.hk/media/eng/doc/key-functions/ifc/stablecoin-issuers/Guideline_on_supervision_of_licensed_stablecoin_issuers_eng.pdf"},
  {"id": "mica-art-3", "label": "ESMA - MiCA Article 3 definitions (asset-referenced token is not an e-money token; e-money token references one official currency)", "url": "https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-3-definitions"},
  {"id": "mica-art-36", "label": "ESMA - MiCA Article 36 reserve of assets (legal segregation and no creditor recourse; asset-referenced tokens only)", "url": "https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-36-obligation-have-reserve-assets"},
  {"id": "mica-art-39", "label": "ESMA - MiCA Article 39 right of redemption (asset-referenced tokens, including reserve assets on issuer failure)", "url": "https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-39-right-redemption"},
  {"id": "mica-art-48", "label": "ESMA - MiCA Article 48 e-money tokens deemed electronic money; EMD Titles II and III apply", "url": "https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-48-requirements-offer-public-or"},
  {"id": "mica-art-49", "label": "ESMA - MiCA Article 49 e-money token holder claim, redemption at any time at par, no fee", "url": "https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-49-issuance-and-redeemability-e"},
  {"id": "mica-art-54", "label": "ESMA - MiCA Article 54 safeguarding of funds for e-money tokens under EMD Article 7(1)", "url": "https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-54-investment-funds-received"},
  {"id": "mica-art-55", "label": "ESMA - MiCA Article 55 recovery and redemption plans; Title III Chapter 6 applies to e-money tokens", "url": "https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-55-recovery-and-redemption-plans"},
  {"id": "mica-art-149", "label": "ESMA - MiCA Article 149 application dates; Titles III and IV apply from 2024-06-30", "url": "https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-149-entry-force-and-application"},
  {"id": "emd-art-7", "label": "Directive 2009/110/EC Article 7 safeguarding requirements; method left to national law", "url": "https://www.legislation.gov.uk/eudr/2009/110/article/7"},
  {"id": "mas-p015-2026", "label": "MAS - Consultation P015-2026, proposed amendments to the Payment Services Act for stablecoin regulation (closed 2026-10-16)", "url": "https://www.mas.gov.sg/publications/consultations/2026/consultation-on-proposed-amendments-to-the-payment-services-act-for-stablecoin-regulation"},
  {"id": "mas-p015-paper", "label": "MAS - P015-2026 consultation paper (Sep 2026), reserve trust and orderly redemption proposals", "url": "https://www.mas.gov.sg/-/media/mas-media-library/publications/consultations/pd/2026/sept-2026_consultation-paper-on-proposed-amendments-to-ps-act-for-stablecoins-regulation/consultation-paper-on-proposed-amendments-to-ps-act-for-stablecoins-regulation_vfinal.pdf"},
  {"id": "mas-annex-c", "label": "MAS - P015-2026 Annex C, draft Payment Services Act amendments (clause 21B)", "url": "https://www.mas.gov.sg/-/media/mas-media-library/publications/consultations/pd/2026/sept-2026_consultation-paper-on-proposed-amendments-to-ps-act-for-stablecoins-regulation/annex-c_consolidated-ps-act-amendment_vfinal.pdf"},
  {"id": "genius-plaw-119-27", "label": "Public Law 119-27, GENIUS Act, Section 11 insolvency priority and Section 20 effective date", "url": "https://www.congress.gov/119/plaws/publ27/PLAW-119publ27.pdf"},
  {"id": "report-full-2026-10-02", "label": "StableSense Research - State of Stablecoins, full dated report (2026-10-02)", "url": "./state-of-stablecoins-2026-10-02.md"},
  {"id": "occ-final-2026-50", "label": "OCC final GENIUS rule, October 21, 2026; January 18, 2027 effective date", "url": "https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-50.html"},
  {"id": "tether-q3-2026", "label": "Tether Q3 issuer release, October 30; September 30 balances", "url": "https://tether.io/news/tether-generates-1-5-billion-in-q3-net-operating-profit-as-reserve-buffer-doubles-to-almost-8-billion/"},
  {"id": "circle-q3-2026", "label": "Circle Q3 unaudited results, November 4, 2026", "url": "https://s206.q4cdn.com/265218871/files/doc_earnings/2026/q3/earnings-result/3Q26-Earnings-Release.pdf"},
  {"id": "circle-reserves-september-2026", "label": "Circle September reserve examination report, October 26, 2026", "url": "https://6778953.fs1.hubspotusercontent-na1.net/hubfs/6778953/USDCAttestationReports/2026/2026%20USDC_Examination%20Report%20September%2026.pdf"},
  {"id": "bridge-occ-conditional", "label": "OCC Bridge preliminary conditional order, February 12, 2026", "url": "https://www.occ.gov/topics/charters-and-licensing/interpretations-and-actions/2026/cd1365.pdf"},
  {"id": "allium-q3-2026", "label": "Allium State of Stablecoins and Payments Q3 2026, revised October 19", "url": "https://www.allium.so/reports/state-of-stablecoins-and-payments-q3-2026"},
  {"id": "citi-2030", "label": "Citi Stablecoins2030, September 25, 2025 forecast", "url": "https://www.citigroup.com/global/insights/stablecoins-2030"},
  {"id": "hkma-register", "label": "HKMA licensee register, retrieved November 5, 2026; last revision April 23", "url": "https://www.hkma.gov.hk/eng/regulatory-resources/registers/register-of-licensed-stablecoin-issuers/"},
  {"id": "sky-litepsm", "label": "Sky LitePSM documentation, retrieved November 5, 2026", "url": "https://developers.skyeco.com/protocol/liquidity/litepsm/"},
  {"id": "ethena-design", "label": "Ethena documentation, retrieved November 5, 2026; design not current allocations", "url": "https://docs.ethena.fi/"},
  {"id": "circle-bank-final-issuer", "label": "Circle July 10, 2026 issuer announcement of final bank approval", "url": "https://www.circle.com/pressroom/circle-receives-final-occ-approval-to-establish-national-trust-bank"}
];

// --- latest-research edition (2026-11-05 reconciliation) -------------------
// The corrections below are changes made to this page's own text when the
// stored primary sources were re-read on the review date. They are listed so a
// reader who saw an earlier version can see what moved and why, not appended
// quietly under the superseded claim. Each entry names the corrected state and
// what the earlier text asserted, so neither is left standing alone.
export const latestResearchCorrections = [
  {"title": "The FDIC rule is final, not proposed", "body": "An earlier note in this edition described FDIC 3064-AG19 as a proposed rule received 2026-11-20. OIRA's under-review report for the 2026-11-29 run date records STAGE Final Rule and DATE_RECEIVED 2026-11-18, the same receipt date as FinCEN 1506-AB73. The Unified Agenda entry that shows proposed stage is the older Spring 2026 snapshot. Both stablecoin rules are final, both are still under review, and neither has been published.", "asOf": "OIRA report run 2026-11-29"},
  {"title": "The Treasury ranking was a quarter and three years stale at once", "body": "Ten rows dated January 2023 sat inside a ranking whose other rows were June 2026, so the implied order was wrong: Cayman read sixth at 285.3 and is fifth at 486.8, while Canada, Luxembourg and Ireland all move. Every sovereign row is now the September 2026 TIC table released 2026-11-18, Japan 1,063.1, United Kingdom 985.8, China 563.9, against 9,241.2 in total. Germany does not appear in that table and its old row was removed rather than carried.", "asOf": "TIC September 2026, released 2026-11-18"},
  {"title": "BUIDL is now measured, not estimated", "body": "Every chain the fund names was read directly on 2026-11-29. Ethereum 167,008,572.77 tokens, Avalanche 356,990,261.05, Solana 380,921,023.41, BNB Chain 278,026,519.82, Aptos 59,544,196.45, Optimism 26,618,497.64, Tempo 17,204,773.77, Arbitrum 12,650,904.12 and Polygon 8,995,599.04, totalling 1,307,960,348.07 at the $1.0000 target NAV, or $1.308B. The three dated secondary reports of $2.4B to $2.9B sit 83 to 122 percent above that measured total and are kept only as attributed history. The fund is a BVI 3(c)(7) company that files Form D only, so no fund-level AUM filing exists by design and Item 12 reads decline to disclose; the tokens themselves are countable and now are.", "asOf": "2026-11-29; Form D amendments to 2026-07-27"},
  {"title": "UST was twelve cents on 13 May, not one cent", "body": "CNBC on 13 May 2022 quoted about 12 cents from CoinGecko, a Swiss National Bank paper says it fell to 10 cents, and the sub-one-cent level is dated to June 2022. No captured venue print shows a cent on 13 May; Binance's last daily low before delisting was 0.24. The case low is now stated as 12 May cents with the June low named separately.", "asOf": "sources 2022 and 2023; corrected 2026-11-29"},
  {"title": "The USDe low is a venue print from late on 10 October", "body": "The $0.65 print on Binance is timestamped 21:54 UTC on 2025-10-10, not 11 October, and it cleared within 86 minutes on the venue while DEX prices held. The earlier explanation, that hedges rebalanced, is not supported; Binance later paid $283M over the incident. The case now says what the record shows.", "asOf": "venue timestamps captured 2026-11-29"},
  {"title": "x402 counters moved and the panel is bucketed, not cumulative", "body": "The panel read 4.22M transactions and $1.65M on 2026-11-05 and reads 8M transactions, $2.07M, 41.72K buyers and 14K sellers under the site's Past 30 Days control on 2026-11-29. Because the control selects a bucket rather than a cumulative total, the two readings are not one series, and a falling number between them is a change of bucket, not a reversal.", "asOf": "2026-11-29"},
  {"title": "Korea now has a stage, not just a number", "body": "The Assembly open API returns the whole record for bill 2223314: introduced 2026-11-26 by Rep. Yoo Dong-soo and 11 others, referred to the National Policy Committee on 2026-11-27, with every downstream field empty, meaning not tabled in committee, no committee decision, not sent to the Legislation and Judiciary Committee and no plenary schedule. Two tooling facts sit behind that: the open API needs a User-Agent header, and the bill-detail site 400s a bare GET because it redirects and issues a session cookie. One substantive point comes with it: the government never filed a bill. Searches of government-proposer bills for that month return none, so the 2026-11-24 event was an FSC unveiling and the legislative vehicle is a member bill built on its contents.", "asOf": "Assembly open API, read 2026-11-29"},{"title": "Ethena described the event in its own words", "body": "Two archived posts from the issuer bracket the print. The first, at 22:13 UTC on 2025-10-10, nineteen minutes after the 21:54 low, attributed the volatility to widespread liquidations, confirmed mint and redemption stayed operational and said USDe remained overcollateralised; the second, the next day, published an out-of-cadence proof of reserves showing about $66M of overcollateralisation. Neither names Binance or the $0.65 price, so the venue attribution rests on Binance's own account of the 21:36 to 22:16 UTC window and the $283M it paid, not on Ethena.", "asOf": "archived posts, 2025-10-10 and 2025-10-11"},{"title": "Korea has a bill number, not just an announcement", "body": "The Financial Services Commission announced its legislative plan on 2026-11-24, defining stablecoins as digital payment tokens with a KRW 5bn capital floor and a full segregated reserve. Two days later, on 2026-11-26, Rep. Yoo Dong-soo and 11 co-sponsors introduced bill 2223314, the Digital Asset Industry Innovation and User Protection Act, which consolidates the two existing digital-asset statutes and carries the stablecoin issuance conditions. It sits in the 22nd Assembly. Whether the committee referral and current stage can be confirmed on the Assembly record remains open, because that system refuses scripted reads.", "asOf": "FSC 2026-11-24; bill introduced 2026-11-26"},
  {"title": "ACP is beta without in-chat checkout", "body": "The rail keeps a stable specification dated 2026-04-17 and the repository still says beta, but native in-chat purchase was withdrawn on 2026-03-24 and the protocol was extended to discovery, with Shopify completing the purchase on the merchant site through an in-app browser. The status label now says that instead of SPEC LIVE.", "asOf": "2026-11-29"},
  {"title": "The 2026-11-28 USD1 sentence named the wrong sources", "body": "An earlier draft said CoinDesk and Bloomberg quoted indices about a cent above the 0.9400 Binance print. Both instead quoted 94 cents, CoinDesk through TradingView and Bloomberg through CoinGecko, so the index agreed with the venue; the higher reading around 95 cents was CoinMarketCap. The corrected sentence: Binance printed about 6 percent under the index that CoinDesk and Bloomberg quoted, and CoinMarketCap was higher still.", "asOf": "event 2026-11-28; corrected 2026-11-29"},
  {"title": "USD1 and PYUSD are 12 percent apart, not level", "body": "A draft described the 8th and 9th ranked tokens as level on a $26M gap. Measured from the captured rows: USD1 $2.5624B against PYUSD $2.2861B, a gap of $276.28M, which is 12.09 percent of PYUSD. The $26M figure is 1 percent of USD1, a tolerance, not a gap. The ranking holds and nothing sits between them; the closest pair in the table is USDG against USD1 at $6.35M.", "asOf": "2026-11-29"},
  {"title": "Ranges in the token table are definition gaps, not trends", "body": "DAI shows $3.66B to $4.33B because Sky's dashboard, DefiLlama and CoinGecko each measure it differently; USDS shows $2.60B to $3.12B for the same reason, and CoinGecko's $6.26B row is the USDS plus DAI system total rather than token supply. EURC is EUR 460.2M to 502.2M. JPYC's only usable figure is CoinGecko's 2.468B tokens, about $18.6M; the DefiLlama row is 0.6 percent of on-chain circulating and is not usable. PAXG's 442,865.66 oz is an on-chain read at block 26,520,280 against 435,306 oz attested at 2026-09-30 across four chains, not Ethereum alone.", "asOf": "2026-11-29"},
  {"title": "The aggregator agreement covers seven tokens, not the market", "body": "DefiLlama and CoinGecko agree within 0.11 percent on USDT, USDC, USDe, PYUSD, USD1, RLUSD and USDG. The universe totals differ: $282.68B over 358 USD rows against $286.64B over 314 coins, which reconciles to $282.24B once Sky's system-total row and non-USD pegs are removed, a 0.16 percent gap. Coverage is named here rather than implied.", "asOf": "2026-11-29"},
  {"title": "Issuer circulation and market supply differ by date and definition", "body": "Tether reported $183.47B of token liabilities at 2026-09-30, a whole-company figure for all fiat-denominated Tether tokens, against $173.5B of USDT market supply on 2026-11-29. Circle reported $70.45B in circulation at 2026-10-30, which excludes non-approved chains and permanently frozen balances, against $69.5B. Neither is a contradiction; both are date and definition gaps and are labelled as such.", "asOf": "issuer dates 2026-09-30 and 2026-10-30; market 2026-11-29"},
  {"title": "The DOJ forfeiture item has no primary record here", "body": "A row describing the US forfeiture action over seized Binance hack funds rested on a CoinDesk article whose fetch failed on every retry, with the text read once and then lost, and on an Unchained report that relays The Block and says it has not seen the complaint. No docket or DOJ release was captured. It is single-source and second-hand and should not be presented as confirmed.", "asOf": "2026-11-29"},
  {"title": "Sky's USDS event was a supply event, and its net figure is two measures", "body": "Gross swaps exceeded $2B on 2026-11-19 while USDS supply fell 39 percent to $3.21B and the peg read 0.9998 on 2026-11-20, so this is a redemption event rather than a depeg. The net outflow of $1.5-1.7B is a quoted floor (more than $1.5B withdrawn from the PSM) plus a balance-derived $1.69B, not one quoted range, and stUSDS is a separate lending pool.", "asOf": "2026-11-19 to 2026-11-21"},
  {"title": "OUSD reserve panel moved and still does not reconcile", "body": "The November 18 issuer page reports 976,090,433 OUSD and $978,090,551 headline reserves. Displayed cash plus Treasuries sum to $976,100,436, $1,990,115 below that headline. This supersedes the November 5 panel as the current snapshot; that earlier gap remains a historical observation. No insolvency or reconciled mix is inferred.", "asOf": "retrieved 2026-11-18"},
  {"title": "Securitize platform assets are still not BUIDL AUM", "body": "Securitize's November 9 release reports $4.8 billion of tokenized assets on platform as of September 30, 2026. This supersedes the June 30 platform figure of $4.3 billion as a platform observation only. BUIDL fund AUM remains unresolved.", "asOf": "2026-09-30 observation; released 2026-11-09"},
  {"title": "OCC effective date rechecked and unchanged", "body": "OCC Bulletin 2026-50, re-read November 18, still states January 18, 2027. The rule is not operative on the review date. BSA, AML and sanctions rules remain separate.", "asOf": "source 2026-10-21; rechecked 2026-11-18"},
  {"title": "Issuer reserve dates were not replaced", "body": "No Tether attestation after the September 30 report, and no Circle 10-Q after the November 4 filing, was found in this retrieval. Those observations stay dated September 30.", "asOf": "rechecked 2026-11-18"},
  {"title": "x402scan did not yield a new panel", "body": "The November 18 fetch of the x402scan homepage exposed no measurement panel. The November 5 panel stays the last recorded observation and is not joined to later secondary dashboards.", "asOf": "retrieved 2026-11-18; window still unresolved"},
  {"title": "OCC final GENIUS rule is now verified", "body": "OCC announced a final rule on October 21 and states January 18, 2027 as the Act and rule effective date. This supersedes no-final-rule-verified; separate timing and other agency work remain distinct.", "asOf": "2026-10-21 source; reviewed 2026-11-05"},
  {"title": "New issuer observations retain their actual dates", "body": "Tether Q3 and Circle September reserve observations are September 30 snapshots, not November balances. Circle Q3 financial results were published November 4. Reserve assets, liabilities, profit and distribution costs are separate measures.", "asOf": "2026-09-30 observations; October-November publications"},
  {"title": "OUSD current reserve panel does not reconcile", "body": "Displayed cash and Treasury components sum to $908,235,750, $1,752,317 below the $909,988,067 reserve headline. The gap is unresolved. No composition percentage, coverage conclusion or adoption growth is inferred.", "asOf": "2026-11-05 16:00 UTC issuer page update"},
  {"title": "Payment definitions and publication date corrected", "body": "BCG/Allium paper is January 2026 and measures 2025. Its $4.2T is adjusted activity, not all goods-and-services payments. Allium's separate Jan-Sep 2026 estimate is $482B classified payments from $2.4T adjusted and $97.9T raw transfers. Methods and periods are kept apart.", "asOf": "2025 and Jan-Sep 2026, separately"},
  {"title": "x402 panels are not one cumulative series", "body": "November 5 x402scan panel reads 4.22M transactions and $1.65M with an unpublished observation window. Earlier panels cannot be joined into an adoption trend. The historical frozen-counter claim does not describe today's Foundation homepage.", "asOf": "retrieved 2026-11-05; window unresolved"},
  {"title": "Forecasts show only rechecked scenarios", "body": "The numeric comparison retains Citi's original September 25 2025 base and bull scenarios for 2030. Unverified forecast amounts, Bain's unsupported dollar interval and mixed target-year rows are withheld. Scenarios are not confidence bounds.", "asOf": "forecast 2025-09-25; reviewed 2026-11-05"},
  {"title": "Older observations are not redated", "body": "Historical market series, Treasury comparisons, depeg events and unrevalidated jurisdiction details keep their dates. The November 5 review does not certify every older figure as current.", "asOf": "review 2026-11-05"}
];

export const latestResearchOpen = [
  {"label": "Net Treasury demand", "need": "Holder origin assets, issuance flows, reserve allocations and displaced assets under a stated counterfactual. Gross issuer holdings do not supply it."},
  {"label": "The Kansas City Fed coefficient", "need": "A publisher statement reconciling the stated $0.30 against its own corrected $0.42 components. Published as a range, $0.30 to $0.42, until then."},
  {"label": "Current trust-bank authorizations", "need": "Original final OCC orders for Circle and Bridge. Circle's issuer announcement now reconciles its entity names; Bridge's preliminary order is verified."},
  {"label": "Comparable distribution terms", "need": "Like-for-like net-of-fee contracts and realized payouts on both sides."},
  {"label": "Commerce-only x402 volume", "need": "Merchant or service attribution with bridge, bot, test and self-payment exclusions on one consistent basis."},
  {"label": "BUIDL AUM", "need": "A dated fund-specific issuer or administrator disclosure with chain aggregation and a stated valuation basis."},
  {"label": "Open USD adoption", "need": "A partner-level series of balances and qualifying payment volume, not a supply snapshot or an integration count."},
  {"label": "A second market-cap measurement", "need": "An independent same-date, same-universe figure. Forming a range from different dates or different stablecoin definitions would not be a range."},
  {"label": "OUSD reserve reconciliation", "need": "An issuer explanation or reconciled report for the November 18 headline/component gap of $1,990,115 and the $1 excess discrepancy. The November 5 gap is a prior observation, not this balance."},
  {"label": "USDS and DAI supply", "need": "A token-level figure both aggregators agree on. CoinGecko lists Sky's system total in the USDS row, DefiLlama lists USDS and DAI separately, and Sky's own dashboard disagrees with both, so every comparison is a range until one party states which asset it is measuring."},
  {"label": "Claims without captures", "need": "A claim ledger linking each published figure to the stored capture that carries it. Until it exists, the number of figures that can be traced is unmeasured rather than zero."}
];