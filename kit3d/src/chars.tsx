import React from 'react';
import { RMS, SPEAK, R } from './data';

const O = '#2B1D14';

/** Mouth openness 0..3 for a character, from the real voice loudness, only inside that character's dialogue windows. */
export const lip = (who: string, t: number): 0 | 1 | 2 | 3 => {
  const win = SPEAK[who];
  if (!win || !win.some(([a, b]) => t >= a && t <= b)) return 0;
  const i = Math.floor(t * 30);
  const r = ((RMS[i - 1] ?? 0) + (RMS[i] ?? 0) * 2 + (RMS[i + 1] ?? 0)) / 4;
  return r < 0.09 ? 0 : r < 0.24 ? 1 : r < 0.42 ? 2 : 3;
};

export type Look = { skin: string; shade: string; shirt: string; shirtDk: string; hair: string; style?: 'short' | 'side' | 'bun'; mustache?: boolean; glasses?: boolean; earring?: boolean; scarf?: string; h2?: 'bald' | 'shikha' | 'pagdi' | 'topi' | 'curly' | 'grey'; face?: 'round' | 'long' | 'wide' | 'square'; beard?: 'stubble' | 'full' | 'goatee'; nose?: number; wr?: boolean; tilak?: boolean; bw?: number; hat?: string; bindi?: boolean; brow?: number };
/** example looks; make one distinct Look per main character of the story */
export const LK = {
  sanjay: { skin: '#A8693B', shade: '#8a5530', shirt: '#C8451E', shirtDk: '#9c3216', hair: '#15110e', style: 'short', mustache: true } as Look,
  neeraj: { skin: '#B5764A', shade: '#955f3a', shirt: '#5F9D7A', shirtDk: '#467a5c', hair: '#1b140f', style: 'side' } as Look,
  vikas: { skin: '#9A6339', shade: '#7d4d2b', shirt: '#D9A93A', shirtDk: '#b4871f', hair: '#15110e', style: 'short', glasses: true } as Look,
  priya: { skin: '#B5764A', shade: '#955f3a', shirt: '#9B3A56', shirtDk: '#7a2a42', hair: '#1b140f', style: 'bun', earring: true, scarf: '#F1E8D6' } as Look,
};

export type Mood = 'neutral' | 'happy' | 'shock' | 'worried' | 'angry' | 'sad' | 'smug';
export type BustP = {
  x: number; y: number; s?: number; flip?: boolean; look: Look; mood?: Mood; lv?: 0 | 1 | 2 | 3; eye?: [number, number]; blink?: boolean;
  gesture?: 'rest' | 'talk' | 'point' | 'phone' | 'book'; f?: number; children?: React.ReactNode;
};

/** Shoulders-up character. Origin = centre of the shoulder line; head centre about y=-120. Draw the desk over its lower edge. */
export const Bust: React.FC<BustP> = ({ x, y, s = 1, flip, look: L, mood = 'neutral', lv = 0, eye = [0, 0], blink, gesture = 'rest', f = 0, children }) => {
  const sk = L.skin, sh = L.shade;
  const bob = Math.sin(f / 22) * 1.6;
  const tilt = lv > 0 ? Math.sin(f / 4.5) * 1.4 : Math.sin(f / 40) * 0.6;
  const px = Math.max(-4, Math.min(4, eye[0])), py = Math.max(-3, Math.min(3, eye[1]));
  const browL: Record<Mood, string> = {
    neutral: 'M-33 -148 Q-21 -153 -9 -149', happy: 'M-33 -150 Q-21 -158 -9 -151', shock: 'M-33 -156 Q-21 -164 -9 -157', worried: 'M-33 -143 Q-21 -151 -9 -154',
    angry: 'M-34 -153 L-9 -143', sad: 'M-33 -144 Q-21 -150 -9 -154', smug: 'M-33 -149 Q-21 -153 -9 -147',
  };
  const browR: Record<Mood, string> = {
    neutral: 'M9 -149 Q21 -153 33 -148', happy: 'M9 -151 Q21 -158 33 -150', shock: 'M9 -157 Q21 -164 33 -156', worried: 'M9 -154 Q21 -151 33 -143',
    angry: 'M9 -143 L34 -153', sad: 'M9 -154 Q21 -150 33 -144', smug: 'M9 -153 Q21 -160 33 -153',
  };
  const eyeH = mood === 'shock' ? 10.5 : mood === 'angry' || mood === 'smug' ? 6.2 : 8.4;
  const eyes = ([-20, 20] as number[]).map((ex, i) => (
    <g key={i}>
      {blink ? (
        <path d={`M${ex - 11} -121 Q${ex} -117 ${ex + 11} -121`} stroke={O} strokeWidth={3} fill="none" strokeLinecap="round" />
      ) : (
        <>
          <ellipse cx={ex} cy={-122} rx={11.5} ry={eyeH} fill="#fff" stroke={O} strokeWidth={2.2} />
          <circle cx={ex + px} cy={-122 + py} r={5.3} fill="#1a100b" />
          <circle cx={ex + px + 1.8} cy={-124 + py} r={1.7} fill="#fff" />
          <path d={`M${ex - 12} ${-122 - eyeH + 1} Q${ex} ${-122 - eyeH - 3} ${ex + 12} ${-122 - eyeH + 1}`} stroke={O} strokeWidth={3} fill="none" strokeLinecap="round" />
        </>
      )}
    </g>
  ));
  const lip0: Record<Mood, React.ReactNode> = {
    neutral: <path d="M-10 -78 Q0 -75 10 -78" stroke={O} strokeWidth={3.2} fill="none" strokeLinecap="round" />,
    happy: <path d="M-15 -82 Q0 -64 15 -82" stroke={O} strokeWidth={3.4} fill="#fff" strokeLinecap="round" strokeLinejoin="round" />,
    shock: <ellipse cx={0} cy={-76} rx={8} ry={11} fill="#3b1a14" stroke={O} strokeWidth={2.5} />,
    worried: <path d="M-12 -73 Q0 -83 12 -73" stroke={O} strokeWidth={3.2} fill="none" strokeLinecap="round" />,
    angry: <path d="M-13 -73 Q0 -80 13 -73" stroke={O} strokeWidth={3.6} fill="none" strokeLinecap="round" />,
    sad: <path d="M-12 -72 Q0 -83 12 -72" stroke={O} strokeWidth={3.2} fill="none" strokeLinecap="round" />,
    smug: <path d="M-12 -79 Q4 -72 16 -83" stroke={O} strokeWidth={3.4} fill="none" strokeLinecap="round" />,
  };
  const mrx = [0, 8, 11, 13][lv], mry = [0, 3.5, 7.5, 11.5][lv];
  const mouth = lv > 0 ? (
    <g>
      <ellipse cx={0} cy={-77} rx={mrx} ry={mry} fill="#3b1a14" stroke={O} strokeWidth={2.4} />
      {lv >= 2 && <rect x={-mrx + 3} y={-77 - mry + 1.2} width={mrx * 2 - 6} height={3.4} rx={1.5} fill="#fff" />}
      {lv >= 2 && <ellipse cx={0} cy={-77 + mry - 3} rx={mrx * 0.55} ry={2.6} fill="#d9645a" />}
    </g>
  ) : lip0[mood];
  const armCol = L.shirt;
  const hand = (hx: number, hy: number, r = 16) => (
    <g>
      <circle cx={hx} cy={hy} r={r} fill={sk} stroke={O} strokeWidth={3.5} />
      <path d={`M${hx - r * 0.5} ${hy - r * 0.7} q${r * 0.5} ${-r * 0.5} ${r} 0`} stroke={sh} strokeWidth={2.5} fill="none" />
    </g>
  );
  let arm: React.ReactNode = null;
  if (gesture === 'talk') {
    const w = Math.sin(f / 5) * (lv > 0 ? 6 : 1.5);
    arm = (
      <g>
        <polyline points={`96,40 128,-4 ${122 + w},-58`} stroke={O} strokeWidth={40} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points={`96,40 128,-4 ${122 + w},-58`} stroke={armCol} strokeWidth={32} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {hand(122 + w, -72 + w * 0.3, 17)}
      </g>
    );
  } else if (gesture === 'point') {
    arm = (
      <g>
        <polyline points="92,34 150,6 214,-14" stroke={O} strokeWidth={40} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="92,34 150,6 214,-14" stroke={armCol} strokeWidth={32} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {hand(226, -18, 15)}
        <path d="M236 -22 L262 -30" stroke={O} strokeWidth={11} strokeLinecap="round" /><path d="M236 -22 L262 -30" stroke={sk} strokeWidth={6} strokeLinecap="round" />
      </g>
    );
  } else if (gesture === 'phone' || gesture === 'book') {
    arm = (
      <g>
        <polyline points="96,44 120,-4 104,-44" stroke={O} strokeWidth={40} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="96,44 120,-4 104,-44" stroke={armCol} strokeWidth={32} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {gesture === 'phone' ? (
          <g transform="translate(96,-70) rotate(-8)">
            <rect x={-20} y={-36} width={40} height={72} rx={7} fill="#1f1b19" stroke={O} strokeWidth={3} />
            <rect x={-16} y={-31} width={32} height={62} rx={3} fill="#F3EBDD" />
            <rect x={-12} y={-12} width={24} height={9} rx={3} fill="#e7b3a6" />
            <rect x={-12} y={4} width={24} height={4} rx={2} fill="#ddd0b8" /><rect x={-12} y={13} width={18} height={4} rx={2} fill="#ddd0b8" />
          </g>
        ) : (
          <g transform="translate(92,-66) rotate(-10)">
            <rect x={-34} y={-46} width={68} height={92} rx={5} fill="#22284A" stroke={O} strokeWidth={3.5} />
            <rect x={-34} y={-46} width={10} height={92} rx={3} fill="#00000030" />
            <rect x={-18} y={-30} width={44} height={5} rx={2} fill="#F5C84B" /><rect x={-18} y={-18} width={34} height={5} rx={2} fill="#F5C84B" />
          </g>
        )}
        {hand(112, -34, 14)}
      </g>
    );
  }
  const hairBack = L.style === 'bun' ? <circle cx={0} cy={-206} r={24} fill={L.hair} stroke={O} strokeWidth={3.5} /> : null;
  const hairFront =
    L.style === 'side' ? (
      <path d="M-56 -128 Q-62 -200 2 -204 Q62 -200 56 -128 Q52 -156 36 -164 Q14 -148 -26 -158 Q-46 -154 -56 -128 Z" fill={L.hair} stroke={O} strokeWidth={3.5} strokeLinejoin="round" />
    ) : L.style === 'bun' ? (
      <path d="M-56 -122 Q-62 -200 0 -202 Q62 -200 56 -122 Q50 -166 0 -172 Q-50 -166 -56 -122 Z" fill={L.hair} stroke={O} strokeWidth={3.5} strokeLinejoin="round" />
    ) : (
      <path d="M-57 -130 Q-64 -204 0 -206 Q64 -204 57 -130 Q54 -160 32 -168 Q0 -178 -30 -168 Q-52 -160 -57 -130 Z" fill={L.hair} stroke={O} strokeWidth={3.5} strokeLinejoin="round" />
    );
  const hc = L.hat ?? '#E07A1F';
  const fk: [number, number] = L.face === 'long' ? [0.88, 1.1] : L.face === 'wide' ? [1.14, 0.94] : L.face === 'square' ? [1.08, 0.98] : [1, 1];
  const h2 = L.h2;
  const hairNode: React.ReactNode =
    h2 === 'bald' || h2 === 'shikha' ? (
      <g>
        <path d="M-54 -134 Q-60 -150 -52 -162 Q-52 -146 -54 -134 Z M54 -134 Q60 -150 52 -162 Q52 -146 54 -134 Z" fill={L.hair} stroke={O} strokeWidth={2.5} />
        {h2 === 'shikha' && <g><path d="M0 -186 Q-6 -214 6 -224" stroke={O} strokeWidth={10} fill="none" strokeLinecap="round" /><path d="M0 -186 Q-6 -214 6 -224" stroke={L.hair} strokeWidth={5} fill="none" strokeLinecap="round" /></g>}
        <path d="M-30 -176 Q0 -190 30 -176" stroke="#fff" strokeWidth={4} opacity={0.35} fill="none" strokeLinecap="round" />
      </g>
    ) : h2 === 'pagdi' ? (
      <g>
        <path d="M-62 -146 Q-70 -224 0 -228 Q70 -224 62 -146 Q40 -166 0 -164 Q-40 -166 -62 -146 Z" fill={hc} stroke={O} strokeWidth={4} strokeLinejoin="round" />
        {[-190, -176, -162].map((yy, i) => <path key={i} d={`M${-58 + i * 3} ${yy} Q0 ${yy - 14} ${58 - i * 3} ${yy}`} stroke="#00000040" strokeWidth={3} fill="none" />)}
        <path d="M46 -214 Q74 -200 70 -170" stroke={O} strokeWidth={10} fill="none" strokeLinecap="round" /><path d="M46 -214 Q74 -200 70 -170" stroke={hc} strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>
    ) : h2 === 'topi' ? (
      <g>
        <path d="M-52 -164 Q-46 -214 0 -212 Q46 -214 52 -164 Q0 -178 -52 -164 Z" fill="#F4F0E6" stroke={O} strokeWidth={4} strokeLinejoin="round" />
        <path d="M-52 -164 Q0 -178 52 -164" stroke="#bdb6a2" strokeWidth={5} fill="none" />
      </g>
    ) : h2 === 'curly' ? (
      <g fill={L.hair} stroke={O} strokeWidth={3}>
        {[-44, -26, -8, 10, 28, 46].map((cx, i) => <circle key={i} cx={cx} cy={-186 + Math.abs(cx) * 0.18 + (i % 2) * -6} r={16} />)}
        <path d="M-52 -150 Q-52 -180 0 -184 Q52 -180 52 -150 Q40 -170 0 -172 Q-40 -170 -52 -150 Z" />
      </g>
    ) : null;
  const beardNode = L.beard === 'full' ? <path d="M-54 -118 Q-56 -52 0 -50 Q56 -52 54 -118 Q44 -84 0 -80 Q-44 -84 -54 -118 Z" fill={L.hair} stroke={O} strokeWidth={3.5} strokeLinejoin="round" />
    : L.beard === 'goatee' ? <path d="M-16 -78 Q0 -86 16 -78 Q14 -54 0 -52 Q-14 -54 -16 -78 Z" fill={L.hair} stroke={O} strokeWidth={3} />
    : L.beard === 'stubble' ? <path d="M-52 -112 Q-54 -62 0 -56 Q54 -62 52 -112 Q44 -80 0 -76 Q-44 -80 -52 -112 Z" fill={L.hair} opacity={0.3} /> : null;
  const nk = L.nose ?? 1, bw = L.bw ?? 1;
  return (
    <g transform={`translate(${x},${y + bob}) scale(${flip ? -s : s},${s})`}>
      {/* torso */}
      <g transform={`scale(${bw},1)`}>
      <path d="M-138 110 L-138 52 Q-132 -24 -64 -36 L64 -36 Q132 -24 138 52 L138 110 Z" fill={L.shirt} stroke={O} strokeWidth={4.5} strokeLinejoin="round" />
      <path d="M44 -34 Q124 -22 134 52 L134 110 L70 110 Q92 20 44 -34 Z" fill="#000" opacity={0.13} />
      {L.scarf && <path d="M-60 -34 Q-20 30 40 -34 L136 40 L136 110 L70 110 L10 20 L-30 20 Z" fill={L.scarf} stroke={O} strokeWidth={3.5} opacity={0.95} />}
      {!L.scarf && (
        <>
          <path d="M-34 -36 L0 16 L-6 -36 Z" fill={L.shirtDk} stroke={O} strokeWidth={3} strokeLinejoin="round" />
          <path d="M34 -36 L0 16 L6 -36 Z" fill={L.shirtDk} stroke={O} strokeWidth={3} strokeLinejoin="round" />
          <path d="M0 16 L0 110" stroke={O} strokeWidth={2.5} opacity={0.5} />
          {[40, 74].map((by) => <circle key={by} cx={0} cy={by} r={3.4} fill="#e9dfc6" stroke={O} strokeWidth={1.5} />)}
        </>
      )}
      </g>
      {/* neck */}
      <path d="M-18 -66 L-18 -34 Q0 -22 18 -34 L18 -66 Z" fill={sk} stroke={O} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M-17 -64 L17 -64 L17 -48 Q0 -38 -17 -48 Z" fill={sh} opacity={0.55} />
      {arm}
      {/* head */}
      <g transform={`rotate(${tilt},0,-62)`}><g transform={`translate(0,-120) scale(${fk[0]},${fk[1]}) translate(0,120)`}>
        {hairBack}
        <ellipse cx={-54} cy={-116} rx={9.5} ry={14} fill={sk} stroke={O} strokeWidth={3.5} />
        <ellipse cx={54} cy={-116} rx={9.5} ry={14} fill={sk} stroke={O} strokeWidth={3.5} />
        {L.earring && <circle cx={-54} cy={-98} r={4} fill="#F5C84B" stroke={O} strokeWidth={2} />}
        <path d="M-54 -132 Q-56 -186 0 -188 Q56 -186 54 -132 Q52 -62 0 -56 Q-52 -62 -54 -132 Z" fill={sk} stroke={O} strokeWidth={4.5} strokeLinejoin="round" />
        <path d="M30 -176 Q56 -150 52 -112 Q46 -72 8 -58 Q40 -92 34 -138 Q34 -160 30 -176 Z" fill={sh} opacity={0.4} />
        {beardNode}
        {hairNode ?? hairFront}
        {L.wr && <g stroke={sh} strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0.8}><path d="M-26 -164 Q0 -170 26 -164 M-22 -156 Q0 -161 22 -156" /><path d="M-38 -96 Q-30 -84 -26 -76 M38 -96 Q30 -84 26 -76" /></g>}
        {L.tilak && <g><path d="M-20 -172 H20 M-18 -164 H18 M-14 -156 H14" stroke="#fff6e0" strokeWidth={3.4} strokeLinecap="round" /><circle cx={0} cy={-148} r={4.2} fill="#C8301E" /></g>}
        {L.bindi && <circle cx={0} cy={-152} r={4.6} fill="#C8301E" />}
        {(mood === 'happy' || mood === 'smug') && (<><circle cx={-32} cy={-96} r={9} fill="#e0695a" opacity={0.3} /><circle cx={32} cy={-96} r={9} fill="#e0695a" opacity={0.3} /></>)}
        {eyes}
        <path d={browL[mood]} stroke={L.hair} strokeWidth={L.brow ?? 5} fill="none" strokeLinecap="round" />
        <path d={browR[mood]} stroke={L.hair} strokeWidth={L.brow ?? 5} fill="none" strokeLinecap="round" />
        {L.glasses && (
          <g stroke="#2a1a12" strokeWidth={3.6} fill="#ffffff26">
            <circle cx={-20} cy={-122} r={16.5} /><circle cx={20} cy={-122} r={16.5} />
            <path d="M-3.5 -123 Q0 -127 3.5 -123 M-36 -124 L-54 -128 M36 -124 L54 -128" fill="none" />
          </g>
        )}
        <path transform={`translate(0,-105) scale(${nk}) translate(0,105)`} d="M2 -118 Q-8 -98 4 -93" stroke="#6e3f22" strokeWidth={3.4} fill="none" strokeLinecap="round" />
        <path d="M-6 -90 Q2 -86 9 -91" stroke={sh} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.7} />
        {L.mustache && <path d="M-24 -90 Q-11 -99 0 -91 Q11 -99 24 -90 Q11 -83 0 -86 Q-11 -83 -24 -90 Z" fill={L.hair} stroke={O} strokeWidth={2} />}
        {mouth}
        {mood === 'worried' && <path d="M60 -168 Q49 -152 60 -145 Q71 -152 60 -168 Z" fill="#9fd8f2" stroke={O} strokeWidth={2.2} />}
        {mood === 'sad' && <path d="M-30 -106 Q-37 -94 -30 -87 Q-23 -94 -30 -106 Z" fill="#9fd8f2" stroke={O} strokeWidth={2.2} />}
      </g></g>
      {children}
    </g>
  );
};
