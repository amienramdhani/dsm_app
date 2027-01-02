/* TAMPILAN ADMIN BARU (26 Des 2026, mockup doc/mockup/2026-12-26/dsm-admin-redesign-v4.html).
   Hanya kerangka: kepala biru + tab kelompok, Beranda Admin, daftar panel di kiri, isi panel di kanan.
   Isi panel DIPINDAH apa adanya dari <details class="adminFeature">, jadi id, tombol, dan proses lama tetap sama.
   Tampilan lama ada di admin_revision.js dan dipakai bila Super Admin memilihnya di Sistem › Tampilan Admin. */
(function(){
'use strict';
/* [pola nama lama, nama tampil, keterangan] */
const NAMA=[[/^approval/i,'Approval','Semua pengajuan yang menunggu persetujuan'],[/^generator sell thru/i,'Generator Sell Thru','Olah raw data menjadi file ST'],[/^upload regional/i,'Upload Regional','SELL THRU dan SELL OUT'],[/^publikasi data/i,'Publikasi Data','Antrean dan status publikasi'],[/^kelengkapan data/i,'Kelengkapan Data','Per region, per brand, dan peta'],[/dos internal/i,'DOS Internal','PIN tim SCM dan PIN lihat'],
[/cari & edit dealer/i,'Cari & Edit Dealer','Ubah satu dealer'],[/^data dealer/i,'Data Dealer','Download dan upload massal'],[/^kepemilikan dealer/i,'Kepemilikan Dealer','Cek, riwayat, batalkan, perbaiki'],[/^region dealer/i,'Region Dealer','Dealer yang regionnya tidak sejalan'],[/^dealer tutup/i,'Dealer Tutup','Daftar, upload, dan riwayat'],
[/^brand & klasifikasi/i,'Brand & Klasifikasi','Brand aktif dan kelasnya'],[/^master product/i,'Master Product','Type dan barang'],[/^aturan status dealer/i,'Aturan Status Dealer','Ambang ACTIVE, IDLE, PASSIVE'],[/^pic dealer/i,'PIC Dealer per Brand','Sales pemegang per brand'],
[/^region map/i,'Region Map','Susunan region'],[/^sub region/i,'Sub Region, ASM & RGM','Ganti atasan dan jadwal'],[/^wilayah tambahan/i,'Wilayah Tambahan','Pemegang lebih dari satu region'],
[/^edit target/i,'Edit Target','Target Sales dan Telemarketing per bulan'],[/^region per brand/i,'Target Region per Brand','Region yang tampil dan targetnya'],[/^atur kpi/i,'Atur KPI','Umum, khusus, dan telemarketing'],[/^insentif/i,'Insentif','Nominal dan skema pencairan'],[/^kredit tetap/i,'Kredit Tetap ke Penjual','Penjualan tidak dialihkan ke pemilik'],
[/^akun pengguna/i,'Akun Pengguna','Tambah, ubah, reset PIN'],[/^alihkan portofolio/i,'Alihkan Portofolio','Resign, mutasi, cuti panjang'],[/^keamanan akun/i,'Keamanan Akun','Authenticator dan sesi'],[/^menu per jabatan/i,'Menu per Jabatan','Menu yang tampil untuk tiap jabatan'],[/^riwayat akses/i,'Riwayat Akses','Siapa yang rutin membuka DSM'],[/^hak export/i,'Hak Export','Izin download'],[/^penugasan telemarketing/i,'Penugasan Telemarketing','Admin PIC, dealer, dan batas FU'],[/^sambungan telegram/i,'Sambungan Telegram','Akun yang terhubung ke bot'],
[/^cek kesehatan/i,'Cek Kesehatan','Masalah master dan catatan data'],[/^download & upload master/i,'Download & Upload Master','Semua jenis master'],[/^hari libur/i,'Hari Libur & Tampilan Beranda','Tanggal merah, popup, foto'],[/^warna & urutan region/i,'Warna & Urutan Region','Tabel Brand per Region'],[/^badan usaha/i,'Badan Usaha Form Order','Nama dan logo PDF'],[/backup/i,'Autobackup','Jadwal dan hasil backup'],[/^riwayat aktivitas/i,'Riwayat Aktivitas','Catatan perubahan'],[/^video tutorial/i,'Video Tutorial Login','Tampil di halaman login'],[/^tampilan admin/i,'Tampilan Admin','Pakai tampilan baru atau lama'],[/^alat ukur/i,'Alat Ukur Performa','Kecepatan aplikasi'],
[/^kunci periode/i,'Kunci Periode','Kunci bulan yang sudah final'],[/^pemulihan regional/i,'Pemulihan Regional','Balikkan upload region'],[/^kembalikan checkpoint/i,'Kembalikan Checkpoint','Semua master balik ke titik sebelumnya'],[/^ganti kode induk/i,'Ganti Kode Induk & Hapus Dealer','Perubahan massal']];
const TAB={ap:'APPROVAL',h:'DATA HARIAN',d:'DEALER',b:'BRAND & PRODUK',r:'WILAYAH',kt:'KPI & TARGET',u:'PENGGUNA & AKSES',s:'SISTEM',x:'HATI-HATI'};
const KOLOM=[['h','b'],['d','r'],['kt','x'],['u'],['s']],BL=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'],HR=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
const tgl=d=>/^\d{4}-\d{2}-\d{2}/.test(d||'')?`${+d.slice(8,10)} ${BL[+d.slice(5,7)-1]}`:'—',beda=(a,b)=>Math.round((Date.parse(b+'T00:00:00Z')-Date.parse(a+'T00:00:00Z'))/864e5);
const wib=t=>{const d=new Date((+t||0)+7*36e5),h=new Date(Date.now()+7*36e5).toISOString().slice(0,10),i=d.toISOString();return (i.slice(0,10)===h?'hari ini':tgl(i))+' '+i.slice(11,16).replace(':','.')};
const hp=()=>innerWidth<=760;
let CUR='home',BUKA={},HOMEDATA=null; /* diingat selama aplikasi terbuka, supaya simpan yang memuat ulang halaman kembali ke panel yang sama */
try{CUR=sessionStorage.getItem('dsm-adm-tab')||'home'}catch(e){}

function pasang(K){
 const {wrap,list,nav,finder,items,GROUPS,UI,saveUi,iconOf,svg,P,esc}=K;
 const L=items.map(d=>{const f=d.dataset.feature||'',n=NAMA.find(x=>x[0].test(f)),sp=d.querySelector(':scope>summary>span'),tn=sp&&[...sp.childNodes].find(x=>x.nodeType===3&&x.textContent.trim());
  return {d,f,k:d.dataset.dsmGroup,s:+d.dataset.dsmSec||0,n:n?n[1]:(tn?tn.textContent.trim():f),h:n?n[2]:(sp?.querySelector('small')?.textContent||''),sa:!!sp?.querySelector('.dsmSA'),hay:(d.dataset.hay||'').toLowerCase()}});
 const per=k=>L.filter(p=>p.k===k),cari=re=>L.find(p=>re.test(p.f)),grup=GROUPS.filter(g=>per(g[0]).length),dari=d=>L.find(p=>p.d===d);
 if(CUR!=='home'&&!per(CUR).length)CUR='home';
 let p=null,q='',terpasang=null;
 wrap.classList.remove('dsmAdm8');wrap.classList.add('admB');document.getElementById('v6aBanner')?.remove();
 [nav,finder.closest('.adminFinder')||finder,list].forEach(e=>e.classList.add('admB-off'));
 const R=document.createElement('div');R.className='ab brg';R.setAttribute('data-nolabel','');
 R.innerHTML=`<div class="ab-hd"><div class="ab-h1"><div><b>ADMIN</b><small></small></div><label class="ab-cr">${svg('M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14M21 21l-5-5')}<input type="search" placeholder="Cari panel, misal: reset pin, target, backup" aria-label="Cari panel Admin"></label></div><div class="ab-tb" role="tablist"></div></div><div class="ab-is"></div>`;
 /* wadah panel: di luar .ab supaya gaya kerangka tidak ikut menimpa isi panel */
 const M=document.createElement('div');M.className='ab-m';M.innerHTML='<nav class="ab-sm ab brg" data-nolabel></nav><div class="ab-pn"><div class="ab-kb ab brg" data-nolabel></div><section class="ab-kt"><div class="ab-ph ab brg" data-nolabel></div><div class="adminFeature dsmDetailHost"></div></section></div>';
 wrap.prepend(R,M);if(window.dsmIsi)window.dsmIsi.pasang(L);
 const $=s=>R.querySelector(s),Q=$('.ab-cr input'),IS=$('.ab-is'),SM=M.querySelector('.ab-sm'),KB=M.querySelector('.ab-kb'),PH=M.querySelector('.ab-ph'),HOST=M.querySelector('.dsmDetailHost');

 /* ---- angka yang perlu dikerjakan ---- */
 function region(){let rs=[];try{rs=(REPORT?.regionStatus||[]).slice()}catch(e){}const mx=k=>rs.map(r=>r[k]).filter(Boolean).sort().pop()||'',st=mx('st'),so=mx('so');
  return {st,so,rows:rs.map(r=>({r:r.region,st:r.st,so:r.so,a:st?(r.st?beda(r.st,st):99):0,b:so?(r.so?beda(r.so,so):99):0})).sort((x,y)=>Math.max(y.a,y.b)-Math.max(x.a,x.b)||String(x.r).localeCompare(y.r))}}
 const ban=()=>(window.dsmAdminBanner||[]).filter(x=>x.go==='keamanan akun').map(x=>{const m=/^(\d+)\s+(.*)$/.exec(x.text);return {n:m?+m[1]:1,t:m?m[2]:x.text,m:x.lv==='r'}});
 function angka(){const g=region(),o={};const add=(re,n)=>{const x=cari(re);if(x&&n>0)o[x.f]=n};
  add(/^approval/i,+window.dsmApprovalPending||0);add(/^kelengkapan data/i,g.rows.filter(x=>x.a||x.b).length);add(/^region dealer/i,+window.dsmRegionCheckN||0);add(/^keamanan akun/i,ban().reduce((a,x)=>a+x.n,0));add(/^cek kesehatan/i,+(HOMEDATA?.health?.red)||0);return o}
 const bd=n=>n?`<i class="ab-bd">${n}</i>`:'';
 function tabs(){const A=angka(),sum=k=>per(k).reduce((a,x)=>a+(A[x.f]||0),0),tb=$('.ab-tb'),x=tb.scrollLeft;
  tb.innerHTML=[['home','BERANDA']].concat(grup.map(g=>[g[0],TAB[g[0]]||g[1].toUpperCase()])).map(t=>`<button type="button" role="tab" data-t="${t[0]}" aria-selected="${CUR===t[0]&&!q}" class="${CUR===t[0]&&!q?'on':''}">${esc(t[1])}${t[0]==='home'?'':bd(sum(t[0]))}</button>`).join('');tb.scrollLeft=x;return A}
 function tabTampak(){const tb=$('.ab-tb'),o=tb.querySelector('.on');if(o&&(o.offsetLeft<tb.scrollLeft||o.offsetLeft+o.offsetWidth>tb.scrollLeft+tb.clientWidth))tb.scrollLeft=Math.max(0,o.offsetLeft-60)}

 /* ---- Beranda Admin ---- */
 function beranda(A){const g=region(),H=HOMEDATA||{},t=[],tb=(m,n,a,b,go,x)=>{if(x)t.push({m,n,a,b,go,f:x.f})},n=+window.dsmApprovalPending||0,ap=window.dsmApprovalRinci;
  if(n){const r=[];if(ap){if(ap.TUTUP)r.push(ap.TUTUP+' dealer tutup');if(ap.CONTACT)r.push(ap.CONTACT+' kontak');if(ap.TRANSFER)r.push(ap.TRANSFER+' transfer')}const h=ap&&ap.tua?Math.floor((Date.now()-ap.tua)/864e5):0;tb(1,n,'approval menunggu',r.join(', ')+(h>0?` · paling lama ${h} hari`:''),'TINJAU',cari(/^approval/i))}
  if(H.publish&&H.publish.err)tb(1,'!','publikasi data gagal',String(H.publish.err).slice(0,90),'PERIKSA',cari(/^publikasi data/i));
  if(H.backup&&!H.backup.ok)tb(1,'!','backup belum jalan lebih dari 36 jam',H.backup.time?'Terakhir '+String(H.backup.time).slice(0,16):'Belum pernah ada backup lengkap','PERIKSA',cari(/backup/i));
  if(H.health&&H.health.red)tb(1,H.health.red,'masalah master','Bisa membuat publikasi gagal','PERIKSA',cari(/^cek kesehatan/i));
  ban().filter(x=>x.m).forEach(x=>tb(1,x.n,x.t,'','LIHAT',cari(/^keamanan akun/i)));
  const today=new Date(Date.now()+7*36e5).toISOString().slice(0,10),um=g.st?beda(g.st,today):0;if(um>=3)tb(um>=7,um,'hari data SELL THRU belum bertambah','Data terakhir '+tgl(g.st),'UPLOAD',cari(/^upload regional/i));
  const la=g.rows.filter(x=>x.a),lb=g.rows.filter(x=>x.b),nm=a=>a.slice(0,3).map(x=>x.r).join(', ')+(a.length>3?` dan ${a.length-3} lainnya`:'');
  if(la.length)tb(0,la.length,'region belum lengkap SELL THRU',nm(la),'LIHAT',cari(/^kelengkapan data/i));
  if(+window.dsmRegionCheckN)tb(0,+window.dsmRegionCheckN,'dealer regionnya tidak sejalan','Penjualannya bisa masuk region yang salah','PERIKSA',cari(/^region dealer/i));
  if(lb.length)tb(0,lb.length,'region belum lengkap SELL OUT',nm(lb),'LIHAT',cari(/^kelengkapan data/i));
  if(H.health&&!H.health.red&&H.health.orange)tb(0,H.health.orange,'data master perlu dicek','Tidak mendesak','LIHAT',cari(/^cek kesehatan/i));
  ban().filter(x=>!x.m).forEach(x=>tb(0,x.n,x.t,/authenticator/i.test(x.t)?'Login hanya dijaga PIN':'','LIHAT',cari(/^keamanan akun/i)));
  const k=[],kd=(j,v,s,c,re)=>{const x=cari(re);k.push(`<button type="button" class="${c?'y':'g'}" ${x?`data-p="${esc(x.f)}"`:'disabled'}><small>${j}</small><b>${esc(v)}</b><span>${esc(s)}</span></button>`)},N=g.rows.length;
  kd('SELL THRU',tgl(g.st),N?`${N-la.length} dari ${N} region lengkap`:'belum ada data',!N||la.length,/^kelengkapan data/i);kd('SELL OUT',tgl(g.so),N?`${N-lb.length} dari ${N} region lengkap`:'belum ada data',!N||lb.length,/^kelengkapan data/i);
  if(H.pub)kd('PUBLIKASI',H.pub.status==='err'?'Gagal':H.pub.status==='run'?'Berjalan':'Berhasil',H.pub.at?wib(H.pub.status==='err'&&H.pub.errAt||H.pub.at):'belum ada catatan',H.pub.status==='err',/^publikasi data/i);
  if(HOMEDATA&&cari(/^cek kesehatan/i))kd('MASTER',!H.cek?'Belum dicek':H.cek.red?H.cek.red+' masalah':H.cek.orange?H.cek.orange+' perlu dicek':'Sehat',H.cek?'dicek '+wib(H.cek.at):'buka Cek Kesehatan',!H.cek||H.cek.red||H.cek.orange,/^cek kesehatan/i);
  if(H.backup)kd('BACKUP',H.backup.ok?'Berhasil':'Perlu dicek',H.backup.time?tgl(String(H.backup.time))+' '+String(H.backup.time).slice(11,16).replace(':','.'):'belum pernah',!H.backup.ok,/backup/i);
  if(H.akses)kd('PENGGUNA',H.akses.n?H.akses.n+' tidak akses':'Semua aktif',(H.akses.hari||3)+' hari atau lebih',H.akses.n,/^riwayat akses/i);
  const pin=UI().pins.map(f=>L.find(x=>x.f===f)).filter(Boolean),rec=UI().recent.map(r=>L.find(x=>x.f===r.k)).filter(Boolean),fv=pin.length?pin:rec.slice(0,6);
  const ub=cari(/^upload regional/i),sel=(d,n)=>`<td class="${n?'tl':''}">${d?tgl(d):'Belum ada'}${n&&n<99?`<i>${n} hari</i>`:''}</td>`;
  const kt=k=>{const G=GROUPS.find(x=>x[0]===k),a=per(k);return a.length?`<section class="ab-p kt w-${k}"><button type="button" class="kh" data-t="${k}"><u>${svg(P[G[3]])}</u><b>${esc(TAB[k])}</b>${bd(a.reduce((s,x)=>s+(A[x.f]||0),0))}</button>${a.map(x=>`<button type="button" class="kp" data-p="${esc(x.f)}">${esc(x.n)}${bd(A[x.f])}</button>`).join('')}</section>`:''};
  const beres=[];if(N&&!la.length)beres.push('semua region lengkap SELL THRU');if(H.health&&!H.health.red&&!H.health.orange)beres.push('master sehat');if(H.backup&&H.backup.ok)beres.push('backup berhasil');if(!n&&cari(/^approval/i))beres.push('tidak ada approval menunggu');
  const sc=IS.querySelector('.rgw')?.scrollTop||0;
  IS.innerHTML=`<section class="kd">${k.join('')}</section><div class="g2"><section class="ab-p"><div class="ab-ph"><div><b>PERLU DIKERJAKAN</b><small>Yang paling penting di atas</small></div></div>${t.map(x=>`<button type="button" class="tg" data-p="${esc(x.f)}"><strong class="${x.m?'r':''}">${x.n}</strong><span>${esc(x.a)}${x.b?`<small>${esc(x.b)}</small>`:''}</span><em>${x.go}</em></button>`).join('')}${!HOMEDATA?'<div class="ok mu">Memeriksa kondisi data…</div>':beres.length?`<div class="ok">✓ ${t.length?'Sudah beres: ':''}${esc(beres.join(', '))}</div>`:''}</section>
  <section class="ab-p"><div class="ab-ph"><div><b>DATA PER REGION</b><small>Yang tertinggal di atas</small></div>${ub?`<button type="button" class="ab-bt" data-p="${esc(ub.f)}">UPLOAD</button>`:''}</div>${N?`<div class="rgw"><table class="rg"><thead><tr><th>REGION</th><th>SELL THRU</th><th>SELL OUT</th></tr></thead><tbody>${g.rows.map(x=>`<tr><td>${esc(x.r)}</td>${sel(x.st,x.a)}${sel(x.so,x.b)}</tr>`).join('')}</tbody></table></div>`:'<div class="ok mu">Belum ada data untuk periode yang dipilih.</div>'}</section></div>
  <section class="ab-p"><div class="ab-ph"><div><b>SERING DIPAKAI</b><small>${pin.length||!rec.length?'Tandai bintang di panel untuk menaruhnya di sini':'Terakhir dibuka. Tandai bintang di panel supaya menetap di sini'}</small></div></div><div class="fv">${fv.map(x=>`<button type="button" data-p="${esc(x.f)}"><u>${iconOf(x.f)}</u><span>${esc(x.n)}</span></button>`).join('')||'<p>Belum ada panel yang ditandai.</p>'}</div></section>
  <div class="kl">${KOLOM.map(c=>`<div>${c.map(kt).join('')}</div>`).join('')}</div>`;
  const w=IS.querySelector('.rgw');if(w)w.scrollTop=sc}
 function hasil(){const kata=q.split(/\s+/),ok=x=>{const h=x.hay+' '+(x.n+' '+x.h).toLowerCase();return kata.every(w=>h.includes(w))},mn=x=>(x.n+' '+x.h).toLowerCase().includes(q)?0:1,a=L.filter(ok).sort((x,y)=>mn(x)-mn(y));
  IS.innerHTML=`<section class="ab-p"><div class="ab-ph"><div><b>HASIL CARI</b><small>${a.length} panel</small></div></div>${a.map(x=>`<button type="button" class="sr" data-p="${esc(x.f)}">${iconOf(x.f)}<span>${esc(x.n)}<small>${esc(x.h)}</small></span><small>${esc(TAB[x.k]||'')}</small></button>`).join('')||'<div class="ok mu">Tidak ada panel yang cocok.</div>'}</section>`}

 /* ---- panel ---- */
 function lepas(){if(!terpasang)return;const c=HOST.querySelector(':scope>.adminFeatureContent');if(c)terpasang.d.append(c);HOST.replaceChildren();terpasang=null}
 function pasangIsi(x){if(terpasang===x)return;lepas();const c=x.d.querySelector(':scope>.adminFeatureContent');L.forEach(y=>{if(y!==x&&y.d.open)y.d.open=false});if(c)HOST.append(c);terpasang=x;if(!x.d.open)x.d.open=true;
  const r=[{k:x.f,t:Date.now()}].concat(UI().recent.filter(y=>y.k!==x.f)).slice(0,6);if(window.dsmUi&&window.dsmUi.prefs)window.dsmUi.prefs.recent=r;clearTimeout(wrap._recT);wrap._recT=setTimeout(()=>saveUi({recent:r}),1500)}
 function kepalaPanel(){const x=p;if(!x)return;const on=UI().pins.includes(x.f);
  PH.innerHTML=`<div><b>${esc(x.n.toUpperCase())}</b>${x.h?`<small>${esc(x.h)}</small>`:''}</div>${x.sa?'<i class="sa">SUPER ADMIN</i>':''}<button type="button" class="st ${on?'on':''}" data-pin aria-pressed="${on}" title="${on?'Lepas dari':'Taruh di'} SERING DIPAKAI" aria-label="${on?'Lepas dari':'Taruh di'} SERING DIPAKAI">${on?'★':'☆'}</button>`;
  const inf=HOST.querySelector(':scope>.adminFeatureContent>.ph .v7info,:scope>.adminFeatureContent .dsmMrgPanel>.ph .v7info');if(inf&&!inf.dataset.abk){const k=inf.cloneNode(true);k.dataset.abk='1';k.onclick=e=>{e.preventDefault();e.stopPropagation();inf.click()};PH.querySelector('b').append(k)}}
 function menu(A){const G=GROUPS.find(g=>g[0]===CUR);if(!G)return;let s=-1;SM.className='ab-sm ab brg w-'+CUR;SM.innerHTML=per(CUR).map(x=>{let h='';if(x.s!==s){s=x.s;const t=G[5][s]&&G[5][s][0];if(t)h=`<h5>${esc(t)}</h5>`}return h+`<button type="button" class="it ${p===x?'on':''}" data-p="${esc(x.f)}" ${p===x?'aria-current="true"':''}>${iconOf(x.f)}<span>${esc(x.n)}</span>${bd(A[x.f])}</button>`}).join('')}
 /* angka berubah: perbarui label saja, isi panel tidak disentuh supaya ketikan tidak hilang */
 function segar(){const A=tabs();if(q)return;if(CUR==='home')beranda(A);else menu(A)}
 function gambar(){const A=tabs();$('.ab-h1 small').textContent=(()=>{const d=new Date(Date.now()+7*36e5),i=d.toISOString();return `${HR[d.getUTCDay()]}, ${tgl(i)} ${i.slice(0,4)}`+(region().st?` · data s.d. ${tgl(region().st)}`:'')})();
  const g=per(CUR),satu=g.length===1,rumah=CUR==='home'||!!q;if(!rumah&&!p&&(satu||!hp())){p=g.find(x=>x.f===BUKA[CUR])||g[0]}
  IS.hidden=!rumah;M.hidden=rumah;if(q)hasil();else if(CUR==='home'){beranda(A);ambil()}
  if(rumah)return;
  M.classList.toggle('satu',satu);M.classList.toggle('isi',!!p);menu(A);KB.innerHTML=satu?'':`<button type="button" class="ab-bt" data-balik>‹ ${esc(TAB[CUR])}</button>`;M.querySelector('.ab-pn').hidden=!p;if(p){BUKA[CUR]=p.f;pasangIsi(p);kepalaPanel()}}
 function ambil(){if(ambil.j||typeof rpc!=='function')return;ambil.j=1;rpc('apiAdminHome',TOKEN).then(r=>{HOMEDATA=r||{}}).catch(()=>{HOMEDATA=HOMEDATA||{}}).then(()=>{if(wrap.isConnected)segar()})}
 /* pindah panel/tab: hanya naik bila kepala panel sudah tidak kelihatan */
 function kePuncak(){const e=hp()&&p?M:wrap,t=e.getBoundingClientRect().top,atas=(document.getElementById('tnBar')?.offsetHeight||document.querySelector('.topbar')?.offsetHeight||0)+10;if(t<atas-2)window.scrollTo(scrollX,Math.max(0,scrollY+t-atas))}
 function go(k){CUR=k==='home'||per(k).length?k:'home';try{sessionStorage.setItem('dsm-adm-tab',CUR)}catch(e){}p=null;if(q){q='';Q.value=''}gambar();tabTampak()}
 function goPanel(d){const x=d&&dari(d);if(!x)return;if(p===x&&terpasang===x&&!q&&CUR===x.k){if(!d.open)d.open=true;return}CUR=x.k;try{sessionStorage.setItem('dsm-adm-tab',CUR)}catch(e){}p=x;if(q){q='';Q.value=''}gambar();tabTampak()}
 wrap._dsmGo=go;wrap._dsmGoPanel=goPanel;
 wrap._dsmFind=s=>{const k=String(s||'').toLowerCase();for(const x of L){if(x.f.toLowerCase().includes(k))return[x.d];const y=(x.d._names||[]).find(z=>z[1].toLowerCase().includes(k));if(y)return[x.d,y[0]]}return[]};
 /* kode lain membuka panel dengan d.open=true */
 list.addEventListener('toggle',e=>{const d=e.target;if(d instanceof HTMLDetailsElement&&d.parentElement===list&&d.open&&(!terpasang||terpasang.d!==d))goPanel(d)},true);
 wrap.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!b.closest('.ab'))return;
  if(b.dataset.t){go(b.dataset.t);kePuncak()}else if(b.dataset.p){const x=L.find(y=>y.f===b.dataset.p);if(x){goPanel(x.d);kePuncak()}}
  else if('balik' in b.dataset){BUKA[CUR]=null;p=null;gambar();kePuncak()}
  else if('pin' in b.dataset){const a=UI().pins.slice(),i=a.indexOf(p.f);if(i>=0)a.splice(i,1);else a.push(p.f);if(window.dsmUi&&window.dsmUi.prefs)window.dsmUi.prefs.pins=a;saveUi({pins:a});kepalaPanel()}});
 Q.oninput=()=>{q=Q.value.trim().toLowerCase();gambar()};Q.onkeydown=e=>{if(e.key==='Escape'&&q){q='';Q.value='';gambar()}else if(e.key==='Enter'&&q){const f=IS.querySelector('.sr');if(f)f.click()}};
 const sg=()=>{if(wrap.isConnected)segar();else ['dsm-admin-issue','dsm-approval-badge','dsm-ui-prefs'].forEach(n=>window.removeEventListener(n,sg))};['dsm-admin-issue','dsm-approval-badge','dsm-ui-prefs'].forEach(n=>window.addEventListener(n,sg));
 let kecil=hp();const rz=()=>{if(!wrap.isConnected){window.removeEventListener('resize',rz);return}if(hp()!==kecil){kecil=hp();gambar()}};window.addEventListener('resize',rz);
 gambar();tabTampak();
}
async function ganti(v,b){const tanya=v==='lama'?'Kembali ke tampilan Admin yang lama?\n\nBerlaku untuk semua Admin. Bisa diganti lagi kapan saja di Sistem › Tampilan Admin.':'Pakai tampilan Admin yang baru?\n\nBerlaku untuk semua Admin.';
 const ok=typeof dsmConfirm==='function'?await dsmConfirm(tanya):confirm(tanya);if(!ok)return;const t=b.textContent;b.disabled=true;b.textContent='MENGGANTI…';
 try{await rpc('apiAdminTampilanSave',TOKEN,v);await render();window.scrollTo(0,0)}catch(e){b.disabled=false;b.textContent=t;if(typeof fail==='function')fail(e)}}
window.dsmAdminBaru={pasang,ganti};
})();
