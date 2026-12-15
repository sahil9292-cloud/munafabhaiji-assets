import React from 'react';
import { Img, staticFile } from 'remotion';
import { P, seg, eo, eob, eio } from './theme';
import { Stage } from './chrome';
import * as K from './kit';
import { R } from './data';
import { Bust, lip, Look } from './chars';
import { Person } from './figures';
import * as W from './world2';
import { T1, T2, T3, T4, T5 } from './shots3d';

const { useT, sp, blinkAt } = K;
const { T, Panel, Notebook, Reveal, Check, Arrow, Wallet } = W;
const O = W.O;
type SP = K.SP;
const POP = { damping: 12, stiffness: 200, mass: 0.7 };
const k1 = (v: number) => Math.min(1, v);
const A = (n: number) => R(n);
const DESK = 585;
const BY = (s: number) => DESK - 58 * s;
const FEET = (ground: number, s: number) => ground - 223 * s;

// ------------------------------------------------------------------ cast (one look each, whole video)
const KISHAN: Look = { skin: '#9A6339', shade: '#7d4d2b', shirt: '#6E8FB0', shirtDk: '#56738f', hair: '#15110e', style: 'short', mustache: true, scarf: '#E8A317', face: 'long', beard: 'stubble', nose: 1.1 };
const PUJARI: Look = { skin: '#B5764A', shade: '#955f3a', shirt: '#F1E8D6', shirtDk: '#d6c9ae', hair: '#8f8a82', style: 'short', scarf: '#E07A1F', h2: 'shikha', face: 'wide', tilak: true, wr: true, bw: 1.2, beard: 'goatee', nose: 1.3, brow: 6 };
const NEIGH: Look = { skin: '#A8693B', shade: '#8a5530', shirt: '#C8451E', shirtDk: '#9c3216', hair: '#15110e', style: 'side', mustache: true, h2: 'topi', face: 'wide', nose: 1.5, bw: 1.12, brow: 7 };
const WALA: Look = { skin: '#C08A5C', shade: '#9d6c43', shirt: '#9B3A56', shirtDk: '#7a2a42', hair: '#6b6b6b', style: 'side', glasses: true, h2: 'bald', face: 'square', beard: 'full', bw: 1.32, nose: 0.9, wr: true };
const KP: any = { face: [0.9, 1.1], beard: 'stubble', noseK: 1.1, skin: '#9A6339', ear: '#7d4d2b', shirt: '#6E8FB0', pants: '#4a4f6a', hair: '#15110e', mustache: '#15110e', scarf: '#E8A317' };

// ------------------------------------------------------------------ props
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const Marigolds: React.FC<{ x: number; y: number; k?: number; n?: number; w?: number; h?: number; o?: number }> = ({ x, y, k = 1, n = 60, w = 130, h = 70, o = 1 }) => {
  const items = Array.from({ length: n }, (_, i) => ({ i, a: rnd(i), b: rnd(i + 99) })).sort((p, q) => q.b - p.b);
  return (
    <g transform={`translate(${x},${y}) scale(${k})`} opacity={o}>
      {items.map(({ i, a, b }) => (
        <g key={i} transform={`translate(${(a - 0.5) * w * (1 - b * 0.55)},${-b * h})`}>
          <circle r={9} fill={['#F2A516', '#E8890C', '#F6C23E', '#D9780B'][i % 4]} stroke={O} strokeWidth={1.5} />
          <circle r={3} fill="#B5600A" />
        </g>
      ))}
    </g>
  );
};
const Note: React.FC<{ x: number; y: number; rot?: number; k?: number }> = ({ x, y, rot = 0, k = 1 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${k})`}>
    <rect x={-30} y={-14} width={60} height={28} rx={3} fill="#8FB58C" stroke={O} strokeWidth={2} />
    <circle r={8} fill="#6f9a6c" /><T x={0} y={5} s={13} w={800} fill="#fff">₹</T>
  </g>
);
const Garland: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {Array.from({ length: 11 }, (_, i) => { const a = (i / 10) * Math.PI; return <circle key={i} cx={-62 * Math.cos(a)} cy={26 * Math.sin(a) - 20} r={9} fill={i % 2 ? '#F2A516' : '#E8890C'} stroke={O} strokeWidth={1.5} />; })}
  </g>
);
const Sack: React.FC<{ x: number; y: number; k?: number; full?: boolean }> = ({ x, y, k = 1, full = true }) => (
  <g transform={`translate(${x},${y}) scale(${k})`}>
    <path d="M-30 0 Q-38 -40 -24 -62 L-14 -70 L14 -70 L24 -62 Q38 -40 30 0 Z" fill="#CDB98C" stroke={O} strokeWidth={2.5} />
    <path d="M-14 -70 Q0 -62 14 -70" fill="none" stroke={O} strokeWidth={2.5} />
    {full && <g transform="translate(0,-74)"><circle cx={-6} r={8} fill="#F2A516" stroke={O} strokeWidth={1.5} /><circle cx={6} cy={-3} r={8} fill="#E8890C" stroke={O} strokeWidth={1.5} /></g>}
  </g>
);
const Sky: React.FC<{ id: string; a?: string; b?: string }> = ({ id, a = '#F3C9A0', b = '#FBEBD2' }) => (
  <>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
    <rect x={-200} y={-200} width={940} height={1360} fill={`url(#${id})`} />
  </>
);
const TempleFar: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${k})`}>
    <rect x={-95} y={-92} width={190} height={92} fill="#EBCFA6" stroke={O} strokeWidth={3} />
    {[-60, -20, 20, 60].map((px) => <rect key={px} x={px - 7} y={-88} width={14} height={88} fill="#E07A1F" opacity={0.85} />)}
    <path d="M-72 -92 L-54 -170 L-34 -232 L0 -300 L34 -232 L54 -170 L72 -92 Z" fill="#E3B27D" stroke={O} strokeWidth={3} />
    {[-130, -170, -210, -250].map((yy) => <path key={yy} d={`M${-0.28 * (300 + yy) - 12} ${yy} H${0.28 * (300 + yy) + 12}`} stroke={O} strokeWidth={2} opacity={0.5} />)}
    <circle cy={-308} r={9} fill="#C9973A" stroke={O} strokeWidth={2.5} />
    <path d="M0 -317 V-345 L22 -336 L0 -328" fill="#C8451E" stroke={O} strokeWidth={2} />
    <path d="M-18 0 V-40 Q0 -62 18 -40 V0 Z" fill="#6B2234" stroke={O} strokeWidth={2.5} />
  </g>
);
const Bin: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${k})`}>
    <rect x={-26} y={-52} width={52} height={52} rx={4} fill="#4f6a5a" stroke={O} strokeWidth={2.5} />
    <rect x={-30} y={-60} width={60} height={11} rx={3} fill="#3d5547" stroke={O} strokeWidth={2.5} />
  </g>
);
const Lane: React.FC<{ heap?: number; sun?: number }> = ({ heap = 1, sun = 0 }) => (
  <>
    <Sky id="skyL" a="#F2B98E" b="#FBE6C8" />
    <circle cx={110} cy={420 - sun * 40} r={46} fill="#FFD27A" opacity={0.9} />
    <TempleFar x={400} y={470} k={0.95} />
    <rect x={-100} y={462} width={740} height={26} fill="#C9A47A" stroke={O} strokeWidth={3} />
    <rect x={-100} y={488} width={740} height={600} fill="#B98F5F" />
    <Bin x={250} y={560} k={1.05} />
    <Marigolds x={330} y={575} k={1.2 * heap} n={50} w={150} h={64} />
  </>
);
const Courtyard: React.FC = () => (
  <>
    <Sky id="skyC" a="#F6D7B0" b="#FBEBD2" />
    <rect x={-100} y={430} width={740} height={660} fill="#D2B58E" />
    {[70, 270, 470].map((px) => <g key={px}><rect x={px - 22} y={110} width={44} height={330} fill="#E9C58B" stroke={O} strokeWidth={3} /><rect x={px - 30} y={104} width={60} height={16} fill="#C9973A" stroke={O} strokeWidth={2.5} /></g>)}
    <path d="M70 130 Q170 190 270 130 Q370 190 470 130" fill="none" stroke="#E07A1F" strokeWidth={9} />
    <g transform="translate(270,200)"><path d="M-16 0 Q-22 26 0 34 Q22 26 16 0 Z" fill="#C9973A" stroke={O} strokeWidth={2.5} /><circle cy={-6} r={5} fill="#C9973A" stroke={O} strokeWidth={2} /></g>
  </>
);
const Roof: React.FC<{ sheet?: number }> = ({ sheet = 1 }) => (
  <>
    <Sky id="skyR" a="#F9D9A8" b="#FDF1DA" />
    <circle cx={430} cy={250} r={52} fill="#FFD27A" />
    <rect x={30} y={250} width={90} height={150} fill="#7aa0b8" stroke={O} strokeWidth={3} />
    <rect x={24} y={240} width={102} height={18} fill="#5f8399" stroke={O} strokeWidth={3} />
    <rect x={-100} y={470} width={740} height={600} fill="#C9B79A" />
    <rect x={-100} y={452} width={740} height={26} fill="#E0D2B6" stroke={O} strokeWidth={3} />
    <rect x={100} y={545} width={340} height={14} fill="#F3EBDD" stroke={O} strokeWidth={2.5} opacity={sheet} />
  </>
);
const Wall: React.FC<{ id: string }> = ({ id }) => (<><Sky id={id} a="#F6D7B0" b="#FBEBD2" /><rect x={-100} y={470} width={740} height={600} fill="#D2B58E" /></>);

// ------------------------------------------------------------------ scenes
export const S1: React.FC<SP> = ({ t0, dur }) => {
  const { f, t } = useT(t0);
  const wx = 40 + 190 * eio(k1(seg(t, 0, 2.0)));
  const bub = eob(k1(seg(t, A(1) + 0.25, A(1) + 0.65)));
  return (
    <Stage dur={dur} cam={{ a: [270, 400, 1], b: [250, 400, 1.12] }}>
      <Lane />
      <Person {...KP} x={wx} y={FEET(560, 0.5)} s={0.5} pose="stand" walk={t < 2.1 ? f / 4 : undefined} mood="neutral" blink={blinkAt(f)} />
      <Person x={400} y={FEET(560, 0.48)} s={0.48} flip pose="stand" skin="#A8693B" ear="#8a5530" shirt="#C8451E" pants="#3d3a4f" hair="#15110e" mood="smug" mustache="#15110e" />
      <Person x={470} y={FEET(560, 0.46)} s={0.46} flip pose="stand" skin="#B5764A" ear="#955f3a" shirt="#7C9A7E" pants="#5b4636" hair="#1b140f" mood="laugh" />
      <g transform={`translate(420,330) scale(${bub})`} opacity={bub}><path d="M-60 -30 H60 Q72 -30 72 -16 V16 Q72 30 60 30 H-10 L-30 50 L-30 30 H-60 Q-72 30 -72 16 V-16 Q-72 -30 -60 -30 Z" fill="#fff" stroke={O} strokeWidth={3} /><T x={0} y={8} s={21} w={800}>Pagal hai!</T></g>
    </Stage>
  );
};
export const S2: React.FC<SP> = ({ t0, dur }) => {
  const { f, lf } = useT(t0);
  const k = k1(sp(lf(A(3) + 0.2), POP));
  return (
    <Stage dur={dur} cam={{ a: [300, 420, 1.05], b: [330, 470, 1.35] }}>
      <Lane />
      <Person {...KP} x={300} y={FEET(572, 0.62)} s={0.62} pose="stand" mood="neutral" blink={blinkAt(f)} look={[3, 4]} />
      <Panel x={235} y={330} w={150} h={80} k={k} fill="#2B2B3A"><T x={0} y={14} s={32} w={900} fill="#F5C84B">4:00 AM</T></Panel>
    </Stage>
  );
};
export const S3: React.FC<SP> = ({ t0, dur }) => {
  const { f, t } = useT(t0);
  const up = eo(k1(seg(t, A(6), A(6) + 0.7)));
  return (
    <Stage dur={dur} cam={{ a: [270, 430, 1], b: [270, 430, 1.1] }}>
      <Wall id="skyS3" />
      <Bust x={270} y={BY(1.45)} s={1.45} look={KISHAN} mood="neutral" eye={[0, 3]} blink={blinkAt(f)} f={f} />
      <Marigolds x={270} y={DESK + 10} k={2.4} n={70} w={200} h={50} />
      {[0, 1, 2].map((i) => <circle key={i} cx={170 + i * 90} cy={520 - up * (90 + i * 26)} r={11} fill="#F2A516" stroke={O} strokeWidth={2} opacity={up > 0 ? 1 - up * 0.3 : 0} />)}
    </Stage>
  );
};
export const S4: React.FC<SP> = ({ t0, dur }) => {
  const { f, t } = useT(t0);
  const happy = t > A(9) - 0.2;
  return (
    <Stage dur={dur} cam={{ a: [190, 400, 1], b: [230, 410, 1.1] }}>
      <Lane />
      <Bust x={130} y={BY(1.25)} s={1.25} flip look={NEIGH} mood="smug" lv={lip('neigh', t)} eye={[3, 0]} blink={blinkAt(f)} gesture="talk" f={f} />
      <Bust x={410} y={BY(1.25)} s={1.25} look={KISHAN} mood={happy ? 'happy' : 'neutral'} eye={[-3, 0]} blink={blinkAt(f + 40)} f={f} />
    </Stage>
  );
};
export const S5: React.FC<SP> = ({ t0, dur }) => {
  const { f } = useT(t0);
  return (
    <Stage dur={dur} cam={{ a: [270, 420, 1], b: [270, 400, 1.12] }}>
      <Wall id="skyS5" />
      <Bust x={270} y={BY(1.55)} s={1.55} look={KISHAN} mood="happy" blink={blinkAt(f)} f={f} />
      <Garland x={270} y={BY(1.55) - 16} s={1.6} />
    </Stage>
  );
};
export const S6: React.FC<SP> = ({ t0, dur }) => {
  const { t, lf } = useT(t0);
  const k = k1(sp(lf(A(10) + 0.3), POP));
  const heap = 0.6 + 0.6 * k1(seg(t, A(10), A(11) + 0.8));
  return (
    <Stage dur={dur} cam={{ a: [300, 400, 1], b: [330, 430, 1.1] }}>
      <Sky id="skyS6" a="#F6D7B0" b="#FBEBD2" />
      <TempleFar x={270} y={470} k={1.3} />
      <rect x={-100} y={470} width={740} height={600} fill="#B98F5F" />
      <Marigolds x={110} y={580} k={heap * 1.5} n={64} w={150} h={64} />
      <Bin x={440} y={580} k={1.1} />
      <Panel x={400} y={230} w={200} h={110} k={k}><T x={0} y={4} s={38} w={900} fill="#B3301C">200 kilo</T><T x={0} y={32} s={15} w={700} fill="#7a6a58">phool, roz</T></Panel>
    </Stage>
  );
};
export const S7: React.FC<SP> = ({ t0, dur }) => {
  const { f, t, lf } = useT(t0);
  const k = k1(sp(lf(A(13)), POP));
  return (
    <Stage dur={dur} cam={{ a: [200, 410, 1], b: [260, 420, 1.12] }}>
      <Courtyard />
      <Bust x={160} y={BY(1.3)} s={1.3} look={PUJARI} mood="worried" eye={[3, 2]} blink={blinkAt(f)} gesture="talk" f={f} />
      {[0, 1, 2].map((i) => { const p = eio(k1(seg(t, A(13) + i * 0.2, A(13) + 0.9 + i * 0.2))); return <Note key={i} x={250 + p * 120 + i * 8} y={DESK - 20 - i * 26 - p * 30} rot={-10 + i * 8} k={0.9} />; })}
      <Panel x={385} y={260} w={200} h={120} k={k}><T x={0} y={-2} s={40} w={900} fill="#B3301C">₹3,000</T><T x={0} y={28} s={15} w={700} fill="#7a6a58">har mahine</T></Panel>
      <Arrow x={385} y={350} dir="down" len={60} color="#B3301C" o={k} />
    </Stage>
  );
};
export const S8: React.FC<SP> = ({ t0, dur }) => {
  const { f, t } = useT(t0);
  return (
    <Stage dur={dur} cam={{ a: [270, 410, 1], b: [250, 415, 1.1] }}>
      <Courtyard />
      <Bust x={130} y={BY(1.25)} s={1.25} look={KISHAN} mood="neutral" lv={lip('kishan', t)} eye={[3, 0]} blink={blinkAt(f)} gesture="talk" f={f} />
      <Bust x={410} y={BY(1.25)} s={1.25} flip look={PUJARI} mood="neutral" eye={[-3, 0]} blink={blinkAt(f + 30)} f={f} />
    </Stage>
  );
};
export const S9: React.FC<SP> = ({ t0, dur }) => {
  const { f, t } = useT(t0);
  const mood = t < A(18) ? 'neutral' : t < A(19) ? 'worried' : 'happy';
  const dots = Math.floor(seg(t, A(18), A(19)) * 3.99);
  return (
    <Stage dur={dur} cam={{ a: [270, 420, 1], b: [270, 400, 1.12] }}>
      <Courtyard />
      <Bust x={270} y={BY(1.5)} s={1.5} look={PUJARI} mood={mood} eye={t < A(19) ? [0, -3] : [0, 0]} blink={blinkAt(f)} f={f} />
      {t >= A(18) && t < A(19) + 0.2 && [0, 1, 2].slice(0, dots + 1).map((i) => <circle key={i} cx={390 + i * 22} cy={230 - i * 22} r={7 + i * 3} fill="#fff" stroke={O} strokeWidth={2.5} />)}
    </Stage>
  );
};
export const S10: React.FC<SP> = ({ t0, dur }) => {
  const { lf } = useT(t0);
  const k = k1(sp(lf(A(20)), POP));
  return (
    <Stage dur={dur} cam={{ a: [270, 430, 1], b: [270, 420, 1.12] }}>
      <Wall id="skyS10" />
      <Panel x={270} y={360} w={300} h={190} k={k}><T x={0} y={-10} s={54} w={900} fill="#2F8A57">₹3,000</T><T x={0} y={34} s={20} w={800} fill={P.ink}>kharcha bach gaya</T></Panel>
      <g opacity={k}><Check x={410} y={290} r={22} color="#2F8A57" sw={7} /></g>
      <Wallet x={140} y={500} k={k} />
    </Stage>
  );
};
export const S11: React.FC<SP> = ({ t0, dur }) => {
  const { f, t } = useT(t0);
  const p = eio(k1(seg(t, A(21), A(21) + 1.2)));
  return (
    <Stage dur={dur} cam={{ a: [300, 420, 1], b: [260, 440, 1.2] }}>
      <Roof />
      <Marigolds x={270} y={545} k={1.6} n={46} w={220} h={14} o={p} />
      <Person {...KP} x={140 + p * 40} y={FEET(560, 0.62)} s={0.62} pose="stand" mood="happy" blink={blinkAt(f)} look={[3, 3]} />
    </Stage>
  );
};
export const S12: React.FC<SP> = ({ t0, dur }) => {
  const { f, t } = useT(t0);
  return (
    <Stage dur={dur} cam={{ a: [300, 410, 1], b: [330, 420, 1.1] }}>
      <Roof />
      <Bust x={390} y={BY(1.35)} s={1.35} flip look={WALA} mood="neutral" lv={lip('wala', t)} eye={[-3, 0]} blink={blinkAt(f)} gesture="talk" f={f} />
      <g transform="translate(150,500)">{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${i * 9 - 24} 0 L${i * 9 - 24 + (i - 2.5) * 3} -78`} stroke="#B5642B" strokeWidth={5} strokeLinecap="round" />)}<rect x={-34} y={-28} width={68} height={26} rx={4} fill="#9B3A56" stroke={O} strokeWidth={2.5} /><T x={0} y={-10} s={11} w={800} fill="#fff">AGARBATTI</T></g>
      <Marigolds x={170} y={575} k={1.2} n={30} w={160} h={10} />
    </Stage>
  );
};
export const S13: React.FC<SP> = ({ t0, dur }) => {
  const { f, t, lf } = useT(t0);
  const k = k1(sp(lf(A(24) + 0.15), POP));
  return (
    <Stage dur={dur} cam={{ a: [270, 420, 1], b: [260, 410, 1.1] }}>
      <Roof sheet={0} />
      <Bust x={200} y={BY(1.5)} s={1.5} look={KISHAN} mood="smug" lv={lip('kishan', t)} blink={blinkAt(f)} gesture="talk" f={f} />
      <Panel x={385} y={250} w={180} h={120} k={k} fill="#FFF7DF"><T x={0} y={4} s={46} w={900} fill="#B3301C">₹40</T><T x={0} y={34} s={18} w={700} fill="#7a6a58">per kilo</T></Panel>
    </Stage>
  );
};
export const S14: React.FC<SP> = ({ t0, dur }) => {
  const { t } = useT(t0);
  const line = (id: string, y: number, text: string, at: number) => (
    <Reveal id={id} x={0} y={y - 40} w={440} h={56} p={eo(k1(seg(t, at, at + 0.4)))}><T x={210} y={y} s={30} serif w={700} fill="#2b2f4a">{text}</T></Reveal>
  );
  const tot = eob(k1(seg(t, A(27), A(27) + 0.45)));
  return (
    <Stage dur={dur} cam={{ a: [270, 400, 1], b: [270, 385, 1.1] }}>
      <Wall id="skyS14" />
      <Notebook x={270} y={390} w={420} h={500} rot={-1}>
        <T x={210} y={74} s={26} serif fill={P.maroon}>Ek mahine ka hisaab</T>
        {line('m1', 150, '600 kilo', A(25) + 0.3)}
        {line('m2', 206, '× ₹40 / kilo', A(26) + 0.1)}
        <path d="M70 232 H400" stroke="#2b2f4a" strokeWidth={3} opacity={k1(seg(t, A(26) + 0.9, A(26) + 1.2))} />
        <g transform={`translate(210,320) scale(${tot})`} opacity={tot}><T x={0} y={0} s={46} fill="#2F8A57" serif>₹24,000</T><ellipse cx={0} cy={-14} rx={134} ry={38} fill="none" stroke="#2F8A57" strokeWidth={4} /></g>
      </Notebook>
    </Stage>
  );
};
export const S15: React.FC<SP> = ({ t0, dur }) => {
  const { lf } = useT(t0);
  const a = k1(sp(lf(A(28)), POP)), b = k1(sp(lf(A(29) - 0.3), POP));
  return (
    <Stage dur={dur} cam={{ a: [270, 420, 1], b: [270, 420, 1.06] }}>
      <rect x={-100} y={-100} width={370} height={1200} fill="#F3D2C4" /><rect x={270} y={-100} width={370} height={1200} fill="#D6EBD0" />
      <path d="M270 -100 V1100" stroke={O} strokeWidth={3} fill="none" />
      <TempleFar x={135} y={560} k={0.55} />
      <Panel x={135} y={300} w={210} h={130} k={a}><T x={0} y={4} s={38} w={900} fill="#B3301C">- ₹3,000</T><T x={0} y={34} s={15} w={700} fill="#7a6a58">mandir deta tha</T></Panel>
      <Arrow x={135} y={400} dir="down" len={50} color="#B3301C" o={a} />
      <Person {...KP} x={405} y={FEET(585, 0.5)} s={0.5} pose="stand" mood="happy" />
      <Sack x={470} y={585} k={0.8} />
      <Panel x={405} y={300} w={210} h={130} k={b}><T x={0} y={4} s={38} w={900} fill="#2F8A57">+ ₹24,000</T><T x={0} y={34} s={15} w={700} fill="#7a6a58">Kishan kamata hai</T></Panel>
      <Arrow x={405} y={400} dir="up" len={50} color="#2F8A57" o={b} />
    </Stage>
  );
};
export const S16: React.FC<SP> = ({ t0, dur }) => {
  const { f, t } = useT(t0);
  const q = eob(k1(seg(t, A(32), A(32) + 0.35)));
  return (
    <Stage dur={dur} cam={{ a: [250, 410, 1], b: [270, 415, 1.1] }}>
      <Courtyard />
      <Bust x={140} y={BY(1.3)} s={1.3} look={PUJARI} mood="smug" lv={lip('pujari', t)} eye={[3, 0]} blink={blinkAt(f)} gesture="talk" f={f} />
      <Bust x={410} y={BY(1.3)} s={1.3} flip look={KISHAN} mood="neutral" eye={[-3, 0]} blink={blinkAt(f + 35)} f={f} />
      <g transform={`translate(270,200) scale(${q})`} opacity={q}><circle r={34} fill="#fff" stroke={O} strokeWidth={3} /><T x={0} y={14} s={44} w={900} fill="#B3301C">%</T></g>
    </Stage>
  );
};
export const S17: React.FC<SP> = ({ t0, dur }) => {
  const { f } = useT(t0);
  return (
    <Stage dur={dur} cam={{ a: [270, 420, 1], b: [270, 400, 1.15] }}>
      <Wall id="skyS17" />
      <Bust x={270} y={BY(1.6)} s={1.6} look={KISHAN} mood="happy" lv={((Math.floor(f / 4) % 3) + 1) as 1 | 2 | 3} blink={false} f={f * 3} />
    </Stage>
  );
};
export const S18: React.FC<SP> = ({ t0, dur }) => {
  const { f, t } = useT(t0);
  return (
    <Stage dur={dur} cam={{ a: [250, 410, 1], b: [270, 400, 1.06] }}>
      <Wall id="skyS18" />
      <Bust x={140} y={BY(1.3)} s={1.3} look={KISHAN} mood="smug" lv={lip('kishan', t)} eye={[3, 0]} blink={blinkAt(f)} gesture="talk" f={f} />
      <Panel x={385} y={330} w={230} h={230} fill="#FFF7DF">
        {Array.from({ length: 10 }, (_, i) => { const k = eob(k1(seg(t, A(35) + 0.2 + i * 0.12, A(35) + 0.55 + i * 0.12))); return <g key={i} opacity={k} transform={`translate(${-78 + (i % 4) * 52},${-48 + Math.floor(i / 4) * 50}) scale(${0.2 * k})`}><TempleFar x={0} y={0} /></g>; })}
        <T x={0} y={100} s={20} w={800} fill={P.maroon}>10 mandir</T>
      </Panel>
    </Stage>
  );
};
export const S19: React.FC<SP> = ({ t0, dur }) => {
  const { f, t } = useT(t0);
  return (
    <Stage dur={dur} cam={{ a: [270, 420, 1], b: [270, 400, 1.14] }}>
      <Courtyard />
      <Bust x={270} y={BY(1.55)} s={1.55} look={PUJARI} mood="shock" eye={[0, 0]} blink={false} f={f} />
      <T x={400} y={230} s={64} w={900} fill="#B3301C" o={k1(seg(t, A(36), A(36) + 0.3))}>?</T>
    </Stage>
  );
};
export const S20: React.FC<SP> = ({ t0, dur }) => {
  const { f, t } = useT(t0);
  const walk = (i: number) => 40 + 120 * eio(k1(seg(t, A(37) + i * 0.25, A(37) + 1.6 + i * 0.25)));
  return (
    <Stage dur={dur} cam={{ a: [220, 420, 1], b: [260, 420, 1.1] }}>
      <Lane heap={0.01} />
      {[0, 1, 2].map((i) => <React.Fragment key={i}><Person x={walk(i) - i * 70} y={FEET(572, 0.5)} s={0.5} pose="stand" skin={['#A8693B', '#B5764A', '#9A6339'][i]} ear="#8a5530" shirt={['#C8451E', '#7C9A7E', '#9B3A56'][i]} pants="#3d3a4f" hair="#15110e" mood="happy" walk={f / 4} /><Sack x={walk(i) - i * 70 + 30} y={572} k={0.5} /></React.Fragment>)}
      <Person {...KP} x={400} y={FEET(572, 0.55)} s={0.55} flip pose="stand" mood="happy" blink={blinkAt(f)} />
    </Stage>
  );
};
export const S21: React.FC<SP> = ({ t0, dur }) => {
  const { lf, t } = useT(t0);
  const k = k1(sp(lf(A(40)), POP));
  const names = ['Shiv Mandir', 'Hanuman Mandir', 'Devi Mandir', 'Sai Mandir'];
  return (
    <Stage dur={dur} cam={{ a: [270, 420, 1], b: [270, 410, 1.08] }}>
      <Wall id="skyS21" />
      <Panel x={270} y={340} w={380} h={300} k={k} fill="#FFF7DF">
        <T x={0} y={-90} s={30} serif w={800} fill={P.maroon}>Kishan Phool Seva</T>
        {names.map((n, i) => { const kk = eob(k1(seg(t, A(40) + 0.1 + i * 0.22, A(40) + 0.5 + i * 0.22))); return <g key={n} opacity={kk} transform={`translate(0,${-30 + i * 44})`}><Check x={-130} y={0} r={11} color="#2F8A57" sw={5} /><T x={-100} y={7} s={21} anchor="start" w={700}>{n}</T></g>; })}
      </Panel>
      <Marigolds x={270} y={575} k={1.5} n={46} w={260} h={40} />
    </Stage>
  );
};
export const S22: React.FC<SP> = ({ t0, dur }) => {
  const { t, lf } = useT(t0);
  const a = k1(sp(lf(A(41)), POP)), b = eio(k1(seg(t, A(42) - 0.2, A(42) + 0.7))), c = k1(sp(lf(A(43)), POP));
  return (
    <Stage dur={dur} cam={{ a: [270, 410, 1], b: [270, 400, 1.04] }}
      hud={<g transform={`translate(0,${(1 - c) * -50 + 100})`} opacity={c}><path d="M-6 96 L546 84 L546 150 L-6 162 Z" fill={P.maroon} /><T x={270} y={138} s={34} fill="#fff" serif italic>Kachra = Kaccha maal</T></g>}>
      <Wall id="skyS22" />
      <rect x={40} y={210} width={460} height={330} rx={14} fill="#FFF7DF" stroke="#cdbfa6" strokeWidth={3} transform="rotate(-1.2 270 375)" />
      <g opacity={a} transform={`translate(130,${470 - (1 - a) * 20})`}><Bin x={0} y={0} k={1.6} /><Marigolds x={0} y={-90} k={1.1} n={26} w={70} h={26} /><T x={0} y={26} s={20} w={900} fill={P.maroon}>KACHRA</T></g>
      <path d="M200 400 H340" stroke="#2F8A57" strokeWidth={10} strokeLinecap="round" strokeDasharray={150} strokeDashoffset={150 * (1 - b)} fill="none" />
      <path d="M322 380 L346 400 L322 420" stroke="#2F8A57" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={b > 0.9 ? 1 : 0} />
      <g opacity={c} transform={`translate(410,${470 - (1 - c) * 20})`}><Sack x={0} y={0} k={1.5} /><circle cx={0} cy={-40} r={16} fill="#F5C84B" stroke={O} strokeWidth={2.5} /><T x={0} y={-34} s={16} w={900}>₹</T><T x={0} y={26} s={20} w={900} fill={P.maroon}>KACCHA MAAL</T></g>
    </Stage>
  );
};
export const S23: React.FC<SP> = ({ t0, dur }) => {
  const { f, lf } = useT(t0);
  const k = sp(lf(A(44)), { damping: 11, stiffness: 140, mass: 0.9 });
  const bob = Math.sin(f / 14) * 3;
  return (
    <Stage dur={dur} cam={{ a: [270, 400, 1], b: [270, 395, 1.05] }}>
      <rect x={-200} y={-200} width={940} height={1360} fill="#F3E7CF" />
      <circle cx={270} cy={330} r={230} fill="#F5C84B" opacity={0.25} />
      <g transform={`translate(270,${330 + bob}) scale(${0.5 + 0.5 * k1(k)})`} opacity={k1(k * 2)}>
        <foreignObject x={-170} y={-170} width={340} height={340}><div style={{ width: 340, height: 340, borderRadius: 170, overflow: 'hidden', boxShadow: '0 6px 18px rgba(0,0,0,0.25)' }}><Img src={staticFile('brand/logo.png')} style={{ width: 352, height: 352, margin: -6 }} /></div></foreignObject>
      </g>
    </Stage>
  );
};

import { U4, U5, U6, U7, U8, U9, U10, U11, U12, U13, U14, U15, U16, U17, U18, U19, U21, U22 } from './shots3d2';
export const SCENES: { r: number; C: React.FC<SP> }[] = [
  { r: 1, C: T1 }, { r: 3, C: T2 }, { r: 4, C: T3 }, { r: 5, C: T4 }, { r: 7, C: U4 }, { r: 9, C: U5 }, { r: 10, C: U6 }, { r: 12, C: U7 },
  { r: 15, C: U8 }, { r: 17, C: U9 }, { r: 20, C: U10 }, { r: 21, C: U11 }, { r: 22, C: U12 }, { r: 24, C: U13 }, { r: 25, C: U14 },
  { r: 28, C: U15 }, { r: 30, C: U16 }, { r: 33, C: U17 }, { r: 34, C: U18 }, { r: 36, C: U19 }, { r: 37, C: T5 }, { r: 39, C: U21 },
  { r: 41, C: U22 }, { r: 44, C: S23 },
];
