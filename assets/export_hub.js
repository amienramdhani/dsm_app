/* EXPORT DATA: satu halaman untuk semua download. Setiap kartu membuka dialog export yang sudah ada
   (filter, isi file, dan hak akses tidak diubah); halaman ini hanya mengumpulkan pintunya.
   Mockup: doc/mockup/2026-12-07/dsm-export-data-v2.html. Pemakai: dsm.js render() -> dsmExportHub(view,seq). */
(function(){
 'use strict';
 var ROLE=function(){return (typeof BOOT!=='undefined'&&BOOT&&BOOT.user&&BOOT.user.role)||'';};
 var isAdm=function(){return ['ADMIN','SUPER ADMIN'].indexOf(ROLE())>=0;};
 var isSuper=function(){return ROLE()==='SUPER ADMIN';};
 var can=function(t){return typeof canExport==='function'&&canExport(t);};
 var E=function(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');};

 /* Kartu DATA BISNIS: tampil sesuai hak export pengguna. */
 var BIZ=[
  {id:'summary',t:'RINGKASAN',d:'Ringkasan penjualan, target, dan pencapaian sesuai cakupan di atas.',hak:'SUMMARY',btn:'DOWNLOAD EXCEL'},
  {id:'brand',t:'BRAND',d:'Summary brand dan per type (ST/SO per minggu), pilih brand dan wilayah.',hak:'BRAND',btn:'PILIH & DOWNLOAD'},
  {id:'kpi',t:'KPI',d:'Hasil KPI per periode, ranking, serta KPI RGM dan Telemarketing sesuai jabatan.',hak:'KPI',btn:'PILIH & DOWNLOAD'},
  {id:'dos',t:'DOS',d:'Stok dan hari cukup per dealer, type, atau brand.',hak:'DOS',btn:'PILIH & DOWNLOAD'},
  {id:'dealer',t:'DAFTAR DEALER',d:'Data dealer: wilayah, sales pemilik, status, terakhir order, grade, promotor, dan total penjualan.',hak:'DEALER',btn:'PILIH & DOWNLOAD'},
  {id:'perform',t:'DEALER PERFORM',d:'Penjualan dealer per brand per bulan, lengkap dengan MOD (sebelumnya HISTORY DEALER).',hak:'DEALER',btn:'PILIH & DOWNLOAD'},
  {id:'status',t:'STATUS DEALER',d:'Status dealer per cut off dan perpindahan status bulan berjalan.',hak:'STATUS',btn:'PILIH & DOWNLOAD'}
 ];
 /* Kartu KHUSUS ADMIN: Raw Transaksi langsung dari sini; sisanya membuka menu Admin di panel yang dimaksud. */
 var ADM=[
  {id:'kpiall',t:'KPI LENGKAP',d:'KPI semua orang di semua wilayah untuk periode yang dipilih: Sales, ASM, Telemarketing, RGM, Target, MOD, NOO, dan validasi dealer.',btn:'DOWNLOAD EXCEL'},
  {id:'raw',t:'RAW TRANSAKSI',d:'Transaksi mentah per tanggal, brand, dan Big Region.',btn:'PILIH & DOWNLOAD'},
  {id:'master',t:'DATA MASTER & TARGET',d:'Master product, target bulanan, target khusus KPI, promotor, grade, dan KPI config.',go:'Download data master',btn:'BUKA DI ADMIN'},
  {id:'users',t:'DAFTAR USER & PIN',d:'Semua user yang Anda kelola beserta status PIN.',go:'Pengguna',btn:'BUKA DI ADMIN'},
  {id:'owner',t:'RIWAYAT PEMILIK DEALER',d:'Riwayat perpindahan pemilik dealer per brand.',go:'Riwayat pemilik',btn:'BUKA DI ADMIN'},
  {id:'transfer',t:'TEMPLATE TRANSFER DEALER',d:'Template Excel untuk transfer dealer massal.',go:'Transfer dealer massal',btn:'BUKA DI ADMIN'},
  {id:'contact',t:'KONTAK DEALER',d:'Export kontak dealer untuk diedit lalu diunggah kembali. Khusus Super Admin.',go:'Update kontak dealer massal',btn:'BUKA DI ADMIN',su:true}
 ];

 function css(){
  if(document.getElementById('xhubCss'))return;
  var s=document.createElement('style');s.id='xhubCss';
  s.textContent=
  '#view .xhub{display:block}'+
  '#view .xhub .xh-hd{margin:14px 2px 8px;font-size:11px;font-weight:800;letter-spacing:.04em;color:#15303F;text-transform:uppercase}'+
  '#view .xhub .xh-hd small{display:block;margin-top:2px;font-weight:600;letter-spacing:0;text-transform:none;color:#5B6B7C;font-size:11px}'+
  '#view .xhub .xh-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}'+
  '@media(max-width:1100px){#view .xhub .xh-g{grid-template-columns:repeat(2,minmax(0,1fr))}}'+
  '@media(max-width:620px){#view .xhub .xh-g{grid-template-columns:1fr}}'+
  '#view .xhub .xh-c{background:#fff;border:1px solid #E2E9F1;border-radius:10px;box-shadow:0 1px 4px rgba(21,48,63,.06);padding:12px 14px;display:flex;flex-direction:column;gap:6px;min-width:0}'+
  '#view .xhub .xh-c.on{border-color:#1E5FB8;box-shadow:0 0 0 2px rgba(30,95,184,.18)}'+
  '#view .xhub.busy .xh-c:not(.on){opacity:.55}'+
  '#view .xhub .xh-c h4{margin:0;font-size:12px;font-weight:800;color:#15303F;text-transform:uppercase}'+
  '#view .xhub .xh-c p{margin:0;font-size:11px;line-height:1.45;color:#5B6B7C;flex:1}'+
  '#view .xhub .xh-c .xh-f{display:flex;align-items:center;gap:8px;margin-top:4px}'+
  '#view .xhub .xh-c button{border:1px solid #1E5FB8;background:#1E5FB8;color:#fff;border-radius:6px;padding:7px 12px;font-size:11px;font-weight:800;text-transform:uppercase;cursor:pointer}'+
  '#view .xhub .xh-c button.s{background:#fff;color:#1E5FB8}'+
  '#view .xhub .xh-c button:disabled{opacity:.6;cursor:wait}'+
  '#view .xhub .xh-c .xh-m{font-size:10.5px;color:#5B6B7C}'+
  '#view .xhub .xh-c .xh-m.err{color:#B42318}';
  document.head.appendChild(s);
 }

 function card(c,adm){
  return '<div class="xh-c" data-xh="'+c.id+'"><h4>'+E(c.t)+'</h4><p>'+E(c.d)+'</p><div class="xh-f"><button type="button" class="'+(c.go?'s':'')+'" data-xhgo="'+c.id+'">'+E(c.btn)+'</button><span class="xh-m"></span></div></div>';
 }

 async function ensureAnalisa(){
  var key=(BOOT.user?BOOT.user.nik:'')+'|'+TOKEN+'|'+REPORT.period+'|'+$('scopeSelect').value;
  if(!v6ANA||v6ANA._key!==key){v6ANA=await rpc('apiAnalisa',TOKEN,REPORT.period,$('scopeSelect').value);v6ANA._key=key;}
 }

 function scrollToAdminPanel(txt){
  var n=0,t=setInterval(function(){
   n++;var hs=[].slice.call(document.querySelectorAll('#view h3,#view summary,#view legend'));
   var h=hs.filter(function(x){return x.offsetParent&&x.textContent.toLowerCase().indexOf(txt.toLowerCase())>=0;})[0];
   if(h){clearInterval(t);h.scrollIntoView({behavior:'smooth',block:'start'});}
   else if(n>12)clearInterval(t);
  },300);
 }

 var ACT={
  summary:async function(){downloadBase64(await rpc('apiExportSummary',TOKEN,REPORT.period,$('scopeSelect').value));},
  brand:function(){return openBrandExport();},
  kpi:function(){return openKPIExport();},
  dos:function(){return openDOSExport();},
  dealer:function(){return openDealerExport(true);/* halaman ini tidak menampilkan filter, jadi selalu semua dealer */},
  perform:function(){return openHistoryExport();},
  status:async function(){await ensureAnalisa();v6StatusDlOpen();},
  kpiall:function(say){return kpiExportAll(say);},
  raw:function(){return v6RawTransactionExport();}
 };

 window.dsmExportHub=async function(view,seq){
  css();
  var biz=BIZ.filter(function(c){return can(c.hak);}),adm=isAdm()?ADM.filter(function(c){return !c.su||isSuper();}):[];
  if(!biz.length&&!adm.length){view.innerHTML='<div class="info">Anda belum punya hak export. Hubungi Admin untuk meminta akses.</div>';return;}
  var h='<div class="xhub">';
  if(biz.length)h+='<div class="xh-hd">DATA BISNIS<small>Sesuai hak export Anda · periode dan cakupan mengikuti pilihan di atas</small></div><div class="xh-g">'+biz.map(function(c){return card(c);}).join('')+'</div>';
  if(adm.length)h+='<div class="xh-hd">KHUSUS ADMIN<small>KPI Lengkap dan Raw Transaksi bisa diunduh langsung; yang lain dibuka di menu Admin pada panelnya</small></div><div class="xh-g">'+adm.map(function(c){return card(c,true);}).join('')+'</div>';
  h+='</div>';
  view.innerHTML=h;
  var root=view.querySelector('.xhub');
  root.addEventListener('click',async function(e){
   var b=e.target.closest('[data-xhgo]');if(!b||b.disabled)return;
   var id=b.dataset.xhgo,c=BIZ.concat(ADM).filter(function(x){return x.id===id;})[0],cardEl=b.closest('.xh-c'),m=cardEl.querySelector('.xh-m');
   if(c&&c.go){navigateTo('admin');scrollToAdminPanel(c.go);return;}
   var run=ACT[id];if(!run)return;
   root.classList.add('busy');cardEl.classList.add('on');b.disabled=true;m.className='xh-m';m.textContent='Menyiapkan…';
   try{await run(function(t){m.textContent=t;});m.textContent='';}
   catch(err){m.className='xh-m err';m.textContent=(err&&err.message)||'Gagal. Coba lagi.';}
   finally{b.disabled=false;root.classList.remove('busy');setTimeout(function(){cardEl.classList.remove('on');},400);}
  });
 };
})();
