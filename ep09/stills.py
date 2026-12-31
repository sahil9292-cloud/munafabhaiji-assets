import os,glob,shutil
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw,ImageFont
H=os.path.dirname(os.path.abspath(__file__));K=H+'/../kit2d';out=H+'/stills';shutil.rmtree(out,ignore_errors=True);os.makedirs(out)
C=['आठ हज़ार देने को {पैसे नहीं}?','और नया फ़ोन {18,000} का?','रीना ने सोनू का {स्टेटस} दिखाया','छह महीने पहले लिए थे {₹8,000}','"बस {दस दिन}।"','उन्हीं पैसों से {सिलाई मशीन} आनी थी','"दोस्त है यार, {क्या सोचेगा?}"','तभी {सोनू} आया','हाथ {गल्ले} तक पहुँच गया','गल्ला बंद, आगे रख दी {पर्ची}','"हर महीने {2,000}। साइन कर।"','"दोस्त पे {भरोसा} नहीं?"','"भरोसा था, तभी {चुप} रहा।"','सोनू की हँसी {रुक} गई','उसने {साइन} कर दिया','"यार, इस बार {रहने दे} ना?"','विकास ने पर्ची की {फ़ोटो} भेजी','"{EMI} भर सकता है, तो उधार भी"','पहले एक हज़ार, {रात को} बाकी','"बस {तीन} तारीख़ें और, फिर मशीन"','"दोस्ती अपनी जगह, {हिसाब} अपनी जगह"']
caps=[{'n':i+1,'s':i,'e':i+.96,'t':c} for i,c in enumerate(C)]
sc={'fps':30,'edge':True,'edgeW':44,'capX':360,'capY':1010,'capScale':.82,'caps':caps,'endCard':False,'shots':[{'type':'e9','n':i+1,'dur':1} for i in range(21)]}
with sync_playwright() as pw:
    b=pw.chromium.launch(args=['--no-sandbox']);g=b.new_page(viewport={'width':720,'height':1280},device_scale_factor=1.5)
    errs=[];g.on('pageerror',lambda e:errs.append(str(e)));g.goto('file://'+K+'/runner.html');g.wait_for_function('window.ready===true')
    g.add_script_tag(path=H+'/scenes.js');g.evaluate('s=>window.loadScene(s)',sc)
    for i in range(21):
        g.evaluate('i=>window.frame(i)',i*30+20);g.screenshot(path=f'{out}/{i+1:02d}.png')
    b.close()
print(errs[:5])
f=sorted(glob.glob(out+'/*.png'));ft=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',26)
for n,(a,z) in enumerate([(0,6),(6,12),(12,18),(18,21)],1):
    S=Image.new('RGB',(3*480+32,((z-a+2)//3)*853+(((z-a+2)//3)+1)*8),(40,40,40))
    for i,x in enumerate(f[a:z]):
        im=Image.open(x).convert('RGB').resize((480,853));d=ImageDraw.Draw(im);d.ellipse((420,48,466,94),fill=(30,30,30));d.text((443,71),str(a+i+1),font=ft,fill='white',anchor='mm')
        S.paste(im,(8+(i%3)*488,8+(i//3)*861))
    S.save(f'{H}/sheet{n}.png')
