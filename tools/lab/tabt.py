exec(open('/tmp/lab/dm2.py').read().split("if __name__")[0])
import os;r=os.environ.get('RR','SA');W0=int(os.environ.get('WW','1366'))
x=W(r,W0,768,False);g=x.g;er=[];g.on('pageerror',lambda e:er.append(str(e)[:200]));g.wait_for_timeout(2500);close(g);tick(x,'admin',4000);g.wait_for_function("()=>document.querySelector('.admB')",timeout=20000)
ST="""()=>{const a=document.activeElement,r=a&&a!==document.body?a.getBoundingClientRect():null;let s=[],e=a;while(e&&e!==document.body){if(e.scrollHeight>e.clientHeight+2||e.scrollWidth>e.clientWidth+2)if(/auto|scroll/.test(getComputedStyle(e).overflow+getComputedStyle(e).overflowY+getComputedStyle(e).overflowX))s.push([Math.round(e.scrollTop),Math.round(e.scrollLeft)]);e=e.parentElement}return {y:Math.round(scrollY),t:r?Math.round(r.top):null,b:r?Math.round(r.bottom):null,l:r?Math.round(r.left):null,s,n:a?(a.tagName+'.'+(a.className||'').toString().slice(0,30)+'#'+a.id):'',body:a===document.body}}"""
def buka(n,sub='',klik=''):
    if not g.query_selector('.admB'):tick(x,'admin',3500)
    g.evaluate("([n,s])=>{const t=[...document.querySelectorAll('.admList>details.adminFeature')].find(d=>d.dataset.feature.startsWith(n));document.querySelector('.admB')._dsmGoPanel(t);if(s)t._sub(s)}",[n,sub]);g.wait_for_timeout(900)
    for k in ([klik] if klik else []):
        g.evaluate("k=>{const b=[...document.querySelectorAll('.dsmDetailHost button')].find(b=>b.offsetParent&&b.innerText.trim().toUpperCase()===k);b&&b.click()}",k);g.wait_for_timeout(2500)
def uji(nama,sel,keys,isi=True):
    try:return uji_(nama,sel,keys,isi)
    except Exception as e:print('GAGAL',nama,str(e)[:150]);tick(x,'admin',3000)
def uji_(nama,sel,keys,isi=True):
    q=g.evaluate("s=>[...document.querySelectorAll('.dsmDetailHost '+s)].filter(e=>e.offsetParent&&!e.disabled).length",sel)
    if q<2:print('-',nama,'isian',q);return
    k0=min(q-1,q//2)
    g.evaluate("([s,i])=>{const e=[...document.querySelectorAll('.dsmDetailHost '+s)].filter(e=>e.offsetParent&&!e.disabled)[i];e.scrollIntoView({block:'center'});e.focus({preventScroll:true})}",[sel,k0]);g.wait_for_timeout(300)
    p=g.evaluate(ST);lon=[]
    for i,k in enumerate(keys):
        if isi and k in('Tab','Enter') and i%2==0 and not g.evaluate("()=>/date|month|checkbox|file/.test(document.activeElement.type||'')||document.activeElement.tagName!=='INPUT'"):g.keyboard.type(str(i+1))
        g.keyboard.press(k);g.wait_for_timeout(140);a=g.evaluate(ST);dy=a['y']-p['y']
        masalah=[]
        if a['body']:masalah.append('fokus hilang')
        if a['t'] is not None and (a['t']<50 or a['b']>768):masalah.append(f"isian di luar layar {a['t']}")
        if abs(dy)>260:masalah.append(f'halaman geser {dy}')
        if masalah:lon.append((i,k,masalah,a['n'],p['y'],a['y']))
        p=a
        if a['body'] or 'tnTab' in a['n'] or 'tnLogo' in a['n']:break
    print('OK ' if not lon else 'LONCAT',nama,'isian',q,lon[:3])
K=['Tab']*8+['Shift+Tab']*4+['ArrowRight']*3+['ArrowDown']*4+['ArrowUp']*4+['ArrowLeft']*3+['Enter']*4+['Shift+Tab']*3
I="input:not([type=checkbox]):not([type=radio]):not([type=file]):not([type=hidden])"
if os.environ.get('CEK')!='1':
    g.evaluate("()=>0");buka('Edit target','','MUAT TARGET');uji('Edit Target',"table input",K)
    buka('Region per brand');uji('Target Region',"table input",K)
    buka('Atur KPI','umum','MUAT KPI');g.evaluate("()=>{const e=[...document.querySelectorAll('#v6kBox .kpxIt')][1];e&&e.click()}");g.wait_for_timeout(1500);uji('Atur KPI umum',"#v6kBox "+I,K)
    buka('Atur KPI','khusus');g.evaluate("()=>[...document.querySelectorAll('.dsmDetailHost button')].find(b=>b.offsetParent&&b.innerText.trim()==='ATUR')?.click()");g.wait_for_timeout(1500);uji('KPI Khusus editor',I,K)
    buka('Insentif');uji('Insentif',"table input",K)
    buka('Aturan Status');uji('Aturan Status',I,K)
    buka('Region Map','','MUAT REGION MAP');uji('Region Map',"table input",K)
    buka('Warna');uji('Warna Region',I,K)
    buka('Video');uji('Video',I,K,False)
    buka('Kredit tetap');uji('Kredit Tetap',I,K,False)
print(er);g.screenshot(path='n/tabt.png')
