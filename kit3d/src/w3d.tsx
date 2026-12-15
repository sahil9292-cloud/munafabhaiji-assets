import React, { useMemo, useLayoutEffect, useRef } from 'react';
import * as THREE from 'three';
import { useThree } from '@react-three/fiber';
import { Toon, Sph, Cap, Char, OUT } from './t3d';
export { Toon, Sph, Cap, Char, OUT };

// ---------------------------------------------------------------- canvas textures
const mk = (w: number, h: number, draw: (c: CanvasRenderingContext2D, w: number, h: number) => void, rep?: [number, number]) => {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  draw(cv.getContext('2d')!, w, h);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
  return t;
};
const rn = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const speckle = (c: CanvasRenderingContext2D, w: number, h: number, n: number, col: string, a: number, seed = 1) => {
  c.fillStyle = col; c.globalAlpha = a;
  for (let i = 0; i < n; i++) c.fillRect(rn(i + seed) * w, rn(i * 3 + seed + 9) * h, 1 + rn(i + 5) * 3, 1 + rn(i + 7) * 3);
  c.globalAlpha = 1;
};
export const useTex = () => useMemo(() => ({
  brick: mk(512, 512, (c, w, h) => {
    c.fillStyle = '#C99A72'; c.fillRect(0, 0, w, h);
    for (let r = 0; r < 12; r++) for (let k = 0; k < 6; k++) {
      const x = k * 90 + (r % 2) * 45 - 20, y = r * 44 + 4;
      c.fillStyle = ['#C48F68', '#CFA27A', '#BC8760', '#D2A67F'][(r * 7 + k * 3) % 4]; c.fillRect(x, y, 84, 38);
    }
    speckle(c, w, h, 900, '#6b4a30', 0.25); speckle(c, w, h, 500, '#f0d8b0', 0.2, 4);
  }, [3, 2]),
  tin: mk(512, 256, (c, w, h) => {
    c.fillStyle = '#5E88A8'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 28; i++) { c.fillStyle = i % 2 ? '#6C97B7' : '#527C9C'; c.fillRect(i * 19, 0, 10, h); }
    for (let i = 0; i < 14; i++) { const g = c.createRadialGradient(rn(i) * w, rn(i + 3) * h, 2, rn(i) * w, rn(i + 3) * h, 50 + rn(i + 9) * 60); g.addColorStop(0, 'rgba(150,70,30,0.6)'); g.addColorStop(1, 'rgba(150,70,30,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); }
    speckle(c, w, h, 400, '#3a2a20', 0.3);
  }),
  paving: mk(512, 512, (c, w, h) => {
    c.fillStyle = '#C9A47A'; c.fillRect(0, 0, w, h);
    for (let r = 0; r < 8; r++) for (let k = 0; k < 8; k++) { c.fillStyle = ['#CBA67C', '#C29D72', '#D0AC82', '#BF9A70'][(r * 5 + k * 3) % 4]; c.fillRect(k * 64 + 2, r * 64 + 2, 60, 60); }
    speckle(c, w, h, 1200, '#6b4a30', 0.22, 2);
  }, [30, 12]),
  road: mk(512, 512, (c, w, h) => { c.fillStyle = '#7d6e7a'; c.fillRect(0, 0, w, h); speckle(c, w, h, 1500, '#2c2430', 0.3, 5); speckle(c, w, h, 700, '#b4a6b2', 0.2, 6); }, [40, 4]),
  sign: mk(512, 160, (c, w, h) => {
    c.fillStyle = '#F7D23A'; c.fillRect(0, 0, w, h); c.strokeStyle = '#C8451E'; c.lineWidth = 14; c.strokeRect(7, 7, w - 14, h - 14);
    c.fillStyle = '#C8451E'; c.font = 'bold 78px "Noto Sans Devanagari", "Mangal", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('अदरक चाय ₹10', w / 2, h / 2 + 4);
  }),
  sky: mk(8, 256, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#6D79B4'); g.addColorStop(0.35, '#F2A58A'); g.addColorStop(0.6, '#FFD9A0'); g.addColorStop(1, '#FFE9BE'); c.fillStyle = g; c.fillRect(0, 0, w, h); }),
  skyNight: mk(8, 256, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1A2552'); g.addColorStop(0.4, '#454B86'); g.addColorStop(0.7, '#D58C88'); g.addColorStop(1, '#F2B98E'); c.fillStyle = g; c.fillRect(0, 0, w, h); }),
  glow: mk(128, 128, (c, w, h) => { const g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,245,200,1)'); g.addColorStop(0.25, 'rgba(255,210,130,0.8)'); g.addColorStop(1, 'rgba(255,170,100,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); }),
}), []);

// ---------------------------------------------------------------- camera / sky / sun
export const Cam: React.FC<{ pos: [number, number, number]; look: [number, number, number]; fov?: number; roll?: number }> = ({ pos, look, fov = 36, roll = 0 }) => {
  const { camera } = useThree();
  camera.position.set(...pos); camera.up.set(Math.sin(roll), Math.cos(roll), 0); camera.lookAt(...look);
  (camera as THREE.PerspectiveCamera).fov = fov; camera.updateProjectionMatrix();
  return null;
};
export const Sky: React.FC<{ tex: THREE.Texture; fog?: string; fogNear?: number; fogFar?: number; sun?: [number, number, number]; sunSize?: number; sunCol?: string; moon?: boolean }> = ({ tex, fog = '#EFA88C', fogNear = 16, fogFar = 70, sun = [-24, 9, -60], sunSize = 22, moon }) => {
  const T = useTex();
  return (
    <>
      <fog attach="fog" args={[fog, fogNear, fogFar]} />
      <mesh><sphereGeometry args={[110, 16, 24]} /><meshBasicMaterial map={tex} side={THREE.BackSide} fog={false} depthWrite={false} /></mesh>
      <sprite position={sun} scale={[sunSize * 3, sunSize * 3, 1]}><spriteMaterial map={T.glow} transparent blending={THREE.AdditiveBlending} depthWrite={false} fog={false} /></sprite>
      <mesh position={sun}><circleGeometry args={[moon ? 3 : sunSize * 0.16, 28]} /><meshBasicMaterial color={moon ? '#F6F0D2' : '#FFF6D2'} fog={false} /></mesh>
    </>
  );
};
export const Dust3: React.FC<{ f: number; n?: number; box?: [number, number, number]; c?: [number, number, number]; col?: string; size?: number }> = ({ f, n = 80, box = [14, 6, 14], c = [0, 3, 0], col = '#FFE9B0', size = 0.05 }) => {
  const pos = useMemo(() => { const a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = (rn(i) - 0.5) * box[0]; a[i * 3 + 1] = rn(i + 1) * box[1]; a[i * 3 + 2] = (rn(i + 2) - 0.5) * box[2]; } return a; }, [n]);
  const arr = useMemo(() => new Float32Array(pos), [pos]);
  for (let i = 0; i < n; i++) { arr[i * 3] = pos[i * 3] + Math.sin(f / 40 + i) * 0.4 + c[0]; arr[i * 3 + 1] = ((pos[i * 3 + 1] + f * 0.012 * (0.5 + rn(i + 3))) % box[1]) + c[1] - 1; arr[i * 3 + 2] = pos[i * 3 + 2] + c[2]; }
  return <points><bufferGeometry><bufferAttribute attach="attributes-position" args={[arr, 3]} count={n} itemSize={3} /></bufferGeometry><pointsMaterial color={col} size={size} transparent opacity={0.8} depthWrite={false} sizeAttenuation /></points>;
};

// ---------------------------------------------------------------- marigolds (instanced petals)
export const Flowers: React.FC<{ count?: number; w?: number; d?: number; h?: number; seed?: number; wilt?: boolean; pos?: [number, number, number]; size?: number }> = ({ count = 140, w = 3, d = 2, h = 1, seed = 1, wilt, pos = [0, 0, 0], size = 1 }) => {
  const ref = useRef<THREE.InstancedMesh>(null), ref2 = useRef<THREE.InstancedMesh>(null);
  const cols = wilt ? ['#D99A1C', '#C27A0E', '#D8AE3A', '#B8650C'] : ['#F2A516', '#E8890C', '#F6C23E', '#D9780B'];
  useLayoutEffect(() => {
    const parent = new THREE.Object3D(), child = new THREE.Object3D(), col = new THREE.Color();
    for (let i = 0; i < count; i++) {
      const a = rn(i + seed) * Math.PI * 2, rr = Math.sqrt(rn(i + seed * 3 + 1));
      const x = Math.cos(a) * rr * w / 2, z = Math.sin(a) * rr * d / 2, y = (1 - rr * rr) * h * (0.7 + rn(i + 4) * 0.5) + 0.04;
      parent.position.set(x, y, z); parent.rotation.set((rn(i + 8) - 0.5) * 1.2, rn(i + 9) * 6.28, (rn(i + 10) - 0.5) * 1.2); parent.scale.setScalar(size * (0.8 + rn(i + 11) * 0.5)); parent.updateMatrixWorld();
      col.set(cols[i % 4]);
      for (let k = 0; k < 8; k++) {
        const ang = (k / 8) * 6.28;
        child.position.set(Math.cos(ang) * 0.075, 0, Math.sin(ang) * 0.075); child.rotation.set(0, -ang, 0); child.scale.set(0.085, 0.03, 0.05);
        child.updateMatrix(); child.matrixWorld.multiplyMatrices(parent.matrixWorld, child.matrix);
        ref.current!.setMatrixAt(i * 8 + k, child.matrixWorld); ref.current!.setColorAt(i * 8 + k, col);
      }
      child.position.set(0, 0.02, 0); child.rotation.set(0, 0, 0); child.scale.set(0.06, 0.04, 0.06); child.updateMatrix(); child.matrixWorld.multiplyMatrices(parent.matrixWorld, child.matrix);
      ref2.current!.setMatrixAt(i, child.matrixWorld);
    }
    ref.current!.instanceMatrix.needsUpdate = true; if (ref.current!.instanceColor) ref.current!.instanceColor.needsUpdate = true; ref2.current!.instanceMatrix.needsUpdate = true;
  }, [count, w, d, h, seed, wilt, size]);
  return (
    <group position={pos}>
      <instancedMesh ref={ref} args={[undefined, undefined, count * 8]} frustumCulled={false}><sphereGeometry args={[1, 10, 6]} /><meshToonMaterial color="#ffffff" /></instancedMesh>
      <instancedMesh ref={ref2} args={[undefined, undefined, count]} frustumCulled={false}><sphereGeometry args={[1, 8, 6]} /><meshToonMaterial color="#8a4a05" /></instancedMesh>
    </group>
  );
};
export const Sack: React.FC<{ pos: [number, number, number]; s?: number; rot?: number }> = ({ pos, s = 1, rot = 0 }) => (
  <group position={pos} scale={s} rotation={[0, rot, 0]}>
    <Toon geo={<capsuleGeometry args={[0.32, 0.45, 6, 12]} />} color="#CDB98C" pos={[0, 0.5, 0]} scale={[1, 1, 0.85]} />
    <Toon geo={<torusGeometry args={[0.2, 0.05, 8, 14]} />} color="#B59E6C" pos={[0, 0.98, 0]} rot={[Math.PI / 2, 0, 0]} />
    <Flowers count={14} w={0.4} d={0.4} h={0.12} seed={5} pos={[0, 1.0, 0]} size={0.9} />
  </group>
);

// ---------------------------------------------------------------- set pieces
export const Temple: React.FC<{ pos?: [number, number, number]; s?: number; f?: number; rot?: number }> = ({ pos = [0, 0, 0], s = 1, f = 0, rot = 0 }) => {
  const sand = '#E7C79C', sand2 = '#D9B07C';
  return (
    <group position={pos} scale={s} rotation={[0, rot, 0]}>
      {[0, 1, 2].map((i) => <Toon key={i} geo={<boxGeometry args={[11 + (2 - i) * 0.8, 0.22, 7 + (2 - i) * 0.8]} />} color={['#CDB083', '#D9BE96', '#C0A171'][i]} pos={[0, 0.11 + i * 0.22, 0]} line={0.01} />)}
      <Toon geo={<boxGeometry args={[9, 3.2, 5.4]} />} color={sand} pos={[0, 0.66 + 1.6, 0]} line={0.012} />
      <Toon geo={<boxGeometry args={[9.4, 0.3, 5.8]} />} color="#C9973A" pos={[0, 4.3, 0]} line={0.012} />
      {[-3.6, -1.8, 1.8, 3.6].map((x) => <group key={x}><Toon geo={<cylinderGeometry args={[0.28, 0.32, 3.1, 12]} />} color="#E07A1F" pos={[x, 2.2, 2.95]} /><Toon geo={<boxGeometry args={[0.8, 0.2, 0.8]} />} color="#C9973A" pos={[x, 3.85, 2.95]} /></group>)}
      <mesh position={[0, 1.9, 2.72]}><boxGeometry args={[1.8, 2.3, 0.1]} /><meshBasicMaterial color="#4a1626" /></mesh>
      <mesh position={[0, 3.05, 2.72]}><circleGeometry args={[0.9, 24, 0, Math.PI]} /><meshBasicMaterial color="#4a1626" /></mesh>
      <pointLight position={[0, 2, 3.2]} color="#FFB050" intensity={6} distance={7} />
      {[-0.7, 0, 0.7].map((x) => <Toon key={x} geo={<coneGeometry args={[0.1, 0.22, 10]} />} color="#C9973A" pos={[x, 3.7, 3.0]} rot={[Math.PI, 0, 0]} />)}
      {Array.from({ length: 26 }, (_, i) => { const x = -4.3 + i * 0.33; return <mesh key={i} position={[x, 4.05 - Math.sin((i / 25) * Math.PI) * 0.35, 3.05]}><sphereGeometry args={[0.1, 8, 6]} /><meshToonMaterial color={i % 2 ? '#F2A516' : '#E8890C'} /></mesh>; })}
      {/* shikhara tiers */}
      {Array.from({ length: 8 }, (_, i) => <group key={i}>
        <Toon geo={<cylinderGeometry args={[2.35 - i * 0.27, 2.6 - i * 0.28, 0.95, 4]} />} color={i % 2 ? sand2 : sand} pos={[0, 4.75 + i * 0.95, 0]} rot={[0, Math.PI / 4, 0]} line={0.012} />
        <Toon geo={<cylinderGeometry args={[2.5 - i * 0.28, 2.5 - i * 0.28, 0.12, 4]} />} color="#C9973A" pos={[0, 4.3 + i * 0.95 + 0.52, 0]} rot={[0, Math.PI / 4, 0]} line={0.02} />
      </group>)}
      <Toon geo={<cylinderGeometry args={[0.55, 0.55, 0.22, 16]} />} color="#C9973A" pos={[0, 12.5, 0]} />
      <Toon geo={Sph(0.38)} color="#C9973A" pos={[0, 12.9, 0]} />
      <mesh position={[0, 13.6, 0]}><cylinderGeometry args={[0.03, 0.03, 1.2, 6]} /><meshBasicMaterial color={OUT} /></mesh>
      <mesh position={[0.45, 13.85 + Math.sin(f / 6) * 0.03, 0]} rotation={[0, Math.sin(f / 7) * 0.25, 0]}><planeGeometry args={[0.9, 0.5]} /><meshBasicMaterial color="#C8451E" side={THREE.DoubleSide} /></mesh>
    </group>
  );
};
export const Tapri: React.FC<{ pos?: [number, number, number]; s?: number; f?: number; rot?: number }> = ({ pos = [0, 0, 0], s = 1, f = 0, rot = 0 }) => {
  const T = useTex();
  const tins = ['#C8451E', '#F2B632', '#2F8A83', '#9B3A56', '#E07A1F', '#4a78a8'];
  return (
    <group position={pos} scale={s} rotation={[0, rot, 0]}>
      {[[-2.1, -1], [2.1, -1], [-2.1, 1], [2.1, 1]].map(([x, z], i) => <Toon key={i} geo={<cylinderGeometry args={[0.07, 0.08, 3.3, 8]} />} color="#6a4a30" pos={[x, 1.65, z * 0.8]} />)}
      <mesh position={[0, 1.9, -0.82]}><boxGeometry args={[4.4, 2.2, 0.1]} /><meshToonMaterial map={T.tin} /></mesh>
      <mesh position={[0, 3.55, 0.1]} rotation={[0.28, 0, 0]}><boxGeometry args={[5.4, 0.1, 2.4]} /><meshToonMaterial map={T.tin} /></mesh>
      <mesh position={[0, 3.55, 0.1]} rotation={[0.28, 0, 0]}><boxGeometry args={[5.48, 0.14, 2.48]} /><meshBasicMaterial color={OUT} side={THREE.BackSide} /></mesh>
      <Toon geo={<boxGeometry args={[4.2, 0.12, 0.5]} />} color="#8a5a38" pos={[0, 2.3, -0.58]} line={0.02} />
      {tins.map((c, i) => <Toon key={i} geo={<boxGeometry args={[0.4, 0.45, 0.4]} />} color={c} pos={[-1.75 + i * 0.7, 2.6, -0.58]} line={0.05} />)}
      <mesh position={[0, 3.0, 0.78]} rotation={[0.1, 0, 0]}><planeGeometry args={[3.8, 1.2]} /><meshBasicMaterial map={T.sign} /></mesh>
      <Toon geo={<boxGeometry args={[4.4, 1.15, 1.1]} />} color="#9a6a3e" pos={[0, 0.58, 0.45]} line={0.015} />
      <Toon geo={<boxGeometry args={[4.6, 0.14, 1.3]} />} color="#B5835A" pos={[0, 1.2, 0.45]} line={0.02} />
      {[-1.6, -1.3, -1.0].map((x) => <mesh key={x} position={[x, 1.4, 0.55]}><cylinderGeometry args={[0.1, 0.08, 0.26, 10]} /><meshToonMaterial color="#FFF4D6" transparent opacity={0.8} /></mesh>)}
      <group position={[1.4, 1.27, 0.4]}><Toon geo={<cylinderGeometry args={[0.3, 0.38, 0.55, 14]} />} color="#E8E8E4" pos={[0, 0.3, 0]} /><Toon geo={<cylinderGeometry args={[0.04, 0.07, 0.5, 6]} />} color="#E8E8E4" pos={[0.4, 0.5, 0]} rot={[0, 0, -0.9]} /></group>
      {[0, 1, 2].map((i) => { const ph = ((f * 0.02 + i * 0.33) % 1); return <mesh key={i} position={[1.8 + Math.sin(ph * 6 + i) * 0.08, 1.9 + ph * 1.1, 0.4]} scale={0.1 + ph * 0.16}><sphereGeometry args={[1, 8, 6]} /><meshBasicMaterial color="#fff" transparent opacity={0.55 * (1 - ph)} depthWrite={false} /></mesh>; })}
    </group>
  );
};
export const Bench: React.FC<{ pos: [number, number, number]; rot?: number }> = ({ pos, rot = 0 }) => (
  <group position={pos} rotation={[0, rot, 0]}><Toon geo={<boxGeometry args={[2.2, 0.14, 0.6]} />} color="#A9744A" pos={[0, 0.55, 0]} line={0.02} />{[-0.9, 0.9].map((x) => <Toon key={x} geo={<boxGeometry args={[0.12, 0.5, 0.5]} />} color="#8a5a38" pos={[x, 0.25, 0]} line={0.03} />)}</group>
);
export const Bin: React.FC<{ pos: [number, number, number]; s?: number; rot?: number }> = ({ pos, s = 1, rot = 0 }) => {
  const T = useTex();
  return (
    <group position={pos} scale={s} rotation={[0, rot, 0]}>
      <Toon geo={<boxGeometry args={[1.5, 1.7, 1.1]} />} color="#4f6a5a" pos={[0, 0.85, 0]} line={0.02} />
      <Toon geo={<boxGeometry args={[1.65, 0.22, 1.25]} />} color="#3d5547" pos={[0, 1.78, 0]} line={0.02} />
      <mesh position={[0, 0.85, 0.56]}><planeGeometry args={[1.1, 0.12]} /><meshBasicMaterial color="#2c3f33" /></mesh>
    </group>
  );
};
export const Tree: React.FC<{ pos: [number, number, number]; s?: number; c?: string }> = ({ pos, s = 1, c = '#7F9A62' }) => (
  <group position={pos} scale={s}>
    <Toon geo={<cylinderGeometry args={[0.16, 0.24, 2.2, 8]} />} color="#6a4a30" pos={[0, 1.1, 0]} />
    {[[0, 3.3, 0, 1.5], [0.9, 2.8, 0.2, 1.1], [-0.9, 2.9, -0.1, 1.2], [0.1, 4.1, 0.1, 1.0], [-0.3, 3.0, 0.8, 1.0]].map(([x, y, z, r], i) => <Toon key={i} geo={Sph(r)} color={i % 2 ? c : '#8DA46A'} pos={[x, y, z]} line={0.02} />)}
  </group>
);
export const Lamp: React.FC<{ pos: [number, number, number]; on?: number }> = ({ pos, on = 1 }) => (
  <group position={pos}>
    <Toon geo={<cylinderGeometry args={[0.07, 0.09, 4.2, 8]} />} color="#3a2a22" pos={[0, 2.1, 0]} />
    <Toon geo={<boxGeometry args={[0.55, 0.14, 0.32]} />} color="#3a2a22" pos={[0, 4.25, 0]} />
    <mesh position={[0, 4.1, 0]}><sphereGeometry args={[0.17, 12, 10]} /><meshBasicMaterial color="#FFE9A8" /></mesh>
    <pointLight position={[0, 3.9, 0]} color="#FFC870" intensity={7 * on} distance={9} />
  </group>
);
export const House: React.FC<{ pos: [number, number, number]; w: number; h: number; d: number; c: string; seed?: number }> = ({ pos, w, h, d, c, seed = 0 }) => {
  const T = useTex();
  return (
    <group position={pos}>
      <Toon geo={<boxGeometry args={[w, h, d]} />} color={c} pos={[0, h / 2, 0]} line={0.008} />
      <Toon geo={<boxGeometry args={[w + 0.3, 0.25, d + 0.3]} />} color="#8a6a58" pos={[0, h + 0.1, 0]} line={0.02} />
      {Array.from({ length: Math.max(1, Math.floor((h - 1) / 1.7)) }, (_, r) => Array.from({ length: Math.max(1, Math.floor(w / 1.5)) }, (_, k) => (
        <group key={`${r}${k}`} position={[-w / 2 + 0.85 + k * 1.5, 1.6 + r * 1.7, d / 2 + 0.03]}>
          <mesh><planeGeometry args={[0.62, 0.9]} /><meshBasicMaterial color={(r + k + seed) % 3 === 0 ? '#FFD27A' : '#3a3555'} /></mesh>
          <mesh position={[0, 0, 0.01]}><planeGeometry args={[0.72, 0.08]} /><meshBasicMaterial color="#6a4a40" /></mesh>
        </group>
      )))}
      <mesh position={[0, 0.5, d / 2 + 0.03]}><planeGeometry args={[0.9, 1]} /><meshBasicMaterial color="#5a3a2a" /></mesh>
    </group>
  );
};
export const Ground: React.FC<{ road?: boolean; len?: number }> = ({ road = true, len = 160 }) => {
  const T = useTex();
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[len, 70]} /><meshToonMaterial map={T.paving} /></mesh>
      {road && <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}><planeGeometry args={[len, 5.5]} /><meshToonMaterial map={T.road} /></mesh>}
      {road && Array.from({ length: Math.floor(len / 3) }, (_, i) => <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-len / 2 + i * 3, 0.03, 0]}><planeGeometry args={[1.3, 0.12]} /><meshBasicMaterial color="#E8D9A8" /></mesh>)}
    </>
  );
};
export const Wall: React.FC<{ pos: [number, number, number]; w: number; h: number; rot?: number }> = ({ pos, w, h, rot = 0 }) => {
  const T = useTex();
  const t = useMemo(() => { const c = T.brick.clone(); c.needsUpdate = true; c.repeat.set(w / 5, h / 5); return c; }, [w, h]);
  return (
    <group position={pos} rotation={[0, rot, 0]}>
      <mesh position={[0, h / 2, 0]}><boxGeometry args={[w, h, 0.6]} /><meshToonMaterial map={t} /></mesh>
      <mesh position={[0, h / 2, 0]}><boxGeometry args={[w + 0.03, h + 0.03, 0.66]} /><meshBasicMaterial color={OUT} side={THREE.BackSide} /></mesh>
      <Toon geo={<boxGeometry args={[w + 0.4, 0.3, 0.9]} />} color="#A9784F" pos={[0, h + 0.15, 0]} line={0.02} />
    </group>
  );
};
export const Bird3: React.FC<{ pos: [number, number, number]; f: number; s?: number }> = ({ pos, f, s = 1 }) => {
  const w = Math.sin(f / 2.2) * 0.5;
  return <group position={pos} scale={s}><mesh rotation={[0, 0, w]} position={[-0.3, 0, 0]}><boxGeometry args={[0.6, 0.04, 0.2]} /><meshBasicMaterial color="#3a2a22" /></mesh><mesh rotation={[0, 0, -w]} position={[0.3, 0, 0]}><boxGeometry args={[0.6, 0.04, 0.2]} /><meshBasicMaterial color="#3a2a22" /></mesh></group>;
};
export const Scale: React.FC<{ pos: [number, number, number]; s?: number }> = ({ pos, s = 1 }) => (
  <group position={pos} scale={s}>
    <Toon geo={<cylinderGeometry args={[0.07, 0.07, 2.4, 8]} />} color="#3a2a22" pos={[0, 1.2, 0]} />
    <Toon geo={<boxGeometry args={[0.9, 0.12, 0.9]} />} color="#6a4a30" pos={[0, 0.06, 0]} />
    <Toon geo={<boxGeometry args={[2.6, 0.08, 0.1]} />} color="#3a2a22" pos={[0, 2.4, 0]} line={0.05} />
    {[-1.2, 1.2].map((x) => <group key={x}><mesh position={[x, 1.95, 0]}><cylinderGeometry args={[0.01, 0.01, 0.9, 4]} /><meshBasicMaterial color={OUT} /></mesh><Toon geo={<cylinderGeometry args={[0.55, 0.42, 0.16, 16]} />} color="#C9973A" pos={[x, 1.5, 0]} line={0.03} /></group>)}
    <Flowers count={22} w={0.7} d={0.7} h={0.25} seed={8} pos={[-1.2, 1.55, 0]} size={0.9} />
  </group>
);
