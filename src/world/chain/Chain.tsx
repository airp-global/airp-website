import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { AdditiveBlending, BoxGeometry, BufferGeometry, CatmullRomCurve3, DoubleSide, Float32BufferAttribute, InstancedBufferAttribute, InstancedMesh, Matrix4, OctahedronGeometry, Quaternion, ShaderMaterial, TubeGeometry, Vector3 } from 'three';
import type { Group } from 'three';
import { intro } from '../../lib/intro';
import { journey, viewTime } from '../../lib/scroll';
import type { Tier } from '../../lib/quality';

type V = [number, number, number];
/**
 * The ledger. Chain A arrives from the top right of the hero, dives down beside the camera
 * and runs under the flight until it feeds the coin. Chain B leads away from the presale gate.
 */
export const SPINE_A: V[] = [
  [11, 11, -46], [7.5, 5.5, -20], [5.2, 2.2, -5], [4.2, -0.6, 4], [3.6, -5.5, 2.5], [4.2, -13, -4],
  [4.6, -32, -14], [4.4, -60, -36], [3, -88, -72], [0, -99, -112], [-0.6, -99, -200], [0.6, -99, -270], [0, -99, -326],
];
export const SPINE_B: V[] = [[0, -101, -530], [0, -101, -580], [-2, -100, -640], [-8, -95, -715], [-20, -86, -805]];

const SPACING = 4, SIZE = 1.4, PERIOD = 3.2, WAVE = 40;
const GOLD = 'vec3(1.,.74,.38)', ICE = 'vec3(.32,.62,1.)';
const HASH = 'float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }';

function rng(seed: number) { let s = seed; return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646; }

function useChain(points: V[], tier: Tier, seed: number) {
  return useMemo(() => {
    const curve = new CatmullRomCurve3(points.map((p) => new Vector3(...p)), false, 'centripetal');
    curve.arcLengthDivisions = 3000;
    const L = curve.getLength(), N = Math.ceil(L / SPACING);
    const uniforms = { time: { value: 0 }, show: { value: 0 }, len: { value: L }, px: { value: 1 } };

    // glass blocks: gold edges, a lattice of data cells on each face, a fresnel skin
    const box = new BoxGeometry(1, 1, 1);
    box.setAttribute('seed', new InstancedBufferAttribute(Float32Array.from({ length: N }, (_, i) => (i * 0.6180339) % 1), 1));
    const glow = new InstancedBufferAttribute(new Float32Array(N), 1);
    box.setAttribute('glow', glow);
    const glass = new ShaderMaterial({
      uniforms, transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
      vertexShader: /* glsl */ `attribute float seed, glow; varying vec3 vL, vN, vV; varying float vSeed, vGlow;
        void main(){ vL = position; vSeed = seed; vGlow = glow;
          vec4 w = modelMatrix*instanceMatrix*vec4(position,1.); vN = normalize(mat3(modelMatrix*instanceMatrix)*normal); vV = cameraPosition - w.xyz;
          gl_Position = projectionMatrix*viewMatrix*w; }`,
      fragmentShader: /* glsl */ `uniform float time, show; varying vec3 vL, vN, vV; varying float vSeed, vGlow; ${HASH}
        void main(){
          vec3 a = abs(vL)*2.; float mx = max(a.x, max(a.y, a.z)), mn = min(a.x, min(a.y, a.z)), mid = a.x + a.y + a.z - mx - mn;
          float edge = smoothstep(.925, .985, mid);
          vec2 uv = a.x >= mx - 1e-4 ? vL.yz : a.y >= mx - 1e-4 ? vL.xz : vL.xy;
          vec2 g = floor((uv + .5)*7.), f = fract((uv + .5)*7.);
          float on = step(.7, h21(g + vSeed*31. + floor(time*1.3 + h21(g + 3.)*9.)));
          float sq = smoothstep(.36, .3, max(abs(f.x - .5), abs(f.y - .5)))*(1. - smoothstep(.72, .86, mid));
          float fres = pow(1. - abs(dot(normalize(vN), normalize(vV))), 2.4);
          vec3 c = ${ICE}*(.03 + fres*.42 + on*sq*(.32 + vGlow*.8)) + ${GOLD}*edge*(.95 + vGlow*4.) + ${GOLD}*vGlow*.06;
          gl_FragColor = vec4(c*show, 1.);
        }`,
    });

    // a hashed crystal inside every block
    const oct = new OctahedronGeometry(1, 0);
    oct.computeVertexNormals();
    oct.setAttribute('glow', glow);
    const core = new ShaderMaterial({
      uniforms,
      vertexShader: /* glsl */ `attribute float glow; varying vec3 vN, vV; varying float vGlow;
        void main(){ vGlow = glow; vec4 w = modelMatrix*instanceMatrix*vec4(position,1.); vN = normalize(mat3(modelMatrix*instanceMatrix)*normal); vV = cameraPosition - w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,
      fragmentShader: /* glsl */ `uniform float show; varying vec3 vN, vV; varying float vGlow;
        void main(){ vec3 n = normalize(vN), v = normalize(vV), l = normalize(vec3(.45,.8,.4));
          float d = max(dot(n,l),0.), s = pow(max(dot(reflect(-l,n), v),0.), 24.), fr = pow(1. - max(dot(n,v),0.), 3.);
          vec3 c = ${GOLD}*(.05 + .55*d + vGlow*1.8) + vec3(1.,.93,.8)*s*1.6 + ${ICE}*fr*.5;
          gl_FragColor = vec4(c*show, 1.); }`,
    });

    // the links: one thread through every block, with packets running towards the coin
    const tube = new TubeGeometry(curve, Math.ceil(L * 1.5), 0.045, 6, false);
    const link = new ShaderMaterial({
      uniforms, transparent: true, depthWrite: false, blending: AdditiveBlending,
      vertexShader: 'varying float vU; void main(){ vU = uv.x; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: /* glsl */ `uniform float time, show, len; varying float vU;
        void main(){ float k = fract(vU*len/9. - time*.7); float p = exp(-k*22.) + exp(-(1. - k)*160.);
          gl_FragColor = vec4((${ICE}*(.22 + p*3.2) + ${GOLD}*p*p*.8)*show, 1.); }`,
    });

    // the network the chain lives in: nodes around the spine, each linked to its nearest neighbours
    const r = rng(seed), count = { HIGH: 520, MEDIUM: 380, LOW: 220 }[tier], nodes: Vector3[] = [], tmp = new Vector3();
    while (nodes.length < count) {
      const p = curve.getPointAt(r()), d = tmp.set(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1);
      if (d.lengthSq() > 1 || d.lengthSq() < 0.02) continue;
      nodes.push(p.addScaledVector(d.normalize(), 7 + Math.pow(r(), 1.4) * 38));
    }
    const pos: number[] = [], along: number[] = [], lseed: number[] = [], seen = new Set<number>();
    nodes.forEach((a, i) => {
      const near = nodes.map((b, j) => [a.distanceToSquared(b), j] as const).filter(([, j]) => j !== i).sort((x, y) => x[0] - y[0]).slice(0, 2);
      for (const [, j] of near) {
        const key = Math.min(i, j) * 4096 + Math.max(i, j);
        if (seen.has(key)) continue;
        seen.add(key);
        const s = r(), back = r() > 0.5, [p, q] = back ? [nodes[j], a] : [a, nodes[j]];
        pos.push(p.x, p.y, p.z, q.x, q.y, q.z); along.push(0, 1); lseed.push(s, s);
      }
    });
    const lines = new BufferGeometry().setAttribute('position', new Float32BufferAttribute(pos, 3)).setAttribute('along', new Float32BufferAttribute(along, 1)).setAttribute('seed', new Float32BufferAttribute(lseed, 1));
    const lineMat = new ShaderMaterial({
      uniforms, transparent: true, depthWrite: false, blending: AdditiveBlending,
      vertexShader: 'attribute float along, seed; varying float vA, vS; void main(){ vA = along; vS = seed; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: /* glsl */ `uniform float time, show; varying float vA, vS;
        void main(){ float k = fract(vS*7.3 + time*(.12 + vS*.22)), pk = smoothstep(.07, 0., abs(vA - k))*step(.35, vS);
          vec3 c = ${ICE}*(.045 + pk*2.2) + ${GOLD}*pk*step(.82, fract(vS*13.))*2.2; gl_FragColor = vec4(c*show, 1.); }`,
    });
    const dots = new BufferGeometry().setAttribute('position', new Float32BufferAttribute(nodes.flatMap((n) => [n.x, n.y, n.z]), 3)).setAttribute('seed', new Float32BufferAttribute(nodes.map(() => r()), 1));
    const dotMat = new ShaderMaterial({
      uniforms, transparent: true, depthWrite: false, blending: AdditiveBlending,
      vertexShader: /* glsl */ `attribute float seed; uniform float time, px; varying vec3 c;
        void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*mv;
          float tw = .55 + .45*sin(time*(.6 + seed*1.4) + seed*40.);
          gl_PointSize = px*(2. + seed*3.)*clamp(26./-mv.z, .35, 2.6);
          c = (seed > .86 ? ${GOLD}*2.2 : ${ICE}*1.3)*tw; }`,
      fragmentShader: 'uniform float show; varying vec3 c; void main(){ float r = length(gl_PointCoord - .5)*2.; gl_FragColor = vec4(c*show*smoothstep(1.,.15,r), 1.); }',
    });
    return { curve, L, N, uniforms, box, glow, glass, oct, core, tube, link, lines, lineMat, dots, dotMat };
  }, [points, tier, seed]);
}

const m4 = new Matrix4(), q = new Quaternion(), q2 = new Quaternion(), p = new Vector3(), tan = new Vector3(), sc = new Vector3(), Z = new Vector3(0, 0, 1);
const ease = (x: number) => x * x * x * (x * (x * 6 - 15) + 10);

/** One chain, shown only while `visible` says so. */
export function Chain({ points, tier, seed, visible }: { points: V[]; tier: Tier; seed: number; visible: (t: number, home: boolean) => boolean }) {
  const c = useChain(points, tier, seed);
  const ref = useRef<Group>(null), blocks = useRef<InstancedMesh>(null), cores = useRef<InstancedMesh>(null);
  useFrame(({ clock, gl }, dt) => {
    const t = viewTime(), home = journey.page === '/';
    const g = ref.current!;
    g.visible = visible(t, home);
    if (!g.visible) return;
    // a frozen moment with reduced motion
    const e = journey.reduced ? 7.3 : clock.elapsedTime;
    c.uniforms.time.value = e;
    c.uniforms.px.value = gl.getPixelRatio();
    c.uniforms.show.value += (intro.earth - c.uniforms.show.value) * Math.min(1, dt * 3);
    // the chain advances one block per period, with a mechanical settle
    const k = (e / PERIOD) % 1, step = Math.floor(e / PERIOD) + ease(Math.min(1, Math.max(0, (k - 0.72) / 0.28)));
    const wave = k * PERIOD * WAVE;
    for (let i = 0; i < c.N; i++) {
      const s = (((i + step) * SPACING) % (c.N * SPACING)) - 0.5 * SPACING;
      const u = Math.min(1, Math.max(0, s / c.L));
      c.curve.getPointAt(u, p);
      c.curve.getTangentAt(u, tan);
      const born = Math.min(1, Math.max(0, s / (SPACING * 0.9))), end = Math.min(1, Math.max(0, (c.L - s) / SPACING));
      const size = SIZE * ease(born) * ease(end);
      q.setFromUnitVectors(Z, tan);
      q2.setFromAxisAngle(Z, i * 0.7 + e * 0.12);
      m4.compose(p, q.multiply(q2), sc.setScalar(size));
      blocks.current!.setMatrixAt(i, m4);
      q2.setFromAxisAngle(tan.set(0.3, 1, 0.2).normalize(), e * 0.6 + i);
      m4.compose(p, q2, sc.setScalar(size * 0.26));
      cores.current!.setMatrixAt(i, m4);
      const d = (s - wave) / 5;
      c.glow.array[i] = Math.exp(-d * d) + (1 - born) * 2;
    }
    blocks.current!.instanceMatrix.needsUpdate = true;
    cores.current!.instanceMatrix.needsUpdate = true;
    c.glow.needsUpdate = true;
  });
  return (
    <group ref={ref} visible={false}>
      <lineSegments geometry={c.lines} material={c.lineMat} frustumCulled={false} renderOrder={1} />
      <points geometry={c.dots} material={c.dotMat} frustumCulled={false} renderOrder={1} />
      <mesh geometry={c.tube} material={c.link} renderOrder={2} />
      <instancedMesh ref={cores} args={[c.oct, c.core, c.N]} frustumCulled={false} />
      <instancedMesh ref={blocks} args={[c.box, c.glass, c.N]} frustumCulled={false} renderOrder={3} />
    </group>
  );
}

export function Ledger({ tier }: { tier: Tier }) {
  return <>
    <Chain points={SPINE_A} tier={tier} seed={7} visible={(t, home) => !home || t < 5.06} />
    <Chain points={SPINE_B} tier={tier} seed={23} visible={(t, home) => home && t > 7.84} />
  </>;
}
