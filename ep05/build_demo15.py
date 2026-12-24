#!/usr/bin/env python3
"""Build the 15s Ep 05 preview scene (full-frame, 4 shots: dukaan, dabbe, subah, mall).
usage: python3 ep05/build_demo15.py  -> writes ep05/caps15.json + ep05/scene15.json
"""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(HERE)

PLAN = [
 ("p5_dukaan", ["Hamare mama ji ki\ndukaan pe {6 mahine} se", "{sale gir} rahi thi."]),
 ("p5_dabbe", ["Phir unhone {40 ghar}\nmein ek-ek", "{khaali dabba}\nbheja."]),
 ("p5_subah", ["Agli subah {32 dabbe}\nulte mile."]),
 ("p5_mall", ["Hua ye ki saamne\n{3,000 logon} wala", "mall khul gaya.", "Padosi bole,"]),
]

def plain(t): return t.replace('{', '').replace('}', '')
FPS = 30
caps = []; s = 0.0
shots = []; cum = 0
for typ, texts in PLAN:
    first = len(caps) + 1
    for t in texts:
        w = len(plain(t).split())
        d = round(0.34 * w + 0.20, 2)
        caps.append({"n": len(caps) + 1, "s": round(s, 2), "e": round(s + d, 2), "t": t})
        s = round(s + d + 0.06, 2)
    last = len(caps)
    end = caps[last - 1]["e"] + 0.06
    f_end = round(end * FPS)
    f_dur = max(2, f_end - cum)
    shots.append({"type": typ, "dur": round(f_dur / FPS, 4)})
    cum = f_end

scene = {
 "fps": FPS, "edge": False, "scale": 1,
 "capsFile": "ep05/caps15.json", "endRow": len(caps), "endCard": False,
 "badge": {"ep": "EP 05", "sub": "Mama ka ulta dabba"},
 "shots": shots,
}
json.dump(caps, open(os.path.join(HERE, "caps15.json"), "w"), indent=1)
json.dump(scene, open(os.path.join(HERE, "scene15.json"), "w"), indent=1)
print("caps:", len(caps), "shots:", len(shots), "total:", round(cum / FPS, 2), "s", "frames:", cum)
for sh in shots: print(" ", sh["type"], sh["dur"])
