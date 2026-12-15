import React, { useEffect, useState } from 'react';
import { AbsoluteFill, Img, Sequence, delayRender, continueRender, interpolate, spring, staticFile, useCurrentFrame } from 'remotion';
import { C, P, FPS, SPRING, T, clamp, eio } from './theme';
import { CAPS, Cap, LESSON, LESSON_SUB, R, END_ROW } from './data';
import { PAGE_NAME } from './brand';

type FontDef = [string, string, string, string?, string?];
const FONTS: FontDef[] = [
  ...(['600', '700', '800', '900'].flatMap((w) => [
    ['Inter', w, `inter-latin-${w}-normal.woff2`],
    ['Inter', w, `inter-latin-ext-${w}-normal.woff2`, 'normal', 'U+20A0-20C0'],
  ]) as FontDef[]),
  ['Lora', '600', 'lora-latin-600-normal.woff2'],
  ['Lora', '700', 'lora-latin-700-normal.woff2'],
  ['Lora', '600', 'lora-latin-600-italic.woff2', 'italic'],
];
export const useFonts = () => {
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all(FONTS.map(([f, w, u, st, ur]) => new FontFace(f, `url(${staticFile('fonts/' + u)})`, { weight: w, style: st ?? 'normal', ...(ur ? { unicodeRange: ur } : {}) }).load().then((ff) => document.fonts.add(ff))))
      .then(() => continueRender(h))
      .catch(() => continueRender(h));
  }, [h]);
};

export type Cam = { a: [number, number, number]; b: [number, number, number] };
/** 540x960 design space scaled 2x. Virtual camera: focus point (x,y) and zoom z, eased from a to b over the scene. */
export const Stage: React.FC<{ dur: number; push?: number; cam?: Cam; hud?: React.ReactNode; children: React.ReactNode; bg?: string }> = ({ dur, push = 0.05, cam, hud, children, bg }) => {
  const f = useCurrentFrame();
  const cm: Cam = cam ?? { a: [270, 480, 1], b: [270, 480, 1 + push] };
  const k = eio(Math.min(1, f / Math.max(1, dur)));
  const cx = cm.a[0] + (cm.b[0] - cm.a[0]) * k, cy = cm.a[1] + (cm.b[1] - cm.a[1]) * k, cz = cm.a[2] + (cm.b[2] - cm.a[2]) * k;
  const punch = 1 + 0.03 * (1 - Math.min(1, f / 4));
  const op = interpolate(f, [0, 4], [0.55, 1], clamp);
  return (
    <AbsoluteFill style={{ background: bg ?? P.cream, opacity: op }}>
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${punch})`, transformOrigin: '50% 50%' }}>
        <div style={{ width: 540, height: 960, transform: 'scale(2)', transformOrigin: '0 0', position: 'relative', overflow: 'hidden' }}>
          <svg width={540} height={960} viewBox="0 0 540 960" style={{ position: 'absolute', left: 0, top: 0 }}>
            <g transform={`translate(270,480) scale(${cz}) translate(${-cx},${-cy})`}>{children}</g>
            {hud}
          </svg>
        </div>
      </div>
      {f < 4 && <AbsoluteFill style={{ background: '#fff', opacity: 0.3 * (1 - f / 4) }} />}
    </AbsoluteFill>
  );
};

const parse = (t: string) =>
  t.split('\n').map((line, i) => (
    <div key={i}>
      {line.split(/(\{[^}]+\})/).map((p, j) =>
        p.startsWith('{') ? <span key={j} style={{ color: '#F5C84B' }}>{p.slice(1, -1)}</span> : <span key={j}>{p}</span>
      )}
    </div>
  ));

// Caption pill: dark rounded box, white text, ONE yellow {key word}, 2-4 words, lower part of the frame.
const Caption: React.FC<{ cap: Cap; len: number }> = ({ cap, len }) => {
  const f = useCurrentFrame();
  const sp = spring({ frame: f, fps: FPS, config: { damping: 14, stiffness: 260, mass: 0.5 } });
  const out = interpolate(f, [len - 2, len], [1, 0], clamp);
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 640, height: 76, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: Math.min(1, sp * 1.6) * out, transform: `scale(${0.9 + 0.1 * Math.min(1.05, sp)})` }}>
      <div style={{ fontFamily: 'Inter', fontWeight: 800, fontSize: 29, lineHeight: 1.18, color: '#fff', textAlign: 'center', whiteSpace: 'nowrap', background: 'rgba(43,29,20,0.93)', padding: '9px 22px 10px', borderRadius: 14, boxShadow: '0 4px 10px rgba(0,0,0,0.28)' }}>
        {parse(cap.t)}
      </div>
    </div>
  );
};

export const Overlay: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', inset: 0 }}>
        <div style={{ width: 540, height: 960, transform: 'scale(2)', transformOrigin: '0 0', position: 'relative' }}>
          {PAGE_NAME !== '' && t < R(END_ROW) - 0.1 && (
            <div style={{ position: 'absolute', left: 18, top: 40, display: 'flex', alignItems: 'center', gap: 7, background: '#f3ebddd9', padding: '3px 12px 3px 3px', borderRadius: 24, boxShadow: '0 2px 6px rgba(0,0,0,0.18)' }}>
              <Img src={staticFile('brand/logo.png')} style={{ width: 38, height: 38, borderRadius: 19 }} />
              <div style={{ fontFamily: 'Lora', fontWeight: 700, fontSize: 17, color: P.maroon, whiteSpace: 'nowrap' }}>{PAGE_NAME}</div>
            </div>
          )}
          {LESSON !== '' && (
            <div style={{ position: 'absolute', right: 24, top: 44, textAlign: 'center' }}>
              <div style={{ display: 'inline-block', padding: '5px 16px', borderRadius: 18, background: P.maroon, color: '#fff', fontFamily: 'Inter', fontWeight: 800, fontSize: 13, letterSpacing: 1.6 }}>{LESSON}</div>
              <div style={{ marginTop: 4, padding: '2px 10px', borderRadius: 10, background: '#f3ebddd9', fontFamily: 'Inter', fontWeight: 600, fontSize: 11.5, color: P.ink }}>{LESSON_SUB}</div>
            </div>
          )}
          {CAPS.map((c, i) => {
            const len = Math.max(4, T(c.e + 0.03) - T(c.s));
            return (
              <Sequence key={i} from={T(c.s)} durationInFrames={len}>
                <Caption cap={c} len={len} />
              </Sequence>
            );
          })}
        </div>
      </div>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at center, transparent 55%, rgba(30,15,5,0.22) 100%)', pointerEvents: 'none' }} />
      <AbsoluteFill style={{ opacity: 0.1, mixBlendMode: 'multiply', pointerEvents: 'none', backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' seed='${(f % 3) + 1}'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.9 0'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>")` }} />
    </AbsoluteFill>
  );
};
