/** Custom 1.5px line icons. pathLength=1 lets CSS draw them with stroke-dashoffset. */
const C = 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z';
const P = {
  plane: ['M3 13.5 21 4l-5.5 16-3.8-7.2z', 'M11.7 12.8 21 4'],
  user: ['M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', 'M4.5 20.5c.8-3.8 3.7-5.7 7.5-5.7s6.700 1.9 7.5 5.7'],
  coin: [C, 'M8.5 16 12 7.5l3.5 8.500', 'M12 12.500v3.500'],
  calendar: ['M4 6.5h16v14H4z', 'M4 10.5h16', 'M8 3.5v5', 'M16 3.5v5'],
  shield: ['M12 3 4.5 6v5.5c0 4.6 3.1 7.8 7.5 9.5 4.4-1.7 7.5-4.9 7.5-9.5V6z', 'M9 12l2.2 2.2L15.3 10'],
  check: ['M4.5 12.5 10 18 19.5 7'],
  cross: ['M6 6l12 12', 'M18 6 6 18'],
  lock: ['M5 11h14v9.5H5z', 'M8 11V7.5a4 4 0 0 1 8 0V11', 'M12 15v2'],
  drop: ['M12 3.5c4 4.6 6 7.7 6 10.5a6 6 0 0 1-12 0c0-2.8 2-5.9 6-10.500z', 'M9.5 14.5A2.5 2.5 0 0 0 12 17'],
  layers: ['M12 3.5 21 8l-9 4.5L3 8z', 'M3 12l9 4.5 9-4.5', 'M3 16l9 4.5 9-4.5'],
  ban: [C, 'M5.7 5.7l12.6 12.6'],
  ring: [C, 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', 'M12 3v5', 'M19.8 16.5l-4.3-2.500'],
  ticket: ['M3 7h18v3.5a1.8 1.8 0 0 0 0 3.5v3H3v-3a1.8 1.8 0 0 0 0-3.500z', 'M15 7v2', 'M15 11v2', 'M15 15v2'],
  route: ['M5.5 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', 'M18.5 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', 'M7.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7.5'],
  document: ['M6 3.5h8.5L19 8v12.5H6z', 'M14 3.5v5h5', 'M9 12.5h7', 'M9 16h7'],
  question: [C, 'M9.5 9.5a2.5 2.5 0 1 1 3.7 2.2c-.8.4-1.2.9-1.2 1.8', 'M12 16.5v.2'],
  key: ['M8 16.5a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', 'M12 12.5h9', 'M17.5 12.5V16', 'M20.5 12.5V15'],
  clock: [C, 'M12 7v5l3.5 2'],
  pause: [C, 'M9.8 9v6', 'M14.2 9v6'],
  search: ['M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13z', 'M15.3 15.3l5.2 5.2'],
  wallet: ['M3.5 7h15a2 2 0 0 1 2 2v9.5h-17z', 'M3.5 7l12-3.5V7', 'M16.5 13.5v.2'],
  warning: ['M12 4 2.8 20h18.4z', 'M12 10v4.5', 'M12 17v.2'],
  download: ['M12 4v11.5', 'M7 11l5 5 5-5', 'M4.5 20h15'],
  arrow: ['M5 12h14', 'M13 6l6 6-6 6'],
  x: ['M4 4l6.6 8.8L4 20', 'M4 4h4.500l11.500 16H15.500z', 'M20 4l-6.600 7.200'],
  telegram: ['M3 11.5 21 4l-3 16-6-4.5-3 3v-5L17 8', 'M3 11.5l6 2'],
} as const;
export type IconName = keyof typeof P;
export const Icon = ({ name, size = 24 }: { name: IconName; size?: number }) => (
  <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {P[name].map((d) => <path key={d} d={d} pathLength={1} />)}
  </svg>
);
