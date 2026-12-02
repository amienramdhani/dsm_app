"""Render video dari compose.html (jalankan capture.py dulu).
Pakai:  python3 render.py            -> dua MP4
        python3 render.py stills     -> cuma contoh frame tiap adegan (_stills/)
Butuh: playwright, ffmpeg, font Inter."""
import sys, subprocess, pathlib, json
from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).resolve().parent
FPS = 30
AUDIO = HERE / '_audio'   # dari narasi.py; kalau tidak ada, video dibuat hening
PANJANG = json.loads((AUDIO / 'durasi.json').read_text()) if (AUDIO / 'durasi.json').exists() else {}
VERSI = {'hp': (1080, 1920, 'DSM-Login-Authenticator-Versi-HP.mp4'),
         'laptop': (1920, 1080, 'DSM-Login-Authenticator-Versi-Laptop.mp4')}
stills = 'stills' in sys.argv
# ulang sebagian adegan saja: python3 render.py adegan=0,3 (adegan lain dipakai ulang dari _work/)
only = next(({int(x) for x in a[7:].split(',')} for a in sys.argv if a.startswith('adegan=')), None)
work = HERE / ('_stills' if stills else '_work'); work.mkdir(exist_ok=True)

with sync_playwright() as pw:
    b = pw.chromium.launch(args=['--allow-file-access-from-files'])
    for v, (w, h, out) in VERSI.items():
        pg = b.new_page(viewport={'width': w, 'height': h})
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto((HERE / 'compose.html').as_uri())
        durs = pg.evaluate('v=>setup(v)', v)
        durs = PANJANG.get(v, durs)
        print(v, len(durs), 'adegan,', sum(durs), 'detik', flush=True)
        parts = []
        for i, d in enumerate(durs):
            if stills:
                for k, f in enumerate((0.2, 0.55, 0.92)):
                    pg.evaluate('([i,t])=>frame(i,t)', [i, d * f])
                    pg.screenshot(path=str(work / f'{v}_{i:02d}_{k}.jpg'), type='jpeg', quality=85)
                continue
            part = work / f'{v}_{i:02d}.mp4'; tmp = work / f'{v}_{i:02d}.tmp.mp4'
            if only is not None and i not in only and part.exists():
                parts.append(part); continue
            ff = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', str(FPS), '-i', '-',
                                   '-vf', 'scale=in_range=pc:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', '24',
                                   '-profile:v', 'high', '-level', '4.1', str(tmp)], stdin=subprocess.PIPE)
            img = None
            for n in range(round(d * FPS)):
                if pg.evaluate('([i,t])=>frame(i,t)', [i, n / FPS]) or img is None:
                    img = pg.screenshot(type='jpeg', quality=92)
                ff.stdin.write(img)
            ff.stdin.close()
            if ff.wait() != 0: sys.exit('ffmpeg gagal di adegan %d' % i)
            tmp.rename(part); parts.append(part); print(' adegan', i, 'ok', flush=True)
        if errs: sys.exit('error halaman: ' + errs[0])
        if not stills:
            lst = work / f'{v}.txt'; lst.write_text(''.join(f"file '{p.name}'\n" for p in parts))
            if v in PANJANG:   # narasi: nada sedikit dinaikkan, suara diratakan biar jelas di speaker HP
                src = ['-i', str(AUDIO / f'{v}.wav')]
                af = ['-af', 'rubberband=pitch=1.025,highpass=f=80,equalizer=f=3500:t=q:w=1:g=2,acompressor=threshold=-18dB:ratio=2.5:attack=8:release=120,loudnorm=I=-15:TP=-1.5:LRA=7,apad']
                br = '96k'
            else:              # trek audio hening supaya aman diputar/dikirim di WhatsApp
                src = ['-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono']; af = []; br = '24k'
            subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', str(lst), *src, '-map', '0:v', '-map', '1:a',
                            '-c:v', 'copy', *af, '-c:a', 'aac', '-ar', '44100', '-b:a', br, '-t', str(sum(durs)), '-movflags', '+faststart', str(HERE / out)], check=True)
            print(out, (HERE / out).stat().st_size // 1024, 'KB', flush=True)
        pg.close()
    b.close()
