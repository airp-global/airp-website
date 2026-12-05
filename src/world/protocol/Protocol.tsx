import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { AdditiveBlending, BoxGeometry, BufferGeometry, DoubleSide, ExtrudeGeometry, Float32BufferAttribute, InstancedMesh, MathUtils, MeshPhysicalMaterial, Object3D, ShaderMaterial, Shape, SphereGeometry, TorusGeometry, Vector2 } from 'three';
import type { Group, Material } from 'three';
import { MARK } from '../../lib/logo';
import { journey, viewTime } from '../../lib/scroll';
import type { Tier } from '../../lib/quality';
import { ring } from '../ring';
import { SUPPLY_COIN, SUPPLY_Z } from '../supply/state';
import { layerTime, ringZ } from './rings';

/**
 * Inside the coin. Four machined rings, nested at first, slide apart in depth.
 * Each one reaches its place in front of the camera exactly when its text panel crosses the middle of the screen.
 */
const tmp = new Object3D();
const R = [6.7, 5.9, 5.1, 4.3];
const S = MathUtils.smoothstep;
const time = { value: 0 };
const glow = [0, 1, 2, 3].map(() => ({ value: 0 }));

function Around({ geometry, material, count, radius }: { geometry: BufferGeometry; material: Material; count: number; radius: number }) {
  const ref = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    for (let i = 0; i < count; i++) {
      const g = (i / count) * Math.PI * 2;
      tmp.position.set(Math.cos(g) * radius, Math.sin(g) * radius, 0);
      tmp.rotation.set(0, 0, g);
      tmp.scale.setScalar(1);
      tmp.updateMatrix();
      ref.current!.setMatrixAt(i, tmp.matrix);
    }
    ref.current!.instanceMatrix.needsUpdate = true;
  }, [count, radius]);
  return <instancedMesh ref={ref} args={[undefined, undefined, count]} geometry={geometry} material={material} frustumCulled={false} />;
}

/** Light running in a channel: dashes = packets of data. */
const flow = (i: number, dashes: number, speed: number, gold: boolean) => new ShaderMaterial({
  uniforms: { time, glow: glow[i] }, transparent: true, depthWrite: false, blending: AdditiveBlending,
  vertexShader: 'varying vec2 vu; void main(){ vu = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
  fragmentShader: /* glsl */ `uniform float time, glow; varying vec2 vu; void main(){
    float x = vu.x*${dashes.toFixed(1)} - time*${speed.toFixed(2)}, k = fract(x), id = mod(floor(x), ${dashes.toFixed(1)}), on = step(.3, fract(sin(id*12.9)*437.5));
    float f = .07 + on*smoothstep(0.,.75,k)*smoothstep(1.,.93,k)*(.35 + 2.1*glow);
    gl_FragColor = vec4(${gold ? 'vec3(1.,.76,.42)' : 'vec3(.40,.88,1.)'}*f, 1.); }`,
});

/** Payments crossing all four layers: light threads that spiral through the rings. */
function Stream({ count }: { count: number }) {
  const [geometry, material] = useMemo(() => {
    const s = new Float32Array(count * 4);
    for (let i = 0; i < count; i++) s.set([Math.random(), Math.floor(Math.random() * 7), Math.random(), Math.random()], i * 4);
    const g = new BufferGeometry().setAttribute('position', new Float32BufferAttribute(new Float32Array(count * 3), 3)).setAttribute('seed', new Float32BufferAttribute(s, 4));
    const m = new ShaderMaterial({
      uniforms: { time, res: { value: 900 }, show: { value: 0 }, z0: { value: -340 }, z1: { value: -420 } }, transparent: true, depthWrite: false, blending: AdditiveBlending,
      vertexShader: /* glsl */ `attribute vec4 seed; uniform float time, res, show, z0, z1; varying vec3 c;
        void main(){ float k = fract(seed.x + time*.035*(1. + .5*seed.w)), lane = seed.y; float ang = lane*.8976 + k*5.5 + time*.05;
          float r = 2.2 + .9*sin(lane*2.4) + .55*sin(k*13. + lane*2.) + (seed.z - .5)*.16;
          vec3 p = vec3(cos(ang)*r, sin(ang)*r - 95., mix(z0, z1, k)); vec4 mv = viewMatrix*vec4(p,1.); float d = -mv.z; gl_Position = projectionMatrix*mv;
          gl_PointSize = clamp(res*.042*(.5 + seed.w)/max(d, .1), 1.4, 16.);
          c = (mod(lane, 3.) < .5 ? vec3(1.,.74,.40) : vec3(.36,.82,1.))*show*(.25 + 1.5*pow(seed.w, 4.))*smoothstep(1.5, 7., d)*smoothstep(70., 25., d)*smoothstep(0.,.05,k)*smoothstep(1.,.95,k); }`,
      fragmentShader: 'varying vec3 c; void main(){ float r = length(gl_PointCoord - .5)*2.; gl_FragColor = vec4(c*pow(max(1. - r, 0.), 2.), 1.); }',
    });
    return [g, m] as const;
  }, [count]);
  useFrame(({ gl }) => {
    const t = viewTime(), x = material.uniforms;
    x.res.value = gl.domElement.height;
    x.show.value = S(t, 5.1, 5.24) * (1 - S(t, 5.94, 6.06));
    x.z0.value = ringZ(0) + 16;
    x.z1.value = ringZ(3) - 8;
  });
  return <points geometry={geometry} material={material} frustumCulled={false} renderOrder={6} />;
}

export function Protocol({ tier }: { tier: Tier }) {
  const root = useRef<Group>(null), inner = useRef<Group>(null), gear = useRef<Group>(null);
  const x = useMemo(() => {
    const seg = { HIGH: 320, MEDIUM: 200, LOW: 120 }[tier], low = tier === 'LOW';
    const chrome = new MeshPhysicalMaterial({ color: '#b9c3d0', metalness: 1, roughness: 0.16, clearcoat: tier === 'HIGH' ? 1 : 0, clearcoatRoughness: 0.05, side: DoubleSide });
    const steel = new MeshPhysicalMaterial({ color: '#3d4654', metalness: 1, roughness: 0.34, side: DoubleSide });
    const gold = new MeshPhysicalMaterial({ color: '#eac27a', metalness: 1, roughness: 0.18, side: DoubleSide });
    const shapes = MARK.map((poly) => new Shape(poly.map(([px, py]) => new Vector2((px - 256) / 150, (250 - py) / 150))));
    return {
      chrome, steel, gold,
      mark: new ExtrudeGeometry(shapes, { depth: 0.12, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.03, bevelSegments: 3 }),
      r: [ring(R[0], 0.62, 1.1, seg), ring(R[0] - 0.75, 0.16, 0.5, seg, 0.02), ring(R[1], 0.34, 0.5, seg, 0.03), ring(R[1] - 0.62, 0.2, 0.34, seg, 0.02), ring(R[2], 0.5, 0.9, seg), ring(R[2] - 0.95, 0.24, 0.6, seg, 0.03), ring(R[3], 0.2, 0.9, seg, 0.03), ring(R[3] - 0.5, 0.12, 0.6, seg, 0.02), ring(R[3] - 0.95, 0.08, 0.34, seg, 0.015)],
      chan: [new TorusGeometry(R[0] - 0.5, 0.045, 6, seg), new TorusGeometry(R[0] + 0.02, 0.045, 6, seg), new TorusGeometry(R[1] - 0.3, 0.03, 6, seg), new TorusGeometry(R[2] - 0.5, 0.05, 6, seg), new TorusGeometry(R[3] - 0.26, 0.028, 6, seg), new TorusGeometry(R[3] - 0.74, 0.028, 6, seg)],
      flow: [flow(0, 34, 2.6, false), flow(0, 20, -1.7, false), flow(1, 48, 1.2, true), flow(2, 12, 2.2, false), flow(3, 16, 0.9, true), flow(3, 10, -0.7, false)],
      bead: new SphereGeometry(0.125, low ? 10 : 20, low ? 8 : 14), tooth: new BoxGeometry(0.42, 0.2, 0.5), clamp: new BoxGeometry(0.95, 0.34, 1.28), fin: new BoxGeometry(0.3, 0.03, 0.5),
    };
  }, [tier]);
  useFrame(({ clock }) => {
    const t = viewTime(), k = journey.reduced ? 1 : S(t, 5.0, layerTime(0) - 0.03);
    if (!journey.reduced) time.value = clock.elapsedTime % 3000;
    root.current!.children.forEach((g, i) => {
      glow[i].value = S(1 - Math.abs(t - layerTime(i)) / 0.13, 0, 1);
      // nested inside the coin -> full size, spread in depth
      g.position.set(0, -95, MathUtils.lerp(-332.4 - i * 0.12, ringZ(i), k));
      g.scale.setScalar(MathUtils.lerp(0.3, 1, k));
      if (!journey.reduced) g.rotation.z = (i % 2 ? -1 : 1) * (time.value * 0.035 + (1 - k) * 1.4);
    });
    if (journey.reduced) return;
    gear.current!.rotation.z = -time.value * 0.11;
    // the mark stays upright while its aperture turns
    inner.current!.rotation.set(0, Math.sin(time.value * 0.35) * 0.5 * (1 - S(t, 5.86, 5.94)), -root.current!.children[3].rotation.z);
    // then it leaves the aperture and becomes the mark of the coin that waits behind it
    const go = S(t, 5.88, 6.02);
    inner.current!.position.z = go * (SUPPLY_Z + SUPPLY_COIN * 0.09 - ringZ(3));
    inner.current!.scale.setScalar(1 + go * ((SUPPLY_COIN * 150) / 312 - 1));
    inner.current!.visible = t < 6.04;
  });
  return <>
    <group ref={root}>
      {/* 1 Payment Rail: two rails, fast packets */}
      <group><mesh geometry={x.r[0]} material={x.chrome} /><mesh geometry={x.r[1]} material={x.steel} /><mesh geometry={x.chan[0]} material={x.flow[0]} position-z={0.2} /><mesh geometry={x.chan[1]} material={x.flow[1]} position-z={0.57} /><Around geometry={x.clamp} material={x.steel} count={12} radius={R[0] - 0.12} /></group>
      {/* 2 Rewards Layer: a bearing of gold beads */}
      <group><mesh geometry={x.r[2]} material={x.chrome} /><mesh geometry={x.r[3]} material={x.chrome} /><Around geometry={x.bead} material={x.gold} count={96} radius={R[1] - 0.34} /><mesh geometry={x.chan[2]} material={x.flow[2]} position-z={0.2} /></group>
      {/* 3 Settlement Engine: meshing gear */}
      <group><mesh geometry={x.r[4]} material={x.chrome} /><mesh geometry={x.chan[3]} material={x.flow[3]} position-z={0.3} /><group ref={gear}><mesh geometry={x.r[5]} material={x.steel} /><Around geometry={x.tooth} material={x.chrome} count={60} radius={R[2] - 0.72} /></group></group>
      {/* 4 User Wallet: an aperture that holds the mark */}
      <group><mesh geometry={x.r[6]} material={x.chrome} /><mesh geometry={x.r[7]} material={x.chrome} /><mesh geometry={x.r[8]} material={x.gold} /><mesh geometry={x.chan[4]} material={x.flow[4]} /><mesh geometry={x.chan[5]} material={x.flow[5]} /><Around geometry={x.fin} material={x.steel} count={120} radius={R[3] - 0.26} /><group ref={inner}><mesh geometry={x.mark} material={x.gold} position-z={-0.06} /></group></group>
    </group>
    <Stream count={{ HIGH: 9000, MEDIUM: 5000, LOW: 1800 }[tier]} />
  </>;
}
