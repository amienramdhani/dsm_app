exec(open('/tmp/lab/dp.py').read().split("if __name__=='__main__'")[0])
for r,w,h,m in(('SA',1366,820,False),('ASM',1024,768,False),('SALES',390,844,True)):
    x=W(r,w,h,m);g=x.g;er=[];g.on('pageerror',lambda e:er.append(str(e)));g.wait_for_timeout(2500);close(g);g.evaluate("()=>detail('006.001')");g.wait_for_timeout(2300)
    print(r,w,g.evaluate("()=>[...document.querySelectorAll('[data-dpt]')].map(e=>e.textContent).join()"),g.evaluate(OV),g.evaluate("()=>[...document.querySelectorAll('.dp-2>*, .dp-kn>.rk-p')].map(e=>{const r=e.getBoundingClientRect();return [e.className,Math.round(r.top),Math.round(r.height)]})"))
    b=g.query_selector('[data-dp=semua]') 
    g.screenshot(path=f'n/kt{w}r.png')
    if w==1366:
        g.evaluate("()=>[...document.querySelectorAll('.dpx button')].find(b=>/BRAND TANPA/.test(b.textContent))?.click()");g.wait_for_timeout(300);g.screenshot(path='n/kt1366b.png')
    g.evaluate("()=>document.querySelector('[data-dpt=c]').click()");g.wait_for_timeout(1500);print(g.evaluate(OV),g.evaluate("()=>document.querySelector('.dp-is').innerText.replace(/\\s+/g,' ')"));g.screenshot(path=f'n/kt{w}c.png')
    if w==1366:
        g.evaluate("()=>document.querySelector('[data-dp=edit]').click()");g.wait_for_timeout(900);print('form',g.evaluate("()=>document.querySelector('#mask .modal').innerText.slice(0,80)"))
    print(er);x.close()
