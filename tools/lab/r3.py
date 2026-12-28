# pembantu Playwright untuk semua skrip lab, dipotong oleh m0.py
exec("import os")
from playwright.sync_api import sync_playwright
ACC=dict(SALES='2021.01.01',ASM='2018.03.01',RGM='2015.01.01',HOS='HOS1',ADMIN='AD01',SA='SA01',TM='2022.09.09')
_PW=[None]
class W:
    def __init__(s,role,w=1366,h=900,mob=False):
        os.system('mysql dsmlab -e "delete from _devices"') # batas 5 perangkat per akun, khusus database lab
        if not _PW[0]:_PW[0]=sync_playwright().start()
        s.b=_PW[0].chromium.launch();s.c=s.b.new_context(viewport=dict(width=w,height=h),is_mobile=mob,has_touch=mob,service_workers='block')
        s.g=g=s.c.new_page();s.err=[];g.on('pageerror',lambda e:s.err.append(str(e)[:300]))
        g.goto('http://127.0.0.1:8777/index.php');g.wait_for_selector('#inNik',timeout=60000);g.fill('#inNik',ACC.get(role,role));g.fill('#inPin','1234');g.evaluate("()=>document.getElementById('loginForm').requestSubmit()")
        g.wait_for_function('()=>typeof REPORT!=="undefined"&&REPORT',timeout=60000);s.idle()
    def idle(s):
        s.g.wait_for_timeout(300)
        try:s.g.wait_for_function("()=>!document.querySelector('#view .v6load')",timeout=8000)
        except Exception:pass
    def close(s):s.b.close()
def tick(x,p,ms=1500):x.g.evaluate("p=>{navigateTo(p)}",p);x.g.wait_for_timeout(ms);x.idle()
def clk(g,re):return g.evaluate("r=>{const b=[...document.querySelectorAll('button,summary,a')].find(b=>b.offsetParent&&new RegExp(r,'i').test(b.innerText.trim()));b&&b.click();return !!b}",re)
def pan(g,n):return g.evaluate("n=>{const t=[...document.querySelectorAll('details.adminFeature')].find(d=>(d.dataset.feature||'').toLowerCase().includes(n.toLowerCase()));if(t){const w=document.querySelector('.admWrap');w&&w._dsmGoPanel?w._dsmGoPanel(t):t.open=true}return !!t}",n)
x=W('SA')
