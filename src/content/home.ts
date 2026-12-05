import type { IconName } from '../ui/icons';
import { PRESALE_DATE, PRESALE_DATETIME } from './site';

type Item = { icon: IconName; title: string; text: string };

export const HERO = {
  badge: ['BSC Network', 'BEP-20'],
  lead: 'Institutional-grade blockchain infrastructure for airport commerce.',
  lead2: 'Seamless payments, unified loyalty, and on-chain settlement.',
  stats: [
    { value: '50+', label: 'Airports Targeted' },
    { value: '<3s', label: 'Tx Speed' },
    { value: '1B', label: 'Fixed Supply' },
    { value: '$0.005', label: 'Presale Price' },
  ],
};

export const TICKER: [string, string][] = [
  ['ISTANBUL', 'IST'], ['DUBAI', 'DXB'], ['SINGAPORE', 'SIN'], ['TOKYO', 'NRT'], ['LONDON', 'LHR'],
  ['NEW YORK', 'JFK'], ['SYDNEY', 'SYD'], ['FRANKFURT', 'FRA'], ['PARIS', 'CDG'], ['HONG KONG', 'HKG'],
  ['AIRP', '$0.005'],
];

export const BADGES: { icon: IconName; label: string }[] = [
  { icon: 'shield', label: 'Audit In Progress' },
  { icon: 'check', label: 'BSC (BEP-20)' },
  { icon: 'lock', label: '3/5 Multi-Sig Treasury' },
  { icon: 'drop', label: 'Liquidity Lock: 12mo at TGE' },
  { icon: 'layers', label: 'OpenZeppelin Contracts' },
  { icon: 'ban', label: 'No Mint Function' },
];

export const NUMBERS: { icon: IconName; value: string; label: string; sub: string; count?: boolean }[] = [
  { icon: 'plane', value: '$220B+', label: 'Airport Retail Market', sub: 'Global annual revenue', count: true },
  { icon: 'user', value: '4.8B', label: 'Annual Passengers', sub: 'Global air travelers', count: true },
  { icon: 'coin', value: '$750K', label: 'Presale Target Raise', sub: '150M AIRP at $0.005', count: true },
  { icon: 'calendar', value: 'Jan 1', label: 'Presale Launch', sub: '2027 · 00:00 UTC+3' },
];

export const EXPLORE: (Item & { href?: string; cta: string })[] = [
  { icon: 'ring', title: 'Tokenomics', href: '/tokenomics/', cta: 'View details',
    text: '1B fixed supply. No minting. Smart contract enforced allocation with transparent vesting.' },
  { icon: 'ticket', title: 'Presale', href: '/presale/', cta: 'Buy $AIRP',
    text: `Join at $0.005/AIRP. Limited to 15% of total supply. ${PRESALE_DATE}.` },
  { icon: 'route', title: 'Roadmap', href: '/roadmap/', cta: 'See milestones',
    text: 'Transparent milestones from foundation to decentralized commerce.' },
  { icon: 'document', title: 'Whitepaper', href: '/whitepaper/', cta: 'Read now',
    text: 'Full technical documentation of vision, architecture, token mechanics, and governance.' },
  { icon: 'question', title: 'FAQ', href: '/faq/', cta: 'Get answers',
    text: 'Common questions about wallets, vesting, security, and how to participate in the presale.' },
];
export const INTEGRATIONS = {
  title: 'Integrations',
  text: 'Airport authorities, payment gateways, and merchant SDK. Partner announcements coming soon.',
  rows: ['Airport authorities', 'Payment gateways', 'Merchant SDK'],
  status: 'Coming Soon',
};

export const LAYERS = [
  { title: 'Payment Rail', text: 'Sub-3s on-chain transactions across airport merchants. AIRP, BNB, USDT, USDC accepted.' },
  { title: 'Rewards Layer', text: 'Programmable loyalty rewards distributed instantly at transaction confirmation via smart contract.' },
  { title: 'Settlement Engine', text: 'Real-time on-chain merchant settlement. Same-block finality vs 2-5 day bank clearing.' },
  { title: 'User Wallet', text: 'Unified dashboard: balances, rewards, and transaction history across all integrated merchants.' },
];

export const COMPARISON = [
  ['Settlement Speed', '< 3 seconds', '2-5 business days'],
  ['Transaction Fees', '< $0.01 per tx', '2.5% - 4.5%'],
  ['Loyalty Programs', 'Unified cross-merchant', 'Siloed, incompatible'],
  ['Transparency', 'On-chain, public', 'Opaque, centralized'],
  ['Currencies Accepted', 'Multi-currency', 'Limited, high FX fees'],
  ['Merchant Integration', 'Single API/SDK', 'Multiple terminals'],
  ['Intermediaries', 'None (peer-to-contract)', '3-5 intermediary banks'],
] as const;

export const TRUST: Item[] = [
  { icon: 'key', title: '3/5 Multi-Signature', text: 'All treasury transactions require 3 of 5 independent signers — no single point of control.' },
  { icon: 'clock', title: '48-Hour Time Lock', text: 'Large transfers are subject to 48-hour delay, giving the community time to review.' },
  { icon: 'shield', title: 'External Security Audit', text: 'Full audit scheduled before CEX listing. Audit report will be published publicly.' },
  { icon: 'layers', title: 'OpenZeppelin Libraries', text: 'Battle-tested audited contracts. ReentrancyGuard & SafeERC20 on all functions.' },
  { icon: 'pause', title: 'Emergency Pause', text: 'Non-custodial circuit breaker. Pauses protocol in case of detected vulnerability.' },
  { icon: 'search', title: 'On-Chain Verifiable', text: 'All contract functions will be publicly verifiable on BscScan in real time.' },
];

export const GATE = { text: `Limited allocation — 150,000,000 AIRP at $0.005. ${PRESALE_DATETIME}.` };
