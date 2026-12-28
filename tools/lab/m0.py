import sys;sys.argv=['r1.py'];src=open('r3.py').read();exec(src[src.index('exec('):src.index("x=W('SA'")])
O="""([q,d])=>{const o=(e,n)=>{const r=e.getBoundingClientRect();if(!r.width||n>d)return '';const own=[...e.childNodes].filter(c=>c.nodeType===3).map(c=>c.textContent.trim()).join(' ').slice(0,40);return '  '.repeat(n)+e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(e.className&&e.className.split?'.'+e.className.trim().split(/\\s+/).join('.'):'')+' '+Math.round(r.width)+'x'+Math.round(r.height)+' '+own+'\\n'+(['svg','select'].includes(e.tagName.toLowerCase())?'':[...e.children].slice(0,14).map(c=>o(c,n+1)).join(''))};return [...document.querySelectorAll(q)].slice(0,1).map(e=>o(e,0)).join('')||'KOSONG '+q}"""
def o(g,q,d=3):print('##',q);print(g.evaluate(O,[q,d]))
x=W('RGM',1366,900);g=x.g;tick(x,'dos',2500);o(g,'#view',5)
x.close()
x=W('SALES',1366,900);g=x.g;g.wait_for_timeout(1500);o(g,'#view',5)
tick(x,'tim');o(g,'.tvFb',2);tick(x,'analisa',2500);o(g,'#view',4);tick(x,'customer',2500);o(g,'#view',5);x.close()
