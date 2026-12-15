#!/usr/bin/env python3
"""patch_srt.py voice.srt rows.txt out.srt : ElevenLabs SRT drops digits; re-insert the script's numeric tokens into the right cue."""
import re, sys, unicodedata, pathlib
srt, rows, out = sys.argv[1:4]
norm = lambda w: re.sub(r'[^\w]', '', unicodedata.normalize('NFD', w).replace('़', ''))
script = [w for l in pathlib.Path(rows).read_text().splitlines() if l.strip() for w in l.split('|||')[0].split()]
blocks = re.findall(r'(\d+:\d+:\d+[,.]\d+ --> \d+:\d+:\d+[,.]\d+)\s*\n(.+?)(?:\n\n|\Z)', pathlib.Path(srt).read_text() + '\n\n', re.S)
cues = [[t, b.split()] for t, b in blocks]
i = 0
for ci, (t, ws) in enumerate(cues):
    k = 0
    while k < len(ws):
        while i < len(script) and norm(script[i]) != norm(ws[k]):
            assert re.search(r'\d', script[i]), f'cue {ci+1}: script "{script[i]}" vs srt "{ws[k]}"'
            if k == 0 and ci > 0: cues[ci-1][1].append(script[i])
            else: ws.insert(k, script[i]); k += 1
            i += 1
        i += 1; k += 1
assert i == len(script) or all(re.search(r'\d', s) for s in script[i:]), 'script words left'
while i < len(script): cues[-1][1].append(script[i]); i += 1
pathlib.Path(out).write_text('\n'.join(f'{n}\n{t}\n{" ".join(ws)}\n' for n, (t, ws) in enumerate(cues, 1)))
print(len(cues), 'cues patched')
