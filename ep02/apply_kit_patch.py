"""Apply the Ep 02 overlay to a copy of kit3d. usage: python3 ep02/apply_kit_patch.py <story_dir>  (run from repo root)"""
import shutil, sys, os
S = sys.argv[1]; K = os.path.join(S, 'src') + '/'
for f in ('ep2.tsx', 'world4.tsx'):
    shutil.copy(os.path.join('ep02', 'kit3d', 'src', f), K + f)
def sub(p, a, b):
    s = open(p).read(); assert a in s, (p, a[:50]); open(p, 'w').write(s.replace(a, b, 1))
sub(K+'t3d.tsx', "tilak?: boolean };", "tilak?: boolean; sit?: boolean };")
sub(K+'t3d.tsx', "rotation={[sw * s, 0, 0]}>", "rotation={[p.sit ? -1.5 : sw * s, 0, 0]}>")
sub(K+'chrome.tsx', "top: 640, height: 76", "top: 572, height: 76")
sub(K+'chrome.tsx', "left: 0, right: 0, top: 572", "left: 0, right: 80, top: 572")
sub(K+'chrome.tsx', "fontSize: 29", "fontSize: 26")
sub(K+'chrome.tsx', "left: 18, top: 40, display", "left: 18, top: 104, display")
sub(K+'chrome.tsx', "right: 24, top: 44, textAlign: 'center'", "left: 18, top: 152, textAlign: 'left'")
sub(K+'scenes.tsx', 'A(44)', 'A(43)')
d = open(K+'data.ts').read()
d = d.replace("END_ROW = 44", "END_ROW = 43").replace("'EP 01'", "'EP 02'").replace("'Kachra = Kaccha maal'", "'Pehla customer'")
i = d.index("export const SPEAK"); j = d.index("};", i) + 2
d = d[:i] + "export const SPEAK: Record<string, [number, number][]> = {\n  dinesh: [[R(15), RE(16)], [R(20), RE(20)], [R(30), RE(34)]],\n  gupta: [[R(18), RE(18)], [R(29), RE(29)]],\n  mock: [[R(5), RE(6)]],\n  owner: [[R(36), RE(36)]],\n};" + d[j:]
open(K+'data.ts', 'w').write(d)
v = open(K+'Video.tsx').read()
v = v.replace("import { SCENES } from './scenes';", "import { SCENES2 as SCENES } from './ep2';")
i = v.index("const EDGE"); j = v.index("export const Video"); v = v[:i] + v[j:]
a = v.index("      <svg width={1080}"); b = v.index("      <Overlay />"); v = v[:a] + v[b:]
v = v.replace("height: EDGE, overflow", "height: 1920, overflow")
open(K+'Video.tsx', 'w').write(v)
print('kit patched')
