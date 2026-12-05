import { PRESALE_DATE, PRESALE_DATETIME } from './site';

export const TOKENOMICS = {
  badge: 'Fixed Supply · No Minting',
  lead: '1 billion $AIRP — permanently fixed. Smart contract enforced allocation with transparent vesting schedules.',
  supplyLabel: 'Total Supply — Hard Cap',
  supply: '1,000,000,000',
  supplyUnit: '$AIRP Tokens',
  facts: ['No additional minting ever', 'Smart contract enforced', 'BNB Smart Chain (BSC)'],
  items: [
    { pct: 15, name: 'Presale', full: 'Presale', amount: '150,000,000 AIRP', vesting: '25% TGE + 75% over 4 months', text: 'Early investor allocation at $0.005/token. Vesting: 25% at TGE, 75% linear over 4 months.', color: '#E8C98A' },
    { pct: 20, name: 'Ecosystem', full: 'Ecosystem Development', amount: '200,000,000 AIRP', vesting: '24-month linear vesting', text: 'Platform development, partnerships, and ecosystem growth initiatives. 24-month vesting.', color: '#3FA9FF' },
    { pct: 20, name: 'Liquidity', full: 'Liquidity', amount: '200,000,000 AIRP', vesting: '12-month lock, then gradual release', text: 'DEX and CEX liquidity pools. 12-month lock via third-party locker at TGE.', color: '#7CF4FF' },
    { pct: 15, name: 'Marketing', full: 'Marketing & Partnerships', amount: '150,000,000 AIRP', vesting: '12-month linear vesting', text: 'Brand awareness, influencer partnerships, exchange listings, and community campaigns.', color: '#2A6FA8' },
    { pct: 15, name: 'Team', full: 'Team (Vested)', amount: '150,000,000 AIRP', vesting: '6-month cliff + 18-month linear', text: 'Core team and advisors. 6-month cliff, then 18-month linear vesting.', color: '#EEF2F7' },
    { pct: 10, name: 'Staking', full: 'Staking Rewards', amount: '100,000,000 AIRP', vesting: '36-month linear distribution', text: 'Staking rewards released over 36 months to reward long-term holders.', color: '#A88B55' },
    { pct: 5, name: 'Reserve', full: 'Strategic Reserve', amount: '50,000,000 AIRP', vesting: 'Multi-sig governance unlock', text: 'Emergency fund. Multi-sig controlled; community governance vote required to unlock.', color: '#8A94A6' },
  ],
};

export const ROADMAP = {
  lead: 'Our transparent journey from smart contract foundation to global airport commerce infrastructure.',
  phases: [
    { when: 'Q1 2027', status: 'In Progress', title: 'Phase 1: Foundation & Presale', items: ['Smart contract finalization', 'Security audit initiation', 'Community building & whitelist', `Public presale — ${PRESALE_DATE}`, 'Token Generation Event (TGE)'] },
    { when: 'Q2 2027', status: 'Upcoming', title: 'Phase 2: Launch', items: ['PancakeSwap listing', 'Staking platform launch', 'Strategic partnerships initiation', 'First airport pilot program'] },
    { when: 'Q3 2027', status: 'Planned', title: 'Phase 3: Expansion', items: ['Live airport operations launch', 'Tier-2 CEX listing applications', 'Performance & UX optimization', 'B2B airport partnership expansion', 'Mobile app beta release'] },
    { when: 'Q4 2027', status: 'Vision', title: 'Phase 4: Global', items: ['Second location pilot (international)', 'Tier-1 CEX listing preparation', 'Governance decentralization (DAO)', 'Cross-chain bridge deployment', '50+ airport network target'] },
  ],
  note: 'Roadmap timelines are estimates based on current planning and may be adjusted based on market conditions and partnership negotiations.',
};

export const PRESALE = {
  badge: `Launching ${PRESALE_DATE}`,
  lead: 'Get in early at $0.005 per token. Limited to 15% of total supply.',
  details: [
    ['Network', 'BSC (BEP-20)'], ['Allocation', '150,000,000 AIRP (15% of supply)'], ['Duration', `30 Days from ${PRESALE_DATE}`],
    ['Min Purchase', '$50'], ['Max Purchase', '$5,000'], ['Accepted', 'BNB · USDT (BSC) · USDC (BSC)'],
    ['Token Delivery', '25% at TGE + 75% over 4 months'], ['Unsold Tokens', 'Burned permanently'],
    ['Presale Price', '$0.005'], ['Listing Price', '$0.008'],
  ],
  steps: [
    ['Connect Your Wallet', 'Use MetaMask or Trust Wallet on BNB Smart Chain network.'],
    ['Choose Payment', 'Select BNB, USDT, or USDC. Enter amount ($50 min — $5,000 max).'],
    ['Confirm Transaction', 'Approve in your wallet. Tokens are locked in vesting contract automatically.'],
    ['Claim at TGE', '25% unlocks at TGE. Remaining 75% vests monthly over 4 months.'],
  ],
  risk: 'Only invest what you can afford to lose. AIRP tokens are subject to market risk and price volatility. Always verify the contract address on airpglobal.com before sending funds.',
  contractNote: `Presale contract address will be published at launch via airpglobal.com only. Do not send funds before ${PRESALE_DATE}.`,
};

export const WHITEPAPER = {
  lead: 'Full technical documentation of vision, architecture, token mechanics, and governance framework.',
  facts: ['v3.0', '2026', '19 Pages'],
  toc: ['Executive Summary', 'Market Opportunity', 'Solution Architecture', 'Token Utility', 'Tokenomics', 'Presale Structure', 'Vesting Schedule', 'Treasury Policy', 'Technical Architecture', 'Deployment Strategy', 'Roadmap', 'Governance', 'Security & Risks', 'Legal Disclaimer'],
  download: 'Download the full technical documentation — 19 pages, BSC (BEP-20)',
  summary: [
    ['01', 'Executive Summary', 'AIRP Global overview, key metrics, and project snapshot.'],
    ['02', 'Market Opportunity', '$220B+ global airport retail market. 4.8B annual passengers. Problem statement.'],
    ['03', 'Solution Architecture', 'Four-layer infrastructure: Payment Rail, Rewards, Settlement, User Wallet.'],
    ['04–05', 'Token Utility & Tokenomics', 'AIRP token mechanics, 1B fixed supply, allocation breakdown with vesting.'],
    ['06–07', 'Presale & Vesting', 'Structure, pricing, participation requirements, and full vesting schedules.'],
    ['08–09', 'Treasury & Technical Architecture', 'Multi-sig governance, fund allocation, smart contract framework.'],
    ['10–13', 'Roadmap, Governance & Security', 'Deployment phases, DAO framework, risk matrix, and security checklist.'],
  ],
};

export const FAQ_CATEGORIES = ['All', 'Presale', 'Token', 'Wallets', 'Security'] as const;
export const FAQ: { cat: (typeof FAQ_CATEGORIES)[number][]; q: string; a: string }[] = [
  { cat: ['Token'], q: 'What is AIRP Global?', a: 'AIRP Global is an institutional-grade blockchain infrastructure project building a unified payment, loyalty, and settlement layer for the global airport commerce ecosystem, deployed on BNB Smart Chain (BSC) as a BEP-20 token.' },
  { cat: ['Presale'], q: 'When is the presale?', a: `The public presale launches on ${PRESALE_DATETIME}. It runs for 30 days or until the 150,000,000 AIRP allocation is sold out. Join the Telegram channel to be notified.` },
  { cat: ['Presale'], q: 'What is the presale price?', a: 'The presale price is $0.005 per AIRP. The public listing price on PancakeSwap will be $0.008.' },
  { cat: ['Wallets'], q: 'What wallets are supported?', a: "Any BSC-compatible wallet is supported: MetaMask, Trust Wallet, Binance Wallet, and all WalletConnect v2 compatible wallets. Make sure you're connected to the BNB Smart Chain (BSC) network." },
  { cat: ['Presale', 'Wallets'], q: 'What currencies are accepted?', a: 'The presale accepts BNB, USDT (BEP-20), and USDC (BEP-20). Minimum purchase is $50 and maximum is $5,000 per wallet.' },
  { cat: ['Presale', 'Token'], q: 'When will I receive my tokens?', a: '25% is unlocked immediately at TGE (Token Generation Event). The remaining 75% vests linearly over 4 months (~18.75% per month), enforced by immutable smart contract.' },
  { cat: ['Security'], q: 'Is the smart contract audited?', a: 'A security audit is being initiated in Q1 2027 and will be completed before the CEX listing. All contracts use OpenZeppelin audited libraries, ReentrancyGuard protection, and multi-signature treasury control (3/5).' },
  { cat: ['Presale', 'Token'], q: 'What happens to unsold tokens?', a: 'All unsold presale tokens are permanently burned at TGE. This is a deflationary mechanism enforced by smart contract — no manual override is possible.' },
  { cat: ['Token'], q: 'What is the total supply?', a: 'The total supply is exactly 1,000,000,000 AIRP — permanently fixed. There is no mint function after deployment, no hidden inflation, and ownership is controlled via multi-signature governance.' },
  { cat: ['Security', 'Token'], q: 'How do I stay updated?', a: 'Follow us on X (@airpglobal) and join the Telegram channel. All announcements including the smart contract address will be published exclusively via official channels.' },
];
