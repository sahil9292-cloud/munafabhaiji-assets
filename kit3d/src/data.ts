import rms from './rms.json';
import caps from './caps.json';
export const RMS: number[] = rms as number[];
export type Cap = { n: number; s: number; e: number; t: string };
export const CAPS: Cap[] = caps as Cap[];
/** start second of caption row n (1-based) */
export const R = (n: number) => CAPS[n - 1].s;
/** end second of caption row n */
export const RE = (n: number) => CAPS[n - 1].e;
/** caption row where the logo end card begins (the small logo overlay hides from here) */
export const END_ROW = 44;
export const LESSON: string = 'EP 01';
export const LESSON_SUB = 'Kachra = Kaccha maal';
export const TOTAL = CAPS[CAPS.length - 1].e + 1.5;
/** per character: time windows (seconds) in which that character's mouth may move; names are used by lip('name', t) */
export const SPEAK: Record<string, [number, number][]> = {
  neigh: [[R(7), RE(8)]],
  kishan: [[R(16), RE(17)], [R(24), RE(24)], [R(34), RE(36)]],
  wala: [[R(23), RE(23)]],
  pujari: [[R(31), RE(32)]],
};
export const SCENE_TAGS: { s: number; e: number; tag: string }[] = [];
export const SFX: [string, number, number][] = [];
