"""MiloVoice voice job runner (GitHub Actions). milo/jobs/*.txt -> milo/output/*.mp3"""
import json, os, re, subprocess, sys, tempfile, time
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent
CFG = json.loads((ROOT / "config.json").read_text(encoding="utf-8"))
EMAIL, PASSWORD = os.environ.get("MILO_EMAIL", ""), os.environ.get("MILO_PASSWORD", "")

def safe(s):  # repo public hai: logs me email/password kabhi nahi
    for v in (EMAIL, PASSWORD):
        if v: s = s.replace(v, "***")
    return re.sub(r"[^\s@]+@[^\s@]+", "***", s)

def split(text, limit):
    parts, cur = [], ""
    for s in re.split(r"(?<=[.!?।])\s+", " ".join(text.split())):
        while len(s) > limit:  # ek bahut lamba sentence: space par kaato
            cut = s.rfind(" ", 0, limit + 1)
            cut = cut if cut > 0 else limit
            if cur: parts.append(cur); cur = ""
            parts.append(s[:cut].strip()); s = s[cut:].strip()
        if cur and len(cur) + 1 + len(s) > limit:
            parts.append(cur); cur = s
        else:
            cur = f"{cur} {s}".strip()
    return parts + ([cur] if cur else [])

def dump(page):
    print("--- page par ye dikh raha hai ---")
    for el in page.locator("button, a[download], textarea, input, [role=alert]").all()[:60]:
        if el.is_visible():
            d = el.evaluate("e => [e.tagName, e.type, e.innerText, e.getAttribute('aria-label'), e.title, e.placeholder, e.disabled]")
            print(safe(" | ".join(str(x)[:80] for x in d if x)))

    print("frames:", sorted({f.url.split("/")[2] for f in page.frames if f.url.startswith("http")}))
    for el in page.locator("input[type=email], input[type=password]").all():
        print(el.get_attribute("type"), "filled:", bool(el.input_value()), "valid:", el.evaluate("e => e.validity.valid"))
    print("captcha widget:", page.locator(".cf-turnstile, .g-recaptcha, .h-captcha, [name='cf-turnstile-response'], iframe[src*='captcha'], iframe[src*='challenges.cloudflare']").count())

def login(page):
    page.goto(CFG["url"])
    try: page.wait_for_load_state("networkidle", timeout=20000)  # page poora load ho, tab type karo
    except Exception: pass
    page.locator("input[type=email]").fill(EMAIL)
    page.locator("input[type=password]").fill(PASSWORD)
    page.locator(CFG["sign_in_button"]).click()
    page.locator(CFG["text_box"]).wait_for(timeout=60000)

def make_part(page, text, dest):
    page.goto(CFG["url"])
    page.locator(CFG["text_box"]).fill(text)
    buttons = page.locator(CFG["download_button"])
    page.wait_for_timeout(3000)
    before = buttons.count()
    page.locator(CFG["generate_button"]).first.click(timeout=30000)
    end = time.time() + CFG["timeout_sec"]
    while buttons.count() <= before:
        if time.time() > end:
            raise RuntimeError("Naya download button nahi aaya")
        page.wait_for_timeout(500)
    with page.expect_download(timeout=CFG["timeout_sec"] * 1000) as d:
        (buttons.first if CFG["newest"] == "first" else buttons.last).click()
    d.value.save_as(dest)

def process(page, job):
    parts = split(job.read_text(encoding="utf-8"), CFG["max_chars"])
    if not parts: raise RuntimeError("Job file khali hai")
    (ROOT / "output").mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        files = []
        for i, text in enumerate(parts, 1):
            files.append(Path(tmp) / f"part{i:03}.audio")
            make_part(page, text, files[-1])
            print(f"{job.name}: {i}/{len(parts)}", flush=True)
            time.sleep(CFG["gap_sec"])
        lst = Path(tmp) / "list.txt"
        lst.write_text("".join(f"file '{f}'\n" for f in files))
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(lst),
                        "-c:a", "libmp3lame", "-q:a", "2", str(ROOT / "output" / f"{job.stem}.mp3")], check=True)
    job.replace(job.with_suffix(".done"))

def main():
    jobs = sorted((ROOT / "jobs").glob("*.txt"))
    if not jobs: return print("Koi job nahi")
    if not (EMAIL and PASSWORD): sys.exit("MILO_EMAIL / MILO_PASSWORD secrets set nahi hain")
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(accept_downloads=True)
        try:
            login(page)
            for job in jobs:
                process(page, job)
        except Exception as e:
            print("RUKA:", safe(str(e)))
            try: dump(page)
            except Exception: print("page dump nahi hua")
            sys.exit(1)
        finally:
            browser.close()

if __name__ == "__main__":
    main()
