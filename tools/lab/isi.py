# uji isi panel Admin tahap 2: semua sub tab, lebar, dan foto. WW=1366|488|390 RR=SA|ADMIN python3 isi.py
exec(open('/tmp/lab/dm2.py').read().split("if __name__")[0])
import os;w=int(os.environ.get('WW','1366'));m=w<761;r=os.environ.get('RR','SA');os.makedirs('n/is',exist_ok=True)
x=W(r,w,844 if m else 900,m);g=x.g;er=[];g.on('console',lambda c:er.append(c.text[:200]) if c.type in('error','warning') else None);g.wait_for_timeout(2000);close(g);tick(x,'admin',3500)
N=g.evaluate("()=>[...document.querySelectorAll('.admList>details.adminFeature')].filter(d=>['ap','h','d'].includes(d.dataset.dsmGroup)).map(d=>d.dataset.feature)");bad=[];k=0
CEK="""()=>{const h=document.querySelector('.ab-m .dsmDetailHost'),R=h.getBoundingClientRect().right,tw='.ai-tw,.rcWrap,.dWrap,.dfScroll,.cbSc,.v6covTbl,.ohTbl,.ai-sg,.dTabs,.table-scroll';return {hal:document.documentElement.scrollWidth-innerWidth,lebar:[...h.querySelectorAll('*')].filter(e=>e.offsetHeight&&!e.closest(tw)&&e.getBoundingClientRect().right>R+1).slice(0,3).map(e=>e.className||e.tagName),tb:[...h.querySelectorAll('table')].filter(t=>t.offsetHeight).map(t=>{const c=t.tBodies[0]?.querySelector('td'),d=t.tHead?.querySelector('th'),p=t.parentNode;return [c&&getComputedStyle(c).fontSize,d&&getComputedStyle(d).fontSize,d&&getComputedStyle(d).backgroundColor,p.scrollWidth-p.clientWidth]}),btn:[...h.querySelectorAll('button')].filter(b=>b.offsetHeight&&b.innerText&&b.innerText!==b.innerText.toUpperCase()).map(b=>b.innerText).slice(0,4)}}"""
for n in N:
    g.evaluate("n=>{const t=[...document.querySelectorAll('.admList>details.adminFeature')].find(d=>d.dataset.feature===n);document.querySelector('.admB')._dsmGoPanel(t)}",n);g.wait_for_timeout(900)
    S=g.evaluate("()=>[...document.querySelectorAll('.dsmDetailHost .ai-sg>button,.dsmDetailHost .dTabs>button')].map(b=>b.innerText)") or ['']
    for i,s in enumerate(S):
        if s:g.evaluate("i=>[...document.querySelectorAll('.dsmDetailHost .ai-sg>button,.dsmDetailHost .dTabs>button')][i].click()",i);g.wait_for_timeout(1100)
        if 'edit dealer' in n:g.fill('#v6deQ','ADELIA');g.click('#v6deGo');g.wait_for_timeout(1500)
        if 'PEMILIK' in s:g.fill('#ohQ','ADELIA');g.wait_for_timeout(1800)
        if 'DEFAULT' in s:g.click('#dfLoad');g.wait_for_timeout(1500)
        o=g.evaluate(CEK);print(n,'|',s.replace('\n',' '),o)
        g.query_selector('.ab-pn').screenshot(path=f'n/is/{w}_{k:02d}.png');k+=1
print('error',er,x.err)
