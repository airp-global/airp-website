import { useEffect, useState, useSyncExternalStore } from 'react';
import { PRESALE } from '../content/pages';
import { autoReconnect, buyTokens, connectMetaMask, connectTrustWallet, disconnectWallet, preview, resetWidget, shortAddr, walletStore } from '../lib/wallet';
import type { Token } from '../lib/wallet';
import { Icon } from '../ui/icons';
import { Button, Countdown, Glass, Heading } from '../ui/kit';

function Widget() {
  const w = useSyncExternalStore(walletStore.subscribe, walletStore.get, walletStore.get);
  const [token, setToken] = useState<Token>('BNB');
  const [amount, setAmount] = useState('');
  useEffect(() => { autoReconnect(); }, []);
  const p = preview(amount, token);
  return (
    <Glass as="section" className="widget">
      <div className="prices"><div><b>$0.005</b><span>Presale Price</span></div><div><b>$0.008</b><span>Listing Price</span></div></div>
      <Countdown labels={['Days', 'Hrs', 'Min', 'Sec']} />
      <div className="sold"><div><span>Sold</span><span>0 / 150,000,000 AIRP</span></div><progress max={150000000} value={0} aria-label="Tokens sold" /><div><span>Status: Upcoming</span><span>Target: $750,000</span></div></div>
      <div aria-live="polite">
        {w.panel === 'not-connected' && <div className="panel">
          <p>Connect your wallet to participate</p>
          <Button gold cursor="Connect" onClick={connectMetaMask}><Icon name="wallet" size={18} /> MetaMask</Button>
          <Button cursor="Connect" onClick={connectTrustWallet}><Icon name="shield" size={18} /> Trust Wallet</Button>
          <small>Make sure you are on BNB Smart Chain network</small>
        </div>}
        {w.panel === 'connected' && <div className="panel">
          <div className="account"><span>BNB Smart Chain</span><code>{w.address && shortAddr(w.address)}</code><button type="button" onClick={() => { disconnectWallet(); setAmount(''); }}>Disconnect</button></div>
          <div className="tabs" role="group" aria-label="Payment token">{(['BNB', 'USDT', 'USDC'] as Token[]).map((t) => <button type="button" key={t} aria-pressed={t === token} onClick={() => setToken(t)}>{t}</button>)}</div>
          <input type="number" min="0" step="any" inputMode="decimal" aria-label={`Amount in ${token}`} placeholder={`0.00 ${token}`} value={amount} onChange={(e) => setAmount(e.target.value)} />
          <dl className="preview"><div><dt>You pay</dt><dd>{p.pay}</dd></div><div><dt>You receive</dt><dd>{p.receive}</dd></div></dl>
          <Button gold cursor="Buy" onClick={() => buyTokens(amount, token)}>Buy $AIRP</Button>
          <small className="warn"><Icon name="warning" size={16} /> {PRESALE.contractNote}</small>
        </div>}
        {w.panel === 'tx-pending' && <div className="panel"><h3>Transaction pending...</h3><p>Please confirm in your wallet</p></div>}
        {w.panel === 'tx-success' && <div className="panel"><Icon name="check" size={32} /><h3>Purchase Successful!</h3><p>Your AIRP tokens are locked in the vesting contract. 25% will be claimable at TGE.</p><code>{w.txHash}</code><Button onClick={() => { setAmount(''); resetWidget(); }}>Buy More</Button></div>}
      </div>
      <small>Contract published at TGE • airpglobal.com</small>
    </Glass>
  );
}

export default function Presale() {
  return (
    <div className="page">
      <Heading as="h1" label={PRESALE.badge} lines={<>$AIRP <em>Presale</em></>} lead={PRESALE.lead} />
      <div className="split">
        <div className="stack">
          <Glass as="section"><h2>Presale Details</h2><dl className="rows">{PRESALE.details.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></Glass>
          <Glass as="section"><h2>How to Participate</h2><ol className="steps">{PRESALE.steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol></Glass>
          <p className="warn"><Icon name="warning" size={20} /> {PRESALE.risk}</p>
        </div>
        <Widget />
      </div>
    </div>
  );
}
