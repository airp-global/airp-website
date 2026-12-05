import { useEffect, useRef, useSyncExternalStore } from 'react';
import { supply } from '../lib/supply';
import type { CSSProperties } from 'react';
import { BADGES, EXPLORE, HERO, NUMBERS, TICKER, TRUST } from '../content/home';
import { useT } from '../i18n';
import { Link } from '../lib/router';
import { bindJourney, journey } from '../lib/scroll';
import { Act } from '../sections/Act';
import { ConnectWallet, Footer, ProgressRail } from '../ui/chrome';
import { Icon } from '../ui/icons';
import { Letters } from '../ui/Preloader';
import { Button, Countdown, CountUp, Glass, Heading, HL, Soon } from '../ui/kit';

/** The list and the 3D ring pick the same segment; the readout sits in the middle of the ring. */
function Allocation() {
  const T = useT(), items = T.tokenomics.items;
  const on = useSyncExternalStore(supply.subscribe, supply.get, () => -1), last = useRef(0);
  if (on >= 0) last.current = on;
  const it = items[last.current];
  return <>
    <div className={on >= 0 ? 'readout on' : 'readout'} ref={(el) => { supply.el = el; }} aria-hidden="true"><b>{it.pct}%</b><span>{it.full}</span><small>{it.amount}</small></div>
    <Glass className="alloc">
      <ul>{items.map((t, i) => <li key={i} className={on === i ? 'on' : undefined} onPointerEnter={() => { supply.row = i; }} onPointerLeave={() => { supply.row = -1; }}><i style={{ background: t.color }} /><span>{t.full}</span><b>{t.pct}%</b><small>{t.amount}</small></li>)}</ul>
      <Button href="/tokenomics/">{T.ui.viewDetails}</Button>
    </Glass>
  </>;
}

/** The headline, letter by letter. The accent word is serif and gold; indices run on so the cascade is continuous. */
function Headline() {
  const { pre, accent, post, line2 } = useT().home.hero.title;
  let i = 0;
  const L = (text: string, serif = false) => { if (!text) return null; const from = i; i += text.length + 1; return <Letters text={text} from={from} serif={serif} />; };
  const a = L(pre), b = L(accent, true), c = L(post), d = L(line2);
  return <h1 className="display mega"><span>{a}{a && ' '}{b}{c && ' '}{c}</span> <span>{d}</span></h1>;
}

export default function Home() {
  const T = useT(), H = T.home;
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => bindJourney(root.current!), []);
  return (
    <>
      <ProgressRail />
      <div ref={root} className="journey">
        <Act n={1} len={216}>
          <div className="stage hero">
            <p className="badge">{H.hero.badge.map((b) => <span key={b}>{b}</span>)}</p>
            <Headline />
            <div className="hero-foot">
              <div>
                <p className="lead">{H.hero.lead}<br />{H.hero.lead2}</p>
                <div className="actions"><ConnectWallet gold /><Button href="/whitepaper/" cursor={T.ui.cursor.read}>{T.ui.readWp}</Button></div>
              </div>
              <dl className="stats">{H.hero.stats.map((label, i) => <div key={label}><dt>{label}</dt><dd>{HERO.stats[i].value}</dd></div>)}</dl>
            </div>
          </div>
        </Act>

        <Act n={2} len={180}>
          <div className="stage entry">
            <div className="hud glass">
              <div className="ticker"><div>{[0, 1].map((k) => <ul key={k} aria-hidden={k === 1 || undefined}>{TICKER.map(([a, b]) => <li key={a}>{a} <b>{b}</b></li>)}</ul>)}</div></div>
            </div>
            <ul className="stamps">{BADGES.map((b, i) => <li key={b.label} data-reveal style={{ '--d': `${0.25 + i * 0.24}s` } as CSSProperties}><Icon name={b.icon} /><span>{H.badges[i]}</span></li>)}</ul>
          </div>
        </Act>

        <Act n={3} len={234}>
          <Heading label={H.numbersH[0]} lines={<HL h={H.numbersH[1]} />} />
          <ul className="numbers">{NUMBERS.map((n, i) => (
            <Glass as="li" key={n.label}><Icon name={n.icon} /><strong>{n.count ? <CountUp value={H.numbers[i].value} /> : H.numbers[i].value}</strong><span>{H.numbers[i].label}</span><small>{H.numbers[i].sub}</small><i className="bar" aria-hidden="true" /></Glass>
          ))}</ul>
        </Act>

        <Act n={4} len={216}>
          <Heading label={H.exploreH[0]} lines={<HL h={H.exploreH[1]} />} lead={H.exploreH[2]} />
          <div className="explore">
            {EXPLORE.map((c, i) => (
              <Glass as="article" key={c.href}><i className="wires" aria-hidden="true" /><Icon name={c.icon} size={28} /><h3><Link href={c.href!} data-cursor={T.ui.cursor.enter}>{H.explore[i].title}</Link></h3><p>{H.explore[i].text}</p><span className="more">{H.explore[i].cta} <Icon name="arrow" size={16} /></span></Glass>
            ))}
          </div>
          <Glass as="article" className="board">
            <i className="wires" aria-hidden="true" />
            <div><h3>{H.integrations.title}</h3><p>{H.integrations.text}</p></div>
            <ul>{H.integrations.rows.map((r) => <li key={r}><span>{r}</span><Soon>{T.ui.comingSoon}</Soon></li>)}</ul>
          </Glass>
        </Act>

        <Act n={5} len={234}>
          <Heading label={H.layersH[0]} lines={<HL h={H.layersH[1]} />} lead={H.layersH[2]} />
          <ol className="layers">{H.layers.map((l, i) => <Glass as="li" key={i}><span className="num">0{i + 1}</span><h3>{l.title}</h3><p>{l.text}</p></Glass>)}</ol>
        </Act>

        <Act n={6} len={180}>
          <Heading label={T.tokenomics.supplyLabel} lines={<span className="supply">{T.tokenomics.supply}</span>} lead={T.tokenomics.lead} />
          <Allocation />
        </Act>

        <Act n={7} len={216}>
          <Heading label={H.compareH[0]} lines={<HL h={H.compareH[1]} />} lead={H.compareH[2]} />
          <Glass className="compare">
            <table>
              <thead><tr>{H.compareHead.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
              <tbody>{H.comparison.map(([f, a, b]) => <tr key={f}><th scope="row">{f}</th><td><Icon name="check" size={18} />{a}</td><td><Icon name="cross" size={18} />{b}</td></tr>)}</tbody>
            </table>
          </Glass>
          <Heading label={H.trustH[0]} lines={<HL h={H.trustH[1]} />} lead={H.trustH[2]} />
          <div className="trust">{TRUST.map((t, i) => <Glass as="article" key={t.title}><Icon name={t.icon} size={28} /><h3>{H.trust[i].title}</h3><p>{H.trust[i].text}</p></Glass>)}</div>
        </Act>

        <Act n={8} len={234}>
          <div className="stage gate">
            <Heading label={H.gateH[0]} lines={<HL h={H.gateH[1]} />} lead={H.gate} />
            <Countdown labels={T.ui.countdown} />
            <div className="pass-slot" ref={(el) => { journey.pass = el; }}><Glass className="pass">
              <dl>
                <div><dt>{H.pass[0]}</dt><dd>{H.pass[1]}</dd></div><div><dt>{H.pass[2]}</dt><dd>$AIRP</dd></div><div><dt>{H.pass[3]}</dt><dd>BSC</dd></div>
                <div><dt>{H.pass[4]}</dt><dd>$0.005</dd></div><div><dt>{H.pass[5]}</dt><dd>150M</dd></div>
              </dl>
              <div className="actions"><span onPointerEnter={() => { journey.join = true; }} onPointerLeave={() => { journey.join = false; }} onFocus={() => { journey.join = true; }} onBlur={() => { journey.join = false; }}><Button gold href="/presale/" cursor={T.ui.cursor.join}>{T.ui.joinPresale}</Button></span><ConnectWallet /><Button href="/whitepaper/" cursor={T.ui.cursor.read}>{T.ui.readWp}</Button></div>
            </Glass></div>
          </div>
        </Act>

        <Act n={9} len={90}><Footer /></Act>
      </div>
    </>
  );
}
