import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { AdditiveBlending, BoxGeometry, CircleGeometry, CylinderGeometry, DoubleSide, Euler, InstancedMesh, LatheGeometry, MathUtils, MeshPhysicalMaterial, Object3D, Quaternion, RingGeometry, ShaderMaterial, TorusGeometry, Vector2, Vector3 } from 'three';
import type { BufferGeometry, Group, Material } from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { journey, viewTime } from '../../lib/scroll';
import type { Tier } from '../../lib/quality';
import { ring } from '../ring';

/**
 * Act 7. A liquid-chrome door in a dark wall. Five keys orbit it; three are enough to open it (3 of 5).
 * The outer dial has 48 marks for the 48-hour time lock. The red lamp is the emergency pause: it is never lit.
 */
const S = MathUtils.smoothstep, TAU = Math.PI * 2;
const u = { time: { value: 0 }, form: { value: 0 }, armed: { value: 0 } };
const HOLE = 5.15, OPENERS = [0, 2, 3];
const tmp = new Object3D();

/** Every part condenses out of the particles with the same grain; `wave` makes the surface liquid. */
function vaultMat(color: string, roughness: number, clearcoat: number, wave = 0) {
  const m = new MeshPhysicalMaterial({ color, metalness: 1, roughness, clearcoat, clearcoatRoughness: 0.06, side: DoubleSide });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { vTime: u.time, vForm: u.form });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP = position;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vP; uniform float vTime, vForm;
        float vh(vec3 p){ p = fract(p*.3183099 + .1); p *= 17.; return fract(p.x*p.y*p.z*(p.x + p.y + p.z)); }
        float vw(vec2 p){ return sin(p.x*.9 + vTime*.35 + 1.4*sin(p.y*.7 - vTime*.22)) + .6*sin(p.y*1.5 - vTime*.4 + 1.2*sin(p.x*1.1 + vTime*.18)); }`)
      .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (vForm < .999 && vh(floor(vP*26.)) > vForm) discard;');
    if (wave) s.fragmentShader = s.fragmentShader.replace('#include <clearcoat_normal_fragment_maps>', `#include <clearcoat_normal_fragment_maps>
      { const float e = .02; vec2 g = vec2(vw(vP.xy + vec2(e,0.)) - vw(vP.xy - vec2(e,0.)), vw(vP.xy + vec2(0.,e)) - vw(vP.xy - vec2(0.,e)))/(2.*e);
        normal = normalize(normal - vec3(g*${wave.toFixed(3)}, 0.));
        #ifdef USE_CLEARCOAT
        clearcoatNormal = normal;
        #endif
      }`);
  };
  m.customProgramCacheKey = () => `vault${wave}`;
  return m;
}

function Around({ geometry, material, count, radius, z = 0, skip }: { geometry: BufferGeometry; material: Material; count: number; radius: number; z?: number; skip?: (i: number) => number }) {
  const ref = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    for (let i = 0; i < count; i++) {
      const g = (i / count) * TAU + Math.PI / 2;
      tmp.position.set(Math.cos(g) * radius, Math.sin(g) * radius, z);
      tmp.rotation.set(0, 0, g);
      tmp.scale.setScalar(1);
      if (skip) tmp.scale.x = skip(i);
      tmp.updateMatrix();
      ref.current!.setMatrixAt(i, tmp.matrix);
    }
    ref.current!.instanceMatrix.needsUpdate = true;
  }, [count, radius, z, skip]);
  return <instancedMesh ref={ref} args={[undefined, undefined, count]} geometry={geometry} material={material} frustumCulled={false} />;
}

/** A key with its blade along -z, tip at the origin. */
function keyGeometry() {
  const parts: BufferGeometry[] = [
    new CylinderGeometry(0.13, 0.13, 2.1, 20).rotateX(Math.PI / 2).translate(0, 0, 1.05),
    new CylinderGeometry(0.24, 0.24, 0.16, 24).rotateX(Math.PI / 2).translate(0, 0, 1.75),
    new CylinderGeometry(0.2, 0.2, 0.1, 24).rotateX(Math.PI / 2).translate(0, 0, 2.0),
    new TorusGeometry(0.52, 0.13, 14, 48).rotateY(Math.PI / 2).translate(0, 0, 2.68),
    new BoxGeometry(0.09, 0.42, 0.16).translate(0, 0.2, 0.12),
    new BoxGeometry(0.09, 0.3, 0.14).translate(0, 0.16, 0.4),
    new BoxGeometry(0.09, 0.38, 0.12).translate(0, 0.18, 0.66),
  ];
  return mergeGeometries(parts.map((p) => p.toNonIndexed()))!;
}
const tick = (i: number) => (i % 12 === 0 ? 2.1 : i % 4 === 0 ? 1.4 : 0.8);
const qa = new Quaternion(), qb = new Quaternion(), qz = new Quaternion(), e1 = new Euler(), zAxis = new Vector3(0, 0, 1), from = new Vector3(), over = new Vector3(), into = new Vector3();
const GLOW_V = 'varying vec2 vu; varying vec3 vP; void main(){ vu = uv; vP = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }';

export function Vault({ tier }: { tier: Tier }) {
  const hinge = useRef<Group>(null), dial = useRef<Group>(null), bolts = useRef<Group>(null), hub = useRef<Group>(null), keys = useRef<(Group | null)[]>([]);
  const x = useMemo(() => {
    const seg = { HIGH: 256, MEDIUM: 160, LOW: 96 }[tier], coat = tier === 'HIGH' ? 1 : 0;
    const liquid = vaultMat('#8f9bab', 0.12, coat, 0.1), chrome = vaultMat('#b4becb', 0.15, coat), steel = vaultMat('#262d38', 0.38, 0), keyMat = vaultMat('#dbe2ec', 0.12, coat);
    const dome = new LatheGeometry(Array.from({ length: 25 }, (_, i) => { const r = 2.75 * (1 - i / 24); return new Vector2(r, 0.62 * Math.sqrt(Math.max(0, 1 - (r / 2.75) ** 2)) + 0.2); }), seg).rotateX(Math.PI / 2);
    return {
      liquid, chrome, steel, keyMat, dome, key: keyGeometry(),
      base: new CylinderGeometry(8.45, 8.45, 0.5, seg).rotateX(Math.PI / 2),
      steps: [ring(7.75, 1.25, 1.3, seg, 0.08), ring(6.45, 0.95, 0.9, seg, 0.06), ring(HOLE, 1.35, 0.7, seg, 0.05), ring(3.65, 1.2, 1.0, seg, 0.06)],
      frame: ring(9.15, 1.1, 2.0, seg, 0.1), dialRing: ring(11.15, 0.16, 0.3, seg, 0.02),
      bolt: new CylinderGeometry(0.2, 0.2, 1.5, 20).rotateZ(Math.PI / 2), tick: new BoxGeometry(0.42, 0.05, 0.12), tickMat: new ShaderMaterial({ uniforms: u, vertexShader: 'void main(){ gl_Position = projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }', fragmentShader: 'uniform float form; void main(){ if (form < .6) discard; gl_FragColor = vec4(vec3(.50,.58,.70)*.8, 1.); }' }),
      collar: ring(0.42, 0.18, 0.5, 48, 0.02), slot: new CircleGeometry(0.34, 32), slotMat: new ShaderMaterial({ uniforms: u, vertexShader: GLOW_V, fragmentShader: 'uniform float armed, form; varying vec2 vu; void main(){ vec2 p = vu - .5; float hole = min(smoothstep(.20,.17,length(p)), 1.) + step(abs(p.x), .06)*step(0., p.y)*step(p.y, .42); if (form < .5) discard; gl_FragColor = vec4(mix(vec3(.05,.06,.08), vec3(.002), min(hole, 1.)) + vec3(.2,.7,.85)*armed*.5*smoothstep(.36,.5,length(p)), 1.); }' }),
      // the 48-hour dial: one slow hand of light
      hand: new TorusGeometry(10.75, 0.05, 6, seg), handMat: new ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, blending: AdditiveBlending, vertexShader: GLOW_V, fragmentShader: 'uniform float time, form; varying vec2 vu; void main(){ float k = fract(vu.x - time*.008); gl_FragColor = vec4(vec3(1.,.78,.46)*(.05 + 2.2*pow(k, 14.))*form, 1.); }' }),
      seam: new TorusGeometry(7.03, 0.045, 6, seg), seam2: new TorusGeometry(4.36, 0.04, 6, seg), seamMat: new ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, blending: AdditiveBlending, vertexShader: GLOW_V, fragmentShader: 'uniform float time, form, armed; varying vec2 vu; void main(){ float run = pow(.5 + .5*sin(vu.x*18.85 - time*.9), 8.); gl_FragColor = vec4(vec3(.42,.86,1.)*(.12 + .25*run + armed*1.3)*form, 1.); }' }),
      lampRim: ring(0.3, 0.12, 0.24, 48, 0.01), lamp: new LatheGeometry(Array.from({ length: 13 }, (_, i) => new Vector2(0.25 * Math.cos((i / 12) * Math.PI / 2), 0.16 * Math.sin((i / 12) * Math.PI / 2))), 32).rotateX(Math.PI / 2),
      lampMat: new MeshPhysicalMaterial({ color: '#3a0508', metalness: 0, roughness: 0.12, clearcoat: 1, side: DoubleSide }),
      wall: new RingGeometry(9.35, 80, 128, 1), wallMat: new ShaderMaterial({ uniforms: u, transparent: true, vertexShader: GLOW_V, fragmentShader: /* glsl */ `uniform float form, armed; varying vec3 vP; void main(){
        float r = length(vP.xy), a = atan(vP.y, vP.x); vec2 g = vec2(a*16./6.28318, r/3.4), px = fwidth(g); if (px.x > .5) px.x = 0.; vec2 j = abs(fract(g) - .5);
        float seam = max(1. - smoothstep(0., 1., (.5 - j.x)/(px.x*1.2 + .012/r*5.)), 1. - smoothstep(0., 1., (.5 - j.y)/(px.y*1.2 + .006)));
        float plate = fract(sin(dot(floor(g), vec2(12.9, 78.2)))*437.5); vec3 c = vec3(.010,.014,.021)*(.7 + .6*plate)*exp(-(r - 9.)*.045)*1.6;
        c += vec3(.05,.10,.15)*exp(-(r - 9.4)*1.1)*(.35 + armed); c = mix(c, c*.25, seam); c += vec3(.014,.018,.026)*pow(max(sin(a*1. + .9), 0.), 6.)*exp(-(r - 9.)*.1);
        gl_FragColor = vec4(c, form); }` }),
    };
  }, [tier]);
  useFrame(({ clock }) => {
    const t = viewTime(), still = journey.reduced, e = (u.time.value = still ? 3 : clock.elapsedTime % 3000);
    u.form.value = S(t, 6.96, 7.12);
    const at = MathUtils.clamp(journey.trust || 7.7, 7.45, 7.74), armed = still ? 1 : S(t, at - 0.02, at + 0.03);
    u.armed.value = armed;
    const open = S(t, 7.86, 8.0);
    hinge.current!.rotation.y = open * 1.85; // swings away from us
    bolts.current!.children[0].scale.setScalar(1 - 0.09 * S(t, 7.8, 7.87)); // the bolts draw back first
    hub.current!.rotation.z = armed * 1.05 + e * 0.01;
    dial.current!.rotation.z = -e * 0.006;
    keys.current.forEach((k, i) => {
      if (!k) return;
      const o = OPENERS.indexOf(i), a = Math.PI / 2 + (i / 5) * TAU, orbit = a + e * 0.035 * (o < 0 ? 1 : 1 - S(t, at - 0.3, at - 0.22));
      from.set(Math.cos(orbit) * 12.6, Math.sin(orbit) * 12.6, 2.4 + Math.sin(e * 0.4 + i * 2) * 0.3);
      qa.setFromEuler(e1.set(0, Math.PI / 2, 0)).premultiply(qz.setFromAxisAngle(zAxis, orbit));
      const s = still ? 1 : at - 0.28 + o * 0.05, fly = o < 0 ? 0 : still ? 1 : S(t, s, s + 0.1), push = o < 0 ? 0 : still ? 1 : S(t, s + 0.08, s + 0.13), turn = o < 0 ? 0 : still ? 1 : S(t, s + 0.13, s + 0.17);
      over.set(Math.cos(a) * HOLE, Math.sin(a) * HOLE, 3.2);
      into.set(over.x, over.y, 0.1);
      k.position.copy(from).lerp(over, fly).lerp(into, push);
      qb.setFromAxisAngle(zAxis, turn * -Math.PI / 2);
      k.quaternion.copy(qa).slerp(qb, fly);
      // inserted keys leave with the door
      if (open > 0 && o >= 0) { k.position.x += 9; k.position.applyAxisAngle(over.set(0, 1, 0), open * 1.85); k.position.x -= 9; k.quaternion.premultiply(qz.setFromAxisAngle(over, open * 1.85)); }
    });
  });
  return (
    <group position={[0, -95, -500]}>
      <mesh geometry={x.wall} material={x.wallMat} position-z={-0.4} renderOrder={-1} />
      <mesh geometry={x.frame} material={x.chrome} />
      <group position-x={-9}><group ref={hinge}><group position-x={9}>
        <mesh geometry={x.base} material={x.steel} position-z={-0.1} />
        {x.steps.map((g, i) => <mesh key={i} geometry={g} material={i % 2 ? x.steel : x.liquid} position-z={[0.25, 0.2, 0.15, 0.25][i]} />)}
        <mesh geometry={x.seam} material={x.seamMat} position-z={0.5} /><mesh geometry={x.seam2} material={x.seamMat} position-z={0.5} />
        <group ref={hub}><mesh geometry={x.dome} material={x.liquid} /></group>
        <group ref={bolts}><group><Around geometry={x.bolt} material={x.chrome} count={20} radius={8.35} z={0.35} /></group></group>
        {[0, 1, 2, 3, 4].map((i) => { const a = Math.PI / 2 + (i / 5) * TAU; return <group key={i} position={[Math.cos(a) * HOLE, Math.sin(a) * HOLE, 0.56]}><mesh geometry={x.collar} material={x.chrome} /><mesh geometry={x.slot} material={x.slotMat} position-z={0.02} /></group>; })}
      </group></group></group>
      <group ref={dial} position-z={0.5}><mesh geometry={x.dialRing} material={x.chrome} /><Around geometry={x.tick} material={x.tickMat} count={48} radius={10.4} skip={tick} /></group>
      <mesh geometry={x.hand} material={x.handMat} position-z={0.6} />
      {/* emergency pause: present, never lit */}
      <group position={[8.9, 8.1, 0]}><mesh geometry={x.lampRim} material={x.chrome} /><mesh geometry={x.lamp} material={x.lampMat} /></group>
      {[0, 1, 2, 3, 4].map((i) => <group key={i} ref={(g) => { keys.current[i] = g; }}><mesh geometry={x.key} material={x.keyMat} /></group>)}
    </group>
  );
}
