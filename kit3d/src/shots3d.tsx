import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { R } from './data';
import { seg, eio, eob } from './theme';
import * as W from './w3d';
const { Char, Cam, Sky, Dust3, Flowers, Sack, Temple, Tapri, Bench, Bin, Tree, Lamp, House, Ground, Wall, Bird3, Scale, useTex } = W;
type SP = { t0: number; dur: number };
export const A = (n: number) => R(n);
export const k1 = (v: number) => Math.min(1, v);
export const sh = (f: number, a = 0.012): [number, number, number] => [Math.sin(f / 37) * a, Math.cos(f / 29) * a, 0];
export const add = (p: [number, number, number], q: [number, number, number]): [number, number, number] => [p[0] + q[0], p[1] + q[1], p[2] + q[2]];
export const lerp3 = (a: number[], b: number[], t: number): [number, number, number] => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
export const blink = (f: number) => f % 110 > 105;

export const KISHAN = { skin: '#9A6339', shirt: '#6E8FB0', pants: '#4a4f6a', scarf: '#E8A317', mustache: true, hair: '#15110e', head: [0.92, 1.1, 0.95] as [number, number, number] };
export const TOPI = { skin: '#A8693B', shirt: '#C8451E', pants: '#5b4636', hs: 'topi' as const, head: [1.12, 0.95, 1.05] as [number, number, number], bw: 1.18, mustache: true, hair: '#15110e' };
export const CURLY = { skin: '#C48A5A', shirt: '#5F9D7A', pants: '#3d3a4f', hs: 'curly' as const, head: [0.86, 1.12, 0.95] as [number, number, number], bw: 0.82, glasses: true, hair: '#1b140f' };

export const Stage3: React.FC<{ children: React.ReactNode; warm?: string; amb?: number; key2?: number }> = ({ children, warm = '#FFFFFF', amb = 0.9, key2 = 2.6 }) => (
  <AbsoluteFill>
    <ThreeCanvas width={1080} height={1920} camera={{ position: [0, 2, 8], fov: 36, near: 0.1, far: 300 }}>
      <ambientLight intensity={amb} color="#FFF4E6" />
      <hemisphereLight args={['#FFD9A8', '#8a6a6a', 0.7]} />
      <directionalLight position={[6, 8, 10]} intensity={key2} color={warm} />
      {children}
    </ThreeCanvas>
  </AbsoluteFill>
);
export const Pop: React.FC<{ at: number; f: number; style: React.CSSProperties; children: React.ReactNode }> = ({ at, f, style, children }) => {
  const k = eob(k1(seg(f / 30, at, at + 0.35)));
  return <div style={{ position: 'absolute', transform: `scale(${k})`, opacity: k, transformOrigin: 'center', ...style }}>{children}</div>;
};
export const Bubble: React.FC<{ text: string; f: number; at: number; x: number; y: number }> = ({ text, f, at, x, y }) => (
  <Pop at={at} f={f} style={{ left: x, top: y, background: '#fff', border: '6px solid #1b110b', borderRadius: 40, padding: '14px 34px', fontFamily: 'Inter', fontWeight: 900, fontSize: 52, color: '#1b110b' }}>{text}</Pop>
);
export const Houses: React.FC<{ z?: number; from?: number; n?: number; seed?: number }> = ({ z = -9, from = -40, n = 16, seed = 0 }) => (
  <>{Array.from({ length: n }, (_, i) => <House key={i} pos={[from + i * 5.4, 0, z - (i % 3) * 1.6]} w={4.5} h={4.2 + ((i + seed) % 4) * 1.7} d={3.2} c={['#c98f7c', '#d8b48a', '#b98a9a', '#cda46e'][(i + seed) % 4]} seed={i} />)}</>
);

/** rows 1-2: the chai tapri. neighbours laugh, Kishan crosses in front. camera arcs in from low angle. */
export const T1: React.FC<SP> = ({ dur }) => {
  const f = useCurrentFrame(), p = eio(k1(f / dur)), t = f / 30;
  const T = useTex();
  const kx = -7 + 15 * eio(k1(f / (dur + 20)));
  return (
    <>
      <Stage3 warm="#FFD9B0">
        <Cam pos={add(lerp3([7.5, 1.1, 14.5], [-1.0, 1.6, 11.5], p), sh(f))} look={[0.2, 1.9, 0]} fov={40} />
        <Sky tex={T.sky} />
        <Ground />
        <Houses z={-7} from={-34} />
        {[-14, -6, 9, 17].map((x, i) => <Tree key={x} pos={[x, 0, -4.2]} s={1 + i * 0.1} />)}
        {[-10, 2, 14].map((x) => <Lamp key={x} pos={[x, 0, -2.4]} on={0.5} />)}
        <Tapri pos={[0, 0, 0]} s={1} f={f} />
        <Bench pos={[-3.9, 0, 1.2]} rot={0.2} />
        <Char pos={[-2.4, 0, 2.0]} ry={0.35} {...TOPI} mood="laugh" talk={0} />
        <Char pos={[2.4, 0, 1.9]} ry={-0.4} {...CURLY} mood={t < 1.7 ? 'laugh' : 'happy'} />
        <Char pos={[kx, 0, 4.6]} ry={Math.PI / 2} {...KISHAN} walk={f * 0.36} blink={blink(f)} look={[3, 0]} />
        <Dust3 f={f} n={60} c={[0, 3, 2]} />
      </Stage3>
      <Bubble text="Pagal hai!" f={f} at={0.4} x={130} y={330} />
    </>
  );
};
/** row 3: pre-dawn. tracking shot from the front, Kishan walks toward the camera-right, street slides past. */
export const T2: React.FC<SP> = ({ dur }) => {
  const f = useCurrentFrame(), p = eio(k1(f / dur));
  const T = useTex();
  const kx = -2 + f * 0.085;
  return (
    <>
      <Stage3 warm="#9FB4FF" amb={0.75} key2={2.0}>
        <Cam pos={add(lerp3([kx + 7.5, 0.9, 10.0], [kx + 5.5, 1.6, 7.6], p), sh(f, 0.02))} look={[kx, 1.7, 0]} fov={36} />
        <Sky tex={T.skyNight} fog="#7B6A96" fogNear={14} fogFar={60} sun={[24, 12, -70]} sunSize={14} moon />
        <Ground />
        <Houses z={-8} from={-44} seed={1} />
        {Array.from({ length: 12 }, (_, i) => <Lamp key={i} pos={[-30 + i * 6, 0, -2.6]} />)}
        {[-6, 3, 12, 20].map((x, i) => <Tree key={x} pos={[x, 0, -4.8]} s={1 + i * 0.1} c="#4d6a62" />)}
        <Char pos={[kx, 0, 0]} ry={Math.PI / 2 - 0.5} {...KISHAN} walk={f * 0.38} blink={blink(f)} look={[2, 0]} carry />
        <Dust3 f={f} n={50} c={[kx, 3, 0]} col="#cfd6ff" />
      </Stage3>
      <Pop at={0.1} f={f} style={{ left: 380, top: 190, background: '#2B2B3A', border: '5px solid #1b110b', borderRadius: 26, padding: '12px 36px', fontFamily: 'Inter', fontWeight: 900, fontSize: 60, color: '#F5C84B' }}>4:00 AM</Pop>
    </>
  );
};
/** row 4: behind the temple. brick wall, bin, wilted heap. low-angle dolly as Kishan arrives. */
export const T3: React.FC<SP> = ({ dur }) => {
  const f = useCurrentFrame(), p = eio(k1(f / dur)), t = f / 30;
  const T = useTex();
  const arrive = eio(k1(seg(t, 0, dur / 30 - 0.4)));
  const kx = -3.4 + 3.8 * arrive;
  return (
    <Stage3 warm="#FFC8A0">
      <Cam pos={add(lerp3([-3.5, 0.8, 10.5], [3.5, 1.3, 10.0], p), sh(f))} look={[0.8, 1.9, -0.5]} fov={42} />
      <Sky tex={T.skyNight} fog="#C58A8A" fogNear={10} fogFar={48} sun={[-26, 8, -60]} sunSize={16} />
      <Ground road={false} />
      <Wall pos={[0, 0, -3.2]} w={44} h={7.5} />
      <Lamp pos={[-6, 0, -2.2]} on={0.8} /><Lamp pos={[9, 0, -2.2]} on={0.8} />
      <Bin pos={[4.6, 0, -2.0]} s={1.25} />
      <Flowers count={230} w={5} d={3} h={1.5} seed={3} wilt pos={[2.4, 0, -0.8]} size={1.05} />
      <Char pos={[kx, 0, 1.2]} ry={Math.PI / 2 - 0.6} {...KISHAN} walk={arrive < 0.98 ? f * 0.36 : undefined} mood={arrive < 0.98 ? 'neutral' : 'shock'} look={[3, 2]} blink={blink(f)} />
      <Dust3 f={f} n={50} c={[1, 3, 0]} />
    </Stage3>
  );
};
/** rows 5-6: close-up. temple far behind in warm haze, wilted heap in front, petals rising. camera pushes in and tilts up. */
export const T4: React.FC<SP> = ({ dur }) => {
  const f = useCurrentFrame(), p = eio(k1(f / dur)), t = f / 30;
  const T = useTex();
  const happy = t > A(6) - A(5) + 0.1;
  return (
    <Stage3 warm="#FFD0A0" amb={1.0}>
      <Cam pos={add(lerp3([1.3, 1.9, 5.8], [0.45, 2.3, 4.4], p), sh(f, 0.01))} look={lerp3([0, 1.6, 0], [0, 2.3, 0], p)} fov={30} roll={(-0.03 + 0.06 * p)} />
      <Sky tex={T.sky} fogNear={10} fogFar={55} sun={[10, 11, -48]} sunSize={20} />
      <Ground road={false} />
      <Temple pos={[-6, 0, -26]} s={1.6} f={f} />
      {[-10, 6, 12].map((x, i) => <Tree key={x} pos={[x, 0, -14]} s={1.5} c="#8DA46A" />)}
      <Char pos={[0, 0, 0]} ry={-0.28} {...KISHAN} mood={happy ? 'happy' : 'neutral'} look={happy ? [0, 0] : [0, -3]} blink={blink(f)} />
      {Array.from({ length: 15 }, (_, i) => { const a = (i / 14) * Math.PI; return <mesh key={i} position={[-Math.cos(a) * 0.42, 1.98 - Math.sin(a) * 0.1 - 0.05, Math.sin(a) * 0.3 + 0.02]}><sphereGeometry args={[0.1, 10, 8]} /><meshToonMaterial color={i % 2 ? '#F2A516' : '#E8890C'} /></mesh>; })}
      <Flowers count={260} w={5} d={2.4} h={1.1} seed={9} wilt pos={[0, 0, 1.3]} size={1.0} />
      <Dust3 f={f * 2} n={45} c={[0, 2, 1]} col="#F6B84A" size={0.09} box={[5, 4, 3]} />
    </Stage3>
  );
};
/** rows 37-38: aaj wahi log. side-tracking along a lane; a varied queue walks to Kishan's weighing stand. */
export const T5: React.FC<SP> = ({ dur }) => {
  const f = useCurrentFrame(), p = eio(k1(f / dur)), t = f / 30;
  const T = useTex();
  const crowd = [
    { x: -5.5, z: 1.6, c: { skin: '#A8693B', shirt: '#F1E8D6', pants: '#d9d2bf', hs: 'bald' as const, hair: '#e8e4da', beard: true, head: [0.88, 1.1, 0.95] as [number, number, number], bw: 0.88, h: 0.97 }, carry: true },
    { x: -3.6, z: 2.3, c: { skin: '#B5764A', shirt: '#2F8A83', pants: '#3d3a4f', hs: 'pagdi' as const, hat: '#C8451E', head: [1.1, 0.95, 1.02] as [number, number, number], bw: 1.2, mustache: true, hair: '#15110e' }, basket: true },
    { x: -1.7, z: 1.5, c: { skin: '#9A6339', shirt: '#C8451E', pants: '#C8451E', hs: 'shikha' as const, hair: '#15110e', head: [1, 1, 1] as [number, number, number], bw: 1.28, h: 0.95 }, carry: true },
    { x: 0.0, z: 2.4, c: { skin: '#B5764A', shirt: '#4a78a8', pants: '#5b4636', hs: 'curly' as const, hair: '#15110e', head: [1.12, 1.06, 1.05] as [number, number, number], h: 0.6 }, carry: false },
    { x: 1.4, z: 1.7, c: { skin: '#C08A5C', shirt: '#E8A317', pants: '#3d3a4f', hs: 'short' as const, glasses: true, head: [0.84, 1.16, 0.95] as [number, number, number], bw: 0.8, hair: '#2a2420' }, carry: true },
  ];
  const adv = 3.0 * eio(k1(f / (dur + 8)));
  return (
    <Stage3 warm="#FFD9B0">
      <Cam pos={add(lerp3([-2.0, 1.5, 12.5], [3.0, 1.3, 11.0], p), sh(f))} look={lerp3([0.5, 1.6, 1.2], [3.2, 1.7, 1.0], p)} fov={38} />
      <Sky tex={T.sky} fogNear={14} fogFar={64} sun={[28, 9, -60]} sunSize={20} />
      <Ground />
      <Houses z={-8} from={-36} seed={2} />
      {[-12, -2, 10, 20].map((x, i) => <Tree key={x} pos={[x, 0, -4.4]} s={1.1} />)}
      {[-8, 4, 16].map((x) => <Lamp key={x} pos={[x, 0, -2.4]} on={0.4} />)}
      <Scale pos={[5.2, 0, 0.8]} s={1} />
      <Char pos={[6.8, 0, 1.6]} ry={-Math.PI / 2 + 0.4} {...KISHAN} mood={t > A(38) - A(37) ? 'happy' : 'happy'} blink={blink(f)} look={[-2, 0]} />
      {crowd.map((c, i) => <Char key={i} pos={[c.x + adv, 0, c.z]} ry={Math.PI / 2 - 0.12} {...c.c} walk={f * 0.34 + i * 1.7} mood="happy" carry={c.carry} basket={(c as any).basket} />)}
      <Sack pos={[4.3, 0, 2.6]} s={1.2} /><Sack pos={[4.9, 0, 3.0]} s={1.0} rot={0.8} />
      <Dust3 f={f} n={50} c={[2, 3, 2]} />
    </Stage3>
  );
};
export const SHOTS3D = [
  { r: 1, C: T1 }, { r: 3, C: T2 }, { r: 4, C: T3 }, { r: 5, C: T4 },
];
