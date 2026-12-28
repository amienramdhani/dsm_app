exec(open('/tmp/lab/dm2.py').read().split("if __name__")[0])
import os,json,time;r=os.environ.get('RR','SA');w=int(os.environ.get('WW','1366'));m=w<761;PGS=os.environ['PG'].split(',');T0=time.time();LIM=float(os.environ.get('LIM','110'))
x=W(r,w,844 if m else 480,m);g=x.g;er=[];g.on('pageerror',lambda e:er.append(str(e)[:160]));g.on('dialog',lambda d:d.dismiss());g.wait_for_timeout(2000);close(g)
CARI="""()=>{const v=document.getElementById('view');if(!v)return [];const L=/simpan|hapus|keluar|download|unduh|export|upload|unggah|publik|kirim|buat|tambah|setuju|tolak|reset|full ?screen|salin|cetak|print|wa$|whatsapp|telepon|tampilan lama|mulai|pulih|kunci/i,seen={},o=[];let n=0;
 v.querySelectorAll('button,select,summary,th,[role=tab],tr[data-k],tr[tabindex],tr[data-r],[data-sort],input[type=checkbox],input[type=radio],.clickable,tbody tr').forEach(e=>{if(!(e.offsetParent||(e.tagName==='SELECT'&&e.parentElement.offsetParent))||e.disabled||e.closest('.ss-list'))return;const t=(e.innerText||'').trim().replace(/\\s+/g,' ').slice(0,30);if(L.test(t))return;const cs=getComputedStyle(e);if((e.tagName==='TH'||e.tagName==='TR')&&cs.cursor!=='pointer')return;if(e.tagName==='SELECT'&&0)return;
  const k=e.tagName+'|'+e.className.toString().replace(/\\b(on|open|active)\\b/g,'').trim()+'|'+Object.keys(e.dataset).filter(k=>k!=='uiR').sort().join(',')+'|'+(e.id||'');seen[k]=(seen[k]||0)+1;if(seen[k]>2)return;e.dataset.audx=++n;o.push([n,k,t])});return o}"""
if os.environ.get('OFF'):g.context.add_init_script('window.__dsmTahan=1');g.reload();g.wait_for_timeout(5000);close(g)
LAMBAT=int(os.environ.get('LAMBAT','0'))
if LAMBAT:
    g.context.add_init_script("(()=>{const f=window.fetch;window.fetch=function(){const a=arguments;return new Promise(r=>setTimeout(r,%d)).then(()=>f.apply(window,a))}})()"%LAMBAT);g.reload();g.wait_for_timeout(7000);close(g)
hasil=[];KL=[0]
def ukur(pg,tab):
    g.evaluate("async()=>{for(let y=0;y<document.documentElement.scrollHeight;y+=500){scrollTo(0,y);await new Promise(r=>setTimeout(r,120))}}");g.wait_for_timeout(1200)
    L=g.evaluate(CARI);KL[0]=0
    for n,k,t in L:
        if time.time()-T0>LIM:print('WAKTU HABIS',pg,tab);return
        a=g.evaluate("""n=>{const e=document.querySelector('#view [data-audx="'+n+'"]');if(!e)return null;const f=e.offsetParent?e:e.parentElement;if(!f.offsetParent)return null;f.scrollIntoView({block:'center'});const r=f.getBoundingClientRect();return {y:Math.round(scrollY),t:Math.round(r.top),h:document.documentElement.scrollHeight}}""",n)
        if not a or a['y']<60:continue
        g.evaluate("""n=>{const e=document.querySelector('#view [data-audx="'+n+'"]');if(e.tagName==='SELECT'){if(e.options.length>1){e.selectedIndex=e.selectedIndex===1?0:1;e.dispatchEvent(new Event('change',{bubbles:true}))}}else e.click()}""",n)
        mn=9e9;KL[0]+=1
        for d in((60,200,500,600,900) if LAMBAT else (60,200,700)):
            g.wait_for_timeout(d);b=g.evaluate("()=>({y:Math.round(scrollY),h:document.documentElement.scrollHeight,p:PAGE,m:!!(document.querySelector('#mask .modal')?.offsetHeight&&getComputedStyle(document.querySelector('#mask')).display!=='none')})");mn=min(mn,b['y'])
            if b['p']!=PGNOW[0] or b['m']:break
        if b['p']!=PGNOW[0]:tick(x,PGNOW[0],1800);klikTab(tab);g.evaluate(CARI);continue
        if b['m']:g.keyboard.press('Escape');g.wait_for_timeout(150);g.evaluate("()=>{typeof closeModal==='function'&&closeModal()}");g.wait_for_timeout(200);b=g.evaluate("()=>({y:Math.round(scrollY),h:document.documentElement.scrollHeight})");mn=min(mn,b['y'])
        turun=a['y']-b['y'];muat=b['h']-(844 if m else 480)
        if turun>60:hasil.append((pg,tab,k[:80],t,a['y'],b['y'],'halaman memendek' if muat<a['y']-30 else 'LONCAT'))
        elif a['y']-mn>60:hasil.append((pg,tab,k[:80],t,a['y'],mn,'KEDIP lalu balik'))
        if not g.query_selector(f'#view [data-audx="{n}"]'):
            g.evaluate("()=>document.querySelectorAll('[data-audx]').forEach(e=>delete e.dataset.audx)");g.evaluate(CARI)
def ukur2(pg,tab,L,n):return
PGNOW=['']
TABS="()=>[...document.querySelectorAll('#view [role=tab],#view .v7seg button,#main .ptabs button,#view [data-dash],#main [data-tab]')].filter(e=>e.offsetParent).map(e=>e.innerText.trim()).filter((t,i,a)=>t&&a.indexOf(t)===i).slice(0,12)"
def klikTab(t):
    if t:g.evaluate("t=>{const e=[...document.querySelectorAll('#main [role=tab],#main .v7seg button,#main [data-dash],#main [data-tab],#main button')].find(e=>e.offsetParent&&e.innerText.trim()===t);e&&e.click()}",t);g.wait_for_timeout(1500)
for pg in PGS:
    nm,_,tb=pg.partition(':');PGNOW[0]=nm;tick(x,nm,2500)
    for t in (tb.split('|') if tb else ['']):
        klikTab(t);s=len(hasil);ukur(nm,t);print('##',nm,t,'klik',KL[0],'temuan',len(hasil)-s,round(time.time()-T0))
for h in hasil:print(h)
print('error',er[:5])
