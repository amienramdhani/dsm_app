import sys;sys.path.insert(0,'/tmp/lab')
from api import *
from playwright.sync_api import sync_playwright
class W:
    def __init__(s,role,w=1440,h=900,mobile=False):
        s.role=role;s.err=[];s.p=sync_playwright().start();s.b=s.p.chromium.launch();s.c=s.b.new_context(viewport=dict(width=w,height=h),is_mobile=mobile,has_touch=mobile,device_scale_factor=2 if mobile else 1,service_workers='block');s.c.add_init_script("document.addEventListener('DOMContentLoaded',()=>{const st=document.createElement('style');st.textContent='#zoomSuggestOverlay{display:none!important}';document.head.append(st)})");s.g=s.c.new_page();s.g.set_default_timeout(60000)
        s.g.on('pageerror',lambda e:s.err.append('ERR '+str(e)[:200]))
        t=login(role);s.g.goto('http://127.0.0.1:8777/index.php');s.g.evaluate("t=>{for(const S of [localStorage,sessionStorage])S.setItem('sp-token',t);}",t);s.g.reload();s.g.wait_for_function("()=>typeof REPORT!=='undefined'&&REPORT&&!document.getElementById('app').hidden",timeout=90000);s.idle()
    def idle(s,ms=900):
        s.g.wait_for_timeout(500)
        for _ in range(60):
            if s.g.evaluate("()=>{const o=document.getElementById('appLoading'),b=document.getElementById('busy');const sk=[...document.querySelectorAll('#main .v6load,#main .skel,#main .skeleton')].some(e=>e.offsetParent);return !(o&&!o.hidden&&o.offsetParent)&&!(b&&!b.hidden&&b.offsetParent)&&!sk}"):break
            s.g.wait_for_timeout(400)
        s.g.wait_for_timeout(ms)
    def pages(s):return s.g.evaluate("()=>[...document.querySelectorAll('#navigation [data-page]')].map(b=>b.dataset.page)")
    def go(s,p):s.g.evaluate("p=>navigateTo(p)",p);s.idle()
    def close(s):s.b.close();s.p.stop()
