import json,urllib.request
def rpc(fn,*a):
    r=urllib.request.Request('http://127.0.0.1:8777/api.php',json.dumps(dict(fn=fn,args=list(a))).encode(),{'Content-Type':'application/json'})
    return json.loads(urllib.request.urlopen(r,timeout=120).read())
ACC=dict(SALES='2021.01.01',ASM='2018.03.01',RGM='2015.01.01',ADMIN='AD01',SA='SA01')
def login(r):
    x=rpc('apiLogin',ACC[r],'1234','dev-'+r,'uji');return x['result']['token'] if x.get('ok') else x
