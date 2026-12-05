import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { easing } from 'maath';
import { MathUtils, Vector3 } from 'three';
import type { PerspectiveCamera } from 'three';
import { intro } from '../lib/intro';
import { journey, viewTime } from '../lib/scroll';
import { SPINE_A } from './chain/Chain';
import { layerTime } from './protocol/rings';
import { bump, CLOUD_IN, CLOUD_OUT, PAGE_POSE, poseAt } from './timeline';

const p = new Vector3(), l = new Vector3(), right = new Vector3(), HEAD = SPINE_A[3];
/** Phones and tablets have no hover, so the camera sways on its own instead of following a cursor. */
const TOUCH = typeof window !== 'undefined' && matchMedia('(hover: none)').matches;

export function CameraRig() {
  const ptr = useRef({ x: 0, y: 0 });
  const shownAct = useRef(0), seen = useRef(0);
  useFrame(({ camera, clock, gl, scene, size }, dt) => {
    const t = viewTime();
    if (journey.reduced) {
      // No flight: one held frame per Act, cross-faded by CSS opacity.
      const act = Math.floor(t);
      if (act !== shownAct.current) {
        shownAct.current = act;
        gl.domElement.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900, easing: 'ease-out' });
      }
    }
    poseAt(t, p, l);
    if (journey.page !== '/') {
      const s = journey.reduced ? 0 : Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight));
      seen.current += (s - seen.current) * Math.min(1, dt * 3);
      const pose = PAGE_POSE[journey.page];
      if (pose) { p.set(...pose[0]); l.set(...pose[1]); }
      p.y += seen.current * 1.2; p.x += seen.current * 0.8;
    }
    if (size.width / size.height < 0.8) {
      // Portrait: the ledger sits right of the camera axis, so slide over to it and tilt down a little.
      // The shift fades out before the flight levels off over the chain.
      const k = journey.page === '/' ? 1 - MathUtils.smoothstep(t, 2.7, 3.3) : 1, top = journey.page === '/' ? 1 - MathUtils.smoothstep(t, 1.4, 2.1) : 0;
      p.x += 2.6 * k; l.x += 2.6 * k;
      l.y -= 0.6 * top;
    }
    if (intro.reveal < 0.9999) {
      // Act 0: start beside the newest blocks, then pull back to reveal the ledger
      const k = intro.reveal;
      p.set(MathUtils.lerp(HEAD[0] - 1.2, p.x, k), MathUtils.lerp(HEAD[1] + 0.8, p.y, k), MathUtils.lerp(HEAD[2] + 6.5, p.z, k));
      l.set(MathUtils.lerp(HEAD[0], l.x, k * k), MathUtils.lerp(HEAD[1], l.y, k * k), MathUtils.lerp(HEAD[2], l.z, k * k));
    }
    if (!journey.reduced) {
      const e = clock.elapsedTime;
      easing.damp(ptr.current, 'x', TOUCH ? Math.sin(e * 0.21) * 0.45 + Math.sin(e * 0.53) * 0.12 : journey.px, 0.6, dt);
      easing.damp(ptr.current, 'y', TOUCH ? Math.sin(e * 0.17 + 1) * 0.3 : journey.py, 0.6, dt);
      // handheld drift: incommensurate sines, a few centimetres at most
      right.subVectors(l, p).normalize().cross(camera.up).normalize();
      p.addScaledVector(right, Math.sin(e * 0.31) * 0.05 + Math.sin(e * 0.73) * 0.02 + ptr.current.x * 0.3);
      p.y += Math.sin(e * 0.27 + 2) * 0.04 + Math.sin(e * 0.61) * 0.018 - ptr.current.y * 0.16;
    }
    // the inner scenes (protocol, supply, vault) are lit low
    scene.environmentIntensity = t > CLOUD_IN && t < CLOUD_OUT ? 0.12 + 0.36 * MathUtils.smoothstep(t, 3.95, 4.4) : 1;
    // rack focus: each ring sits opposite its text panel
    if (t > 5.05 && t < 6.1 && size.width > 1020) for (let i = 0; i < 4; i++) l.x += (i % 2 ? 1 : -1) * 6.2 * bump(t, layerTime(i), 0.15);
    camera.position.copy(p);
    camera.lookAt(l);
    if (!journey.reduced) camera.rotateZ(Math.sin(clock.elapsedTime * 0.19) * 0.003 - bump(t, 2.36, 0.42) * 0.07 + bump(t, 2.8, 0.3) * 0.035);
    // keep the horizontal framing on portrait screens
    const cam = camera as PerspectiveCamera;
    const fov = size.width / size.height < 1 ? 58 : 40;
    if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); }
    // debugging aid for the progress report
    gl.domElement.dataset.t = MathUtils.clamp(t, 1, 10).toFixed(2);
  });
  return null;
}
