import {Scene,PerspectiveCamera,WebGLRenderer,Shape,Path,ExtrudeGeometry,Mesh,MeshLambertMaterial,MeshBasicMaterial,Group,Color,DirectionalLight,HemisphereLight,PlaneGeometry,ShadowMaterial,RingGeometry,Raycaster,Vector2,Vector3,PCFShadowMap,DoubleSide,CanvasTexture,SRGBColorSpace} from 'three';
import GEO from './peta3.json';import TG0 from './tinggi.json';
/* Mesin peta 3D DSM (30 Des 2026). Dipakai assets/peta_region.js, dibundel ke assets/peta/peta3d.js lewat tools/peta3d/bangun.sh.
   window.dsmPeta3d.buat(root, opsi) -> {atur(model), pilih(region), pilihan()}. Tidak menghitung angka apa pun: model dari tabel BRAND PER REGION.
   Batas wilayah: Natural Earth dan geoBoundaries (CC BY 4.0). Ketinggian: NASA. Pustaka: three.js (MIT). */
/* letak pin (bujur, lintang) dan arah label pada posisi awal. Region baru: tambahkan batasnya di peta3.json dan pinnya di sini */
const PIN={'SUMATERA BAG. UTARA':[98.7,3.1,125,-38],'SUMATERA BAG. TENGAH':[101.7,.6,150,-52],'SUMATERA BAG. SELATAN':[104.2,-3.2,-190,70],JABODETABEK:[106.6,-6.35,-150,62],'JAWA BARAT':[107.9,-6.95,-34,98],'JAWA TENGAH':[110.2,-7.2,-15,-92],'JAWA TIMUR':[112.4,-7.65,40,98],KALIMANTAN:[113.4,-1,-45,-125],'SULAWESI UTARA':[124.3,.85,60,-62],'SULAWESI TENGAH':[120.4,-1.2,196,4],'SULAWESI SELATAN':[120,-3.9,175,66]};
const p=v=>v==null||!isFinite(v)?'—':v.toLocaleString('id-ID',{minimumFractionDigits:1,maximumFractionDigits:1})+'%',E=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
function buat(root,opsi={}){
 const $=k=>root.querySelector(`[data-pt="${k}"]`),diam=matchMedia('(prefers-reduced-motion:reduce)').matches,ingat=v=>{try{if(v===undefined)return localStorage.getItem('dsm-peta-putar');localStorage.setItem('dsm-peta-putar',v);}catch(e){}return null;},S={sel:null,gs:true,put:ingat()!=='0',tur:false};/* putar otomatis = bawaan (permintaan Bro Ary 30 Des), pilihan mematikan diingat per perangkat */
 let W=1,H=1;let M={T:false,noo:false,L:'',tg:0,F:v=>String(v),gr:()=>'',rows:[],tot:{m:0,df:0}},L=[],TT=M.tot;
/* ---------- panggung ---------- */
const box=$('pt'),dasar=opsi.dasar||'assets/peta/',scene=new Scene(),cam=new PerspectiveCamera(30,1,1,300);let ren=null;try{ren=new WebGLRenderer({antialias:true,alpha:true});}catch(e){}
const [LO,HI,BO,TO]=TG0.box,TW=TG0.tw,TH=TG0.th,px=x=>x-111,pz=y=>-(y+2.4),TEBAL=.42,NAIK=1.15;
const HB=Uint8Array.from(atob(TG0.b),z=>z.charCodeAt(0)),ting=(lo,la)=>{const x=Math.min(TG0.w-1.001,Math.max(0,(lo-LO)/(HI-LO)*TG0.w-.5)),y=Math.min(TG0.h-1.001,Math.max(0,(TO-la)/(TO-BO)*TG0.h-.5)),i=x|0,j=y|0,u=x-i,v=y-j,q=(a,b)=>HB[b*TG0.w+a];return ((q(i,j)*(1-u)+q(i+1,j)*u)*(1-v)+(q(i,j+1)*(1-u)+q(i+1,j+1)*u)*v)/255*NAIK;};
scene.add(new HemisphereLight(0xffffff,0xd9cfc4,2.2));const sun=new DirectionalLight(0xffffff,1.6);sun.position.set(-14,30,-10);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-26,right:34,top:22,bottom:-22,near:5,far:70});sun.shadow.radius=5;sun.shadow.bias=-.001;scene.add(sun);
const sea=new Mesh(new PlaneGeometry(200,200),new ShadowMaterial({color:0x14304f,opacity:.26}));sea.rotation.x=-Math.PI/2;sea.position.y=-.28;sea.receiveShadow=true;scene.add(sea);
const REG={},ALL=[];
for(const ft of GEO.features){const r=ft.properties.r||'_',q=REG[r]||(ALL.push(REG[r]={k:r,g:new Group(),pol:[],y:0,yt:0,v:{value:0},vt:0,bb:[1e9,-1e9,1e9,-1e9]}),REG[r]);const P=ft.geometry.type==='Polygon'?[ft.geometry.coordinates]:ft.geometry.coordinates;P.forEach(g=>{q.pol.push(g);g[0].forEach(z=>{q.bb=[Math.min(q.bb[0],z[0]),Math.max(q.bb[1],z[0]),Math.min(q.bb[2],z[1]),Math.max(q.bb[3],z[1])];});});}
function pucat(m,u){m.onBeforeCompile=s=>{s.uniforms.uP=u;s.fragmentShader='uniform float uP;\n'+s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight=mix(outgoingLight,vec3(dot(outgoingLight,vec3(.33)))*.35+vec3(.52,.57,.62),uP);\n#include <opaque_fragment>');};return m;}
function bangun(img){ALL.forEach(q=>{const [a,b,s,t]=q.bb,pd=.06,x0=a-pd,x1=b+pd,y0=s-pd,y1=t+pd,sk=TW/(HI-LO),cw=Math.ceil((x1-x0)*sk),ch=Math.ceil((y1-y0)*sk),cv=document.createElement('canvas');cv.width=cw;cv.height=ch;const g=cv.getContext('2d'),X=l=>(l-x0)*sk,Y=l=>(y1-l)*sk;
  g.beginPath();q.pol.forEach(P=>P.forEach(o=>{o.forEach((z,i)=>i?g.lineTo(X(z[0]),Y(z[1])):g.moveTo(X(z[0]),Y(z[1])));g.closePath();}));g.save();g.clip('evenodd');g.drawImage(img,-(x0-LO)*sk,-(TO-y1)*sk);g.lineWidth=3;g.strokeStyle='rgba(226,240,206,.62)';g.stroke();g.restore();
  const tx=new CanvasTexture(cv);tx.colorSpace=SRGBColorSpace;tx.anisotropy=4;const nx=Math.max(8,Math.round((x1-x0)*11)),ny=Math.max(8,Math.round((y1-y0)*11)),pg=new PlaneGeometry(x1-x0,y1-y0,nx,ny);pg.rotateX(-Math.PI/2);const ps=pg.attributes.position,mx=(x0+x1)/2,my=(y0+y1)/2;for(let i=0;i<ps.count;i++){const lo=ps.getX(i)+mx,la=my-ps.getZ(i);ps.setXYZ(i,px(lo),TEBAL+.012+ting(lo,la),pz(la));}
  q.top=new Mesh(pg,pucat(new MeshBasicMaterial({map:tx,alphaTest:.5,side:DoubleSide}),q.v));
  const sh=q.pol.map(P=>{const z=new Shape(P[0].map(v=>new Vector2(px(v[0]),-pz(v[1]))));P.slice(1).forEach(h=>z.holes.push(new Path(h.map(v=>new Vector2(px(v[0]),-pz(v[1]))))));return z;}),eg=new ExtrudeGeometry(sh,{depth:TEBAL,bevelEnabled:false});eg.rotateX(-Math.PI/2);
  q.side=new Mesh(eg,[pucat(new MeshLambertMaterial({color:'#7E9A50'}),q.v),pucat(new MeshLambertMaterial({color:'#7A5B43'}),q.v)]);q.side.castShadow=true;q.side.userData.r=q.k;q.g.add(q.top,q.side);scene.add(q.g);});siap=true;mulaiGerak();if(opsi.siap)opsi.siap();}
let siap=false;const gb=new Image();gb.onload=()=>bangun(gb);gb.onerror=()=>opsi.gagal&&opsi.gagal();gb.src=dasar+'tanah.jpg?v='+(opsi.v||'');
for(const k in PIN){const q=REG[k],z=PIN[k];q.x=px(z[0]);q.z=pz(z[1]);q.top0=TEBAL+ting(z[0],z[1]);q.lebar=Math.max(q.bb[1]-q.bb[0],(q.bb[3]-q.bb[2])*1.5);q.cx=px((q.bb[0]+q.bb[1])/2);q.cz=pz((q.bb[2]+q.bb[3])/2);}
const RG=[0,1,2].map(()=>{const m=new Mesh(new RingGeometry(.84,1,48),new MeshBasicMaterial({color:'#E5362F',transparent:true,side:DoubleSide,depthTest:false}));m.rotation.x=-Math.PI/2;m.renderOrder=3;m.visible=false;scene.add(m);return m;});

/* ---------- kamera ---------- */
const lb=()=>Math.max(1,2.5*H/W),home=()=>({x:6.4,z:.4,r:38.5*lb(),po:.52}),C={x:0,z:0,r:70,po:.12,az:-.7},G={...home(),az:0};let az0=0,tDrag=-1e9,mulai=0;
const pulang=()=>{Object.assign(G,home());G.az=Math.round(G.az/(2*Math.PI))*2*Math.PI;az0=G.az;tDrag=performance.now();};
let mu=1;function kamera(){mu+=((S.sel?1:1+.85*Math.sin(C.az)**2)-mu)*(diam?1:.12);const q=C.r*mu;cam.position.set(C.x+q*Math.sin(C.po)*Math.sin(C.az),q*Math.cos(C.po),C.z+q*Math.sin(C.po)*Math.cos(C.az));cam.lookAt(C.x,.3,C.z);cam.updateMatrixWorld();}
function ukur(){W=box.clientWidth;H=box.clientHeight;if(ren){ren.setPixelRatio(Math.min(2,devicePixelRatio));ren.setSize(W,H,false);}cam.aspect=W/H||1;geser();ukurLb();if(!S.sel&&performance.now()-tDrag>1e5)G.r=home().r;}
let gs=0;function geser(){const w=S.sel?165:0;gs+=(w-gs)*(diam?1:.12);cam.setViewOffset(W,H,gs,0,W,H);cam.updateProjectionMatrix();}

/* ---------- pin dan label ---------- */
const LB={},lbs=$('lbs'),grs=$('grs'),NS='http://www.w3.org/2000/svg';
const LRO=new ResizeObserver(()=>ukurLb());Object.keys(PIN).forEach((k,i)=>{const e=document.createElement('button');e.className='pl0';e.dataset.r=k;lbs.append(e);const l=document.createElementNS(NS,'polyline');grs.append(l);const o=document.createElement('button');o.className='pin';o.dataset.r=k;o.tabIndex=-1;o.setAttribute('aria-label',k);o.innerHTML='<svg width="24" height="32" viewBox="0 0 24 32"><path d="M12 31C10 24 1.5 19 1.5 11.5a10.5 10.5 0 0121 0C22.500 19 14 24 12 31z" fill="#E03A36" stroke="#fff" stroke-width="1.3"/><circle cx="12" cy="11.500" r="4.600" fill="#fff"/></svg>';o.style.setProperty('--d',(700+i*90)+'ms');lbs.append(o);LRO.observe(e);LB[k]={e,l,o,off:true,x:0,y:0,w:90,h:40,i};});
const V=new Vector3();
/* Peta terputar jauh dari depan: label dibagi ke lajur kiri dan kanan, urut dari atas ke bawah sesuai titiknya, supaya garisnya tidak bersilangan. */
let lajur=false;function susun(a){const c=Math.cos(C.az);lajur=!S.sel&&a.length>1&&(lajur?c<.985:c<.97);if(!lajur){a.forEach(([,b])=>{b.sisi=0;b.kx=null;});return;}
 const u=[...a].sort((m,o)=>(m[1].ax+(m[1].sisi||0)*14)-(o[1].ax+(o[1].sisi||0)*14)),n=Math.ceil(u.length/2),x0=Math.min(...a.map(q=>q[1].ax)),x1=Math.max(...a.map(q=>q[1].ax));
 [[u.slice(0,n),-1],[u.slice(n),1]].forEach(([L,sd])=>{L.sort((m,o)=>m[1].ay-o[1].ay);const at=118,bw=H-56;let y=at;L.forEach(([,b])=>{b.sisi=sd;b.kx=sd<0?x0-b.w/2-52:x1+b.w/2+52;b.ky=Math.max(y,b.ay-b.h+10);y=b.ky+b.h+7;});let ls=bw;for(let i=L.length-1;i>=0;i--){const b=L[i][1];b.ky=Math.max(at,Math.min(b.ky,ls-b.h));ls=b.ky-7;}});}
function label(kk){const a=[];for(const k in LB){const b=LB[k],q=REG[k];V.set(q.x,q.top0+q.y,q.z).project(cam);b.ax=(V.x+1)/2*W;b.ay=(1-V.y)/2*H;b.o.style.transform=`translate(${(b.ax-12).toFixed(1)}px,${(b.ay-31).toFixed(1)}px)`;const luar=b.off||b.ax<-6||b.ax>W+6||b.ay<34||b.ay>H+20;b.e.classList.toggle('lr',luar);b.o.classList.toggle('lr',luar);b.l.classList.toggle('lr',luar);if(!luar)a.push([k,b]);}
 susun(a);const ps=Math.min(1,W/1180),done=a.map(([k,b])=>({x:b.ax,y:b.ay-30,w:18,h:28,pin:1,k}));done.push({x:W-26,y:0,w:52,h:118},{x:185,y:H-48,w:380,h:48});
 a.sort((m,o)=>(o[0]===S.sel)-(m[0]===S.sel)||m[1].i-o[1].i);
 for(const [k,b] of a){const z=PIN[k],hw=b.w/2,cx=v=>Math.min(W-hw-4,Math.max(hw+4,v)),cy=v=>Math.min(H-b.h-4,Math.max(4,v)),sl=S.sel===k,kj=lajur&&b.kx!=null,X=cx(kj?b.kx:sl?b.ax:b.ax+z[2]*ps),Y=cy(kj?b.ky:sl?b.ay-b.h-42:b.ay+z[3]*ps-b.h/2);let best=kj?[X,Y]:null,bc=1e9;
  if(!kj)for(let s=0;s<26;s++){const rr=s*9;if(rr>bc)break;for(let u=0;u<(s?14:1);u++){const t=u/14*6.283,xx=cx(X+Math.cos(t)*rr),yy=cy(Y+Math.sin(t)*rr);const d=done.some(d=>Math.abs(d.x-xx)<(d.w+b.w)/2+3&&yy<d.y+d.h+2&&yy+b.h+2>d.y);if(d)continue;const co=Math.hypot(xx-X,yy-Y)+Math.hypot(xx-(b.tx??xx),yy-(b.ty??yy))*.3;if(co<bc){bc=co;best=[xx,yy];}}}
  best=best||[X,Y];b.tx=best[0];b.ty=best[1];done.push({x:best[0],y:best[1],w:b.w,h:b.h});b.x+=(best[0]-b.x)*kk;b.y+=(best[1]-b.y)*kk;b.e.style.transform=`translate(${(b.x-hw).toFixed(1)}px,${b.y.toFixed(1)}px)`;
  const pw=(b.pw||b.w)/2,py=b.y+b.h-(b.ph||26)/2,ki=b.ax<b.x-pw-6,ka=b.ax>b.x+pw+6,at=b.ay<b.y,ex=ki?b.x-pw:ka?b.x+pw:b.x,ey=ki||ka?py:at?b.y:b.y+b.h,mx=ki?ex-12:ka?ex+12:ex;b.l.setAttribute('points',`${ex.toFixed(1)},${ey.toFixed(1)} ${mx.toFixed(1)},${ey.toFixed(1)} ${b.ax.toFixed(1)},${b.ay.toFixed(1)}`);b.l.style.opacity=S.sel&&!sl?0:1;}}
const ukurLb=()=>{for(const k in LB){const b=LB[k];b.w=b.e.offsetWidth||90;b.h=b.e.offsetHeight||44;const q=b.e.querySelector('b');b.pw=q&&q.offsetWidth;b.ph=q&&q.offsetHeight;}};

/* ---------- gerak ---------- */
let tampil=true,lama=0,capN=0,projN=0,mN=0;let jalan=false;const mulaiGerak=()=>{if(!jalan&&tampil&&siap&&ren){jalan=true;lama=performance.now();requestAnimationFrame(frame);}};
 tampil=false;new IntersectionObserver(e=>{const q=e[e.length-1];tampil=mulai?q.isIntersecting:q.intersectionRatio>.35;mulaiGerak();},{threshold:[0,.4]}).observe(box);
function frame(t){if(!tampil||!root.isConnected){jalan=false;return;}requestAnimationFrame(frame);if(!mulai){mulai=t;box.classList.add('siap');}const ds=Math.max(0,t-lama)/1000,dt=Math.min(.05,ds);lama=t;
 if(S.put&&!drag&&t-tDrag>3500&&!S.sel&&!S.tur)G.az+=((az0+Math.sin((t-mulai)/4500)*.2)-G.az)*Math.min(1,dt*1.2);/* goyang pelan kanan-kiri sekitar 11 derajat, penanda peta bisa digerakkan */
 const k=diam?1:1-Math.exp(-dt*3.4);for(const q in C)C[q]+=(G[q]-C[q])*k;
 ALL.forEach((q,i)=>{const u=diam?1:Math.min(1,Math.max(0,(t-mulai-i*70)/900)),ms=(1-Math.pow(1-u,3));q.y+=(q.yt-q.y)*k*1.3;q.v.value+=(q.vt-q.v.value)*k*1.3;q.g.position.y=q.y-(1-ms)*2.2;q.g.scale.y=Math.max(.02,ms);});
 RG.forEach((m,i)=>{const q=m.userData.q;m.visible=!!q&&t-mulai>1700&&(!S.sel||S.sel===q.k);if(!m.visible)return;const u=diam?.5:((t/1900+i*.33)%1);m.position.set(q.x,q.top0+q.y+.05,q.z);m.scale.setScalar(.2+u*1.15);m.material.opacity=(1-u)*.95;});
 const g0=TT.g||0;capN+=((M.T?TT.cap||0:g0)-capN)*k;projN+=((TT.proj||0)-projN)*k;mN+=(TT.m-mN)*k;kepala();geser();kamera();if(ren)ren.render(scene,cam);label(t-mulai<700||diam?1:1-Math.exp(-ds*8));}
function kepala(){const m=Math.abs(TT.m-mN)<Math.max(.5,TT.m*1e-3)?TT.m:mN,h=M.T?`${M.L} <b>${p(capN)}</b> • TIME GONE <b>${p(M.tg)}</b> • PROYEKSI <b>${p(projN)}</b>`:`${M.L} <b>${M.F(m)}</b> • ${M.noo?`<b class="${TT.df<0?'dn':'up'}">${TT.df>0?'+':''}${M.F(TT.df)}</b>`:TT.g==null?'pembanding belum ada':`<b class="${TT.g>=0?'up':'dn'}">${TT.g>=0?'▲':'▼'} ${p(Math.abs(capN))}</b>`} vs bulan lalu`;const e=$('sub');if(e._h!==h){e.innerHTML=h;e._h=h;}}

/* ---------- kendali ---------- */
const ray=new Raycaster();let drag=null,cub=0;const PT=new Map(),cv=ren&&ren.domElement,zoom=v=>{G.r=Math.min(home().r*1.2,Math.max(12,v));tDrag=performance.now();},jarak=()=>{const [a,b]=[...PT.values()];return Math.max(20,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY));};
if(cv){ren.shadowMap.enabled=true;ren.shadowMap.type=PCFShadowMap;box.prepend(cv);
 cv.addEventListener('pointerdown',e=>{PT.set(e.pointerId,e);try{cv.setPointerCapture(e.pointerId);}catch(_){}drag={x:e.clientX,y:e.clientY,g:0};cv.classList.add('g');if(PT.size===2)cub=jarak();});
 cv.addEventListener('pointermove',e=>{if(!PT.has(e.pointerId))return;PT.set(e.pointerId,e);if(PT.size===2){const j=jarak();zoom(G.r*cub/j);cub=j;drag.g=99;return;}const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;drag.g+=Math.abs(dx)+Math.abs(dy);if(drag.g<5)return;if(S.tur)tur(false);if(S.gs!==!!(e.buttons&2||e.shiftKey)){const u=G.r*2*Math.tan(Math.PI/12)/H,c1=Math.cos(C.az),s1=Math.sin(C.az);G.x+=(-dx*c1-dy*s1)*u;G.z+=(dx*s1-dy*c1)*u;G.x=Math.min(30,Math.max(-17,G.x));G.z=Math.min(9,Math.max(-9,G.z));tDrag=performance.now();return;}G.az-=dx*.0075;az0=G.az;if(e.pointerType==='mouse')G.po=Math.min(1.3,Math.max(.08,G.po-dy*.005));tDrag=performance.now();});
 const up=e=>{if(!PT.delete(e.pointerId))return;if(PT.size){const z=[...PT.values()][0];drag={x:z.clientX,y:z.clientY,g:99};return;}if(drag&&drag.g<5&&e.type==='pointerup'&&e.button===0)klik(e);drag=null;cv.classList.remove('g');};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 /* zoom dengan scroll: hanya bila kursor memang sedang di peta, supaya menggeser halaman melewati peta tidak ikut men-zoom */
 let gerak=false,akhir=0;box.addEventListener('pointermove',()=>{if(performance.now()-akhir>250)gerak=true;});box.addEventListener('pointerleave',()=>{gerak=false;});addEventListener('wheel',e=>{if(!gerak||!box.contains(e.target))akhir=performance.now();},{passive:true,capture:true});
 box.addEventListener('wheel',e=>{const penuh=root.classList.contains('penuh');if(!gerak&&!penuh&&!e.ctrlKey)return;const mx=home().r*1.2;if(e.deltaY>0&&G.r>=mx-.01&&!penuh&&!e.ctrlKey)return;e.preventDefault();const f=Math.exp(Math.max(-60,Math.min(60,e.deltaY))*.0022),r0=G.r;zoom(G.r*f);const k=1-G.r/r0,b=cv.getBoundingClientRect();ray.setFromCamera(new Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),cam);const o=ray.ray.origin,d=ray.ray.direction,t=-o.y/d.y;if(t>0){const h=home();if(k>0){G.x+=(o.x+d.x*t-G.x)*k;G.z+=(o.z+d.z*t-G.z)*k;}else if(!S.sel){const u=Math.min(1,Math.max(0,(G.r-r0)/(h.r-r0||1)));G.x+=(h.x-G.x)*u;G.z+=(h.z-G.z)*u;}}},{passive:false});
 cv.addEventListener('contextmenu',e=>e.preventDefault());
}else{box.classList.add('no3d');}
function klik(e){const b=cv.getBoundingClientRect();ray.setFromCamera(new Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),cam);const h=ray.intersectObjects(ALL.map(q=>q.side))[0],k=h&&h.object.userData.r;if(S.tur)tur(false);pilih(k&&REG[k].ada&&k!==S.sel?k:null);}
function pilih(k){S.sel=k;const q=REG[k];if(q){G.x=q.cx;G.z=q.cz;G.r=11+q.lebar*1.5;G.po=.66;}else pulang();sorot();isi();}
let tm=0;function tur(on){S.tur=on;clearTimeout(tm);if(!$('tur'))return;$('tur').classList.toggle('on',on);$('tur').textContent=on?'HENTIKAN TUR':'TUR REGION';if(!on)return;const U=urut();let i=0;(function maju(){if(!S.tur)return;if(i>=U.length){tur(false);pilih(null);return;}pilih(U[i++].a);tm=setTimeout(function nx(){if(!root.isConnected||!tampil){tur(false);return;}maju();},3800);})();}

/* ---------- isi ---------- */
 const ADA=k=>!!REG[k]&&k!=='_'&&!!LB[k],urut=()=>L.filter(x=>ADA(x.a)).sort((a,b)=>M.T?(a.proj??1e9)-(b.proj??1e9):M.noo?a.df-b.df:(a.g??1e9)-(b.g??1e9));
 function sorot(){const isi0=new Set(L.map(x=>x.a));ALL.forEach(q=>{const on=S.sel===q.k,ada=ADA(q.k)&&isi0.has(q.k);q.ada=ada;q.yt=on?.75:0;q.vt=!ada?.84:S.sel&&!on?.8:0;});for(const k in LB){const b=LB[k];b.off=!isi0.has(k);b.e.classList.toggle('on',S.sel===k);for(const z of [b.e,b.o]){z.classList.toggle('rd',!!S.sel&&S.sel!==k);z.tabIndex=b.off||z===b.o?-1:0;}}ukurLb();}
 function warna(){L.forEach(x=>{const b=LB[x.a];if(b)b.e.innerHTML=`<span>${E(x.a)}</span><b>${M.F(x.m)}<i></i>${M.T?x.cap==null?'—':p(x.cap):M.gr(x)}</b>`;});const low=M.T?urut().filter(x=>x.proj!=null&&x.proj<100).slice(0,3):[];RG.forEach((m,i)=>m.userData.q=low[i]?REG[low[i].a]:null);sorot();}
 function isi(){root.classList.toggle('ada',!!S.sel);if(opsi.pilih)opsi.pilih(S.sel);}
 root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!root.contains(b))return;const a=b.dataset.pt;
  if(a==='put'){S.put=!S.put;ingat(S.put?'1':'0');b.classList.toggle('on',S.put);tDrag=-1e9;}else if(a==='tur')tur(!S.tur);else if(a==='gsr'){S.gs=!S.gs;b.classList.toggle('on',!S.gs);box.classList.toggle('gs',S.gs);}
  else if(a==='z+')zoom(G.r*.8);else if(a==='z-')zoom(G.r*1.25);else if(a==='z0'||a==='tutup'){tur(false);pilih(null);}
  else if(b.dataset.r){tur(false);pilih(b.dataset.r===S.sel?null:b.dataset.r);}});
 document.addEventListener('keydown',e=>{if(!root.isConnected||!tampil)return;const pn=root.classList.contains('penuh'),ar={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
  if(ar&&(box.matches(':hover')||pn)&&!/SELECT|INPUT|TEXTAREA/.test(e.target.tagName)){e.preventDefault();const u=G.r*.07,c1=Math.cos(C.az),s1=Math.sin(C.az);G.x=Math.min(30,Math.max(-17,G.x+(ar[0]*c1+ar[1]*s1)*u));G.z=Math.min(9,Math.max(-9,G.z+(-ar[0]*s1+ar[1]*c1)*u));tDrag=performance.now();return;}
  if(e.key==='Escape'&&!/SELECT|INPUT/.test(e.target.tagName)){if(pn)opsi.keluar&&opsi.keluar();else if(S.sel&&box.matches(':hover')){tur(false);pilih(null);}}});
 new ResizeObserver(ukur).observe(box);{const b=$('put');if(b)b.classList.toggle('on',S.put);}pulang();
 return {gl:!!ren,ada:k=>ADA(k),atur(m){M=m;L=m.rows;TT=m.tot;if(S.sel&&!L.some(x=>x.a===S.sel)){tur(false);S.sel=null;pulang();}warna();isi();ukur();if(!ren&&opsi.siap)opsi.siap();},pilih(k){tur(false);pilih(k&&ADA(k)?k:null);},pilihan:()=>S.sel};
}
window.dsmPeta3d={buat,region:Object.keys(PIN)};
