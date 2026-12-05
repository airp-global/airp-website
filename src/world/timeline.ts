import { CatmullRomCurve3, Vector3 } from 'three';

/**
 * One camera flight. Each key is [journey time, camera position, look-at target].
 * Time 3.4 = 40% through Act 3. The world is laid out along the flight so the path never teleports.
 */
type V = [number, number, number];
const KEYS: [number, V, V][] = [
  [1.0, [0, 0, 16], [0, -1, 0]],
  [1.85, [-0.6, -1.6, 12.5], [2.2, -6.5, -1]],
  // the dive: down the ledger, which falls away beside the camera at x = 4
  [2.2, [-1.6, -8, 7], [3, -22, -8]],
  [2.5, [-2.4, -24, -1], [2, -46, -24]],
  [2.8, [-2, -60, -24], [0.5, -92, -90]],
  [3.1, [0, -87, -75], [0, -99, -160]],
  [3.6, [0, -95, -150], [0, -97, -235]],
  [4.05, [0, -96, -215], [0, -95, -290]],
  [4.5, [1.6, -95.4, -262], [0, -94.6, -320]],
  [4.88, [0, -95.3, -312], [0, -95, -332]],
  [5.02, [0, -95, -324.5], [0, -95, -345]],
  [5.14, [0, -95, -334], [0, -95, -360]],
  [5.9, [0, -95, -394], [0, -95, -432]],
  [6.1, [0, -94, -414], [0, -95, -450]],
  [6.85, [2.5, -93.5, -426], [0, -95, -450]],
  [7.08, [0, -95, -446], [0, -95, -500]],
  [7.35, [-1.2, -95.4, -463], [0, -95, -500]],
  [7.74, [1.4, -94.8, -466], [0, -95, -500]],
  [7.92, [0.6, -95, -474], [0, -95, -508]],
  [8.1, [0, -95, -505], [0, -94.6, -560]],
  [8.7, [0.6, -95.2, -516], [1.2, -94.4, -570]],
  [8.95, [0, -86, -500], [0, -95, -570]],
  [9.22, [-4, -72, -478], [0, -97, -570]],
  [9.5, [-11, -56, -452], [0, -97, -570]],
  [10, [-16, -44, -432], [2, -97, -580]],
];
export const CLOUD_IN = 2.42;
export const CLOUD_OUT = 9.3;

const pos = new CatmullRomCurve3(KEYS.map((k) => new Vector3(...k[1])), false, 'centripetal');
const look = new CatmullRomCurve3(KEYS.map((k) => new Vector3(...k[2])), false, 'centripetal');

export function poseAt(t: number, p: Vector3, l: Vector3) {
  let i = 0;
  while (i < KEYS.length - 2 && t >= KEYS[i + 1][0]) i++;
  const k = Math.min(1, Math.max(0, (t - KEYS[i][0]) / (KEYS[i + 1][0] - KEYS[i][0])));
  const u = (i + k) / (KEYS.length - 1);
  pos.getPoint(u, p);
  look.getPoint(u, l);
}
/** 0..1..0 bump of half-width w around c. */
export const bump = (t: number, c: number, w: number) => {
  const d = Math.max(0, 1 - Math.abs(t - c) / w);
  return d * d * (3 - 2 * d);
};
/** Lighter scenes for the other pages: the same ledger from another seat. */
export const PAGE_POSE: Record<string, [V, V]> = {
  '/roadmap/': [[-3, 3, 19], [3, -2, -8]],
  '/faq/': [[1.2, 0.6, 17], [2, -2.5, 0]],
};
