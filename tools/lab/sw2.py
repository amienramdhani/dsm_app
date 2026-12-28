exec(open('/tmp/lab/dm2.py').read().split("if __name__")[0])
import os
def uji(w):
    m=w<761;x=W('SA',w,844 if m else 820,m);g=x.g;er=[];g.on('pageerror',lambda e:er.append(str(e)[:200]));g.wait_for_timeout(2500);close(g);tick(x,'admin',4000)
    S="()=>[!!document.querySelector('.admB'),!!document.querySelector('.dsmHome'),!!document.querySelector('[data-lama],.ab-ke')]"
    ok="()=>{const b=[...document.querySelectorAll('button')].filter(b=>b.offsetParent&&/^(ya|ok|oke|lanjut|lanjutkan|setuju|konfirmasi)\\b/i.test(b.innerText.trim()));b.at(-1)?.click()}"
    print(w,'baru',g.evaluate(S))
    g.fill('.ab-cr input','tampilan admin');g.wait_for_timeout(300);g.keyboard.press('Enter');g.wait_for_timeout(900)
    P="()=>{const b=document.querySelector('#v7TampilanTg');return [document.querySelector('.ab-tb .on')?.innerText,b.closest('.toolbar').innerText,b.offsetHeight]}"
    print(g.evaluate(P));g.screenshot(path=f'n/ta{w}.png');g.click('#v7TampilanTg');g.wait_for_timeout(600);g.evaluate(ok);g.wait_for_timeout(4500);print('lama',g.evaluate(S))
    g.evaluate("()=>document.querySelector('.dsmAdm8 [data-k=s]').click()");g.wait_for_timeout(500);g.evaluate("()=>[...document.querySelectorAll('.admList summary')].find(s=>/Tampilan Admin/.test(s.innerText)).click()");g.wait_for_timeout(1200);print(g.evaluate(P));g.screenshot(path=f'n/tl{w}.png')
    g.click('#v7TampilanTg');g.wait_for_timeout(600);g.evaluate(ok);g.wait_for_timeout(4500);print('baru lagi',g.evaluate(S),er)
uji(int(os.environ.get('WW','1366')))
