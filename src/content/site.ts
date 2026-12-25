/** Single source for dates and global facts. Changing a date here changes it everywhere. */
export const PRESALE_START = '2027-01-01T00:00:00+03:00';
export const PRESALE_DATE = 'January 1, 2027';
export const PRESALE_DATETIME = 'January 1, 2027 at 00:00 UTC+3';

/** Planned TGE. Once the contract is live, the claim page reads the real date from it. */
export const PLANNED_TGE = '2027-03-31T00:00:00+03:00';

export const LINKS = {
  x: 'https://x.com/airpglobal',
  telegram: 'https://t.me/airpglobal',
  email: 'contact@airpglobal.com',
  whitepaperPdf: '/whitepaper.pdf',
};

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/tokenomics/', label: 'Tokenomics' },
  { href: '/roadmap/', label: 'Roadmap' },
  { href: '/presale/', label: 'Presale' },
  { href: '/whitepaper/', label: 'Whitepaper' },
  { href: '/faq/', label: 'FAQ' },
];

export const TAGLINE = 'Institutional-grade blockchain infrastructure for the global airport economy.';

export type Meta = { title: string; description: string };
const description =
  'AIRP Global — Institutional-grade blockchain infrastructure for the global airport economy. BSC-based utility token for seamless payments, unified loyalty, and on-chain settlement.';
export const META: Record<string, Meta> = {
  '/': { title: 'AIRP Global | Airport Economy Infrastructure Token', description },
  '/tokenomics/': { title: 'Tokenomics — AIRP Global', description },
  '/roadmap/': { title: 'Roadmap — AIRP Global', description },
  '/presale/': { title: 'Presale — AIRP Global', description },
  '/claim/': { title: 'Claim Tokens — AIRP Global', description },
  '/whitepaper/': { title: 'Whitepaper — AIRP Global', description },
  '/faq/': { title: 'FAQ — AIRP Global', description },
  '/404/': { title: 'Page not found — AIRP Global', description },
};
export const OG_DESCRIPTION = `Institutional-grade blockchain infrastructure for the global airport economy. Join the $AIRP presale on ${PRESALE_DATE}.`;
