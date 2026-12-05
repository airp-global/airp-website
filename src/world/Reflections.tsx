import { useMemo } from 'react';
import { useLoader } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { BackSide, ShaderMaterial } from 'three';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import type { Tier } from '../lib/quality';

/** What the chrome sees: a CC0 studio HDRI, a tall graded card, and a warm and a cool glow from the ledger below. Rendered once. */
export function Reflections({ tier }: { tier: Tier }) {
  const hdr = useLoader(HDRLoader, tier === 'LOW' ? '/hdri/studio-256.hdr' : '/hdri/studio-512.hdr');
  const mat = useMemo(() => new ShaderMaterial({
    side: BackSide, depthWrite: false, toneMapped: false,
    uniforms: { hdr: { value: hdr } },
    vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: /* glsl */ `uniform sampler2D hdr; varying vec3 d; const float PI = 3.14159265;
      void main(){ vec3 v = normalize(d);
        vec3 col = texture2D(hdr, vec2(atan(v.z, v.x)/(2.*PI) + .5, asin(clamp(v.y,-1.,1.))/PI + .5)).rgb;
        col = pow(col, vec3(1.35))*vec3(.92,.97,1.08)*1.15;
        float card = smoothstep(.56, 1., dot(v, normalize(vec3(-.46,.40,.79)))); col += mix(vec3(.30,.48,.80), vec3(1.,.97,.92), card)*card*1.25;
        float below = smoothstep(0., -.7, v.y);
        col = mix(col, vec3(.05,.09,.18) + vec3(1.,.66,.32)*pow(max(dot(v, normalize(vec3(.5,-.6,.3))),0.), 6.)*2.2 + vec3(.25,.5,1.)*pow(max(dot(v, normalize(vec3(-.6,-.5,-.2))),0.), 5.)*1.6, below);
        gl_FragColor = vec4(min(col, vec3(40.)), 1.); }`,
  }), [hdr]);
  return <Environment resolution={tier === 'LOW' ? 256 : 512} frames={1}><mesh material={mat} scale={50}><sphereGeometry args={[1, 64, 48]} /></mesh></Environment>;
}
