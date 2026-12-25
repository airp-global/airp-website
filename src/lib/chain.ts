/**
 * Read-only BNB Smart Chain data for the presale widget: the live BNB/USD price
 * (Chainlink) and the presale's own figures, read straight from the contract.
 * Public RPCs answer CORS requests, so no wallet is needed to read.
 */
import { PRESALE_START } from '../content/site';

/* ---------------- configuration: fill in after deployment ---------------- */
export const ZERO = '0x0000000000000000000000000000000000000000';
/** The presale contract. While this is zero the widget shows 0 and buying is blocked. */
export const PRESALE_CONTRACT: string = ZERO;
/** Tether USD (BEP-20) on BSC, 18 decimals. */
export const USDT = '0x55d398326f99059fF775485246999027B3197955';
/** Chainlink BNB / USD price feed on BSC, 8 decimals. */
const BNB_USD_FEED = '0x0567F2323251f0Aab15c8dFb1967E4e8A7D42aeE';

export const HARD_CAP = 150_000_000; // AIRP
export const TARGET_USD = 750_000;
export const MIN_USD = 50;
export const MAX_USD = 5_000;
export const AIRP_PRICE_USD = 0.005;
export const PRESALE_END = Date.parse(PRESALE_START) + 30 * 24 * 3600 * 1000;

/** Function selectors of the contract interface (see scripts/presale/IAirpPresale.sol). */
export const SEL = {
  buyWithBNB: '0x20f1fc61', // buyWithBNB() payable
  buyWithUSDT: '0xa7c60160', // buyWithUSDT(uint256)
  tokensSold: '0x518ab2a8', // tokensSold() → uint256, 18 decimals
  totalRaisedUSD: '0x1252af75', // totalRaisedUSD() → uint256, 18 decimals
  approve: '0x095ea7b3',
  allowance: '0xdd62ed3e',
  latestRoundData: '0xfeaf968c',
  purchased: '0x522fe98e', // vesting, read by the claim page
  claimed: '0xc884ef83',
  claimable: '0x402914f5',
  tgeTime: '0x3163e3a8',
  claim: '0x4e71d92d',
};

/* ---------------- JSON-RPC with fallbacks ---------------- */
const RPCS = ['https://bsc-dataseed.binance.org/', 'https://bsc-rpc.publicnode.com', 'https://bsc-dataseed1.defibit.io/'];
export async function call(to: string, data: string): Promise<string> {
  let last: unknown;
  for (const url of RPCS) {
    try {
      const r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'eth_call', params: [{ to, data }, 'latest'] }) });
      const j = await r.json();
      if (j.result) return j.result;
      last = j.error;
    } catch (e) { last = e; }
  }
  throw last;
}
export const words = (hex: string) => (hex.slice(2).match(/.{64}/g) ?? []).map((w) => BigInt('0x' + w));
export const pad = (v: bigint | string) => (typeof v === 'string' ? v.toLowerCase().replace(/^0x/, '') : v.toString(16)).padStart(64, '0');
/** 18-decimal integer to a JS number (fine for display). */
export const fromWei = (v: bigint) => Number(v / 10n ** 12n) / 1e6;
export const toWei = (n: number) => BigInt(Math.round(n * 1e6)) * 10n ** 12n;

/* ---------------- live store ---------------- */
export type Phase = 'upcoming' | 'live' | 'ended';
export type Live = { bnbUsd: number | null; sold: number; raised: number; onChain: boolean; phase: Phase };
let live: Live = { bnbUsd: null, sold: 0, raised: 0, onChain: false, phase: 'upcoming' };
const subs = new Set<() => void>();
const set = (p: Partial<Live>) => { live = { ...live, ...p }; subs.forEach((f) => f()); };
export const liveStore = { get: () => live, subscribe: (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; } };

const phaseNow = (sold: number): Phase => {
  const now = Date.now();
  // without a published contract nothing can be bought, so the sale is never shown as live
  if (now < Date.parse(PRESALE_START) || PRESALE_CONTRACT === ZERO) return 'upcoming';
  return now > PRESALE_END || sold >= HARD_CAP ? 'ended' : 'live';
};

async function readPrice() {
  try {
    const [, answer, , updatedAt] = words(await call(BNB_USD_FEED, SEL.latestRoundData));
    // a price older than three hours is not trusted for a purchase estimate
    const fresh = Date.now() / 1000 - Number(updatedAt) < 3 * 3600;
    set({ bnbUsd: fresh && answer > 0n ? Number(answer) / 1e8 : null });
  } catch { set({ bnbUsd: null }); }
}

export async function readPresale() {
  if (PRESALE_CONTRACT === ZERO) return set({ sold: 0, raised: 0, onChain: false, phase: phaseNow(0) });
  try {
    const [sold] = words(await call(PRESALE_CONTRACT, SEL.tokensSold));
    const [raised] = words(await call(PRESALE_CONTRACT, SEL.totalRaisedUSD));
    const s = fromWei(sold);
    set({ sold: s, raised: fromWei(raised), onChain: true, phase: phaseNow(s) });
  } catch { set({ phase: phaseNow(live.sold) }); }
}

/** Polls while a widget is on screen and the tab is visible: figures every 15 s, the price every 60 s. */
let users = 0, timers: number[] = [];
export function watchLive() {
  if (users++ === 0) {
    const tick = (f: () => void) => () => { if (!document.hidden) f(); };
    readPresale(); readPrice();
    timers = [window.setInterval(tick(readPresale), 15_000), window.setInterval(tick(readPrice), 60_000)];
  }
  return () => { if (--users === 0) { timers.forEach(clearInterval); timers = []; } };
}
export const refreshPrice = readPrice;
