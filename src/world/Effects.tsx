import { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Bloom, ChromaticAberration, DepthOfField, EffectComposer, Noise, SMAA, ToneMapping, Vignette } from '@react-three/postprocessing';
import { BlendFunction, ToneMappingMode } from 'postprocessing';
import type { ChromaticAberrationEffect, DepthOfFieldEffect } from 'postprocessing';
import { MathUtils, Vector2 } from 'three';
import { journey } from '../lib/scroll';
import type { Tier } from '../lib/quality';
import { AHEAD, layerTime, ringZ } from './protocol/rings';

export function Effects({ tier }: { tier: Tier }) {
  // Depth of field only exists during the Act 5 rack focus.
  const [rack, setRack] = useState(false);
  const ca = useRef<ChromaticAberrationEffect>(null);
  const dof = useRef<DepthOfFieldEffect>(null);
  const offset = useMemo(() => new Vector2(0.0007, 0.0007), []);
  useFrame(({ camera }) => {
    // fringes around single bright grains read as purple noise, so the supply act has almost none
    ca.current?.offset.setScalar(journey.t > 6.08 && journey.t < 7.1 ? 0.0001 : 0.0007);
    const on = tier !== 'LOW' && journey.page === '/' && journey.t > 5.12 && journey.t < 5.95;
    if (on !== rack) setRack(on);
    if (!on || !dof.current) return;
    // pull focus from one ring to the next, halfway between their panels
    let z = ringZ(0);
    for (let i = 1; i < 4; i++) { const m = (layerTime(i - 1) + layerTime(i)) / 2; z = MathUtils.lerp(z, ringZ(i), MathUtils.smoothstep(journey.t, m - 0.05, m + 0.05)); }
    dof.current.cocMaterial.worldFocusDistance = Math.max(4, camera.position.z - z);
  });
  return (
    <EffectComposer multisampling={0}>
      {rack ? <DepthOfField ref={dof} worldFocusDistance={AHEAD} worldFocusRange={11} bokehScale={tier === 'HIGH' ? 4.5 : 3} resolutionScale={tier === 'HIGH' ? 0.5 : 0.3} /> : <></>}
      <Bloom mipmapBlur luminanceThreshold={1} luminanceSmoothing={0.15} intensity={0.7} />
      {tier === 'HIGH' ? <ChromaticAberration ref={ca} offset={offset} radialModulation modulationOffset={0.35} /> : <></>}
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
      {tier === 'LOW' ? <></> : <SMAA />}
      <Noise premultiply={false} blendFunction={BlendFunction.OVERLAY} opacity={0.07} />
      <Vignette offset={0.22} darkness={0.72} />
    </EffectComposer>
  );
}
