import { useRef } from 'react';
import type { ReactNode } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group } from 'three';
import { journey, viewTime } from '../../lib/scroll';
import type { Tier } from '../../lib/quality';
import { Protocol } from '../protocol/Protocol';
import { Supply } from '../supply/Supply';
import { Vault } from '../vault/Vault';

/** Shows its children only while the journey is inside one of the windows. Each scene hides its own entrance and exit. */
function Span({ at, children }: { at: [number, number][]; children: ReactNode }) {
  const ref = useRef<Group>(null);
  useFrame(() => { const t = viewTime(); ref.current!.visible = journey.page === '/' && at.some(([a, b]) => t > a && t < b); });
  return <group ref={ref} visible={false}>{children}</group>;
}

export function Acts({ tier }: { tier: Tier }) {
  return <>
    <Span at={[[5.0, 6.1]]}><Protocol tier={tier} /></Span>
    <Span at={[[6.1, 7.14]]}><Supply tier={tier} /></Span>
    <Span at={[[6.94, 8.06]]}><Vault tier={tier} /></Span>
  </>;
}
