import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { easing } from 'maath';
import { AdditiveBlending, BufferAttribute, BufferGeometry, ExtrudeGeometry, MathUtils, Float32BufferAttribute, LatheGeometry, Matrix4, Mesh, MeshPhysicalMaterial, Plane, Ray, ShaderMaterial, Shape, Vector2, Vector3 } from 'three';
import type { Group } from 'three';
import { MeshSurfaceSampler } from 'three/addons/math/MeshSurfaceSampler.js';
import { intro } from '../../lib/intro';
import { MARK } from '../../lib/logo';
import { journey, viewTime } from '../../lib/scroll';
import type { Tier } from '../../lib/quality';
import { SHATTER, SUPPLY_COIN, SUPPLY_Z } from '../supply/state';
import { coinState } from './state';

const uniforms = { uTime: { value: 0 }, uHit: { value: new Vector2() }, uAmp: { value: 0 }, uAge: { value: 9 }, uForm: { value: 1 }, uOpen: { value: 0 } };

/** Liquid metal: a slow idle swell plus a damped wave train from the point the cursor touched. */
const RIPPLE = /* glsl */ `
  uniform float uTime, uAmp, uAge, uForm, uOpen; uniform vec2 uHit;
  float rip(vec2 p){
    float idle = sin(p.x*3.1 + uTime*.55)*sin(p.y*2.7 - uTime*.42) + .5*sin((p.x - p.y)*5.3 + uTime*.7);
    float d = length(p - uHit), front = smoothstep(uAge*1.25 + .06, uAge*1.25 - .14, d);
    return idle*.0042 + sin(d*30. - uTime*8.)*exp(-d*2.1)*front*uAmp*.013;
  }
  vec2 ripGrad(vec2 p){ const float e = .004; return vec2(rip(p + vec2(e,0.)) - rip(p - vec2(e,0.)), rip(p + vec2(0.,e)) - rip(p - vec2(0.,e)))/(2.*e); }`;

/** Entering the coin: the face dissolves from the centre outwards with a hot edge. */
const OPEN = `\nfloat iris = length(vObj.xy) + h31(floor(vObj*260.))*.018 + .03*sin(vObj.x*11. + uTime)*sin(vObj.y*13. - uTime*.7); float cut = uOpen*1.15; if (uOpen > 0. && iris < cut) discard;`;
const OPEN_GLOW = `\nif (uOpen > 0.) totalEmissiveRadiance += vec3(.45,.95,1.3)*exp(-(iris - cut)*34.)*1.5;`;
/** Thin-film look, art-directed: champagne where the rim faces you, ion blue as it turns away. */
const FILM = `\nfloat nv = clamp(dot(normal, normalize(vViewPosition)), 0., 1.); float film = .5 + .5*sin(nv*7. + atan(vObj.y, vObj.x)*1.5 + uTime*.12);
diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.42,.72,1.), vec3(1.,.84,.58), film), .62);`;

function liquid(mat: MeshPhysicalMaterial, strength: number, rim = false) {
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vObj; varying float vFace;${RIPPLE}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvObj = position; vFace = abs(normal.z); float w = smoothstep(.99,.8,length(position.xy)); transformed.z += sign(position.z + .0001)*rip(position.xy)*w;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vObj; varying float vFace; uniform mat3 normalMatrix;${RIPPLE}
      float h31(vec3 p){ p = fract(p*.3183099 + .1); p *= 17.; return fract(p.x*p.y*p.z*(p.x + p.y + p.z)); }`)
      .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>\nfloat grain = h31(floor(vObj*150.)); if (uForm < .999 && grain > smoothstep(.62, 1., uForm)) discard;${rim ? '' : OPEN}`)
      .replace('#include <clearcoat_normal_fragment_maps>', `#include <clearcoat_normal_fragment_maps>\nnormal = normalize(normal - normalMatrix*vec3(ripGrad(vObj.xy), 0.)*sign(vObj.z + .0001)*smoothstep(.2,.9,vFace)*${strength.toFixed(2)});\n#ifdef USE_CLEARCOAT\nclearcoatNormal = normal;\n#endif${rim ? FILM : OPEN_GLOW}`)
      // polished faces roll off instead of burning out when they mirror the key light
      .replace('#include <opaque_fragment>', `${rim ? '' : 'float hot = max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b)); if (hot > .42 && uOpen <= 0.) outgoingLight *= (.42 + .34*(1. - exp(-(hot - .42)*.9)))/hot;'}
#include <opaque_fragment>`);
  };
  return mat;
}

function useCoinParts(tier: Tier) {
  return useMemo(() => {
    const low = tier === 'LOW', seg = low ? 256 : 720, reeds = low ? 64 : 144;
    const lathe = (profile: [number, number][], s: number, reeded = false) => {
      const g = new LatheGeometry(profile.map(([x, y]) => new Vector2(x, y)), s), p = g.attributes.position as BufferAttribute;
      if (reeded) {
        for (let i = 0; i < p.count; i++) {
          const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z);
          if (r < 0.993) continue;
          // milled edge: rounded teeth
          const k = 1 - 0.011 * Math.pow(Math.abs(Math.sin((Math.atan2(z, x) * reeds) / 2)), 3);
          p.setXYZ(i, x * k, p.getY(i), z * k);
        }
        g.computeVertexNormals();
        // weld the seam so it never catches the light
        const n = g.attributes.normal as BufferAttribute, rows = profile.length, last = s * rows, a = new Vector3(), b = new Vector3();
        for (let i = 0; i < rows; i++) { a.fromBufferAttribute(n, i).add(b.fromBufferAttribute(n, last + i)).normalize(); n.setXYZ(i, a.x, a.y, a.z); n.setXYZ(last + i, a.x, a.y, a.z); }
      }
      return g.rotateX(Math.PI / 2);
    };
    const R0 = 0.83, N = low ? 18 : 40;
    const dome = (r: number) => 0.078 - 0.016 * (r / R0) ** 2;
    const face = Array.from({ length: N + 1 }, (_, i) => [(i / N) * R0, dome((i / N) * R0)] as [number, number]);
    const rimHalf: [number, number][] = [[R0, dome(R0)], [0.838, 0.064], [0.848, 0.078], [0.856, 0.102], [0.866, 0.122], [0.88, 0.134], [0.9, 0.139], [0.925, 0.14], [0.95, 0.138], [0.968, 0.131], [0.982, 0.12], [0.992, 0.107], [0.997, 0.098], [1, 0.088], [1, 0.03]];
    const rim = lathe([...rimHalf, ...rimHalf.slice().reverse().map(([x, y]) => [x, -y] as [number, number])].reverse(), seg, true);
    const front = lathe(face.slice().reverse(), low ? 96 : 192);
    const back = front.clone().rotateY(Math.PI);
    const shapes = MARK.map((poly) => new Shape(poly.map(([x, y]) => new Vector2((x - 256) / 312, (250 - y) / 312))));
    const mark = new ExtrudeGeometry(shapes, { depth: 0.024, bevelEnabled: true, bevelSize: 0.011, bevelThickness: 0.012, bevelSegments: low ? 2 : 5 });
    const chrome = liquid(new MeshPhysicalMaterial({ color: '#cdd5e0', metalness: 1, roughness: 0.1, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.1 }), 1);
    const rimMat = liquid(new MeshPhysicalMaterial({ color: '#d7dde6', metalness: 1, roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.02, iridescence: 0.18, iridescenceIOR: 1.5, iridescenceThicknessMaximum: 420, envMapIntensity: 1.25 }), 0, true);
    const gold = liquid(new MeshPhysicalMaterial({ color: '#f0ca84', metalness: 1, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1.35 }), 0.7);
    return { rim, front, back, mark, chrome, rimMat, gold };
  }, [tier]);
}

/** Act 0: dust spirals in and lands exactly on the coin's surface. */
function Dust({ parts, count }: { parts: ReturnType<typeof useCoinParts>; count: number }) {
  const ref = useRef<Group>(null);
  const [geometry, material] = useMemo(() => {
    const src: [BufferGeometry, number, number][] = [[parts.rim, 0.45, 0], [parts.front, 0.2, 0], [parts.mark, 0.35, 0.075]];
    const pos: number[] = [], from: number[] = [], info: number[] = [], v = new Vector3(), d = new Vector3();
    for (const [g, share, dz] of src) {
      const s = new MeshSurfaceSampler(new Mesh(g)).build();
      for (let i = 0; i < count * share; i++) {
        s.sample(v); pos.push(v.x, v.y, v.z + dz);
        d.randomDirection().multiplyScalar(2.2 + Math.random() * 5.5); from.push(d.x * 1.5, d.y, d.z * 0.8);
        info.push(Math.random(), dz ? 1 : 0);
      }
    }
    const g = new BufferGeometry().setAttribute('position', new Float32BufferAttribute(pos, 3)).setAttribute('from', new Float32BufferAttribute(from, 3)).setAttribute('info', new Float32BufferAttribute(info, 2));
    const m = new ShaderMaterial({
      uniforms: { ...uniforms, px: { value: 1 } }, transparent: true, depthWrite: false, blending: AdditiveBlending,
      vertexShader: /* glsl */ `attribute vec3 from; attribute vec2 info; uniform float uForm, uTime, px; varying vec4 c;
        void main(){ float k = clamp((uForm*1.35 - info.x*.35), 0., 1.); k = k*k*(3. - 2.*k);
          float a = (1. - k)*(2.6 + info.x*2.); mat2 m = mat2(cos(a), sin(a), -sin(a), cos(a));
          vec3 p = mix(from, position, k); p.xy = m*p.xy; p += sin(p.yzx*2.3 + uTime*.8 + info.x*6.)*.16*(1. - k);
          vec4 mv = modelViewMatrix*vec4(p,1.); gl_Position = projectionMatrix*mv;
          gl_PointSize = px*(1.1 + info.x*1.5)*clamp(5./-mv.z, .6, 2.2);
          vec3 col = info.y > .5 || info.x > .72 ? vec3(1.,.78,.45) : vec3(.36,.70,1.);
          float fade = smoothstep(0.,.16,uForm)*(1. - smoothstep(.86,1.,uForm)); c = vec4(col*(.9 + 2.2*k*k), fade*(.4 + .6*info.x)); }`,
      fragmentShader: 'varying vec4 c; void main(){ float r = length(gl_PointCoord - .5)*2.; gl_FragColor = vec4(c.rgb*c.a*smoothstep(1.,.1,r), 1.); }',
    });
    return [g, m] as const;
  }, [parts, count]);
  useFrame(({ gl }) => { ref.current!.visible = intro.form < 0.999; material.uniforms.px.value = gl.getPixelRatio(); });
  return <group ref={ref}><points geometry={geometry} material={material} frustumCulled={false} /></group>;
}

const inv = new Matrix4(), ray = new Ray(), face = new Plane(new Vector3(0, 0, 1), -0.08), hit = new Vector3(), tgt = { x: 0, y: 0 };

export function Coins({ tier }: { tier: Tier }) {
  const parts = useCoinParts(tier);
  const root = useRef<Group | null>(null), tilt = useRef<Group>(null), spin = useRef<Group>(null);
  const over = useRef(false), poke = useRef(0);
  // layer 1 = seen by the terminal's floor reflection
  const setRoot = (g: Group | null) => { root.current = g; g?.traverse((o) => o.layers.enable(1)); };
  useFrame(({ clock, size, camera }, dt) => {
    const g = root.current!, narrow = size.width / size.height < 1, e = clock.elapsedTime;
    const home = journey.page === '/', t = viewTime();
    const faq = journey.page === '/faq/';
    if (!home) { g.position.set(faq ? 5 : 5.2, faq ? -1.6 : -0.75, -1); g.scale.setScalar(faq ? 1.7 : 1.45); }
    else if (t < 2.4) { const phone = size.width < 600; g.position.set(phone ? 1.5 : narrow ? 1.05 : 3.55, phone ? 1.74 : narrow ? 0.75 : -1.25, 1.5); g.scale.setScalar(phone ? 0.6 : narrow ? 0.9 : 1.72); }
    else if (t < 5.2) { g.position.set(0, -95 - 2.6 * (1 - MathUtils.smoothstep(t, 4.35, 4.85)), -332); g.scale.setScalar(1.5 + 0.9 * MathUtils.smoothstep(t, 4.35, 4.85)); }
    else if (t < 6.5) { g.position.set(0, -95, SUPPLY_Z); g.scale.setScalar(SUPPLY_COIN); }
    else if (t > 7.95 && t < 9.2) {
      // it hovers beside the boarding pass, wherever the layout puts that panel
      const r = journey.pass?.getBoundingClientRect(), D = 12, unit = size.height / (2 * D * Math.tan(((narrow ? 58 : 40) * Math.PI) / 360));
      const px = r && !narrow ? Math.min(r.right + size.height * 0.15, size.width - 130) : size.width / 2, py = r && !narrow ? r.top + r.height * 0.5 : (r?.top ?? 400) - size.height * 0.5;
      camera.updateMatrixWorld();
      g.position.set((px - size.width / 2) / unit, (size.height / 2 - Math.max(py, narrow ? 118 : -400)) / unit, -D).applyMatrix4(camera.matrixWorld);
      poke.current = MathUtils.damp(poke.current, journey.join ? 1 : 0, 5, dt);
      g.scale.setScalar(((narrow ? 44 : size.height * 0.085) / unit) * (1 + 0.14 * poke.current));
    }
    else {
      // closing shot: the coin rides beside the camera over the ledger
      const D = 12, h = D * Math.tan(((narrow ? 58 : 40) * Math.PI) / 360), w = (h * size.width) / size.height;
      camera.updateMatrixWorld();
      g.position.set(Math.min(w * 0.55, w - 2), h * 0.18, -D).applyMatrix4(camera.matrixWorld);
      g.scale.setScalar(Math.min(1.6, h * 0.24));
    }
    g.visible = home ? (t > 3.4 && t < 5.2 && camera.position.z > -333.5) || (t > 5.92 && t < SHATTER + 0.12) || (t > 8.08 && t < 9.2) || (t > 9.35 && !narrow) : !narrow && journey.page !== '/roadmap/';
    coinState.radius = g.scale.x; coinState.visible = g.visible;
    coinState.position.copy(g.position);
    // Act 6: the coin gathers around the mark, then breaks into the supply
    uniforms.uForm.value = home && t > 5.5 && t < 6.5 ? 0.6 + 0.4 * MathUtils.smoothstep(t, 5.94, 6.03) * (1 - MathUtils.smoothstep(t, SHATTER - 0.01, SHATTER + 0.1)) : intro.form;
    uniforms.uOpen.value = home && t < 5.5 ? MathUtils.smoothstep(t, 4.97, 5.09) : 0;
    // square to the lens before we fly through it
    const calm = home && t > 4 && t < 6.5 ? 1 - MathUtils.smoothstep(t, 4.7, 4.95) : 1;
    if (journey.reduced) { spin.current!.rotation.set(0.14, t > 4 && t < 6.5 ? 0 : 0.34, 0); return; }
    uniforms.uTime.value = e;
    if (calm > 0) g.position.y += Math.sin(e * 0.5) * 0.05;
    tgt.x = journey.py * 0.24 * calm; tgt.y = journey.px * 0.34 * calm;
    easing.dampE(tilt.current!.rotation, [tgt.x, tgt.y, 0], 0.45, dt);
    spin.current!.rotation.set(0.1 * Math.sin(e * 0.17) * calm, (Math.sin(e * 0.2) * 0.42 * intro.reveal - 0.3 * intro.reveal) * calm + intro.spin + (faq ? e * 0.22 : 0) + (home && t > 3.4 && t < 5.2 ? Math.PI * 2 * MathUtils.smoothstep(t, 4.3, 4.92) : 0), 0);

    // The canvas sits behind the HTML, so the cursor is raycast by hand.
    uniforms.uAge.value += dt;
    let inside = false;
    if (g.visible && intro.reveal > 0.9) {
      camera.updateMatrixWorld();
      hit.set(journey.px, -journey.py, 0.5).unproject(camera).sub(camera.position).normalize();
      ray.set(camera.position, hit);
      ray.applyMatrix4(inv.copy(spin.current!.matrixWorld).invert());
      inside = !!ray.intersectPlane(face, hit) && Math.hypot(hit.x, hit.y) < 1;
    }
    if (inside) {
      if (!over.current) { uniforms.uAge.value = 0; uniforms.uHit.value.set(hit.x, hit.y); }
      uniforms.uHit.value.lerp(new Vector2(hit.x, hit.y), Math.min(1, dt * 4));
    }
    if (journey.join && home && t > 8) { inside = true; uniforms.uHit.value.set(0, -0.45); if (!over.current) uniforms.uAge.value = 0; }
    over.current = inside;
    easing.damp(uniforms.uAmp, 'value', inside ? calm * calm : 0, inside ? 0.15 : 0.9, dt);
  });
  const { rim, front, back, mark, chrome, rimMat, gold } = parts;
  return (
    <group ref={setRoot}><group ref={tilt}><group ref={spin}>
      <mesh geometry={rim} material={rimMat} />
      <mesh geometry={front} material={chrome} />
      <mesh geometry={back} material={chrome} />
      <mesh geometry={mark} material={gold} position-z={0.07} />
      <mesh geometry={mark} material={gold} position-z={-0.07} rotation-y={Math.PI} />
      <Dust parts={parts} count={tier === 'LOW' ? 9000 : 32000} />
    </group></group></group>
  );
}
