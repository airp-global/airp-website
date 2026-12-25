/** Wallet connection and the two purchase paths (BNB, USDT). Figures come from ./chain. */
import { PRESALE_START } from '../content/site';
import { getLang, t } from '../i18n';
import { AIRP_PRICE_USD, liveStore, MAX_USD, MIN_USD, pad, PRESALE_CONTRACT, readPresale, refreshPrice, SEL, toWei, USDT, ZERO } from './chain';

export type Token = 'BNB' | 'USDT';
export type Panel = 'not-connected' | 'connected' | 'tx-approve' | 'tx-pending' | 'tx-success';
type Eip1193 = {
  request(a: { method: string; params?: unknown[] }): Promise<any>;
  on?(e: string, cb: (v: any) => void): void;
};
declare global { interface Window { ethereum?: Eip1193 } }

const BSC_CHAIN_ID = '0x38';

const BSC_PARAMS = {
  chainId: BSC_CHAIN_ID,
  chainName: 'BNB Smart Chain',
  nativeCurrency: { name: 'BNB', symbol: 'BNB', decimals: 18 },
  rpcUrls: ['https://bsc-dataseed.binance.org/'],
  blockExplorerUrls: ['https://bscscan.com/'],
};

type State = { address: string | null; panel: Panel; txHash: string };
let state: State = { address: null, panel: 'not-connected', txHash: '' };
const subs = new Set<() => void>();
const set = (p: Partial<State>) => { state = { ...state, ...p }; subs.forEach((f) => f()); };
export const walletStore = {
  get: () => state,
  subscribe: (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; },
};

export const shortAddr = (a: string) => a.slice(0, 6) + '...' + a.slice(-4);

async function switchToBSC() {
  try {
    await window.ethereum!.request({ method: 'wallet_switchEthereumChain', params: [{ chainId: BSC_CHAIN_ID }] });
    return true;
  } catch (err: any) {
    if (err.code !== 4902) return false;
    try {
      await window.ethereum!.request({ method: 'wallet_addEthereumChain', params: [BSC_PARAMS] });
      return true;
    } catch { return false; }
  }
}

let listening = false;
function onConnected(address: string) {
  set({ address, panel: 'connected' });
  if (listening) return;
  listening = true;
  window.ethereum!.on?.('accountsChanged', (accs: string[]) => {
    if (!accs.length) disconnectWallet();
    else if (state.address) set({ address: accs[0] });
  });
  window.ethereum!.on?.('chainChanged', () => window.location.reload());
}

export async function connectMetaMask() {
  if (!window.ethereum) {
    alert(t().wallet.noMetaMask);
    window.open('https://metamask.io/download/', '_blank', 'noopener');
    return;
  }
  try {
    const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
    if (!accounts.length) return;
    const chainId = await window.ethereum.request({ method: 'eth_chainId' });
    if (chainId !== BSC_CHAIN_ID && !(await switchToBSC())) {
      alert(t().wallet.switchChain);
      return;
    }
    onConnected(accounts[0]);
  } catch (err: any) {
    if (err.code !== 4001) alert(t().wallet.connectFailed + err.message);
  }
}

export async function connectTrustWallet() {
  if (window.ethereum) return connectMetaMask();
  const url = encodeURIComponent(window.location.href);
  window.location.href = `https://link.trustwallet.com/open_url?coin_id=20000714&url=${url}`;
}

export const disconnectWallet = () => set({ address: null, panel: 'not-connected' });
export const resetWidget = () => set({ panel: 'connected' });

export async function autoReconnect() {
  if (!window.ethereum || state.address) return;
  try {
    const accounts = await window.ethereum.request({ method: 'eth_accounts' });
    if (accounts.length && (await window.ethereum.request({ method: 'eth_chainId' })) === BSC_CHAIN_ID) onConnected(accounts[0]);
  } catch { /* wallet locked or unavailable */ }
}

/** What the buyer pays and receives, in USD terms; BNB is valued at the live Chainlink price. */
function usdOf(amt: number, token: Token) {
  if (token === 'USDT') return amt;
  const p = liveStore.get().bnbUsd;
  return p ? amt * p : null;
}
const fmt = (n: number, d = 0) => n.toLocaleString('en-US', { maximumFractionDigits: d });

export function preview(amount: string, token: Token) {
  const amt = parseFloat(amount) || 0;
  if (!amt) return { pay: '—', receive: '—' };
  const usd = usdOf(amt, token);
  if (usd === null) return { pay: `${amt} BNB`, receive: '…' };
  return {
    pay: token === 'BNB' ? `${amt} BNB ≈ $${fmt(usd, 2)}` : `${fmt(amt, 2)} USDT`,
    receive: fmt(usd / AIRP_PRICE_USD) + ' AIRP',
  };
}

/** Waits until a transaction is mined; throws if it reverted. */
export async function mined(hash: string) {
  for (let i = 0; i < 90; i++) {
    const r = await window.ethereum!.request({ method: 'eth_getTransactionReceipt', params: [hash] });
    if (r) { if (r.status !== '0x1') throw new Error('reverted'); return; }
    await new Promise((res) => setTimeout(res, 2000));
  }
  throw new Error('timeout');
}
export const send = (to: string, data: string, value?: string): Promise<string> =>
  window.ethereum!.request({ method: 'eth_sendTransaction', params: [{ from: state.address, to, data, ...(value ? { value } : {}) }] });

/**
 * Opens the whitepaper on its Sale Terms page (page 2). Wallet apps and phones often cannot
 * show a PDF, so touch devices get the same page as HTML.
 */
export function openSaleTerms() {
  const l = getLang();
  const url = matchMedia('(pointer: coarse)').matches ? `/whitepaper/terms-${l}.html` : `/whitepaper/AIRP-Global-Whitepaper-${l.toUpperCase()}.pdf#page=2`;
  // some wallet browsers block new tabs: then show the terms in this one
  if (!window.open(url, '_blank')) window.location.href = url;
}

/** The sale is closed in Korea. A static site only knows the device's own time zone, so the Sale Terms state it too. */
export const regionClosed = () => /^(Asia\/Seoul|ROK)$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone);

export async function buyTokens(amount: string, token: Token) {
  const W = t().wallet, amt = parseFloat(amount);
  if (regionClosed()) return alert(W.closedRegion);
  if (!amt || amt <= 0) return alert(W.enterAmount);
  if (Date.now() < Date.parse(PRESALE_START)) return alert(W.notStarted);
  if (PRESALE_CONTRACT === ZERO) return alert(W.noContract);
  if (liveStore.get().phase === 'ended') return alert(W.ended);
  if (token === 'BNB') await refreshPrice();
  const usd = usdOf(amt, token);
  if (usd === null) return alert(W.noPrice);
  if (usd < MIN_USD || usd > MAX_USD) return alert(W.limits);

  set({ panel: 'tx-pending' });
  try {
    let hash: string;
    if (token === 'BNB') {
      hash = await send(PRESALE_CONTRACT, SEL.buyWithBNB, '0x' + toWei(amt).toString(16));
    } else {
      // USDT needs an allowance first: approve exactly this amount, wait for it, then buy
      const wei = toWei(amt);
      const allowance = BigInt(await window.ethereum!.request({ method: 'eth_call', params: [{ to: USDT, data: SEL.allowance + pad(state.address!) + pad(PRESALE_CONTRACT) }, 'latest'] }));
      if (allowance < wei) {
        set({ panel: 'tx-approve' });
        await mined(await send(USDT, SEL.approve + pad(PRESALE_CONTRACT) + pad(wei)));
        set({ panel: 'tx-pending' });
      }
      hash = await send(PRESALE_CONTRACT, SEL.buyWithUSDT + pad(wei));
    }
    await mined(hash);
    set({ panel: 'tx-success', txHash: hash });
    readPresale(); // the purchase shows in the sold figures at once
  } catch (err: any) {
    set({ panel: 'connected' });
    if (err.code !== 4001) alert(W.txFailed + (err.message || err));
  }
}
