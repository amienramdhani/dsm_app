# tampilan Admin LAMA: simpan HTML + ukuran panel ap/h/d ke berkas untuk dibandingkan antar versi kode. OUT=a.json python3 lama.py
exec(open('/tmp/lab/dm2.py').read().split("if __name__")[0])
import os,json;w=int(os.environ.get('WW','1366'));m=w<761
x=W('SA',w,844 if m else 900,m);g=x.g;g.wait_for_timeout(1500);close(g);g.evaluate("()=>rpc('apiAdminTampilanSave',TOKEN,'lama')");tick(x,'admin',5000);D={}
for n in g.evaluate("()=>[...document.querySelectorAll('.admList>details.adminFeature')].filter(d=>['ap','h','d'].includes(d.dataset.dsmGroup)).map(d=>d.dataset.feature)"):
    g.evaluate("n=>{const w=document.querySelector('.admWrap');w._dsmGoPanel([...document.querySelectorAll('.admList>details.adminFeature')].find(d=>d.dataset.feature===n))}",n);g.wait_for_timeout(1300)
    D[n]=g.evaluate("()=>{const h=document.querySelector('.dsmDetailHost');return [document.querySelectorAll('.admB,.ai,.ai-tw,.ai-br').length,...[...h.querySelectorAll('*')].map(e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return [e.tagName,String(e.className?.baseVal??e.className),Math.round(r.width),Math.round(r.height),c.color,c.backgroundColor,c.fontSize,e.childElementCount?'':e.textContent.slice(0,40)].join('~')})]}")
g.evaluate("()=>rpc('apiAdminTampilanSave',TOKEN,'baru')");json.dump(D,open(os.environ['OUT'],'w'));print(w,{k:len(v) for k,v in D.items()},x.err)
