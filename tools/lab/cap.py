exec(open('/tmp/lab/m0.py').read().split("x=W('RGM'")[0]);ACC['TM']='2022.09.09';import json,re
SER=open('/tmp/lab/ser.js').read()
def cap(g,n,sel):
    g.evaluate("()=>document.activeElement&&document.activeElement.blur()");g.mouse.move(2,2);g.wait_for_timeout(500);r=g.evaluate(SER,sel)
    if not r:print('GAGAL',n);return
    pre=n.replace('-','_')+'_'
    css=''
    h=r['h'];mp={a:pre+a for a,_ in r['css']}
    for a,s in r['css']:
        m=re.match(r'@(::\w+)(.*)',s,re.S);css+=f'.{pre}{a}{m[1]}{{{m[2]}}}\n' if m else f'.{pre}{a}{{{s}}}\n'
    h=re.sub(r'class="([^"]*)"',lambda m:'class="'+' '.join(mp.get(c,c) for c in m[1].split())+'"',h)
    json.dump(dict(h=h,css=css,w=r['w'],hh=r['hh']),open(f'/tmp/lab/m/{n}.json','w'));print(n,r['w'],r['hh'],len(h),len(css))
def js(g,s):
    r=g.evaluate("()=>{"+s+"}");g.wait_for_timeout(500);return r
