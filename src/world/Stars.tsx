import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, ShaderMaterial, Vector3 } from 'three';
import type { Group } from 'three';

/** Distant dust of light that follows the camera so it stays at infinity. Magnitudes follow a power law. */
export function Stars({ count }: { count: number }) {
  const ref = useRef<Group>(null);
  const [geometry, material] = useMemo(() => {
    const a = new Float32Array(count * 3), b = new Float32Array(count), c = new Float32Array(count * 3), v = new Vector3(), k = new Color();
    for (let i = 0; i < count; i++) {
      v.randomDirection().multiplyScalar(420).toArray(a, i * 3);
      b[i] = Math.min(1, 0.06 * Math.pow(Math.random() + 1e-4, -0.5));
      k.set(Math.random() > 0.75 ? '#ffe3c2' : '#cfe0ff').toArray(c, i * 3);
    }
    const g = new BufferGeometry().setAttribute('position', new BufferAttribute(a, 3)).setAttribute('mag', new BufferAttribute(b, 1)).setAttribute('tint', new BufferAttribute(c, 3));
    const m = new ShaderMaterial({ uniforms: { px: { value: 1 } }, transparent: true, depthWrite: false, blending: AdditiveBlending,
      vertexShader: 'attribute float mag; attribute vec3 tint; uniform float px; varying vec3 c; void main(){ c=tint*mag; gl_PointSize=px*(1.2+mag*1.8); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: 'varying vec3 c; void main(){ float r=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(c*smoothstep(1.,.2,r),1.); }' });
    return [g, m] as const;
  }, [count]);
  useFrame(({ camera, gl }) => {
    ref.current!.position.copy(camera.position);
    material.uniforms.px.value = gl.getPixelRatio();
  });
  return <group ref={ref}><points geometry={geometry} material={material} frustumCulled={false} /></group>;
}
