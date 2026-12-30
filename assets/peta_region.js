/* Beranda › WILAYAH, desktop: PETA PENJUALAN di bawah tabel BRAND PER REGION (30 Des 2026, mockup dsm-beranda-peta-3d-v3).
   Semua angka diambil dari hasil hitung tabel (dsmBrandRegion.data), jadi selalu sama dengan tabelnya. Mesin 3D (assets/peta/peta3d.js) baru diunduh saat panel mendekati layar.
   Panel (R) dipakai ulang setiap Beranda digambar ulang supaya peta tidak dibuat dari awal. HP tidak memuat apa pun. */
(function(){
 'use strict';
 if(window.dsmPetaRegion)return;
 const VER=(document.currentScript&&document.currentScript.dataset.peta)||'',E=s=>esc(String(s??'')),NM=s=>String(s||'').trim().toUpperCase();
 const p1=v=>v==null||!isFinite(v)?'—':(Math.round(v*10)/10).toLocaleString('id-ID',{minimumFractionDigits:1,maximumFractionDigits:1})+'%',kl=v=>v==null?'n':v>=100?'g':v>=80?'w':'r',HX={g:'#12866A',w:'#D9980F',r:'#D2453F',n:'#A3AEBB'};
 let R=null,X=null,P=null,muat=null,IO=null;
 const $=k=>R.querySelector(`[data-pt="${k}"]`),sg=v=>(v>0?'+':v<0?'-':'')+X.F(Math.abs(v)),gr=r=>X.noo?(r.df?sg(r.df):'0'):r.g==null?'—':(r.g>=0?'▲ ':'▼ ')+p1(Math.abs(r.g));
 const nada=r=>X.T?kl(r.proj):X.noo?(r.df>0?'g':r.df<0?'r':'w'):r.g==null?'n':r.g>=5?'g':r.g>=-5?'w':'r',nd=v=>v<0?'dn':v>0?'up':'';
 function buatPanel(){R=document.createElement('section');R.className='pt3';R.dataset.nolabel='';R.innerHTML=`<div class="pt-hd"><div><b>PETA PENJUALAN</b><small data-pt="ket"></small></div><div class="pt-al"><div class="pt-pr"><select class="fi" data-pt="pr" aria-label="Region"><option value="">Semua Region</option></select></div><button type="button" class="pt-kb" data-pt="full">LAYAR PENUH</button></div></div>
  <div class="pt-bd"><div class="pt-ct" data-pt="ctl"></div><div class="pt-wd"><div class="pt-jl"><em>KINERJA WILAYAH NASIONAL</em><h2>Capaian <span data-pt="jml"></span> di Indonesia</h2><div class="pt-sub" data-pt="sub"></div></div>
  <div class="pt-pt gs" data-pt="pt"><svg data-pt="grs" aria-hidden="true"></svg><div class="pt-lbs" data-pt="lbs"></div><div class="pt-tg" data-pt="tg"></div><div class="pt-nv"><button type="button" data-pt="z+" aria-label="Perbesar">+</button><button type="button" data-pt="z-" aria-label="Perkecil">−</button><button type="button" data-pt="z0" aria-label="Kembali ke posisi awal" title="Posisi awal"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8M6 9v11h12V9"/></svg></button></div>
  <div class="pt-ak"><button type="button" class="pt-kb" data-pt="put">PUTAR OTOMATIS</button><button type="button" class="pt-kb" data-pt="gsr">PUTAR PETA</button><button type="button" class="pt-kb" data-pt="tur">TUR REGION</button></div></div><div class="pt-sd" data-pt="sd"></div></div><p class="pt-nt" data-pt="nt"></p></div>`;
  $('pr').addEventListener('change',e=>{if(P)P.pilih(e.target.value||null);});
  $('full').addEventListener('click',()=>penuh(!R.classList.contains('penuh')));
  R.addEventListener('click',e=>{if(e.target.closest('[data-pt=lagi]'))unduh();});}
 let y0=0;/* tinggi tempatnya ditahan saat layar penuh supaya halaman di belakang tidak memendek lalu loncat */
 function penuh(on){const w=R.parentNode;if(on){y0=window.scrollY;if(w&&w.style)w.style.minHeight=R.offsetHeight+'px';}R.classList.toggle('penuh',on);document.documentElement.classList.toggle('pt3-penuh',on);$('full').textContent=on?'TUTUP LAYAR PENUH':'LAYAR PENUH';if(!on){if(w&&w.style)w.style.minHeight='';window.scrollTo(0,y0);}else tinggi=w&&w.style?w.style.minHeight:'';}
 let tinggi='';
 const tunggu=t=>{const e=$('tg');e.innerHTML=t;e.hidden=!t;};
 function unduh(){if(P||muat)return;tunggu('<i></i>Memuat peta…');muat=new Promise((ok,no)=>{if(window.dsmPeta3d)return ok();const s=document.createElement('script');s.src='assets/peta/peta3d.js?v='+VER;s.onload=ok;s.onerror=()=>{s.remove();no();};document.head.appendChild(s);})
  .then(()=>{P=window.dsmPeta3d.buat(R,{v:VER,siap:()=>tunggu(P&&!P.gl?TANPA:''),gagal:()=>tunggu('Gambar peta belum bisa dimuat. Muat ulang halaman untuk mencoba lagi.'),pilih:kartu,keluar:()=>penuh(false)});if(!P.gl){tunggu(TANPA);R.classList.add('no3d');}kirim();})
  .catch(e=>{console.error('[DSM] peta',e);tunggu('Peta belum bisa dimuat. <button type="button" class="pt-kb" data-pt="lagi">COBA LAGI</button>');}).then(()=>{muat=null;});}
 const TANPA='Perangkat ini tidak mendukung tampilan 3D. Pilih region lewat daftar di kanan atas.';
 /* ---- kartu rincian region ---- */
 function kartu(k){const s=$('pr');if(s.value!==(k||'')){s.value=k||'';const i=s.parentNode.querySelector('.ss-in');if(i&&document.activeElement!==i)i.value=s.options[s.selectedIndex]?s.options[s.selectedIndex].text:'';}
  const sd=$('sd'),r=k&&X&&X.rows.find(x=>NM(x.a)===k);if(!r){sd.innerHTML='';return;}
  const D=X.D,rr=D.run?r.m/D.run:0,F=X.F,q=(a,b,c)=>`<div><small>${a}</small><b class="${c||''}">${b}</b></div>`,n=nada(r),nm={g:'AMAN',w:'PERLU DIKEJAR',r:'TERTINGGAL',n:'TANPA TARGET'}[n],tr=r.df>0?'NAIK':r.df<0?'TURUN':'TETAP';
  const B=X.d.brands.map(b=>({b,...X.brand(r.k,b)})).filter(x=>x.t||x.m||x.l),u=x=>X.T?x.proj:X.noo?x.df:x.g;B.sort((a,b)=>(u(a)??1e9)-(u(b)??1e9)||b.m-a.m);const mx=Math.max(1e-9,...B.map(x=>x.m));
  sd.innerHTML=`<div class="pt-kp"><div><h3>${E(r.a)}</h3><small>${E(r.b||'')}</small></div><span class="pt-st ${n}">${X.T?nm:tr}</span></div><div class="pt-in">${X.T&&r.t>0?`<div class="pt-bg"><b>${p1(r.cap)}</b><span>tercapai, proyeksi ${p1(r.proj)}</span></div><div class="pt-br" style="--k:${HX[n]}"><u style="width:${Math.max(0,Math.min(100,r.proj||0))}%"></u><i style="width:${Math.max(0,Math.min(100,r.cap||0))}%"></i><em style="left:${Math.min(100,X.tg)}%"></em></div><div class="pt-nm">${q('TARGET',F(r.t))}${q('AKTUAL',F(r.m))}${q('KURANG',F(r.gap))}${q('RATA-RATA / HARI',F(rr))}${q('BUTUH / HARI',F(r.need),r.need>rr?'dn':'')}${q('VS BULAN LALU',gr(r),nd(r.df))}</div>`
   :`<div class="pt-bg pt-b0"><b>${F(r.m)}</b><span class="${nd(r.df)}">${gr(r)} vs bulan lalu</span></div><div class="pt-nm">${q('LMTD',F(r.l))}${q('SELISIH',sg(r.df),nd(r.df))}${q('PROYEKSI',F(r.pr))}</div>`}
   ${B.length?`<div class="pt-lb">${X.T?'% PROYEKSI':X.noo?'SELISIH':'GROWTH'} PER BRAND, TERENDAH DULU</div>${B.map(x=>`<div class="pt-bn"><span title="${E(x.b)}">${E(x.b)}</span><div><i style="width:${X.T?Math.max(0,Math.min(100,x.proj||0)):Math.max(0,x.m/mx*100)}%;background:${HX[nada(x)]}"></i></div><span>${X.T?p1(x.proj):gr(x)}</span></div>`).join('')}`:''}</div>
   <div class="pt-kk"><button type="button" class="pt-kb" data-pt="tutup">TUTUP</button>${r.kunci?'<span>Rincian hanya untuk region cakupan Anda</span>':`<button type="button" class="pt-kb p" data-v6xd="${E(r.k)}">BUKA RINCIAN REGION</button>`}</div>`;}
 /* ---- kirim angka tabel ke peta ---- */
 const rapi=r=>({...r,a:NM(r.a)});
 function kirim(){if(!X)return;const bt=(at,v,on,t)=>`<button type="button" ${at}="${E(v)}" class="${on?'on':''}" aria-pressed="${on}">${E(t)}</button>`;
  $('ket').textContent=`${X.B==='ALL'?'Semua brand':X.B} · ${X.L} · mengikuti BRAND dan INDIKATOR yang dipilih`;
  $('ctl').innerHTML=`<div><span>BRAND</span><p>${[['ALL','SEMUA']].concat(X.d.brands.map(b=>[b,b])).map(b=>bt('data-v6xbrand',b[0],b[0]===X.B,b[1])).join('')}</p></div><div><span>INDIKATOR</span><p>${V6XI.map(z=>bt('data-v6xind',z[0],z[0]===X.I,z[1])).join('')}</p></div>`;
  if(!P){$('jml').textContent=X.rows.filter(r=>!r.gn).length+' Region';return;}const di=X.rows.filter(r=>P.ada(NM(r.a))),luar=X.rows.filter(r=>!P.ada(NM(r.a))&&(r.m||r.t));
  $('jml').textContent=di.length+' Region';const s=$('pr'),v=P.pilihan()||'',ops=di.map(r=>NM(r.a)).sort((a,b)=>a.localeCompare(b,'id')),kunci=ops.join('|');
  if(s.dataset.k!==kunci){s.dataset.k=kunci;s.innerHTML='<option value="">Semua Region</option>'+ops.map(k=>`<option value="${E(k)}">${E(k)}</option>`).join('');s.value=v;if(typeof dsmSearchable==='function')dsmSearchable(s,'Cari region…');}
  $('nt').textContent=`Label: AKTUAL | ${X.T?'% CAPAI. Lingkaran merah: tiga proyeksi terendah':X.noo?'SELISIH':'GROWTH'}. Abu-abu: belum ada data.${luar.length?` Angka nasional sudah termasuk ${luar.map(r=>`${r.a} ${X.F(r.m)}`).join(', ')} yang tidak punya letak di peta.`:''}`;
  P.atur({T:X.T,noo:X.noo,L:X.L,tg:X.tg,F:X.F,gr,rows:X.rows.map(rapi),tot:X.tot});}
 /* ---- pasang ---- */
 function pasang(){const lepas=()=>{if(R&&R.classList.contains('penuh'))penuh(false);};let tb=null;try{tb=document.querySelector('#view #v6xbpbpanel');}catch(e){}
  if(!tb||isMobile()||!window.dsmBrandRegion||!dsmBrandRegion.data){lepas();return;}
  X=dsmBrandRegion.data();if(!X||!X.rows.length){lepas();return;}
  if(!R)buatPanel();const w=document.createElement('div');w.className='v6xaksi pt3-w';w.dataset.v7tab='w';if(R.classList.contains('penuh'))w.style.minHeight=tinggi;w.append(R);tb.after(w);
  const h=tb.querySelector('.v6xsec');if(h&&!h.querySelector('.pt3-li')){const b=document.createElement('button');b.type='button';b.className='pt3-li';b.textContent='LIHAT PETA';b.onclick=()=>{unduh();window.scrollTo({top:Math.max(0,R.getBoundingClientRect().top+scrollY-120),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});};h.append(b);}
  kirim();
  if(!P){if(IO)IO.disconnect();IO=new IntersectionObserver(e=>{if(e.some(q=>q.isIntersecting)){IO.disconnect();unduh();}},{rootMargin:'150px 0px'});IO.observe(R);}}
 try{mobileViewport.addEventListener('change',()=>{if(isMobile()){if(R){penuh(false);const w=R.parentNode;if(w)w.remove();}}else pasang();});}catch(e){}
 /* pindah halaman atau membuka rincian region saat layar penuh: kembalikan tampilan halaman */
 document.addEventListener('click',e=>{if(R&&R.classList.contains('penuh')&&e.target.closest&&e.target.closest('.pt3 [data-v6xd]'))penuh(false);},true);
 window.dsmPetaRegion={pasang};
})();
