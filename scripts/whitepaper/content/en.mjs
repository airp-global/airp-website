// English source. Every figure here must match the website (src/content, src/i18n).
// Other languages translate the words and keep every number, date and address identical.
export default {
  lang: 'en',
  file: 'AIRP-Global-Whitepaper-EN.pdf',
  version: 'Version 3.1', date: 'December 2026',
  header: 'AIRP Global — Whitepaper',
  cover: {
    kicker: 'Whitepaper · Version 3.1',
    title: ['Powering the', 'Global', 'Airport Economy'],
    lead: 'Institutional-grade blockchain infrastructure for airport commerce: seamless payments, unified loyalty and on-chain settlement on BNB Smart Chain.',
    facts: [['Network', 'BSC (BEP-20)'], ['Total supply', '1,000,000,000 AIRP'], ['Presale', 'January 1, 2027']],
  },
  contents: 'Contents',
  official: 'The only official version of this whitepaper is published on www.airpglobal.com',
  monthLabel: 'Months from TGE',

  terms: {
    title: 'Sale Terms',
    lead: 'The key conditions of the AIRP presale on one page. Please read them before you buy.',
    items: [
      ['Price and limits', '$0.005 per AIRP, $50 to $5,000 per wallet, paid in BNB or USDT on BNB Smart Chain. January 1, 2027, for 30 days or until sold out.'],
      ['Where payments go', 'Payments are transferred directly to the project wallet at the moment of purchase. They are not held in escrow.'],
      ['No refunds', 'Purchases are final. Payments are not refunded, including if the TGE is postponed.'],
      ['Audit status', 'The contracts have not been independently audited yet. An audit is planned before the CEX listing and the report will be published.'],
      ['TGE date', 'Planned for March 31, 2027. The team may postpone it, but the contract opens claims by June 30, 2027 at the latest.'],
      ['Token delivery', '25% can be claimed at the TGE. The other 75% unlocks in four equal parts, one every 30 days.'],
      ['Your tokens', 'All 150,000,000 presale AIRP sit in the contract from the start. The team cannot withdraw them or pause claims.'],
      ['Team', 'The team is currently anonymous. It plans to introduce itself with the CEX listing.'],
      ['Price risk', 'The $0.008 listing price is a plan, not a guarantee. AIRP can lose all of its value.'],
      ['Closed regions', 'The sale is not open to residents of the Republic of Korea, the United States, sanctioned regions or any place where it is not permitted.'],
    ],
    more: 'Full whitepaper (PDF)',
  },

  summary: {
    title: 'Executive Summary',
    lead: 'AIRP Global builds a single on-chain layer for payments, loyalty and settlement across the airport economy, deployed on BNB Smart Chain as a BEP-20 utility token.',
    body: [
      'Airport commerce runs on disconnected systems. Every merchant operates its own terminals, every loyalty programme is a silo and every cross-border settlement passes through several intermediaries. AIRP replaces this patchwork with one protocol that travellers, merchants and airports can share.',
      'The protocol is organised in four layers: a payment rail, a rewards layer, a settlement engine and a user wallet. The AIRP token is the settlement asset and incentive unit that connects them.',
    ],
    snapshot: 'Project Snapshot',
    facts: [
      ['Sector', 'Airport commerce infrastructure'], ['Network', 'BNB Smart Chain (BEP-20)'],
      ['Total supply', '1,000,000,000 AIRP — fixed'], ['Core modules', 'Payment Rail · Rewards · Settlement · Wallet'],
      ['Initial focus', 'Airport-adjacent merchants'], ['Presale', 'January 1, 2027 · 00:00 UTC+3'],
    ],
    kpis: [['$0.005', 'Presale price'], ['$0.008', 'Planned listing price'], ['150M', 'Presale allocation'], ['<3s', 'Transaction speed'], ['50+', 'Airports targeted']],
  },

  market: {
    title: 'Market Opportunity',
    lead: 'Airport commerce is large, global and structurally fragmented.',
    stats: [['$94B', 'Duty-free and travel retail', 'Global market, 2025 estimate [1]'], ['4.89B', 'Air passengers', 'Worldwide, 2024 [2]']],
    sources: '[1] Mordor Intelligence, Duty Free and Travel Retail Market (2025 estimate, USD 94.24 billion). Estimates vary widely with the definition used. [2] Cyprus Mail, 31 January 2025, on global air travel in 2024.',
    gapsTitle: 'The structural gaps',
    gaps: [
      ['Fragmented payments', 'Merchants run several payment terminals to accept different currencies and methods, which raises operating costs and slows every transaction.'],
      ['Siloed loyalty', 'Loyalty programmes work in isolation. Travellers cannot combine rewards across airlines, retailers and service providers.'],
      ['Settlement friction', 'Cross-border settlement passes through several intermediaries, delaying access to funds and adding cost for merchants.'],
      ['Limited interoperability', 'There is no shared standard for exchanging data, so integrated services across the ecosystem are hard to build.'],
    ],
  },

  architecture: {
    title: 'Solution Architecture',
    lead: 'Four layers. One protocol. AIRP unifies payment, loyalty and settlement into a single on-chain infrastructure.',
    layers: [
      ['Payment Rail', 'Transaction layer', 'Sub-3-second on-chain transactions across airport merchants. AIRP, BNB, USDT accepted.'],
      ['Rewards Layer', 'Incentive layer', 'Programmable loyalty rewards distributed instantly at transaction confirmation by smart contract.'],
      ['Settlement Engine', 'Reconciliation layer', 'Real-time on-chain merchant settlement: same-block finality instead of 2–5 day bank clearing.'],
      ['User Wallet', 'Interface layer', 'One dashboard for balances, rewards and transaction history across every integrated merchant.'],
    ],
    forTitle: 'Who it serves',
    for: [
      ['Travellers', 'One wallet, integrated loyalty, frictionless checkout.'],
      ['Merchants', 'On-chain settlement, lower fees, simpler reconciliation.'],
      ['Airports', 'An integrated commerce layer, higher retail efficiency, scalable infrastructure.'],
    ],
    compareTitle: 'AIRP vs traditional systems',
    compareHead: ['Feature', 'AIRP Global', 'Traditional system'],
    compare: [
      ['Settlement speed', '< 3 seconds', '2–5 business days'],
      ['Transaction fees', '< $0.01 per tx', '2.5% – 4.5%'],
      ['Loyalty programmes', 'Unified across merchants', 'Siloed, incompatible'],
      ['Transparency', 'On-chain, public', 'Opaque, centralised'],
      ['Intermediaries', 'None (peer-to-contract)', '3–5 intermediary banks'],
    ],
  },

  utility: {
    title: 'Token Utility',
    lead: 'AIRP is the economic engine of the ecosystem: the asset merchants settle in, the unit rewards are paid in and the stake that aligns participants.',
    cols: [
      ['Transaction & settlement', ['Merchant settlement asset', 'Cross-merchant liquidity', 'On-chain transaction processing', 'Fewer intermediaries']],
      ['Incentives & staking', ['Loyalty reward distribution', 'Merchant incentive campaigns', 'Community staking', 'Early ecosystem activation']],
      ['Growth & alignment', ['Network expansion incentives', 'Strategic partnership enablement', 'Future governance framework', 'Infrastructure scaling']],
    ],
    exampleTitle: 'Example: a $100 airport purchase',
    exampleHead: ['', 'Card payment', 'AIRP (target)'],
    example: [['Fee for the merchant', '$2.50 – $4.50', 'under $0.01 network fee'], ['Merchant receives the money', 'in 2–5 business days', 'in seconds'], ['Loyalty reward', 'only in that shop’s programme', 'usable across merchants']],
    mechTitle: 'Utility mechanism',
    mech: 'Demand for AIRP is tied to merchant settlement flows, user transaction activity and staking participation. As transaction volume in the ecosystem grows, the token’s utility grows with it. The fixed supply cap reinforces scarcity, and unsold presale tokens are burned.',
  },

  tokenomics: {
    title: 'Tokenomics',
    lead: '1 billion AIRP, permanently fixed. Allocation is enforced by smart contract and released on transparent vesting schedules.',
    supplyLabel: 'Total supply — hard cap',
    supplyNote: 'No additional minting, ever. Smart contract enforced.',
    head: ['Category', 'Share', 'Amount'],
    items: ['Presale', 'Ecosystem Development', 'Liquidity', 'Marketing & Partnerships', 'Team (vested)', 'Staking Rewards', 'Strategic Reserve'],
    total: 'Total',
  },

  presale: {
    title: 'Presale Structure',
    lead: 'The presale gives early supporters access to AIRP at $0.005 before the planned public listing at $0.008. It is limited to 15% of the total supply.',
    head: ['Parameter', 'Specification'],
    rows: [
      ['Network', 'BSC (BEP-20)'], ['Start', 'January 1, 2027 · 00:00 UTC+3'], ['Duration', '30 days, or until the allocation is sold out'],
      ['Allocation', '150,000,000 AIRP (15% of supply)'], ['Presale price', '$0.005'], ['Planned listing price', '$0.008 (PancakeSwap)'],
      ['Target raise', '$750,000'], ['Minimum / maximum', '$50 / $5,000 per wallet'], ['Accepted', 'BNB · USDT (BEP-20)'],
      ['Planned TGE', 'March 31, 2027'], ['Token delivery', '25% at TGE + 4 monthly parts of 18.75%'], ['Unsold tokens', 'Burned permanently after the sale ends'],
    ],
    stepsTitle: 'How to participate',
    steps: [
      ['Connect your wallet', 'MetaMask, Trust Wallet or another wallet with a browser on BNB Smart Chain.'],
      ['Choose payment', 'BNB or USDT. Enter an amount between $50 and $5,000.'],
      ['Confirm the transaction', 'Approve it in your wallet. Tokens are locked in the vesting contract automatically.'],
      ['Claim at TGE', '25% unlocks at TGE. The remaining 75% unlocks in four equal monthly parts.'],
    ],
    notice: 'The presale contract address will be published at launch exclusively on airpglobal.com. Do not send funds before January 1, 2027, and only invest what you can afford to lose.',
  },

  vesting: {
    title: 'Vesting Schedule',
    lead: 'Unlocks are spread over time so that every group stays aligned with the long-term success of the network and no single release can disrupt the market.',
    rows: [
      ['Presale', '25% at TGE + 4 monthly parts of 18.75%'],
      ['Ecosystem', '24-month linear vesting'],
      ['Liquidity', '12-month lock via third-party locker, then gradual release'],
      ['Marketing', '12-month linear vesting'],
      ['Team', '6-month cliff + 18-month linear vesting'],
      ['Staking', '36-month linear distribution'],
      ['Reserve', 'Held in reserve by the project; planned to move to community governance'],
    ],
    legend: ['Linear release', 'Locked / cliff', 'Released on a date', 'Project reserve'],
    enforceTitle: 'Enforced by smart contract',
    enforce: 'Presale vesting is written into the presale contract. Ecosystem, marketing, team and staking allocations use separate vesting contracts that count from the same TGE. No unlock can be accelerated, and every contract can be read on BscScan.',
    chartNote: 'Timeline shown from the Token Generation Event (TGE).',
  },

  liquidity: {
    title: 'Liquidity & Circulation',
    lead: 'How much AIRP trades at the start, and how that number grows, matters as much as total supply.',
    launchTitle: 'Planned opening pool on PancakeSwap',
    launch: '20% of the funds raised is budgeted for the opening AIRP/USDT pool. The rest of the 200M liquidity allocation stays locked for 12 months and is then released gradually for later pools and listings.',
    head: ['Share of target sold', 'Raised', 'USDT in the pool', 'AIRP in the pool'],
    scen: [['25%', '$187,500', '$37,500', '4,687,500'], ['50%', '$375,000', '$75,000', '9,375,000'], ['100%', '$750,000', '$150,000', '18,750,000']],
    circTitle: 'Estimated circulating supply (million AIRP)',
    circNote: 'Assumes a sold-out presale, months counted from TGE and an opening pool of 18.75M AIRP in circulation. Not included: the remaining 181.25M liquidity tokens and the 50M reserve, whose release dates are not fixed.',
    whyTitle: 'What this means for buyers',
    why: 'A small opening pool means that large trades can move the price strongly in both directions. The $0.008 listing price is the planned opening price, not a floor.',
  },

  treasury: {
    title: 'Treasury Policy',
    lead: 'The treasury follows a published budget and a public wallet, so anyone can compare the plan with what happens on-chain.',
    fundsTitle: 'Use of funds',
    funds: [['Development', 30], ['Liquidity', 20], ['Security', 15], ['Partnerships', 15], ['Operations', 10], ['Community', 10]],
    controlsTitle: 'Governance controls',
    controls: [
      'Presale payments go directly to the project wallet, whose address is public in the presale contract',
      'Every movement of that wallet is visible to anyone on BscScan',
      'The budget above is a plan and may be adjusted as the project develops',
      'Team, ecosystem, marketing and staking tokens unlock through vesting contracts',
      'Shared (multi-signature) control and community governance are planned for later stages',
    ],
  },

  technical: {
    title: 'Technical Architecture',
    lead: 'AIRP is built on proven infrastructure, with security and scalability as first principles.',
    flow: ['User wallet', 'Presale contract', 'Claim & vesting', 'Treasury', 'Liquidity pool'],
    blocks: [
      ['Core infrastructure', ['Deployed on BNB Smart Chain (BEP-20)', 'Low transaction fees', 'High throughput', 'EVM compatibility']],
      ['Token standard & supply', ['BEP-20 compliant contract', 'Fixed supply: 1,000,000,000 AIRP', 'No mint function after deployment', 'No hidden inflation']],
      ['Smart contract framework', ['Solidity ^0.8.x', 'OpenZeppelin libraries', 'ReentrancyGuard and SafeERC20', 'Only new purchases can be paused']],
      ['Presale & vesting logic', ['Hard cap enforced on-chain', 'Automatic allocation by contract', '25% at TGE, then 4 x 18.75%', 'Claim module tied to vesting']],
      ['Liquidity architecture', ['Initial liquidity paired with USDT', 'Locked via third-party locker', 'Minimum 12-month LP lock', 'Gradual liquidity expansion']],
      ['Verifiability', ['All contract functions verifiable on BscScan', 'Address published when the presale opens', 'Treasury movements visible on-chain', 'Audit report published once complete']],
    ],
  },

  deployment: {
    title: 'Deployment Strategy',
    lead: 'Rollout starts where transaction density is highest: merchants in and around the airport.',
    stages: [
      ['Stage 1', 'Retail and food & beverage merchants inside airport zones.'],
      ['Stage 2', 'Multi-merchant expansion across airport service providers.'],
      ['Stage 3', 'Integration with the wider ecosystem: airport authorities, payment gateways and the merchant SDK.'],
    ],
    focusTitle: 'Primary target segment',
    focus: 'Airport-adjacent merchants are high-traffic, high-frequency environments: the right place to activate the protocol and build its first liquidity and transaction hub.',
  },

  roadmap: {
    title: 'Roadmap',
    lead: 'A phased path from smart contract foundation to global airport commerce infrastructure.',
    phases: [
      ['Q1 2027', 'In progress', 'Phase 1 · Foundation & Presale', ['Smart contract finalisation', 'Security audit initiation', 'Community building & whitelist', 'Public presale — January 1, 2027', 'Token Generation Event (TGE)']],
      ['Q2 2027', 'Upcoming', 'Phase 2 · Launch', ['PancakeSwap listing', 'Staking platform launch', 'Strategic partnerships initiation', 'First airport pilot programme']],
      ['Q3 2027', 'Planned', 'Phase 3 · Expansion', ['Live airport operations launch', 'Tier-2 CEX listing applications', 'Performance & UX optimisation', 'B2B airport partnership expansion', 'Mobile app beta release']],
      ['Q4 2027', 'Vision', 'Phase 4 · Global', ['Second location pilot (international)', 'Tier-1 CEX listing preparation', 'Governance decentralisation (DAO)', 'Cross-chain bridge deployment', '50+ airport network target']],
    ],
    note: 'Timelines are estimates based on current planning and may change with market conditions and partnership negotiations.',
  },

  governance: {
    title: 'Governance',
    lead: 'Control moves from the core team to the community in phases, as the ecosystem matures.',
    now: ['Current structure', 'In the launch phase, decisions are made by the core team with input from early community members and advisors. This keeps decision-making fast during the most critical period.'],
    next: ['Future framework', 'As the ecosystem matures, governance moves to a decentralised model (DAO). Token holders propose and vote on protocol changes, treasury allocations and strategic decisions.'],
    paramsTitle: 'Proposed governance parameters',
    head: ['Parameter', 'Proposed value'],
    params: [['Proposal threshold', '0.5% of circulating supply'], ['Quorum', '10% of circulating supply'], ['Voting period', '7 days'], ['Execution delay', '48 hours after approval']],
    note: 'All parameters are proposals and may change through community discussion before full decentralisation.',
  },

  security: {
    title: 'Security & Risks',
    lead: 'Security is designed into every layer. Understanding the risks is part of participating responsibly.',
    checks: [
      ['Tokens locked up front', 'All 150M presale AIRP must be in the contract before the first purchase. Nobody can withdraw them.'],
      ['Latest claim date', 'The contract opens claims by June 30, 2027 at the latest.'],
      ['Independent audit', 'Planned before any CEX listing; the report will be published.'],
      ['OpenZeppelin libraries', 'Widely used building blocks, with ReentrancyGuard and SafeERC20.'],
      ['Emergency pause', 'New purchases can be stopped if a problem is found. Claims cannot be paused.'],
      ['On-chain verifiable', 'Contract source code verified on BscScan, open for anyone to read.'],
    ],
    matrixTitle: 'Risk matrix',
    matrixHead: ['Risk', 'Likelihood', 'Impact', 'Mitigation'],
    levels: { high: 'High', medium: 'Medium' },
    matrix: [
      ['Smart contract risk', 'medium', 'high', 'Automated tests, established libraries, audit planned before CEX listing'],
      ['Market volatility', 'high', 'high', 'Diversified liquidity, gradual unlocks'],
      ['Regulatory uncertainty', 'medium', 'medium', 'Legal compliance, jurisdiction analysis'],
      ['Technology adoption', 'medium', 'medium', 'Phased rollout, merchant incentives'],
    ],
    statementTitle: 'Risk statement',
    statement: [
      'Crypto markets are highly volatile; the token value may change significantly.',
      'The contracts have not been independently audited yet and may contain undiscovered vulnerabilities.',
      'Regulatory changes may affect the project in some jurisdictions.',
      'Adoption may take longer than planned.',
      'Liquidity may be limited, especially in early trading.',
      'Network congestion may delay transactions.',
      'A lost private key means irreversibly lost funds.',
      'Governance decisions may change protocol parameters or treasury allocations.',
    ],
    warning: 'AIRP is an early-stage project and may not reach its objectives. Participants should consider the possibility of total loss and commit only funds they can afford to lose.',
  },

  legal: {
    title: 'Legal Disclaimer',
    items: [
      ['Not financial advice', 'This whitepaper is for information only. It is not financial, investment, trading or any other advice.'],
      ['No offer or solicitation', 'This document is not an offer to sell, or a solicitation of an offer to buy, any tokens or securities.'],
      ['Token nature', 'AIRP is a utility token for participation in the ecosystem. It does not represent equity, ownership, profit rights or any claim on the assets of any entity.'],
      ['No guarantee', 'There is no guarantee of token value, liquidity or listing on any exchange. Participants may lose all or part of their contribution.'],
      ['Forward-looking statements', 'This document contains forward-looking statements subject to risks and uncertainties. Actual results may differ materially.'],
      ['Technology risk', 'Blockchain technology and smart contracts carry inherent risks, including coding errors, security vulnerabilities, network congestion and protocol changes.'],
      ['Regulatory compliance', 'Participants are responsible for complying with the laws of their own jurisdiction.'],
      ['Jurisdiction restrictions', 'Participation may be restricted in certain jurisdictions, including but not limited to the Republic of Korea, the United States and sanctioned regions.'],
    ],
  },

  channels: {
    title: 'Official Channels',
    lead: 'All official communication happens only through the channels below. Verify every announcement against them.',
    list: [['Website', 'www.airpglobal.com'], ['X', 'x.com/airpglobal'], ['Telegram', 't.me/airpglobal'], ['Email', 'contact@airpglobal.com']],
    contract: ['Smart contract address', 'Published when the presale opens, exclusively on airpglobal.com and the verified channels above.'],
    warning: ['Security warning', 'AIRP Global never runs airdrops, giveaways or direct wallet requests outside official announcements. Never share your private key or seed phrase with anyone.'],
  },

  closing: { title: ['Powering the', 'Global', 'Airport Economy'] },
};
