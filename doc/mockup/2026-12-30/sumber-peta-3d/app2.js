import {Scene,PerspectiveCamera,WebGLRenderer,Shape,Path,ExtrudeGeometry,Mesh,MeshLambertMaterial,MeshBasicMaterial,Group,Color,DirectionalLight,HemisphereLight,PlaneGeometry,ShadowMaterial,RingGeometry,Raycaster,Vector2,Vector3,PCFShadowMap,DoubleSide,CanvasTexture,SRGBColorSpace} from 'three';
import GEO from './peta2.json';import TG0 from './tinggi.json';import TANAH from './tanah.jpg';
const R=[['JAWA BARAT','ANDI WIRA AGUNG SETIAWAN',15648,9754,10560],['JAWA TENGAH','HENDRA SETIA PERMANA',15402,10731,9164],['KALIMANTAN','HENDRA SETIA PERMANA',240,122,109],['SUMATERA BAG. SELATAN','RIO MARDINATA',6190,2976,3119],['SUMATERA BAG. TENGAH','RIO MARDINATA',9445,5894,5969],['SUMATERA BAG. UTARA','RIO MARDINATA',2262,864,810],['JAWA TIMUR','ROBBY AGUSTINA',5474,3351,3200],['SULAWESI SELATAN','ROBBY AGUSTINA',1582,1168,1160],['SULAWESI TENGAH','ROBBY AGUSTINA',498,387,253],['SULAWESI UTARA','ROBBY AGUSTINA',1092,702,704],['JABODETABEK','TOYO',17138,8188,5841],['GROSS NAS','',97,843,399]];
const BR=['SEMUA','ITEL','MOTOPAD','MOTOROLA','REALME','TECNO','VILLAON'],IN=['SELL THRU','MOD','NOO','SELL OUT','OMZET'],DAYS=26,RUN=21,TG=RUN/DAYS*100;
/* letak pin (bujur, lintang) dan arah label pada posisi awal */
const PIN={'SUMATERA BAG. UTARA':[98.7,3.1,125,-38],'SUMATERA BAG. TENGAH':[101.7,.6,150,-52],'SUMATERA BAG. SELATAN':[104.2,-3.2,-190,70],JABODETABEK:[106.6,-6.35,-150,62],'JAWA BARAT':[107.7,-6.95,-20,92],'JAWA TENGAH':[110.2,-7.2,-15,-92],'JAWA TIMUR':[112.4,-7.65,130,-62],KALIMANTAN:[113.4,-1,-45,-125],'SULAWESI UTARA':[124.3,.85,60,-62],'SULAWESI TENGAH':[120.4,-1.2,190,10],'SULAWESI SELATAN':[120,-3.9,175,66]};
const $=i=>document.getElementById(i),n=v=>Math.round(v).toLocaleString('id-ID'),p=v=>v.toLocaleString('id-ID',{minimumFractionDigits:1,maximumFractionDigits:1})+'%',jt=v=>{const s=v<0?'-':'';v=Math.abs(v);return s+'Rp '+(v>=1e9?(v/1e9).toFixed(2).replace('.',',')+' M':n(v/1e6)+' jt');};
const diam=matchMedia('(prefers-reduced-motion:reduce)').matches,S={b:'SEMUA',i:'SELL THRU',sel:null,hp:innerWidth<760,put:!diam,tur:false};
const T=()=>['SELL THRU','MOD'].includes(S.i),f=v=>S.i==='OMZET'?jt(v):n(v);
const mk=(a,b,t,m,l)=>{const pr=m/RUN*DAYS;return{a,b,t,m,l,pr,cap:t?m/t*100:0,proj:t?pr/t*100:0,g:l?(m-l)/l*100:0,need:Math.max(0,t-m)/(DAYS-RUN)};};
function data(B=S.b){const bi=BR.indexOf(B),ii=IN.indexOf(S.i),k=[1,.21,.05,.12,.1,.31,.21][bi]*[1,.09,.012,.94,2238000][ii];return R.map((r,x)=>{const w=j=>bi||(ii&&ii<4)?1+((x*7+bi*5+ii*3+j*11)%9-4)*.045:1,q=(v,j)=>Math.round(v*k*w(j));return mk(r[0],r[1],q(r[2],1),q(r[3],2),q(r[4],4));});}
const total=L=>{const s=k=>L.reduce((a,x)=>a+x[k],0);return mk('TOTAL','',s('t'),s('m'),s('l'));};
const c=x=>T()?(x.proj>=100?'g':x.proj>=80?'w':'r'):x.g>=5?'g':x.g>=-5?'w':'r',HX={g:'#12866A',w:'#D9980F',r:'#D2453F'},gr=x=>`${x.g>=0?'▲':'▼'} ${p(Math.abs(x.g))}`;
const nm2=a=>a.replace('BAG. ','').toLowerCase().replace(/\b\w/g,z=>z.toUpperCase());
let L=data(),TT=total(L);

/* ---------- panggung ---------- */
const box=$('pt'),scene=new Scene(),cam=new PerspectiveCamera(30,1,1,300);let ren=null;try{ren=new WebGLRenderer({antialias:true,alpha:true});}catch(e){}
const [LO,HI,BO,TO]=TG0.box,TW=TG0.tw,TH=TG0.th,px=x=>x-111,pz=y=>-(y+2.4),TEBAL=.42,NAIK=1.15;
const HB=Uint8Array.from(atob(TG0.b),z=>z.charCodeAt(0)),ting=(lo,la)=>{const x=Math.min(TG0.w-1.001,Math.max(0,(lo-LO)/(HI-LO)*TG0.w-.5)),y=Math.min(TG0.h-1.001,Math.max(0,(TO-la)/(TO-BO)*TG0.h-.5)),i=x|0,j=y|0,u=x-i,v=y-j,q=(a,b)=>HB[b*TG0.w+a];return ((q(i,j)*(1-u)+q(i+1,j)*u)*(1-v)+(q(i,j+1)*(1-u)+q(i+1,j+1)*u)*v)/255*NAIK;};
scene.add(new HemisphereLight(0xffffff,0xd9cfc4,2.2));const sun=new DirectionalLight(0xffffff,1.6);sun.position.set(-14,30,-10);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-20,right:20,top:16,bottom:-16,near:5,far:70});sun.shadow.radius=5;sun.shadow.bias=-.001;scene.add(sun);
const sea=new Mesh(new PlaneGeometry(200,200),new ShadowMaterial({color:0x14304f,opacity:.26}));sea.rotation.x=-Math.PI/2;sea.position.y=-.28;sea.receiveShadow=true;scene.add(sea);
const REG={},ALL=[];
for(const ft of GEO.features){const r=ft.properties.r||'_',q=REG[r]||(ALL.push(REG[r]={k:r,g:new Group(),pol:[],y:0,yt:0,v:{value:0},vt:0,bb:[1e9,-1e9,1e9,-1e9]}),REG[r]);const P=ft.geometry.type==='Polygon'?[ft.geometry.coordinates]:ft.geometry.coordinates;P.forEach(g=>{q.pol.push(g);g[0].forEach(z=>{q.bb=[Math.min(q.bb[0],z[0]),Math.max(q.bb[1],z[0]),Math.min(q.bb[2],z[1]),Math.max(q.bb[3],z[1])];});});}
function pucat(m,u){m.onBeforeCompile=s=>{s.uniforms.uP=u;s.fragmentShader='uniform float uP;\n'+s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight=mix(outgoingLight,vec3(dot(outgoingLight,vec3(.33)))*.35+vec3(.52,.57,.62),uP);\n#include <opaque_fragment>');};return m;}
function bangun(img){ALL.forEach(q=>{const [a,b,s,t]=q.bb,pd=.06,x0=a-pd,x1=b+pd,y0=s-pd,y1=t+pd,sk=TW/(HI-LO),cw=Math.ceil((x1-x0)*sk),ch=Math.ceil((y1-y0)*sk),cv=document.createElement('canvas');cv.width=cw;cv.height=ch;const g=cv.getContext('2d'),X=l=>(l-x0)*sk,Y=l=>(y1-l)*sk;
  g.beginPath();q.pol.forEach(P=>P.forEach(o=>{o.forEach((z,i)=>i?g.lineTo(X(z[0]),Y(z[1])):g.moveTo(X(z[0]),Y(z[1])));g.closePath();}));g.save();g.clip('evenodd');g.drawImage(img,-(x0-LO)*sk,-(TO-y1)*sk);g.lineWidth=3;g.strokeStyle='rgba(226,240,206,.62)';g.stroke();g.restore();
  const tx=new CanvasTexture(cv);tx.colorSpace=SRGBColorSpace;tx.anisotropy=4;const nx=Math.max(8,Math.round((x1-x0)*11)),ny=Math.max(8,Math.round((y1-y0)*11)),pg=new PlaneGeometry(x1-x0,y1-y0,nx,ny);pg.rotateX(-Math.PI/2);const ps=pg.attributes.position,mx=(x0+x1)/2,my=(y0+y1)/2;for(let i=0;i<ps.count;i++){const lo=ps.getX(i)+mx,la=my-ps.getZ(i);ps.setXYZ(i,px(lo),TEBAL+.012+ting(lo,la),pz(la));}
  q.top=new Mesh(pg,pucat(new MeshBasicMaterial({map:tx,alphaTest:.5,side:DoubleSide}),q.v));
  const sh=q.pol.map(P=>{const z=new Shape(P[0].map(v=>new Vector2(px(v[0]),-pz(v[1]))));P.slice(1).forEach(h=>z.holes.push(new Path(h.map(v=>new Vector2(px(v[0]),-pz(v[1]))))));return z;}),eg=new ExtrudeGeometry(sh,{depth:TEBAL,bevelEnabled:false});eg.rotateX(-Math.PI/2);
  q.side=new Mesh(eg,[pucat(new MeshLambertMaterial({color:'#7E9A50'}),q.v),pucat(new MeshLambertMaterial({color:'#7A5B43'}),q.v)]);q.side.castShadow=true;q.side.userData.r=q.k;q.g.add(q.top,q.side);scene.add(q.g);});siap=true;}
let siap=false;const gb=new Image();gb.onload=()=>bangun(gb);gb.src=TANAH;
for(const k in PIN){const q=REG[k],z=PIN[k];q.x=px(z[0]);q.z=pz(z[1]);q.top0=TEBAL+ting(z[0],z[1]);q.lebar=Math.max(q.bb[1]-q.bb[0],(q.bb[3]-q.bb[2])*1.5);q.cx=px((q.bb[0]+q.bb[1])/2);q.cz=pz((q.bb[2]+q.bb[3])/2);}
const RG=[0,1,2].map(()=>{const m=new Mesh(new RingGeometry(.84,1,48),new MeshBasicMaterial({color:'#E5362F',transparent:true,side:DoubleSide,depthTest:false}));m.rotation.x=-Math.PI/2;m.renderOrder=3;m.visible=false;scene.add(m);return m;});

/* ---------- kamera ---------- */
const lb=()=>S.hp?Math.max(1,.87*H/W):Math.max(1,1.9*H/W),home=()=>S.hp?{x:0,z:0,r:72*lb(),po:.5}:{x:0,z:.5,r:33.5*lb(),po:.56},C={x:0,z:0,r:70,po:.12,az:-.7},G={...home(),az:0};let az0=0,tDrag=-1e9,mulai=0,W=1,H=1;
const pulang=()=>{Object.assign(G,home());G.az=Math.round(G.az/(2*Math.PI))*2*Math.PI;az0=G.az;};
function kamera(){cam.position.set(C.x+C.r*Math.sin(C.po)*Math.sin(C.az),C.r*Math.cos(C.po),C.z+C.r*Math.sin(C.po)*Math.cos(C.az));cam.lookAt(C.x,.3,C.z);cam.updateMatrixWorld();}
function ukur(){W=box.clientWidth;H=box.clientHeight;if(ren){ren.setPixelRatio(Math.min(2,devicePixelRatio));ren.setSize(W,H,false);}cam.aspect=W/H;geser();if(!S.sel&&performance.now()-tDrag>1e5)G.r=home().r;}
let gs=0;function geser(){const w=!S.hp&&S.sel?165:0;gs+=(w-gs)*(diam?1:.12);cam.setViewOffset(W,H,gs,0,W,H);cam.updateProjectionMatrix();}

/* ---------- pin dan label ---------- */
const LB={},lbs=$('lbs'),grs=$('grs'),NS='http://www.w3.org/2000/svg';
Object.keys(PIN).forEach((k,i)=>{const e=document.createElement('button');e.className='pl0';e.dataset.r=k;lbs.append(e);const l=document.createElementNS(NS,'polyline');grs.append(l);const o=document.createElement('button');o.className='pin';o.dataset.r=k;o.tabIndex=-1;o.setAttribute('aria-label',k);o.innerHTML='<svg width="24" height="32" viewBox="0 0 24 32"><path d="M12 31C10 24 1.5 19 1.5 11.5a10.5 10.5 0 0121 0C22.500 19 14 24 12 31z" fill="#E03A36" stroke="#fff" stroke-width="1.3"/><circle cx="12" cy="11.500" r="4.600" fill="#fff"/></svg>';o.style.setProperty('--d',(700+i*90)+'ms');lbs.append(o);LB[k]={e,l,o,x:0,y:0,w:90,h:40,i};});
const V=new Vector3();
function label(kk){const a=[];for(const k in LB){const b=LB[k],q=REG[k];V.set(q.x,q.top0+q.y,q.z).project(cam);b.ax=(V.x+1)/2*W;b.ay=(1-V.y)/2*H;b.o.style.transform=`translate(${(b.ax-12).toFixed(1)}px,${(b.ay-31).toFixed(1)}px)`;a.push([k,b]);}
 const ps=S.hp?.34:Math.min(1,W/1180),done=a.map(([k,b])=>({x:b.ax,y:b.ay-30,w:S.hp?12:18,h:28,pin:1,k}));done.push({x:W-26,y:0,w:52,h:118},{x:S.hp?125:120,y:H-48,w:250,h:48});
 a.sort((m,o)=>(o[0]===S.sel)-(m[0]===S.sel)||m[1].i-o[1].i);
 for(const [k,b] of a){const z=PIN[k],hw=b.w/2,cx=v=>Math.min(W-hw-4,Math.max(hw+4,v)),cy=v=>Math.min(H-b.h-4,Math.max(4,v)),sl=S.sel===k,X=cx(sl?b.ax:b.ax+z[2]*ps),Y=cy(sl?b.ay-b.h-42:b.ay+z[3]*ps-b.h/2);let best=null,bc=1e9;
  for(let s=0;s<26;s++){const rr=s*9;if(rr>bc)break;for(let u=0;u<(s?14:1);u++){const t=u/14*6.283,xx=cx(X+Math.cos(t)*rr),yy=cy(Y+Math.sin(t)*rr);const d=done.some(d=>Math.abs(d.x-xx)<(d.w+b.w)/2+3&&yy<d.y+d.h+2&&yy+b.h+2>d.y);if(d)continue;const co=Math.hypot(xx-X,yy-Y)+Math.hypot(xx-(b.tx??xx),yy-(b.ty??yy))*.3;if(co<bc){bc=co;best=[xx,yy];}}}
  best=best||[X,Y];b.tx=best[0];b.ty=best[1];done.push({x:best[0],y:best[1],w:b.w,h:b.h});b.x+=(best[0]-b.x)*kk;b.y+=(best[1]-b.y)*kk;b.e.style.transform=`translate(${(b.x-hw).toFixed(1)}px,${b.y.toFixed(1)}px)`;
  const pyy=b.y+b.h-(S.hp?9:14),ki=b.ax<b.x-hw,ka=b.ax>b.x+hw,ex=ki?b.x-hw+2:ka?b.x+hw-2:b.x,ey=ki||ka?pyy:(b.ay<b.y?b.y+2:b.y+b.h-2),ex2=ki?ex-14:ka?ex+14:ex;b.l.setAttribute('points',`${ex.toFixed(1)},${ey.toFixed(1)} ${(S.hp?ex:ex2).toFixed(1)},${ey.toFixed(1)} ${b.ax.toFixed(1)},${(b.ay-3).toFixed(1)}`);b.l.style.opacity=S.sel&&!sl?0:1;}}
const ukurLb=()=>{for(const k in LB){const b=LB[k];b.w=b.e.offsetWidth;b.h=b.e.offsetHeight;}};

/* ---------- gerak ---------- */
let tampil=true,lama=0,capN=0,projN=0,mN=0;new IntersectionObserver(e=>{tampil=e[0].isIntersecting;}).observe(box);
function frame(t){requestAnimationFrame(frame);if(!siap||!tampil||document.hidden){lama=t;return;}if(!mulai){mulai=t;box.classList.add('siap');}const ds=(t-lama)/1000,dt=Math.min(.05,ds);lama=t;
 if(S.put&&!drag&&t-tDrag>3500&&!S.sel)G.az+=((az0+Math.sin((t-mulai)/4500)*.32)-G.az)*Math.min(1,dt*1.2);
 const k=diam?1:1-Math.exp(-dt*3.4);for(const q in C)C[q]+=(G[q]-C[q])*k;
 ALL.forEach((q,i)=>{const u=diam?1:Math.min(1,Math.max(0,(t-mulai-i*70)/900)),ms=(1-Math.pow(1-u,3));q.y+=(q.yt-q.y)*k*1.3;q.v.value+=(q.vt-q.v.value)*k*1.3;q.g.position.y=q.y-(1-ms)*2.2;q.g.scale.y=Math.max(.02,ms);});
 RG.forEach((m,i)=>{const q=m.userData.q;m.visible=!!q&&t-mulai>1700&&(!S.sel||S.sel===q.k);if(!m.visible)return;const u=diam?.5:((t/1900+i*.33)%1);m.position.set(q.x,q.top0+q.y+.05,q.z);m.scale.setScalar(.2+u*1.15);m.material.opacity=(1-u)*.95;});
 capN+=((T()?TT.cap:TT.g)-capN)*k;projN+=(TT.proj-projN)*k;mN+=(TT.m-mN)*k;kepala();geser();kamera();if(ren)ren.render(scene,cam);label(t-mulai<700||diam?1:1-Math.exp(-ds*8));}
function kepala(){const m=Math.abs(TT.m-mN)<Math.max(.5,TT.m*1e-4)?TT.m:mN,h=T()?`${nm2(S.i)} <b>${p(capN)}</b> • Time Gone <b>${p(TG)}</b> • Proyeksi <b>${p(projN)}</b>`:`${nm2(S.i).replace('Noo','NOO')} <b>${f(m)}</b> • <b class="${TT.g>=0?'up':'dn'}">${TT.g>=0?'▲':'▼'} ${p(Math.abs(capN))}</b> vs bulan lalu`;if($('sub')._h!==h){$('sub').innerHTML=h;$('sub')._h=h;}}

/* ---------- kendali ---------- */
let drag=null,cub=0;const PT=new Map(),cv=ren&&ren.domElement,zoom=v=>{G.r=Math.min(170,Math.max(10,v));},jarak=()=>{const [a,b]=[...PT.values()];return Math.max(20,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY));};
if(cv){ren.shadowMap.enabled=true;ren.shadowMap.type=PCFShadowMap;box.prepend(cv);
 cv.addEventListener('pointerdown',e=>{PT.set(e.pointerId,e);try{cv.setPointerCapture(e.pointerId);}catch(_){}drag={x:e.clientX,y:e.clientY,g:0};cv.classList.add('g');if(PT.size===2)cub=jarak();});
 cv.addEventListener('pointermove',e=>{if(!PT.has(e.pointerId))return;PT.set(e.pointerId,e);if(PT.size===2){const j=jarak();zoom(G.r*cub/j);cub=j;drag.g=99;return;}const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;drag.g+=Math.abs(dx)+Math.abs(dy);if(drag.g<5)return;if(S.tur)tur(false);G.az-=dx*.0075;az0=G.az;if(e.pointerType==='mouse')G.po=Math.min(1.3,Math.max(.08,G.po-dy*.005));tDrag=performance.now();});
 const up=e=>{if(!PT.delete(e.pointerId))return;if(PT.size){const z=[...PT.values()][0];drag={x:z.clientX,y:z.clientY,g:99};return;}if(drag&&drag.g<5&&e.type==='pointerup')klik(e);drag=null;cv.classList.remove('g');};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 cv.addEventListener('wheel',e=>{if(!e.ctrlKey&&!document.body.classList.contains('fs'))return;e.preventDefault();zoom(G.r*(1+Math.sign(e.deltaY)*.1));},{passive:false});
}else{box.classList.add('no3d');}
const ray=new Raycaster();function klik(e){const b=cv.getBoundingClientRect();ray.setFromCamera(new Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),cam);const h=ray.intersectObjects(ALL.map(q=>q.side))[0],k=h&&h.object.userData.r;if(S.tur)tur(false);pilih(k&&k!=='_'&&k!==S.sel?k:null);}
function pilih(k){S.sel=k;const q=REG[k];if(q){G.x=q.cx;G.z=q.cz;G.r=(11+q.lebar*1.55)*(S.hp?1.75*lb():1);G.po=.66;}else pulang();sorot();isi();}
let tm=0;function tur(on){S.tur=on;clearTimeout(tm);$('tur').classList.toggle('on',on);$('tur').textContent=on?'HENTIKAN TUR':'TUR REGION';if(!on)return;const U=urut();let i=0;(function maju(){if(!S.tur)return;if(i>=U.length){tur(false);pilih(null);return;}pilih(U[i++].a);tm=setTimeout(maju,3800);})();}

/* ---------- isi ---------- */
const urut=()=>L.filter(x=>REG[x.a]).sort((a,b)=>T()?a.proj-b.proj:a.g-b.g);
function sorot(){ALL.forEach(q=>{const on=S.sel===q.k;q.yt=on?.75:0;q.vt=S.sel&&!on?.8:0;});for(const k in LB){const b=LB[k];b.e.classList.toggle('on',S.sel===k);for(const z of [b.e,b.o])z.classList.toggle('rd',!!S.sel&&S.sel!==k);}
 $('pr').value=S.sel||'';ukurLb();}
function warna(){L.forEach(x=>{const b=LB[x.a];if(b)b.e.innerHTML=`<span>${nm2(x.a)}</span><b>${S.hp&&S.i==='OMZET'?'':f(x.m)+'<i></i>'}${T()?p(x.cap):gr(x)}</b>`;});const low=T()?urut().filter(x=>x.proj<100).slice(0,3):[];RG.forEach((m,i)=>m.userData.q=low[i]?REG[low[i].a]:null);sorot();}
function isi(){const x=L.find(r=>r.a===S.sel),sd=$('sd');document.body.classList.toggle('ada',!!x);if(!x){sd.innerHTML='';return;}
 const nm=(a,b,k='')=>`<div><small>${a}</small><b class="${k}">${b}</b></div>`,gk=x.g>=0?'up':'dn',bs=BR.slice(1).map(b=>[b,data(b).find(r=>r.a===x.a)]).sort((a,b)=>T()?a[1].proj-b[1].proj:a[1].g-b[1].g),mb=Math.max(...bs.map(b=>b[1].m),1);
 sd.innerHTML=`<div class="kp"><div><h3>${x.a}</h3><small>${x.b}</small></div><span class="st ${c(x)}">${T()?{g:'AMAN',w:'PERLU DIKEJAR',r:'TERTINGGAL'}[c(x)]:x.g>0?'NAIK':x.g<0?'TURUN':'TETAP'}</span></div><div class="in">${T()?`<div class="bg"><b>${p(x.cap)}</b><span>tercapai, proyeksi ${p(x.proj)}</span></div><div class="bar" style="--k:${HX[c(x)]}"><u style="width:${Math.min(100,x.proj)}%"></u><i style="width:${Math.min(100,x.cap)}%"></i><em style="left:${TG}%"></em></div><div class="nm">${nm('TARGET',f(x.t))}${nm('AKTUAL',f(x.m))}${nm('KURANG',f(Math.max(0,x.t-x.m)))}${nm('RATA-RATA / HARI',f(x.m/RUN))}${nm('BUTUH / HARI',f(x.need),x.need>x.m/RUN?'dn':'')}${nm('VS BULAN LALU',gr(x),gk)}</div>`:`<div class="bg" style="margin-bottom:12px"><b>${f(x.m)}</b><span class="${gk}">${gr(x)}</span></div><div class="nm">${nm('LMTD',f(x.l))}${nm('SELISIH',(x.m>x.l?'+':'')+f(x.m-x.l),gk)}${nm('PROYEKSI',f(x.pr))}</div>`}<div class="lb">${T()?'% PROYEKSI':'GROWTH'} PER BRAND, TERENDAH DULU</div>${bs.map(b=>`<div class="bn"><span>${b[0]}</span><div><i style="width:${T()?Math.min(100,b[1].proj):b[1].m/mb*100}%;background:${HX[c(b[1])]}"></i></div><span>${T()?p(b[1].proj):gr(b[1])}</span></div>`).join('')}</div><div class="kk"><button class="kb" data-bk="1">TUTUP</button><button class="kb p" data-rr="1">BUKA RINCIAN REGION</button></div>`;}
function ctl(){const g=(l,a,v,k)=>`<div class="grp"><span class="lb">${l}</span><div class="sg">${a.map(x=>`<button data-${k}="${x}" class="${v===x?'on':''}">${x}</button>`).join('')}</div></div>`,o=[...document.querySelectorAll('#ctl .sg')].map(e=>e.scrollLeft);$('ctl').innerHTML=g('BRAND',BR,S.b,'b')+g('INDIKATOR',IN,S.i,'i');[...document.querySelectorAll('#ctl .sg')].forEach((e,i)=>e.scrollLeft=o[i]||0);}
function semua(){L=data();TT=total(L);ctl();warna();isi();const gn=L.find(x=>x.a==='GROSS NAS');$('kt').textContent=`${T()?'Label: AKTUAL | % CAPAI. Lingkaran merah: tiga proyeksi terendah.':S.hp&&S.i==='OMZET'?'Label: GROWTH.':'Label: AKTUAL | GROWTH.'} Angka nasional sudah termasuk GROSS NAS ${f(gn.m)}, tidak punya letak di peta.`;}
function mode(hp){S.hp=hp;document.body.classList.toggle('hp',hp);document.querySelectorAll('[data-dv]').forEach(b=>b.classList.toggle('on',!!+b.dataset.dv===hp));semua();ukur();S.sel?pilih(S.sel):pulang();}
let tt=0;const toast=s=>{$('toast').textContent=s;$('toast').style.display='block';clearTimeout(tt);tt=setTimeout(()=>$('toast').style.display='none',2600);};
$('pr').innerHTML='<option value="">Semua Region</option>'+Object.keys(PIN).map(k=>`<option>${k}</option>`).join('');$('pr').onchange=e=>{tur(false);pilih(e.target.value||null);};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.dv)mode(!!+d.dv);else if(d.b){S.b=d.b;semua();}else if(d.i){S.i=d.i;semua();}
 else if(d.z){if(d.z==='0'){tur(false);pilih(null);}else zoom(G.r*(d.z==='1'?.8:1.25));}
 else if(d.bk){tur(false);pilih(null);}else if(d.rr)toast('Di DSM membuka halaman rincian region yang sudah ada.');
 else if(b.id==='put'){S.put=!S.put;b.classList.toggle('on',S.put);tDrag=-1e9;}else if(b.id==='tur')tur(!S.tur);
 else if(b.id==='full'){const o=document.body.classList.toggle('fs');b.textContent=o?'TUTUP LAYAR PENUH':'LAYAR PENUH';ukur();}
 else if(d.r){tur(false);pilih(d.r===S.sel?null:d.r);}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(document.body.classList.contains('fs'))$('full').click();else if(S.sel){tur(false);pilih(null);}}});
new ResizeObserver(ukur).observe(box);$('put').classList.toggle('on',S.put);semua();mode(S.hp);requestAnimationFrame(frame);
