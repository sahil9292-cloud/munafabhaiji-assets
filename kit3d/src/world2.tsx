import React from 'react';
import { P, C } from './theme';
const F = 'Inter';

export const O = '#2B1D14';
export const SERIF = 'Lora';
export const SANS = 'Inter';
export const T: React.FC<{ x: number; y: number; s: number; fill?: string; w?: number; anchor?: 'start' | 'middle' | 'end'; serif?: boolean; italic?: boolean; o?: number; ls?: number; children: React.ReactNode }> = ({ x, y, s, fill = O, w = 800, anchor = 'middle', serif, italic, o = 1, ls = 0, children }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={serif ? SERIF : SANS} fontWeight={serif ? (w > 650 ? 700 : 600) : w} fontStyle={italic ? 'italic' : 'normal'} fontSize={s} fill={fill} opacity={o} letterSpacing={ls}>{children}</text>
);

/** progress 0..1 of a left-to-right reveal (clip) */
export const Reveal: React.FC<{ id: string; x: number; y: number; w: number; h: number; p: number; children: React.ReactNode }> = ({ id, x, y, w, h, p, children }) => (
  <g>
    <clipPath id={id}><rect x={x} y={y} width={Math.max(0.01, w * Math.min(1, Math.max(0, p)))} height={h} /></clipPath>
    <g clipPath={`url(#${id})`}>{children}</g>
  </g>
);

// ---------------------------------------------------------------- rooms (behind the characters)
const Wall: React.FC<{ fill?: string }> = ({ fill = P.cream }) => (
  <>
    <rect width={540} height={960} fill={fill} />
    <rect y={560} width={540} height={60} fill="#000" opacity={0.04} />
  </>
);
export const RoomHome: React.FC = () => (
  <>
    <Wall fill="#E6DAC2" />
    <g transform="translate(70,150)"><rect x={-8} y={-8} width={176} height={136} fill="#7a4e30" /><rect width={160} height={120} fill="#F3EBDD" /><rect y={70} width={160} height={50} fill="#7C9A7E" /><path d="M0 85 Q40 55 80 80 T160 70 V120 H0Z" fill="#5f7d61" /><circle cx={110} cy={36} r={16} fill={P.mustard} /></g>
    <g transform="translate(300,290)"><rect x={0} y={20} width={230} height={10} rx={3} fill="#7a4e30" /><path d="M60 20 Q50 -10 74 -30 Q80 0 90 20 M60 20 Q80 -20 100 -40 Q96 0 100 20" fill="#6f9a6f" stroke={O} strokeWidth={2.5} /><rect x={50} y={-6} width={46} height={26} rx={4} fill={P.wood} stroke={O} strokeWidth={2.5} /><rect x={140} y={-30} width={22} height={50} fill={P.maroon} stroke={O} strokeWidth={2.5} /><rect x={166} y={-18} width={20} height={38} fill={P.slate} stroke={O} strokeWidth={2.5} /><rect x={190} y={-8} width={18} height={28} fill={P.mustard} stroke={O} strokeWidth={2.5} /></g>
  </>
);
export const RoomStudy: React.FC = () => (
  <>
    <Wall fill="#E4D8C0" />
    <g transform="translate(250,130)">
      <rect width={280} height={430} rx={4} fill="#8c6a4f" stroke={O} strokeWidth={4} />
      {[0, 1, 2, 3].map((r) => (
        <g key={r}>
          <rect x={10} y={12 + r * 104} width={260} height={94} fill="#6B4A32" />
          {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={18 + i * 28} y={22 + r * 104 + (i % 3) * 5} width={21} height={84 - (i % 3) * 5} rx={2.5} fill={['#C8451E', '#2C483B', '#D9A93A', '#22284A', '#B5543A', '#5F9D7A', '#6B2234'][(i + r * 3) % 7]} stroke={O} strokeWidth={2} />)}
        </g>
      ))}
    </g>
    <g transform="translate(60,200)"><rect x={-8} y={-8} width={136} height={156} fill="#F4EDDC" stroke="#d6c9ac" strokeWidth={2} /><rect width={120} height={140} fill="#C9D8DE" /><rect x={57} width={6} height={140} fill="#F4EDDC" /><path d="M10 140 Q30 90 50 140 M70 140 Q90 80 112 140" fill="#7C9A7E" stroke={O} strokeWidth={2.5} /></g>
  </>
);
// ---------------------------------------------------------------- foreground desks
export const Desk: React.FC<{ top?: number; children?: React.ReactNode }> = ({ top = 600, children }) => (
  <g>
    <rect x={-10} y={top} width={560} height={960 - top + 10} fill={P.maroon} />
    <rect x={-10} y={top} width={560} height={22} fill={P.maroonDk} opacity={0.55} />
    <rect x={-10} y={top - 4} width={560} height={9} fill={P.mustard} />
    <path d={`M-10 ${top + 40} H560 M-10 ${top + 120} H560`} stroke="#000" strokeWidth={2} opacity={0.08} />
    {children}
  </g>
);
export const WoodTable: React.FC<{ top?: number }> = ({ top = 600 }) => (
  <g>
    <rect x={-10} y={top} width={560} height={960 - top + 10} fill={P.wood} />
    {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M-10 ${top + 30 + i * 40} H560`} stroke={P.woodDk} strokeWidth={2.4} opacity={0.45} />)}
    <rect x={-10} y={top - 4} width={560} height={8} fill={P.woodDk} />
  </g>
);

// ---------------------------------------------------------------- props
export const PhoneUI: React.FC<{ x: number; y: number; k?: number; rot?: number; title?: string; sub?: string; children?: React.ReactNode }> = ({ x, y, k = 1, rot = 0, title = '', sub = '', children }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${k})`}>
    <rect x={-112} y={-228} width={224} height={456} rx={34} fill="#1d1a19" stroke={O} strokeWidth={4} />
    <rect x={-100} y={-216} width={200} height={432} rx={24} fill="#EFE7DA" />
    <circle cx={0} cy={-203} r={5} fill="#1d1a19" />
    {title && <g><circle cx={-76} cy={-172} r={13} fill="#cfc3ae" /><T x={-54} y={-174} s={13} anchor="start" w={800}>{title}</T><T x={-54} y={-159} s={10} anchor="start" w={600} fill="#7a6a58">{sub}</T><path d="M-88 -145 H88" stroke="#d4c8b2" strokeWidth={1.5} /></g>}
    <g transform="translate(-88,-130)">{children}</g>
  </g>
);
export const Notebook: React.FC<{ x: number; y: number; w?: number; h?: number; rot?: number; children?: React.ReactNode }> = ({ x, y, w = 440, h = 600, rot = 0, children }) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    <rect x={-w / 2 + 6} y={-h / 2 + 10} width={w} height={h} rx={6} fill="#000" opacity={0.18} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill={P.paper} stroke="#cdbfa6" strokeWidth={2} />
    {Array.from({ length: Math.floor(h / 34) - 1 }).map((_, i) => <path key={i} d={`M${-w / 2 + 6} ${-h / 2 + 62 + i * 34} H${w / 2 - 6}`} stroke="#b9c7d4" strokeWidth={1.6} />)}
    <path d={`M${-w / 2 + 52} ${-h / 2} V${h / 2}`} stroke="#d9a0a0" strokeWidth={1.8} />
    {Array.from({ length: Math.floor(w / 28) }).map((_, i) => <g key={i}><circle cx={-w / 2 + 22 + i * 28} cy={-h / 2 + 4} r={5} fill="#8a8680" stroke={O} strokeWidth={1.5} /><rect x={-w / 2 + 19 + i * 28} y={-h / 2 - 12} width={6} height={22} rx={3} fill="#9a9690" stroke={O} strokeWidth={1.5} /></g>)}
    <g transform={`translate(${-w / 2},${-h / 2})`}>{children}</g>
  </g>
);
const jag = (x0: number, x1: number, y: number, amp: number, seed: number) => {
  let d = '';
  for (let x = x0; x <= x1; x += 16) d += ` L${x} ${(y + Math.sin(x * 0.37 + seed) * amp + Math.cos(x * 0.11 + seed * 2) * amp * 0.6).toFixed(1)}`;
  return d;
};
const bot = (y: number) => { const pts: string[] = []; for (let x = 550; x >= -10; x -= 16) pts.push(` L${x} ${(y + Math.sin(x * 0.29 + 4) * 3 + Math.cos(x * 0.13 + 8) * 2).toFixed(1)}`); return pts.join(''); };
/** torn-paper heading strip: maroon with italic serif text. Put it in the Stage `hud` layer. */
export const Banner: React.FC<{ y: number; text: string; k?: number; fill?: string; fs?: number }> = ({ y, text, k = 1, fill = P.maroon, fs = 40 }) => {
  const kk = Math.min(1, k);
  return (
    <g transform={`translate(0,${(1 - kk) * -60})`} opacity={Math.min(1, kk * 2)}>
      <path d={`M-10 ${y - 36}${jag(-10, 550, y - 36, 3, 1)} L550 ${y + 36}${bot(y + 36)} Z`} fill={fill} />
      <T x={270} y={y + 14} s={fs} fill="#fff" serif italic>{text}</T>
    </g>
  );
};
/** paper poster pinned on a wall; items = [text, progress 0..1] */
export const Poster: React.FC<{ x: number; y: number; w?: number; h?: number; rot?: number; title: string; items?: [string, number][]; k?: number; id?: string; tick?: boolean }> = ({ x, y, w = 260, h = 340, rot = -1.5, title, items = [], k = 1, id = 'pz', tick = true }) => {
  const kk = Math.min(1, k);
  return (
    <g transform={`translate(${x},${y + (1 - kk) * 30}) rotate(${rot}) scale(${0.88 + 0.12 * kk})`} opacity={Math.min(1, kk * 1.6)}>
      <rect x={-w / 2 + 5} y={-h / 2 + 8} width={w} height={h} fill="#000" opacity={0.16} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#FFF6D6" stroke="#d8c68e" strokeWidth={2} />
      <rect x={-w / 2} y={-h / 2} width={w} height={54} fill={P.maroon} />
      <T x={0} y={-h / 2 + 36} s={24} fill="#fff" serif>{title}</T>
      {items.map(([t, p], i) => (
        <g key={i} opacity={Math.min(1, p * 2)} transform={`translate(0,${(1 - Math.min(1, p)) * 10})`}>
          <rect x={-w / 2 + 16} y={-h / 2 + 70 + i * 58} width={w - 32} height={46} rx={10} fill="#fff" stroke={O} strokeWidth={2.5} />
          {tick && <path d={`M${-w / 2 + 28} ${-h / 2 + 94 + i * 58} l7 8 l14 -16`} stroke="#2c8a63" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
          <T x={-w / 2 + 56} y={-h / 2 + 100 + i * 58} s={Math.min(18, (w - 84) / (t.length * 0.56))} anchor="start" w={800}>{t}</T>
        </g>
      ))}
      <rect x={-34} y={-h / 2 - 12} width={68} height={22} fill="#C9973A" opacity={0.85} transform="rotate(-3)" />
    </g>
  );
};
export const WallCalendar: React.FC<{ x: number; y: number; month: string; day?: number; k?: number; w?: number }> = ({ x, y, month, day = 1, k = 1, w = 130 }) => {
  const kk = Math.min(1, k);
  return (
    <g transform={`translate(${x},${y}) scale(${0.8 + 0.2 * kk})`} opacity={Math.min(1, kk * 1.6)}>
      <rect x={-w / 2 + 4} y={-w * 0.55 + 6} width={w} height={w * 1.1} rx={8} fill="#000" opacity={0.15} />
      <rect x={-w / 2} y={-w * 0.55} width={w} height={w * 1.1} rx={8} fill={P.paper} stroke={O} strokeWidth={3} />
      <rect x={-w / 2} y={-w * 0.55} width={w} height={w * 0.3} rx={8} fill={P.maroon} />
      <rect x={-w / 2} y={-w * 0.4} width={w} height={w * 0.15} fill={P.maroon} />
      <T x={0} y={-w * 0.33} s={w * 0.17} fill="#fff" w={800} ls={2}>{month}</T>
      <T x={0} y={w * 0.25} s={w * 0.48} fill={P.maroon} serif>{String(day)}</T>
    </g>
  );
};
/** infographic card with soft shadow */
export const Panel: React.FC<{ x: number; y: number; w: number; h: number; k?: number; fill?: string; children?: React.ReactNode }> = ({ x, y, w, h, k = 1, fill = P.paper, children }) => {
  const kk = Math.min(1, k);
  return (
    <g transform={`translate(${x},${y + (1 - kk) * 26}) scale(${0.9 + 0.1 * kk})`} opacity={Math.min(1, kk * 1.6)}>
      <rect x={-w / 2 + 4} y={-h / 2 + 8} width={w} height={h} rx={18} fill="#000" opacity={0.14} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill={fill} stroke="#cdbfa6" strokeWidth={2.5} />
      {children}
    </g>
  );
};
export const StampMark: React.FC<{ x: number; y: number; text: string; k: number; color?: string; rot?: number; size?: number }> = ({ x, y, text, k, color = '#B3301C', rot = -9, size = 44 }) => {
  const kk = Math.min(1, k);
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${2.2 - 1.2 * kk})`} opacity={Math.min(0.92, kk * 1.5)}>
      <rect x={-text.length * size * 0.44 - 16} y={-size * 0.82} width={text.length * size * 0.88 + 32} height={size * 1.5} rx={8} fill="none" stroke={color} strokeWidth={6} />
      <rect x={-text.length * size * 0.44 - 8} y={-size * 0.74} width={text.length * size * 0.88 + 16} height={size * 1.34} rx={5} fill="none" stroke={color} strokeWidth={2} />
      <T x={0} y={size * 0.3} s={size} fill={color} w={900} ls={2}>{text}</T>
    </g>
  );
};

// ---------------------------------------------------------------- small icons
export const Coin: React.FC<{ x: number; y: number; r?: number; o?: number }> = ({ x, y, r = 16, o = 1 }) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r} fill="#F2B632" stroke={O} strokeWidth={3} />
    <circle cx={x} cy={y} r={r * 0.62} fill="none" stroke="#C98A12" strokeWidth={2.5} />
    <text x={x} y={y + r * 0.34} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={r * 0.95} fill="#8a5a08">$</text>
  </g>
);
export const Wallet: React.FC<{ x: number; y: number; k?: number; color?: string }> = ({ x, y, k = 1, color = '#7a4a2e' }) => (
  <g transform={`translate(${x},${y}) scale(${k})`}>
    <rect x={-70} y={-48} width={140} height={96} rx={16} fill={color} stroke={O} strokeWidth={5} />
    <path d="M-70 -20 H70" stroke={O} strokeWidth={4} />
    <rect x={30} y={-6} width={54} height={36} rx={12} fill="#a9744a" stroke={O} strokeWidth={5} />
    <circle cx={52} cy={12} r={6} fill="#F2B632" stroke={O} strokeWidth={3} />
  </g>
);
export const Check: React.FC<{ x: number; y: number; r?: number; color?: string; sw?: number }> = ({ x, y, r = 14, color = C.teal, sw = 6 }) => (
  <path d={`M${x - r} ${y} l${r * 0.7} ${r * 0.8} l${r * 1.3} ${-r * 1.6}`} stroke={color} strokeWidth={sw} fill="none" strokeLinecap="round" strokeLinejoin="round" />
);
export const Cross: React.FC<{ x: number; y: number; r?: number; color?: string; sw?: number }> = ({ x, y, r = 14, color = C.red, sw = 7 }) => (
  <path d={`M${x - r} ${y - r} L${x + r} ${y + r} M${x + r} ${y - r} L${x - r} ${y + r}`} stroke={color} strokeWidth={sw} strokeLinecap="round" />
);
export const Lock: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${k})`}>
    <path d="M-34 -30 V-60 a34 34 0 0 1 68 0 V-30" fill="none" stroke={O} strokeWidth={16} strokeLinecap="round" />
    <path d="M-34 -30 V-60 a34 34 0 0 1 68 0 V-30" fill="none" stroke="#9aa0a6" strokeWidth={8} strokeLinecap="round" />
    <rect x={-56} y={-34} width={112} height={92} rx={16} fill="#F2B632" stroke={O} strokeWidth={5} />
    <circle cx={0} cy={4} r={11} fill={O} /><rect x={-4} y={8} width={8} height={26} rx={3} fill={O} />
  </g>
);
/** arrow, direction 'up' | 'down' | 'right' | 'left' */
export const Arrow: React.FC<{ x: number; y: number; dir: 'up' | 'down' | 'right' | 'left'; len?: number; color?: string; o?: number }> = ({ x, y, dir, len = 80, color = C.teal, o = 1 }) => {
  const rot = { up: 0, right: 90, down: 180, left: 270 }[dir];
  return (
    <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
      <path d={`M0 ${len / 2} V${-len / 2 + 12}`} stroke={O} strokeWidth={22} strokeLinecap="round" />
      <path d={`M-26 ${-len / 2 + 30} L0 ${-len / 2} L26 ${-len / 2 + 30}`} stroke={O} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M0 ${len / 2} V${-len / 2 + 12}`} stroke={color} strokeWidth={12} strokeLinecap="round" />
      <path d={`M-26 ${-len / 2 + 30} L0 ${-len / 2} L26 ${-len / 2 + 30}`} stroke={color} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};
export const Book: React.FC<{ x: number; y: number; k?: number; color?: string; title?: string; rot?: number }> = ({ x, y, k = 1, color = '#2C483B', title, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${k})`}>
    <rect x={-44} y={-62} width={88} height={124} rx={6} fill={color} stroke={O} strokeWidth={4} />
    <rect x={-44} y={-62} width={14} height={124} rx={4} fill="#00000030" />
    {title && title.split('\n').map((l, i) => <text key={i} x={6} y={-12 + i * 20} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={15} fill="#FFD43B">{l}</text>)}
  </g>
);
