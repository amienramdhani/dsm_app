exec(open('/tmp/lab/dm2.py').read().split("if __name__")[0])
ACC['HOS']='HOS1'
OV="()=>{const m=document.querySelector('#mask .modal').getBoundingClientRect();return [document.documentElement.scrollWidth-innerWidth,[...document.querySelectorAll('.dpx *')].filter(e=>e.offsetHeight&&!e.closest('.b-sg,.dp-tb')&&e.getBoundingClientRect().right>m.right+1).map(e=>e.className+':'+e.textContent.slice(0,18)).slice(0,3),[...document.querySelectorAll('.dpx .b-tw')].filter(e=>e.offsetHeight&&e.scrollWidth>e.clientWidth+1).map(e=>e.textContent.slice(0,20)+(e.scrollWidth-e.clientWidth)),document.querySelector('.dp-tb').scrollWidth-document.querySelector('.dp-tb').clientWidth]}"
if __name__=='__main__':
  for r,w,h,m in(('ASM',1366,820,False),('ASM',390,844,True)):
    x=W(r,w,h,m);g=x.g;er=[];g.on('pageerror',lambda e:er.append(str(e)));g.on('console',lambda c:er.append(c.text) if c.type=='error' else None);g.wait_for_timeout(2500);close(g);g.evaluate("()=>detail('006.001')");g.wait_for_timeout(2500)
    for t in g.evaluate("()=>[...document.querySelectorAll('[data-dpt]')].map(e=>e.dataset.dpt)"):
        g.evaluate("t=>document.querySelector('[data-dpt='+t+']').click()",t);g.wait_for_timeout(1500);print(r,w,t,g.evaluate(OV));g.screenshot(path=f'n/dp{w}{t}.png')
    print(er);x.close()
