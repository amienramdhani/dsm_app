exec(open('/tmp/lab/dm2.py').read().split("if __name__")[0])
import os;r=os.environ.get('RR','SA');w=int(os.environ.get('WW','1366'));m=w<761
x=W(r,w,844 if m else 820,m);g=x.g;er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]));g.on('console',lambda c:er.append(c.text[:200]) if c.type=='error' else None);g.wait_for_timeout(2500);close(g);tick(x,'admin',4000)
OV="()=>[document.documentElement.scrollWidth-innerWidth,[...document.querySelectorAll('.ab *')].filter(e=>e.offsetHeight&&!e.closest('.ab-tb,.rgw')&&e.getBoundingClientRect().right>innerWidth+1).length]"
print(r,w,g.evaluate(OV),g.evaluate("()=>[document.querySelectorAll('.admB').length,document.querySelectorAll('.ab .kd button').length,document.querySelectorAll('.ab .tg').length,document.querySelectorAll('.kp').length,document.querySelector('.ptitle')?.offsetHeight,!!document.getElementById('v6aBanner')]"));g.screenshot(path=f'n/ab{r}{w}0.png',full_page=True)
g.evaluate("()=>document.querySelector('.ab [data-t=u]').click()");g.wait_for_timeout(1500);g.screenshot(path=f'n/ab{r}{w}1.png');print(g.evaluate(OV))
if m:g.evaluate("()=>document.querySelector('.ab-sm .it').click()");g.wait_for_timeout(1500);g.screenshot(path=f'n/ab{r}{w}2.png');print(g.evaluate(OV))
print(er)
