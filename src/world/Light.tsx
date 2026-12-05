import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Vector3 } from 'three';
import type { DirectionalLight } from 'three';
import { viewTime } from '../lib/scroll';

/** The single key light. It travels with the camera so every scene keeps the same direction of light. */
const KEY = new Vector3(0.55, 0.45, 0.7).normalize();
export function Light() {
  const light = useRef<DirectionalLight>(null);
  useFrame(({ camera }) => {
    const t = viewTime(), l = light.current!;
    l.intensity = t < 2.42 || t > 9.3 ? 3.4 : 0.8;
    l.position.copy(KEY).multiplyScalar(100).add(camera.position);
    l.target.position.copy(camera.position);
    l.target.updateMatrixWorld();
  });
  return <directionalLight ref={light} intensity={3.4} color="#fff0da" />;
}
