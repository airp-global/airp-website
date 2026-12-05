/** Wallet logic ported from the old /presale/ page. Behaviour is unchanged. */
import { PRESALE_START, PRESALE_DATETIME } from '../content/site';

export type Token = 'BNB' | 'USDT' | 'USDC';
export type Panel = 'not-connected' | 'connected' | 'tx-pending' | 'tx-success';
type Eip1193 = {
  request(a: { method: string; params?: unknown[] }): Promise<any>;
  on?(e: string, cb: (v: any) => void): void;
};
declare global { interface Window { ethereum?: Eip1193 } }

const BSC_CHAIN_ID = '0x38';
export const BNB_PRICE_USD = 600; // Fallback price — replace with Chainlink at TGE
export const AIRP_PRICE_USD = 0.005;
const ZERO = '0x0000000000000000000000000000000000000000';
// UPDATE AFTER DEPLOY. While this is zero, buying is blocked.
const PRESALE_CONTRACT: string = ZERO;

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
    alert('MetaMask not found.\n\nPlease install MetaMask from metamask.io and try again.');
    window.open('https://metamask.io/download/', '_blank', 'noopener');
    return;
  }
  try {
    const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
    if (!accounts.length) return;
    const chainId = await window.ethereum.request({ method: 'eth_chainId' });
    if (chainId !== BSC_CHAIN_ID && !(await switchToBSC())) {
      alert('Please switch to BNB Smart Chain manually in MetaMask.');
      return;
    }
    onConnected(accounts[0]);
  } catch (err: any) {
    if (err.code !== 4001) alert('Connection failed: ' + err.message);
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

export function preview(amount: string, token: Token) {
  const amt = parseFloat(amount) || 0;
  if (!amt) return { pay: '—', receive: '—' };
  const usd = token === 'BNB' ? amt * BNB_PRICE_USD : amt;
  return {
    pay: token === 'BNB' ? `${amt} BNB ≈ $${usd.toFixed(2)}` : `${amt} ${token}`,
    receive: (usd / AIRP_PRICE_USD).toLocaleString('en-US', { maximumFractionDigits: 0 }) + ' AIRP',
  };
}

export async function buyTokens(amount: string, token: Token) {
  const amt = parseFloat(amount);
  if (!amt || amt <= 0) return alert('Please enter an amount.');
  if (Date.now() < Date.parse(PRESALE_START)) return alert(`Presale has not started yet.\n\nLaunch: ${PRESALE_DATETIME}`);
  if (PRESALE_CONTRACT === ZERO) return alert('Presale contract not yet deployed.\n\nContract address will be published at TGE via airpglobal.com');

  set({ panel: 'tx-pending' });
  try {
    if (token !== 'BNB') {
      alert('USDT/USDC purchase will be enabled at TGE with deployed contract.');
      return set({ panel: 'connected' });
    }
    const value = '0x' + BigInt(Math.round(amt * 1e18)).toString(16);
    const hash: string = await window.ethereum!.request({
      method: 'eth_sendTransaction',
      params: [{ from: state.address, to: PRESALE_CONTRACT, value, gas: '0x30D40' }],
    });
    set({ panel: 'tx-success', txHash: 'TX: ' + hash.slice(0, 10) + '...' + hash.slice(-6) });
  } catch (err: any) {
    set({ panel: 'connected' });
    if (err.code !== 4001) alert('Transaction failed: ' + (err.message || err));
  }
}
