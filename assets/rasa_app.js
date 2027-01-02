/* SERASA APLIKASI (2 Jan 2027, mockup doc/mockup/2027-01-02/dsm-rasa-aplikasi-v1.html). Khusus HP; desktop tidak menyimpan data dan tidak berubah.
   1. Buka instan: jawaban laporan terakhir disimpan di HP, dipakai saat DSM dibuka, lalu diganti data server.
   2. Sinyal hilang: laporan yang pernah dibuka tetap tampil (hanya lihat). Simpan, order, dan koreksi tetap butuh koneksi.
   4. Ajakan pasang.  5. Angka di ikon.  6. Respons sentuhan (CSS). Splash ada di splash.js, berkas tampilan di sw.js.
   Data milik akun dihapus saat KELUAR, ganti akun, ganti PIN, atau Demo. Kunci simpanan (GEN) diganti seketika, jadi simpanan lama tidak pernah terbaca lagi.
   Tersambung dari dsm.js: rpc, rpc0, storeToken, logout, idnReload, refresh, dan pembuka sesi. */
(function(){
'use strict';
var $=function(i){return document.getElementById(i);},hp=function(){return matchMedia('(max-width:760px)').matches;};
/* hanya fungsi baca-saja (tanpa efek samping di server). Fungsi Admin, simpan, unggah, export, dan login tidak boleh masuk daftar ini. */
var BACA={};('apiBootstrap apiV6Boot apiDashboard apiExec apiDealerHistory apiDealerHistorySummary apiDOS apiPotensi apiAnalisa apiEarlyWarning apiTeam apiTeamComparison apiCompare apiGrowthType apiBrandTren apiWeeklyAnalysis apiWeeklySales apiKpiTree apiKpiBrandRegion apiKpiRgmPanel apiTeamKpi apiPersonKpi apiRank apiMyRank apiRankDetail apiTransactions apiTransactionGroups apiTrxDaily apiDealerStock apiDealerDetail apiDealerP12 apiCoverageBrand apiNoSaleList apiProgramList apiProgramDetail apiInfo apiTMTeam apiTMRank apiTMKpi apiTMActivity apiOrderList apiDealerTutupList apiDealerStatusRules').split(' ').forEach(function(f){BACA[f]=1;});
/* gagal diam-diam di belakang: tidak dihitung sebagai isi halaman */
var LATAR=/^api(Notif|Push|PakaiLog|Logout|V6Boot|Bootstrap|RegionWarna|UiPref)/;
var GK='dsm-rasa-gen',UMUR=3*864e5/* batas simpan 3 hari, diputuskan user 2 Jan 2027 */,MAKS_N=60,MAKS_B=40e6,MAKS_1=12e6;
var ls={g:function(k){try{return localStorage.getItem(k)||'';}catch(e){return '';}},s:function(k,v){try{localStorage.setItem(k,v);}catch(e){}},d:function(k){try{localStorage.removeItem(k);}catch(e){}}};
var jam=function(t){var d=new Date(t),s=('0'+d.getHours()).slice(-2)+'.'+('0'+d.getMinutes()).slice(-2);return d.toDateString()===new Date().toDateString()?s:d.toLocaleDateString('id-ID',{day:'numeric',month:'short'})+' '+s;};

/* ================= SIMPANAN (IndexedDB: m = keterangan, s = isi) ================= */
var dbP=null;
function db(){return dbP||(dbP=new Promise(function(ok,no){var r=indexedDB.open('dsm-rasa',1);r.onupgradeneeded=function(){r.result.createObjectStore('m',{keyPath:'k'});r.result.createObjectStore('s');};r.onsuccess=function(){r.result.onversionchange=function(){r.result.close();dbP=null;};ok(r.result);};r.onerror=r.onblocked=function(){no(r.error||Error('db'));};}).catch(function(e){dbP=null;throw e;}));}
function aksi(mode,f){return db().then(function(d){return new Promise(function(ok,no){var t=d.transaction(['m','s'],mode),h={};t.oncomplete=function(){ok(h.v);};t.onerror=t.onabort=function(){no(t.error);};f(t.objectStore('m'),t.objectStore('s'),h);});});}
var demo=function(){try{return ls.g('sp-demo-active')==='1'||!!(BOOT&&BOOT.demo&&BOOT.demo.active);}catch(e){return false;}};
var cap=function(s){var h=5381,i=s.length;while(i)h=h*33^s.charCodeAt(--i);return (h>>>0).toString(36);};
/* null = tidak boleh disimpan/dibaca */
function kunci(fn,args){var g=ls.g(GK);if(!hp()||!BACA[fn]||!g||!TOKEN||args[0]!==TOKEN||demo())return null;var a;try{a=JSON.stringify(args.slice(1),function(k,v){return v==null?null:v;}).replace(/(,null)+\]$/,']').replace(/^\[null\]$/,'[]');}catch(e){return null;}return g+'|'+cap(TOKEN)+'|'+fn+'|'+a;}
function ambil(fn,args){var k=kunci(fn,args);if(!k)return Promise.resolve(null);
 return aksi('readonly',function(m,s,h){var a=m.get(k),b=s.get(k);a.onsuccess=function(){h.v=h.v||{};h.v.t=a.result&&a.result.t;};b.onsuccess=function(){h.v=h.v||{};h.v.x=b.result;};})
 .then(function(v){if(!v||!v.x||!v.t||Date.now()-v.t>UMUR||kunci(fn,args)!==k)return null;var j=JSON.parse(v.x);return j&&j.ok?{r:j.result,t:v.t,x:v.x}:null;}).catch(function(){return null;});}
var tPangkas=0;
function simpan(fn,args,x,j){if(!j||!j.ok||x.length>MAKS_1)return;if(fn==='apiBootstrap'&&j.result&&j.result.demo&&j.result.demo.active)return;
 if(fn==='apiDashboard')S.tRep=Date.now();
 var k=kunci(fn,args);if(!k)return;
 var tulis=function(){if(kunci(fn,args)!==k)return;aksi('readwrite',function(m,s){m.put({k:k,t:Date.now(),n:x.length});s.put(x,k);}).then(function(){if(!ls.g(GK)||k.indexOf(ls.g(GK)+'|'))hapusIsi();}).catch(function(){});
  clearTimeout(tPangkas);tPangkas=setTimeout(pangkas,8000);};
 if(window.requestIdleCallback)requestIdleCallback(tulis,{timeout:1500});else setTimeout(tulis,200);}
function pangkas(){aksi('readwrite',function(m,s){var r=m.getAll();r.onsuccess=function(){var g=ls.g(GK)+'|',b=0,n=0;r.result.sort(function(a,c){return c.t-a.t;}).forEach(function(v){var inti=/\|api(Bootstrap|V6Boot)\|/.test(v.k);b+=v.n;n++;if(v.k.indexOf(g)||Date.now()-v.t>UMUR||!inti&&(n>MAKS_N||b>MAKS_B)){m.delete(v.k);s.delete(v.k);}});};}).catch(function(){});}
function hapusIsi(){return aksi('readwrite',function(m,s){m.clear();s.clear();}).catch(function(){});}
function genBaru(){ls.s(GK,Date.now().toString(36)+Math.random().toString(36).slice(2,8));}

/* ================= KEADAAN ================= */
var S={cepat:false,putus:false,tRep:0,tHal:0,pakai:{},baru:{},status:'',tBaru:0,kurang:null,baca:{no:-1,ada:0,gagal:0}};
var halaman=function(){var n=-2;try{n=PAGE+'|'+dsmTr.no;}catch(e){}if(S.baca.no!==n)S.baca={no:n,ada:0,gagal:0};return S.baca;};
var PESAN='Tidak ada koneksi. ',pesan=function(fn){return PESAN+(BACA[fn]?'Bagian ini belum tersimpan di HP ini.':'Belum ada yang dikirim atau disimpan. Coba lagi saat sinyal kembali.');};
/* dipanggil rpc(): saat baru dibuka, jawaban tersimpan dipakai dulu */
function rpcCepat(fn,args,asli){if(!S.cepat||!BACA[fn])return null;var k=kunci(fn,args);if(!k)return null;if(S.baru[k])return Promise.resolve(JSON.parse(S.baru[k]).result);/* baru saja diambil dari server */
 return ambil(fn,args).then(function(v){if(!v)return asli();S.pakai[k]=v.x;if(fn==='apiDashboard'){S.tRep=v.t;S.tHal=v.t;}return v.r;});}
/* dipanggil rpc0() saat server tidak terjangkau. Hasil: {r} = pakai simpanan, {e} = menyerah, null = coba lagi seperti biasa */
function gagal(fn,args,ke){if(!hp())return Promise.resolve(null);if(navigator.onLine!==false&&ke<1&&!S.putus)return Promise.resolve(null);
 return ambil(fn,args).then(function(v){if(!v&&navigator.onLine!==false&&!S.putus&&ke<3)return null;
  putus();var b=halaman();
  if(v){b.ada++;if(fn==='apiDashboard')S.tRep=v.t;S.tHal=v.t;pita();return {r:v.r};}
  if(!LATAR.test(fn)){b.gagal++;[250,900,2200].forEach(function(t){setTimeout(function(){periksa(t>2000);},t);});}
  var e=Error(pesan(fn));e.putus=true;return {e:e};});}
function berhasil(fn,args,x,j){if(S.putus)pulih();if(hp())simpan(fn,args,x,j);}

/* ================= 2. SINYAL HILANG ================= */
var tCek=0,sCek=null;
function putus(){if(S.putus)return;S.putus=true;S.status='';label();pita();jadwal();}
function jadwal(){clearTimeout(tCek);tCek=setTimeout(cek,4000);}
function cek(){clearTimeout(tCek);if(!S.putus||sCek)return;if(navigator.onLine===false||document.hidden){jadwal();return;}
 var c=window.AbortController?new AbortController():null,t=setTimeout(function(){if(c)c.abort();},6000);
 sCek=fetch('sw.js?cek='+Date.now(),{method:'HEAD',cache:'no-store',signal:c?c.signal:undefined}).then(function(r){if(r.ok)pulih();},function(){}).then(function(){clearTimeout(t);sCek=null;if(S.putus)jadwal();});}
function pulih(){if(!S.putus)return;S.putus=false;clearTimeout(tCek);var p=$('rsPita');if(!app())return;
 segar(true).then(function(ok){if(S.putus)return;if(!ok){tutupPita();return;}if(document.querySelector('#view .rsKos'))navigateTo(PAGE);p=kotakPita();p.className='ok on';p.innerHTML='<b>KEMBALI TERHUBUNG</b>Data sudah diperbarui.';clearTimeout(p._h);p._h=setTimeout(tutupPita,2200);});}
var app=function(){var a=$('app');return !!(TOKEN&&a&&!a.hidden);};
function kotakPita(){var p=$('rsPita');if(!p){p=document.createElement('div');p.id='rsPita';p.setAttribute('role','status');document.body.appendChild(p);void p.offsetWidth;}var n=$('mBottom');document.documentElement.style.setProperty('--rsNav',(n&&n.offsetHeight||64)+'px');return p;}
function tutupPita(){var p=$('rsPita');if(p)p.classList.remove('on');}
function pita(){if(!S.putus||!hp()||!app()){if(!S.putus||!app())tutupPita();return;}var p=kotakPita();clearTimeout(p._h);p.className='on';
 var belum=!!document.querySelector('#view .rsKos'),t=S.tHal||S.tRep;p.innerHTML='<b>TIDAK ADA KONEKSI</b>'+(belum?'Data halaman ini belum tersimpan.':t?'Menampilkan data yang tersimpan pukul '+jam(t)+'.':'Menunggu sinyal kembali.');}
var KOS='<div class="rsKos"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0M12 19.5h.01M4 3l16 18"/></svg><b>BELUM BISA DIBUKA</b>',ULANG='<br><button type="button" class="rsUlang">COBA LAGI</button></div>';
/* halaman yang isinya belum pernah tersimpan: pesan, bukan layar kosong atau tulisan galat */
function periksa(akhir){var b=halaman(),v=$('view');if(!S.putus||!v||!app())return;if(window.dsmTrHold||dsmTr.busy){setTimeout(function(){periksa(akhir);},300);return;}
 if(!b.gagal||b.ada&&!akhir||v.querySelector('.rsKos')||v.querySelector('table tbody tr,.kpi,.rk-p,canvas')||v.querySelectorAll('*').length-v.querySelectorAll('.krk,.krk *,option').length>60){pita();return;}
 v.innerHTML=KOS+'Halaman ini belum pernah dibuka di HP ini, jadi belum ada data tersimpan.'+ULANG;v.querySelector('.rsUlang').onclick=function(){navigateTo(PAGE);};pita();}
addEventListener('offline',function(){if(hp()&&app()){S.tHal=S.tHal||S.tRep;putus();}});addEventListener('online',function(){if(S.putus)cek();});
document.addEventListener('visibilitychange',function(){if(!document.hidden&&S.putus)cek();});

/* ================= 1. BUKA INSTAN ================= */
/* permintaan langsung ke server, tidak pernah memakai simpanan */
function jaring(fn,args){var q=rpcBody(fn,args);return fetch('api.php',{method:'POST',headers:q.headers,body:q.body}).then(function(r){return r.text();}).then(function(x){var j;try{j=JSON.parse(x);}catch(e){throw Error('Jawaban server tidak valid.');}
 if(!j||!j.ok){var m=String(j&&j.message||'');if(/^IDENTITAS:/.test(m)){idnReload();return new Promise(function(){});}throw Error(m);}simpan(fn,args,x,j);return {r:j.result,x:x};});}
/* bagian yang tidak ikut menentukan tampilan dibuang sebelum dibandingkan */
var inti=function(b){b=Object.assign({},b);delete b.processed;delete b.version;delete b.v6hol;delete b.v6holn;delete b.v6tamp;delete b.v6rgw;return JSON.stringify(b);};
var AMAN=/^(beranda|brand|customer|tim|kpi|peringkat|transaksi|dos|analisa)$/;
function aman(){var m=$('mask'),a=document.activeElement;return AMAN.test(PAGE)&&!(m&&m.classList.contains('on'))&&!document.querySelector('.ppOv,.rcOv,.dosOv,.lvOv,#dsOv.on,#mobileMore')&&!(a&&a.matches&&a.matches('#main input,#main select,#main textarea'));}
var sibuk=null;
/* ambil data terbaru di belakang, ganti angkanya tanpa layar loading dan tanpa menggeser halaman */
function segar(paksa){if(sibuk)return sibuk;return sibuk=segar0(paksa).then(function(v){sibuk=null;return v;},function(e){sibuk=null;var m=String(e&&e.message||e);
  if(/SESI:/.test(m)){fail(e);return false;}if(/^PIN:|PIN:/.test(m)){showPin();return false;}
  if(e instanceof TypeError){if(hp())putus();}S.status='';label();return false;});}
async function segar0(paksa){var tk=TOKEN;if(!tk||!BOOT)return false;var p=$('periodSelect').value,c=$('scopeSelect').value,lama=inti(BOOT);
 var rp=REPORT?REPORT.period:p,ex=PAGE==='beranda'||!!V6X.data;
 var h=await Promise.all([jaring('apiBootstrap',[tk]),jaring('apiV6Boot',[tk]).catch(function(){return null;}),jaring('apiDashboard',[tk,p,c]),ex?jaring('apiExec',[tk,rp,c]).catch(function(e){if(/SESI:/.test(e.message))throw e;return null;}):null]);
 if(tk!==TOKEN)return false;var b=h[0].r,d=h[2],kd=kunci('apiDashboard',[tk,p,c]),ke=kunci('apiExec',[tk,rp,c]);
 if(b.demo&&b.demo.active||b.user.nik!==BOOT.user.nik){bersih();location.reload();return false;}
 var hal=PAGE,lain=Object.keys(S.pakai).some(function(k){return !/\|api(Bootstrap|V6Boot|Dashboard|Exec)\|/.test(k);}),vb=Object.keys(S.pakai).filter(function(k){return /\|apiV6Boot\|/.test(k);})[0];
 /* susunan akun berubah (periode baru, jabatan, akses, hari libur): buka ulang lewat jalur biasa, datanya sudah tersimpan barusan */
 if(inti(b)!==lama||vb&&h[1]&&S.pakai[vb]!==h[1].x){S.pakai={};S.status='baru';S.tBaru=Date.now();S.cepat=true;S.baru={};[['apiBootstrap',[tk],h[0]],['apiV6Boot',[tk],h[1]],['apiDashboard',[tk,p,c],d],['apiExec',[tk,rp,c],h[3]]].forEach(function(z){var k=z[2]&&kunci(z[0],z[1]);if(k)S.baru[k]=z[2].x;});try{V6X.key='';await start();}finally{S.cepat=false;S.baru={};}label();return true;}
 BOOT.processed=b.processed;BOOT.version=b.version;
 if($('periodSelect').value!==p||$('scopeSelect').value!==c){S.status='';label();return true;}
 var ubah=S.pakai[kd]!==d.x||h[3]&&S.pakai[ke]!==h[3].x||lain;S.pakai={};S.tHal=0;S.status='baru';S.tBaru=Date.now();
 if(ubah||paksa){terapReport(d.r);if(h[3]&&d.r.period===rp)V6X.data=h[3].r;else if(V6X.data)V6X.key='';
  if(hal===PAGE&&aman())await gambar();}
 label();return true;}
async function gambar(){var t=Date.now();while((window.dsmTrHold||dsmTr.busy)&&Date.now()-t<4000)await new Promise(function(r){setTimeout(r,120);});if(!aman())return;
 var m=$('main'),y=scrollY,a=angka(),h=m.offsetHeight,no=dsmTr.no;m.style.minHeight=h+'px';m.classList.add('trRun');document.documentElement.style.overflowAnchor='none';/* jarak atas berubah sesaat, jangan ikut digeser browser */
 try{await render();}finally{m.classList.remove('v12pt');if(no!==dsmTr.no){m.classList.remove('trRun');m.style.minHeight='';document.documentElement.style.overflowAnchor='';return;}try{window.dsmHeroBuild&&window.dsmHeroBuild();}catch(e){}label();window.scrollTo(0,y);var t0=Date.now(),lepas=function(){if(no!==dsmTr.no){document.documentElement.style.overflowAnchor='';return;}if(m.querySelector('.v6load')&&Date.now()-t0<6000){setTimeout(lepas,200);return;}m.style.minHeight='';m.classList.remove('trRun');document.documentElement.style.overflowAnchor='';};setTimeout(lepas,500);}
 var n=0,sorot=function(){var z=angka();if(z.length<a.length||!z.length){if(n++<25&&no===dsmTr.no)setTimeout(sorot,40);return;}z.forEach(function(e,i){if(a[i]&&e.t!==a[i].t){e.e.classList.add('rsUp');setTimeout(function(){e.e.classList.remove('rsUp');},950);}});};sorot();}
/* angka utama Beranda yang berubah diberi sorot sesaat */
function angka(){return PAGE!=='beranda'?[]:[].map.call(document.querySelectorAll('#view .b-big>b,#view .b-nm b,#view .rk-i>.n'),function(e){return {e:e,t:e.textContent};});}
/* "Data s.d. ... · memperbarui…" di panel pertama Beranda */
function label(){var s=$('view')&&PAGE==='beranda'&&hp()?document.querySelector('#view .rk-h small'):null;if(!s||!/^Data s\.d\./.test(s.textContent))return;var l=s.querySelector('.rsSt');
 if(!S.status){if(l)l.remove();return;}var x=S.status==='baru'?' · diperbarui '+jam(S.tBaru):' · memperbarui…';if(l&&l.textContent===x)return;if(!l){l=document.createElement('span');s.appendChild(l);}l.className='rsSt'+(S.status==='baru'?'':' j');l.textContent=x;}
/* titik masuk dari dsm.js saat token tersimpan */
async function mulai(asli){if(!hp()||!ls.g(GK)||demo())return biasa(asli);
 var h=await Promise.all([ambil('apiBootstrap',[TOKEN]),ambil('apiV6Boot',[TOKEN])]);if(!h[0]||!h[1])return biasa(asli);
 S.cepat=true;S.status='jalan';S.baru={};var ok=false;try{await start();ok=!!REPORT;}catch(e){}finally{S.cepat=false;}
 if(!ok){S.status='';S.pakai={};return biasa(asli);}label();segar();}
function biasa(asli){if(!ls.g(GK))genBaru();return asli().catch(function(e){if(!e||!e.putus)throw e;
  /* dibuka tanpa sinyal dan belum ada simpanan: jangan dianggap keluar */
  var o=document.createElement('div');o.id='rsAwal';o.innerHTML=KOS+'Tidak ada koneksi dan belum ada data tersimpan di HP ini.'+ULANG;document.body.appendChild(o);o.querySelector('.rsUlang').onclick=function(){location.reload();};addEventListener('online',function(){location.reload();},{once:true});});}
/* hapus semua simpanan akun ini, langsung tidak terbaca lagi */
function bersih(lanjut){ls.d(GK);if(lanjut)genBaru();S.pakai={};S.status='';S.cepat=false;S.tRep=S.tHal=0;S.putus=false;clearTimeout(tCek);tutupPita();lencana(0);return hapusIsi();}

/* ================= 5. ANGKA DI IKON ================= */
function lencana(n){try{if(navigator.setAppBadge)(n?navigator.setAppBadge(n):navigator.clearAppBadge()).catch(function(){});if(navigator.serviceWorker&&navigator.serviceWorker.controller)navigator.serviceWorker.controller.postMessage({t:'lencana',n:n});}catch(e){}}

/* ================= 4. PASANG APLIKASI ================= */
var PK='dsm-pasang-nanti',ajak=null,sesi=false;
var terpasang=function(){return matchMedia('(display-mode:standalone),(display-mode:fullscreen),(display-mode:minimal-ui)').matches||navigator.standalone===true;};
var ios=function(){return /iPhone|iPad|iPod/.test(navigator.userAgent)&&!/CriOS|FxiOS|EdgiOS|FBAN|FBAV|Instagram|WhatsApp/.test(navigator.userAgent);};
addEventListener('beforeinstallprompt',function(e){if(!hp())return;e.preventDefault();ajak=e;});
addEventListener('appinstalled',function(){ajak=null;tutupKartu();});
function tutupKartu(){var k=$('rsPasang');if(!k)return;k.classList.remove('on');setTimeout(function(){k.remove();},340);}
var leluasa=function(){if(PAGE!=='beranda'||window.dsmTrHold||document.getElementById('dsmSp')||document.querySelector('#ntPop,#dsmHol,#dsmUpd,#mask.on,#mobileMore,#rsPita.on'))return false;var e=document.elementFromPoint(innerWidth/2,innerHeight/2);return !!(e&&e.closest('#app'));};
function kartu(){if(sesi||!hp()||!app()||terpasang()||!(ajak||ios())||Date.now()-(+ls.g(PK)||0)<7*864e5||!leluasa())return;sesi=true;kotakPita();
 var k=document.createElement('div');k.id='rsPasang';k.setAttribute('role','dialog');k.setAttribute('aria-label','Pasang DSM di HP');
 k.innerHTML='<div class="a"><img alt="" src="assets/icon-192.png?v=20270102"><div><b>PASANG DSM DI HP</b>'+(ajak?'Buka lebih cepat dari ikon, layar penuh, dan notifikasi langsung masuk.':'Ketuk tombol Bagikan di Safari, lalu Tambah ke Layar Utama. Buka lebih cepat dan notifikasi langsung masuk.')+'</div></div><div class="z"><button type="button" class="n">NANTI</button>'+(ajak?'<button type="button" class="u">PASANG</button>':'')+'</div>';
 document.body.appendChild(k);void k.offsetWidth;k.classList.add('on');
 k.querySelector('.n').onclick=function(){ls.s(PK,String(Date.now()));tutupKartu();};
 var u=k.querySelector('.u');if(u)u.onclick=function(){var a=ajak;ajak=null;if(!a){tutupKartu();return;}u.disabled=true;a.prompt();Promise.resolve(a.userChoice).then(function(c){if(!c||c.outcome!=='accepted')ls.s(PK,String(Date.now()));},function(){}).then(tutupKartu);};}
setInterval(function(){var k=$('rsPasang');if(k&&k.classList.contains('on')&&!app()){tutupKartu();return;}if(!sesi&&!document.hidden)try{kartu();}catch(e){}},3000);

/* ================= LAIN-LAIN ================= */
/* Safari hanya menjalankan :active bila ada pendengar sentuhan */
document.addEventListener('touchstart',function(){},{passive:true});
function amati(){var m=$('main');if(!m)return;var t=0;new MutationObserver(function(){if(!t)t=setTimeout(function(){t=0;label();if(S.putus)pita();},60);}).observe(m,{childList:true,subtree:true});}
if(document.readyState==='loading')addEventListener('DOMContentLoaded',amati);else amati();
/* token sudah tidak ada (keluar dari Klaim atau tab lain): simpanan ikut dihapus */
if(!ls.g('sp-token')&&ls.g(GK))bersih();
window.dsmRasa={rpc:rpcCepat,gagal:gagal,berhasil:berhasil,bersih:bersih,mulai:mulai,segar:segar,lencana:lencana,get cepat(){return S.cepat;},get putus(){return S.putus;}};
})();
