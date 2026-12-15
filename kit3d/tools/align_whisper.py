#!/usr/bin/env python3
"""align_whisper.py voice.mp3 rows.txt out_caps.json   (no SRT needed; cloud workspace only)
How: split the voice at real silences -> Whisper(hi) transcribes each short segment -> consonant-skeleton DP maps segments to script words -> words spread inside segment by letter weight."""
import sys, re, json, subprocess, difflib, unicodedata, functools, os, tempfile
import sherpa_onnx, soundfile as sf
voice, rows_f, out = sys.argv[1:4]
WDIR = os.environ.get('WDIR', 'sherpa-onnx-whisper-small/')
rows = [l.split('|||') for l in open(rows_f, encoding='utf8') if l.strip()]
dev = [r[0].strip() for r in rows]; rom = [(r[1].strip() if len(r) > 1 else '').replace('\\n', '\n') for r in rows]
words, rowof = [], []
for i, r in enumerate(dev):
    for w in r.split(): words.append(w); rowof.append(i)
wav = tempfile.mktemp(suffix='.wav')
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', voice, '-ar', '16000', '-ac', '1', wav], check=True)
x, sr = sf.read(wav, dtype='float32'); dur = len(x) / sr
rec = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=WDIR + 'small-encoder.int8.onnx', decoder=WDIR + 'small-decoder.int8.onnx', tokens=WDIR + 'small-tokens.txt', language='hi', task='transcribe', num_threads=2)
log = subprocess.run(['ffmpeg', '-hide_banner', '-i', voice, '-af', 'silencedetect=noise=-35dB:d=0.22', '-f', 'null', '-'], capture_output=True, text=True).stderr
sil, st = [], None
for m in re.finditer(r'silence_(start|end): ([\d.]+)', log):
    if m[1] == 'start': st = float(m[2])
    elif st is not None: sil.append((st, float(m[2]))); st = None
speech, cur = [], 0.0
for s, e in sil:
    if s - cur > 0.08: speech.append((cur, s))
    cur = e
if dur - cur > 0.08: speech.append((cur, dur))
segs = []
for a, b in speech:
    if b - a < 0.25: continue
    s = rec.create_stream(); s.set_option('max_tokens_per_second', '25')
    s.accept_waveform(sr, x[int(max(0, a - 0.05) * sr):int((b + 0.05) * sr)]); rec.decode_stream(s)
    if s.result.text.strip(): segs.append((a, b, s.result.text))
MAP = {'द': 'ड', 'ट': 'त', 'थ': 'त', 'ध': 'ड', 'झ': 'ज', 'भ': 'ब', 'प': 'ब', 'फ': 'ब', 'व': 'ब', 'ख': 'क', 'ग': 'क', 'श': 'स', 'ष': 'स', 'ण': 'न', 'ञ': 'न', 'ङ': 'न', 'ह': '', 'य': '', 'ज़': 'ज', 'ड़': 'ड', 'ढ़': 'ढ', 'फ़': 'ब', 'क़': 'क', 'ख़': 'क', 'ग़': 'क'}
def sk(t):
    t = unicodedata.normalize('NFC', t); o = ''
    for ch in t:
        c = ord(ch)
        if ch.isdigit(): o += ch
        elif 0x0915 <= c <= 0x0939 or 0x0958 <= c <= 0x095F: o += MAP.get(ch, ch)
        elif c < 0x0900 and ch.isalnum(): o += ch.lower()
    return o
W = [sk(w) for w in words]; N = len(W); S = [sk(s[2]) for s in segs]; K = len(S)
@functools.lru_cache(None)
def cost(i, a, b): return 1 - difflib.SequenceMatcher(None, S[i], ''.join(W[a:b]), autojunk=False).ratio()
INF = 1e9; dp = [[INF] * (N + 1) for _ in range(K + 1)]; bp = [[0] * (N + 1) for _ in range(K + 1)]; dp[0][0] = 0
for i in range(1, K + 1):
    for b in range(1, N + 1):
        for a in range(max(0, b - 22), b):
            if dp[i - 1][a] < INF:
                c = dp[i - 1][a] + cost(i - 1, a, b)
                if c < dp[i][b]: dp[i][b] = c; bp[i][b] = a
B, b = [N], N
for i in range(K, 0, -1): b = bp[i][b]; B.append(b)
B = B[::-1]
ws, we = [None] * N, [None] * N
for i, (a, b, _) in enumerate(segs):
    idx = list(range(B[i], B[i + 1]))
    if not idx: continue
    lw = [len(W[k]) * (1.6 if re.search(r'\d', words[k]) else 1) + 1 for k in idx]; tot = sum(lw); c = 0
    for k, l in zip(idx, lw): ws[k] = a + (b - a) * c / tot; we[k] = a + (b - a) * (c + l) / tot; c += l
caps = []
for i in range(len(dev)):
    ks = [k for k in range(N) if rowof[k] == i and ws[k] is not None]
    caps.append({'n': i + 1, 's': round(ws[ks[0]], 2), 'e': round(we[ks[-1]], 2), 't': rom[i]})
for i in range(len(caps) - 1): caps[i]['e'] = round(min(max(caps[i]['e'], caps[i]['s'] + 0.3), caps[i + 1]['s'] - 0.02), 2)
json.dump(caps, open(out, 'w'), ensure_ascii=False, indent=1)
print(len(segs), 'segments,', len(caps), 'rows'); [print(f"{c['s']:6.2f} {c['e']:6.2f} {c['t']!r}") for c in caps]
