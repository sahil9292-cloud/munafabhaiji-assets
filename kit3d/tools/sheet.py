import sys, glob, re
from PIL import Image, ImageDraw
d = sys.argv[1]; per = int(sys.argv[2]) if len(sys.argv) > 2 else 12
fs = sorted(glob.glob(d + '/s_*.png'), key=lambda f: float(re.search(r's_([\d.]+)\.png', f).group(1)))
def sheet(files, name, cols=6, start=1):
    w, h = Image.open(files[0]).size; w2, h2 = int(w * .5), int(h * .5)
    S = Image.new('RGB', (cols * w2, ((len(files) + cols - 1) // cols) * h2), 'white')
    for i, f in enumerate(files):
        im = Image.open(f).convert('RGB').resize((w2, h2)); ImageDraw.Draw(im).text((6, 6), f'{start+i} @{re.search(r"s_([\d.]+)", f).group(1).lstrip("0")}', fill=(255, 0, 0)); S.paste(im, ((i % cols) * w2, (i // cols) * h2))
    S.save(name)
for k in range(0, len(fs), per): sheet(fs[k:k + per], f'{d}/../sheet{k//per}.png', start=k + 1)
print(len(fs))
