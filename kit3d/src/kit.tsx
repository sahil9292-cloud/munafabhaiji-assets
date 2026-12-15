import { spring, useCurrentFrame } from 'remotion';
import { FPS, SPRING, T } from './theme';

export type SP = { t0: number; dur: number };
/** t = absolute seconds in the video, f = local frame, lf(sec) = local frame relative to absolute second `sec` */
export const useT = (t0: number) => {
  const f = useCurrentFrame();
  return { f, t: t0 + f / FPS, lf: (s: number) => f - T(s - t0) };
};
export const sp = (frame: number, cfg = SPRING) => spring({ frame, fps: FPS, config: cfg });
export const breathe = (f: number, a = 1.5, p = 22) => Math.sin(f / p) * a;
export const blinkAt = (f: number) => f % 105 < 4;
