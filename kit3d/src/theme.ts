export const FPS = 30;
export const P = { maroon: '#6B2234', maroonDk: '#4a1623', mustard: '#C9973A', cream: '#EADFC8', cream2: '#E0D3B8', wood: '#A9744A', woodDk: '#8a5a38', slate: '#6E8FB0', sage: '#7C9A7E', ink: '#2B1D14', paper: '#F3EBDD' };
export const C = {
  cream: '#E6DDCB', beige: '#DDCFB7', ink: '#2B1D14', red: '#C8451E', card: '#F6EFE8',
  night: '#1C1917', navy: '#22284A', maroon: '#3B1B22', teal: '#2C483B', outline: '#2A1A12',
  paper: '#F6EBD9', tan: '#B9A07C',
};
export const T = (s: number) => Math.round(s * FPS);
export const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
export const SPRING = { damping: 14, stiffness: 150, mass: 0.8 };
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const seg = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
export const eo = (t: number) => 1 - (1 - t) ** 3;
export const eio = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
export const eob = (t: number) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * (t - 1) ** 3 + c1 * (t - 1) ** 2; };
