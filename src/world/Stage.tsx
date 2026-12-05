import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { PerformanceMonitor } from '@react-three/drei';
import { HalfFloatType, WebGLRenderTarget } from 'three';
import type { Mesh, Object3D, Points } from 'three';
import { earthReady, worldReady } from '../lib/intro';
import { renderDpr } from '../lib/quality';
import type { Tier } from '../lib/quality';
import { CameraRig } from './CameraRig';
import { Coins } from './coin/Coin';
import { Ledger } from './chain/Chain';
import { Light } from './Light';
import { Stars } from './Stars';
import { Effects } from './Effects';
import { Reflections } from './Reflections';

/** Acts 3 to 8 live in their own chunk: the opening needs none of it. */
const Acts = lazy(() => import('./acts/Acts').then((m) => ({ default: m.Acts })));

/** Reports the first frame that really reached the screen, so the preloader never waits on a guess. */
function FirstFrame({ onFrame }: { onFrame: () => void }) {
  const n = useRef(0);
  useFrame(() => { if (++n.current === 3) onFrame(); });
  return null;
}

/** Compiles every later scene in the background once the opening has settled, so the first scroll never stutters. */
function Warm() {
  const { gl, scene, camera } = useThree();
  useEffect(() => {
    let dead = false;
    const id = setTimeout(() => {
      // programs depend on the render target type, so compile against the composer's
      const rt = new WebGLRenderTarget(1, 1, { type: HalfFloatType }), old = gl.getRenderTarget();
      gl.setRenderTarget(rt);
      const ready = gl.compileAsync(scene, camera);
      gl.setRenderTarget(old);
      void ready.catch(() => {}).then(() => {
        // Drivers finish pipelines and uploads on the first real draw: do that now, into one pixel, one object per idle slot.
        const todo: Object3D[] = [];
        scene.traverse((o) => { if ((o as Mesh).isMesh || (o as Points).isPoints) todo.push(o); });
        const step = () => {
          const o = todo.pop();
          if (!o || dead) { rt.dispose(); return; }
          const chain: [Object3D, boolean][] = [], cull = o.frustumCulled;
          for (let q: Object3D | null = o; q; q = q.parent) chain.push([q, q.visible]);
          if (chain.some(([, v]) => !v)) {
            const others = todo.concat(done).map((x) => [x, x.visible] as const);
            others.forEach(([x]) => { x.visible = false; });
            chain.forEach(([q]) => { q.visible = true; });
            o.frustumCulled = false;
            const prev = gl.getRenderTarget();
            gl.setRenderTarget(rt);
            gl.render(scene, camera);
            gl.setRenderTarget(prev);
            o.frustumCulled = cull;
            others.forEach(([x, v]) => { x.visible = v; });
            chain.forEach(([q, v]) => { q.visible = v; });
          }
          done.push(o);
          setTimeout(step, 30);
        };
        const done: Object3D[] = [];
        step();
      });
    }, 3500);
    return () => { dead = true; clearTimeout(id); };
  }, [gl, scene, camera]);
  return null;
}

export default function Stage({ tier }: { tier: Tier }) {
  const [view, setView] = useState(() => [innerWidth, innerHeight]);
  useEffect(() => {
    const f = () => setView([innerWidth, innerHeight]);
    addEventListener('resize', f);
    return () => removeEventListener('resize', f);
  }, []);
  const [scale, setScale] = useState(1);
  return (
    <Canvas flat dpr={renderDpr(tier, view[0], view[1]) * scale} gl={{ antialias: false, powerPreference: 'high-performance', stencil: false }}
      camera={{ fov: 40, near: 0.1, far: 900, position: [0, 0, 14] }}
      onCreated={({ gl }) => requestAnimationFrame(() => gl.domElement.parentElement?.closest('.world')?.classList.add('ready'))}>
      <PerformanceMonitor flipflops={2} onDecline={() => setScale((s) => Math.max(0.6, s - 0.15))} onIncline={() => setScale((s) => Math.min(1, s + 0.1))} />
      <color attach="background" args={['#030409']} />
      {/* one key light (see Light.tsx) and one reflection environment. No ambient. */}
      <CameraRig />
      <Stars count={tier === 'LOW' ? 900 : 2200} />
      <Light />
      <Ledger tier={tier} />
      <Coins tier={tier} />
      <FirstFrame onFrame={() => { worldReady(); earthReady(); }} />
      <Suspense fallback={null}><Reflections tier={tier} /></Suspense>
      <Suspense fallback={null}><Acts tier={tier} /><Warm /></Suspense>
      <Effects tier={tier} />
    </Canvas>
  );
}
