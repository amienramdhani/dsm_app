/* Popup detail dealer, desktop dan HP (26 Des 2026, mockup dsm-popup-dealer-desktop-v2 dan dsm-popup-dealer-hp-v1).
   Dipanggil detail(id) di dsm.js: window.dsmDealerPopup.buka({id,c,period,selection,token}). Tanpa berkas ini detail() kembali ke tampilan lama.
   Isi tab STATUS sengaja sama persis dengan sebelumnya (assets/dealer_status.js). Formulir tutup dealer, catat order, dan ubah kontak memakai fungsi yang sudah ada. */
(function(){
 'use strict';
 if(window.dsmDealerPopup)return;
 const E=s=>esc(String(s??'')),BL=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'],hp=()=>isMobile();
 const N=v=>v==null?'—':num(v),NZ=v=>v?num(v):'<span class="dp-mu">—</span>',bln=p=>BL[+p.slice(5,7)-1]+' '+p.slice(0,4);
 const ada=v=>v!==null&&v!==undefined&&v!==''&&isFinite(v);
 const pn=(t,s,b,x)=>`<section class="rk-p"><div class="rk-h"><div><b>${t}</b>${s?`<small>${s}</small>`:''}</div>${x||''}</div><div class="rk-b">${b}</div></section>`;
 const tb=(H,B,F,c)=>`<div class="b-tw rr-gs"><table class="b-t at-t ${c||''}"><thead><tr>${H.map(h=>`<th class="${h[1]||''}">${h[0]}</th>`).join('')}</tr></thead><tbody>${B}</tbody>${F?`<tfoot>${F}</tfoot>`:''}</table></div>`;
 const tr=(H,r,x)=>`<tr ${x||''}>${r.map((v,i)=>`<td class="${H[i][1]||''}">${v}</td>`).join('')}</tr>`;
 const seg=(at,L,on)=>`<div class="b-sg rr-gs">${L.map(x=>`<button type="button" data-${at}="${E(x[0])}" class="${x[0]===on?'on':''}" aria-pressed="${x[0]===on}">${E(x[1])}</button>`).join('')}</div>`;
 const tunggu=t=>`<p class="b-nt at-ld"><i></i>${t}</p>`,gagal=(e,k)=>`<p class="b-nt">${E(e&&e.message||'Belum bisa dimuat')}</p><button type="button" class="at-mr" data-dp="lagi" data-k="${k}">COBA LAGI</button>`;
 const chip=s=>s?`<span class="dp-cp ${{ACTIVE:'g',NOO:'b',PASSIVE:'w',IDLE:'w',INACTIVE:'r',TUTUP:'r'}[s]||'a'}">${E(s)}</span>`:'—';
 let P=null;
 const el=()=>document.querySelector('#mbody .dpx'),hidup=p=>P===p&&TOKEN===p.token&&!!el();
 const kotak=(k,b)=>`<div class="brg rk at ${hp()?'hp':''}" data-nolabel>${b}</div>`;
 /* ---- pemilik per brand ---- */
 function pemilik(c){const L=Array.isArray(c.picByBrand)?c.picByBrand:Object.entries(c.brandOwners||{}).map(([b,o])=>({brand:b,nik:o&&o.nik||'',nama:o&&o.nama||'',region:o&&o.subRegion||'',effectiveFrom:o&&o.effectiveFrom||''})),m={};L.forEach(x=>{m[x.brand]=x;});const u=(BOOT.people||[]).find(p=>String(p.nik)===String(c.nik));return {L,m,utama:u?u.nama:c.nik?c.nik:''};}
 const st=(c,b)=>(c.bs||{})[b]||((c.ds||{}).bs||{})[b]||'';
 /* ---- data yang diambil sekali per popup ---- */
 function ambil(p,k,f){if(p.d[k]||p.e[k]||p.j[k])return;p.j[k]=true;f().then(r=>{p.d[k]=r;}).catch(e=>{p.e[k]=e;}).then(()=>{p.j[k]=false;if(hidup(p))isi();});}
 const mulai=p=>{const t=new Date(+p.period.slice(0,4),+p.period.slice(5)-12,1);return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0');};
 const muat={
  h:p=>ambil(p,'h',()=>rpc('apiDealerHistory',p.token,p.selection,'ALL',mulai(p),p.period,0,'',{customer:p.id,dateMode:'FULL',pageSize:50})),
  k:p=>ambil(p,'k',()=>rpc('apiDealerStock',p.token,p.period,p.selection,p.id)),
  c:p=>ambil(p,'c',()=>rpc('apiDealerContact',p.token,p.id)),
  t:p=>ambil(p,'t',()=>rpc('apiTransactions',p.token,p.period,p.selection,p.id,p.hal,null,null,null))};
 /* ---- histori: bentuk {bulan, st, so, omzet} untuk satu brand atau semua ---- */
 function riwayat(brand){const r=P.d.h;if(!r)return null;const w=(r.rows||[]).find(x=>x.id===P.id),s=w?(brand==='ALL'?w:(w.brandMetrics||{})[brand]||{}):{};
  return (r.months||[]).map((m,i)=>({p:m.period,st:m.stCut?+(s.st||[])[i]||0:null,so:m.soCut?+(s.so||[])[i]||0:null,omzet:m.stCut?+(s.omzet||[])[i]||0:null}));}
 function grafik(M,w){const n=M.length,W=w||350,g=(W-8)/n,mx=Math.max(1,...M.map(x=>Math.max(x.st||0,x.so||0))),q=v=>v/mx*106,b=Math.min(22,g*.36);
  return `<svg class="dp-gr" viewBox="0 0 ${W} 150" role="img" aria-label="SELL THRU dan SELL OUT per bulan" font-size="9.5">${M.map((x,i)=>{const c=4+g*(i+.5);return `<g><title>${E(bln(x.p))}: SELL THRU ${N(x.st)}, SELL OUT ${N(x.so)}</title>${x.st==null?'':`<rect x="${c-b-1}" y="${128-q(x.st)}" width="${b}" height="${q(x.st)}" rx="2" fill="#1E5FB8"/>`}${x.so==null?'':`<rect x="${c+1}" y="${128-q(x.so)}" width="${b}" height="${q(x.so)}" rx="2" fill="#E08A4B"/>`}<text x="${c}" y="${122-q(Math.max(x.st||0,x.so||0))}" text-anchor="middle" fill="#10294A">${N(x.st)}</text><text x="${c}" y="144" text-anchor="middle" fill="#5A6B80">${BL[+x.p.slice(5,7)-1]}</text></g>`;}).join('')}</svg><div class="b-lg"><span><i style="background:#1E5FB8"></i>SELL THRU</span><span><i style="background:#E08A4B"></i>SELL OUT</span></div>`;}
 const tungguH=()=>P.e.h?gagal(P.e.h,'h'):tunggu('Memuat histori…');
 /* ---- RINGKASAN ---- */
 function ringkasan(){const c=P.c,h=hp(),q=c.current,so=ada(q.sellout)?+q.sellout:null,ps=so!=null&&q.qty>0?Math.round(so/q.qty*100)+'% dari SELL THRU':'',kt=(a,b,s)=>`<div><small>${a}</small><b>${b}</b><span>${s||''}</span></div>`;
  const cut=REPORT.coverage&&REPORT.coverage.cutoff,jd=c.jeda==null?'':c.jeda===0?'di tanggal data terakhir':num(c.jeda)+' hari sebelum data terakhir';
  const atas=pn('BULAN INI',`${E(bulan(P.period))}${cut?' · data s.d. '+tgl(cut):''}`,`<div class="dp-kg ${h?'dua':''}">${kt('SELL THRU',num(q.qty),'unit, semua brand perangkat')}${kt('OMZET',moneyShort(q.omzet),'termasuk aksesori')}${kt('SELL OUT',soNum(q.sellout),[E(String(soNote()||'').replace(/<[^>]*>/g,'')),ps].filter(Boolean).join(', '))}${h?'':kt('NOO',num(q.noo),'brand yang baru pertama order')}${kt('ORDER TERAKHIR',c.last?tgl(c.last):'—',c.last?jd:'belum ada order')}</div>`);
  const O=pemilik(c),B=c.brands||[],kos=b=>!b.qty&&!b.omzet&&!b.noo&&!(ada(b.sellout)&&+b.sellout),K=B.filter(kos),L=P.semua||K.length===B.length?B:B.filter(b=>!kos(b));
  const pic=b=>{const o=O.m[b];if(!o)return E(O.utama||'—');const x=[o.region&&o.region!==c.subRegion?o.region:'',o.effectiveFrom?'sejak '+tgl(o.effectiveFrom):''].filter(Boolean).join(' · ');return E(o.nama||o.nik||'—')+(x?`<small>${E(x)}</small>`:'');};
  const H=[['BRAND','l'],...(h?[]:[['STATUS','l'],['PIC SALES','l']]),['SELL THRU'],['OMZET (Rp)'],['NOO'],['SELL OUT']],F=['TOTAL',...(h?[]:['','']),num(q.qty),num(Math.round(q.omzet)),NZ(q.noo),soNum(q.sellout)];
  const per=pn('PER BRAND',h?'':'Status, PIC, dan penjualan bulan ini',tb(H,L.map(b=>tr(H,[E(b.brand),...(h?[]:[chip(st(c,b.brand)),pic(b.brand)]),NZ(b.qty),NZ(Math.round(b.omzet)),NZ(b.noo),ada(b.sellout)?NZ(+b.sellout):soNum(b.sellout)])).join(''),tr(H,F))+(K.length&&K.length<B.length?`<button type="button" class="dp-lk" data-dp="kosong">${P.semua?'SEMBUNYIKAN':'TAMPILKAN'} ${K.length} BRAND TANPA TRANSAKSI</button>`:''));
  if(h){const D=O.L.filter(x=>String(x.nik)!==String(c.nik)),HP=[['BRAND','l'],['PIC SALES','l'],['SUB REGION','l'],['EFEKTIF']];return atas+per+(D.length?pn('PIC PER BRAND','Brand yang PIC-nya berbeda dari pemilik dealer',tb(HP,D.map(x=>tr(HP,[E(x.brand),E(x.nama||x.nik||'—'),E(x.region||'—'),x.effectiveFrom?tgl(x.effectiveFrom):'—'])).join(''))):'');}
  const M=riwayat('ALL');return atas+`<div class="dp-2">${per}<div class="dp-kn">${pn('HISTORI 6 BULAN','SELL THRU dan SELL OUT, semua brand',M?grafik(M.slice(-6)):tungguH())}${kontak()}</div></div>${bulanan()}`;}
 /* ---- histori bulanan per brand (desktop), pengganti panel "Histori penjualan bulanan per brand" lama ---- */
 function bulanan(){const r=P.d.h,ph=`<div class="dp-pl">${seg('dpm',[['st','SELL THRU'],['so','SELL OUT'],['omzet','OMZET']],P.met)}${seg('dpr',[['6','6 BULAN'],['12','12 BULAN']],String(P.rng))}</div>`;if(!r)return pn('HISTORI PENJUALAN BULANAN PER BRAND','Per bulan',tungguH());
  const B=(r.displayBrands||r.brands||[]),D=B.map(b=>({b,m:riwayat(b).slice(-P.rng)})),A=D.filter(x=>x.m.some(y=>y[P.met])),S=A.length?A:D,G=A.length?D.filter(x=>!A.includes(x)):[],T=riwayat('ALL').slice(-P.rng),k=P.met,v=x=>x==null?'—':x?num(Math.round(x)):'<span class="dp-mu">—</span>',sum=L=>L.reduce((a,x)=>a+(x[k]||0),0),n=T.filter(x=>x[k]!=null).length,tt=sum(T);
  const BC=(window.V8BRC||{}),wn=b=>BC[String(b).toUpperCase()]||['#33475F','#EEF1F5','#FAFBFC'],H=[['BULAN','l'],...S.map(x=>[E(x.b)]),['TOTAL']],warna=h=>{let i=0;return h.replace(/<(th|td) class="">/g,(a,t)=>{const x=S[i%(S.length+1)];i++;return x?`<${t} class="dp-br" style="--d:${wn(x.b)[0]};--l:${wn(x.b)[1]};--s:${wn(x.b)[2]}">`:`<${t} class="dp-to">`;});};
  return pn('HISTORI PENJUALAN BULANAN PER BRAND',(k==='omzet'?'Rupiah':'Unit')+` per bulan, rata-rata ${n?num(Math.round(tt/n)):0} per bulan`,warna(tb(H,T.map((m,i)=>tr(H,[bln(m.p)+(m.p===P.period?'<small>periode dipilih</small>':''),...S.map(x=>v(x.m[i][k])),`<b>${v(m[k])}</b>`])).reverse().join(''),tr(H,[`TOTAL ${n} BULAN`,...S.map(x=>v(sum(x.m))),v(tt)]),'dp-hb'))+(G.length?`<p class="dp-pu"><span>Belum pernah ambil dalam ${P.rng} bulan terakhir: <b>${G.map(x=>E(x.b)).join(', ')}</b></span><em>PELUANG</em></p>`:''),ph);}
 /* ---- HISTORI (HP) ---- */
 function histori(){const r=P.d.h;if(!r)return pn('HISTORI 6 BULAN','SELL THRU dan SELL OUT',tungguH());const w=(r.rows||[]).find(x=>x.id===P.id),ab=(r.displayBrands||r.brands||[]).filter(b=>{const m=(w&&w.brandMetrics||{})[b]||{};return [...(m.st||[]),...(m.so||[])].some(Boolean);}),b=P.brand==='ALL'||ab.includes(P.brand)?P.brand:'ALL';
  const A=riwayat(b),M=A.slice(-6),s=k=>M.reduce((a,x)=>a+(x[k]||0),0),a=s('st'),o=s('so'),H=[['BULAN','l'],['SELL THRU'],['GROWTH'],['SELL OUT']],kt=(x,y)=>`<div><small>${x}</small><b>${y}</b></div>`;
  return pn('HISTORI 6 BULAN','SELL THRU dan SELL OUT',seg('dpb',[['ALL','SEMUA']].concat(ab.map(x=>[x,x])),b)+`<div class="at-k3">${kt('SELL THRU',num(a))}${kt('SELL OUT',num(o))}${kt('% SELL OUT',a?Math.round(o/a*100)+'%':'—')}</div>${grafik(M)}`+tb(H,M.map((x,i)=>{const y=A[A.length-M.length+i-1],g=y&&y.st&&x.st!=null?(x.st-y.st)/y.st*100:null;return tr(H,[bln(x.p),N(x.st),g==null?'—':`<span class="${g<0?'dn':g>0?'up':''}">${g<0?'▼':'▲'} ${num(Math.round(Math.abs(g)))}%</span>`,N(x.so)]);}).reverse().join(''),tr(H,['TOTAL',num(a),'',num(o)]))+'<p class="b-nt">Growth dibanding bulan sebelumnya. Bulan berjalan belum penuh.</p>');}
 /* ---- STOK ---- */
 function stok(){const r=P.d.k;if(!r)return pn('STOK','',P.e.k?gagal(P.e.k,'k'):tunggu('Memuat stok…'));if(!r.ready)return pn('STOK','',`<p class="b-nt">${E(r.message||'Data belum tersedia.')}</p>`);
  const h=hp(),L=r.rows||[],W={HABIS:'r','PERLU CEK DATA':'r',MENIPIS:'r',CUKUP:'g','STOK TINGGI':'w'},H=[...(h?[]:[['BRAND','l']]),['TYPE','l'],['STOK'],[h?'SELL OUT<br>30 HARI':'SELL OUT 30 HARI'],[h?'DOS<br>(HARI)':'DOS (HARI)'],['KONDISI']],s=k=>num(L.reduce((n,x)=>n+(x[k]||0),0));
  return pn('STOK',`Perkiraan posisi ${tgl(r.asof)} · SELL THRU s.d. ${tgl(r.stCut)}, SELL OUT s.d. ${tgl(r.soCut)}`,L.length?tb(H,L.map(x=>tr(H,[...(h?[]:[E(x.brand)]),E(x.type)+(h?`<small>${E(x.brand)}</small>`:''),num(x.stock),NZ(x.sellout),x.dos==null?'—':num(Math.round(x.dos)),`<span class="dp-cp ${W[x.status]||'a'}">${E(x.status)}</span>`])).join(''),tr(H,[...(h?[]:['']),'TOTAL',s('stock'),s('sellout'),'','']).replace('<td class="l"></td><td class="l">TOTAL</td>','<td class="l" colspan="2">TOTAL</td>')):'<p class="b-nt">Belum ada stok tercatat.</p>');}
 /* ---- TRANSAKSI ---- */
 function transaksi(){const r=P.d.t;if(!r)return pn('TRANSAKSI BULAN INI','',P.e.t?gagal(P.e.t,'t'):tunggu('Memuat transaksi…'));const h=hp(),L=r.rows||[],nm=t=>{const b=String(t.brand||''),y=String(t.type||'');return y.toUpperCase().startsWith(b.toUpperCase())?y:(b+' '+y).trim();};let b;
  if(!L.length)b='<p class="b-nt">Belum ada transaksi di periode ini.</p>';
  else if(h){const G=[];L.forEach(t=>{const k=[t.date,t.sj,t.company].join('|'),g=G[G.length-1];if(g&&g.k===k)g.r.push(t);else G.push({k,t,r:[t]});});b=G.map(g=>`<div class="dp-sj"><p><b>${tgl(g.t.date)}</b><span>${E(g.t.sj||'—')}<small>${E(g.t.company||'—')}</small></span></p>${g.r.map(t=>`<div><span>${E(nm(t))}</span><span>${num(t.qty)} unit</span><span>${rupiah(t.amount)}</span></div>`).join('')}</div>`).join('')+`<div class="dp-tt"><b>TOTAL</b><b>${num(r.totals.qty)} unit</b><b>${rupiah(r.totals.amount)}</b></div>`;}
  else{const H=[['TANGGAL','l'],['NOMOR SJ','l'],['BADAN USAHA','l'],['BRAND','l'],['TYPE','l'],['QTY'],['OMZET (Rp)']];b=tb(H,L.map(t=>tr(H,[tgl(t.date),E(t.sj||'—'),E(t.company||'—'),E(t.brand),E(t.type),num(t.qty),num(Math.round(t.amount))])).join(''),`<tr><td class="l" colspan="5">TOTAL</td><td>${num(r.totals.qty)}</td><td>${num(Math.round(r.totals.amount))}</td></tr>`,'dp-tx');}
  const z=+r.pageSize||50,a=r.total?r.page*z+1:0,e=Math.min(r.page*z+z,r.total),dv=r.totals&&r.totals.deviceQty;
  return pn('TRANSAKSI BULAN INI',h?'Per surat jalan, terbaru dulu':'Terbaru dulu',b+(r.total?`<div class="dp-pg"><span>${num(a)}–${num(e)} dari ${num(r.total)}${dv!=null&&dv!==r.totals.qty?` · device ${num(dv)}, aksesori ${num(r.totals.qty-dv)}`:''}</span>${r.total>z?`<div class="b-sg"><button type="button" data-dp="hal" data-n="${r.page-1}" ${r.page===0?'disabled':''}>SEBELUMNYA</button><button type="button" data-dp="hal" data-n="${r.page+1}" class="on" ${(r.page+1)*z>=r.total?'disabled':''}>BERIKUTNYA</button></div>`:''}</div>`:''));}
 /* ---- KONTAK ---- */
 function kontak(){const r=P.d.c,c=P.c,h=hp();if(!r)return pn(h?'KONTAK DAN ALAMAT':'KONTAK','',P.e.c?gagal(P.e.c,'c'):tunggu('Memuat kontak…'));const v=r.values||{},L={PENDING:'Menunggu persetujuan',APPROVED:'Disetujui',REJECTED:'Ditolak'},b=(a,x)=>`<small>${a}</small><span>${E(x||'')||'<i class="dp-mu">belum diisi</i>'}</span>`;
  const bt=(r.canSubmit?'<button type="button" class="at-mr" data-dp="ajukan">AJUKAN PERUBAHAN KONTAK</button>':'')+(r.canEdit?'<button type="button" class="at-mr" data-dp="edit">EDIT KONTAK DAN ALAMAT</button>':'');
  return pn(h?'KONTAK DAN ALAMAT':'KONTAK','',`<div class="dp-kv">${b('ALAMAT',v.alamat)}${b('KOTA',c.kota)}${b('REGION',c.region)}${b('PIC',v.pic)}${b('TELEPON',v.hp)}</div>${bt}${(r.requests||[]).map(x=>`<details class="contactHistory dp-rq"><summary>${E(L[x.status]||x.status)} · ${tgl(String(x.created).slice(0,10))}</summary><p>${E(x.reason)}</p>${contactDiff(x)}${x.reviewReason?`<p>Catatan Admin: ${E(x.reviewReason)}</p>`:''}</details>`).join('')}`);}
 /* ---- susun ---- */
 const TAB=()=>[['r','RINGKASAN'],['s','STATUS'],...(hp()?[['h','HISTORI']]:[]),['k','STOK'],['t','TRANSAKSI'],...(hp()?[['c','KONTAK']]:[])],ISI={r:ringkasan,h:histori,k:stok,t:transaksi,c:kontak};
 function perlu(){if(P.tab==='r'&&!hp()){muat.h(P);muat.c(P);}else if(muat[P.tab])muat[P.tab](P);}
 function isi(){const e=el();if(!e)return;if(!TAB().some(x=>x[0]===P.tab))P.tab=P.tab==='h'||P.tab==='c'?'r':'r';const b=e.querySelector('.dp-bd'),y=b.scrollTop,a=e.querySelector('.dp-is'),s=e.querySelector('.dp-st'),g=[...a.querySelectorAll('.rr-gs')].map(q=>q.scrollLeft);
  e.classList.toggle('hp',hp());e.querySelector('.dp-tb').innerHTML=TAB().map(x=>`<button type="button" role="tab" data-dpt="${x[0]}" aria-selected="${P.tab===x[0]}" class="${P.tab===x[0]?'on':''}">${x[1]}</button>`).join('');
  s.hidden=P.tab!=='s';a.hidden=P.tab==='s';if(P.tab!=='s'){a.innerHTML=kotak(P.tab,ISI[P.tab]());[...a.querySelectorAll('.rr-gs')].forEach((q,i)=>{if(g[i])q.scrollLeft=g[i];});}else status();b.scrollTop=y;perlu();}
 /* STATUS: isi lama, pola 12 bulan diambil saat tab dibuka */
 function status(){const p=P,d=el().querySelector('.dp-st .dsDet');if(!d||d.classList.contains('has12')||p.j.s)return;const ds=window.__dsLast;if(!ds)return;p.j.s=true;d.classList.add('ld12');d.insertAdjacentHTML('beforeend','<div class="ds12w">Memuat pola 12 bulan…</div>');
  rpc('apiDealerP12',p.token,p.period,p.selection,p.id).then(x=>{if(!d.isConnected)return;d.querySelector('.ds12w')?.remove();d.classList.remove('ld12');if(x){d.insertAdjacentHTML('beforeend',dsP12Html(Object.assign({},ds,{p12:x}),dsMon(REPORT.period)));d.classList.add('has12');}}).catch(()=>{d.querySelector('.ds12w')?.remove();d.classList.remove('ld12');}).then(()=>{p.j.s=false;});}
 const nomor=t=>{let n=String(t||'').trim().replace(/[\s()+.-]/g,'');if(!/^\d{8,15}$/.test(n))return '';return n.startsWith('0')?'62'+n.slice(1):n.startsWith('8')?'62'+n:n;};
 function buka({id,c,period,selection,token}){P={id,c,period,selection,token,tab:'r',d:{},e:{},j:{},semua:false,met:'st',rng:6,brand:'ALL',hal:0};
  const n=nomor(c.hp),w=document.createElement('div');w.innerHTML=v6TutupBanner(c);const bn=w.querySelector('.v6tban'),biasa=!!(bn&&bn.classList.contains('plain')),tl=biasa?bn.querySelector('[data-v6t="form"]').textContent.trim().toUpperCase():'',nt=biasa&&bn.querySelector('.hint')?bn.querySelector('.hint').outerHTML:'';
  const stt=String(c.status||''),info=[c.id,c.subRegion||c.region].filter(Boolean).map(E).join(' · ');
  modal(c.nama,`<div class="dpx ${hp()?'hp':''}" data-id="${E(id)}"><div class="dp-tp" data-nolabel><div class="dp-r1"><div class="dp-jd"><h2>${E(c.nama)}</h2><p>${chip(stt)}<span>${info}</span></p></div><button type="button" class="dp-x" data-dp="tutup" aria-label="Tutup detail">×</button></div><div class="dp-tb" role="tablist"></div></div><div class="dp-bd">${biasa?(nt?`<div class="dp-bn">${nt}</div>`:''):`<div class="dp-bn">${w.innerHTML}</div>`}<div class="dp-is"></div><div class="dp-st" hidden>${typeof v6BsDetail==='function'?v6BsDetail(c):''}</div></div><div class="dp-ak" data-nolabel>${n?`<a class="dp-b tl" href="tel:+${n}">TELEPON</a><a class="dp-b wa" href="https://wa.me/${n}" target="_blank" rel="noopener noreferrer">WHATSAPP</a>`:'<span class="dp-b no">NOMOR BELUM ADA</span>'}${biasa?`<button type="button" class="dp-b mr" data-dp="form" aria-expanded="false">${E(tl)}</button>`:''}</div>${biasa?`<div class="dp-tf" hidden><b>${E(tl)}</b>${w.innerHTML}<button type="button" class="at-mr" data-dp="form">BATAL</button></div>`:''}</div>`);
  /* tombol CATAT ORDER / CATAT FU: elemen dan fungsinya dari modul telemarketing, hanya dipindah */
  try{tmDealerActions(id);const h=document.querySelector('#mbody>.tm-dealer-actions'),k=el().querySelector('.dp-ak');if(h){const f=h.querySelector('#tmDealerFU'),o=h.querySelector('#tmDealerOrder');if(o){o.className='dp-b or';o.textContent='+ CATAT ORDER';k.prepend(o);}if(f){f.className='dp-b fu';f.textContent='CATAT FU';o?o.after(f):k.prepend(f);}h.remove();}}catch(e){}
  try{window.__ddLast={nama:c.nama,info:info.replace(/<[^>]*>/g,''),at:Date.now()};}catch(e){}
  el().querySelector('.dp-ak').dataset.n=el().querySelectorAll('.dp-ak>.dp-b:not(.mr)').length;
  isi();const x=el().querySelector('.dp-x');if(x)x.focus({preventScroll:true});}
 const form=on=>{const e=el(),f=e&&e.querySelector('.dp-tf');if(!f)return;const b=on==null?f.hidden:on;f.hidden=!b;e.querySelector('.dp-b.mr')?.setAttribute('aria-expanded',String(b));if(b){const v=f.querySelector('.v6tform');if(v&&(v.hidden||!v.innerHTML))f.querySelector('[data-v6t="form"]').click();f.querySelector('textarea')?.focus({preventScroll:true});}};
 document.addEventListener('click',e=>{const x=e.target.closest&&e.target.closest('.dpx');if(!x||!P)return;const t=e.target.closest('[data-dp],[data-dpt],[data-dpm],[data-dpr],[data-dpb]');
  if(!t){if(!e.target.closest('.dp-tf'))form(false);return;}const a=t.dataset;
  if(a.dp==='form')return form();form(false);
  if(a.dpt){P.tab=a.dpt;isi();x.querySelector('.dp-bd').scrollTop=0;x.querySelector(`[data-dpt=${a.dpt}]`)?.focus({preventScroll:true});return;}
  if(a.dpm)P.met=a.dpm;else if(a.dpr)P.rng=+a.dpr;else if(a.dpb)P.brand=a.dpb;
  else if(a.dp==='tutup')return closeModal();else if(a.dp==='kosong')P.semua=!P.semua;
  else if(a.dp==='lagi')delete P.e[a.k];else if(a.dp==='hal'){P.hal=+a.n;delete P.d.t;}
  else if(a.dp==='ajukan')return contactForm(P.id,P.d.c);else if(a.dp==='edit')return adminContactForm(P.id,P.d.c);else return;isi();});
 try{mobileViewport.addEventListener('change',()=>{if(P&&el())isi();});}catch(e){}
 window.dsmDealerPopup={buka};
})();
