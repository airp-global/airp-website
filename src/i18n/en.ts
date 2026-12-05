import { BADGES, COMPARISON, EXPLORE, GATE, HERO, INTEGRATIONS, LAYERS, NUMBERS, TRUST } from '../content/home';
import { FAQ, FAQ_CATEGORIES, PRESALE, ROADMAP, TOKENOMICS, WHITEPAPER } from '../content/pages';
import { META, NAV, OG_DESCRIPTION, PRESALE_DATETIME, TAGLINE } from '../content/site';

/** A headline: text before the accent, the accent (serif italic, gold in the hero), text after it. */
export type H = [string, string, string?];

/**
 * English is the source. Every other language has exactly this shape (see Dict),
 * and keeps every figure, price, date and address the same.
 */
export const en = {
  code: 'en', locale: 'en_US', label: 'EN', name: 'English',
  nav: NAV.map((n) => n.label),
  tagline: TAGLINE,
  meta: META,
  og: OG_DESCRIPTION,
  acts: ['Genesis', 'Network', 'Ledger', 'Nodes', 'Protocol', 'Supply', 'Vault', 'Gate', 'Consensus'],
  ui: {
    connect: 'Connect Wallet', readWp: 'Read Whitepaper', joinPresale: 'Join Presale', viewDetails: 'View details', home: 'Home',
    skip: 'Skip', skipToContent: 'Skip to content', openMenu: 'Open menu', closeMenu: 'Close menu', mainNav: 'Main', journey: 'Journey', sound: 'Sound', language: 'Language',
    pages: 'Pages', resources: 'Resources', documentation: 'Documentation', audit: 'Audit Report', brandKit: 'Brand Kit', comingSoon: 'Coming Soon', contact: 'Contact',
    rights: '© 2026 AIRP Global. All rights reserved.', onX: 'AIRP Global on X', onTelegram: 'AIRP Global on Telegram',
    cursor: { enter: 'Enter', read: 'Read', join: 'Join', connect: 'Connect', buy: 'Buy', open: 'Open' },
    countdown: ['Days', 'Hours', 'Mins', 'Secs'], countdownShort: ['Days', 'Hrs', 'Min', 'Sec'],
  },
  home: {
    hero: { ...HERO, title: { pre: 'Powering the', accent: 'Global', post: '', line2: 'Airport Economy' }, stats: HERO.stats.map((s) => s.label) },
    badges: BADGES.map((b) => b.label),
    numbers: NUMBERS.map((n) => ({ value: n.value, label: n.label, sub: n.sub })),
    numbersH: ['By The Numbers', ['Project', 'At a Glance']] as [string, H],
    explore: EXPLORE.map((e) => ({ title: e.title, text: e.text, cta: e.cta })),
    exploreH: ['What We Build', ['Explore', 'AIRP Global'], 'Everything you need to know about the project'] as [string, H, string],
    integrations: { title: INTEGRATIONS.title, text: INTEGRATIONS.text, rows: INTEGRATIONS.rows },
    layers: LAYERS,
    layersH: ['Protocol Architecture', ['Four Layers.', 'One Protocol.'], 'AIRP unifies payment, loyalty, and settlement into a single on-chain infrastructure'] as [string, H, string],
    comparison: COMPARISON.map((r) => [...r]) as string[][],
    compareHead: ['Feature', 'AIRP Global', 'Traditional System'],
    compareH: ['Why AIRP', ['AIRP vs', 'Traditional Systems'], 'See why on-chain infrastructure outperforms legacy payment rails'] as [string, H, string],
    trust: TRUST.map((x) => ({ title: x.title, text: x.text })),
    trustH: ['Trust & Security', ['Built for', 'Institutional Trust'], 'Every layer of AIRP is designed with security-first principles'] as [string, H, string],
    gateH: ['Presale Launching', ['Ready to', 'Participate?']] as [string, H],
    gate: GATE.text,
    pass: ['Passenger', 'You', 'Flight', 'Gate', 'Price', 'Allocation'],
  },
  tokenomics: {
    ...TOKENOMICS,
    title: ['Token', 'Economics'] as H,
    tableTitle: 'Full Allocation Table', tableHead: ['Category', '%', 'Amount', 'Vesting'], total: ['TOTAL', 'Fixed supply — no minting'],
    contract: ['Smart Contract Address:', 'Will be published at Token Generation Event (TGE) exclusively via', 'and verified social channels.'],
  },
  roadmap: { ...ROADMAP, title: ['Development', 'Roadmap'] as H },
  presale: {
    ...PRESALE,
    title: ['$AIRP', 'Presale'] as H, detailsTitle: 'Presale Details', howTitle: 'How to Participate',
    widget: {
      presalePrice: 'Presale Price', listingPrice: 'Listing Price', sold: 'Sold', soldLabel: 'Tokens sold', statusLabel: 'Status', phases: ['Upcoming', 'Live', 'Ended'], raised: 'Raised', onChain: 'Live on-chain data', awaiting: 'Live figures start when the contract is published', approve: 'Step 1 of 2: approve USDT', approveText: 'Confirm the USDT approval in your wallet. The purchase follows right after.', viewTx: 'View on BscScan', bnbPrice: 'BNB price (Chainlink)', target: 'Target: $750,000',
      connectPrompt: 'Connect your wallet to participate', network: 'Make sure you are on BNB Smart Chain network', chain: 'BNB Smart Chain', disconnect: 'Disconnect',
      payToken: 'Payment token', amountIn: 'Amount in', youPay: 'You pay', youReceive: 'You receive', buy: 'Buy $AIRP',
      pending: 'Transaction pending...', confirm: 'Please confirm in your wallet', success: 'Purchase Successful!',
      successText: 'Your AIRP tokens are locked in the vesting contract. 25% will be claimable at TGE.', buyMore: 'Buy More', footer: 'Contract published at TGE • airpglobal.com',
    },
  },
  whitepaper: {
    ...WHITEPAPER,
    label: 'Technical Documentation', title: ['AIRP Global', 'Whitepaper'] as H, tocTitle: 'Table of Contents', version: 'Whitepaper v3.0', downloadBtn: 'Download Whitepaper PDF',
  },
  faq: {
    items: FAQ.map((f) => ({ q: f.q, a: f.a })), cats: [...FAQ_CATEGORIES] as string[],
    label: 'Help Center', title: ['Frequently Asked', 'Questions'] as H, lead: 'Everything you need to know about AIRP Global, the presale, wallets, and token mechanics.',
    filter: 'Filter questions', still: 'Still have questions?', links: ['X (@airpglobal)', 'Telegram channel'],
  },
  notFound: { title: 'Page not found', lead: 'This address does not exist on airpglobal.com.' },
  wallet: {
    noMetaMask: 'MetaMask not found.\n\nPlease install MetaMask from metamask.io and try again.',
    switchChain: 'Please switch to BNB Smart Chain manually in MetaMask.',
    connectFailed: 'Connection failed: ', enterAmount: 'Please enter an amount.',
    notStarted: `Presale has not started yet.\n\nLaunch: ${PRESALE_DATETIME}`,
    noContract: 'Presale contract not yet deployed.\n\nContract address will be published at TGE via airpglobal.com',
    limits: 'The amount must be between $50 and $5,000.', noPrice: 'The live BNB price is not available right now. Please try again in a moment.', ended: 'The presale has ended.', txFailed: 'Transaction failed: ',
  },
};

/** Same shape as English, but any text. Tuples keep their length, so a translation cannot drop a line. */
type Widen<T> = T extends string ? string : T extends number ? number : T extends object ? { -readonly [K in keyof T]: Widen<T[K]> } : T;
export type Dict = Widen<typeof en>;
