// node tools/stills.mjs out/stills 3.5 10 20 ...   (seconds) -> PNGs at 1/2 scale
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import fs from 'fs'; import { execSync } from 'child_process';
const [outDir, ...secs] = process.argv.slice(2); fs.mkdirSync(outDir, { recursive: true });
const browserExecutable = execSync("ls /opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell | head -1").toString().trim();
const serveUrl = await bundle({ entryPoint: 'src/index.ts' });
const comp = await selectComposition({ serveUrl, id: process.env.COMP || 'StoryVideo', browserExecutable });
for (const s of secs) {
  await renderStill({  serveUrl, composition: comp, frame: Math.round(Number(s) * 30), output: `${outDir}/s_${String(s).padStart(6, '0')}.png`, browserExecutable, scale: 0.5 });
  console.log('done', s);
}
