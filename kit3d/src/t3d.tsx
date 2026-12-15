import React from 'react';
import { useCurrentFrame, AbsoluteFill } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import * as THREE from 'three';
import { useThree } from '@react-three/fiber';

export const OUT = '#1b110b';
/** toon mesh with inverted-hull outline */
export const Toon: React.FC<{ geo: React.ReactNode; color: string; pos?: [number, number, number]; rot?: [number, number, number]; scale?: [number, number, number]; line?: number; children?: React.ReactNode }> = ({ geo, color, pos, rot, scale, line = 0.035, children }) => (
  <group position={pos} rotation={rot} scale={scale}>
    <mesh>{geo}<meshToonMaterial color={color} /></mesh>
    <mesh scale={1 + line}>{geo}<meshBasicMaterial color={OUT} side={THREE.BackSide} /></mesh>
    {children}
  </group>
);
export const Sph = (r = 1) => <sphereGeometry args={[r, 24, 18]} />;
export const Cap = (r: number, l: number) => <capsuleGeometry args={[r, l, 6, 14]} />;

export type CharP = { skin: string; shirt: string; pants: string; hair?: string; hs?: 'short' | 'bald' | 'pagdi' | 'topi' | 'curly' | 'shikha'; hat?: string; head?: [number, number, number]; bw?: number; h?: number; mustache?: boolean; beard?: boolean; glasses?: boolean; scarf?: string; walk?: number; blink?: boolean; mood?: 'neutral' | 'happy' | 'laugh' | 'shock' | 'worried'; talk?: number; look?: [number, number]; carry?: boolean; basket?: boolean; gest?: 'talk' | 'point' | 'up'; gt?: number; tilak?: boolean };
export const Char: React.FC<CharP & { pos: [number, number, number]; ry?: number }> = (p) => {
  const w = p.walk ?? 0, sw = Math.sin(w) * 0.7, bob = p.walk !== undefined ? Math.abs(Math.cos(w)) * 0.05 : 0;
  const hk = p.head ?? [1, 1, 1], bw = p.bw ?? 1, h = p.h ?? 1;
  const mood = p.mood ?? 'neutral';
  return (
    <group position={p.pos} rotation={[0, p.ry ?? 0, 0]} scale={h}>
      <group position={[0, bob, 0]}>
        {/* legs */}
        {[1, -1].map((s) => (
          <group key={s} position={[0.16 * s * bw, 0.95, 0]} rotation={[sw * s, 0, 0]}>
            <Toon geo={Cap(0.11, 0.7)} color={p.pants} pos={[0, -0.45, 0]} />
            <Toon geo={<boxGeometry args={[0.2, 0.1, 0.32]} />} color="#2a211c" pos={[0, -0.95, 0.06]} />
          </group>
        ))}
        {/* torso */}
        <Toon geo={Cap(0.3, 0.5)} color={p.shirt} pos={[0, 1.45, 0]} scale={[bw, 1, 0.8 * bw]} />
        {p.scarf && <Toon geo={<torusGeometry args={[0.24, 0.07, 10, 20]} />} color={p.scarf} pos={[0, 1.95, 0]} rot={[Math.PI / 2, 0, 0]} scale={[bw, bw, 1]} />}
        {/* arms */}
        {[1, -1].map((s) => (
          <group key={s} position={[0.42 * s * bw, 1.85, 0]} rotation={(p.gest && s === 1) ? (p.gest === 'point' ? [-1.5, 0.2, -0.1] : p.gest === 'up' ? [-2.6 + Math.sin((p.gt ?? 0) / 4) * 0.2, 0, -0.2] : [-1.1 + Math.sin((p.gt ?? 0) / 4) * 0.35, 0, -0.25]) as any : [-sw * s * 0.9, 0, 0.1 * s]}>
            <Toon geo={Cap(0.085, 0.55)} color={p.shirt} pos={[0, -0.36, 0]} />
            <Toon geo={Sph(0.1)} color={p.skin} pos={[0, -0.78, 0]} />
            {p.carry && s === -1 && <group position={[0, -0.98, 0.06]} scale={0.55}><Toon geo={<capsuleGeometry args={[0.3, 0.4, 6, 12]} />} color="#CDB98C" /><mesh position={[0, 0.5, 0]}><sphereGeometry args={[0.18, 8, 6]} /><meshToonMaterial color="#F2A516" /></mesh><mesh position={[0.12, 0.5, 0.05]}><sphereGeometry args={[0.15, 8, 6]} /><meshToonMaterial color="#E8890C" /></mesh></group>}
          </group>
        ))}
        {/* head */}
        <group position={[0, 2.38, 0]} scale={hk} rotation={[0, Math.sin(w * 0.5) * 0.04, 0]}>
          <Toon geo={Sph(0.42)} color={p.skin} />
          {/* ears */}
          {[1, -1].map((s) => <Toon key={s} geo={Sph(0.1)} color={p.skin} pos={[0.4 * s, -0.02, 0]} />)}
          {/* eyes */}
          {[1, -1].map((s) => (
            <group key={s} position={[0.16 * s, 0.07, 0.36]}>
              {p.blink || mood === 'laugh' ? <mesh position={[0, 0, 0.03]}><boxGeometry args={[0.15, 0.025, 0.02]} /><meshBasicMaterial color={OUT} /></mesh>
                : <>
                  <mesh scale={[1, mood === 'shock' ? 1.3 : 1.1, 0.55]}><sphereGeometry args={[0.095, 16, 12]} /><meshBasicMaterial color="#fff" /></mesh>
                  <mesh position={[0.012 * s + (p.look?.[0] ?? 0) * 0.03, (p.look?.[1] ?? 0) * 0.03, 0.05]}><sphereGeometry args={[0.045, 12, 10]} /><meshBasicMaterial color="#1a100b" /></mesh>
                </>}
              <mesh position={[0, 0.15, 0.04]} rotation={[0, 0, (mood === 'worried' ? -0.38 : mood === 'happy' ? -0.05 : 0.1) * s]}><boxGeometry args={[0.19, 0.045, 0.02]} /><meshBasicMaterial color={p.hair ?? OUT} /></mesh>
            </group>
          ))}
          {/* nose */}
          <Toon geo={Sph(0.07)} color={p.skin} pos={[0, -0.04, 0.42]} line={0.06} />
          {/* mouth */}
          <mesh position={[0, -0.2, 0.37]} scale={[1, p.talk ? 0.4 + p.talk : mood === 'laugh' ? 1.4 : 0.35, 1]}>
            <sphereGeometry args={[mood === 'laugh' || p.talk ? 0.075 : 0.06, 12, 10]} /><meshBasicMaterial color={mood === 'happy' || mood === 'laugh' || p.talk ? '#3b1a14' : OUT} />
          </mesh>
          {p.tilak && <group position={[0, 0.27, 0.4]}>{[0, 0.045, 0.09].map((y, i) => <mesh key={i} position={[0, y - 0.04, 0.03 - y * 0.2]}><boxGeometry args={[0.2 - i * 0.03, 0.025, 0.012]} /><meshBasicMaterial color="#fff6e0" /></mesh>)}<mesh position={[0, -0.09, 0.05]}><circleGeometry args={[0.03, 10]} /><meshBasicMaterial color="#C8301E" /></mesh></group>}
          {p.mustache && <Toon geo={<capsuleGeometry args={[0.035, 0.22, 4, 8]} />} color={p.hair ?? OUT} pos={[0, -0.12, 0.4]} rot={[0, 0, Math.PI / 2]} line={0.05} />}
          {p.beard && <Toon geo={Sph(0.4)} color={p.hair ?? OUT} pos={[0, -0.18, 0.02]} scale={[1, 0.8, 0.95]} line={0.03} />}
          {p.glasses && [1, -1].map((s) => <mesh key={s} position={[0.16 * s, 0.07, 0.4]}><torusGeometry args={[0.1, 0.015, 8, 20]} /><meshBasicMaterial color="#222" /></mesh>)}
          {/* hair / hats */}
          {(p.hs ?? 'short') === 'short' && <Toon geo={<sphereGeometry args={[0.44, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.46]} />} color={p.hair ?? '#15110e'} pos={[0, 0.04, -0.03]} line={0.04} />}
          {p.hs === 'curly' && [[0, 0.4], [0.25, 0.32], [-0.25, 0.32], [0.18, 0.12], [-0.18, 0.12], [0, 0.22]].map(([x, y], i) => <Toon key={i} geo={Sph(0.17)} color={p.hair ?? '#15110e'} pos={[x, y, -0.05]} />)}
          {p.hs === 'pagdi' && <Toon geo={<sphereGeometry args={[0.47, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.5]} />} color={p.hat ?? '#C8451E'} pos={[0, 0.08, -0.02]} scale={[1.02, 1.1, 1.05]} />}
          {p.hs === 'topi' && <Toon geo={<cylinderGeometry args={[0.32, 0.38, 0.2, 18]} />} color="#F4F0E6" pos={[0, 0.4, -0.02]} rot={[-0.15, 0, 0]} />}
          {p.basket && <group position={[0, 0.52, 0]}><Toon geo={<cylinderGeometry args={[0.42, 0.3, 0.22, 16]} />} color="#B5835A" /><mesh position={[0, 0.16, 0]} scale={[1, 0.5, 1]}><sphereGeometry args={[0.4, 12, 8]} /><meshToonMaterial color="#F2A516" /></mesh><mesh position={[0.1, 0.24, 0.1]}><sphereGeometry args={[0.2, 8, 6]} /><meshToonMaterial color="#E8890C" /></mesh></group>}
          {p.hs === 'shikha' && <Toon geo={Sph(0.07)} color="#15110e" pos={[0, 0.44, -0.2]} />}
        </group>
      </group>
    </group>
  );
};

const Lamp: React.FC<{ x: number; z: number }> = ({ x, z }) => (
  <group position={[x, 0, z]}>
    <Toon geo={<cylinderGeometry args={[0.06, 0.08, 4.2, 8]} />} color="#3a2a22" pos={[0, 2.1, 0]} />
    <Toon geo={<boxGeometry args={[0.5, 0.14, 0.3]} />} color="#3a2a22" pos={[0, 4.25, 0]} />
    <mesh position={[0, 4.12, 0]}><sphereGeometry args={[0.16, 12, 10]} /><meshBasicMaterial color="#FFE9A8" /></mesh>
    <pointLight position={[0, 4, 0]} color="#FFC870" intensity={8} distance={9} />
  </group>
);
const House: React.FC<{ x: number; z: number; w: number; h: number; d: number; c: string }> = ({ x, z, w, h, d, c }) => (
  <group position={[x, 0, z]}>
    <Toon geo={<boxGeometry args={[w, h, d]} />} color={c} pos={[0, h / 2, 0]} line={0.01} />
    {Array.from({ length: Math.floor(h / 1.6) }, (_, r) => Array.from({ length: Math.floor(w / 1.4) }, (_, k) => (
      <mesh key={`${r}${k}`} position={[-w / 2 + 0.8 + k * 1.4, 1.2 + r * 1.6, d / 2 + 0.02]}><boxGeometry args={[0.5, 0.7, 0.02]} /><meshBasicMaterial color={(r + k) % 3 === 0 ? '#FFD27A' : '#3a3555'} /></mesh>
    )))}
  </group>
);

export const T3D: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const walk = t * 6.2;
  const kx = -6 + t * 2.3;
  // camera: starts low, behind and to the side of Kishan, dollies and orbits around him
  const ang = 0.9 - t * 0.3;
  const cx = kx + Math.sin(ang) * 8.5, cz = Math.cos(ang) * 8.5, cy = 0.9 + t * 0.4;
  return (
    <AbsoluteFill style={{ background: '#2a2146' }}>
      <ThreeCanvas width={1080} height={1920} camera={{ position: [cx, cy, cz], fov: 36, near: 0.1, far: 200 }}
        onCreated={({ camera }) => camera.lookAt(kx, 1.6, 0)}>
        <CamRig kx={kx} cx={cx} cy={cy} cz={cz} />
        <color attach="background" args={['#E9A08A']} />
        <fog attach="fog" args={['#EFA88C', 14, 52]} />
        <ambientLight intensity={0.9} color="#FFF4E6" />
        <hemisphereLight args={['#FFD9A8', '#8a6a6a', 0.8]} />
        <directionalLight position={[6, 8, 10]} intensity={2.6} color="#FFFFFF" />
        {/* sun */}
        <mesh position={[-20, 7, -40]}><sphereGeometry args={[3.2, 20, 16]} /><meshBasicMaterial color="#FFF1C0" /></mesh>
        {/* ground */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}><planeGeometry args={[200, 60]} /><meshToonMaterial color="#C9A47A" /></mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}><planeGeometry args={[200, 5]} /><meshToonMaterial color="#8a7a86" /></mesh>
        {Array.from({ length: 24 }, (_, i) => <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-30 + i * 3, 0.02, 0]}><planeGeometry args={[1.3, 0.12]} /><meshBasicMaterial color="#E8D9A8" /></mesh>)}
        {Array.from({ length: 12 }, (_, i) => <Lamp key={i} x={-26 + i * 6} z={-3} />)}
        {Array.from({ length: 14 }, (_, i) => <House key={i} x={-30 + i * 5.2} z={-9 - (i % 3) * 1.5} w={4.4} h={4 + (i % 4) * 1.6} d={3} c={['#c98f7c', '#d8b48a', '#b98a9a', '#cda46e'][i % 4]} />)}
        {Array.from({ length: 10 }, (_, i) => <group key={i} position={[-28 + i * 6.3, 0, 4.5 + (i % 2)]}><Toon geo={<cylinderGeometry args={[0.15, 0.2, 2, 8]} />} color="#6a4a30" pos={[0, 1, 0]} /><Toon geo={Sph(1.4)} color="#7F9A62" pos={[0, 3, 0]} /></group>)}
        <Char pos={[kx, 0, 0]} ry={Math.PI / 2 - 0.35} skin="#9A6339" shirt="#6E8FB0" pants="#4a4f6a" scarf="#E8A317" mustache head={[0.92, 1.1, 0.95]} walk={walk} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
const CamRig: React.FC<{ kx: number; cx: number; cy: number; cz: number }> = ({ kx, cx, cy, cz }) => {
  const { camera } = useThree();
  camera.position.set(cx, cy, cz);
  camera.lookAt(kx, 1.7, 0);
  camera.updateProjectionMatrix();
  return null;
};
