import type { CSSProperties, ReactNode } from 'react';
import { ACT_NAMES } from '../lib/scroll';
import { Chapter } from '../ui/kit';

/** len = minimum length in vh. Together they produce the brief's scroll percentages. */
export const Act = ({ n, len, className = '', children }: { n: number; len: number; className?: string; children: ReactNode }) => (
  <section id={`act-${n}`} data-act={n} className={`act act-${n} ${className}`} style={{ '--len': len } as CSSProperties}>
    {n < 9 && <Chapter n={n} name={ACT_NAMES[n - 1]} />}
    {children}
  </section>
);
