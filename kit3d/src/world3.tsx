import React from 'react';
import { P } from './theme';
import { T, O } from './world2';

/** side-view flat car. origin = centre of the ground contact line. ~220 units long at k=1 (use k to scale) */
export const Car: React.FC<{ x: number; y: number; k?: number; color?: string; flip?: boolean; grey?: boolean }> = ({ x, y, k = 1, color = '#C8451E', flip, grey }) => {
  const c = grey ? '#9aa0a6' : color;
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -k : k},${k})`}>
      <ellipse cx={0} cy={2} rx={112} ry={9} fill="#000" opacity={0.18} />
      <path d="M-104 -8 L-104 -34 Q-104 -46 -88 -48 L-62 -52 Q-44 -80 -12 -82 L40 -82 Q66 -80 82 -54 L98 -48 Q108 -44 108 -32 L108 -8 Z" fill={c} stroke={O} strokeWidth={4} strokeLinejoin="round" />
      <path d="M-50 -54 Q-38 -74 -12 -76 L10 -76 L10 -54 Z" fill="#BFD9E4" stroke={O} strokeWidth={3} strokeLinejoin="round" />
      <path d="M18 -76 L40 -76 Q58 -74 70 -54 L18 -54 Z" fill="#BFD9E4" stroke={O} strokeWidth={3} strokeLinejoin="round" />
      <path d="M-104 -30 H108" stroke="#000" strokeWidth={2} opacity={0.18} />
      <rect x={98} y={-38} width={12} height={9} rx={3} fill="#FFE9A8" stroke={O} strokeWidth={2.5} />
      <rect x={-107} y={-38} width={9} height={9} rx={3} fill="#E04A3A" stroke={O} strokeWidth={2.5} />
      <rect x={4} y={-46} width={14} height={4} rx={2} fill="#000" opacity={0.3} />
      {[-62, 62].map((wx) => (
        <g key={wx}>
          <circle cx={wx} cy={-10} r={22} fill="#2b2b30" stroke={O} strokeWidth={4} />
          <circle cx={wx} cy={-10} r={10} fill="#c8ccd2" stroke={O} strokeWidth={2.5} />
        </g>
      ))}
    </g>
  );
};

/** T-shirt heat-press printing machine on a table, with printed tee */
export const HeatPress: React.FC<{ x: number; y: number; k?: number; open?: number; dim?: boolean }> = ({ x, y, k = 1, open = 0, dim }) => (
  <g transform={`translate(${x},${y}) scale(${k})`} opacity={dim ? 0.55 : 1}>
    <rect x={-92} y={-70} width={184} height={72} rx={6} fill="#7a4e30" stroke={O} strokeWidth={4} />
    <rect x={-80} y={-6} width={14} height={60} fill="#5a3b28" stroke={O} strokeWidth={3} />
    <rect x={66} y={-6} width={14} height={60} fill="#5a3b28" stroke={O} strokeWidth={3} />
    <rect x={-58} y={-96} width={116} height={30} rx={5} fill="#3b3b3f" stroke={O} strokeWidth={4} />
    <rect x={-48} y={-90} width={86} height={14} rx={3} fill="#EADFC8" />
    <g transform={`rotate(${-open * 38} 60 -112)`}>
      <rect x={-64} y={-136} width={128} height={30} rx={6} fill="#6E8FB0" stroke={O} strokeWidth={4} />
      <rect x={54} y={-148} width={20} height={42} rx={5} fill="#3b3b3f" stroke={O} strokeWidth={3} />
      <path d="M-30 -106 V-136 M30 -106 V-136" stroke="#00000030" strokeWidth={3} />
    </g>
    <circle cx={74} cy={-128} r={7} fill="#E04A3A" stroke={O} strokeWidth={2.5} />
  </g>
);
export const Tee: React.FC<{ x: number; y: number; k?: number; color?: string; print?: string; rot?: number }> = ({ x, y, k = 1, color = '#F3EBDD', print, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${k})`}>
    <path d="M-26 -34 L-48 -22 L-38 -4 L-26 -10 L-26 30 L26 30 L26 -10 L38 -4 L48 -22 L26 -34 Q0 -22 -26 -34 Z" fill={color} stroke={O} strokeWidth={3} strokeLinejoin="round" />
    {print && <T x={0} y={8} s={13} fill={P.maroon} w={900}>{print}</T>}
  </g>
);

/** car showroom backdrop: big glass front, balloons */
export const Showroom: React.FC = () => (
  <>
    <rect width={540} height={960} fill="#E6E2D6" />
    <rect x={20} y={150} width={500} height={300} rx={6} fill="#CFE0E6" stroke="#8d9aa0" strokeWidth={5} />
    {[0, 1, 2].map((i) => <path key={i} d={`M${70 + i * 150} 450 L${120 + i * 150} 160`} stroke="#fff" strokeWidth={18} opacity={0.3} />)}
    <rect x={150} y={106} width={240} height={46} rx={8} fill="#22284A" stroke={O} strokeWidth={4} />
    <T x={270} y={138} s={22} fill="#fff" w={800} ls={3}>NEW CARS</T>
    <rect y={450} width={540} height={510} fill="#D8D2C2" />
    <rect y={450} width={540} height={10} fill="#a89f88" />
    {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M0 ${480 + i * 50} H540`} stroke="#b9b09a" strokeWidth={2} opacity={0.5} />)}
    {[[40, 330, '#E04A3A'], [72, 300, '#F5C84B'], [468, 310, '#5F9D7A'], [500, 345, '#E04A3A']].map(([bx, by, c], i) => (
      <g key={i}><path d={`M${bx} ${by} Q${(bx as number) + 6} ${(by as number) + 60} ${bx} 440`} stroke="#7a6a58" strokeWidth={2} fill="none" /><ellipse cx={bx as number} cy={by as number} rx={17} ry={21} fill={c as string} stroke={O} strokeWidth={3} /></g>
    ))}
  </>
);

/** bank interior wide with a counter; people go in front (sign kept left so it never sits under the LESSON tag) */
export const BankHall: React.FC = () => (
  <>
    <rect width={540} height={960} fill="#DCE0DA" />
    <rect x={90} y={118} width={240} height={52} rx={10} fill="#22284A" stroke={O} strokeWidth={4} /><T x={210} y={154} s={28} fill="#fff" w={800} ls={4}>BANK</T>
    <rect y={430} width={540} height={530} fill="#C9C4B4" />
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M0 ${450 + i * 46} H540`} stroke="#aaa592" strokeWidth={2} opacity={0.5} />)}
    <g transform="translate(40,200)"><rect width={110} height={60} rx={6} fill="#14100a" stroke={O} strokeWidth={4} /><T x={55} y={26} s={12} fill="#F5C84B" w={800}>TOKEN</T><T x={55} y={52} s={26} fill="#fff" w={900}>47</T></g>
    <rect x={0} y={420} width={540} height={34} fill="#8a6a4a" stroke={O} strokeWidth={4} />
    <rect x={0} y={300} width={540} height={120} fill="#BFD9E4" opacity={0.45} />
  </>
);

/** street with a tall bank building: ground floor ~3 m = ~395 px so a person at s~0.42 (224 px) is about 0.57 of it */
export const StreetBank: React.FC<{ shift?: number }> = ({ shift = 0 }) => (
  <>
    <rect width={540} height={960} fill="#CFE0E6" />
    <path d="M0 300 L60 230 L120 280 L190 190 L270 270 L350 210 L430 280 L540 220 V470 H0Z" fill="#B9C9CE" opacity={0.8} />
    <rect x={-20} y={-60} width={340} height={600} fill="#D9CBAA" stroke="#8c7a5e" strokeWidth={5} />
    {[0, 1, 2].map((c) => <g key={c}><rect x={10 + c * 100} y={-20} width={76} height={120} fill="#B7CBD3" stroke="#8c7a5e" strokeWidth={4} /><path d={`M${18 + c * 100} 92 L${38 + c * 100} -8`} stroke="#fff" strokeWidth={9} opacity={0.4} /></g>)}
    <rect x={-20} y={120} width={340} height={400} fill="#E4D9BD" stroke="#8c7a5e" strokeWidth={5} />
    <rect x={30} y={140} width={250} height={54} rx={8} fill="#22284A" stroke={O} strokeWidth={4} /><T x={155} y={178} s={32} fill="#fff" w={800} ls={5}>BANK</T>
    <rect x={30} y={236} width={118} height={284} fill="#BFD9E4" stroke="#6e6a5a" strokeWidth={5} /><rect x={162} y={236} width={118} height={284} fill="#BFD9E4" stroke="#6e6a5a" strokeWidth={5} />
    <path d="M44 520 L100 250 M176 520 L232 250" stroke="#fff" strokeWidth={14} opacity={0.3} />
    <rect x={324} y={170} width={240} height={350} fill="#C3B393" stroke="#8c7a5e" strokeWidth={5} />
    <rect x={340} y={330} width={208} height={190} fill="#5F9D7A" stroke={O} strokeWidth={4} /><rect x={340} y={330} width={208} height={18} fill="#00000022" />
    <rect x={352} y={196} width={74} height={80} fill="#B7CBD3" stroke="#8c7a5e" strokeWidth={4} /><rect x={446} y={196} width={74} height={80} fill="#B7CBD3" stroke="#8c7a5e" strokeWidth={4} />
    <rect y={520} width={540} height={36} fill="#B9AD96" /><rect y={556} width={540} height={404} fill="#8f8f94" />
    <path d="M0 700 H540" stroke="#d9d4c4" strokeWidth={6} strokeDasharray="38 30" opacity={0.7} />
    <rect x={506} y={150} width={9} height={380} fill="#4a4036" stroke={O} strokeWidth={2} /><path d="M446 182 H540" stroke="#4a4036" strokeWidth={5} />
  </>
);

/** a shirt pocket outline for the asset/liability visual; coins pass through */
export const Pocket: React.FC<{ x: number; y: number; k?: number; color?: string }> = ({ x, y, k = 1, color = '#4d6aa0' }) => (
  <g transform={`translate(${x},${y}) scale(${k})`}>
    <rect x={-120} y={-150} width={240} height={290} rx={20} fill={color} stroke={O} strokeWidth={5} />
    <path d="M-120 -150 H120 V-88 Q0 -50 -120 -88 Z" fill="#00000026" />
    <path d="M-88 -130 Q0 -104 88 -130" stroke="#ffffff55" strokeWidth={3} fill="none" />
  </g>
);
