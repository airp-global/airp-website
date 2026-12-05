// English source. Every figure here must match the website (src/content, src/i18n).
// Other languages translate the words and keep every number, date and address identical.
export default {
  lang: 'en',
  file: 'AIRP-Global-Whitepaper-EN.pdf',
  version: 'Version 3.0', date: 'December 2026',
  header: 'AIRP Global — Whitepaper',
  cover: {
    kicker: 'Whitepaper · Version 3.0',
    title: ['Powering the', 'Global', 'Airport Economy'],
    lead: 'Institutional-grade blockchain infrastructure for airport commerce: seamless payments, unified loyalty and on-chain settlement on BNB Smart Chain.',
    facts: [['Network', 'BSC (BEP-20)'], ['Total supply', '1,000,000,000 AIRP'], ['Presale', 'January 1, 2027']],
  },
  contents: 'Contents',
  official: 'The only official version of this whitepaper is published on www.airpglobal.com',
  monthLabel: 'Months from TGE',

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
    kpis: [['$0.005', 'Presale price'], ['$0.008', 'Listing price'], ['150M', 'Presale allocation'], ['<3s', 'Transaction speed'], ['50+', 'Airports targeted']],
  },

  market: {
    title: 'Market Opportunity',
    lead: 'Airport commerce is large, global and structurally fragmented.',
    stats: [['$220B+', 'Airport retail market', 'Global annual revenue'], ['4.8B', 'Annual passengers', 'Global air travellers']],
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
      ['Payment Rail', 'Transaction layer', 'Sub-3-second on-chain transactions across airport merchants. AIRP, BNB, USDT and USDC accepted.'],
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
    lead: 'The presale gives early supporters access to AIRP at $0.005 before the public listing at $0.008. It is limited to 15% of the total supply.',
    head: ['Parameter', 'Specification'],
    rows: [
      ['Network', 'BSC (BEP-20)'], ['Start', 'January 1, 2027 · 00:00 UTC+3'], ['Duration', '30 days, or until the allocation is sold out'],
      ['Allocation', '150,000,000 AIRP (15% of supply)'], ['Presale price', '$0.005'], ['Listing price', '$0.008 (PancakeSwap)'],
      ['Target raise', '$750,000'], ['Minimum / maximum', '$50 / $5,000 per wallet'], ['Accepted', 'BNB · USDT (BEP-20) · USDC (BEP-20)'],
      ['Token delivery', '25% at TGE + 75% linear over 4 months'], ['Unsold tokens', 'Burned permanently at TGE'],
    ],
    stepsTitle: 'How to participate',
    steps: [
      ['Connect your wallet', 'MetaMask, Trust Wallet or any WalletConnect v2 wallet on BNB Smart Chain.'],
      ['Choose payment', 'BNB, USDT or USDC. Enter an amount between $50 and $5,000.'],
      ['Confirm the transaction', 'Approve it in your wallet. Tokens are locked in the vesting contract automatically.'],
      ['Claim at TGE', '25% unlocks at TGE. The remaining 75% vests monthly over 4 months.'],
    ],
    notice: 'The presale contract address will be published at launch exclusively on airpglobal.com. Do not send funds before January 1, 2027, and only invest what you can afford to lose.',
  },

  vesting: {
    title: 'Vesting Schedule',
    lead: 'Unlocks are spread over time so that every group stays aligned with the long-term success of the network and no single release can disrupt the market.',
    rows: [
      ['Presale', '25% at TGE + 75% linear over 4 months'],
      ['Ecosystem', '24-month linear vesting'],
      ['Liquidity', '12-month lock via third-party locker, then gradual release'],
      ['Marketing', '12-month linear vesting'],
      ['Team', '6-month cliff + 18-month linear vesting'],
      ['Staking', '36-month linear distribution'],
      ['Reserve', 'Unlock only by multi-signature governance vote'],
    ],
    legend: ['Linear release', 'Locked / cliff', 'Released at TGE', 'Governance-controlled'],
    enforceTitle: 'Enforced by smart contract',
    enforce: 'All vesting is enforced by immutable smart contracts built on established, audited patterns. No manual intervention can accelerate an unlock, and every vesting contract is publicly verifiable on-chain.',
    chartNote: 'Timeline shown from the Token Generation Event (TGE).',
  },

  treasury: {
    title: 'Treasury Policy',
    lead: 'The treasury follows institutional practice: a published allocation policy, multi-signature control and on-chain visibility.',
    fundsTitle: 'Use of funds',
    funds: [['Development', 30], ['Liquidity', 20], ['Security', 15], ['Partnerships', 15], ['Operations', 10], ['Community', 10]],
    controlsTitle: 'Governance controls',
    controls: [
      '3/5 multi-signature requirement with independent signers — no single point of control',
      '48-hour time delay on large transfers, giving the community time to review',
      'Monthly treasury reports and quarterly audits',
      'Real-time on-chain tracking of every allocation',
      'The emergency reserve can only be rebalanced by a multi-signature governance vote',
    ],
  },

  technical: {
    title: 'Technical Architecture',
    lead: 'AIRP is built on proven infrastructure, with security and scalability as first principles.',
    flow: ['User wallet', 'Presale contract', 'Claim & vesting', 'Treasury', 'Liquidity pool'],
    blocks: [
      ['Core infrastructure', ['Deployed on BNB Smart Chain (BEP-20)', 'Low transaction fees', 'High throughput', 'EVM compatibility']],
      ['Token standard & supply', ['BEP-20 compliant contract', 'Fixed supply: 1,000,000,000 AIRP', 'No mint function after deployment', 'No hidden inflation']],
      ['Smart contract framework', ['Solidity ^0.8.x', 'OpenZeppelin audited libraries', 'ReentrancyGuard and SafeERC20', 'Pausable logic, ownership to multi-sig']],
      ['Presale & vesting logic', ['Hard cap enforced on-chain', 'Automatic allocation by contract', '25% at TGE, 75% over 4 months', 'Claim module tied to vesting']],
      ['Liquidity architecture', ['Initial liquidity paired with USDT', 'Locked via third-party locker', 'Minimum 12-month LP lock', 'Gradual liquidity expansion']],
      ['Verifiability', ['All contract functions verifiable on BscScan', 'Contract address published at TGE', 'Treasury movements visible on-chain', 'Public audit report']],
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
      ['3/5 multi-signature', 'Every treasury transaction needs 3 of 5 independent signers.'],
      ['48-hour time lock', 'Large transfers are delayed so the community can review them.'],
      ['External security audit', 'In progress; completed before any CEX listing and published publicly.'],
      ['OpenZeppelin libraries', 'Audited contracts with ReentrancyGuard and SafeERC20 on all functions.'],
      ['Emergency pause', 'A non-custodial circuit breaker if a vulnerability is detected.'],
      ['On-chain verifiable', 'Every contract function verifiable on BscScan in real time.'],
    ],
    matrixTitle: 'Risk matrix',
    matrixHead: ['Risk', 'Likelihood', 'Impact', 'Mitigation'],
    levels: { high: 'High', medium: 'Medium' },
    matrix: [
      ['Smart contract risk', 'medium', 'high', 'External audit before CEX listing, audited libraries'],
      ['Market volatility', 'high', 'high', 'Diversified liquidity, gradual unlocks'],
      ['Regulatory uncertainty', 'medium', 'medium', 'Legal compliance, jurisdiction analysis'],
      ['Technology adoption', 'medium', 'medium', 'Phased rollout, merchant incentives'],
    ],
    statementTitle: 'Risk statement',
    statement: [
      'Crypto markets are highly volatile; the token value may change significantly.',
      'Smart contracts may contain undiscovered vulnerabilities despite audits.',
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
      ['Jurisdiction restrictions', 'Participation may be restricted in certain jurisdictions, including but not limited to the United States and sanctioned regions.'],
    ],
  },

  channels: {
    title: 'Official Channels',
    lead: 'All official communication happens only through the channels below. Verify every announcement against them.',
    list: [['Website', 'www.airpglobal.com'], ['X', 'x.com/airpglobal'], ['Telegram', 't.me/airpglobal'], ['Email', 'contact@airpglobal.com']],
    contract: ['Smart contract address', 'Published at the Token Generation Event, exclusively on airpglobal.com and the verified channels above.'],
    warning: ['Security warning', 'AIRP Global never runs airdrops, giveaways or direct wallet requests outside official announcements. Never share your private key or seed phrase with anyone.'],
  },

  closing: { title: ['Powering the', 'Global', 'Airport Economy'] },
};
