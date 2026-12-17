import React from 'react';
import { useCurrentFrame } from 'remotion';
import { R, RE } from './data';
import { seg, eio, eob } from './theme';
import { lip } from './chars';
import * as W from './w3d';
import { Stage3, Pop, add, lerp3, sh, k1, blink } from './shots3d';
import { Hall, Facade, Chairs, Table, Thali, Glass, Diner, DINESH, GUPTA, LOOKS, TABLES } from './world4';
import { S23 } from './scenes';
const { Char, Cam, Sky, Ground, House, Lamp, Tree, useTex } = W;
type SP = { t0: number; dur: number };
type V3 = [number, number, number];

// ------------------------------------------------------------- guests (arrive during rows 24-27, stay seated afterwards)
type Guest = { tb: number; a: number; look: number; kid?: boolean; at: number };
const PI = Math.PI;
const GUESTS: Guest[] = [
  { tb: 6, a: 0, look: 3, at: 41.8 }, { tb: 6, a: PI / 2, look: 6, at: 42.1 }, { tb: 6, a: PI * 1.5, look: 2, kid: true, at: 42.4 },
  { tb: 2, a: 0, look: 1, at: 43.2 }, { tb: 2, a: PI, look: 4, at: 43.5 },
  { tb: 4, a: PI / 2, look: 5, at: 44.4 }, { tb: 4, a: PI * 1.5, look: 8, at: 44.7 },
  { tb: 1, a: 0, look: 7, at: 45.6 }, { tb: 1, a: PI, look: 9, at: 45.9 },
  { tb: 8, a: 0, look: 1, at: 46.0 }, { tb: 8, a: PI, look: 5, at: 46.3 },
  { tb: 5, a: PI / 2, look: 0, at: 46.2 }, { tb: 5, a: PI * 1.5, look: 3, at: 46.5 },
  { tb: 7, a: 0, look: 4, at: 46.5 }, { tb: 7, a: PI, look: 6, at: 46.8 },
  { tb: 3, a: 0, look: 2, at: 46.7 }, { tb: 3, a: PI, look: 9, at: 47.0 },
  { tb: 9, a: 0, look: 7, at: 46.9 }, { tb: 9, a: PI, look: 8, at: 47.2 },
];
const DOOR: V3 = [1.2, 0, 8.9], MID: V3 = [1.2, 0, 5.4], WALK = 2.0;
const seatPos = (g: Guest): V3 => [TABLES[g.tb][0] + Math.sin(g.a) * 1.3, 0, TABLES[g.tb][2] + Math.cos(g.a) * 1.3];
const GuestC: React.FC<{ g: Guest; T: number; f: number }> = ({ g, T, f }) => {
  if (T < g.at) return null;
  const s = seatPos(g), u = Math.min(1, (T - g.at) / WALK);
  if (u >= 1) return <Diner at={s} ry={g.a + PI} look={g.look} f={f} kid={g.kid} eat={g.look % 2 === 0} />;
  const first = u < 0.35;
  const p = first ? lerp3(DOOR, MID, u / 0.35) : lerp3(MID, s, (u - 0.35) / 0.65);
  const d = first ? [MID[0] - DOOR[0], MID[2] - DOOR[2]] : [s[0] - MID[0], s[2] - MID[2]];
  return <Char pos={[p[0], 0, p[2]]} ry={Math.atan2(d[0], d[1])} {...LOOKS[g.look]} h={g.kid ? 0.62 : 1} walk={f * 0.36 + g.look} />;
};

/** whole world: sky, street, restaurant hall + facade, tables, chairs, guests */
const World: React.FC<{ f: number; T: number; empty?: boolean; right?: boolean; dFood?: boolean; open?: number; dTable?: number }> = ({ f, T, empty, right, dFood, open = 0, dTable = 0 }) => {
  const Tx = useTex();
  const guests = empty ? [] : GUESTS.filter((g) => !right || TABLES[g.tb][0] > 0);
  return (
    <>
      <Sky tex={Tx.sky} fog="#EFA88C" fogNear={70} fogFar={200} sun={[34, 10, -60]} />
      <group position={[0, 0, 16]}><Ground /></group>
      <House pos={[-17, 0, 5]} w={8} h={9} d={5} c="#c98f7c" seed={1} /><House pos={[17, 0, 5]} w={8} h={7} d={5} c="#b98a9a" seed={2} />
      <Lamp pos={[-9.5, 0, 12]} on={0.8} /><Lamp pos={[10.5, 0, 12]} on={0.8} /><Tree pos={[-12.5, 0, 12]} />
      <Hall f={f} lamps={empty ? 0.15 : 1} />
      <Facade open={open} />
      {TABLES.map((p, i) => <group key={i}><Table pos={p} /><Chairs at={p} />
        {(i === dTable && dFood) && <><Thali pos={[p[0], 1.07, p[2] - 0.45]} s={0.9} /><Glass pos={[p[0] + 0.5, 1.17, p[2] - 0.3]} /></>}
        {GUESTS.some((g) => g.tb === i && !empty && T >= g.at + WALK && (!right || p[0] > 0)) && [0, 1].map((k) => <Thali key={k} pos={[p[0] + (k ? 0.45 : -0.45), 1.07, p[2] + (k ? 0.2 : -0.2)]} s={0.75} />)}
      </group>)}
      {guests.map((g, i) => <GuestC key={i} g={g} T={T} f={f} />)}
    </>
  );
};
const useSc = (t0: number, dur: number) => { const f = useCurrentFrame(); const t = f / 30; return { f, t, T: t0 + t, p: eio(k1(f / dur)) }; };
const SEATD: V3 = [-5, -0.25, -5.9];
const tk = (who: string, T: number) => lip(who, T) * 0.3;

/** rows 1-3: hook. Dinesh eats at the window seat, evening light, slow push-in */
export const E1: React.FC<SP> = ({ t0, dur }) => {
  const { f, t, p, T } = useSc(t0, dur);
  return (<>
    <Stage3 warm="#FFD9B0" amb={0.75}>
      <Cam pos={add(lerp3([0.6, 3.0, 1.6], [-2.0, 2.7, -0.4], p), sh(f))} look={[-5.0, 1.45, -5.9]} fov={37} />
      <World f={f} T={T} dFood />
      <Char pos={SEATD} ry={0} {...DINESH} sit mood="happy" gest="talk" gt={f * 1.4} blink={blink(f)} look={[0, 0]} />
    </Stage3>
    <Pop at={R(3) - t0 + 0.55} f={f} style={{ left: 540, top: 470, background: '#2E8B57', border: '7px solid #1b110b', borderRadius: 44, padding: '12px 36px', fontFamily: 'Inter', fontWeight: 900, fontSize: 78, color: '#fff' }}>+₹500</Pop>
  </>);
};
/** rows 4-6: street. three people laugh and point at him */
export const E2: React.FC<SP> = ({ t0, dur }) => {
  const { f, t, p, T } = useSc(t0, dur);
  return (<>
    <Stage3 warm="#FFD9B0">
      <Cam pos={add(lerp3([0.4, 1.8, 25], [0, 2.0, 22.4], p), sh(f))} look={[0, 1.2, 14]} fov={42} />
      <World f={f} T={T} />
      <Char pos={[-1.9, 0, 14]} ry={0.3} {...LOOKS[1]} mood="laugh" gest="point" gt={f} />
      <Char pos={[1.9, 0, 14.2]} ry={-0.3} {...LOOKS[7]} mood="laugh" gest="point" gt={f} />
      <Char pos={[-0.9, 0, 12.3]} ry={0.2} {...LOOKS[4]} mood="laugh" talk={tk('mock', T)} />
      <Char pos={[0.2, 0, 15.2]} ry={0} {...DINESH} mood="neutral" blink={blink(f)} look={[0, 0]} />
    </Stage3>
    <Pop at={R(5) - t0 + 0.05} f={f} style={{ left: 100, top: 360, background: '#fff', border: '6px solid #1b110b', borderRadius: 40, padding: '14px 30px', fontFamily: 'Inter', fontWeight: 900, fontSize: 50, color: '#1b110b' }}>Khaane ke paise?!</Pop>
  </>);
};
/** rows 7-9: Gupta ji's restaurant from outside, dolly in; empty hall visible through the glass */
export const E3: React.FC<SP> = ({ t0, dur }) => {
  const { f, p, T } = useSc(t0, dur);
  return (
    <Stage3 warm="#FFC9A0" amb={0.8}>
      <Cam pos={add(lerp3([0, 3.0, 26], [0.8, 2.4, 17], p), sh(f))} look={[0.6, 1.1, 6]} fov={44} />
      <World f={f} T={T} empty />
      <Char pos={[-0.6, 0, 10.4]} ry={0.2} {...GUPTA} mood="worried" blink={blink(f)} look={[0, 0]} />
    </Stage3>
  );
};
/** rows 10-12: three passers-by peek in through the window, see empty chairs, walk on */
export const E4: React.FC<SP> = ({ t0, dur }) => {
  const { f, p, T } = useSc(t0, dur);
  const go = Math.max(0, T - (R(12) - 0.1));
  const P = (x: number, look: number, d: number) => (
    <Char pos={[x + go * (1.7 + d * 0.2), 0, 9.6 - (go > 0 ? 0.6 : 0)]} ry={go > 0 ? PI / 2 : PI + 0.15 * (look % 2 ? 1 : -1)} {...LOOKS[look]} walk={go > 0 ? f * 0.36 : undefined} mood="neutral" look={[0, -1]} />
  );
  return (
    <Stage3 warm="#FFC9A0" amb={0.8}>
      <Cam pos={add(lerp3([-10, 2.6, 17], [-7.5, 2.5, 16], p), sh(f))} look={[-2.5, 1.2, 8.5]} fov={44} />
      <World f={f} T={T} empty />
      {P(-5.8, 1, 0)}{P(-4.1, 3, 1)}{P(-2.6, 7, 2)}
    </Stage3>
  );
};
/** rows 13-16: Dinesh offers to be the first customer. medium two-shot, slow orbit */
export const E5: React.FC<SP> = ({ t0, dur }) => {
  const { f, t, p, T } = useSc(t0, dur);
  const pointing = T >= R(16) - 0.1;
  return (
    <Stage3 warm="#FFE0BC">
      <Cam pos={add(lerp3([2.2, 2.6, 6.0], [1.6, 2.5, 4.8], p), sh(f))} look={[1.6, 1.6, -2.6]} fov={40} />
      <World f={f} T={T} empty />
      <Char pos={[0.6, 0, -2.6]} ry={1.15} {...DINESH} mood="happy" talk={tk('dinesh', T)} gest={pointing ? 'point' : 'talk'} gt={f} blink={blink(f)} look={[3, 0]} />
      <Char pos={[2.6, 0, -2.6]} ry={-1.15} {...GUPTA} mood="neutral" blink={blink(f + 30)} look={[-3, 0]} />
    </Stage3>
  );
};
/** rows 17-20: Gupta laughs, Dinesh answers calmly. hard cut between two close-ups */
export const E6: React.FC<SP> = ({ t0, dur }) => {
  const { f, t, p, T } = useSc(t0, dur);
  const onG = T < R(19) - 0.05;
  return (
    <Stage3 warm="#FFE0BC">
      {onG ? <Cam pos={add(lerp3([0.2, 2.5, 1.2], [0.5, 2.6, 0.7], p), sh(f))} look={[2.6, 2.0, -2.6]} fov={40} />
        : <Cam pos={add(lerp3([3.0, 2.5, 1.2], [2.8, 2.6, 0.7], p), sh(f))} look={[0.6, 2.0, -2.6]} fov={40} />}
      <World f={f} T={T} empty />
      <Char pos={[0.6, 0, -2.6]} ry={1.15} {...DINESH} mood="happy" talk={tk('dinesh', T)} gest={onG ? undefined : 'up'} gt={f} blink={blink(f)} look={[3, 0]} />
      <Char pos={[2.6, 0, -2.6]} ry={-1.15} {...GUPTA} mood={onG ? 'laugh' : 'neutral'} talk={tk('gupta', T)} blink={blink(f + 30)} look={[-3, 0]} />
    </Stage3>
  );
};
/** rows 21-23: 7 o'clock, he sits at the window seat, orders, eats */
export const E7: React.FC<SP> = ({ t0, dur }) => {
  const { f, p, T } = useSc(t0, dur);
  const open = Math.max(0, 1 - Math.abs(T - (t0 + 0.2)) * 2);
  return (
    <Stage3 warm="#FFD9B0" amb={0.75}>
      <Cam pos={add(lerp3([-0.4, 2.9, -1.6], [-2.6, 2.6, -2.8], p), sh(f))} look={[-5.2, 1.5, -5.9]} fov={40} />
      <World f={f} T={T} empty dFood open={open} />
      <Char pos={SEATD} ry={0} {...DINESH} sit mood="happy" gest="talk" gt={f * 1.3} blink={blink(f)} look={[0, 0]} />
    </Stage3>
  );
};
/** rows 24-27: THE shot. guests walk in and the hall fills up. camera rises along the room */
export const E8: React.FC<SP> = ({ t0, dur }) => {
  const { f, p, T } = useSc(t0, dur);
  const open = Math.max(0, Math.min(1, 1 - Math.abs(((T - 41.8) % 1.6) - 0.5)));
  return (
    <Stage3 warm="#FFE0BC" amb={0.85}>
      <Cam pos={add(lerp3([-7.6, 2.0, -6.5], [-7.4, 3.2, -6.9], p), sh(f, 0.008))} look={[lerp3([2.4, 1.5, 5.2], [0.8, 1.0, 1.5], p)[0], lerp3([2.4, 1.5, 5.2], [0.8, 1.0, 1.5], p)[1], lerp3([2.4, 1.5, 5.2], [0.8, 1.0, 1.5], p)[2]]} fov={50} />
      <World f={f} T={T} open={open} dFood />
      <Char pos={SEATD} ry={0} {...DINESH} sit mood="happy" gest="talk" gt={f * 1.3} blink={blink(f)} look={[0, 0]} />
    </Stage3>
  );
};
/** rows 28-29: Gupta stunned, the full hall behind him */
export const E9: React.FC<SP> = ({ t0, dur }) => {
  const { f, p, T } = useSc(t0, dur);
  return (
    <Stage3 warm="#FFE0BC" amb={0.85}>
      <Cam pos={add(lerp3([0.8, 2.5, 7.0], [0.2, 2.5, 5.6], p), sh(f))} look={[-1, 2.3, 2]} fov={42} />
      <World f={f} T={T} dFood />
      <Char pos={SEATD} ry={0} {...DINESH} sit mood="happy" gest="talk" gt={f * 1.3} blink={blink(f)} look={[0, 0]} />
      <Char pos={[-1.0, 0, 2.4]} ry={0.1} {...GUPTA} mood="shock" talk={tk('gupta', T)} blink={blink(f)} look={[0, 0]} />
    </Stage3>
  );
};
/** rows 30-34: Dinesh explains. in rows 32-33 we flash back to the empty, cold hall */
export const E10: React.FC<SP> = ({ t0, dur }) => {
  const { f, p, T } = useSc(t0, dur);
  const cold = T >= R(32) - 0.05 && T < R(34) - 0.05;
  return (<>
    <Stage3 warm={cold ? '#B8C4D8' : '#FFE0BC'} amb={cold ? 0.55 : 0.85}>
      {cold ? <Cam pos={add(lerp3([3.8, 4.0, 6.8], [1.8, 3.4, 6.2], p), sh(f))} look={[0, 1.5, -3]} fov={50} />
        : <Cam pos={add(lerp3([1.6, 2.7, 7.0], [0.1, 2.5, 5.3], p), sh(f))} look={[-0.6, 2.2, 2.4]} fov={42} />}
      <World f={f} T={T} empty={cold} dFood={!cold} />
      {!cold && <Char pos={SEATD} ry={0} {...DINESH} sit mood="happy" gest="talk" gt={f} look={[0, 0]} />}
      {!cold && <Char pos={[-0.6, 0, 2.4]} ry={0.15} {...DINESH} mood="happy" talk={tk('dinesh', T)} gest="talk" gt={f} blink={blink(f)} look={[0, 0]} />}
      {!cold && <Char pos={[1.7, 0, 2.2]} ry={-0.5} {...GUPTA} mood="neutral" blink={blink(f + 20)} look={[-2, 0]} />}
    </Stage3>
  </>);
};
/** rows 35-36: other owners come to his table */
export const E11: React.FC<SP> = ({ t0, dur }) => {
  const { f, p, T } = useSc(t0, dur);
  const w = (d: number) => eio(k1((T - t0 - d) / 2.2));
  const O = (look: number, x0: number, x1: number, z: number, d: number) => {
    const u = w(d), x = x0 + (x1 - x0) * u;
    return <Char pos={[x, 0, z]} ry={u < 1 ? -PI / 2 : -1.2} {...LOOKS[look]} walk={u < 1 ? f * 0.36 : undefined} mood="happy" talk={look === 2 ? tk('owner', T) : 0} gest={u >= 1 ? 'talk' : undefined} gt={f + look} look={[-2, 0]} />;
  };
  return (
    <Stage3 warm="#FFE0BC">
      <Cam pos={add(lerp3([1.6, 3.0, 3.4], [0.3, 2.8, 2.4], p), sh(f))} look={[-3.8, 1.8, -3.0]} fov={46} />
      <World f={f} T={T} dFood />
      <Char pos={SEATD} ry={0} {...DINESH} sit mood="happy" gest="talk" gt={f * 1.2} blink={blink(f)} look={[0, 0]} />
      {O(2, 3.0, -3.3, -2.8, 0.0)}{O(5, 3.6, -4.6, -2.0, 0.35)}{O(9, 4.2, -2.3, -1.6, 0.7)}
    </Stage3>
  );
};
/** rows 37-39: six restaurants in a week, he sits somewhere different each day */
const DAYS = [['Somvaar', 'Gupta Rasoi'], ['Mangalvaar', 'Sharma Dhaba'], ['Budhvaar', 'Annapurna'], ['Guruvaar', 'Spice Hut'], ['Shukravaar', 'Rasoi 24'], ['Shanivaar', 'Zaika']];
export const E12: React.FC<SP> = ({ t0, dur }) => {
  const { f, t, p, T } = useSc(t0, dur);
  const n = Math.min(5, Math.max(0, Math.floor((t - 0.25) / 0.75)));
  const seatT = [1, 2, 5, 6, 2, 1][n];
  const tp = TABLES[seatT];
  return (<>
    <Stage3 warm="#FFE0BC">
      <Cam pos={add(lerp3([-0.5, 3.0, 3.8], [0.5, 3.2, 4.2], p), sh(f))} look={[0, 1.4, -3.0]} fov={50} />
      <World f={f} T={T} empty />
      <Chairs at={tp} />
      <Char pos={[tp[0], -0.25, tp[2] - 1.3]} ry={0} {...DINESH} sit mood="happy" gest="talk" gt={f * 1.3} blink={blink(f)} look={[0, 0]} />
      <Thali pos={[tp[0], 1.07, tp[2] - 0.45]} s={0.9} /><Glass pos={[tp[0] + 0.5, 1.17, tp[2] - 0.3]} />
    </Stage3>
    {DAYS.map(([d, r], i) => (
      <Pop key={i} at={0.25 + i * 0.75} f={f} style={{ left: 60, top: 440 + i * 88, width: 440, display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: i === n ? '#F5C84B' : '#fff', border: '5px solid #1b110b', borderRadius: 22, padding: '10px 22px', fontFamily: 'Inter', fontWeight: 800, fontSize: 32, color: '#1b110b' }}>
        <span>{d}</span><span style={{ fontSize: 26, fontWeight: 700 }}>{r}</span>
      </Pop>
    ))}
    <Pop at={R(39) - t0 + 0.1} f={f} style={{ left: 440, top: 1010, background: '#FFF3B0', border: '5px solid #1b110b', padding: '14px 26px', fontFamily: 'Inter', fontWeight: 800, fontSize: 34, color: '#1b110b', transform: 'rotate(-4deg)' }}>"Chai thandi thi"</Pop>
  </>);
};
/** rows 40-42: takeaway. half the hall is full, half is empty. slow pull back */
export const E13: React.FC<SP> = ({ t0, dur }) => {
  const { f, p, T } = useSc(t0, dur);
  return (
    <Stage3 warm="#FFE0BC" amb={0.8}>
      <Cam pos={add(lerp3([0.2, 2.7, 6.8], [0, 4.1, 7.2], p), sh(f, 0.008))} look={[0, 1.5, 0]} fov={54} />
      <World f={f} T={T} right />
      <Char pos={[0, 0, 1.4]} ry={0} {...DINESH} mood="happy" gest="up" gt={f} blink={blink(f)} look={[0, 0]} />
    </Stage3>
  );
};
export const E14 = S23;
export const SCENES2: { r: number; C: React.FC<SP> }[] = [
  { r: 1, C: E1 }, { r: 4, C: E2 }, { r: 7, C: E3 }, { r: 10, C: E4 }, { r: 13, C: E5 }, { r: 17, C: E6 }, { r: 21, C: E7 },
  { r: 24, C: E8 }, { r: 28, C: E9 }, { r: 30, C: E10 }, { r: 35, C: E11 }, { r: 37, C: E12 }, { r: 40, C: E13 }, { r: 43, C: E14 },
];
