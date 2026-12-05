import { LatheGeometry, Vector2, Vector3 } from 'three';

/** Bevelled, grooved ring around z. */
export function ring(r: number, wide: number, deep: number, seg: number, groove = 0.05) {
  const w = wide / 2, d = deep / 2, c = Math.min(0.09, w * 0.3);
  const p: [number, number][] = [[-w + c, -d], [w - c, -d], [w, -d + c], [w, -d * 0.3], [w - groove, -d * 0.24], [w - groove, d * 0.24], [w, d * 0.3], [w, d - c], [w - c, d], [w * 0.3, d], [w * 0.22, d - groove], [-w * 0.22, d - groove], [-w * 0.3, d], [-w + c, d], [-w, d - c], [-w, d * 0.3], [-w + groove, d * 0.24], [-w + groove, -d * 0.24], [-w, -d * 0.3], [-w, -d + c], [-w + c, -d]];
  const g = new LatheGeometry(p.map(([x, y]) => new Vector2(r + x, y)), seg).toNonIndexed();
  g.computeVertexNormals();
  const n = g.attributes.normal, q = g.attributes.position, v = new Vector3();
  for (let i = 0; i < n.count; i++) {
    // turn the facet normal from the segment centre to the vertex: smooth around the axis, crisp across the profile
    const tri = i - (i % 3);
    let lo = Infinity, hi = -Infinity;
    const a0 = Math.atan2(q.getZ(tri), q.getX(tri));
    for (let k = 0; k < 3; k++) {
      const a = Math.atan2(q.getZ(tri + k), q.getX(tri + k)) - a0, b = Math.atan2(Math.sin(a), Math.cos(a));
      lo = Math.min(lo, b);
      hi = Math.max(hi, b);
    }
    const own = Math.atan2(q.getZ(i), q.getX(i)) - a0, turn = Math.atan2(Math.sin(own), Math.cos(own)) - (lo + hi) / 2, s = Math.sin(turn), k = Math.cos(turn);
    v.fromBufferAttribute(n, i);
    n.setXYZ(i, v.x * k - v.z * s, v.y, v.x * s + v.z * k);
  }
  return g.rotateX(Math.PI / 2);
}
