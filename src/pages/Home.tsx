import { useEffect, useRef, useSyncExternalStore } from 'react';
import { supply } from '../lib/supply';
import type { CSSProperties } from 'react';
import { BADGES, COMPARISON, EXPLORE, GATE, HERO, INTEGRATIONS, LAYERS, NUMBERS, TICKER, TRUST } from '../content/home';
import { TOKENOMICS } from '../content/pages';
import { Link } from '../lib/router';
import { bindJourney, journey } from '../lib/scroll';
import { Act } from '../sections/Act';
import { ConnectWallet, Footer, ProgressRail } from '../ui/chrome';
import { Icon } from '../ui/icons';
import { Letters } from '../ui/Preloader';
import { Button, Countdown, CountUp, Glass, Heading, Departure } from '../ui/kit';

/** The list and the 3D ring pick the same segment; the readout sits in the middle of the ring. */
function Allocation() {
  const on = useSyncExternalStore(supply.subscribe, supply.get, () => -1), last = useRef(0);
  if (on >= 0) last.current = on;
  const it = TOKENOMICS.items[last.current];
  return <>
    <div className={on >= 0 ? 'readout on' : 'readout'} ref={(el) => { supply.el = el; }} aria-hidden="true"><b>{it.pct}%</b><span>{it.full}</span><small>{it.amount}</small></div>
    <Glass className="alloc">
      <ul>{TOKENOMICS.items.map((t, i) => <li key={t.name} className={on === i ? 'on' : undefined} onPointerEnter={() => { supply.row = i; }} onPointerLeave={() => { supply.row = -1; }}><i style={{ background: t.color }} /><span>{t.full}</span><b>{t.pct}%</b><small>{t.amount}</small></li>)}</ul>
      <Button href="/tokenomics/">View details</Button>
    </Glass>
  </>;
}

export default function Home() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => bindJourney(root.current!), []);
  return (
    <>
      <ProgressRail />
      <div ref={root} className="journey">
        <Act n={1} len={216}>
          <div className="stage hero">
            <p className="badge">{HERO.badge.map((b) => <span key={b}>{b}</span>)}</p>
            <h1 className="display mega"><span><Letters text="Powering the" /></span> <span><Letters text="Global" from={11} serif /> <Letters text="Airport" from={17} /></span> <span><Letters text="Economy" from={24} /></span></h1>
            <div className="hero-foot">
              <div>
                <p className="lead">{HERO.lead}<br />{HERO.lead2}</p>
                <div className="actions"><ConnectWallet gold /><Button href="/whitepaper/" cursor="Read">Read Whitepaper</Button></div>
              </div>
              <dl className="stats">{HERO.stats.map((s) => <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}</dl>
            </div>
          </div>
        </Act>

        <Act n={2} len={180}>
          <div className="stage entry">
            <div className="hud glass">
              <div className="ticker"><div>{[0, 1].map((k) => <ul key={k} aria-hidden={k === 1 || undefined}>{TICKER.map(([a, b]) => <li key={a}>{a} <b>{b}</b></li>)}</ul>)}</div></div>
            </div>
            <ul className="stamps">{BADGES.map((b, i) => <li key={b.label} data-reveal style={{ '--d': `${0.25 + i * 0.24}s` } as CSSProperties}><Icon name={b.icon} /><span>{b.label}</span></li>)}</ul>
          </div>
        </Act>

        <Act n={3} len={234}>
          <Heading label="By The Numbers" lines={<>Project <em>At a Glance</em></>} />
          <ul className="numbers">{NUMBERS.map((n) => (
            <Glass as="li" key={n.label}><Icon name={n.icon} /><strong>{n.count ? <CountUp value={n.value} /> : n.value}</strong><span>{n.label}</span><small>{n.sub}</small><i className="bar" aria-hidden="true" /></Glass>
          ))}</ul>
        </Act>

        <Act n={4} len={216}>
          <Heading label="What We Build" lines={<>Explore <em>AIRP Global</em></>} lead="Everything you need to know about the project" />
          <div className="explore">
            {EXPLORE.map((c) => (
              <Glass as="article" key={c.title}><i className="wires" aria-hidden="true" /><Icon name={c.icon} size={28} /><h3><Link href={c.href!} data-cursor="Enter">{c.title}</Link></h3><p>{c.text}</p><span className="more">{c.cta} <Icon name="arrow" size={16} /></span></Glass>
            ))}
          </div>
          <Glass as="article" className="board">
            <i className="wires" aria-hidden="true" />
            <div><h3>{INTEGRATIONS.title}</h3><p>{INTEGRATIONS.text}</p></div>
            <ul>{INTEGRATIONS.rows.map((r, i) => <li key={r}><span>{r}</span><Departure text={INTEGRATIONS.status.toUpperCase()} delay={i * 3} /></li>)}</ul>
          </Glass>
        </Act>

        <Act n={5} len={234}>
          <Heading label="Protocol Architecture" lines={<>Four Layers. <em>One Protocol.</em></>} lead="AIRP unifies payment, loyalty, and settlement into a single on-chain infrastructure" />
          <ol className="layers">{LAYERS.map((l, i) => <Glass as="li" key={l.title}><span className="num">0{i + 1}</span><h3>{l.title}</h3><p>{l.text}</p></Glass>)}</ol>
        </Act>

        <Act n={6} len={180}>
          <Heading label={TOKENOMICS.supplyLabel} lines={<span className="supply">{TOKENOMICS.supply}</span>} lead={TOKENOMICS.lead} />
          <Allocation />
        </Act>

        <Act n={7} len={216}>
          <Heading label="Why AIRP" lines={<>AIRP vs <em>Traditional Systems</em></>} lead="See why on-chain infrastructure outperforms legacy payment rails" />
          <Glass className="compare">
            <table>
              <thead><tr><th scope="col">Feature</th><th scope="col">AIRP Global</th><th scope="col">Traditional System</th></tr></thead>
              <tbody>{COMPARISON.map(([f, a, b]) => <tr key={f}><th scope="row">{f}</th><td><Icon name="check" size={18} />{a}</td><td><Icon name="cross" size={18} />{b}</td></tr>)}</tbody>
            </table>
          </Glass>
          <Heading label="Trust & Security" lines={<>Built for <em>Institutional Trust</em></>} lead="Every layer of AIRP is designed with security-first principles" />
          <div className="trust">{TRUST.map((t) => <Glass as="article" key={t.title}><Icon name={t.icon} size={28} /><h3>{t.title}</h3><p>{t.text}</p></Glass>)}</div>
        </Act>

        <Act n={8} len={234}>
          <div className="stage gate">
            <Heading label="Presale Launching" lines={<>Ready to <em>Participate?</em></>} lead={GATE.text} />
            <Countdown />
            <div className="pass-slot" ref={(el) => { journey.pass = el; }}><Glass className="pass">
              <dl>
                <div><dt>Passenger</dt><dd>You</dd></div><div><dt>Flight</dt><dd>$AIRP</dd></div><div><dt>Gate</dt><dd>BSC</dd></div>
                <div><dt>Price</dt><dd>$0.005</dd></div><div><dt>Allocation</dt><dd>150M</dd></div>
              </dl>
              <div className="actions"><span onPointerEnter={() => { journey.join = true; }} onPointerLeave={() => { journey.join = false; }} onFocus={() => { journey.join = true; }} onBlur={() => { journey.join = false; }}><Button gold href="/presale/" cursor="Join">Join Presale</Button></span><ConnectWallet /><Button href="/whitepaper/" cursor="Read">Read Whitepaper</Button></div>
            </Glass></div>
          </div>
        </Act>

        <Act n={9} len={90}><Footer /></Act>
      </div>
    </>
  );
}
