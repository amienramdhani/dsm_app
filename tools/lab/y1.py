import sys;A0=sys.argv[1:]
from cap import *
ACC['TM']='2022.09.09'
def vis(g):return g.evaluate("()=>[...document.querySelectorAll('#view label')].filter(e=>e.offsetParent&&e.querySelector('select')).map(l=>l.innerText.split('\\n')[0]+':'+l.querySelector('select').options.length)")
def sales():
    x=W('SALES',1366,900);g=x.g;g.wait_for_timeout(2500);g.screenshot(path='n/s_home.png',full_page=True);print('home',g.evaluate("()=>[document.querySelectorAll('.v6xtv').length,(document.querySelector('.aksiOm')||{}).innerText,(document.querySelector('#view').innerText.match(/Butuh.{0,30}/g)||[])]"))
    for p in('tim','dos','customer','analisa','brand','transaksi','peringkat','kpi','targetso','informasi'):
        tick(x,p,2200);print(p,vis(g));g.screenshot(path=f'n/s_{p}.png')
    print(x.err);x.close()
def rgm():
    x=W('RGM',1366,900);g=x.g;tick(x,'dos',2500);print('dos',vis(g),g.evaluate("()=>[!!document.getElementById('dosApply'),[...document.querySelectorAll('.v7d2 .v7tw')].map(e=>[e.scrollWidth,e.clientWidth])]"))
    S="([i,v])=>{const s=document.getElementById(i);s.value=v;s.dispatchEvent(new Event('change',{bubbles:true}))}"
    st="()=>[JSON.stringify(dosFilter),document.querySelector('.v7ds .n b').innerText]"
    print(g.evaluate(st));g.evaluate(S,['dosRegion','JAWA TIMUR']);x.idle();print(g.evaluate(st),vis(g));sub=g.evaluate("()=>document.getElementById('dosSubRegion').options[1].value");g.evaluate(S,['dosSubRegion',sub]);x.idle();print(g.evaluate(st))
    g.evaluate(S,['dosRegion','JAWA TENGAH']);x.idle();print(g.evaluate(st));g.evaluate(S,['dosBrand','ITEL']);x.idle();g.evaluate("()=>[...document.querySelectorAll('[data-v7dk]')][0].click()");g.wait_for_timeout(500);x.idle();print('chip',g.evaluate(st));g.fill('#dosQuery','CELL');g.keyboard.press('Enter');g.wait_for_timeout(500);x.idle();print('cari',g.evaluate(st));g.screenshot(path='n/r_dos.png');g.click('#dosReset');g.wait_for_timeout(500);x.idle();print('reset',g.evaluate(st));g.screenshot(path='n/r_dos2.png')
    for p in('customer','analisa','tim','transfer'):tick(x,p,2200);print(p,vis(g));g.screenshot(path=f'n/r_{p}.png')
    tick(x,'tmorder');clk(g,'PDF');g.wait_for_timeout(2500);g.screenshot(path='n/r_order.png');print(x.err);x.close()
def tm():
    x=W('TM',1366,900);g=x.g;g.wait_for_timeout(5000);print(vis(g));g.evaluate("()=>document.querySelector('.tm-areatabs').scrollIntoView()");g.wait_for_timeout(500);g.screenshot(path='n/t_b.png');g.evaluate("()=>scrollTo(0,0)");g.wait_for_timeout(300);g.screenshot(path='n/t_a.png')
    tick(x,'kpi',2000);print(x.err);x.close()
def sa():
    x=W('SA',1366,900);g=x.g;tick(x,'admin');g.screenshot(path='n/a_home.png');clk(g,'^KPI & TARGET');g.wait_for_timeout(1500);pan(g,'Edit target');g.wait_for_timeout(1500);g.evaluate("()=>document.getElementById('v6tLoad').click()");g.wait_for_timeout(4000)
    g.evaluate("()=>document.querySelector('.v6tScroll').scrollIntoView({block:'center'})");g.wait_for_timeout(400)
    for sl in(250,350,520,9999):
        g.evaluate("s=>{document.querySelector('.v6tScroll').scrollLeft=s}",sl);g.wait_for_timeout(500)
        print(sl,g.evaluate("""()=>{const s=document.querySelector('.v6tScroll'),nm=s.querySelector('thead .v6tName').getBoundingClientRect();let bad=0;s.querySelectorAll('tbody tr').forEach(r=>{const c=r.querySelector('.v6tName'),b=c.getBoundingClientRect(),sb=s.getBoundingClientRect();if(b.bottom>sb.bottom-40||b.top<sb.top+34){if(!r.classList.contains('totalRow'))return}for(const x of[b.left+4,b.right-6]){const h=document.elementFromPoint(x,b.top+b.height/2);if(!(h&&c.contains(h)))bad++}});return [s.scrollLeft,'tertimpa',bad,'geser kolom',[...s.querySelectorAll('thead th.n')].map(t=>Math.round(t.getBoundingClientRect().left-nm.right)).filter(v=>v>-200&&v<200)]}"""))
        if sl==350:g.screenshot(path='n/a_tgt.png')
    pan(g,'Region per brand');g.wait_for_timeout(2500);g.screenshot(path='n/a_rb.png');print(x.err);x.close()
    x=W('ADMIN',1366,900);g=x.g;tick(x,'admin');print('kesehatan',g.evaluate("()=>[...document.querySelectorAll('details.adminFeature')].map(d=>d.dataset.feature).filter(f=>/sehat/i.test(f))"));tick(x,'koreksi',2000);g.screenshot(path='n/a_kor.png');print(x.err);x.close()
def hp():
    for r,P in(('SALES',('tim','customer','brand','transaksi','analisa','dos')),('RGM',('tim','transfer','targetso','informasi','tmorder','analisa','dos','peringkat')),('SA',('koreksi','admin'))):
        x=W(r,390,844,True);g=x.g;g.wait_for_timeout(1500);g.screenshot(path=f'n/h_{r}_home.png')
        for p in P:
            tick(x,p,2000)
            if p=='tim':clk(g,'FILTER');g.wait_for_timeout(500)
            if p in('dos','transaksi'):clk(g,'FILTER');g.wait_for_timeout(700)
            g.screenshot(path=f'n/h_{r}_{p}.png');print(r,p,g.evaluate("()=>[document.documentElement.scrollWidth,[...document.querySelectorAll('#app select')].filter(s=>s.offsetWidth>40&&s.offsetParent).map(s=>s.id||s.name||s.className).slice(0,6),[...document.querySelectorAll('.ss-in')].filter(e=>e.offsetParent&&(e.getBoundingClientRect().right>391||e.offsetWidth<60)).map(e=>(e.parentNode.querySelector('select')||{}).id+':'+e.offsetWidth)]"))
            if p in('dos','transaksi'):g.evaluate("()=>{try{v6SheetClose()}catch(e){}}")
        print(x.err);x.close()
for f in A0:print('=====',f);globals()[f]()
