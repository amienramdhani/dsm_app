"""Rekam layar DSM asli (api.php di-mock, DATA CONTOH). Hasil: _shots/*.png + _shots/meta.js
Pakai: python3 capture.py   (butuh php, playwright). Server php -S dijalankan otomatis."""
import json, os, subprocess, time, pathlib
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[2]
OUT = HERE / '_shots'; OUT.mkdir(exist_ok=True)
SECRET = 'CONTOHAAAABBBBCCCCDDDDEEEEFFFF22'
CODES = ['CNTH-AB23','CNTH-CD45','CNTH-EF67','CNTH-GH89','CNTH-JK23','CNTH-LM45','CNTH-NP67','CNTH-QR89']
meta = {}

def run(pg, mode, tag):
    def api(route):
        fn = json.loads(route.request.post_data or '{}').get('fn')
        res = {'apiLogin': {'need2fa': True, 'mode': mode, 'ticket': 'x' * 40},
               'apiTotpSetup': {'secret': SECRET, 'nik': '1234567', 'uri': 'otpauth://totp/DSM%3A1234567?secret=' + SECRET + '&issuer=DSM'},
               'apiTotpEnable': {'token': 'contoh', 'backupCodes': CODES}}.get(fn)
        route.fulfill(status=200, content_type='application/json', body=json.dumps({'ok': True, 'result': res}))
    pg.route('**/api.php*', api)
    pg.goto('http://127.0.0.1:8765/index.php'); pg.wait_for_timeout(3500)

def shot(pg, name, sels=()):
    pg.wait_for_timeout(450)
    pg.evaluate('document.activeElement && document.activeElement.id==="" ')
    pg.screenshot(path=str(OUT / (name + '.png')), caret='initial')
    r = {}
    for key, sel in sels:
        b = pg.locator(sel).first.bounding_box()
        r[key] = [round(b['x'], 1), round(b['y'], 1), round(b['width'], 1), round(b['height'], 1)]
    meta[name] = r

LOGIN = [('nik', '#inNik'), ('pin', '#inPin'), ('masuk', '#loginBtn')]
def login(pg, p):
    shot(pg, p + 'login0', LOGIN)
    pg.click('#inNik')
    for i, c in enumerate('1234567'):
        pg.keyboard.type(c); shot(pg, f'{p}nik{i+1}', LOGIN)
    pg.click('#inPin')
    for i, c in enumerate('1234'):
        pg.keyboard.type(c); shot(pg, f'{p}pin{i+1}', LOGIN)
    pg.click('#loginBtn'); pg.wait_for_timeout(900)

php = subprocess.Popen(['php', '-S', '127.0.0.1:8765', '-t', str(ROOT)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
try:
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        for p, vp in [('h_', (390, 844)), ('l_', (1440, 900))]:
            ctx = b.new_context(viewport={'width': vp[0], 'height': vp[1]}, device_scale_factor=2, accept_downloads=True)
            ctx.grant_permissions(['clipboard-read', 'clipboard-write'], origin='http://127.0.0.1:8765')
            pg = ctx.new_page(); run(pg, 'setup', p); login(pg, p)
            # QR contoh: diburamkan + cap CONTOH supaya tidak bisa discan
            pg.evaluate("""()=>{const q=document.getElementById('tfaQr');q.style.position='relative';q.style.overflow='hidden';
              q.querySelector('svg').style.filter='blur(5px)';const s=document.createElement('div');s.textContent='CONTOH';
              s.style.cssText='position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-24deg);background:#D92D20;color:#fff;font:900 24px Inter,sans-serif;letter-spacing:3px;padding:6px 18px;border:3px solid #fff;border-radius:6px;white-space:nowrap';q.appendChild(s);}""")
            S1 = [('qr', '#tfaQr'), ('open', '#tfaOpen'), ('key', '#tfaKey'), ('copy', '#tfaCopyKey'), ('next', '#tfaNext'), ('card', '.tfaCard')]
            maxs = pg.evaluate("(()=>{const c=document.querySelector('.tfaCard');return c.scrollHeight-c.clientHeight})()")
            shot(pg, p + 's1', S1)
            pg.click('#tfaCopyKey'); pg.wait_for_timeout(100); pg.evaluate('document.activeElement.blur()')
            shot(pg, p + 's1copied', S1)
            pg.wait_for_timeout(1600)
            for i in range(0, 13):
                pg.evaluate(f"document.querySelector('.tfaCard').scrollTop={maxs*i/12}")
                shot(pg, f'{p}scr{i}', S1)
            pg.click('#tfaNext')
            S2 = [('code', '#tfaSetCode'), ('verify', '#tfaEnableBtn'), ('card', '.tfaCard')]
            shot(pg, p + 'code0', S2)
            for i, c in enumerate('482913'):
                pg.keyboard.type(c); shot(pg, f'{p}code{i+1}', S2)
            pg.click('#tfaEnableBtn'); pg.wait_for_timeout(900)
            S3 = [('list', '#tfaCodeList'), ('copy', '#tfaCopyCodes'), ('dl', '#tfaDl'), ('ack', '.tfaAck'), ('go', '#tfaGo'), ('card', '.tfaCard')]
            shot(pg, p + 'bk0', S3)
            with pg.expect_download(): pg.click('#tfaDl')
            pg.evaluate('document.activeElement.blur()'); shot(pg, p + 'bk1', S3)
            pg.check('#tfaAck'); pg.evaluate('document.activeElement.blur()'); shot(pg, p + 'bk2', S3)
            ctx.close()
            # login berikutnya
            ctx = b.new_context(viewport={'width': vp[0], 'height': vp[1]}, device_scale_factor=2)
            pg = ctx.new_page(); run(pg, 'verify', p); login(pg, p + 'v')
            V = [('code', '#tfaCode'), ('masuk', '#tfaVerifyBtn'), ('card', '.tfaCard')]
            shot(pg, p + 'ver0', V)
            for i, c in enumerate('731508'):
                pg.keyboard.type(c); shot(pg, f'{p}ver{i+1}', V)
            ctx.close()
        b.close()
finally:
    php.terminate()
(OUT / 'meta.js').write_text('window.META=' + json.dumps(meta) + ';')
print(len(meta), 'shot')
