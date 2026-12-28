exec(open('/tmp/lab/dm2.py').read().split("if __name__")[0])
import json
I="()=>[innerWidth,document.documentElement.scrollWidth,document.querySelector('meta[name=viewport]').content,Math.round(visualViewport.scale*1000)/1000]"
x=W('RGM',360,740,True);g=x.g;er=[];g.on('pageerror',lambda e:er.append(str(e)[:200]));g.wait_for_timeout(2500);print('login/beranda 360',g.evaluate(I),'popup zoom',g.evaluate("()=>!!document.getElementById('zoomSuggestOverlay')"));close(g)
g.screenshot(path='n/uk1.png')
for p in 'beranda customer brand tim kpi analisa transaksi dos peringkat program informasi tmactivity tmorder'.split():
    tick(x,p,1800);v=g.evaluate(I);print(p,v[:2],end=' ')
print();tick(x,'beranda',1500);g.evaluate("()=>document.querySelector('[data-mobile-page=more]').click()");g.wait_for_timeout(800);g.evaluate("()=>{const p=document.querySelector('.mmPanel');p.scrollTop=9999}");g.wait_for_timeout(300);g.screenshot(path='n/uk2.png')
for u in('90','100','80'):
    g.evaluate("u=>document.querySelector('[data-uhp=\"'+u+'\"]').click()",u);g.wait_for_timeout(700);print(u,g.evaluate(I),g.evaluate("()=>document.querySelector('.mmUkB .on').innerText"))
    if u=='100':g.screenshot(path='n/uk3.png')
g.evaluate("()=>document.querySelector('[data-uhp=\"90\"]').click()");g.reload();g.wait_for_timeout(5000);print('muat ulang 90',g.evaluate(I),er)
b=x.b
def lain(n,**k):
    c=b.new_context(service_workers='block',**k);q=c.new_page();q.goto('http://127.0.0.1:8777/index.php');q.wait_for_timeout(1500);print(n,q.evaluate(I));q.screenshot(path=f'n/uk_{n}.png');c.close()
lain('login360',viewport=dict(width=360,height=740),screen=dict(width=360,height=740),is_mobile=True,has_touch=True,device_scale_factor=2)
lain('sudahzoom80',viewport=dict(width=450,height=925),screen=dict(width=360,height=740),is_mobile=True,has_touch=True)
lain('mendatar',viewport=dict(width=740,height=360),screen=dict(width=740,height=360),is_mobile=True,has_touch=True)
lain('tablet',viewport=dict(width=768,height=1024),screen=dict(width=768,height=1024),is_mobile=True,has_touch=True)
lain('laptop',viewport=dict(width=1366,height=768),screen=dict(width=1366,height=768))
