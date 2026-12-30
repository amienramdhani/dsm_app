import json
d=json.load(open('/tmp/geo/a1.json'))
F=[f for f in d['features'] if f['properties'].get('adm0_a3')=='IDN']
M={'JABODETABEK':['Jakarta Raya','Banten'],'JAWA BARAT':['Jawa Barat'],'JAWA TENGAH':['Jawa Tengah','Yogyakarta'],'JAWA TIMUR':['Jawa Timur'],
'SUMATERA BAG. UTARA':['Aceh','Sumatera Utara'],'SUMATERA BAG. TENGAH':['Riau','Kepulauan Riau','Sumatera Barat','Jambi'],'SUMATERA BAG. SELATAN':['Sumatera Selatan','Bengkulu','Lampung','Bangka-Belitung'],
'SULAWESI SELATAN':['Sulawesi Selatan','Sulawesi Barat','Sulawesi Tenggara'],'SULAWESI TENGAH':['Sulawesi Tengah'],'SULAWESI UTARA':['Sulawesi Utara','Gorontalo']}
inv={p:r for r,l in M.items() for p in l};seen=set()
for f in F:
    n=f['properties']['name'] or '';seen.add(n)
    r=inv.get(n) or ('KALIMANTAN' if 'Kalimantan' in n else '')
    print(n,'->',r); f['properties']={'r':r,'p':n}
print('HILANG',set(inv)-seen)
json.dump({'type':'FeatureCollection','features':F},open('idn.json','w'))
