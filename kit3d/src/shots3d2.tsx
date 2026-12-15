import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { seg, eio, eob, eo } from './theme';
import { lip } from './chars';
import * as W from './w3d';
import { Stage3, Pop, Bubble, Houses, sh, add, lerp3, blink, A, k1, KISHAN, TOPI, CURLY } from './shots3d';
const { Char, Cam, Sky, Dust3, Flowers, Sack, Temple, Bin, Tree, Lamp, Ground, Wall, Scale, useTex } = W;
type SP = { t0: number; dur: number };
type V3 = [number, number, number];

const PUJARI = { skin: '#B5764A', shirt: '#F1E8D6', pants: '#F1E8D6', scarf: '#E07A1F', hs: 'shikha' as const, hair: '#8f8a82', head: [1.1, 0.95, 1.05] as V3, bw: 1.25, mustache: true, tilak: true };
const WALA = { skin: '#C08A5C', shirt: '#9B3A56', pants: '#4a3a3a', hs: 'bald' as const, hair: '#6b6b6b', beard: true, glasses: true, head: [1.06, 0.95, 1.05] as V3, bw: 1.32 };
const tk = (who: string, t: number) => lip(who, t) * 0.2;

/* ---------- backgrounds */
const Courtyard3: React.FC<{ f: number; z?: number }> = ({ f, z = -12 }) => {
  const T = useTex();
  return (
    <>
      <Sky tex={T.sky} fogNear={16} fogFar={80} sun={[20, 12, -70]} sunSize={20} />
      <Ground road={false} />
      <Temple pos={[0, 0, z]} s={1.25} f={f} />
      {[-9, 9].map((x) => <Tree key={x} pos={[x, 0, z + 4]} s={1.3} />)}
      <Lamp pos={[-5, 0, -2]} on={0.4} /><Lamp pos={[5, 0, -2]} on={0.4} />
    </>
  );
};
const Street3: React.FC<{ seed?: number }> = ({ seed = 0 }) => {
  const T = useTex();
  return (
    <>
      <Sky tex={T.sky} fogNear={14} fogFar={64} sun={[-28, 9, -60]} sunSize={20} />
      <Ground />
      <Houses z={-8} from={-36} seed={seed} />
      {[-12, -2, 10, 19].map((x) => <Tree key={x} pos={[x, 0, -4.4]} s={1.1} />)}
      {[-8, 4, 16].map((x) => <Lamp key={x} pos={[x, 0, -2.4]} on={0.4} />)}
    </>
  );
};
const Roof3: React.FC<{ f: number; spread?: number }> = ({ f, spread = 1 }) => {
  const T = useTex();
  return (
    <>
      <Sky tex={T.sky} fogNear={20} fogFar={90} sun={[26, 14, -70]} sunSize={22} />
      <mesh rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[60, 40]} /><meshToonMaterial color="#C9B79A" /></mesh>
      <W.Toon geo={<boxGeometry args={[40, 1.1, 0.5]} />} color="#E0D2B6" pos={[0, 0.55, -4]} line={0.02} />
      <W.Toon geo={<boxGeometry args={[0.5, 1.1, 20]} />} color="#E0D2B6" pos={[-9, 0.55, 5]} line={0.02} />
      <W.Toon geo={<boxGeometry args={[0.5, 1.1, 20]} />} color="#E0D2B6" pos={[9, 0.55, 5]} line={0.02} />
      <W.Toon geo={<cylinderGeometry args={[1.2, 1.2, 2.2, 16]} />} color="#5f8399" pos={[-6.5, 1.1, -2.5]} />
      <Houses z={-18} from={-40} n={14} seed={3} />
      <mesh position={[0.5, 0.04, 1.2]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[9, 4.4]} /><meshToonMaterial color="#F3EBDD" /></mesh>
      <group scale={[1, spread, 1]}><Flowers count={Math.floor(520 * Math.min(1, 0.15 + spread))} w={8.4} d={4.1} h={0.12} seed={21} pos={[0.5, 0.06, 1.2]} size={0.95} /></group>
      <Bird f={f} />
    </>
  );
};
const Bird: React.FC<{ f: number }> = ({ f }) => <>{[0, 1, 2].map((i) => <W.Bird3 key={i} pos={[-6 + i * 1.6 + f * 0.02, 9 + i * 0.5, -14]} f={f + i * 4} s={0.9} />)}</>;

const Panel: React.FC<{ at: number; f: number; x: number; y: number; big: string; small?: string; col?: string }> = ({ at, f, x, y, big, small, col = '#B3301C' }) => (
  <Pop at={at} f={f} style={{ left: x, top: y, background: '#FFF7DF', border: '6px solid #1b110b', borderRadius: 34, padding: '16px 40px', textAlign: 'center', fontFamily: 'Inter', fontWeight: 900 }}>
    <div style={{ fontSize: 84, color: col, lineHeight: 1 }}>{big}</div>{small && <div style={{ fontSize: 34, color: '#6a5a48', marginTop: 6 }}>{small}</div>}
  </Pop>
);
const Q: React.FC<{ at: number; f: number; x: number; y: number; ch: string }> = ({ at, f, x, y, ch }) => (
  <Pop at={at} f={f} style={{ left: x, top: y, width: 130, height: 130, borderRadius: 65, background: '#fff', border: '6px solid #1b110b', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Inter', fontWeight: 900, fontSize: 90, color: '#B3301C' }}>{ch}</Pop>
);

/** generic two-person medium shot. camera arcs/pushes. */
const Two: React.FC<{ t0: number; dur: number; left: any; right: any; ls: string; rs: string; bg: React.ReactNode; moodL?: any; moodR?: any; cam?: [V3, V3]; look?: V3; extra?: React.ReactNode; over?: (f: number, t: number) => React.ReactNode; gl?: any; gr?: any; warm?: string }> = ({ t0, dur, left, right, ls, rs, bg, moodL = 'neutral', moodR = 'neutral', cam = [[0.6, 1.5, 11.2], [-0.3, 1.8, 9.2]], look = [0, 1.9, 0], extra, over, gl, gr, warm }) => {
  const f = useCurrentFrame(), p = eio(k1(f / dur)), t = t0 + f / 30;
  return (
    <>
      <Stage3 warm={warm ?? '#FFD9B0'}>
        <Cam pos={add(lerp3(cam[0], cam[1], p), sh(f))} look={look} fov={34} />
        {bg}
        <Char pos={[-0.95, 0, 0]} ry={1.0} {...left} mood={moodL} talk={tk(ls, t)} gest={tk(ls, t) > 0 ? gl ?? 'talk' : undefined} gt={f} blink={blink(f)} look={[3, 0]} />
        <Char pos={[0.95, 0, 0]} ry={-1.0} {...right} mood={moodR} talk={tk(rs, t)} gest={tk(rs, t) > 0 ? gr ?? 'talk' : undefined} gt={f} blink={blink(f + 40)} look={[-3, 0]} />
        {extra}
        <Dust3 f={f} n={40} c={[0, 3, 0]} />
      </Stage3>
      {over?.(f, t)}
    </>
  );
};
/** generic single close-up */
const Close: React.FC<{ t0: number; dur: number; who: any; speak?: string; bg: React.ReactNode; mood?: any; moodFn?: (t: number) => any; ry?: number; extra?: React.ReactNode; over?: (f: number, t: number) => React.ReactNode; fov?: number; camA?: V3; camB?: V3 }> = ({ t0, dur, who, speak, bg, mood = 'neutral', moodFn, ry = -0.3, extra, over, fov = 30, camA = [1.2, 2.2, 5.2], camB = [0.4, 2.3, 4.0] }) => {
  const f = useCurrentFrame(), p = eio(k1(f / dur)), t = t0 + f / 30;
  const tt = speak ? tk(speak, t) : 0;
  return (
    <>
      <Stage3 warm="#FFD0A0" amb={1.0}>
        <Cam pos={add(lerp3(camA, camB, p), sh(f, 0.01))} look={[0, 2.3, 0]} fov={fov} roll={-0.02 + 0.04 * p} />
        {bg}
        <Char pos={[0, 0, 0]} ry={ry} {...who} mood={moodFn ? moodFn(t) : mood} talk={tt} blink={blink(f)} look={[0, 0]} />
        {extra}
        <Dust3 f={f} n={35} c={[0, 2, 1]} box={[6, 4, 4]} />
      </Stage3>
      {over?.(f, t)}
    </>
  );
};
const Notes: React.FC<{ n?: number; pos: V3; s?: number; rot?: number }> = ({ n = 6, pos, s = 1, rot = 0 }) => (
  <group position={pos} scale={s} rotation={[0, rot, 0]}>{Array.from({ length: n }, (_, i) => <W.Toon key={i} geo={<boxGeometry args={[0.7, 0.025, 0.34]} />} color="#8FB58C" pos={[Math.sin(i * 2) * 0.03, 0.03 * i, Math.cos(i * 3) * 0.03]} rot={[0, (i - 3) * 0.08, 0]} line={0.06} />)}</group>
);
const Garland3: React.FC = () => <>{Array.from({ length: 15 }, (_, i) => { const a = (i / 14) * Math.PI; return <mesh key={i} position={[-Math.cos(a) * 0.42, 1.98 - Math.sin(a) * 0.1 - 0.05, Math.sin(a) * 0.3 + 0.02]}><sphereGeometry args={[0.1, 10, 8]} /><meshToonMaterial color={i % 2 ? '#F2A516' : '#E8890C'} /></mesh>; })}</>;

// ---------------------------------------------------------------- shots
export const U4: React.FC<SP> = (p) => <Two {...p} left={TOPI} right={KISHAN} ls="neigh" rs="kishan" bg={<Street3 seed={1} />} moodL="smug" moodR="neutral" />;
export const U5: React.FC<SP> = (p) => <Close {...p} who={KISHAN} mood="happy" bg={<Street3 seed={2} />} extra={<Garland3 />} camA={[0.8, 2.3, 4.6]} camB={[0.3, 2.35, 3.6]} />;
export const U6: React.FC<SP> = ({ t0, dur }) => {
  const f = useCurrentFrame(), p = eio(k1(f / dur)), t = t0 + f / 30;
  const heap = 0.35 + 0.65 * k1(seg(t, A(10), A(11) + 0.6));
  return (
    <>
      <Stage3 warm="#FFD9B0">
        <Cam pos={add(lerp3([-6, 0.9, 13], [3, 4.5, 10.5], p), sh(f))} look={[0, 2.2 + 1.2 * p, -6]} fov={44} />
        <Courtyard3 f={f} z={-13} />
        <Bin pos={[5.4, 0, -4.4]} s={1.4} />
        <group scale={[1, heap, 1]} position={[-3.4, 0, -4]}><Flowers count={300} w={6.4} d={3.4} h={1.8} seed={4} wilt size={1.2} /></group>
        <Dust3 f={f} n={50} c={[0, 3, -4]} />
      </Stage3>
      <Panel at={A(10) - A(10) + 0.5} f={f} x={330} y={250} big="200 kilo" small="phool, roz" />
    </>
  );
};
export const U7: React.FC<SP> = ({ t0, dur }) => {
  const f = useCurrentFrame(), p = eio(k1(f / dur)), t = t0 + f / 30;
  const tt = tk('pujari', t);
  return (
    <>
      <Stage3 warm="#FFD9B0">
        <Cam pos={add(lerp3([-3.0, 1.2, 12.2], [1.4, 1.8, 10.5], p), sh(f))} look={[0.3, 1.9, 0]} fov={36} />
        <Courtyard3 f={f} />
        <Char pos={[-0.9, 0, 0]} ry={0.9} {...PUJARI} mood="worried" talk={tt} gest="talk" gt={f} blink={blink(f)} look={[3, 2]} />
        {[0, 1, 2, 3].map((i) => { const q = eio(k1(seg(t, A(13) + i * 0.18, A(13) + 1.1 + i * 0.18))); return <W.Toon key={i} geo={<boxGeometry args={[0.7, 0.03, 0.34]} />} color="#8FB58C" pos={[-0.2 + q * 1.8, 1.7 - q * 1.1 + Math.sin(q * 3.1) * 0.5, 0.4 + i * 0.05]} rot={[q * 4 + i, q * 3, 0.3]} line={0.06} />; })}
        <Notes pos={[1.9, 0, 0.7]} n={8} />
        <Dust3 f={f} n={40} c={[0, 3, 0]} />
      </Stage3>
      <Panel at={A(13) - t0 + 0.2} f={f} x={300} y={210} big="₹3,000" small="har mahine" />
    </>
  );
};
export const U8: React.FC<SP> = (p) => <Two {...p} left={KISHAN} right={PUJARI} ls="kishan" rs="" bg={<Courtyard3 f={0} />} moodL="neutral" moodR="neutral" />;
export const U9: React.FC<SP> = ({ t0, dur }) => (
  <Close t0={t0} dur={dur} who={PUJARI} bg={<Courtyard3 f={0} z={-14} />} ry={0.25} fov={29} camA={[0.4, 2.4, 5.4]} camB={[-0.3, 2.35, 4.0]}
    moodFn={(t) => (t < A(18) ? 'neutral' : t < A(19) ? 'shock' : 'happy')}
    over={(f, t) => (t >= A(18) && t < A(19) + 0.2 ? <Q at={A(18) - t0 + 0.05} f={f} x={780} y={300} ch="…" /> : null)} />
);
export const U10: React.FC<SP> = ({ t0, dur }) => {
  const f = useCurrentFrame(), p = eio(k1(f / dur));
  const T = useTex();
  return (
    <>
      <Stage3 warm="#FFD9B0">
        <Cam pos={add(lerp3([3.2, 1.9, 4.2], [-2.6, 1.4, 3.6], p), sh(f, 0.01))} look={[0, 0.8, 0]} fov={32} />
        <Sky tex={T.sky} fogNear={14} fogFar={50} sun={[-10, 8, -40]} sunSize={16} />
        <Ground road={false} />
        <W.Toon geo={<boxGeometry args={[4, 0.12, 2.2]} />} color="#9a6a3e" pos={[0, 0.5, 0]} line={0.015} />
        {[-1.8, 1.8].map((x) => <W.Toon key={x} geo={<boxGeometry args={[0.16, 0.5, 0.16]} />} color="#6a4a30" pos={[x, 0.25, 0.9]} line={0.03} />)}
        {[0, 1, 2].map((i) => <Notes key={i} n={9} s={1.6} pos={[-0.9 + i * 0.9, 0.56, Math.sin(i) * 0.2]} rot={i * 0.3} />)}
        <Char pos={[0, 0, -2.4]} ry={0.15} {...KISHAN} mood="happy" blink={blink(f)} />
        <Dust3 f={f} n={30} c={[0, 2, 0]} box={[8, 4, 6]} />
      </Stage3>
      <Panel at={0.15} f={f} x={300} y={250} big="₹3,000" small="kharcha bach gaya" col="#2F8A57" />
    </>
  );
};
export const U11: React.FC<SP> = ({ t0, dur }) => {
  const f = useCurrentFrame(), p = eio(k1(f / dur)), t = t0 + f / 30;
  const sp2 = k1(seg(t, A(21), A(21) + 1.4));
  return (
    <Stage3 warm="#FFF0D0">
      <Cam pos={add(lerp3([-6.5, 4.5, 11], [5, 3.0, 9], p), sh(f))} look={[0.3, 0.8, 1]} fov={38} />
      <Roof3 f={f} spread={sp2} />
      <Char pos={[-2 + sp2 * 4, 0, 3.4]} ry={Math.PI / 2 - 0.5} {...KISHAN} walk={sp2 < 1 ? f * 0.34 : undefined} mood="happy" blink={blink(f)} look={[3, 3]} carry />
    </Stage3>
  );
};
export const U12: React.FC<SP> = (p) => <Two {...p} left={KISHAN} right={WALA} ls="" rs="wala" bg={<Roof3 f={0} />} moodL="neutral" moodR="neutral" warm="#FFF0D0"
  extra={<group position={[1.9, 0, 1.6]}>{[0, 1, 2, 3, 4].map((i) => <W.Toon key={i} geo={<cylinderGeometry args={[0.035, 0.035, 1.2, 6]} />} color="#B5642B" pos={[i * 0.09, 0.6, 0]} rot={[0, 0, (i - 2) * 0.06]} line={0.1} />)}</group>} />;
export const U13: React.FC<SP> = ({ t0, dur }) => (
  <Close t0={t0} dur={dur} who={KISHAN} speak="kishan" mood="happy" bg={<Roof3 f={0} />} ry={0.3} camA={[-1.0, 2.3, 4.8]} camB={[-0.3, 2.35, 3.8]}
    over={(f) => <Panel at={A(24) - t0 + 0.15} f={f} x={660} y={250} big="₹40" small="per kilo" />} />
);
export const U14: React.FC<SP> = ({ t0, dur }) => {
  const f = useCurrentFrame(), p = eio(k1(f / dur)), t = t0 + f / 30;
  const T = useTex();
  const line = (txt: string, at: number, col = '#2b2f4a', size = 72) => <div style={{ opacity: k1(seg(t, at, at + 0.35)), transform: `translateX(${(1 - eo(k1(seg(t, at, at + 0.35)))) * -40}px)`, fontFamily: 'Lora', fontWeight: 700, fontSize: size, color: col, marginTop: 24 }}>{txt}</div>;
  const tot = eob(k1(seg(t, A(27), A(27) + 0.45)));
  return (
    <>
      <Stage3 warm="#FFD9B0">
        <Cam pos={add(lerp3([0, 7.0, 4.2], [0.6, 6.0, 3.4], p), sh(f, 0.01))} look={[0, 0, 0]} fov={36} />
        <mesh rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[40, 40]} /><meshToonMaterial color="#8a5a38" /></mesh>
        <W.Toon geo={<boxGeometry args={[4.8, 0.1, 6.4]} />} color="#FBF6E8" pos={[0, 0.05, 0]} rot={[0, -0.03, 0]} line={0.01} />
        <W.Toon geo={<cylinderGeometry args={[0.05, 0.05, 2.4, 8]} />} color="#C8451E" pos={[2.8, 0.1, 1.2]} rot={[Math.PI / 2, 0, 0.5]} />
      </Stage3>
      <div style={{ position: 'absolute', left: 150, top: 330, width: 780, fontFamily: 'Lora', textAlign: 'center' }}>
        <div style={{ fontFamily: 'Lora', fontWeight: 700, fontSize: 56, color: '#6B2234' }}>Ek mahine ka hisaab</div>
        {line('600 kilo', A(25) - t0 + 0.3)}
        {line('× ₹40 / kilo', A(26) - t0 + 0.1)}
        <div style={{ height: 6, background: '#2b2f4a', width: 560, margin: '26px auto', opacity: k1(seg(t, A(26) + 0.9, A(26) + 1.2)) }} />
        <div style={{ transform: `scale(${tot})`, opacity: tot, fontSize: 120, color: '#2F8A57', fontWeight: 700, border: '8px solid #2F8A57', borderRadius: 80, padding: '6px 30px', display: 'inline-block' }}>₹24,000</div>
      </div>
    </>
  );
};
export const U15: React.FC<SP> = ({ t0, dur }) => {
  const f = useCurrentFrame(), t = t0 + f / 30;
  const p = eio(k1(seg(t, A(28), A(29) + 0.3)));
  const cx = -5 + 10 * p;
  return (
    <>
      <Stage3 warm="#FFD9B0">
        <Cam pos={add([cx, 1.9, 11], sh(f))} look={[cx, 1.8, 0]} fov={36} />
        <Courtyard3 f={f} z={-14} />
        <group position={[-6, 0, 0]}>
          <Char pos={[0, 0, 0]} ry={0.5} {...PUJARI} mood="worried" blink={blink(f)} />
          <Notes pos={[1.4, 0, 0.4]} n={7} />
        </group>
        <group position={[6, 0, 0]}>
          <Char pos={[0, 0, 0]} ry={-0.4} {...KISHAN} mood="happy" blink={blink(f)} />
          <Sack pos={[1.6, 0, 0.2]} s={1.3} /><Sack pos={[-1.4, 0, 0.5]} s={1.1} rot={0.7} />
        </group>
        <Dust3 f={f} n={40} c={[cx, 3, 0]} />
      </Stage3>
      <Panel at={A(28) - t0 + 0.1} f={f} x={80} y={300} big="- ₹3,000" small="mandir deta tha" />
      <Panel at={A(29) - t0 - 0.2} f={f} x={620} y={300} big="+ ₹24,000" small="Kishan kamata hai" col="#2F8A57" />
    </>
  );
};
export const U16: React.FC<SP> = (p) => <Two {...p} left={PUJARI} right={KISHAN} ls="pujari" rs="" bg={<Courtyard3 f={0} />} moodL="smug" moodR="neutral"
  over={(f) => <Q at={A(32) - p.t0 + 0.05} f={f} x={470} y={300} ch="%" />} />;
export const U17: React.FC<SP> = ({ t0, dur }) => (
  <Close t0={t0} dur={dur} who={KISHAN} mood="laugh" bg={<Courtyard3 f={0} z={-14} />} ry={-0.2} fov={28} camA={[1.0, 2.3, 6.2]} camB={[0.3, 2.35, 4.8]} />
);
export const U18: React.FC<SP> = ({ t0, dur }) => {
  const f = useCurrentFrame(), p = eio(k1(f / dur)), t = t0 + f / 30;
  const T = useTex();
  const pos: V3[] = [[-9, 0, -6], [-3, 0, -10], [4, 0, -7], [10, 0, -12], [-12, 0, -16], [0, 0, -17], [8, 0, -20], [-6, 0, -22], [14, 0, -4], [-14, 0, -8]];
  return (
    <>
      <Stage3 warm="#FFF0D0">
        <Cam pos={add(lerp3([0, 14, 12], [0, 5.2, 12], p), sh(f))} look={[0, 1.2, -12]} fov={44} />
        <Sky tex={T.sky} fogNear={30} fogFar={140} sun={[-30, 16, -90]} sunSize={30} />
        <Ground road={false} />
        {pos.map((q, i) => { const k = eob(k1(seg(t, A(35) - 0.2 + i * 0.1, A(35) + 0.3 + i * 0.1))); return <group key={i} position={q} scale={0.55 * k}><Temple f={f} s={1} /></group>; })}
        <Houses z={-30} from={-60} n={22} seed={5} />
      </Stage3>
      <Panel at={A(35) - t0} f={f} x={330} y={1020} big="10 mandir" />
    </>
  );
};
export const U19: React.FC<SP> = ({ t0, dur }) => (
  <Close t0={t0} dur={dur} who={PUJARI} mood="shock" bg={<Courtyard3 f={0} z={-14} />} ry={0.25} fov={28} camA={[0.5, 2.4, 4.6]} camB={[0.1, 2.35, 3.4]}
    over={(f) => <Q at={0.1} f={f} x={760} y={300} ch="?" />} />
);
export const U21: React.FC<SP> = ({ t0, dur }) => {
  const f = useCurrentFrame(), p = eio(k1(f / dur)), t = t0 + f / 30;
  const names = ['Shiv Mandir', 'Hanuman Mandir', 'Devi Mandir', 'Sai Mandir'];
  return (
    <>
      <Stage3 warm="#FFD9B0">
        <Cam pos={add(lerp3([1.2, 1.9, 24], [-0.6, 2.1, 22.8], p), sh(f))} look={[0, 2.0, 0]} fov={38} />
        <Street3 seed={3} />
        <W.Toon geo={<boxGeometry args={[7, 3.8, 0.2]} />} color="#FFF7DF" pos={[0, 2.6, 0]} line={0.012} />
        {[-3.3, 3.3].map((x) => <W.Toon key={x} geo={<cylinderGeometry args={[0.1, 0.1, 4.8, 8]} />} color="#6a4a30" pos={[x, 2.4, 0]} />)}
        <Sack pos={[-4.2, 0, 1.2]} s={1.3} /><Sack pos={[4.4, 0, 1.0]} s={1.2} rot={0.6} />
        <Char pos={[4.8, 0, 2.2]} ry={-0.7} {...KISHAN} mood="happy" blink={blink(f)} />
      </Stage3>
      <div style={{ position: 'absolute', left: 190, top: 690, width: 700, textAlign: 'center', fontFamily: 'Lora', fontWeight: 700, color: '#6B2234', transform: `translateY(${p * -10}px)` }}>
        <div style={{ fontSize: 66 }}>Kishan Phool Seva</div>
        {names.map((n, i) => { const k = eob(k1(seg(t, A(40) + 0.1 + i * 0.22, A(40) + 0.5 + i * 0.22))); return <div key={n} style={{ opacity: k, transform: `scale(${0.8 + 0.2 * k})`, fontFamily: 'Inter', fontWeight: 800, fontSize: 46, color: '#1b110b', marginTop: 20 }}><span style={{ color: '#2F8A57' }}>✔ </span>{n}</div>; })}
      </div>
    </>
  );
};
export const U22: React.FC<SP> = ({ t0, dur }) => {
  const f = useCurrentFrame(), p = eio(k1(f / dur)), t = t0 + f / 30;
  const T = useTex();
  const a = eob(k1(seg(t, A(41), A(41) + 0.5))), b = eio(k1(seg(t, A(42) - 0.2, A(42) + 0.7))), c = eob(k1(seg(t, A(43), A(43) + 0.5)));
  return (
    <>
      <Stage3 warm="#FFE4C0">
        <Cam pos={add(lerp3([0, 3.4, 21], [0, 2.6, 17], p), sh(f, 0.01))} look={[0, 1.3, 0]} fov={34} />
        <Sky tex={T.sky} fogNear={20} fogFar={80} sun={[-14, 10, -50]} sunSize={18} />
        <Ground road={false} />
        <group scale={a} position={[-2.1, 0, 0]}><Bin pos={[0, 0, 0]} s={1.5} /><Flowers count={50} w={1.6} d={1.2} h={0.5} seed={2} wilt pos={[0, 2.6, 0]} /></group>
        <W.Toon geo={<boxGeometry args={[1.8 * b, 0.3, 0.3]} />} color="#2F8A57" pos={[-0.9 + 0.9 * b, 1.2, 0]} />
        <mesh position={[1.15, 1.2, 0]} rotation={[0, 0, -Math.PI / 2]} scale={b > 0.9 ? 1 : 0.001}><coneGeometry args={[0.5, 0.9, 4]} /><meshToonMaterial color="#2F8A57" /></mesh>
        <group scale={c} position={[2.3, 0, 0]}><Sack pos={[0, 0, 0]} s={2} /><mesh position={[0, 2.4, 0.7]}><cylinderGeometry args={[0.45, 0.45, 0.1, 20]} /><meshToonMaterial color="#F5C84B" /></mesh></group>
        <Dust3 f={f} n={30} c={[0, 3, 0]} />
      </Stage3>
      <Pop at={A(43) - t0} f={f} style={{ left: 120, top: 190, background: '#6B2234', border: '6px solid #1b110b', borderRadius: 24, padding: '18px 54px', fontFamily: 'Lora', fontStyle: 'italic', fontWeight: 700, fontSize: 78, color: '#fff' }}>Kachra = Kaccha maal</Pop>
    </>
  );
};
