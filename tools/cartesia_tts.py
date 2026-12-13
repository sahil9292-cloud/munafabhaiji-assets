#!/usr/bin/env python3
"""Reads tts_jobs/*.json, makes missing mp3s with Cartesia, rotates keys.
Keys come only from env vars CARTESIA_KEY_1..CARTESIA_KEY_9 (GitHub Secrets). Never printed."""
import os, json, glob, time, urllib.request, urllib.error, datetime, pathlib

# Each Cartesia account has its OWN copy of the voice, so the voice id depends on the key used.
# Voice ids are not secrets (useless without that account's key).
VOICE_IDS = {
    "CARTESIA_KEY_1": "d5e1b323-d22f-4c9d-832f-13a647e2fa19",
    "CARTESIA_KEY_2": "6195b30f-3ce3-40b1-91f4-cf223baca2ad",
    "CARTESIA_KEY_3": "c621f587-e97b-4304-91e9-f21acf10d3c0",
    "CARTESIA_KEY_4": "51288c30-7b1c-43a6-b514-f436bdff6ead",
}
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
        "language": job.get("language", "hi"),
        "output_format": {"container": "mp3", "sample_rate": 44100, "bit_rate": 128000},
    }
    gc = {k: job[k] for k in ("speed", "emotion") if k in job}
    if gc:
        body["generation_config"] = gc
    n = len(job["transcript"])
    body["voice"] = {"mode": "id", "id": ""}
    for name, key in keys:
        if name in dead or used.get(name, 0) + n > BUDGET:
            continue
        body["voice"]["id"] = VOICE_IDS.get(name) or job.get("voice_id", VOICE_IDS["CARTESIA_KEY_1"])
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
