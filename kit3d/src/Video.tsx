import React from 'react';
import { AbsoluteFill, Audio, Img, Sequence, staticFile } from 'remotion';
import { T } from './theme';
import { TOTAL, R } from './data';
import { Overlay, useFonts } from './chrome';
import { SCENES } from './scenes';

const starts = SCENES.map((s, i) => (i === 0 ? 0 : R(s.r)));
const EDGE = 1766; // px: animation area height; cream paper below
const torn = (() => {
  let d = `M0 ${EDGE - 14}`;
  for (let x = 0; x <= 1080; x += 36) d += ` L${x} ${EDGE - 14 + ((x / 36) % 2 ? 12 : -4) + Math.sin(x * 0.07) * 6}`;
  return d + ' L1080 1920 L0 1920 Z';
})();
export const Video: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: '#F3E7CF' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: EDGE, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920 }}>
          {SCENES.map(({ C: Comp }, i) => {
            const s = starts[i], e = i + 1 < SCENES.length ? starts[i + 1] : TOTAL;
            return (
              <Sequence key={i} from={T(s)} durationInFrames={T(e) - T(s)}>
                <Comp t0={s} dur={T(e) - T(s)} />
              </Sequence>
            );
          })}
        </div>
      </div>
      <svg width={1080} height={1920} style={{ position: 'absolute', left: 0, top: 0 }}>
        <path d={torn} fill="#F3E7CF" stroke="#2B1D14" strokeWidth={4} strokeLinejoin="round" />
      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: EDGE + 6, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22 }}>
        <Img src={staticFile('brand/logo.png')} style={{ width: 108, height: 108, borderRadius: 54, boxShadow: '0 4px 10px rgba(0,0,0,0.22)' }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <div style={{ fontFamily: 'Lora', fontWeight: 700, fontSize: 40, color: '#6B2234', lineHeight: 1.1 }}>MunafaBhaiJi</div>
          <div style={{ fontFamily: 'Inter', fontWeight: 600, fontSize: 24, color: '#2B1D14' }}>Dhandhe ki baat, kahani ke saath</div>
        </div>
      </div>
      <Overlay />
      <Audio src={staticFile('voice.mp3')} volume={1} />
    </AbsoluteFill>
  );
};
