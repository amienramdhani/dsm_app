exec(open('/tmp/lab/dm2.py').read().split("if __name__")[0])
import os;w=int(os.environ.get('WW','1366'));m=w<761;r=os.environ.get('RR','SA');os.makedirs('n/ad2',exist_ok=True)
x=W(r,w,844 if m else 820,m);g=x.g;er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]));g.on('console',lambda c:er.append(c.text[:200]) if c.type=='error' else None);g.wait_for_timeout(2500);close(g);tick(x,'admin',4000)
g.wait_for_function("()=>document.querySelector('.admB')",timeout=20000)
N=g.evaluate("()=>[...document.querySelectorAll('.admList>details.adminFeature')].map(d=>d.dataset.feature)");bad=[]
for i,n in enumerate(N):
    g.evaluate("n=>{const t=[...document.querySelectorAll('.admList>details.adminFeature')].find(d=>d.dataset.feature===n);document.querySelector('.admB')._dsmGoPanel(t)}",n);g.wait_for_timeout(700)
    o=g.evaluate("""()=>{const h=document.querySelector('.ab-m .dsmDetailHost'),c=h&&h.firstElementChild;return {hal:document.documentElement.scrollWidth-innerWidth,isi:h?h.innerText.trim().length:0,tinggi:h?h.offsetHeight:0,buka:[...document.querySelectorAll('.admList>details[open]')].length,judul:document.querySelector('.ab-m .ab-ph b')?.innerText,on:document.querySelector('.ab-sm .on')?.innerText,lebar:h?[...h.querySelectorAll('*')].filter(e=>e.offsetHeight&&!e.closest('.table-scroll,[class*=scroll],table,.apvTw')&&e.getBoundingClientRect().right>h.getBoundingClientRect().right+2).slice(0,3).map(e=>e.className||e.tagName):[]}}""")
    if o['hal']>0 or o['isi']<5 or o['buka']!=1 or o['lebar']:bad.append((n,o))
    if os.environ.get('SS'):g.query_selector('.ab-pn').screenshot(path=f'n/ad2/{w}_{i:02d}.png')
print(r,w,len(N),'masalah',bad);print('error',er)
