exec(open('/tmp/lab/dm2.py').read().split("if __name__")[0])
import os
w=int(os.environ.get('WW','1366'));m=w<761;x=W(os.environ.get('RR','RGM'),w,844 if m else 820,m);g=x.g;er=[];g.on('pageerror',lambda e:er.append(str(e)[:200]));g.wait_for_timeout(2500);close(g);tick(x,'brand',2500)
g.evaluate("()=>[...document.querySelectorAll('#main button')].find(e=>e.offsetParent&&e.innerText.trim()==='GROWTH')?.click()");g.wait_for_timeout(4000);g.screenshot(path=f'n/gs{w}_0.png',full_page=True)
def ganti(k,v):
    g.evaluate("([k,v])=>{const s=document.querySelector('#view [data-k='+k+'][data-v6cs]');s.value=v;s.dispatchEvent(new Event('change',{bubbles:true}))}",[k,v]);g.wait_for_timeout(2200)
ganti('metric','STSO');g.screenshot(path=f'n/gs{w}_1.png',full_page=True)
print(g.evaluate("()=>[...document.querySelectorAll('.v7gt .v7tw tr')].slice(0,5).concat([...document.querySelectorAll('.v7gt .v7tw tr.tt')]).map(r=>r.innerText.replace(/\\s+/g,' ').slice(0,230))"))
g.evaluate("()=>{const e=document.querySelector('.v7gt tr.grp,.v7gt tr[data-v7r]');e&&e.click()}");g.wait_for_timeout(900);g.screenshot(path=f'n/gs{w}_2.png',full_page=not m)
if m:g.evaluate("()=>v6SheetClose()");g.wait_for_timeout(400)
for t in('[data-k=ar][data-v=hi]','th[data-v7s=T][data-k="2"],th[data-k="2"]','th[data-v7s=T][data-k="2"],th[data-k="2"]','[data-k=mode][data-v=model]'):
    g.evaluate("t=>document.querySelector('.v7gt '+t).click()",t);g.wait_for_timeout(500)
    print(t,g.evaluate("()=>[...document.querySelectorAll('.v7gt .v7tw tbody tr:not(.sub)')].slice(0,5).map(r=>[r.cells[0].innerText,r.cells[r.cells.length-1].innerText].join('='))+' || '+document.querySelector('.v7sc .r').innerText.replace(/\\n/g,' ')"))
if not m:
    for v in('WK','PREV'):ganti('cmp',v);print(v,g.evaluate("()=>document.querySelector('.v7sa').innerText.replace(/\\n/g,' ')+'|'+document.querySelector('.v7fa').innerText.replace(/\\s+/g,' ').slice(0,200)"))
ganti('metric','SO');print(g.evaluate("()=>(document.querySelector('.v7sa,.v7ms').innerText).replace(/\\n/g,' ')"))
print(w,er,g.evaluate("document.documentElement.scrollWidth-innerWidth"))
print(g.evaluate("()=>[...document.querySelectorAll('.v7gtm .v7segs,.v7gtm .v7segs>*')].map(e=>[e.className,e.offsetTop,e.offsetHeight,getComputedStyle(e).margin])"))
ganti('metric','STSO');print(g.evaluate("()=>{const t=document.querySelector('.v7gt .v7tw');return [t.scrollWidth,t.clientWidth]}"));g.locator('.v7gt .v7tw').first.screenshot(path=f'n/tb{w}.png')
