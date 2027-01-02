/* KERANGKA HALAMAN HP (27 Des 2026, mockup doc/mockup/2026-12-27/dsm-hp-senada-v2.html).
   Dipakai dsmTr.kerangka di dsm.js: saat menu diketuk dan datanya belum siap, judul + tab halaman baru langsung tampil dengan bayangan isi.
   Label tab diingat per akun supaya sama dengan yang nanti muncul; angka tidak pernah disimpan. */
(function(){
'use strict';
var KEY='dsm-kepala-hp',TETAP={brand:['RINGKASAN','GROWTH','MINGGUAN'],transaksi:['KALENDER','HARIAN','RINCIAN'],analisa:['REAKTIVASI DEALER','PRIORITAS HUBUNGI','DEALER BARU'],transfer:['TRANSFER DEALER','VIA EXCEL']};
var E=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var nik=function(){try{return BOOT.user.nik||'';}catch(e){return '';}},P={};
var baca=function(){try{var o=JSON.parse(localStorage.getItem(KEY)||'{}');return o.n===nik()?o.h||{}:{};}catch(e){return {};}};
var T=function(e){return e?e.textContent.replace(/\s+/g,' ').trim():'';};
/* dipanggil saat halaman ditinggalkan */
function catat(p){try{var o=document.querySelector('.trOld .phBan,.trOld .dla-h');if(!o||!p)return;P=baca();
 var t=[].map.call(o.querySelectorAll('.tpIn>button,.dsSeg>button'),function(b){var c=b.cloneNode(true);[].forEach.call(c.querySelectorAll('small,i,span'),function(x){if(/^[\d.,\s]*$/.test(x.textContent))x.remove();});return [T(c),b.classList.contains('on')?1:0];}).slice(0,12);
 P[p]={s:T(o.querySelector('.phS,.dla-hs')),c:o.querySelector('.v6cmp')?1:0,t:t};localStorage.setItem(KEY,JSON.stringify({n:nik(),h:P}));}catch(e){}}
var k=function(w,h,m){return '<span class="krk" style="width:'+w+';height:'+(h||11)+'px;margin-top:'+(m||0)+'px"></span>';};
function isi(p){if(p==='ai')return '<div class="krL" role="status" aria-label="Memuat DSM AI"></div>';var d=baca()[p]||{},j='';try{j=titles[p]||'';}catch(e){}if(!j)return '';
 var tab=d.t&&d.t.length?d.t:(TETAP[p]||[]).map(function(x,i){return [x,i?0:1];}),ak=-1;/* tab yang benar-benar akan dibuka, bukan yang terakhir diingat */
 try{if(p==='transaksi')ak=V8TAB;else if((p==='kpi'||p==='peringkat')&&tab.length===2&&!tmIsMe())ak=tmState.tab==='tele'?1:0;}catch(e){}if(ak>=0&&ak<tab.length)tab=tab.map(function(x,i){return [x[0],i===ak?1:0];});
 var cmp=document.querySelector('.trOld .v6cmp'),s=d.s||(window.dsmPhSub||{})[p]||'';
 var ada=d.c||(!('c' in d)&&/^(brand|transaksi|analisa|kpi|peringkat|tim|customer|tmorder|tmactivity)$/.test(p));
 var h='<div class="phBan'+(tab.length?' phTab':'')+'" aria-hidden="true"><div class="phL"><h2 class="ptitle">'+E(j)+'</h2>'+(s?'<div class="phS">'+E(s)+'</div>':'')+'</div>'+(ada&&cmp?'<div class="phR"><div class="psub">'+cmp.outerHTML+'</div></div>':'')+(tab.length?'<div class="tpIn">'+tab.map(function(x){return '<button type="button" class="'+(x[1]?'on':'')+'">'+E(x[0])+'</button>';}).join('')+'</div>':'')+'</div>';
 var kotak=KOTAK,tabel=TABEL;
 return (p==='beranda'?'':h)+'<div class="krL" role="status" aria-label="Memuat '+E(j)+'"></div>'+kotak+tabel;}
var KOTAK='<div class="krP"><div class="krH">'+k('38%',12)+k('24%',8,6)+'</div><div class="krK">'+[1,2,3,4].map(function(){return '<div>'+k('60%',8)+k('72%',17,7)+'</div>';}).join('')+'</div></div>';
var TABEL='<div class="krP"><div class="krH">'+k('46%',12)+'</div><div class="krT">'+[1,2,3,4,5,6,7].map(function(){return '<div>'+k('85%')+k('100%')+k('100%')+k('100%')+'</div>';}).join('')+'</div></div>';
window.dsmKerangka={isi:isi,catat:catat,badan:function(j){return '<div class="krL" role="status" aria-label="Memuat '+E(j||'data')+'"></div>'+KOTAK+TABEL;}};
})();
