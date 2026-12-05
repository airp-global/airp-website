import { getGPUTier } from 'detect-gpu';

export type Tier = 'HIGH' | 'MEDIUM' | 'LOW';
export const TIERS = {
  HIGH: { dpr: 2, pixels: 8.3e6, particles: 100_000 },
  MEDIUM: { dpr: 1.5, pixels: 1.5e6, particles: 50_000 },
  LOW: { dpr: 1.5, pixels: 1.0e6, particles: 20_000 },
} as const;

/** Never render more pixels than the tier can shade, whatever the monitor size. */
export const renderDpr = (t: Tier, w: number, h: number) => Math.min(devicePixelRatio, TIERS[t].dpr, Math.sqrt(TIERS[t].pixels / Math.max(1, w * h)));

export const webglAvailable = () => {
  try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; }
};

/** ?quality=high|medium|low overrides detection for testing. Benchmarks are self-hosted. */
export async function detectTier(): Promise<Tier> {
  const forced = new URLSearchParams(location.search).get('quality')?.toUpperCase();
  if (forced && forced in TIERS) return forced as Tier;
  try {
    const gpu = await getGPUTier({ benchmarksURL: '/benchmarks' });
    if (gpu.isMobile) return 'LOW';
    // Benchmarks overrate integrated Intel GPUs for a full post-processing stack.
    if (gpu.tier >= 2 && /intel/i.test(gpu.gpu ?? '') && !/arc/i.test(gpu.gpu ?? '')) return 'MEDIUM';
    return gpu.tier >= 3 ? 'HIGH' : gpu.tier === 2 ? 'MEDIUM' : 'LOW';
  } catch { return 'MEDIUM'; }
}
