/* HP RASA APLIKASI + TOMBOL KEMBALI (1 Jan 2027, mockup doc/mockup/2027-01-01/dsm-hp-rasa-aplikasi-v1.html dan dsm-navbar-geser-v1.html)
   1. Tombol kembali. HP: 1x = menu sebelumnya, 2x cepat di menu mana pun = tulisan, sekali lagi = tertutup; panel terbuka ditutup dulu. Desktop: kembali/maju browser mengikuti menu.
   2. Panel bawah ikut jari.  3. Penanda navbar geser lentur.  4. Tab diusap; yang bergerak tampilannya dulu, datanya menyusul.
   Pindah menu dan posisi terakhir ada di dsmTr (assets/dsm.js). */
(function(){
'use strict';
var $=function(i){return document.getElementById(i);},EZ='cubic-bezier(.32,.72,0,1)';
var diam=function(){return matchMedia('(prefers-reduced-motion:reduce)').matches;};
var hp=function(){try{return isMobile();}catch(e){return false;}},buka=function(){var a=$('app');try{return !!(a&&!a.hidden&&REPORT&&titles[PAGE]);}catch(e){return false;}};
var tampak=function(e){if(!e||!e.isConnected)return false;var r=e.getBoundingClientRect(),c=getComputedStyle(e);return r.width>0&&r.height>0&&c.visibility!=='hidden'&&c.display!=='none'&&+c.opacity>.05;};

/* ================= 1. TOMBOL KEMBALI ================= */
var S=[],cur=0,maks=0,siap=false,tunggu=0,keluar=false,tK=0,akhir=-9e9,KEY='dsm-hp-menu';
var A=window.dsmHp={mundur:false,aktif:function(){return siap&&hp();},catat:catat,menu:function(){return S.slice();}};
function simpan(){try{sessionStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
function st(i){return {dsmI:i,dsmP:i<0?'':S[i]||PAGE};}
function tulis(f,i){try{history[f](st(i),'','#'+(S[S.length-1]||PAGE));}catch(e){}}
function mulai(){if(siap||!hp()||!buka())return;var h=history.state,s=[];try{s=JSON.parse(sessionStorage.getItem(KEY)||'[]');}catch(e){}
 siap=true;
 if(h&&h.dsmI>=0&&s.length-1===h.dsmI&&s[s.length-1]===PAGE){S=s;cur=maks=h.dsmI;}
 else{S=PAGE==='beranda'?['beranda']:['beranda',PAGE];if(h&&h.dsmI>=0)cur=maks=h.dsmI;else{cur=maks=-1;tulis('replaceState',-1);}}
 simpan();sync();}
/* samakan posisi riwayat browser dengan daftar menu S; entri paling bawah (-1) = pintu keluar */
function sync(){if(!siap||tunggu)return;var t=keluar?-1:S.length-1;
 if(cur>t)ke(t-cur);
 else if(cur<t){if(maks>cur)ke(Math.min(t,maks)-cur);else{cur++;maks=cur;try{history.pushState(st(cur),'','#'+S[cur]);}catch(e){return;}sync();}}
 else tulis('replaceState',cur);}
function ke(d){tunggu=setTimeout(function(){tunggu=0;var h=history.state;if(h&&h.dsmI!=null)cur=h.dsmI;sync();},700);history.go(d);}
function catat(page){
 if(!hp()){/* desktop: satu entri per perpindahan menu */
  var h=history.state;if(h&&h.dsmP===page&&location.hash.slice(1)===page)return true;
  var f=function(){try{history.pushState({dsmP:page},'','#'+page);}catch(e){}};if(window.dsmMundurPopup)antre=f;else f();return true;}
 mulai();if(!siap)return false;
 if(keluar){keluar=false;clearTimeout(tK);tulisan(false);}
 if(page==='beranda')S=['beranda'];else if(S[S.length-1]!==page){S=S.filter(function(x){return x!==page;});S.push(page);}
 simpan();sync();return true;}
var antre=null;
function tulisan(on){var e=$('hpKeluar');if(!on){if(e)e.classList.remove('on');return;}if(!e){e=document.createElement('div');e.id='hpKeluar';e.setAttribute('role','status');document.body.appendChild(e);}e.textContent='Tekan kembali sekali lagi untuk menutup';void e.offsetWidth;e.classList.add('on');}
addEventListener('popstate',function(e){var s=e.state||{},n=s.dsmI;
 if(!hp()){if(window.dsmMundurPopup){window.dsmMundurPopup=false;var f=antre;antre=null;if(f)f();return;}if(s.dsmP&&buka()&&s.dsmP!==PAGE&&titles[s.dsmP]){var m0=$('mask');if(m0&&m0.classList.contains('on'))closeModal(true);navigateTo(s.dsmP);}return;}
 if(!siap||n==null)return;
 if(tunggu){clearTimeout(tunggu);tunggu=0;cur=n;sync();return;}
 if(n===cur)return;var mundur=n<cur;cur=n;
 /* alamat disamakan dulu supaya pendengar hashchange tidak ikut memindah menu */
 try{history.replaceState(s,'','#'+PAGE);}catch(x){}
 if(!mundur||!buka()){sync();return;}
 if(tutupLapis()){sync();return;}
 var w=performance.now();
 if(n<0||w-akhir<1000){keluar=true;akhir=-9e9;tulisan(true);clearTimeout(tK);tK=setTimeout(function(){keluar=false;tulisan(false);sync();},2000);sync();return;}
 akhir=w;S.length=Math.max(1,n+1);simpan();A.mundur=true;try{navigateTo(S[S.length-1]);}finally{A.mundur=false;}
 if(PAGE!==S[S.length-1])sync();});
/* entri riwayat hanya dibuat saat ada sentuhan: Chrome melewati entri yang dibuat tanpa sentuhan */
addEventListener('click',function(){if(!siap)mulai();},true);
function awalDesktop(){if(hp()||!buka())return;var h=history.state;if(!h||!h.dsmP)try{history.replaceState({dsmP:PAGE},'',location.hash||'#'+PAGE);}catch(e){}}
var tA=setInterval(function(){if(buka()){clearInterval(tA);awalDesktop();}},400);

/* ================= LAPISAN (panel, popup, laci) ================= */
var klikLuar=function(r){r.click();};
/* [latar, panel yang bisa ditarik, cara menutup] */
var LAP=[
 ['.dcfOv','',function(r){r.querySelector('.n').click();}],
 ['.ppOv','.ppSheet',klikLuar],['.rcOv','',klikLuar],['.rdOv','',klikLuar],['.dosOv','',function(r){r.close?r.close():r.click();}],['.lvOv','',klikLuar],
 ['#scpSheet','.scpP',klikLuar],['.dtdSheetOv','.dtdSheet',klikLuar],['#txcOv','',function(r){r.dispatchEvent(new MouseEvent('mousedown',{bubbles:true}));}],
 ['.v6sheetWrap.on','.v6sheet',function(r){r.querySelector('.v6sheetClose').click();}],['#v6SheetBk.on','.arSheet',function(){v6SheetClose();}],
 ['#v12Sheet','.v12Sh',klikLuar],['#dsOv.on','.dsSheet',klikLuar],['#uiBgSheet','.uiBox',klikLuar],['.dsmCatSheet','.dsmCatBox',klikLuar],
 ['#tvSheet.on','',function(){var b=$('tvSheetBg');if(b)b.click();}],
 ['.brgOv','.b-sh,.brgDlg,:scope>*',function(r){r.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}));}],
 ['#mask.on','.modal',function(){closeModal();}],
 ['.v7sheet.v7open','',function(){var d=document.querySelector('.v7dim');if(d)d.click();}],
 ['#mobileMore','',function(r){r.querySelector('.mmDim').click();}]];
var SENDIRI={'#tvSheet.on':1,'.v7sheet.v7open':1};/* latarnya elemen lain, panelnya akar itu sendiri */
function lapis(){for(var i=0;i<LAP.length;i++){var q=document.querySelectorAll(LAP[i][0]);for(var j=q.length-1;j>=0;j--)if(tampak(q[j]))return {r:q[j],l:LAP[i],p:SENDIRI[LAP[i][0]]?q[j]:LAP[i][1]?q[j].querySelector(LAP[i][1]):null};}
 return null;}
function tutupLapis(){var x=lapis();if(x){x.l[2](x.r);return true;}
 var b=PAGE==='admin'&&document.querySelector('#view [data-balik]');if(b&&tampak(b)){b.click();return true;}return false;}

/* ================= 2. PANEL IKUT JARI ================= */
var T=null,pasang=false;
function bisaTarik(p){if(!p)return false;var r=p.getBoundingClientRect();return r.bottom>=innerHeight-3&&r.width>=innerWidth*.92&&r.top>24;}
function tStart(e){T=null;if(e.touches.length!==1||!hp())return;var x=lapis();if(!x||!x.p||!x.p.contains(e.target)||!bisaTarik(x.p))return;
 if(e.target.closest('input,textarea,select,canvas,[contenteditable]'))return;
 for(var n=e.target;n&&n!==x.p.parentNode;n=n.parentElement)if(n.scrollTop>0)return;
 T={x:x,p:x.p,x0:e.touches[0].clientX,y0:e.touches[0].clientY,t:performance.now(),d:0,g:false};}
function tMove(e){if(!T)return;var t=e.touches[0],dy=t.clientY-T.y0,dx=t.clientX-T.x0;
 if(!T.g){if(Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)||dy<-6){T=null;return;}if(dy<8)return;T.g=true;T.y0=t.clientY;T.t=performance.now();dy=0;}
 if(e.cancelable)e.preventDefault();T.d=Math.max(0,dy);T.p.style.setProperty('transition','none','important');T.p.style.setProperty('animation','none','important');T.p.style.setProperty('transform','translateY('+T.d+'px)','important');}
function tEnd(){var g=T;T=null;if(!g||!g.g)return;var p=g.p,H=p.offsetHeight||1,bersih=function(){['transition','animation','transform'].forEach(function(k){p.style.removeProperty(k);});};
 var go=g.d>H*.3||(g.d>24&&g.d/(performance.now()-g.t)>.6),a=diam()||!p.animate?null:p.animate([{transform:'translateY('+g.d+'px)'},{transform:go?'translateY('+(H+20)+'px)':'none'}],{duration:go?200:260,easing:EZ,fill:'forwards'});
 var habis=function(){if(go){p.style.setProperty('transform','translateY('+(H+20)+'px)','important');p.style.setProperty('visibility','hidden','important');try{g.x.l[2](g.x.r);}catch(e){}
   setTimeout(function(){if(a)a.cancel();bersih();p.style.removeProperty('visibility');},320);}else{bersih();if(a)a.cancel();}};
 if(a)a.finished.then(habis,habis);else habis();}
/* pendengar yang bisa menahan gulir hanya dipasang selama ada panel terbuka, supaya gulir halaman biasa tetap ringan */
function atur(){var x=hp()?lapis():null,on=!!(x&&x.p);if(on===pasang)return;pasang=on;var f=on?'addEventListener':'removeEventListener';
 document[f]('touchstart',tStart,{passive:true});document[f]('touchmove',tMove,{passive:false});document[f]('touchend',tEnd);document[f]('touchcancel',tEnd);}
addEventListener('click',function(){if(hp()){setTimeout(atur,60);setTimeout(atur,450);setTimeout(atur,1500);}},true);

/* ================= 3. NAVBAR GESER LENTUR ================= */
var N=null,K=null,G=null,aktifNav=null;
function navSiap(){var nv=$('mBottom');if(!nv)return setTimeout(navSiap,300);N=nv;K=document.createElement('span');K.className='hpKt';K.setAttribute('aria-hidden','true');K.innerHTML='<i></i><i></i><i></i>';G=document.createElement('span');G.className='hpGr';G.setAttribute('aria-hidden','true');nv.prepend(K,G);
 new MutationObserver(function(){nav(true);}).observe(nv,{subtree:true,attributes:true,attributeFilter:['class']});
 if(window.ResizeObserver)new ResizeObserver(function(){nav(false);}).observe(nv);new MutationObserver(function(){nav(false);}).observe(nv,{childList:true});nav(false);}
var lama=null;
function nav(gerak){if(!N||!hp())return;var b=N.querySelector('button.on'),s=b&&b.querySelector('svg');if(!s||!N.offsetWidth)return;if(gerak&&b===aktifNav)return;
 var n=N.getBoundingClientRect(),r=s.getBoundingClientRect(),q={x:r.left-n.left,w:r.width,y:r.top-n.top,h:r.height};if(!r.width)return;var dari=lama&&aktifNav&&aktifNav!==b?kini(n):null;aktifNav=b;N.classList.add('hpNav');
 K.style.top=q.y+'px';K.style.height=q.h+'px';var I=K.children,l=Math.min(24,q.w/2);
 var P=function(a,w){return ['translateX('+a+'px)','translateX('+(a+w-l)+'px)','translateX('+(a+l-1)+'px) scaleX('+Math.max(0,(w-2*l+2)/100)+')'];},GP=function(a,w){return 'translateX('+a+'px) scaleX('+w/28+')';};
 var z=P(q.x,q.w),gx=q.x+q.w/2-14;[0,1,2].forEach(function(i){I[i].style.width=(i===2?100:l)+'px';I[i].style.transform=z[i];});G.style.transform=GP(gx,28);lama=q;
 K.getAnimations({subtree:true}).concat(G.getAnimations()).forEach(function(a){a.cancel();});
 if(!gerak||!dari||diam()||!K.animate)return;
 var a0=P(dari.x,dari.w),x1=Math.min(dari.x,q.x),x2=Math.max(dari.x+dari.w,q.x+q.w),t1=P(x1,x2-x1),o={duration:380,easing:'ease-in-out'};
 [0,1,2].forEach(function(i){I[i].animate([{transform:a0[i]},{transform:t1[i],offset:.45},{transform:z[i]}],o);});
 var g1=Math.min(dari.g,gx),g2=Math.max(dari.g+dari.gw,gx+28);G.animate([{transform:GP(dari.g,dari.gw)},{transform:GP(g1,g2-g1),offset:.45},{transform:GP(gx,28)}],o);}
function kini(n){var a=K.children[0].getBoundingClientRect(),b=K.children[1].getBoundingClientRect(),g=G.getBoundingClientRect();return {x:a.left-n.left,w:b.right-a.left,g:g.left-n.left,gw:g.width||28};}
navSiap();

/* ================= 4. USAP TAB ================= */
var LEWAT={admin:1,ai:1},OV=null,U=null,jalan=false,asli=false,cadang=new Map(),nomor=0;
function strip(){var m=$('main');if(!m||!buka()||LEWAT[PAGE]||window.dsmTrHold)return null;var t=PAGE==='beranda'?m.querySelector('#view .v7btabs,#view .tmsTb'):PAGE==='customer'?m.querySelector('.dla-h .dsSeg'):m.querySelector('.phBan .tpIn');return t&&t.offsetParent?t:null;}
function tombol(t){return [].filter.call(t.children,function(c){return c.tagName==='BUTTON'&&!c.hidden&&c.offsetParent;});}
function idx(b){for(var i=0;i<b.length;i++)if(b[i].classList.contains('on')||b[i].getAttribute('aria-selected')==='true')return i;return -1;}
/* bagian yang ikut bergeser: isi halaman di bawah baris tab */
function isi(t){var v=$('view');if(!v)return [];if(!v.contains(t))return [v];t=t.closest('.tmsH')||t;var o=[];for(var n=t.nextElementSibling;n;n=n.nextElementSibling)o.push(n);return o;}
function atasLayar(){var b=document.querySelector('#app>.topbar');if(!b)return 0;var p=getComputedStyle(b).position;return /sticky|fixed/.test(p)?b.getBoundingClientRect().bottom:0;}
function kunci(j){var b=strip();b=b&&tombol(b)[j];return PAGE+'|'+(b?b.textContent.replace(/[\d.,\s]+/g,' ').trim():j);}
function lapisan(j,t){/* halaman tab tujuan: salinan terakhir bila ada, selain itu kerangka */
 var m=$('main'),e=isi(t),o=m.cloneNode(false),v=document.createElement('div'),c=cadang.get(kunci(j));o.removeAttribute('style');o.className=m.className.replace(/\b(trNew|trRun|v12pt|dsmHeroOn)\b/g,'')+' trOld trPv hpTb';o.inert=true;o.setAttribute('aria-hidden','true');v.id='view';
 var siap=window.dsmTabIsi&&window.dsmTabIsi(t,j);/* halaman yang datanya sudah lengkap memberi isi tab langsung, tanpa kerangka */if(siap)v.appendChild(siap);else if(c&&c.rep===REPORT)v.appendChild(c.n.cloneNode(true));else v.innerHTML=window.dsmKerangka?window.dsmKerangka.badan():'';o.appendChild(v);m.after(o);
 var r0=e.filter(function(x){return x.offsetHeight;})[0]||e[0]||$('view'),r=r0.getBoundingClientRect(),vr=$('view').getBoundingClientRect(),sb=t.getBoundingClientRect().bottom,set=function(k,x){o.style.setProperty(k,x+'px','important');};
 set('top',0);set('left',0);set('padding',0);var q=o.getBoundingClientRect(),y=Math.max(r.top,sb+6);set('top',y-q.top);set('left',vr.left-q.left);set('width',vr.width);
 o.style.setProperty('max-height',Math.max(300,innerHeight-y)+'px','important');return o;}
function salin(t){/* simpan tampilan tab yang ditinggalkan; halaman yang sangat panjang dilewati supaya tetap ringan */
 var b=tombol(t),i=idx(b),e=isi(t),n=0;if(i<0||e.some(function(x){n+=x.getElementsByTagName('*').length;return x.querySelector('.v6load,.krk,canvas,iframe,video');})||n>2500||!n)return;
 var p=document.createDocumentFragment(),w=e[0]===$('view')?p:$('view').contains(e[0].parentNode)&&e[0].parentNode!==$('view')?p.appendChild(e[0].parentNode.cloneNode(false)):p;
 (e[0]===$('view')?[].slice.call(e[0].children):e).forEach(function(x){w.appendChild(x.cloneNode(true));});
 cadang.forEach(function(v,k){if(v.rep!==REPORT)cadang.delete(k);});cadang.delete(kunci(i));cadang.set(kunci(i),{n:p,rep:REPORT});while(cadang.size>6)cadang.delete(cadang.keys().next().value);}
function garis(t,b,i){/* penanda tab yang ikut bergeser, hanya ada selama gerakan */
 var u=document.createElement('span');u.className='hpU';u.setAttribute('aria-hidden','true');if(getComputedStyle(t).position==='static')t.classList.add('hpRel');t.appendChild(u);t.classList.add('hpJalan');return u;}
function ukur(b,i){return {x:b[i].offsetLeft,w:b[i].offsetWidth};}
function letak(g,f){var a=Math.max(0,Math.min(g.b.length-1,Math.floor(f))),c=Math.min(g.b.length-1,a+1),k=Math.max(0,Math.min(1,f-a)),p=ukur(g.b,a),q=ukur(g.b,c);return {x:p.x+(q.x-p.x)*k,w:p.w+(q.w-p.w)*k};}
function siapkan(i,j,t,b){/* i = tab sekarang, j = tujuan */
 var g={t:t,b:b,i:i,j:j,s:j>i?1:-1,W:innerWidth,e:OV?[OV.o]:isi(t)};document.documentElement.classList.add('hpGeser');g.u=garis(t,b,i);g.o=j>=0&&j<b.length?lapisan(j,t):null;if(g.o)g.o.style.zIndex=OV?3:2;geserKe(g,0);return g;}
function geserKe(g,dx){g.dx=dx;g.e.forEach(function(x){x.style.setProperty('transform','translateX('+dx+'px)','important');});if(g.o)g.o.style.setProperty('transform','translateX('+(dx+g.s*g.W)+'px)','important');
 var p=letak(g,g.i-dx/g.W*(Math.abs(g.j-g.i)||1));g.u.style.transform='translateX('+p.x+'px)';g.u.style.width=p.w+'px';}
function bersih(g){document.documentElement.classList.remove('hpGeser');g.e.forEach(function(x){x.style.removeProperty('transform');});if(g.u)g.u.remove();g.t.classList.remove('hpJalan','hpRel');}
function animasi(g,ke){var d=diam()?0:Math.max(140,Math.min(260,Math.abs(ke-g.dx)/g.W*300)),L=g.e.map(function(x){return [x,g.dx,ke];});if(g.o)L.push([g.o,g.dx+g.s*g.W,ke+g.s*g.W]);
 var p0=letak(g,g.i-g.dx/g.W*(Math.abs(g.j-g.i)||1)),p1=letak(g,ke?g.j:g.i),A1=L.map(function(l){return l[0].animate([{transform:'translateX('+l[1]+'px)'},{transform:'translateX('+l[2]+'px)'}],{duration:d,easing:EZ,fill:'forwards'});});
 A1.push(g.u.animate([{transform:'translateX('+p0.x+'px)',width:p0.w+'px'},{transform:'translateX('+p1.x+'px)',width:p1.w+'px'}],{duration:d,easing:EZ,fill:'forwards'}));
 var r=g.b[g.j];if(ke&&r&&g.t.scrollWidth>g.t.clientWidth+2)g.t.scrollTo({left:r.offsetLeft-(g.t.clientWidth-r.offsetWidth)/2,behavior:'smooth'});
 return Promise.all(A1.map(function(a){return a.finished;})).catch(function(){}).then(function(){return A1;});}
function batal(g){jalan=true;animasi(g,0).then(function(A1){if(g.o)g.o.remove();bersih(g);A1.forEach(function(a){a.cancel();});jalan=false;});}
function jadi(g){jalan=true;var no=++nomor;animasi(g,-g.s*g.W).then(function(A1){
  if(!g.t.isConnected||window.dsmTrHold){if(g.o)g.o.remove();lepasOv();bersih(g);A1.forEach(function(a){a.cancel();});jalan=false;return;}
  if(!OV)salin(g.t);/* halaman yang sudah digulir: tab baru mulai dari atas, tepat di bawah baris tab */
  var e0=isi(g.t).filter(function(x){return x.offsetHeight;})[0]||$('view');g.o.style.setProperty('transform','none','important');
  var sb=g.t.getBoundingClientRect().bottom,sel=g.o.getBoundingClientRect().top-e0.getBoundingClientRect().top;
  if(OV)OV.o.remove();OV={o:g.o,j:g.j,no:no,p:PAGE,n:g.b[g.j]};
  var v=$('view'),tahan=v.offsetHeight;v.style.minHeight=tahan+'px';v.style.visibility='hidden';
  if(sel>1){window.scrollBy(0,-sel);var k=e0.getBoundingClientRect().top-g.o.getBoundingClientRect().top;g.o.style.setProperty('top',parseFloat(g.o.style.top)+k+'px','important');}
  asli=true;try{g.b[g.j].click();}finally{asli=false;}bersih(g);A1.forEach(function(a){a.cancel();});jalan=false;tungguIsi(no,performance.now());});}
function lepasOv(){if(OV){OV.o.remove();OV=null;}var v=$('view');if(v){v.style.removeProperty('min-height');v.style.removeProperty('visibility');}}
/* tampilan pengganti dilepas begitu isi tab yang asli siap */
function tungguIsi(no,t0){if(!OV||OV.no!==no)return;var w=performance.now()-t0,t=PAGE===OV.p&&!window.dsmTrHold?strip():null,b=t?tombol(t):[],pas=t&&idx(b)===OV.j,v=$('view');if(v&&PAGE===OV.p&&!window.dsmTrHold&&v.style.visibility!=='hidden')v.style.visibility='hidden';/* halaman menggambar ulang dirinya: isi barunya tetap ditutup kerangka */if(pas&&!OV.pas)OV.pas=performance.now();
 if(window.dsmTrHold||PAGE!==OV.p||(w>90&&pas&&v&&!v.querySelector('.v6load'))||(OV.pas&&performance.now()-OV.pas>1500)||w>8000){if(jalan)return setTimeout(function(){tungguIsi(no,t0);},60);lepasOv();return;}
 setTimeout(function(){tungguIsi(no,t0);},50);}
function sekarang(b){return OV&&OV.p===PAGE?OV.j:idx(b);}
/* ketuk tab */
document.addEventListener('click',function(e){if(asli||!hp()||diam())return;var b=e.target.closest&&e.target.closest('button'),t=b&&strip();if(!t||b.parentNode!==t)return;var B=tombol(t),j=B.indexOf(b),i=sekarang(B);if(j<0||i<0)return;
 if(j===i&&!OV)return;e.preventDefault();e.stopImmediatePropagation();if(jalan||j===i)return;U=null;jadi(siapkan(i,j,t,B));},true);
/* usap */
function bebas(e){if(e.closest('input,textarea,select,canvas,[contenteditable],[data-no-swipe],.leaflet-container'))return false;for(var n=e;n&&n.id!=='view'&&n.id!=='main'&&n!==document.body;n=n.parentElement){if(n.scrollWidth>n.clientWidth+4&&/auto|scroll/.test(getComputedStyle(n).overflowX))return false;}return true;}
document.addEventListener('pointerdown',function(e){U=null;if(e.pointerType==='mouse'||!e.isPrimary||jalan||!hp()||diam()||e.clientX<22||e.clientX>innerWidth-22)return;var m=$('main');if(!m)return;
 var diOv=OV&&e.clientY>OV.o.getBoundingClientRect().top;if(!diOv&&!($('view')&&$('view').contains(e.target)))return;var t=strip();if(!t||t.contains(e.target)||lapis())return;if(t.getBoundingClientRect().bottom<atasLayar()+20)return;/* baris tab tidak kelihatan: jangan pindah tab diam-diam */if(!diOv&&!bebas(e.target))return;
 var b=tombol(t),i=sekarang(b);if(i<0||b.length<2)return;U={x:e.clientX,y:e.clientY,w:performance.now(),t:t,b:b,i:i,g:null,id:e.pointerId};},{passive:true});
document.addEventListener('pointermove',function(e){var u=U;if(!u||e.pointerId!==u.id)return;var dx=e.clientX-u.x,dy=e.clientY-u.y;
 if(!u.g){if(Math.abs(dy)>9&&Math.abs(dy)>=Math.abs(dx)*.8){U=null;return;}if(Math.abs(dx)<12)return;if(!u.t.isConnected){U=null;return;}u.x=e.clientX;u.w=performance.now();u.a=dx<0?1:-1;u.g=siapkan(u.i,u.i+u.a,u.t,u.b);dx=0;}
 if(dx*u.a>0)dx=0;if(!u.g.o)dx*=.25;u.d=dx;if(!u.f)u.f=requestAnimationFrame(function(){u.f=0;if(U===u)geserKe(u.g,u.d);});},{passive:true});
function angkat(e){var u=U;if(!u||e.pointerId!==u.id)return;U=null;if(!u.g)return;cancelAnimationFrame(u.f);geserKe(u.g,u.d||0);var d=Math.abs(u.d||0),v=d/Math.max(1,performance.now()-u.w);
 if(e.type==='pointerup'&&u.g.o&&(d>innerWidth*.28||(d>30&&v>.45)))jadi(u.g);else batal(u.g);}
document.addEventListener('pointerup',angkat,{passive:true});document.addEventListener('pointercancel',angkat,{passive:true});
/* kotak tabel/grafik yang muat di layar tidak perlu menangkap usapan; yang memang lebih lebar tetap digeser sendiri */
var tT=0;function tandai(){tT=0;var v=$('view');if(!v||!hp())return;[].forEach.call(v.querySelectorAll('.table-scroll,.v7tw,div:has(>table),div:has(>svg)'),function(e){var c=getComputedStyle(e).overflowX;if(c==='auto'||c==='scroll')e.classList.toggle('hpMuat',e.scrollWidth<=e.clientWidth+4);});}
function amati(){var m=$('main');if(!m)return setTimeout(amati,400);new MutationObserver(function(){if(!hp()||window.dsmTrHold)return;clearTimeout(tT);tT=setTimeout(tandai,350);}).observe(m,{childList:true,subtree:true});}
amati();
/* pindah menu saat tab masih memuat */
addEventListener('hashchange',function(){if(OV&&OV.p!==PAGE)lepasOv();});
})();
