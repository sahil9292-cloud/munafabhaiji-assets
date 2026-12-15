import React from 'react';
import { C } from './theme';

const O = C.outline;

export type Mood = 'neutral' | 'happy' | 'shock' | 'worried' | 'angry' | 'sad' | 'laugh' | 'smug';
export type HairStyle = 'short' | 'bob' | 'long' | 'bun' | 'braid';

export type PersonP = {
  x: number; y: number; s?: number; flip?: boolean; pose?: 'sit' | 'stand';
  skin: string; ear: string; shirt: string; pants: string; hair: string;
  long?: boolean; lungi?: string; glasses?: boolean; mustache?: string;
  mouth?: boolean; smile?: boolean; sad?: boolean; blink?: boolean;
  hand?: [number, number]; elbow?: [number, number]; arm?: 'rest' | 'raise';
  mood?: Mood;               // eyebrows + mouth + eyes (+ sweat / tear / blush)
  hairStyle?: HairStyle;     // default 'short'
  lashes?: boolean; earring?: boolean; scarf?: string;   // scarf = neck-wrap colour
  kid?: boolean;             // smaller body, bigger head
  walk?: number;             // walking phase in radians, e.g. f / 5 (standing, trousers only)
  wave?: number;             // frame counter, e.g. f: raises the arm and waves
  lv?: 0 | 1 | 2 | 3;        // mouth openness from the voice (0 closed .. 3 wide); overrides `mouth`
  look?: [number, number];   // pupil offset in px from the default gaze: [-6,0] looks back, [3,0] far forward, [0,-5] up, [0,5] down
  h2?: 'bald' | 'shikha' | 'pagdi' | 'topi' | 'curly' | 'grey'; face?: [number, number]; beard?: 'stubble' | 'full' | 'goatee'; beardCol?: string; noseK?: number; wr?: boolean; tilak?: boolean; bw?: number; hat?: string; bindi?: boolean; browK?: number;
  holding?: (x: number, y: number) => React.ReactNode;   // a prop drawn AT the hand; it follows the arm (it mirrors with `flip`, so avoid text)
};

const BROW: Record<Mood, string> = {
  neutral: 'M26 -300 Q38 -308 50 -300',
  happy: 'M26 -304 Q38 -314 50 -304',
  shock: 'M26 -318 Q38 -328 50 -318',
  worried: 'M24 -296 L50 -310',
  sad: 'M24 -296 L50 -310',
  angry: 'M22 -308 L52 -292',
  laugh: 'M26 -306 Q38 -316 50 -306',
  smug: 'M26 -296 Q38 -312 50 -306',
};

export const Person: React.FC<PersonP> = (p) => {
  const { x, y, s = 1, flip, pose = 'sit', skin, ear, shirt, pants, hair, long, lungi, glasses, mustache, mouth, lv, smile, sad, blink, arm = 'rest', mood, hairStyle = 'short', lashes, earring, scarf, kid, walk, wave, look, holding, h2, face, beard, beardCol, noseK = 1, wr, tilak, bw = 1, hat = '#E07A1F', bindi, browK = 4 } = p;
  const fk = face ?? [1, 1];
  const sit = pose === 'sit';
  const walking = !sit && !lungi && walk !== undefined;
  let hand: [number, number] = p.hand ?? (sit ? [128, -126] : arm === 'raise' ? [120, -150] : [18, -30]);
  let elbow: [number, number] = p.elbow ?? (sit ? [62, -96] : arm === 'raise' ? [64, -112] : [10, -90]);
  if (!p.hand && wave !== undefined) {
    elbow = [64, -112];
    hand = [112 + Math.sin(wave / 3) * 20, -158 + Math.cos(wave / 3) * 6];
  } else if (!p.hand && walking) {
    const a = -Math.sin(walk!) * 0.55;                       // swing opposite to the front leg
    elbow = [Math.sin(a) * 71, -160 + Math.cos(a) * 71];
    hand = [elbow[0] + Math.sin(a + 0.45) * 60, elbow[1] + Math.cos(a + 0.45) * 60];
  }
  const armPts = `0,-160 ${elbow[0]},${elbow[1]} ${hand[0]},${hand[1]}`;
  const torsoH = long && !sit ? 300 : 200;
  const swing = walking ? Math.sin(walk!) * 24 : 0;
  // legs swung away from vertical are shorter: drop the whole body by that amount so the shoes stay on the ground
  const bob = walking ? 205 * (1 - Math.cos((swing * Math.PI) / 180)) : 0;
  const m: Mood | undefined = mood;
  const closed = (blink && m !== 'shock') || m === 'laugh';
  const eyeR = m === 'shock' ? 16 : 13;
  const cl = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
  const pupX = 36 + cl(4 + (look ? look[0] : 0), -7, 7);   // default gaze (look omitted) = the original pupil position
  const pupY = -278 + cl(look ? look[1] : 0, -6, 6);
  const talking = lv !== undefined ? lv > 0 : !!mouth && m !== 'shock' && m !== 'laugh';
  const mrx = lv !== undefined ? [0, 6, 8, 10][lv] : 8, mry = lv !== undefined ? [0, 5, 9, 14][lv] : 11;
  const backHair =
    hairStyle === 'long' ? 'M-52 -272 Q-74 -190 -44 -128 L34 -128 Q66 -190 62 -272 Z'
    : hairStyle === 'bob' ? 'M-54 -280 Q-66 -228 -44 -214 L52 -214 Q72 -234 66 -285 Z'
    : '';
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
      <g transform={`${kid ? 'scale(0.8) ' : ''}translate(0,${bob})`}>
        {sit ? (
          <>
            <rect x={-45} y={-30} width={190} height={60} rx={28} fill={pants} stroke={O} strokeWidth={4} />
            <rect x={98} y={-8} width={54} height={190} rx={26} fill={pants} stroke={O} strokeWidth={4} />
            <ellipse cx={132} cy={184} rx={48} ry={17} fill="#1f1a17" stroke={O} strokeWidth={3} />
          </>
        ) : lungi ? (
          <>
            <rect x={-46} y={-30} width={104} height={238} rx={22} fill={lungi} stroke={O} strokeWidth={4} />
            <path d="M-46 60 H58 M-46 130 H58 M-10 -30 V208 M24 -30 V208" stroke="#00000030" strokeWidth={3} />
            <ellipse cx={14} cy={214} rx={44} ry={13} fill="#6b4a32" stroke={O} strokeWidth={3} />
          </>
        ) : walking ? (
          <>
            <g transform={`rotate(${swing} -12 10)`}>
              <rect x={-34} y={0} width={44} height={205} rx={20} fill={pants} stroke={O} strokeWidth={4} opacity={0.92} />
              <ellipse cx={-10} cy={208} rx={40} ry={15} fill="#1f1a17" stroke={O} strokeWidth={3} />
            </g>
            <g transform={`rotate(${-swing} 14 10)`}>
              <rect x={-10} y={0} width={46} height={205} rx={20} fill={pants} stroke={O} strokeWidth={4} />
              <ellipse cx={18} cy={208} rx={42} ry={15} fill="#1f1a17" stroke={O} strokeWidth={3} />
            </g>
          </>
        ) : (
          <>
            <rect x={-34} y={0} width={44} height={205} rx={20} fill={pants} stroke={O} strokeWidth={4} opacity={0.92} />
            <rect x={-10} y={0} width={46} height={205} rx={20} fill={pants} stroke={O} strokeWidth={4} />
            <ellipse cx={14} cy={208} rx={46} ry={15} fill="#1f1a17" stroke={O} strokeWidth={3} />
          </>
        )}
        <g>
          {backHair && <path d={backHair} fill={hair} stroke={O} strokeWidth={3} />}
          {hairStyle === 'braid' && (
            <>
              <polyline points="-48,-262 -62,-200 -52,-130" fill="none" stroke={O} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
              <polyline points="-48,-262 -62,-200 -52,-130" fill="none" stroke={hair} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
            </>
          )}
          <rect x={-45 * bw + (bw - 1) * -2} y={-195} width={92 * bw} height={torsoH} rx={38} fill={shirt} stroke={O} strokeWidth={4} />
          <g transform={kid ? 'translate(0,-228) scale(1.22) translate(0,228)' : undefined}>
            <rect x={-14} y={-228} width={30} height={40} rx={10} fill={skin} stroke={O} strokeWidth={4} />
            {scarf && <rect x={-22} y={-222} width={52} height={20} rx={10} fill={scarf} stroke={O} strokeWidth={3} />}
            <g transform={`translate(6,-272) scale(${fk[0]},${fk[1]}) translate(-6,272)`}><circle cx={6} cy={-272} r={62} fill={skin} stroke={O} strokeWidth={4} />
            <ellipse cx={-16} cy={-262} rx={13} ry={19} fill={ear} stroke={O} strokeWidth={3} />
            {earring && <circle cx={-16} cy={-238} r={5} fill="#E3B23C" stroke={O} strokeWidth={2} />}
            {beard === 'full' && <path d="M-46 -250 Q-44 -196 8 -200 Q62 -196 64 -250 Q46 -226 8 -224 Q-28 -226 -46 -250 Z" fill={beardCol ?? hair} stroke={O} strokeWidth={3} strokeLinejoin="round" />}
            {beard === 'goatee' && <path d="M40 -232 Q56 -238 70 -232 Q68 -208 56 -206 Q42 -208 40 -232 Z" fill={beardCol ?? hair} stroke={O} strokeWidth={3} />}
            {beard === 'stubble' && <path d="M-46 -250 Q-44 -204 8 -206 Q62 -204 64 -250 Q46 -228 8 -226 Q-28 -228 -46 -250 Z" fill={beardCol ?? hair} opacity={0.3} />}
            {h2 === 'bald' || h2 === 'shikha' ? <g><path d="M-58 -270 Q-62 -290 -52 -300 Q-54 -284 -58 -270 Z" fill={hair} stroke={O} strokeWidth={2.5} />{h2 === 'shikha' && <path d="M0 -332 Q-8 -358 6 -368" stroke={hair} strokeWidth={9} fill="none" strokeLinecap="round" />}</g>
            : h2 === 'pagdi' ? <g><path d="M-64 -286 Q-66 -362 8 -366 Q82 -362 74 -286 Q44 -304 -10 -302 Q-44 -304 -64 -286 Z" fill={hat} stroke={O} strokeWidth={4} strokeLinejoin="round" />{[-330, -316, -302].map((yy, i) => <path key={i} d={`M${-60 + i * 4} ${yy} Q8 ${yy - 16} ${70 - i * 4} ${yy}`} stroke="#00000040" strokeWidth={3} fill="none" />)}</g>
            : h2 === 'topi' ? <path d="M-52 -308 Q-44 -358 8 -356 Q62 -358 68 -308 Q8 -326 -52 -308 Z" fill="#F4F0E6" stroke={O} strokeWidth={4} strokeLinejoin="round" />
            : h2 === 'curly' ? <g fill={hair} stroke={O} strokeWidth={3}>{[-44, -22, 0, 22, 44, 66].map((cx, i) => <circle key={i} cx={cx} cy={-322 + Math.abs(cx - 10) * 0.2 + (i % 2) * -6} r={20} />)}</g>
            : <path d="M-58 -282 Q-46 -346 14 -340 Q68 -334 70 -284 Q40 -308 -12 -300 Z" fill={hair} stroke={O} strokeWidth={3} />}
            {wr && <g stroke={ear} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.75}><path d="M-6 -318 Q20 -324 48 -318 M0 -308 Q22 -313 44 -308" /><path d="M44 -252 Q52 -240 54 -230" /></g>}
            {tilak && <g><path d="M-4 -318 H26 M-2 -311 H24 M0 -304 H22" stroke="#fff6e0" strokeWidth={3.4} strokeLinecap="round" /><circle cx={11} cy={-296} r={4.4} fill="#C8301E" /></g>}
            {bindi && <circle cx={11} cy={-298} r={4.6} fill="#C8301E" />}
            <path d={`M64 -268 Q${74 + 8 * noseK} -256 64 -248`} fill={skin} stroke={O} strokeWidth={3} strokeLinecap="round" />
            {hairStyle === 'bun' && !h2 && <circle cx={4} cy={-348} r={26} fill={hair} stroke={O} strokeWidth={3} />}</g>
            {closed ? (
              <path d={m === 'laugh' ? 'M24 -272 Q36 -290 48 -272' : 'M24 -278 Q36 -272 48 -278'} stroke={O} strokeWidth={4} fill="none" strokeLinecap="round" />
            ) : (
              <>
                <circle cx={36} cy={-278} r={eyeR} fill="#fff" stroke={O} strokeWidth={3} />
                <circle cx={m === 'shock' && !look ? 38 : pupX} cy={pupY} r={m === 'shock' ? 4 : 6} fill={O} />
                {m === 'angry' && (
                  <>
                    <path d="M21 -295 H52 V-272 Z" fill={skin} />
                    <path d="M22 -291 L50 -275" stroke={O} strokeWidth={3.5} strokeLinecap="round" />
                  </>
                )}
                {m === 'smug' && (
                  <>
                    <path d="M22 -293 H50 V-282 H22 Z" fill={skin} />
                    <path d="M23 -282 H49" stroke={O} strokeWidth={3.5} strokeLinecap="round" />
                  </>
                )}
              </>
            )}
            {lashes && <path d="M44 -286 L52 -292 M41 -290 L46 -298 M47 -280 L56 -283" stroke={O} strokeWidth={3} strokeLinecap="round" />}
            {m ? (
              <path d={BROW[m]} stroke={O} strokeWidth={browK} fill="none" strokeLinecap="round" />
            ) : sad ? (
              <path d="M24 -296 L50 -306" stroke={O} strokeWidth={4} strokeLinecap="round" />
            ) : (
              <path d="M26 -300 Q38 -308 50 -300" stroke={O} strokeWidth={4} fill="none" strokeLinecap="round" />
            )}
            {glasses && (
              <>
                <circle cx={38} cy={-278} r={21} fill="#ffffff22" stroke={O} strokeWidth={3} />
                <path d="M17 -280 L-8 -286" stroke={O} strokeWidth={3} />
              </>
            )}
            {mustache && <path d="M48 -256 Q62 -266 76 -256 Q62 -250 48 -256 Z" fill={mustache} stroke={O} strokeWidth={2} />}
            {(m === 'happy' || m === 'laugh' || m === 'smug') && <circle cx={50} cy={-256} r={9} fill="#e0695a" opacity={0.35} />}
            {m === 'worried' && <path d="M68 -334 Q57 -318 68 -311 Q79 -318 68 -334 Z" fill="#9fd8f2" stroke={O} strokeWidth={2} />}
            {m === 'sad' && <path d="M44 -262 Q37 -251 44 -244 Q51 -251 44 -262 Z" fill="#9fd8f2" stroke={O} strokeWidth={2} />}
            {talking ? (
              <ellipse cx={60} cy={-240} rx={mrx} ry={mry} fill="#3b1a14" />
            ) : m === 'shock' ? (
              <ellipse cx={52} cy={-236} rx={9} ry={13} fill="#3b1a14" stroke={O} strokeWidth={3} />
            ) : m === 'laugh' ? (
              <>
                <path d="M34 -248 Q50 -214 66 -248 Z" fill="#3b1a14" stroke={O} strokeWidth={3} strokeLinejoin="round" />
                <path d="M42 -231 Q50 -223 59 -232 Q51 -237 42 -231 Z" fill="#d9645a" />
              </>
            ) : m === 'happy' ? (
              <path d="M44 -242 Q58 -226 72 -244" stroke={O} strokeWidth={4} fill="none" strokeLinecap="round" />
            ) : m === 'smug' ? (
              <path d="M46 -240 Q60 -232 74 -250" stroke={O} strokeWidth={4} fill="none" strokeLinecap="round" />
            ) : m === 'worried' ? (
              <path d="M46 -238 Q52 -244 58 -238 Q64 -232 70 -238" stroke={O} strokeWidth={4} fill="none" strokeLinecap="round" />
            ) : m === 'angry' ? (
              <path d="M46 -234 Q58 -248 70 -234" stroke={O} strokeWidth={4} fill="none" strokeLinecap="round" />
            ) : m === 'sad' ? (
              <path d="M48 -236 Q58 -246 68 -236" stroke={O} strokeWidth={4} fill="none" strokeLinecap="round" />
            ) : smile ? (
              <path d="M44 -242 Q58 -226 72 -244" stroke={O} strokeWidth={4} fill="none" strokeLinecap="round" />
            ) : sad ? (
              <path d="M48 -236 Q58 -246 68 -236" stroke={O} strokeWidth={4} fill="none" strokeLinecap="round" />
            ) : (
              <path d="M48 -242 Q58 -237 66 -243" stroke={O} strokeWidth={4} fill="none" strokeLinecap="round" />
            )}
          </g>
          <polyline points={armPts} fill="none" stroke={O} strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" />
          <polyline points={armPts} fill="none" stroke={shirt} strokeWidth={38} strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={hand[0]} cy={hand[1]} r={23} fill={skin} stroke={O} strokeWidth={4} />
          {holding && holding(hand[0], hand[1])}
        </g>
      </g>
    </g>
  );
};
