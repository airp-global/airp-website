import { useEffect, useState, useSyncExternalStore } from 'react';
import { useT } from '../i18n';
import { autoReconnect, buyTokens, connectMetaMask, connectTrustWallet, disconnectWallet, preview, resetWidget, shortAddr, walletStore } from '../lib/wallet';
import type { Token } from '../lib/wallet';
import { Icon } from '../ui/icons';
import { Button, Countdown, Glass, Heading, HL } from '../ui/kit';

function Widget() {
  const w = useSyncExternalStore(walletStore.subscribe, walletStore.get, walletStore.get);
  const T = useT(), W = T.presale.widget, C = T.ui.cursor;
  const [token, setToken] = useState<Token>('BNB');
  const [amount, setAmount] = useState('');
  useEffect(() => { autoReconnect(); }, []);
  const p = preview(amount, token);
  return (
    <Glass as="section" className="widget">
      <div className="prices"><div><b>$0.005</b><span>{W.presalePrice}</span></div><div><b>$0.008</b><span>{W.listingPrice}</span></div></div>
      <Countdown labels={T.ui.countdownShort} />
      <div className="sold"><div><span>{W.sold}</span><span>0 / 150,000,000 AIRP</span></div><progress max={150000000} value={0} aria-label={W.soldLabel} /><div><span>{W.status}</span><span>{W.target}</span></div></div>
      <div aria-live="polite">
        {w.panel === 'not-connected' && <div className="panel">
          <p>{W.connectPrompt}</p>
          <Button gold cursor={C.connect} onClick={connectMetaMask}><Icon name="wallet" size={18} /> MetaMask</Button>
          <Button cursor={C.connect} onClick={connectTrustWallet}><Icon name="shield" size={18} /> Trust Wallet</Button>
          <small>{W.network}</small>
        </div>}
        {w.panel === 'connected' && <div className="panel">
          <div className="account"><span>{W.chain}</span><code>{w.address && shortAddr(w.address)}</code><button type="button" onClick={() => { disconnectWallet(); setAmount(''); }}>{W.disconnect}</button></div>
          <div className="tabs" role="group" aria-label={W.payToken}>{(['BNB', 'USDT', 'USDC'] as Token[]).map((t) => <button type="button" key={t} aria-pressed={t === token} onClick={() => setToken(t)}>{t}</button>)}</div>
          <input type="number" min="0" step="any" inputMode="decimal" aria-label={`${W.amountIn} ${token}`} placeholder={`0.00 ${token}`} value={amount} onChange={(e) => setAmount(e.target.value)} />
          <dl className="preview"><div><dt>{W.youPay}</dt><dd>{p.pay}</dd></div><div><dt>{W.youReceive}</dt><dd>{p.receive}</dd></div></dl>
          <Button gold cursor={C.buy} onClick={() => buyTokens(amount, token)}>{W.buy}</Button>
          <small className="warn"><Icon name="warning" size={16} /> {T.presale.contractNote}</small>
        </div>}
        {w.panel === 'tx-pending' && <div className="panel"><h3>{W.pending}</h3><p>{W.confirm}</p></div>}
        {w.panel === 'tx-success' && <div className="panel"><Icon name="check" size={32} /><h3>{W.success}</h3><p>{W.successText}</p><code>{w.txHash}</code><Button onClick={() => { setAmount(''); resetWidget(); }}>{W.buyMore}</Button></div>}
      </div>
      <small>{W.footer}</small>
    </Glass>
  );
}

export default function Presale() {
  const PRESALE = useT().presale;
  return (
    <div className="page">
      <Heading as="h1" label={PRESALE.badge} lines={<HL h={PRESALE.title} />} lead={PRESALE.lead} />
      <div className="split">
        <div className="stack">
          <Glass as="section"><h2>{PRESALE.detailsTitle}</h2><dl className="rows">{PRESALE.details.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></Glass>
          <Glass as="section"><h2>{PRESALE.howTitle}</h2><ol className="steps">{PRESALE.steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol></Glass>
          <p className="warn"><Icon name="warning" size={20} /> {PRESALE.risk}</p>
        </div>
        <Widget />
      </div>
    </div>
  );
}
