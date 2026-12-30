import re
s=open('app2.js').read()
def r(a,b,c=1):
    global s
    assert a in s,a[:90];s=s.replace(a,b) if c==0 else s.replace(a,b,c)
r("./peta2.json","./peta3.json")
i=s.index("const R=[[");j=s.index("\n",i)
s=s[:i]+"""const R=[['JABODETABEK','TOYO',17138,8929,10766,385],['JAWA TIMUR','ROBBY AGUSTINA',5474,3725,4210,198],['JAWA BARAT','ANDI WIRA AGUNG SETIAWAN',15649,10820,13490,637],['JAWA TENGAH','HENDRA SETIA PERMANA',15403,11782,11565,402],['SUMATERA BAG. UTARA','RIO MARDINATA',2262,971,1061,33],['SUMATERA BAG. SELATAN','RIO MARDINATA',6190,3363,3463,253],['SUMATERA BAG. TENGAH','RIO MARDINATA',9445,6606,6415,364],['KALIMANTAN','HENDRA SETIA PERMANA',240,122,142,0],['SULAWESI UTARA','ROBBY AGUSTINA',1092,753,930,51],['SULAWESI SELATAN','ROBBY AGUSTINA',1582,1286,1325,77],['SULAWESI TENGAH','ROBBY AGUSTINA',498,409,295,18],['GROSS NAS','',534,1143,560,300]];"""+s[j:]
r("RUN=21","RUN=23");r("hp:innerWidth<760","hp:false")
r("mk=(a,b,t,m,l)=>","mk=(a,b,t,m,l,h=0)=>");r("return{a,b,t,m,l,pr,","return{a,b,t,m,l,h,pr,gap:Math.max(0,t-m),df:m-l,")
r("q(r[3],2),q(r[4],4))","q(r[3],2),q(r[4],4),q(r[5],3))");r("s('m'),s('l'))","s('m'),s('l'),s('h'))")
r("const nm2=a=>a.replace('BAG. ','').toLowerCase().replace(/\\b\\w/g,z=>z.toUpperCase());","const nm2=a=>a;")
r("nm2(S.i).replace('Noo','NOO')","S.i");r("• Time Gone <b>","• TIME GONE <b>");r("• Proyeksi <b>","• PROYEKSI <b>")
r("'SULAWESI TENGAH':[120.4,-1.2,190,10]","'SULAWESI TENGAH':[120.4,-1.2,196,4]")
r("sel:null,hp","sel:null,gs:true,so:{k:'proj',d:1},hp")
# tabel
i=s.index("function ctl(){");j=s.index("\n",i)
s=s[:i]+r"""function ctl(){const g=(l,a,v,k)=>`<div class="grp"><span class="lb">${l}</span><div class="sg">${a.map(x=>`<button data-${k}="${x}" class="${v===x?'on':''}">${x}</button>`).join('')}</div></div>`,h=g('BRAND',BR,S.b,'b')+g('INDIKATOR',IN,S.i,'i');$('ctl').innerHTML=$('ctl2').innerHTML=h;}
const PU=a=>/^JA/.test(a)?0:/^SUM/.test(a)?1:/^KAL/.test(a)?2:/^SUL/.test(a)?3:9,PC=[['#E9F2FC','#7FB2E8','JAWA'],['#F2EDFB','#B49BE6','SUMATERA'],['#FCF0E4','#E9B27A','KALIMANTAN'],['#E3F5F3','#6FC4BC','SULAWESI']];
const br=(x,k)=>`<div class="bar" style="--k:${k}"><u style="width:${Math.min(100,x.proj)}%"></u><i style="width:${Math.min(100,x.cap)}%"></i><em style="left:${TG}%"></em></div>`;
function tabel(){const t=T(),kx=t?'#1E5FB8':'#9A6400',gap=TT.gap,h=TT.m/RUN,nm=(a,b,d,k='')=>`<div><small>${a}</small><b class="${k}">${b}</b><span>${d}</span></div>`,sl=x=>`<span class="${x.df>=0?'up':'dn'}">${x.df>0?'+':''}${f(x.df)}</span>`,gw=x=>{const o=Math.min(1,Math.abs(x.g)/30);return `<span class="ht" style="background:rgba(${x.g>0?'18,134,106':'210,69,63'},${(.16+o*.62).toFixed(2)})${o>.9&&x.g>0?';color:#fff':''}">${gr(x)}</span>`;};
 const H=t?[['a','REGION','l'],['t','TARGET'],['m','AKTUAL'],['h','AKTUAL 28 DES'],['cap','% CAPAI'],['proj','% PROYEKSI'],['gap','KURANG'],['need','BUTUH / HARI'],['l','LMTD','v v1'],['df','SELISIH','v'],['g','GROWTH','v']]:[['a','REGION','l'],['m','AKTUAL'],['h','AKTUAL 28 DES'],['pr','PROYEKSI'],['l','LMTD','v v1'],['df','SELISIH','v'],['g','GROWTH','v']];
 if(!H.some(q=>q[0]===S.so.k))S.so={k:t?'proj':'g',d:1};const k=S.so.k,L2=L.slice().sort((a,b)=>PU(a.a)-PU(b.a)||(k==='a'?a.a.localeCompare(b.a):a[k]-b[k])*S.so.d);
 const sel=(x,q,tt)=>{const c0=q[0];return `<td class="${q[2]||''}">${c0==='a'?x.a+(x.b?`<small>${x.b}</small>`:''):c0==='cap'?br(x,HX[c(x)])+p(x.cap):c0==='proj'?tt?p(x.proj):`<span class="st ${c(x)}">${p(x.proj)}</span>`:c0==='df'?sl(x):c0==='g'?tt?`<span class="${x.g>=0?'up':'dn'}">${gr(x)}</span>`:gw(x):f(x[c0])}</td>`;};
 $('rs').innerHTML=`<div class="big"><b>${t?p(TT.cap):f(TT.m)}</b><small>${S.b==='SEMUA'?'SEMUA BRAND':S.b} · ${S.i}</small></div><div>${t?br(TT,kx)+`<div class="lg" style="--k:${kx}"><span><i></i>AKTUAL ${p(TT.cap)}</span><span><i class="hh"></i>PROYEKSI ${p(TT.proj)} (${f(TT.pr)})</span><span><i class="tt"></i>TIME GONE ${p(TG)}</span></div>`:''}</div><div class="nm6">${t?nm('TARGET',f(TT.t),'bulan ini'):''}${nm('AKTUAL',f(TT.m),'28 Des: '+f(TT.h))}${t?nm('KURANG',f(gap),'sisa 3 hari kerja'):nm('PROYEKSI',f(TT.pr),'akhir bulan')}${nm('RATA-RATA / HARI',f(h),'23 hari kerja')}${t?nm('BUTUH / HARI',f(TT.need),(TT.need/h).toFixed(1).replace('.',',')+'x rata-rata','dn'):''}${nm('VS BULAN LALU',gr(TT),f(TT.df)+' dari '+f(TT.l),TT.g>=0?'up':'dn')}</div>`;
 $('tb').innerHTML=`<table><thead><tr>${H.map(q=>`<th class="${q[2]||''} ${k===q[0]?'on':''}" data-so="${q[0]}">${q[1]}${k===q[0]?(S.so.d>0?' ▲':' ▼'):''}</th>`).join('')}</tr></thead><tbody>${L2.map(x=>{const u=PC[PU(x.a)];return `<tr data-br="${x.a}" style="${u?`--r:${u[0]};--e:${u[1]}`:''}" class="${u?'':'gn'}">${H.map(q=>sel(x,q)).join('')}</tr>`;}).join('')}</tbody><tfoot><tr>${H.map(q=>sel(TT,q,1)).join('')}</tr></tfoot></table>`;}"""+s[j:]
r("function semua(){L=data();TT=total(L);ctl();","function semua(){L=data();TT=total(L);ctl();tabel();$('pk').textContent=`${S.b==='SEMUA'?'Semua brand':S.b} · ${S.i} · ikut pilihan di tabel atas`;")
r("else if(b.id==='full'){","else if(b.id==='lihat'){const y=$('peta').getBoundingClientRect().top+scrollY-10;scrollTo({top:y,behavior:diam?'auto':'smooth'});}\n else if(b.id==='full'){")
r("document.addEventListener('click',e=>{const b=","document.addEventListener('click',e=>{const h=e.target.closest('th[data-so]');if(h){const k=h.dataset.so;S.so={k,d:S.so.k===k?-S.so.d:1};return tabel();}const w=e.target.closest('tr[data-br]');if(w)return toast('Di DSM membuka rincian region, sama seperti sekarang.');const b=")
r("new IntersectionObserver(e=>{tampil=e[0].isIntersecting;})","tampil=false;new IntersectionObserver(e=>{const q=e[0];tampil=mulai?q.isIntersecting:q.intersectionRatio>.35;},{threshold:[0,.4]})")
r("function mode(hp){S.hp=hp;document.body.classList.toggle('hp',hp);document.querySelectorAll('[data-dv]').forEach(b=>b.classList.toggle('on',!!+b.dataset.dv===hp));","function mode(){")
r("mode(S.hp);requestAnimationFrame(frame)","mode();requestAnimationFrame(frame)")
r("Angka nasional sudah termasuk GROSS NAS ${f(gn.m)}, tidak punya letak di peta.","Angka nasional sudah termasuk GROSS NAS ${f(gn.m)} yang tidak punya letak di peta.")
r("let siap=false;const gb=new Image();gb.onload=()=>bangun(gb);gb.src=TANAH;","let siap=false;const gb=new Image();gb.onload=()=>bangun(gb);gb.src=TANAH;")
r("{x:0,z:.2,r:33.5*lb(),po:.56}" if "{x:0,z:.2,r:33.5*lb(),po:.56}" in s else "{x:0,z:.5,r:33.5*lb(),po:.56}","{x:6.4,z:.4,r:38.5*lb(),po:.52}")
r("q.vt=S.sel&&!on?.8:0","q.vt=q.k==='_'?.84:S.sel&&!on?.8:0")
r("G.r=(11+q.lebar*1.55)*(S.hp?1.75*lb():1)","G.r=11+q.lebar*1.5")
r("{left:-20,right:20,top:16,bottom:-16,","{left:-26,right:34,top:22,bottom:-22,")
r("Lingkaran merah: tiga proyeksi terendah.'","Lingkaran merah: tiga proyeksi terendah. Abu-abu: belum ada data.'")
r("'JAWA TIMUR':[112.4,-7.65,130,-62]","'JAWA TIMUR':[112.4,-7.65,40,98]")
r("'JAWA BARAT':[107.7,-6.95,-20,92]","'JAWA BARAT':[107.9,-6.95,-34,98]")
r("function kamera(){cam.position.set(C.x+C.r*Math.sin(C.po)*Math.sin(C.az),C.r*Math.cos(C.po),C.z+C.r*Math.sin(C.po)*Math.cos(C.az))","let mu=1;function kamera(){mu+=((S.sel?1:1+.85*Math.sin(C.az)**2)-mu)*(diam?1:.12);const q=C.r*mu;cam.position.set(C.x+q*Math.sin(C.po)*Math.sin(C.az),q*Math.cos(C.po),C.z+q*Math.sin(C.po)*Math.cos(C.az))")
r("· ikut pilihan di tabel atas","· mengikuti BRAND dan INDIKATOR yang dipilih")
# v3: garis dan zoom
r('1.9*H/W','2.5*H/W')
r("cam.aspect=W/H;geser();","cam.aspect=W/H||1;geser();ukurLb();")
r("Object.keys(PIN).forEach((k,i)=>{","const LRO=new ResizeObserver(()=>ukurLb());Object.keys(PIN).forEach((k,i)=>{")
r("lbs.append(o);LB[k]=","lbs.append(o);LRO.observe(e);LB[k]=")
r("a.push([k,b]);}\n const ps","const luar=b.ax<-6||b.ax>W+6||b.ay<34||b.ay>H+20;b.e.classList.toggle('lr',luar);b.o.classList.toggle('lr',luar);b.l.classList.toggle('lr',luar);if(!luar)a.push([k,b]);}\n const ps")
i=s.index("  const pyy=b.y+b.h-");j=s.index("b.l.style.opacity=S.sel&&!sl?0:1;",i)
s=s[:i]+"""  const pw=(b.pw||b.w)/2,py=b.y+b.h-(b.ph||26)/2,ki=b.ax<b.x-pw-6,ka=b.ax>b.x+pw+6,at=b.ay<b.y,ex=ki?b.x-pw:ka?b.x+pw:b.x,ey=ki||ka?py:at?b.y:b.y+b.h,mx=ki?ex-12:ka?ex+12:ex;b.l.setAttribute('points',`${ex.toFixed(1)},${ey.toFixed(1)} ${mx.toFixed(1)},${ey.toFixed(1)} ${b.ax.toFixed(1)},${b.ay.toFixed(1)}`);"""+s[j:]
r("b.w=b.e.offsetWidth;b.h=b.e.offsetHeight;","b.w=b.e.offsetWidth||90;b.h=b.e.offsetHeight||44;const q=b.e.querySelector('b');b.pw=q&&q.offsetWidth;b.ph=q&&q.offsetHeight;")
r("const zoom=" if "const zoom=" in s else "zoom=v=>{G.r=Math.min(170,Math.max(10,v));}","zoom=v=>{G.r=Math.min(home().r*1.2,Math.max(12,v));tDrag=performance.now();}")
i=s.index(" cv.addEventListener('wheel'");j=s.index("\n",i)
s=s[:i]+""" /* zoom dengan scroll: hanya bila kursor memang sedang di peta, supaya menggeser halaman melewati peta tidak ikut men-zoom */
 let gerak=false,akhir=0;box.addEventListener('pointermove',()=>{if(performance.now()-akhir>250)gerak=true;});box.addEventListener('pointerleave',()=>{gerak=false;});addEventListener('wheel',e=>{if(!gerak||!box.contains(e.target))akhir=performance.now();},{passive:true,capture:true});
 box.addEventListener('wheel',e=>{const penuh=document.body.classList.contains('fs');if(!gerak&&!penuh&&!e.ctrlKey)return;const mx=home().r*1.2;if(e.deltaY>0&&G.r>=mx-.01&&!penuh&&!e.ctrlKey)return;e.preventDefault();const f=Math.exp(Math.max(-60,Math.min(60,e.deltaY))*.0022),r0=G.r;zoom(G.r*f);const k=1-G.r/r0,b=cv.getBoundingClientRect();ray.setFromCamera(new Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),cam);const o=ray.ray.origin,d=ray.ray.direction,t=-o.y/d.y;if(t>0){const h=home();if(k>0){G.x+=(o.x+d.x*t-G.x)*k;G.z+=(o.z+d.z*t-G.z)*k;}else if(!S.sel){const u=Math.min(1,Math.max(0,(G.r-r0)/(h.r-r0||1)));G.x+=(h.x-G.x)*u;G.z+=(h.z-G.z)*u;}}},{passive:false});
 cv.addEventListener('contextmenu',e=>e.preventDefault());"""+s[j:]
r("if(S.tur)tur(false);G.az-=dx*.0075;az0=G.az;","if(S.tur)tur(false);if(e.buttons&2||e.shiftKey){const u=G.r*2*Math.tan(Math.PI/12)/H,c1=Math.cos(C.az),s1=Math.sin(C.az);G.x+=(-dx*c1-dy*s1)*u;G.z+=(dx*s1-dy*c1)*u;tDrag=performance.now();return;}G.az-=dx*.0075;az0=G.az;")
r("const ray=new Raycaster();function klik","function klik");r("let drag=null,cub=0;","const ray=new Raycaster();let drag=null,cub=0;")
r("if(drag&&drag.g<5&&e.type==='pointerup')klik(e)","if(drag&&drag.g<5&&e.type==='pointerup'&&e.button===0)klik(e)")
r("if(e.buttons&2||e.shiftKey){","if(S.gs!==!!(e.buttons&2||e.shiftKey)){")
r("G.z+=(dx*s1-dy*c1)*u;","G.z+=(dx*s1-dy*c1)*u;G.x=Math.min(30,Math.max(-17,G.x));G.z=Math.min(9,Math.max(-9,G.z));")
r("else if(b.id==='tur')tur(!S.tur);","else if(b.id==='tur')tur(!S.tur);else if(b.id==='gsr'){S.gs=!S.gs;b.classList.toggle('on',!S.gs);box.classList.toggle('gs',S.gs);}")
r("{x:S.hp?125:120,y:H-48,w:250,h:48}","{x:185,y:H-48,w:380,h:48}")
r("document.addEventListener('keydown',e=>{","document.addEventListener('keydown',e=>{const ar={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(ar&&(box.matches(':hover')||document.body.classList.contains('fs'))&&!/SELECT|INPUT/.test(e.target.tagName)){e.preventDefault();const u=G.r*.07,c1=Math.cos(C.az),s1=Math.sin(C.az);G.x=Math.min(30,Math.max(-17,G.x+(ar[0]*c1+ar[1]*s1)*u));G.z=Math.min(9,Math.max(-9,G.z+(-ar[0]*s1+ar[1]*c1)*u));tDrag=performance.now();return;}")
open('app3.js','w').write(s)
h=open('page2.html').read()
css=h[h.index('<style>')+7:h.index('</style>')]
css=css.replace('stroke:#fff;stroke-width:1.6;filter:drop-shadow(0 1px 1px #10294a80)','stroke:#0B3F7A;stroke-width:1.5;stroke-linejoin:round;filter:drop-shadow(0 0 1px #fff) drop-shadow(0 0 1px #fff)')
css+='''
.pt.gs canvas{cursor:move}.siap .pl0.lr,.siap .pin.lr,#grs .lr{opacity:0!important;pointer-events:none}

.pg{max-width:1390px}.rs{display:grid;grid-template-columns:auto 1fr;gap:8px 20px;align-items:center;border:1px solid #D3DEE9;border-radius:10px;padding:11px 14px;margin-bottom:12px}.big b{font-size:30px;line-height:1;letter-spacing:-.5px}.big small{display:block;font-size:10.5px;color:#516278;margin-top:4px}.rs .bar{margin:0}
.lg{display:flex;gap:4px 14px;margin-top:7px;font-size:10.5px;color:#33475F}.lg span{display:flex;align-items:center;gap:5px}.lg i{width:9px;height:9px;border-radius:2px;background:var(--k)}.lg .hh{background:repeating-linear-gradient(135deg,var(--k) 0 2px,#fff 2px 4px)}.lg .tt{width:2px;height:11px;background:#10294A}
.nm6{display:flex;grid-column:1/-1;border-top:1px solid #E3EAF1;padding-top:9px}.nm6 div{flex:1;padding:0 12px;border-left:1px solid #E3EAF1}.nm6 div:first-child{border:0;padding-left:0}.nm6 small{display:block;font-size:10px;font-weight:700;color:#5A6B80}.nm6 b{font-size:15px}.nm6 span{display:block;font-size:10px;color:#6A7A8E}
.tw{border:1px solid #D3DEE9;border-radius:8px;overflow:auto}table{border-collapse:separate;border-spacing:0;width:100%}th{background:#E6EBF1;font-size:10px;font-weight:700;text-align:right;padding:8px 9px;white-space:nowrap;border-bottom:1px solid #C6D2DF;cursor:pointer}th.on{color:#0B5CAD}td{font-size:11px;padding:5px 9px;text-align:right;white-space:nowrap;background:var(--r,#F7F9FB);border-bottom:1px solid #fff}.l{text-align:left!important}td small{display:block;font-size:9.5px;color:#6A7A8E;margin-top:1px}tbody tr{cursor:pointer}tbody tr:hover td{filter:brightness(.97)}tbody td:first-child{box-shadow:inset 4px 0 var(--e,transparent);padding-left:13px}tr.gn td{border-top:1px dashed #B9C7D6;height:33px}
th.v,tfoot td.v{background:#DCE8F5}.v1{border-left:2px solid #C9D6E4}tfoot td{background:#E6EBF1;font-weight:700;border-top:1px solid #C6D2DF;height:32px}td .bar{display:inline-block;vertical-align:middle;width:130px;height:14px;margin:0 8px 0 0;background:#fff}td .st{min-width:52px;padding:2px 5px}.ht{display:inline-block;min-width:74px;padding:4px 7px;border-radius:3px;text-align:center}
.tl{display:flex;gap:7px}.pn+.pn{margin-top:12px}#ctl2{display:none}.fs #ctl2{display:contents}.fs #peta{position:fixed;inset:0;z-index:20;border-radius:0;border:0;overflow:auto;margin:0}.fs .pn:not(#peta){position:static}.pl0 span{font-size:11px;font-weight:700}.jl h2{text-transform:none}#peta .ctl{margin:0 0 10px}body:not(.fs) #peta .ctl{display:none}#pr{width:200px}
@media(max-width:899px){#peta,#lihat{display:none}.pg{padding:0 10px}.ct1{flex-wrap:wrap}}'''
css=css.replace('.fs .pn{position:fixed;inset:0;z-index:20;border-radius:0;border:0;overflow:auto}','')
b=h[h.index('</style>'):]
b=b.replace('<button class="kb" id="tur">','<button class="kb" id="gsr">PUTAR PETA</button><button class="kb" id="tur">')
nav=re.search(r'<div class="nv">.*?</div><div class="ak">.*?</div>',b,re.S).group(0)
body='''</style></head><body><div class="mk"><b>Mockup v3: PETA di bawah BRAND PER REGION, khusus desktop. Scroll untuk zoom, tarik untuk menggeser, tombol PUTAR PETA atau klik kanan + tarik untuk memutar</b></div>
<div class="pg"><div class="jd"><h1>Beranda</h1><nav><span>RINGKASAN</span><span class="on">WILAYAH</span><span>TREN</span><span>TIM & KPI</span><span>AKSI</span><span>KOMITMEN</span></nav></div>
<div class="pn"><div class="hd"><div><b>BRAND PER REGION</b><small>Data s.d. 28 Des 2026 · hari kerja 23/26</small></div><button class="kb" id="lihat">LIHAT PETA</button></div><div class="bd"><div class="ctl" id="ctl"></div><div class="rs" id="rs"></div><div class="tw" id="tb"></div></div></div>
<div class="pn" id="peta"><div class="hd"><div><b>PETA PENJUALAN</b><small id="pk"></small></div><div class="tl"><select id="pr" aria-label="Region"></select><button class="kb" id="full">LAYAR PENUH</button></div></div><div class="bd"><div class="ctl"><span id="ctl2"></span></div>
<div class="wd"><div class="jl"><em>KINERJA WILAYAH NASIONAL</em><h2>Capaian <span>11 Region</span> di Indonesia</h2><div id="sub"></div></div><div class="pt" id="pt"><svg id="grs"></svg><div id="lbs"></div>'''+nav+'''</div><div class="sd" id="sd"></div></div><p class="nt" id="kt"></p></div></div></div><div id="toast" role="status"></div><script>/*APP*/</script></body></html>'''
body=body.replace('class="pt"','class="pt gs"')
open('page3.html','w').write(h[:h.index('<style>')+7]+css+body)
b=open('build.py').read().replace('app2.js','app3.js').replace('page2.html','page3.html').replace('-v1.html','-v3.html');open('build3.py','w').write(b)
