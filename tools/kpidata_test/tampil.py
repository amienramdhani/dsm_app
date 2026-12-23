# Cek tampilan 5 peran di 390x844 dan 1440x900 lewat server sungguhan. Tangkapan layar ke folder argumen 1.
import subprocess,json,os,sys,time,glob,tempfile
from playwright.sync_api import sync_playwright
D=os.path.dirname(os.path.abspath(__file__));O=sys.argv[1];os.makedirs(O,exist_ok=True);dr=tempfile.mkdtemp();env={**os.environ,'KPIDATA_DIR':dr,'PHP_CLI_SERVER_WORKERS':'4'}
ak=json.loads(subprocess.check_output(['php',D+'/isi.php'],env=env));lg=open(dr+'/log','w');sv=subprocess.Popen(['php','-S','127.0.0.1:8125','-t',D+'/../..'],env=env,stdout=lg,stderr=lg);time.sleep(1);U='http://127.0.0.1:8125/kpidata/';bad=0
CEK="""()=>{const v=document.querySelector('#view')||document.body,W=innerWidth,o=[];if(document.documentElement.scrollWidth>W+1)o.push('GESER '+document.documentElement.scrollWidth);if(/undefined|NaN|\\[object/.test(v.innerText))o.push('TEKS RUSAK '+v.innerText.match(/.{0,30}(undefined|NaN|\\[object).{0,20}/)[0]);
const sc=e=>{for(;e&&e!==document.body;e=e.parentElement){const s=getComputedStyle(e).overflowX;if(s==='auto'||s==='scroll')return true}return false};
document.querySelectorAll('#view *,.modal *,.mk *').forEach(e=>{const r=e.getBoundingClientRect();if(!r.width||!r.height)return;const s=getComputedStyle(e);if(r.right>W+1&&!sc(e))o.push('KELUAR '+(e.className||e.tagName));if(e.children.length===0&&e.innerText&&e.scrollWidth>e.clientWidth+1&&s.overflowX==='hidden'&&s.display!=='inline'&&s.textOverflow!=='ellipsis')o.push('POTONG '+(e.className||e.tagName)+' '+e.innerText.slice(0,25))});return[...new Set(o)].slice(0,6)}"""
with sync_playwright() as p:
    try:b=p.chromium.launch()
    except Exception:b=p.chromium.launch(executable_path=glob.glob('/opt/pw-browsers/chromium*/chrome-linux*/chrome')[0])
    for nm,w,h in[('hp',390,844),('pc',1440,900)]:
        for role in['u_admin','u_viewer','u_management','u_member','u_other']:
            if role!='u_member' and role!='u_other' and nm=='pc': # perangkat ke-2
                pass
            cx=b.new_context(viewport={'width':w,'height':h},locale='id-ID',timezone_id='Asia/Jakarta');g=cx.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));g.on('console',lambda m:er.append(m.text) if m.type=='error' else None);g.on('requestfailed',lambda r:er.append('gagal '+r.url))
            if role in('u_member','u_other','u_admin'):
                g.goto(U);g.wait_for_selector('.mkn');x=g.evaluate(CEK);bad+=len(x);x and print(nm,'masuk',x);g.screenshot(path=f'{O}/{nm}_masuk.png');g.click(f'[data-id={role}]');g.wait_for_timeout(150);g.screenshot(path=f'{O}/{nm}_pin.png');g.keyboard.type('4826')
            else:g.goto(U+'#k='+ak[role]['k']);g.click('.mk .btn.p')
            g.wait_for_selector('#nav button',state='attached');assert '#' not in g.url,g.url
            for pg in g.evaluate("[...new Set([...document.querySelectorAll('[data-pg]')].map(x=>x.dataset.pg))]"):
                g.evaluate("p=>document.querySelector(`[data-pg=\"${p}\"]`).click()",pg);g.wait_for_timeout(350)
                subs=[None]+g.evaluate("[...document.querySelectorAll('#view [data-rt],#view [data-dt],#view [data-st],#view [data-it],#view [data-iv]')].map(e=>{const k=Object.keys(e.dataset).find(k=>['rt','dt','st','it','iv'].includes(k));return`[data-${k}=\"${e.dataset[k]}\"]`})")
                for s in subs:
                    if s:g.evaluate("s=>{const e=document.querySelector('#view '+s);e&&e.click()}",s);g.wait_for_timeout(120)
                    x=g.evaluate(CEK)
                    if x:bad+=1;print(nm,role,pg,s,x)
                    g.screenshot(path=f"{O}/{nm}_{role[2:]}_{pg}{'' if not s else '_'+s.split(chr(34))[1]}.png",full_page=nm=='hp' and s is None)
            if er:bad+=1;print(nm,role,'ERROR',er[:4])
            cx.close()
    b.close()
sv.terminate();L=[l for l in open(dr+'/log') if 'PHP ' in l and 'Development' not in l or 'kpidata ' in l and 'GET' not in l and 'POST' not in l];L and print('LOG',L[:5])
print('Tampilan:', 'bersih' if not bad and not L else f'{bad} temuan');sys.exit(1 if bad or L else 0)
