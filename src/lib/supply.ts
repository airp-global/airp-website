/** Which allocation segment is picked: shared by the 3D ring and the HTML list. -1 = none. */
let active = -1;
const subs = new Set<() => void>();
export const supply = {
  /** set by hovering a row of the list; wins over the ring */
  row: -1,
  /** the readout element; the world moves it to the middle of the ring */
  el: null as HTMLElement | null,
  get: () => active,
  set: (i: number) => { if (i !== active) { active = i; subs.forEach((f) => f()); } },
  subscribe: (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; },
};
