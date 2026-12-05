import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { BufferGeometry, Color, ExtrudeGeometry, Float32BufferAttribute, MathUtils, Matrix4, Mesh, MeshPhysicalMaterial, Plane, Ray, ShaderMaterial, Shape, ShapeGeometry, Vector2, Vector3 } from 'three';
import type { Group } from 'three';
import { MeshSurfaceSampler } from 'three/addons/math/MeshSurfaceSampler.js';
import { TOKENOMICS } from '../../content/pages';
import { MARK } from '../../lib/logo';
import { TIERS } from '../../lib/quality';
import type { Tier } from '../../lib/quality';
import { journey, viewTime } from '../../lib/scroll';
import { supply } from '../../lib/supply';
import { SHATTER, SUPPLY_COIN, SUPPLY_Z } from './state';

/**
 * Act 6. Every particle knows three homes: the coin, the allocation ring, the vault door.
 * The flight between them is a pure function of scroll time, worked out on the GPU,
 * so scrolling back reassembles the coin exactly.
 */
const S = MathUtils.smoothstep, TAU = Math.PI * 2;
const RI = 4.3, RO = 6, DEPTH = 1.1, GAP = 0.022;
const ITEMS = (() => {
  let a = 0;
  return TOKENOMICS.items.map((it) => {
    const s = a + GAP, e = (a += (it.pct / 100) * TAU) - GAP;
    return { s, e, mid: (s + e) / 2, pct: it.pct, color: new Color(it.color) };
  });
})();
const N = ITEMS.length;
const VAULT = { z: -500 - SUPPLY_Z };

function build(count: number) {
  const coin = new Float32Array(count * 3), ring = new Float32Array(count * 3), nor = new Float32Array(count * 3), vault = new Float32Array(count * 3), seed = new Float32Array(count * 4), tint = new Float32Array(count * 4);
  const mark = new MeshSurfaceSampler(new Mesh(new ShapeGeometry(MARK.map((poly) => new Shape(poly.map(([x, y]) => new Vector2((x - 256) / 312, (250 - y) / 312))))))).build();
  const v = new Vector3(), R = Math.random;
  let seg = 0, until = (ITEMS[0].pct / 100) * count;
  for (let i = 0; i < count; i++) {
    // shares are exact: 15% of the particles are the presale segment, and so on
    while (i >= until && seg < N - 1) until += (ITEMS[++seg].pct / 100) * count;
    const it = ITEMS[seg], kind = R(), a = R() * TAU;
    if (kind < 0.42) { const q = R() * TAU; v.set(0, 0, 0.135 * Math.sin(q)); const r = 0.92 + 0.08 * Math.cos(q); v.x = Math.cos(a) * r; v.y = Math.sin(a) * r; }
    else if (kind < 0.7) { const r = Math.sqrt(R()) * 0.84; v.set(Math.cos(a) * r, Math.sin(a) * r, 0.078 - 0.023 * r * r); }
    else { mark.sample(v); v.z = 0.11; }
    v.toArray(coin, i * 3);

    // rounded-rectangle section, with a share of the particles on the two cut faces
    const cap = R() < 0.05, th = cap ? (R() < 0.5 ? it.s : it.e) : it.s + R() * (it.e - it.s), side = R() * (RO - RI + DEPTH) * 2;
    // even along the perimeter of the section, so no side is thinner than another
    const flat = RO - RI, onFlat = side < flat * 2, sgn = (onFlat ? side < flat : side < flat * 2 + DEPTH) ? 1 : -1, along = R() * 2 - 1;
    const cx = onFlat ? along : sgn, cy = onFlat ? sgn : along, fill = cap ? Math.sqrt(R()) : 1;
    const r = (RI + RO) / 2 + (cx * fill * (RO - RI)) / 2, z = (cy * fill * DEPTH) / 2;
    ring.set([Math.cos(th) * r, Math.sin(th) * r, z], i * 3);
    if (cap) { const d = th === it.s ? 1 : -1; nor.set([Math.sin(th) * d, -Math.cos(th) * d, 0], i * 3); }
    else { v.set(onFlat ? 0 : Math.cos(th) * sgn, onFlat ? 0 : Math.sin(th) * sgn, onFlat ? sgn : 0).toArray(nor, i * 3); }

    // the door: its concentric steps, plus the frame
    const band = [2.7, 4.3, 5.9, 7.2, 8.4, 9.1][Math.floor(R() * 6)] + (R() - 0.5) * 0.35, b = R() * TAU;
    vault.set([Math.cos(b) * band, Math.sin(b) * band, VAULT.z + 0.7 + R() * 0.2], i * 3);
    seed.set([R(), R(), R(), seg], i * 4);
    tint.set([it.color.r, it.color.g, it.color.b, kind < 0.7 ? 0 : 1], i * 4);
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(ring, 3));
  g.setAttribute('normal', new Float32BufferAttribute(nor, 3));
  g.setAttribute('coin', new Float32BufferAttribute(coin, 3));
  g.setAttribute('vault', new Float32BufferAttribute(vault, 3));
  g.setAttribute('seed', new Float32BufferAttribute(seed, 4));
  g.setAttribute('tint', new Float32BufferAttribute(tint, 4));
  return g;
}

const inv = new Matrix4(), ray = new Ray(), face = new Plane(new Vector3(0, 0, 1), -DEPTH / 2), hit = new Vector3();

export function Supply({ tier }: { tier: Tier }) {
  const holder = useRef<Group>(null), spin = useRef<Group>(null), cores = useRef<(Mesh | null)[]>([]);
  const lift = useRef(new Float32Array(N));
  const geometry = useMemo(() => build(TIERS[tier].particles), [tier]);
  const mat = useMemo(() => new ShaderMaterial({
    uniforms: { time: { value: 0 }, u1: { value: 0 }, u2: { value: 0 }, solid: { value: 0 }, ringM: { value: new Matrix4() }, lift: { value: lift.current }, mid: { value: ITEMS.map((i) => i.mid) }, px: { value: 70 }, any: { value: 0 } },
    vertexShader: /* glsl */ `
      attribute vec3 coin, vault; attribute vec4 seed, tint; uniform float time, u1, u2, solid, px, any, lift[${N}], mid[${N}]; uniform mat4 ringM; varying vec3 c;
      float ease(float x){ x = clamp(x, 0., 1.); return x*x*(3. - 2.*x); }
      void main(){
        int s = int(seed.w + .5); float up = lift[s], k1 = ease(u1*1.7 - seed.x*.7), k2 = ease(u2*1.7 - seed.y*.7);
        vec3 a = coin*${SUPPLY_COIN.toFixed(2)}, dir = normalize(coin + vec3(seed.x - .5, seed.y - .5, seed.z - .2)*1.3);
        vec3 r = position + vec3(cos(mid[s]), sin(mid[s]), 0.)*up*.55 + vec3(0., 0., up*.75);
        // once the metal has set, most grains are inside it; the rest drift just above the surface
        float loose = step(.80, seed.x), hover = .03 + .55*pow(seed.y, 4.); r += normal*mix(.02, mix(-.22, hover, loose), solid); r += loose*solid*.05*sin(time*.6 + seed.yzx*40.);
        vec3 b = (ringM*vec4(r, 1.)).xyz, n = normalize((ringM*vec4(normal, 0.)).xyz);
        float f1 = sin(k1*3.14159), f2 = sin(k2*3.14159);
        // the burst: out along the break, then a slow common swirl while the colours sort themselves
        float w = f1*(1.6 + seed.y*1.8); mat2 m = mat2(cos(w), sin(w), -sin(w), cos(w));
        vec3 p = mix(a, b, k1); p.xy = m*p.xy; p += dir*f1*(2. + 8.*seed.z*seed.z);
        p += sin(p.yzx*.55 + time*.25 + seed.x*3.)*.9*f1;
        p = mix(p, vault, k2); float w2 = f2*(1.4 + seed.x); p.xy = mat2(cos(w2), sin(w2), -sin(w2), cos(w2))*p.xy; p += sin(p.yzx*.4 + seed.y*5.)*1.2*f2;
        vec4 mv = modelViewMatrix*vec4(p, 1.); gl_Position = projectionMatrix*mv; float d = max(-mv.z, .1);
        float fly = max(f1, f2), key = max(dot(n, normalize(vec3(-.5,.75,.6))), 0.), rim = pow(1. - abs(n.z), 2.);
        float lit = mix(.10 + .62*key + .25*rim, .55, max(1. - k1, k2) + fly*.5*(1. - max(1. - k1, k2)));
        vec3 metal = mix(vec3(.62,.70,.82), vec3(1.,.72,.36), tint.a);
        c = mix(metal, tint.rgb, smoothstep(.15,.8,k1)); c = mix(c, vec3(.60,.72,.90), k2)*lit;
        float glint = step(.975, seed.z)*pow(.5 + .5*sin(time*1.6 + seed.x*80.), 6.); c += c*glint*7. + c*fly*.8;
        c *= mix(1., mix(.42, 1.5, up), any*k1*(1. - k2));
        c *= smoothstep(1.5, 7., d)*mix(1., .75 + .5*seed.y, 1. - k2);
        gl_PointSize = clamp(px/d*(.55 + .6*seed.z)*(1. + glint*.6)*mix(1., .62, solid), 1., 8.);
      }`,
    fragmentShader: 'varying vec3 c; void main(){ if (length(gl_PointCoord - .5) > .5) discard; gl_FragColor = vec4(c, 1.); }',
  }), []);
  const core = useMemo(() => ITEMS.map((it) => {
    const k = 0.09, sh = new Shape().absarc(0, 0, RO - k, it.s + 0.008, it.e - 0.008, false).absarc(0, 0, RI + k, it.e - 0.008, it.s + 0.008, true).closePath() as Shape;
    return {
      g: new ExtrudeGeometry(sh, { depth: DEPTH - 0.24, bevelSize: 0.04, bevelThickness: 0.05, bevelSegments: 3, curveSegments: 64 }).translate(0, 0, -DEPTH / 2 + 0.12),
      m: new MeshPhysicalMaterial({ color: it.color.clone().multiplyScalar(0.8), metalness: 0.92, roughness: 0.24, emissive: it.color, emissiveIntensity: 0.09, clearcoat: tier === 'HIGH' ? 1 : 0, transparent: true }),
    };
  }), [tier]);
  useLayoutEffect(() => () => supply.set(-1), []);
  useFrame(({ clock, size, gl, camera }, dt) => {
    const t = viewTime(), x = mat.uniforms, e = journey.reduced ? 4 : clock.elapsedTime % 3000, wide = size.width > 1020;
    x.time.value = e;
    x.u1.value = S(t, SHATTER, SHATTER + 0.3);
    x.u2.value = S(t, 6.84, 7.1);
    x.px.value = gl.domElement.height * { HIGH: 0.066, MEDIUM: 0.09, LOW: 0.135 }[tier] / (size.width / size.height < 1 ? 1.5 : 1);
    const h = holder.current!, out = 1 - S(t, 6.8, 6.92);
    h.position.x = wide ? 6.1 * out : 0;
    h.position.y = wide ? -0.4 * out : 0.6 * out;
    h.rotation.set(-0.62 * out, 0.3 * out, 0);
    h.scale.setScalar(wide ? 1 : 0.8);
    spin.current!.rotation.z = e * 0.04;
    h.updateMatrixWorld(true);
    // the particles live in the parent group: give them the ring's own transform
    (x.ringM.value as Matrix4).multiplyMatrices(h.matrix, spin.current!.matrix);

    // hover: the canvas sits behind the HTML, so the cursor is raycast by hand
    const ready = t > 6.4 && t < 6.82;
    let pick = ready ? supply.row : -1;
    if (ready && pick < 0 && (journey.px || journey.py) && !journey.blocked) {
      camera.updateMatrixWorld();
      hit.set(journey.px, -journey.py, 0.5).unproject(camera).sub(camera.position).normalize();
      ray.set(camera.position, hit).applyMatrix4(inv.copy(spin.current!.matrixWorld).invert());
      if (ray.intersectPlane(face, hit)) {
        const r = Math.hypot(hit.x, hit.y), a = (Math.atan2(hit.y, hit.x) + TAU) % TAU;
        if (r > RI - 0.15 && r < RO + 0.7) pick = ITEMS.findIndex((i) => a >= i.s - GAP && a < i.e + GAP);
      }
    }
    supply.set(pick);
    const solid = (x.solid.value = S(t, SHATTER + 0.22, SHATTER + 0.31) * (1 - S(t, 6.84, 6.9)));
    x.any.value = MathUtils.damp(x.any.value, pick >= 0 ? 1 : 0, 7, dt);
    for (let i = 0; i < N; i++) {
      const u = (lift.current[i] = MathUtils.damp(lift.current[i], i === pick ? 1 : 0, 7, dt)), m = cores.current[i]!;
      m.position.set(Math.cos(ITEMS[i].mid) * u * 0.55, Math.sin(ITEMS[i].mid) * u * 0.55, u * 0.75);
      m.visible = solid > 0.01;
      core[i].m.opacity = solid;
      core[i].m.color.copy(ITEMS[i].color).multiplyScalar(0.8 * (1 + 0.45 * u - 0.5 * x.any.value * (1 - u)));
      core[i].m.depthWrite = solid > 0.6;
    }
    if (supply.el && pick >= 0) {
      hit.setFromMatrixPosition(h.matrixWorld).project(camera);
      supply.el.style.transform = `translate3d(${((hit.x + 1) / 2) * size.width}px, ${((1 - hit.y) / 2) * size.height}px, 0) translate(-50%, -50%)`;
    }
  });
  return (
    <group position={[0, -95, SUPPLY_Z]}>
      <group ref={holder}><group ref={spin}>{core.map((c, i) => <mesh key={i} ref={(m) => { cores.current[i] = m; }} geometry={c.g} material={c.m} />)}</group></group>
      <points geometry={geometry} material={mat} frustumCulled={false} />
    </group>
  );
}
