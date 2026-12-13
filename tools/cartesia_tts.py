#!/usr/bin/env python3
"""Reads tts_jobs/*.json, makes missing mp3s with Cartesia, rotates keys.
Keys come only from env vars CARTESIA_KEY_1..CARTESIA_KEY_9 (GitHub Secrets). Never printed."""
import os, json, glob, time, urllib.request, urllib.error, datetime, pathlib

BUDGET = int(os.environ.get("KEY_BUDGET", "17000"))  # credits per key per month
USAGE_FILE = pathlib.Path("tts_usage.json")
month = datetime.datetime.utcnow().strftime("%Y-%m")
usage = json.loads(USAGE_FILE.read_text()) if USAGE_FILE.exists() else {}
if usage.get("month") != month:
    usage = {"month": month, "used": {}}
used = usage["used"]

keys = [(f"CARTESIA_KEY_{i}", os.environ.get(f"CARTESIA_KEY_{i}", "").strip()) for i in range(1, 10)]
keys = [(n, k) for n, k in keys if k]
if not keys:
    raise SystemExit("No CARTESIA_KEY_N secrets found")
dead = set()

def synth(job):
    body = {
        "model_id": job.get("model_id", "sonic-3.6"),
        "transcript": job["transcript"],
        "voice": {"mode": "id", "id": job.get("voice_id", "d5e1b323-d22f-4c9d-832f-13a647e2fa19")},
        "language": job.get("language", "hi"),
        "output_format": {"container": "mp3", "sample_rate": 44100, "bit_rate": 128000},
    }
    gc = {k: job[k] for k in ("speed", "emotion") if k in job}
    if gc:
        body["generation_config"] = gc
    n = len(job["transcript"])
    for name, key in keys:
        if name in dead or used.get(name, 0) + n > BUDGET:
            continue
        req = urllib.request.Request("https://api.cartesia.ai/tts/bytes", data=json.dumps(body).encode(),
            headers={"Authorization": f"Bearer {key}", "Cartesia-Version": "2026-08-14", "Content-Type": "application/json"})
        try:
            data = urllib.request.urlopen(req, timeout=120).read()
            used[name] = used.get(name, 0) + n
            print(f"  ok via {name}, chars={n}, used_now={used[name]}")
            return data
        except urllib.error.HTTPError as e:
            print(f"  {name}: HTTP {e.code}")
            if e.code in (401, 402, 429):
                dead.add(name); used[name] = BUDGET
                continue
            raise
    raise SystemExit("All keys exhausted or over budget")

made = 0
for jf in sorted(glob.glob("tts_jobs/*.json")):
    for job in json.loads(pathlib.Path(jf).read_text()).get("jobs", []):
        out = pathlib.Path(job["path"])
        if out.exists():
            continue
        print(f"{jf}: making {out}")
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_bytes(synth(job))
        made += 1
        time.sleep(0.3)
USAGE_FILE.write_text(json.dumps(usage, indent=1))
print(f"done, made {made} file(s)")
