import React, { useMemo } from 'react';
import * as THREE from 'three';
import { Toon, Sph, Cap, Char, OUT } from './w3d';

type V3 = [number, number, number];
const mkc = (w: number, h: number, draw: (c: CanvasRenderingContext2D, w: number, h: number) => void, rep?: [number, number]) => {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d')!, w, h);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
  return t;
};
const DEV = '"Noto Sans Devanagari", "Mangal", sans-serif';
export const useRT = () => useMemo(() => ({
  tile: mkc(256, 256, (c, w, h) => {
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { c.fillStyle = (i + j) % 2 ? '#E2D2AF' : '#B8523C'; c.fillRect(i * 64, j * 64, 64, 64); }
    c.strokeStyle = 'rgba(60,30,20,0.35)'; c.lineWidth = 2;
    for (let i = 0; i <= 4; i++) { c.beginPath(); c.moveTo(i * 64, 0); c.lineTo(i * 64, h); c.stroke(); c.beginPath(); c.moveTo(0, i * 64); c.lineTo(w, i * 64); c.stroke(); }
  }, [8, 7]),
  sign: mkc(720, 200, (c, w, h) => {
    c.fillStyle = '#6B2234'; c.fillRect(0, 0, w, h); c.strokeStyle = '#F5C84B'; c.lineWidth = 10; c.strokeRect(10, 10, w - 20, h - 20);
    c.fillStyle = '#F7E3A6'; c.font = `bold 96px ${DEV}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('गुप्ता रसोई', w / 2, h / 2 + 6);
  }),
  menu: mkc(256, 340, (c, w, h) => {
    c.fillStyle = '#2B1D14'; c.fillRect(0, 0, w, h); c.strokeStyle = '#C9973A'; c.lineWidth = 8; c.strokeRect(6, 6, w - 12, h - 12);
    c.fillStyle = '#F5C84B'; c.font = `bold 46px ${DEV}`; c.textAlign = 'center'; c.fillText('मेन्यू', w / 2, 64);
    c.fillStyle = '#EADFC8'; c.font = `bold 30px ${DEV}`;
    ['थाली ₹120', 'दाल ₹80', 'चाय ₹15', 'रोटी ₹10', 'खीर ₹40'].forEach((t, i) => c.fillText(t, w / 2, 120 + i * 40));
  }),
  win: mkc(8, 256, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#7C86C0'); g.addColorStop(0.4, '#F4A98A'); g.addColorStop(0.75, '#FFD9A0'); g.addColorStop(1, '#FFE9BE'); c.fillStyle = g; c.fillRect(0, 0, w, h); }),
  glow: mkc(128, 128, (c) => { const g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,240,190,1)'); g.addColorStop(0.3, 'rgba(255,205,120,0.7)'); g.addColorStop(1, 'rgba(255,170,90,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }),
}), []);

export const HALL = { w: 17, d: 15, h: 5.2 }; // x -8.5..8.5, z -7.5..7.5 (front wall = facade at z = +7.5)
/** seat layout: table centres */
export const TABLES: V3[] = [[-5, 0, -4.6], [-1.6, 0, -4.6], [1.8, 0, -4.6], [5.2, 0, -4.6], [-5, 0, -0.6], [-1.6, 0, -0.6], [1.8, 0, -0.6], [5.2, 0, -0.6], [-3.2, 0, 3.2], [3.6, 0, 3.2]];

export const Chair: React.FC<{ pos: V3; ry?: number }> = ({ pos, ry = 0 }) => (
  <group position={pos} rotation={[0, ry, 0]}>
    <Toon geo={<boxGeometry args={[0.8, 0.12, 0.8]} />} color="#9B6A3F" pos={[0, 0.55, 0]} line={0.03} />
    <Toon geo={<boxGeometry args={[0.8, 0.8, 0.1]} />} color="#8A5A34" pos={[0, 0.98, -0.38]} line={0.03} />
    {[[-0.34, -0.34], [0.34, -0.34], [-0.34, 0.34], [0.34, 0.34]].map(([x, z], i) => <Toon key={i} geo={<boxGeometry args={[0.09, 0.5, 0.09]} />} color="#6E4527" pos={[x, 0.25, z]} line={0.04} />)}
  </group>
);
export const Table: React.FC<{ pos: V3; cloth?: string }> = ({ pos, cloth = '#F2E6C9' }) => (
  <group position={pos}>
    <Toon geo={<cylinderGeometry args={[0.95, 0.95, 0.09, 24]} />} color={cloth} pos={[0, 1.0, 0]} line={0.025} />
    <Toon geo={<cylinderGeometry args={[0.1, 0.14, 0.95, 10]} />} color="#6E4527" pos={[0, 0.5, 0]} line={0.04} />
    <Toon geo={<cylinderGeometry args={[0.45, 0.5, 0.07, 16]} />} color="#6E4527" pos={[0, 0.04, 0]} line={0.04} />
  </group>
);
export const Thali: React.FC<{ pos: V3; s?: number }> = ({ pos, s = 1 }) => (
  <group position={pos} scale={s}>
    <Toon geo={<cylinderGeometry args={[0.42, 0.38, 0.05, 24]} />} color="#C9CED4" pos={[0, 0, 0]} line={0.04} />
    {[[-0.18, 0.1], [0.14, 0.18], [0.05, -0.18]].map(([x, z], i) => <Toon key={i} geo={<cylinderGeometry args={[0.11, 0.09, 0.08, 14]} />} color={['#E8A317', '#8C3B22', '#D9C57A'][i]} pos={[x, 0.06, z]} line={0.05} />)}
    <Toon geo={<cylinderGeometry args={[0.15, 0.15, 0.03, 16]} />} color="#E8C27A" pos={[-0.15, 0.04, -0.15]} line={0.05} />
  </group>
);
export const Glass: React.FC<{ pos: V3 }> = ({ pos }) => <Toon geo={<cylinderGeometry args={[0.1, 0.08, 0.24, 14]} />} color="#CED3D9" pos={pos} line={0.05} />;
/** a laid table: tablecloth, thali + glass at each given seat angle */
export const Laid: React.FC<{ pos: V3; n?: number; food?: boolean }> = ({ pos, n = 2, food = true }) => (
  <group>
    <Table pos={pos} />
    {food && Array.from({ length: n }, (_, i) => { const a = i * (Math.PI * 2 / Math.max(n, 2)); return <group key={i}><Thali pos={[pos[0] + Math.sin(a) * 0.45, 1.07, pos[2] + Math.cos(a) * 0.45]} s={0.8} /><Glass pos={[pos[0] + Math.sin(a + 0.7) * 0.6, 1.17, pos[2] + Math.cos(a + 0.7) * 0.6]} /></group>; })}
  </group>
);
/** chairs placed around a table (default: 4) */
export const Chairs: React.FC<{ at: V3; n?: number; skip?: number[] }> = ({ at, n = 4, skip = [] }) => (
  <>{Array.from({ length: n }, (_, i) => { if (skip.includes(i)) return null; const a = i * (Math.PI * 2 / n); return <Chair key={i} pos={[at[0] + Math.sin(a) * 1.35, 0, at[2] + Math.cos(a) * 1.35]} ry={a + Math.PI} />; })}</>
);
export const Fan: React.FC<{ pos: V3; f: number }> = ({ pos, f }) => (
  <group position={pos}>
    <Toon geo={<cylinderGeometry args={[0.04, 0.04, 0.8, 8]} />} color="#3a2a22" pos={[0, 0.4, 0]} />
    <group rotation={[0, f * 0.35, 0]}>
      <Toon geo={<cylinderGeometry args={[0.22, 0.22, 0.14, 14]} />} color="#3a2a22" />
      {[0, 1, 2].map((i) => <Toon key={i} geo={<boxGeometry args={[1.5, 0.03, 0.34]} />} color="#C9A66B" pos={[Math.cos(i * 2.094) * 0.8, 0, Math.sin(i * 2.094) * 0.8]} rot={[0, -i * 2.094, 0]} line={0.05} />)}
    </group>
  </group>
);
export const HangLamp: React.FC<{ pos: V3; on?: number }> = ({ pos, on = 1 }) => {
  const T = useRT();
  return (
    <group position={pos}>
      <mesh position={[0, 0.6, 0]}><cylinderGeometry args={[0.012, 0.012, 1.2, 4]} /><meshBasicMaterial color="#222" /></mesh>
      <Toon geo={<coneGeometry args={[0.42, 0.36, 14, 1, true]} />} color="#C9973A" pos={[0, -0.05, 0]} line={0.04} />
      <mesh position={[0, -0.2, 0]}><sphereGeometry args={[0.13, 10, 8]} /><meshBasicMaterial color={on ? '#FFE9A8' : '#8a7a62'} /></mesh>
      {on > 0 && <sprite position={[0, -0.3, 0]} scale={[2.2, 2.2, 1]}><spriteMaterial map={T.glow} transparent blending={THREE.AdditiveBlending} depthWrite={false} opacity={0.75 * on} /></sprite>}
    </group>
  );
};
export const Plant: React.FC<{ pos: V3 }> = ({ pos }) => (
  <group position={pos}>
    <Toon geo={<cylinderGeometry args={[0.32, 0.24, 0.5, 12]} />} color="#B5603A" pos={[0, 0.25, 0]} />
    <Toon geo={Sph(0.5)} color="#5E8F4E" pos={[0, 0.95, 0]} scale={[1, 1.15, 1]} />
    <Toon geo={Sph(0.34)} color="#78A862" pos={[0.25, 1.35, 0.05]} />
  </group>
);
export const Counter: React.FC<{ pos: V3; rot?: number }> = ({ pos, rot = 0 }) => {
  const T = useRT();
  return (
    <group position={pos} rotation={[0, rot, 0]}>
      <Toon geo={<boxGeometry args={[4.2, 1.3, 1.1]} />} color="#8A5A34" pos={[0, 0.65, 0]} line={0.02} />
      <Toon geo={<boxGeometry args={[4.4, 0.12, 1.3]} />} color="#D9C7A4" pos={[0, 1.36, 0]} line={0.02} />
      <Toon geo={<boxGeometry args={[0.7, 0.4, 0.5]} />} color="#2F2A26" pos={[-1.2, 1.62, 0]} line={0.04} />
      <Toon geo={Sph(0.14)} color="#C9973A" pos={[0.9, 1.5, 0.1]} line={0.05} />
      <mesh position={[0.2, 3.0, -0.52]}><planeGeometry args={[1.9, 2.5]} /><meshBasicMaterial map={T.menu} /></mesh>
    </group>
  );
};
const wallMat = <meshToonMaterial color="#EAD9B8" />;
/** the hall shell: floor, back + side walls, wainscot, window, ceiling. facade (front) is separate. */
export const Hall: React.FC<{ f: number; lamps?: number }> = ({ f, lamps = 1 }) => {
  const T = useRT(); const { w, d, h } = HALL;
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}><planeGeometry args={[w, d]} /><meshToonMaterial map={T.tile} /></mesh>
      {/* back wall with 3 windows, side walls */}
      <mesh position={[0, h / 2, -d / 2]}>{<boxGeometry args={[w, h, 0.3]} />}{wallMat}</mesh>
      <mesh position={[-w / 2, h / 2, 0]}><boxGeometry args={[0.3, h, d]} />{wallMat}</mesh>
      <mesh position={[w / 2, h / 2, 0]}><boxGeometry args={[0.3, h, d]} />{wallMat}</mesh>
      <mesh position={[0, 0.7, -d / 2 + 0.17]}><boxGeometry args={[w, 1.4, 0.06]} /><meshToonMaterial color="#6B2234" /></mesh>
      <mesh position={[-w / 2 + 0.17, 0.7, 0]}><boxGeometry args={[0.06, 1.4, d]} /><meshToonMaterial color="#6B2234" /></mesh>
      <mesh position={[w / 2 - 0.17, 0.7, 0]}><boxGeometry args={[0.06, 1.4, d]} /><meshToonMaterial color="#6B2234" /></mesh>
      <mesh position={[0, h, 0]} rotation={[Math.PI / 2, 0, 0]}><planeGeometry args={[w, d]} /><meshToonMaterial color="#D9C7A4" side={THREE.DoubleSide} /></mesh>
      {[-5, 0, 5].map((x) => (
        <group key={x} position={[x, 2.9, -d / 2 + 0.2]}>
          <mesh><planeGeometry args={[3.6, 2.6]} /><meshBasicMaterial map={T.win} /></mesh>
          <Toon geo={<boxGeometry args={[3.8, 0.12, 0.14]} />} color="#6E4527" pos={[0, 1.36, 0]} line={0.03} />
          <Toon geo={<boxGeometry args={[3.8, 0.12, 0.14]} />} color="#6E4527" pos={[0, -1.36, 0]} line={0.03} />
          <Toon geo={<boxGeometry args={[0.12, 2.8, 0.14]} />} color="#6E4527" pos={[-1.9, 0, 0]} line={0.03} />
          <Toon geo={<boxGeometry args={[0.12, 2.8, 0.14]} />} color="#6E4527" pos={[1.9, 0, 0]} line={0.03} />
          <Toon geo={<boxGeometry args={[0.08, 2.6, 0.1]} />} color="#6E4527" pos={[0, 0, 0]} line={0.03} />
          <sprite position={[0, -0.2, 0.1]} scale={[5.6, 4.6, 1]}><spriteMaterial map={T.glow} transparent blending={THREE.AdditiveBlending} depthWrite={false} opacity={0.4} /></sprite>
        </group>
      ))}
      <Fan pos={[-3.4, h - 0.9, -1.5]} f={f} /><Fan pos={[3.4, h - 0.9, -1.5]} f={f + 9} />
      {[[-5, -4.6], [-1.6, -4.6], [1.8, -4.6], [5.2, -4.6], [-1.6, 0.8], [1.8, 0.8]].map(([x, z], i) => <HangLamp key={i} pos={[x, h - 1.55, z]} on={lamps} />)}
      <Plant pos={[-7.6, 0, 6.4]} /><Plant pos={[7.6, 0, -6.5]} /><Plant pos={[-7.6, 0, -6.5]} />
      <Counter pos={[6.2, 0, -6.5]} />
    </group>
  );
};
/** front wall (facade) at z = +7.5 with window, door, window, signboard. camera outside looks -z into the hall. */
export const Facade: React.FC<{ open?: number }> = ({ open = 0 }) => {
  const T = useRT(); const { w, h } = HALL; const z = HALL.d / 2;
  const seg = (x0: number, x1: number, y0: number, y1: number, k: string, c = '#D8B488') => <mesh key={k} position={[(x0 + x1) / 2, (y0 + y1) / 2, z]}><boxGeometry args={[x1 - x0, y1 - y0, 0.4]} /><meshToonMaterial color={c} /></mesh>;
  return (
    <group>
      {seg(-w / 2, w / 2, 0, 1.0, 'b')}{seg(-w / 2, w / 2, 3.7, h, 't')}
      {seg(-w / 2, -7.5, 1.0, 3.7, 'p0')}{seg(-1.5, 0.2, 1.0, 3.7, 'p1')}{seg(2.2, 3.2, 1.0, 3.7, 'p2')}{seg(7.5, w / 2, 1.0, 3.7, 'p3')}
      {seg(0.2, 2.2, 3.4, 3.7, 'dh')}
      <mesh position={[0.5, 4.45, z + 0.22]}><planeGeometry args={[9.4, 1.15]} /><meshBasicMaterial map={T.sign} /></mesh>
      <Toon geo={<boxGeometry args={[9.6, 0.1, 0.5]} />} color="#C9973A" pos={[0.5, 5.12, z + 0.2]} line={0.03} />
      {[[-4.5, 5.2], [5.0, 4.3]].map(([x, wd], i) => <group key={i}><mesh position={[x, 3.7, z + 0.7]} rotation={[0.35, 0, 0]}><boxGeometry args={[wd, 0.08, 1.2]} /><meshToonMaterial color={i ? '#C9973A' : '#8C2F39'} /></mesh></group>)}
      {/* door leaf (swings open slightly when someone enters) */}
      <group position={[0.2, 0, z + 0.1]} rotation={[0, -open * 1.1, 0]}><mesh position={[1.0, 1.7, 0]}><planeGeometry args={[2.0, 3.4]} /><meshBasicMaterial color="#FFE9C8" transparent opacity={0.12} side={THREE.DoubleSide} /></mesh><Toon geo={<boxGeometry args={[0.1, 3.4, 0.08]} />} color="#6E4527" pos={[0.02, 1.7, 0]} line={0.04} /><Toon geo={<boxGeometry args={[2.0, 0.1, 0.08]} />} color="#6E4527" pos={[1.0, 3.35, 0]} line={0.04} /></group>
    </group>
  );
};
/** 12 different diners / extras */
export const LOOKS = [
  { skin: '#C48A5A', shirt: '#5F9D7A', pants: '#3d3a4f', hs: 'curly' as const, glasses: true, hair: '#1b140f', bw: 0.9 },
  { skin: '#8D5A36', shirt: '#C8451E', pants: '#5b4636', hs: 'topi' as const, mustache: true, hair: '#15110e', bw: 1.15 },
  { skin: '#B5764A', shirt: '#D9A441', pants: '#4a4f6a', hs: 'short' as const, hair: '#15110e' },
  { skin: '#A8693B', shirt: '#7C6AA6', pants: '#3a3a45', hs: 'bald' as const, mustache: true, bw: 1.1, hair: '#15110e' },
  { skin: '#D09A6C', shirt: '#B8454F', pants: '#4d3f36', hs: 'short' as const, hair: '#3a2418', glasses: true },
  { skin: '#9A6339', shirt: '#4F8FA8', pants: '#3b3f52', hs: 'pagdi' as const, hat: '#E8A317', mustache: true, hair: '#15110e', bw: 1.1 },
  { skin: '#C48A5A', shirt: '#E27D60', pants: '#463b34', hs: 'curly' as const, hair: '#1b140f', bw: 0.85 },
  { skin: '#B57A4C', shirt: '#6A8D5A', pants: '#3d3a4f', hs: 'short' as const, hair: '#15110e', beard: true },
  { skin: '#A8693B', shirt: '#E8D9A8', pants: '#5b4636', hs: 'shikha' as const, hair: '#15110e', bw: 1.05 },
  { skin: '#8D5A36', shirt: '#3F6F7A', pants: '#3a3a45', hs: 'bald' as const, hair: '#15110e', glasses: true },
];
export const DINESH = { skin: '#B07A4E', shirt: '#E8A317', pants: '#4a4f6a', hs: 'short' as const, hair: '#15110e', head: [0.95, 1.05, 0.95] as V3 };
export const GUPTA = { skin: '#A8693B', shirt: '#8C2F39', pants: '#3d3a4f', hs: 'bald' as const, mustache: true, glasses: true, bw: 1.22, head: [1.1, 0.95, 1.05] as V3, hair: '#15110e' };
const SEAT = -0.25;
/** a seated diner (thighs horizontal, hips on the seat) */
export const Diner: React.FC<{ at: V3; ry: number; look: number; f: number; eat?: boolean; kid?: boolean }> = ({ at, ry, look, f, eat, kid }) => (
  <Char pos={[at[0], kid ? 0.08 : SEAT, at[2]]} ry={ry} {...LOOKS[look % LOOKS.length]} sit h={kid ? 0.62 : 1} blink={(f + look * 17) % 110 > 105} mood="happy" gest={eat ? 'talk' : undefined} gt={f + look * 11} look={[0, 0]} />
);
export const SEATED_Y = SEAT;
