/* Beranda ASM dan SALES (30 Des 2026, mockup dsm-beranda-asm-sales-v1): tab WILAYAH ASM, tab TREN ASM dan SALES.
   Dipanggil v6ExecLow (dsm.js): window.dsmBerandaLow.wilayah(d) / .tren(d). Data dan rumus tetap dari dsm.js (v6XM, v6XCalc, v6XSoD).
   Grafik TREN BULANAN dan kalender memakai gambar yang sama dengan sebelumnya (v6XHist, v6XCal), hanya wadahnya yang baru. */
(function(){
 'use strict';
 if(window.dsmBerandaLow)return;
 const E=s=>esc(String(s??'')),BL=['JAN','FEB','MAR','APR','MEI','JUN','JUL','AGU','SEP','OKT','NOV','DES'],BK=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
 const t2=(iso,b)=>iso?+iso.slice(8,10)+' '+(b||BK)[+iso.slice(5,7)-1]:'',n1=v=>v.toLocaleString('id-ID',{minimumFractionDigits:1,maximumFractionDigits:1});
 const p1=v=>v==null||!isFinite(v)?'—':n1(Math.round(v*10)/10)+'%',kl=v=>v==null?'':v>=100?'g':v>=80?'w':'r',col=v=>({g:'#12866A',w:'#D9980F',r:'#D2453F'})[kl(v)]||'#A3AEBB',nd=v=>v<0?'dn':v>0?'up':'';
 const S={v:'t',mode:'proj',buka:null,semua:false,so:{}};let hp=false;
 const hit=(m,I,D)=>{const c=v6XCalc(m,I,D),t=['st','da'].includes(I)?+m.t||0:0,a=+m.a||0,l=+m.lm||0,sisa=Math.max(0,D.days-D.run),pr=c.proj||0;
  return {t,m:a,h:+m.td||0,l,pr,cap:t>0?a/t*100:null,proj:t>0?pr/t*100:null,df:a-l,g:l?(a-l)/l*100:null,gap:t>0?Math.max(0,t-a):null,need:t>0&&sisa?Math.max(0,t-a)/sisa:null};};
 const bar=(r,k,tg)=>`<div class="b-bar" style="--k:${k}"><u style="width:${Math.max(0,Math.min(100,r.proj||0))}%"></u><i style="width:${Math.max(0,Math.min(100,r.cap||0))}%"></i><em style="left:${Math.min(100,tg)}%"></em></div>`;
 const seg=(at,L,on)=>`<div class="b-sg rr-gs">${L.map(x=>`<button type="button" ${at}="${E(x[0])}" class="${x[0]===on?'on':''}" aria-pressed="${x[0]===on}">${E(x[1])}</button>`).join('')}</div>`;
 const pn=(t,s,b,x)=>`<section class="rk-p"><div class="rk-h"><div><b>${t}</b><small>${s}</small></div>${x||''}</div><div class="rk-b">${b}</div></section>`;
 const fs=(at,id)=>`<button type="button" title="Layar penuh" aria-label="Layar penuh" class="v6xfsBtn" ${at}="${id}">⛶</button>`;
 const kotak=(b,c)=>`<div class="brg rk rr bl ${hp?'hp':''} ${c||''}" data-nolabel>${b}</div>`,tab=(k,b)=>`<div class="v6xaksi bl-w" data-v7tab="${k}">${b}</div>`;
 const brand=d=>[['ALL','SEMUA']].concat(d.brands.map(b=>[b,b])),indi=()=>V6XI.map(x=>[x[0],x[1]]),nmB=B=>B==='ALL'?'Semua brand':'Brand '+E(B),grp=(l,x)=>`<div class="bl-g"><span class="b-lb">${l}</span>${x}</div>`;
 const sg=(v,I)=>(v>0?'+':v<0?'-':'')+v6XF(Math.abs(v),I);
 const grow=(r,noo)=>noo?(r.df?`<span class="${nd(r.df)}">${r.df>0?'+':''}${num(r.df)}</span>`:'0'):r.g==null?'—':`<span class="${nd(r.df)}">${r.df<0?'▼':'▲'} ${p1(Math.abs(r.g))}</span>`;
 /* ---- tabel bersama: o={id,nama,rows,tot,I,D,anak,klik} ---- */
 function tabel(o){const {I,D}=o,noo=I==='noo',F=v=>v==null?'—':v6XF(v,I),tg=D.run/D.days*100,T=o.tot.t>0||o.rows.some(r=>r.t>0),hd='AKTUAL '+t2(D.cutoff,BL);
  const G=noo?[['df','SELISIH','v']]:[...(hp&&T?[]:[['df','SELISIH','v']]),['g','GROWTH','v']];
  const H=T?(hp?[['a',o.nama,'l'],['t','TARGET'],['m','AKTUAL'],['cap','% CAPAI'],['proj','% PROYEKSI']]:[['a',o.nama,'l'],['t','TARGET'],['m','AKTUAL'],['h',hd],['cap','% CAPAI'],['proj','% PROYEKSI'],['gap','KURANG'],['need','BUTUH / HARI'],['l','LMTD','v v1'],...G])
   :[['a',o.nama,'l'],['m','AKTUAL'],...(hp?[]:[['h',hd],['pr','PROYEKSI']]),['l','LMTD','v v1'],...G];
  let s=S.so[o.id];if(!s||s.T!==T||!H.some(h=>h[0]===s.k))s=S.so[o.id]={k:T?'proj':'df',d:1,T};
  const w=r=>r.bw?1:0,rows=o.rows.slice().sort((a,b)=>{if(w(a)!==w(b))return w(a)-w(b);const u=a[s.k],v=b[s.k];if(s.k==='a')return String(u).localeCompare(String(v),'id')*s.d;if(u==null||v==null)return (u==null)-(v==null)||a.a.localeCompare(b.a,'id');return (u-v)*s.d||a.a.localeCompare(b.a,'id');});
  const sel=(r,h,tt)=>{const k=h[0];let v;
   if(k==='a')v=(r.ar?'<span class="ar">›</span>':'')+E(r.a)+(r.b?`<small>${E(r.b)}</small>`:'');
   else if(k==='cap')v=r.cap==null||r.bw?'—':(hp?'':bar(r,col(r.proj),tg))+`<span class="b-pc">${p1(r.cap)}</span>`;
   else if(k==='proj')v=r.proj==null||r.bw?'—':tt?p1(r.proj):`<span class="b-st ${kl(r.proj)}">${p1(r.proj)}</span>`;
   else if(k==='g')v=grow(r);else if(k==='df')v=`<span class="${nd(r.df)}">${sg(r.df,I)}</span>`;
   else if(k==='t')v=r.t?F(r.t):'—';else v=F(r[k]);
   return `<td class="${h[2]||''}">${v}</td>`;};
  const tr=(r,x)=>`<tr ${x||''}>${H.map(h=>sel(r,h)).join('')}</tr>`;
  return `<div class="b-tw rr-gs"><table class="b-t rr-t bl-t" data-v7uni="1"><thead><tr>${H.map(h=>`<th class="${h[2]||''} ${s.k===h[0]?'on':''}" data-bl="sort" data-id="${o.id}" data-s="${h[0]}" tabindex="0" aria-sort="${s.k===h[0]?(s.d>0?'ascending':'descending'):'none'}">${h[1]}${s.k===h[0]?(s.d>0?' ▲':' ▼'):''}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>{const an=r.ar&&S.buka===r.k;return tr(r,r.bw?'class="rr-ln"':r.me?'class="rr-r bl-me"':`class="rr-r ${an?'op':''} ${r.ar||r.at?'':'bl-d'}" ${r.at||''} ${r.ar?`data-bl="buka" data-k="${E(r.k)}" tabindex="0" aria-expanded="${an}"`:''}`)+(an?o.anak(r).map(q=>tr(q,'class="rr-br"')).join('')+`<tr class="rr-br bl-go"><td class="l" colspan="${H.length}"><button type="button" class="bl-bt" data-v6xp="${E(r.k)}">BUKA RINCIAN ${E(r.a)} ›</button></td></tr>`:'');}).join('')}</tbody><tfoot><tr>${H.map(h=>sel(o.tot,h,1)).join('')}</tr></tfoot></table></div>`;}
 /* selisih TOTAL dengan jumlah baris (mis. target region diisi manual) ditampilkan supaya jumlahnya cocok; MOD dan NOO tidak dijumlah karena satu dealer bisa muncul di beberapa baris */
 const lain=(rows,tot,I,D,b)=>{if(!['st','so','om'].includes(I))return [];const z=k=>tot[k]-rows.reduce((s,r)=>s+(r[k]||0),0),q={t:z('t'),a:z('m'),lm:z('l'),td:z('h')};return Object.values(q).some(v=>Math.round(v))?[{k:'lain',a:'LAINNYA',b,bw:1,...hit(q,I,D)}]:[];};
 /* ================= WILAYAH ASM ================= */
 function ringkas(o,I,B,D){const T=hit(v6XM(o,B,I),I,D),F=v=>v==null?'—':v6XF(v,I),noo=I==='noo',sisa=Math.max(0,D.days-D.run),rr=D.run?T.m/D.run:0,tg=D.run/D.days*100,X=({st:'#1E5FB8',da:'#0E7C6B',noo:'#6D3FD8',so:'#C25A12',om:'#9A6400'})[I],nm=V6XI.find(x=>x[0]===I)[1];
  const k=(a,b,s,c)=>`<div><small>${a}</small><b class="${c||''}">${b}</b><span>${s||''}</span></div>`,vs=k('VS BULAN LALU',noo?sg(T.df,I):T.g==null?'—':(T.g<0?'▼ ':'▲ ')+p1(Math.abs(T.g)),sg(T.df,I)+' dari '+F(T.l),nd(T.df)),ak=k('AKTUAL',F(T.m),t2(D.cutoff)+': '+F(T.h)),rt=k('RATA-RATA / HARI',F(rr),D.run+' hari kerja');
  return `<div class="b-rs"><div class="b-big"><b>${T.t>0?p1(T.cap):F(T.m)}</b><small>${B==='ALL'?'SEMUA BRAND':E(B)} · ${nm}</small></div>${T.t>0?`<div>${bar(T,X,tg)}<div class="b-lg" style="--k:${X}"><span><i class="a"></i>AKTUAL ${p1(T.cap)}</span><span><i class="b"></i>PROYEKSI ${p1(T.proj)} (${F(T.pr)})</span><span><i class="c"></i>TIME GONE ${p1(tg)}</span></div></div>`:'<div></div>'}<div class="b-nm">${T.t>0?k('TARGET',F(T.t),'bulan ini')+ak+k('KURANG',F(T.gap),sisa?'sisa '+sisa+' hari kerja':'bulan selesai')+rt+k('BUTUH / HARI',F(T.need),T.gap===0?'target tercapai':T.need&&rr?n1(T.need/rr)+'x rata-rata':'',T.need>rr?'dn':'')+vs:ak+k('LMTD',F(T.l),'s.d. '+t2(D.prevCutoff))+k('PROYEKSI',F(T.pr),'akhir bulan')+(noo?'':rt)+vs}</div></div>`;}
 function sales(d,o,I,B){const D=v6XSoD(d,I),K=Object.keys(d.nodes).filter(k=>k.startsWith('P|')),nol=r=>!r.t&&!r.m&&!r.l&&!r.h,semua=K.map(k=>({k,a:d.nodes[k].name,b:'',ar:B==='ALL',...hit(v6XM(d.nodes[k],B,I),I,D)}));
  const kosong=semua.filter(nol),rows=S.semua?semua.map(r=>nol(r)?{...r,ar:false}:r):semua.filter(r=>!nol(r)),tot=hit(v6XM(o,B,I),I,D),tb=S.v==='t';let isi;
  if(tb)isi=rows.length?tabel({id:'sales',nama:'SALES',rows:rows.concat(lain(semua,tot,I,D,'di luar daftar sales')),tot:{...tot,a:'TOTAL'+(hp?'':' '+o.name)},I,D,anak:r=>d.brands.map(b=>({k:b,a:b,b:'',...hit(v6XM(d.nodes[r.k],b,I),I,D)})).filter(q=>!nol(q)).sort((x,y)=>(x.proj??1e9)-(y.proj??1e9)||y.m-x.m)}):'<p class="b-nt">Belum ada data untuk pilihan ini.</p>';
  else{const H=['st','da','noo'].includes(I)?I:'st',ada=k=>d.brands.some(b=>{const m=v6XM(d.nodes[k],b,H);return m.a||m.t||m.lm;}),P=K.filter(k=>S.semua||ada(k)).sort((a,b)=>d.nodes[a].name.localeCompare(d.nodes[b].name,'id')),sel=n=>d.brands.map(b=>v6XHeatCellNode(n,b,S.mode==='actual'?'actual':'proj',d,H)).join('');
   isi=`<div class="v6xheat rr-gs" style="--hm-label-min:${hp?96:145}px;--hm-cell-min:66px;grid-template-columns:minmax(var(--hm-label-min),1.55fr) repeat(${d.brands.length},minmax(var(--hm-cell-min),1fr))"><div class="rr-pj">SALES</div>${d.brands.map(b=>`<div class="hd">${E(b)}</div>`).join('')}<div class="rn total">TOTAL TIM</div>${sel(o).replace(/<div class="hc /g,'<div class="hc hctotal ')}<div class="hsep hseptotal"></div>${P.map(k=>`<div class="rn">${E(d.nodes[k].name)}</div>${sel(d.nodes[k])}`).join('')}</div>${H!==I?'<p class="b-nt">Heatmap tersedia untuk SELL THRU, MOD, dan NOO. Yang tampil SELL THRU.</p>':''}`;}
  const n=kosong.length,ket=n?`<p class="b-nt">${num(n)} orang tanpa target dan penjualan ${S.semua?'ikut ditampilkan':'disembunyikan'}. <button type="button" class="bl-lk" data-bl="semua">${S.semua?'SEMBUNYIKAN':'TAMPILKAN'}</button></p>`:'';
  return pn('PENCAPAIAN PER SALES',tb?(B==='ALL'?'Klik nama untuk rincian per brand':nmB(B)):'Persen dari target per brand',`<div class="rr-ct">${seg('data-blv',[['t','TABEL'],['h','HEATMAP BRAND']],S.v)}${tb?'':seg('data-blm',[['proj','PROYEKSI'],['actual','AKTUAL']],S.mode)}</div>${isi}${ket}`,fs('data-v6xfs','v6xasmheatpanel'));}
 function sub(d,I,B){const D=v6XSoD(d,I),own=new Set((d.ownSub||[]).map(String));
  return Object.keys(d.nodes).filter(k=>k.startsWith('B|')).map(bk=>{const nm=d.nodes[bk].name,rows=Object.keys(d.nodes).filter(k=>k.startsWith('S|'+nm+'|')).map(k=>{const n=d.nodes[k];return {k,a:n.name,b:n.lead||'',me:own.has(String(n.name)),...hit(v6XM(n,B,I),I,D)};}).filter(r=>r.t||r.m||r.l||r.me),tot=hit(v6XM(d.nodes[bk],B,I),I,D);if(!rows.length)return '';
   return pn('PER SUB REGION, '+E(nm),'Baris biru cakupan Anda. Rincian sub region lain tidak bisa dibuka',tabel({id:'sub',nama:'SUB REGION',rows:rows.concat(lain(rows,tot,I,D,'di luar sub region')),tot:{...tot,a:'TOTAL'+(hp?'':' '+nm)},I,D}),fs('data-v6xfs','v6xasmorgpanel'));}).join('');}
 function wilayah(d){hp=isMobile();const o=d.nodes.O,B=d.brands.includes(V6X.brand)?V6X.brand:'ALL',I=V6X.ind,D=v6XSoD(d,I);
  return tab('w',kotak(pn('PENCAPAIAN '+E(o.name),`Data s.d. ${t2(D.cutoff)} ${D.cutoff.slice(0,4)} · hari kerja ${D.run}/${D.days}`,`<div class="bl-ct">${grp('BRAND',seg('data-v6xbrand',brand(d),B))}${grp('INDIKATOR',seg('data-v6xind',indi(),I))}</div>${ringkas(o,I,B,D)}${I==='so'&&!d.soReady?'<p class="b-nt">Data SELL OUT belum lengkap untuk cakupan ini.</p>':''}`))
   +`<div class="v6xfsPanel rr-fs bl-fs" id="v6xasmheatpanel">${kotak(sales(d,o,I,B))}</div><div class="v6xfsPanel rr-fs bl-fs" id="v6xasmorgpanel">${kotak(sub(d,I,B))}</div>`);}
 /* ================= TREN ASM dan SALES ================= */
 function brandSaya(d,o){const I=V6X.ind,D=v6XSoD(d,I),rows=d.brands.map(b=>({k:b,a:b,b:'',at:`data-v6xbd="BD|${E(b)}" tabindex="0" role="button"`,...hit(v6XM(o,b,I),I,D)})).filter(r=>r.t||r.m||r.l);
  return kotak(pn('BRAND SAYA','Klik brand untuk daftar dealer. Brand tanpa target tidak dinilai persennya',`<div class="rr-ct">${seg('data-v6xind',indi(),I)}</div>`+(rows.length?tabel({id:'brand',nama:'BRAND',rows,tot:{...hit(v6XM(o,'ALL',I),I,D),a:'TOTAL'},I,D}):'<p class="b-nt">Belum ada data untuk pilihan ini.</p>')));}
 function tren(d){hp=isMobile();const o=d.nodes.O,B=d.brands.includes(V6X.brand)?V6X.brand:'ALL',cb=V6X.calB||'ALL',sl=d.level==='SALES';
  if(window.dsmBerandaTren)return window.dsmBerandaTren.html(d,'O')+(sl?tab('t',brandSaya(d,o)):'');/* 2 Jan 2027: satu susunan untuk semua jabatan */
  return tab('t',`<div class="bl-tr" id="bl-tren">${kotak(pn('TREN BULANAN SELL THRU',nmB(B),v6XHist(d,'O',B),fs('data-v6projfs','bl-tren')))}</div>${sl?brandSaya(d,o):''}
   ${kotak(pn('KALENDER SELL THRU HARIAN','Unit per hari · klik tanggal untuk rincian per brand',`<div class="rr-ct">${seg('data-v6xcalb',brand(d),cb)}</div>${v6XCal(d,'O',cb,o,'O')}`))}
   ${kotak(pn('RATA-RATA HARIAN SENIN SAMPAI SABTU',nmB(B),v6XTren(d,'O',B,o)))}`);}
 const ulang=()=>v6XKeep(v6ExecDraw);
 document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('.bl [data-blv],.bl [data-blm],.bl [data-bl]');if(!t||!V6X.data||e.target.closest('.bl-bt'))return;const q=t.dataset;let f='';
  if(q.blv){S.v=q.blv;f=`[data-blv="${q.blv}"]`;}else if(q.blm){S.mode=q.blm;f=`[data-blm="${q.blm}"]`;}
  else if(q.bl==='semua'){S.semua=!S.semua;f='[data-bl=semua]';}
  else if(q.bl==='buka'){S.buka=S.buka===q.k?null:q.k;f=`[data-bl=buka][data-k="${CSS.escape(q.k)}"]`;}
  else if(q.bl==='sort'){const s=S.so[q.id]||{};S.so[q.id]={k:q.s,T:s.T,d:s.k===q.s?-s.d:/^(a|proj|cap|g|df)$/.test(q.s)?1:-1};f=`[data-bl=sort][data-id="${q.id}"][data-s="${q.s}"]`;}
  else return;
  ulang();const z=document.querySelector('.bl '+f);if(z)z.focus({preventScroll:true});});
 document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('.bl th[tabindex],.bl tr[tabindex]')){e.preventDefault();e.target.click();}});
 try{mobileViewport.addEventListener('change',()=>{if(document.querySelector('.bl-w')&&V6X.data&&!V6X.drill)ulang();});}catch(e){}
 window.dsmBerandaLow={wilayah,tren};
})();
