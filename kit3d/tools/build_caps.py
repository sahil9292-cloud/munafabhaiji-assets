#!/usr/bin/env python3
"""build_caps.py voice.srt rows.txt out.json [voice.mp3] -> caps [{n,s,e,t}] from SRT word timing (words spread inside each cue by letter weight)"""
import re, sys, json, unicodedata, pathlib, subprocess
srt, rows, out = sys.argv[1:4]
voice = sys.argv[4] if len(sys.argv) > 4 else None
def ts(x): h, m, s = x.replace(',', '.').split(':'); return int(h)*3600+int(m)*60+float(s)
norm = lambda w: re.sub(r'[^\w]', '', unicodedata.normalize('NFD', w).replace('़', ''))
blocks = re.findall(r'(\d+:\d+:\d+[,.]\d+)\s*-->\s*(\d+:\d+:\d+[,.]\d+)\s*\n(.+?)(?:\n\n|\Z)', pathlib.Path(srt).read_text()+'\n\n', re.S)
words = []  # (norm, start, end)
for a, b, txt in blocks:
    ws = txt.split(); a, b = ts(a), ts(b)
    wt = [(len(norm(w))*1.6 if re.search(r'\d', w) else len(norm(w))) + 2.5 for w in ws]; tot = sum(wt); c = a
    for w, x in zip(ws, wt):
        d = (b - a) * x / tot; words.append((norm(w), c, c + d)); c += d
sil = []
if voice:   # snap row starts that fall inside a real pause to the moment speech resumes
    log = subprocess.run(['ffmpeg','-hide_banner','-i',voice,'-af','silencedetect=noise=-35dB:d=0.15','-f','null','-'],capture_output=True,text=True).stderr
    st = None
    for m in re.finditer(r'silence_(start|end): ([\d.]+)', log):
        if m[1]=='start': st=float(m[2])
        elif st is not None: sil.append((st,float(m[2]))); st=None
R = [l.split('|||') for l in pathlib.Path(rows).read_text().splitlines() if l.strip()]
i, caps = 0, []
for n, (dev, rom) in enumerate(R, 1):
    dw = dev.split(); first = i
    for w in dw:
        assert i < len(words) and words[i][0] == norm(w), f'row {n}: "{w}" vs SRT "{words[i][0] if i < len(words) else None}" (word {i})'
        i += 1
    st0 = words[first][1]
    for a, b in sil:
        if a < st0 < b - 0.05: st0 = b - 0.03
    caps.append({'n': n, 's': round(st0, 2), 'we': round(words[i-1][2], 2), 't': rom.strip().replace('\\n', '\n')})
assert i == len(words), f'{len(words)-i} SRT words unused'
for k, c in enumerate(caps):
    nxt = caps[k+1]['s'] if k+1 < len(caps) else c['we']
    c['e'] = round(min(max(c['we'], c['s'] + 0.5), nxt - 0.02) if k+1 < len(caps) else c['we'] + 0.3, 2)
    del c['we']
    for l in c['t'].replace('{', '').replace('}', '').split('\n'):
        if len(l) > 20: print('WARN long line', c['n'], repr(l))
pathlib.Path(out).write_text(json.dumps(caps, ensure_ascii=False, indent=1))
print(len(caps), 'rows; last end', caps[-1]['e'])
for c in caps: print(c['n'], c['s'], c['e'], c['t'].replace('\n', ' / '))
