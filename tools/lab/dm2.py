exec(open('/tmp/lab/y1.py').read().split("for f in A0")[0])
import json,sys,re
M=False
def x_idle(g):
    try:g.wait_for_function('()=>typeof REPORT!=="undefined"&&REPORT',timeout=20000)
    except Exception as e:print('idle',str(e)[:60])
PG=['beranda','customer','brand','tim','kpi','analisa','transaksi','dos','peringkat','program','informasi','targetso']
def close(g):g.evaluate("()=>[...document.querySelectorAll('button')].filter(e=>/^Terima kasih$/.test(e.innerText)).forEach(e=>e.click())")
def txt(x):
    o={};g=x.g
    ps=g.evaluate("()=>[...document.querySelectorAll('#navigation [data-page]')].map(b=>b.dataset.page)")
    for p in [p for p in PG if p in ps or p=='beranda']:
        tick(x,p,2200);o[p]=g.evaluate("()=>document.getElementById('view').innerText.replace(/\\s+/g,' ')+' ##'+[...document.querySelectorAll('#view input,#view select')].filter(e=>e.offsetParent).map(e=>e.value).join('|')")
    return o
def cmp(a,b):
    bad=[]
    for p in a:
        if a[p]!=b.get(p,''):
            i=next((i for i,(m,n) in enumerate(zip(a[p],b.get(p,''))) if m!=n),min(len(a[p]),len(b.get(p,''))));bad.append((p,a[p][max(0,i-40):i+60],b.get(p,'')[max(0,i-40):i+60]))
    return bad
def demo(g,nik):
    g.evaluate("()=>document.getElementById('demoEntry').click()");g.wait_for_timeout(1500)
    g.evaluate("n=>{const t=document.getElementById('demoTarget');t.value=n;document.getElementById('demoSubmit').click()}",nik);g.wait_for_timeout(8000);x_idle(g)
who=lambda g:g.evaluate("()=>[BOOT?.user?.nama,BOOT?.user?.role,!!document.getElementById('demoBanner'),REPORT?.scopeCount,(REPORT?.customers||[]).length]")
if __name__=='__main__':
    import os;R=os.environ['RR']
    x=W(R,1366,900);x.g.wait_for_timeout(2500);close(x.g);base=txt(x);print('asli',who(x.g));x.close()
    x=W('SA',1366,900);g=x.g;g.wait_for_timeout(2500);close(g);[tick(x,p,2200) for p in ("tim","transaksi","dos","customer","peringkat")]
    print('filter',g.evaluate("""()=>{const r=[];const T=(n,f)=>{try{f();r.push(n)}catch(e){r.push(n+'!'+e.message)}};
     T('cust',()=>{Object.assign(customerFilter,{region:'JAWA TENGAH',query:'A'})});T('team',()=>{teamScope.big='JAWA TENGAH';teamLevel='ASM'});T('hist',()=>{historyFilter.query='XYZ';historyFilter.region='JAWA TENGAH'});T('trx',()=>{V7TF.big='JAWA TENGAH';trxDates.from='2026-12-01'});T('dos',()=>{dosFilter.region='JAWA TENGAH'});T('brand',()=>{brandChoice=REPORT.brands.at(-1).brand;brandIndicatorRegion='JAWA TENGAH'});T('rank',()=>{rankLevel='RGM';rankBig='JAWA TENGAH'});T('week',()=>{weeklyAnalysis.big='JAWA TENGAH'});return r}"""))
    demo(g,ACC[R]);print('demo',who(g));d=txt(x)
    B=cmp(base,d);print('BEDA',len(B));[print('  ',b) for b in B];print(x.err)
    # dua tab: tab kedua dibuka saat demo
    print('--- tab kedua dibuka saat tab 1 demo')
    g2=g.context.new_page();g2.goto('http://127.0.0.1:8777/index.php');g2.wait_for_timeout(6000);print('tab2',who(g2))
    try:print('tab1 sebelum klik',who(g));g.evaluate("()=>navigateTo('customer')");g.wait_for_timeout(2500);g.evaluate("()=>refresh()")
    except Exception as e:print('tab1',str(e)[:80])
    g.wait_for_timeout(4000);print('tab1 sesudah refresh',who(g))
    if not who(g)[2]:
        demo(g,ACC[R])
    print('--- tab2 lama sebagai SA, tab1 demo lagi')
    print('tab2',who(g2))
    try:demo(g,ACC[R])
    except Exception as e:print(str(e)[:80])
    g2.wait_for_timeout(1500)
    try:g2.evaluate("()=>refresh()")
    except Exception as e:print('tab2',str(e)[:80])
    g2.wait_for_timeout(5000);print('tab1',who(g),'tab2',who(g2));x.close()
