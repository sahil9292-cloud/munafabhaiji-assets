import React from 'react';
import { Composition } from 'remotion';
import { Video } from './Video';
import { FPS, T } from './theme';
import { TOTAL } from './data';
import { T3D } from './t3d';
export const Root: React.FC = () => (
  <>
  <Composition id="StoryVideo" component={Video} durationInFrames={T(TOTAL)} fps={FPS} width={1080} height={1920} />
  <Composition id="T3D" component={T3D} durationInFrames={120} fps={30} width={1080} height={1920} />
  </>
);
