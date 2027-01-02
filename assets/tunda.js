/* MUAT SEPERLUNYA (2 Jan 2027): file yang hanya dipakai menu tertentu diambil saat menunya dibuka, bukan saat DSM dibuka.
   Daftar file ada di DSM_TUNDA (index.php), versinya otomatis dari tanggal file. File baru khusus Admin: tambahkan di sana.
   Urutan di daftar = urutan dijalankan. Gaya (CSS) ditandai data-tunda di tempat aslinya supaya urutan gaya tidak berubah. */
(function(){
'use strict';
var D=window.DSM_TUNDA||{},J={},H={admin:['admin'],transfer:['admin'],koreksi:['admin'],targetso:['admin'],telegram:['admin'],panduan:['panduan'],program:['program'],tmorder:['pdf']},SIAP={};
function js(src,ulang){return new Promise(function(ok,no){var s=document.createElement('script');s.async=false;s.src=src+(ulang?'&r='+Date.now():'');s.onload=function(){ok();};s.onerror=function(){s.remove();if(ulang)no(new Error('Sebagian halaman gagal dimuat. Periksa internet lalu coba lagi.'));else setTimeout(function(){js(src,1).then(ok,no);},700);};document.head.appendChild(s);});}
function css(l){return new Promise(function(ok){l.onload=l.onerror=function(){ok();};l.href=l.dataset.href;l.removeAttribute('data-tunda');});}
function satu(g){if(!D[g])return Promise.resolve();if(J[g])return J[g];
 var C=[].map.call(document.querySelectorAll('link[data-tunda="'+g+'"]'),css),F=D[g].filter(function(f){return !SIAP[f];});
 /* diunduh bersamaan, dijalankan berurutan; bila satu gagal, sisanya dilanjutkan dari yang gagal */
 var p=F.length&&navigator.onLine!==false?F.forEach(function(f){var l=document.createElement('link');l.rel='preload';l.as='script';l.href=f;document.head.appendChild(l);}):0;void p;
 J[g]=F.reduce(function(a,f){return a.then(function(){return js(f).then(function(){SIAP[f]=1;});});},Promise.all(C)).catch(function(e){J[g]=null;throw e;});
 J[g].then(function(){SIAP['#'+g]=1;},function(){});return J[g];}
/* dsmPerlu('pdf') = pastikan kelompok itu sudah dimuat */
window.dsmPerlu=satu;
/* null bila halaman ini tidak butuh apa-apa lagi */
window.dsmTunda={halaman:function(p){var g=(H[p]||[]).filter(function(x){return D[x]&&!SIAP['#'+x];});return g.length?Promise.all(g.map(satu)):null;}};
/* setelah DSM tampil dan HP santai: unduh saja (tidak dijalankan) untuk menu yang dimiliki, supaya saat dibuka sudah ada */
function siapkan(){try{if(typeof REPORT==='undefined'||!REPORT||document.getElementById('app').hidden)return setTimeout(siapkan,3000);
  var n=navigator.connection;if(n&&(n.saveData||/2g/.test(n.effectiveType||'')))return;var m=[].map.call(document.querySelectorAll('#navigation button'),function(b){return b.dataset.page;}),g={};
  m.forEach(function(p){if(p!=='panduan')(H[p]||[]).forEach(function(x){g[x]=1;});});
  Object.keys(g).forEach(function(x){if(SIAP['#'+x]||J[x])return;(D[x]||[]).concat([].map.call(document.querySelectorAll('link[data-tunda="'+x+'"]'),function(l){return l.dataset.href;})).forEach(function(f){var l=document.createElement('link');l.rel='prefetch';l.href=f;document.head.appendChild(l);});});
 }catch(e){}}
addEventListener('load',function(){setTimeout(siapkan,6000);});
})();
