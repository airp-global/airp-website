import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import { getLang, useT } from '../i18n';
import { claimTokens, hasContract, PERIOD, plannedTge, readTge, readVesting, UNLOCKS } from '../lib/claim';
import type { Vesting } from '../lib/claim';
import { autoReconnect, connectMetaMask, connectTrustWallet, disconnectWallet, shortAddr, walletStore } from '../lib/wallet';
import { Icon } from '../ui/icons';
import { Button, Glass, Heading, HL } from '../ui/kit';

const n = (v: number) => `${v.toLocaleString('en-US', { maximumFractionDigits: 2 })} AIRP`;
/** Dates are shown in the project's time zone (UTC+3), so the page and the whitepaper always agree. */
const day = (ms: number) => new Date(ms).toLocaleDateString(getLang(), { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Istanbul' });

export default function Claim() {
  const T = useT(), C = T.claim, W = T.presale.widget;
  const { address } = useSyncExternalStore(walletStore.subscribe, walletStore.get, walletStore.get);
  const [data, setData] = useState<Vesting | null>(null);
  const [tge, setTge] = useState(plannedTge);
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState('');
  const [now, setNow] = useState(0); // set after mount, so prerendered HTML matches the first render

  const load = useCallback(async (who: string) => {
    try { const v = await readVesting(who); setData(v); setTge(v.tge); setFailed(false); }
    catch { setFailed(true); }
  }, []);
  useEffect(() => {
    setNow(Date.now());
    autoReconnect();
    if (hasContract()) readTge().then(setTge).catch(() => {});
  }, []);
  useEffect(() => {
    setData(null); setDone(''); setFailed(false);
    if (!address || !hasContract()) return;
    load(address);
    const id = setInterval(() => { if (!document.hidden) { setNow(Date.now()); load(address); } }, 30_000);
    return () => clearInterval(id);
  }, [address, load]);

  const claim = async () => {
    setBusy(true); setDone('');
    try { setDone(await claimTokens()); }
    catch (e: any) { if (e.code !== 4001) alert(T.wallet.txFailed + (e.message || e)); }
    setBusy(false);
    if (address) load(address);
  };

  const dates = UNLOCKS.map((_, i) => tge + i * PERIOD);
  const next = dates.find((d) => d > now);
  const unlocked = data ? data.claimed + data.claimable : 0;
  return (
    <div className="page">
      <Heading as="h1" label={C.label} lines={<HL h={C.title} />} lead={C.lead} />
      <div className="split">
        <Glass as="section" className="claim">
          <h2>{C.balance}</h2>
          <div className="panel" aria-live="polite">
            {!address && <>
              <p>{C.connect}</p>
              <Button gold cursor={T.ui.cursor.connect} onClick={connectMetaMask}><Icon name="wallet" size={18} /> MetaMask</Button>
              <Button cursor={T.ui.cursor.connect} onClick={connectTrustWallet}><Icon name="shield" size={18} /> Trust Wallet</Button>
              <small>{W.network}</small>
            </>}
            {address && <div className="account"><span>{W.chain}</span><code>{shortAddr(address)}</code><button type="button" onClick={disconnectWallet}>{W.disconnect}</button></div>}
            {address && !hasContract() && <p>{C.awaiting}</p>}
            {address && failed && <p className="warn"><Icon name="warning" size={18} /> {C.error}</p>}
            {data && data.purchased === 0 && <p>{C.empty}</p>}
            {data && data.purchased > 0 && <>
              <p className="claim-now"><span>{C.now}</span><b>{n(data.claimable)}</b></p>
              <progress max={data.purchased} value={unlocked} aria-label={C.unlocked} />
              <dl className="rows">
                {[[C.purchased, n(data.purchased)], [C.unlocked, n(unlocked)], [C.claimed, n(data.claimed)], [C.remaining, n(data.purchased - unlocked)], [C.next, next ? day(next) : C.allDone]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
              <Button gold disabled={busy || data.claimableWei === 0n} onClick={claim}>{busy ? W.pending : data.claimableWei === 0n ? C.nothing : C.button}</Button>
            </>}
            {done && <p><Icon name="check" size={18} /> {C.success}. <a href={`https://bscscan.com/tx/${done}`} target="_blank" rel="noopener">{W.viewTx}</a></p>}
            <small>{C.gas}</small>
          </div>
        </Glass>
        <Glass as="section">
          <h2>{C.schedule}</h2>
          <ol className="unlocks">{dates.map((d, i) => (
            <li key={i} className={now >= d && now > 0 ? 'open' : ''}><i aria-hidden="true" /><span>{i ? `${C.part} ${i}` : C.atTge}<small>{day(d)}</small></span><b>{i ? '18.75%' : '25%'}</b></li>
          ))}</ol>
          <p className="note">{C.planned}</p>
        </Glass>
      </div>
    </div>
  );
}
