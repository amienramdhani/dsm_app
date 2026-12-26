/* ISIAN TETAP DI TEMPAT (26 Des 2026, permintaan Bro Ary: berlaku di semua halaman dan semua isian).
   Beberapa halaman menggambar ulang tabel setiap nilai berubah. Akibatnya isian yang sedang aktif hilang, lalu Tab berikutnya lari ke menu atas.
   Penjaga ini mencatat isian tujuan sebelum nilai berubah, lalu mengembalikan fokus dan posisi scroll ke isian yang sama setelah gambar ulang.
   Tidak melakukan apa pun bila halaman tidak menggambar ulang. */
(function(){
'use strict';
if(window.__dsmIsianTetap)return;window.__dsmIsianTetap=1;
const FOK='input:not([type=hidden]):not([disabled]),select:not([disabled]),textarea:not([disabled]),button:not([disabled]),a[href],summary,[tabindex]:not([tabindex="-1"]),[contenteditable=true]';
const ISI='input:not([type=hidden]),select,textarea,[contenteditable=true]';
const tampak=e=>!!(e.offsetWidth||e.offsetHeight||e.getClientRects().length)&&e.tabIndex>=0;
const ABAI=new Set(['uiR','v7n','ss']); /* penanda yang dipasang skrip setelah gambar */
const kunci=e=>[e.tagName,e.type||'',e.id||'',e.name||'',Object.keys(e.dataset).filter(k=>!ABAI.has(k)).sort().map(k=>k+'='+e.dataset[k]).join('&'),e.tagName==='BUTTON'||e.tagName==='A'?(e.textContent||'').trim().slice(0,40):''].join('|');
const daftar=r=>[...r.querySelectorAll(FOK)].filter(tampak);
const gulung=e=>{const o=[];for(let p=e.parentElement;p&&p!==document.body;p=p.parentElement)if(p.scrollTop||p.scrollLeft)o.push([p,p.className+'|'+p.id,p.scrollTop,p.scrollLeft]);return o};
let C=null,obs=null,habis=0;
/* catat tujuan: elemen t (boleh sama dengan asal) */
function catat(asal,t){
 lepas();if(!asal||!t||!t.isConnected)return;const naik=[];for(let p=t.parentElement;p&&p!==document.documentElement;p=p.parentElement)naik.push(p);
 const k=kunci(t),jejak=naik.map(r=>{const s=daftar(r),same=s.filter(x=>kunci(x)===k);return r===document.body||s.length>1500?null:{r,ke:same.indexOf(t),dari:same.length,i:s.indexOf(t),n:s.length}}).filter(Boolean);
 C={asal,t,k,jejak,g:gulung(t),y:scrollY,isi:t.matches(ISI)};habis=Date.now()+2500;
 obs=new MutationObserver(()=>{if(!C)return;if(Date.now()>habis){lepas();return}if(!C.t.isConnected)pulih()});obs.observe(document.getElementById('app')||document.body,{childList:true,subtree:true});const m=document.getElementById('mask');if(m)obs.observe(m,{childList:true,subtree:true});
 const cek=()=>{if(C&&(!C.t.isConnected||document.activeElement===document.body&&!C.asal.isConnected))pulih()};setTimeout(cek,0);setTimeout(cek,40);setTimeout(cek,160)}
function lepas(){if(obs){obs.disconnect();obs=null}C=null}
function cariUlang(){for(const j of C.jejak){if(!j.r.isConnected)continue;const s=daftar(j.r),same=s.filter(x=>kunci(x)===C.k);
  if(same.length&&j.ke>=0)return same[Math.min(j.ke,same.length-1)];
  if(s.length===j.n&&j.i>=0&&s[j.i]&&s[j.i].tagName===C.t.tagName)return s[j.i]}
 return null}
function pulih(){const a=document.activeElement;if(a&&a!==document.body&&a.isConnected&&a!==C.asal&&a.matches(ISI))return; /* halaman sudah memindahkan fokus sendiri */
 const e=cariUlang();if(!e)return;const c=C;c.t=e;const y=c.y;
 for(const [p,k,st,sl] of c.g){let q=p.isConnected?p:null;if(!q)for(let z=e.parentElement;z;z=z.parentElement)if(z.className+'|'+z.id===k){q=z;break}if(q){if(q.scrollTop!==st)q.scrollTop=st;if(q.scrollLeft!==sl)q.scrollLeft=sl}}
 e.focus({preventScroll:true});if(Math.abs(scrollY-y)>2)window.scrollTo(scrollX,y);
 try{if(e.tagName==='INPUT'&&/^(text|number|tel|search|)$/.test(e.type||''))e.select()}catch(x){}
 dekatkan(e)}
/* geser secukupnya bila isian ketutup kepala tabel, kolom yang menempel, atau tepi layar */
function dekatkan(e){const r=e.getBoundingClientRect();if(!r.height)return;let atas=(document.getElementById('tnBar')?.getBoundingClientRect().bottom||0),bawah=innerHeight-(document.getElementById('mBottom')?.offsetHeight||0);
 if(e.closest('#mask,.modal')){atas=0;bawah=innerHeight}
 if(r.top<atas+4)window.scrollBy(0,r.top-atas-60);else if(r.bottom>bawah-4)window.scrollBy(0,r.bottom-bawah+60)}
document.addEventListener('keydown',e=>{const a=e.target;if(!(a instanceof Element)||!a.matches(ISI)||e.altKey||e.ctrlKey||e.metaKey){if(e.key!=='Shift')lepas();return}
 if(e.key==='Tab'){let r=a.closest('#mask .modal,.modal')||document.getElementById('main')||document.body;const s=daftar(r),i=s.indexOf(a),t=s[i+(e.shiftKey?-1:1)];if(i>=0&&t)catat(a,t);else lepas()}
 else if(e.key==='Enter'&&a.tagName!=='TEXTAREA')catat(a,a);
 else if(e.key!=='Shift')lepas()},true);
/* klik isian lain: nilai isian lama baru dianggap berubah saat fokus pindah, jadi catat isian yang diklik */
document.addEventListener('pointerdown',e=>{const a=document.activeElement,t=e.target instanceof Element&&e.target.closest(ISI);if(a&&t&&t!==a&&a.matches&&a.matches(ISI))catat(a,t);else lepas()},true);
/* pilihan, centang, dan tanggal: fokus tetap di isian yang sama */
document.addEventListener('change',e=>{const a=e.target;if(C||!(a instanceof Element)||!a.matches(ISI))return;if(a===document.activeElement||a.matches('select,[type=checkbox],[type=radio]'))catat(a,a)},true);
})();
/* TAHAN TINGGI HALAMAN (26 Des 2026, permintaan Bro Ary: klik data di halaman yang sama tidak boleh loncat ke atas, berlaku di semua halaman).
   Waktu tabel dimuat ulang, isinya sempat kosong sehingga halaman memendek dan browser menarik layar ke atas. Penjaga lama (ui_rules.js) hanya
   menjaga 0,35 detik, jadi tetap loncat bila server lebih lama dari itu. Di sini tinggi halaman ditahan sejak diklik sampai isi barunya selesai.
   Bila isi baru memang jauh lebih pendek, tahanannya dilepas supaya layar tidak kosong. Perintah scroll dari halaman sendiri tetap berlaku. */
(function(){
'use strict';
if(window.__dsmTahan)return;window.__dsmTahan=1;
const D=document.documentElement,hal=()=>{try{return typeof PAGE!=='undefined'?PAGE:''}catch(e){return ''}};
const NAV='a[href]:not([href^="#"]),nav,#navigation,[data-page],[data-nav],.bnav,.bottomNav,.v7nav,.topnav,.drawer,#drawer,.navTabs,[data-no-keep]';
let jalan=0,ubah=0,H=0,pagar=null,jam=0,mulai=0,kotak=null,gulir=0;
const asli=window.fetch;window.fetch=function(){jalan++;const p=asli.apply(this,arguments),s=()=>{jalan=Math.max(0,jalan-1);ubah=Date.now()};p.then(s,s);return p};
const pasang=h=>{H=h;D.style.minHeight=h?Math.ceil(h)+'px':''};
const lepas=()=>{pasang(0);if(pagar){pagar.disconnect();pagar=null}clearInterval(jam);jam=0;kotak=null};
const ciri=e=>e.tagName+'|'+e.id+'|'+String(e.className);
function cekKotak(akhir){if(!kotak||gulir>mulai)return;let b=kotak.e;if(!b.isConnected){b=[...document.querySelectorAll(kotak.id?'#'+CSS.escape(kotak.id):kotak.tag)].filter(x=>ciri(x)===kotak.c)[kotak.n];if(!b)return;kotak.e=b}
 if(b.scrollTop<kotak.y-40&&b.scrollHeight>b.clientHeight+4)b.scrollTop=kotak.y;if(akhir)kotak=null}
function cek(){const now=Date.now();if(hal()!==mulai_h){lepas();return}cekKotak(false);
 if(now-mulai<500||((jalan||now-ubah<450||memuat())&&now-mulai<25000))return;
 cekKotak(true);clearInterval(jam);jam=0;if(pagar){pagar.disconnect();pagar=null}
 if(!H)return;const m=document.getElementById('main');if(!m)return lepas();let b=0;for(const x of m.children){const r=x.getBoundingClientRect();if(r.height&&getComputedStyle(x).position!=='fixed')b=Math.max(b,r.bottom)}
 if(b>=innerHeight||b<innerHeight*.45)pasang(0)}
const memuat=()=>[...document.querySelectorAll('#main .v6load,#main .v6stale,#main[aria-busy],#main .skeleton,#main .loading')].some(e=>e.offsetHeight);
let mulai_h='';
function tahan(t){const main=document.getElementById('main');if(!main)return;const modal=t.closest('#mask,.modal,.sheet,.v7sheet');
 mulai=ubah=Date.now();mulai_h=hal();kotak=null;
 for(let p=t.parentElement;p&&p!==document.body;p=p.parentElement)if(p.scrollTop>40&&/(auto|scroll)/.test(getComputedStyle(p).overflowY)){const c=ciri(p),s=[...document.querySelectorAll(p.id?'#'+CSS.escape(p.id):p.tagName)].filter(x=>ciri(x)===c);kotak={e:p,y:p.scrollTop,c,id:p.id,tag:p.tagName,n:s.indexOf(p)};break}
 if(!modal&&scrollY>=60)pasang(scrollY+innerHeight);
 if(!H&&!kotak)return;
 if(!pagar){pagar=new MutationObserver(()=>{ubah=Date.now();if(kotak)cekKotak(false)});pagar.observe(modal||main,{childList:true,subtree:true})}
 clearInterval(jam);jam=setInterval(cek,150)}
const boleh=t=>t instanceof Element&&!t.closest(NAV);
document.addEventListener('click',e=>{if(boleh(e.target))tahan(e.target)},true);
document.addEventListener('change',e=>{if(boleh(e.target))tahan(e.target)},true);
for(const n of ['wheel','touchmove'])addEventListener(n,()=>{gulir=Date.now()+1},{passive:true,capture:true});
/* digeser ke atas: tahanan ikut turun, jadi ruang kosong di bawah tidak pernah tersisa */
addEventListener('scroll',()=>{if(!H)return;const b=scrollY+innerHeight;if(b<H-2){if(b<=innerHeight+60)pasang(0);else pasang(b)}},{passive:true});
})();
