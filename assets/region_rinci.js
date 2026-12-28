/* Beranda › rincian satu region (26 Des 2026, mockup dsm-rincian-region-v1).
   Dipanggil v6ExecDrill (dsm.js): window.dsmRegionRinci.html({d,n,k}). Data dan rumus tetap dari dsm.js (v6XM, v6XCalc, v6XSoD).
   Grafik proyeksi, tren bulanan (termasuk garis growth) dan kalender memakai gambar yang sama dengan sebelumnya. */
(function(){
 'use strict';
 if(window.dsmRegionRinci)return;
 const E=s=>esc(String(s??'')),BL=['JAN','FEB','MAR','APR','MEI','JUN','JUL','AGU','SEP','OKT','NOV','DES'],BK=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
 const t2=(iso,b)=>iso?+iso.slice(8,10)+' '+(b||BK)[+iso.slice(5,7)-1]:'';
 const p1=v=>v==null||!isFinite(v)?'—':(Math.round(v*10)/10).toLocaleString('id-ID',{minimumFractionDigits:1,maximumFractionDigits:1})+'%',p0=v=>v==null||!isFinite(v)?'—':Math.round(v)+'%';
 const kl=v=>v==null?'':v>=100?'g':v>=80?'w':'r',col=v=>({g:'#12866A',w:'#D9980F',r:'#D2453F'})[kl(v)]||'#A3AEBB',nd=v=>v<0?'dn':v>0?'up':'';
 const LV=[['sub','SUB REGION'],['asm','ASM'],['sales','SALES']];
 const S={v:'t',lv:'sub',mode:'proj',sort:null,buka:null,k:null};let C=null;
 const hit=(m,I,D)=>{const c=v6XCalc(m,I,D),t=+m.t||0,a=+m.a||0,l=+m.lm||0,sisa=Math.max(0,D.days-D.run),pr=c.proj||0;
  return {t,m:a,h:+m.td||0,l,pr,cap:t>0?a/t*100:null,proj:t>0?pr/t*100:null,df:a-l,g:l?(a-l)/l*100:null,gap:t>0?Math.max(0,t-a):null,need:t>0&&sisa?Math.max(0,t-a)/sisa:null};};
 const bar=(r,c,tg)=>`<div class="b-bar" style="--k:${c}"><u style="width:${Math.max(0,Math.min(100,r.proj||0))}%"></u><i style="width:${Math.max(0,Math.min(100,r.cap||0))}%"></i><em style="left:${Math.min(100,tg)}%"></em></div>`;
 const seg=(at,L,on)=>`<div class="b-sg rr-gs">${L.map(x=>`<button type="button" ${at}="${E(x[0])}" class="${x[0]===on?'on':''}" aria-pressed="${x[0]===on}">${E(x[1])}</button>`).join('')}</div>`;
 const kop=(t,s,x)=>`<div class="rk-h"><div><b>${t}</b><small>${s}</small></div>${x||''}</div>`,pn=(t,s,b,x)=>`<section class="rk-p">${kop(t,s,x)}<div class="rk-b">${b}</div></section>`;
 const fs=(at,id)=>`<button type="button" title="Layar penuh" aria-label="Layar penuh" class="v6xfsBtn" ${at}="${id}">⛶</button>`;
 const kotak=(b,c)=>`<div class="brg rk rr ${C.hp?'hp':''} ${c||''}" data-nolabel>${b}</div>`;
 /* ---- baris per level: sub region dari node, ASM/SALES dari orgHeat (server) ---- */
 const levels=()=>{const o=(C.d.orgHeat||{})[C.n.name]||{};return LV.filter(x=>x[0]==='sub'?C.subs.length:(o[x[0]]||[]).length);};
 function orang(lv){const o=((C.d.orgHeat||{})[C.n.name]||{})[lv]||[];
  if(lv==='sub')return C.subs.map(k=>({k,a:C.d.nodes[k].name,b:C.d.nodes[k].lead||'',f:(b,I)=>v6XM(C.d.nodes[k],b,I)}));
  return o.map((r,i)=>({k:lv+(r.nik||i),a:r.nama||r.nik,b:r.sub||'',f:(b,I)=>(b==='ALL'?C.d.brands:[b]).reduce((s,x)=>{const m=((r.m||{})[x]||{})[I]||{};s.a+=+m.a||0;s.lm+=+m.lm||0;s.t+=+m.t||0;s.td+=+m.td||0;return s;},{a:0,lm:0,t:0,td:0})}));}
 /* ---- 1. judul dan ringkasan ---- */
 function atas(){const d=C.d,n=C.n,a1=+d.cutoff.slice(8),b1=+String(d.prevCutoff||'').slice(8);
  return `<div class="rr-top"><button type="button" class="rr-bk" data-v6xback="1">‹ NASIONAL</button><div class="rr-nm"><h2>${E(n.name)}</h2><small>${n.lead?E(n.lead)+' · ':''}rincian region</small></div><div class="rr-pr"><span>MTD 1–${t2(d.cutoff)}</span>${b1?`<em>vs</em><span class="l">LMTD 1–${t2(d.prevCutoff)}</span>`:''}</div></div>`;}
 function ringkas(){const d=C.d,T=C.T,F=v=>v==null?'—':v6XF(v,'st'),sisa=Math.max(0,d.days-d.run),rr=d.run?T.m/d.run:0,om=v6XM(C.n,'ALL','om'),po=moneyShort(d.run?om.a/d.run*d.days:om.a),tg=d.run/d.days*100,X='#1E5FB8';
  const k=(a,b,s,c)=>`<div><small>${a}</small><b class="${c||''}">${b}</b><span>${s||''}</span></div>`,ada=T.t>0;
  const isi=`<div class="b-rs"><div class="b-big"><b>${ada?p1(T.cap):F(T.m)}</b><small>${ada?'CAPAI TARGET':'UNIT, TARGET BELUM ADA'}</small></div>${ada?`<div>${bar(T,X,tg)}<div class="b-lg" style="--k:${X}"><span><i class="a"></i>AKTUAL ${p1(T.cap)}</span><span><i class="b"></i>PROYEKSI ${p1(T.proj)} (${F(T.pr)})</span><span><i class="c"></i>TIME GONE ${p1(tg)}</span></div></div>`:'<div></div>'}<div class="b-nm">${k('TARGET',ada?F(T.t):'—','bulan ini')}${k('AKTUAL',F(T.m),t2(d.cutoff)+': '+F(T.h))}${k('KURANG',F(T.gap),sisa?'sisa '+sisa+' hari kerja':'bulan selesai')}${k('RATA-RATA / HARI',F(rr),d.run+' hari kerja')}${k('BUTUH / HARI',F(T.need),T.gap===0?'target tercapai':T.need&&rr?(T.need/rr).toLocaleString('id-ID',{minimumFractionDigits:1,maximumFractionDigits:1})+'x rata-rata':'',T.need>rr?'dn':'')}${k('VS BULAN LALU',T.g==null?'—':(T.g<0?'▼ ':'▲ ')+p1(Math.abs(T.g)),(T.df>0?'+':'')+F(T.df)+' dari '+F(T.l),nd(T.df))}${C.hp?'':k('PROYEKSI OMZET',po,d.closed?'aktual bulan penuh':'jika ritme tetap')}</div>${C.hp?`<div class="rr-om"><small>PROYEKSI OMZET</small><b>${po}</b></div>`:''}</div>`;
  return pn('SELL THRU',`Data s.d. ${t2(d.cutoff)} ${d.cutoff.slice(0,4)} · hari kerja ${d.run}/${d.days}`,isi);}
 /* ---- 2. per sub region ---- */
 function tabel(I,B){const hp=C.hp,D=v6XSoD(C.d,I),tg=D.run/D.days*100,F=v=>v==null?'—':v6XF(v,I),noo=I==='noo',tot=hit(v6XM(C.n,B,I),I,D),rows=orang(S.lv).map(r=>({...r,...hit(r.f(B,I),I,D)})).filter(r=>r.m||r.t||r.l||S.lv==='sub'),T=tot.t>0||rows.some(r=>r.t>0);
  const s=S.sort&&S.sort.T===T?S.sort:{k:T?'proj':'df',d:1,T};C.s=s;rows.sort((a,b)=>{const u=a[s.k],v=b[s.k];if(s.k==='a'||s.k==='b')return String(u).localeCompare(String(v),'id')*s.d;if(u==null||v==null)return (u==null)-(v==null);return (u-v)*s.d||a.a.localeCompare(b.a,'id');});
  const hd='AKTUAL '+(hp?'<br>':'')+t2(D.cutoff,BL),nm=LV.find(x=>x[0]===S.lv)[1],G=noo?'SELISIH':'GROWTH',kb=S.lv==='sub'?'ASM':'SUB REGION';
  const H=T?(hp?[['a',nm,'l'],['t','TARGET'],['m','AKTUAL'],['h',hd],['proj','PROYEKSI'],[noo?'df':'g',G]]:[['a',nm,'l'],['b',kb,'l'],['t','TARGET'],['m','AKTUAL'],['h',hd],['cap','% CAPAI'],['proj','% PROYEKSI'],['gap','KURANG'],['need','BUTUH / HARI'],['l','LMTD'],[noo?'df':'g',G]])
   :(hp?[['a',nm,'l'],['m','AKTUAL'],['h',hd],['pr','PROYEKSI'],['l','LMTD'],[noo?'df':'g',G]]:[['a',nm,'l'],['b',kb,'l'],['m','AKTUAL'],['h',hd],['kt','KONTRIBUSI'],['pr','PROYEKSI'],['l','LMTD'],['df','SELISIH'],...(noo?[]:[['g',G]])]);
  const bisa=B==='ALL',sel=(r,h,tt)=>{const k=h[0];let v;
   if(k==='a')v=(bisa&&r.k&&!tt?'<span class="ar">›</span>':'')+E(r.a)+(r.x||(hp&&r.b?`<small>${E(r.b)}</small>`:''));
   else if(k==='b')v=E(r.b);
   else if(k==='cap')v=r.cap==null?'—':bar(r,tt?'#1E5FB8':col(r.proj),tg)+`<span class="b-pc">${p1(r.cap)}</span>`;
   else if(k==='proj')v=r.proj==null?'—':tt?p1(r.proj):`<span class="b-st ${kl(r.proj)}">${p1(r.proj)}</span>`;
   else if(k==='kt')v=tot.m?p1(r.m/tot.m*100):'—';
   else if(k==='g')v=r.g==null?'—':`<span class="${nd(r.df)}">${r.df<0?'▼':'▲'} ${hp?p0(Math.abs(r.g)):p1(Math.abs(r.g))}</span>`;
   else if(k==='df')v=`<span class="${nd(r.df)}">${(r.df>0?'+':'')+F(r.df)}</span>`;
   else if(k==='t')v=r.t?F(r.t):'—';else v=F(r[k]);
   return `<td class="${h[2]||''}${k==='cap'?' b-cp':''}">${v}</td>`;};
  const br=r=>C.d.brands.map(b=>({a:b,b:'',...hit(r.f(b,I),I,D)})).filter(q=>q.m||q.t||q.l).sort((x,y)=>(x.proj??1e9)-(y.proj??1e9)||y.m-x.m).map(q=>`<tr class="rr-br">${H.map(h=>sel(q,h)).join('')}</tr>`).join('');
  /* TOTAL region bisa lebih besar dari jumlah baris: penjualan sales region lain, atau data tanpa sub region. Selisihnya ditampilkan supaya jumlahnya cocok. */
  const sum=f=>rows.reduce((z,r)=>z+r[f],0),sl={t:tot.t-sum('t'),a:tot.m-sum('m'),lm:tot.l-sum('l'),td:tot.h-sum('h')};let lain='';
  if(rows.length&&Object.values(sl).some(v=>Math.round(v))){const ex=I==='st'&&C.n.ext&&C.n.ext[B]||[],q=ex.reduce((z,x)=>z+(+x.q||0),0);
   const r={a:'LAINNYA',b:q>0||hp?'':'di luar '+nm,...hit(sl,I,D),x:q>0?`<small><button type="button" class="rr-ex" data-dsm-ext="${E(C.k)}" data-dsm-ext-brand="${E(B)}">${num(q)} unit dijual sales luar wilayah ›</button></small>`:hp?`<small>di luar ${nm}</small>`:''};
   lain=`<tr class="rr-ln">${H.map(h=>sel(r,h)).join('')}</tr>`;}
  if(!rows.length)return '<p class="b-nt">Belum ada data untuk pilihan ini.</p>';
  return `<div class="b-tw rr-gs"><table class="b-t rr-t"><thead><tr>${H.map(h=>`<th class="${h[2]||''} ${s.k===h[0]?'on':''}" data-rr="sort" data-s="${h[0]}" tabindex="0" aria-sort="${s.k===h[0]?(s.d>0?'ascending':'descending'):'none'}">${h[1]}${s.k===h[0]?(s.d>0?' ▲':' ▼'):''}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>{const o=bisa&&S.buka===r.k;return `<tr class="rr-r ${o?'op':''}" ${bisa?`data-rr="buka" data-k="${E(r.k)}" tabindex="0" aria-expanded="${o}"`:''}>${H.map(h=>sel(r,h)).join('')}</tr>${o?br(r):''}`;}).join('')}${lain}</tbody><tfoot><tr>${H.map(h=>sel({...tot,a:'TOTAL'+(hp?'':' '+C.n.name),b:''},h,1)).join('')}</tr></tfoot></table></div>`;}
 function peta(I){const d=C.d,rows=orang(S.lv).sort((a,b)=>a.a.localeCompare(b.a,'id')),nm=LV.find(x=>x[0]===S.lv)[1],sel=f=>d.brands.map(b=>v6XHeatCellM(f(b),S.mode==='actual'?'actual':'proj',d,I)).join('');
  return `<div class="v6xheat rr-gs" style="--hm-label-min:${C.hp?96:145}px;--hm-cell-min:66px;grid-template-columns:minmax(var(--hm-label-min),1.55fr) repeat(${d.brands.length},minmax(var(--hm-cell-min),1fr))"><div class="rr-pj">${nm}</div>${d.brands.map(b=>`<div class="hd">${E(b)}</div>`).join('')}<div class="rn total">TOTAL REGION</div>${sel(b=>v6XM(C.n,b,I)).replace(/<div class="hc /g,'<div class="hc hctotal ')}<div class="hsep hseptotal"></div>${rows.map(r=>`<div class="rn" title="${E(r.b)}">${E(r.a)}</div>${sel(b=>r.f(b,I))}`).join('')||'<div class="rn">Belum ada data</div>'}${v6XHeatExtRow(C.n,d,I,rows)}</div><div class="v6legend"><span><i style="background:#CDEEDB"></i>≥100%</span><span><i style="background:#FFE9B8"></i>80–99%</span><span><i style="background:#F8C9C9"></i>&lt;80%</span></div>`;}
 function sub(){const L=levels();if(!L.some(x=>x[0]===S.lv))S.lv=L.length?L[0][0]:'sub';const tb=S.v==='t';
  let I=tb?V6X.ind:v6XHeatMetric();const IN=V6XI.filter(x=>tb&&S.lv==='sub'||['st','da','noo'].includes(x[0]));if(!IN.some(x=>x[0]===I))I='st';
  const nm=(LV.find(x=>x[0]===S.lv)||LV[0])[1],B=d=>[['ALL','SEMUA']].concat(d.brands.map(b=>[b,b]));
  const ctl=`<div class="rr-ct">${seg('data-rrv',[['t','TABEL'],['h',C.hp?'HEATMAP':'HEATMAP BRAND']],S.v)}${L.length>1?seg('data-rrl',L,S.lv):''}${tb?'':seg('data-rrm',[['proj','PROYEKSI'],['actual','AKTUAL']],S.mode)}<span class="rr-sp"></span>${seg('data-rri',IN,I)}${tb?seg('data-rrb',B(C.d),V6X.brand):''}</div>`;
  return kotak(pn('PER '+nm,tb?(V6X.brand==='ALL'?'Klik baris untuk rincian per brand':'Brand '+E(V6X.brand)):'Persen dari target per brand, angka kecil jumlah '+(I==='st'?'unit':'dealer'),ctl+(L.length?tb?tabel(I,V6X.brand):peta(I):'<p class="b-nt">Belum ada sub region.</p>')+(tb&&I==='so'&&!C.d.soReady?'<p class="b-nt">Data SELL OUT belum lengkap untuk cakupan ini.</p>':''),fs('data-v6xfs','v6xsubpanel')));}
 /* ---- 3. penyebab utama ---- */
 function sebab(){const d=C.d,T=C.T,F=v=>num(Math.round(v)),A=[],R=C.subs.map(k=>({a:d.nodes[k].name,...hit(v6XM(d.nodes[k],'ALL','st'),'st',d)})),Q=d.brands.map(b=>({a:b,...hit(v6XM(C.n,b,'st'),'st',d)}));
  const m=R.filter(r=>r.gap>0).sort((a,b)=>b.gap-a.gap)[0];if(m&&T.gap>0)A.push([col(m.proj),`${m.a} kurang ${F(m.gap)} unit`,`${p0(Math.min(100,m.gap/T.gap*100))} dari kekurangan region, proyeksi ${p1(m.proj)}`]);
  const b1=Q.filter(r=>r.gap>0).sort((a,b)=>b.gap-a.gap)[0];if(b1)A.push([col(b1.proj),`${b1.a} kurang ${F(b1.gap)} unit`,`Target ${F(b1.t)}, aktual ${F(b1.m)}, proyeksi ${p0(b1.proj)}`]);
  const tr=Q.filter(r=>r.df<0).sort((a,b)=>a.df-b.df)[0];if(tr)A.push(['#D2453F',`${tr.a} turun ${F(-tr.df)} unit`,`Bulan lalu ${F(tr.l)}, sekarang ${F(tr.m)} di tanggal yang sama`]);
  const st=R.filter(r=>r.t>0),lw=st.filter(r=>r.proj<80).length;if(lw)A.push([lw===st.length?'#D2453F':'#D9980F',`${lw} dari ${st.length} sub region di bawah 80%`,lw===st.length?'Semua sub region tertinggal, bukan satu saja':st.filter(r=>r.proj<80).map(r=>r.a).join(', ')]);
  const da=v6XM(C.n,'ALL','da');if(da.t>0){const c=da.a/da.t*100;if(c<d.run/d.days*100)A.push(['#D9980F',`MOD baru ${p0(c)} dari target`,`Target ${F(da.t)} dealer, aktual ${F(da.a)} dealer`]);}
  return kotak(pn('PENYEBAB UTAMA','Yang paling menahan region ini',A.length?`<div class="rr-pb">${A.map((r,i)=>`<div style="--k:${r[0]}"><i>${i+1}</i><span><b>${E(r[1])}</b><small>${E(r[2])}</small></span></div>`).join('')}</div>`:'<p class="b-nt">Tidak ada yang tertinggal.</p>'));}
 /* ---- susun ---- */
 function html(o){const {d,n,k}=o;C={d,n,k,hp:isMobile(),subs:Object.keys(d.nodes).filter(x=>x.startsWith('S|'+n.name+'|')),T:hit(v6XM(n,'ALL','st'),'st',d)};if(S.k!==k){S.k=k;S.buka=null;S.lv='sub';}
  const cb=V6X.calB||'ALL',br=[['ALL','SEMUA']].concat(d.brands.map(b=>[b,b]));
  return `<div class="v6xwrap rr-w"><i class="v6xback" hidden></i>${kotak(atas()+ringkas())}<div class="v6xfsPanel rr-fs" id="v6xsubpanel">${sub()}</div>
  <div class="rk-duo rr-d1">${v6XProjPanel('PROYEKSI SELL THRU',v6XCum(d,k,'ALL',n),'v6xproj-detail')}${sebab()}</div>
  <div class="rk-duo rr-d2"><div class="rr-tr" id="rr-tren">${kotak(pn('TREN BULANAN SELL THRU',V6X.brand==='ALL'?'Semua brand':'Brand '+E(V6X.brand),v6XHist(d,k,V6X.brand),fs('data-v6projfs','rr-tren')))}</div>${kotak(pn('KALENDER SELL THRU HARIAN','Unit per hari · klik tanggal untuk rincian per brand',`<div class="rr-ct">${seg('data-v6xcalb',br,cb)}</div>${v6XCal(d,k,cb,n,k)}`))}</div></div>`;}
 const ulang=()=>v6XKeep(v6ExecDraw);
 document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('.rr [data-rrv],.rr [data-rrl],.rr [data-rrm],.rr [data-rri],.rr [data-rrb],.rr [data-rr]');if(!t||!C||!V6X.drill)return;const q=t.dataset;let f='';
  if(q.rrv){S.v=q.rrv;if(S.v==='h'&&['st','da','noo'].includes(V6X.ind))V6X.heatMetric=V6X.ind;f=`[data-rrv="${q.rrv}"]`;}
  else if(q.rrl){S.lv=q.rrl;S.buka=null;if(S.lv!=='sub'&&!['st','da','noo'].includes(V6X.ind))V6X.ind='st';f=`[data-rrl="${q.rrl}"]`;}
  else if(q.rrm){S.mode=q.rrm;f=`[data-rrm="${q.rrm}"]`;}
  else if(q.rri){V6X.ind=q.rri;if(['st','da','noo'].includes(q.rri))V6X.heatMetric=q.rri;f=`[data-rri="${q.rri}"]`;}
  else if(q.rrb){V6X.brand=q.rrb;S.buka=null;f=`[data-rrb="${CSS.escape(q.rrb)}"]`;}
  else if(q.rr==='buka'){S.buka=S.buka===q.k?null:q.k;f=`[data-rr=buka][data-k="${CSS.escape(q.k)}"]`;}
  else if(q.rr==='sort'){const c=C.s||{};S.sort={k:q.s,T:c.T,d:c.k===q.s?-c.d:/^(a|b|proj|cap|g|df)$/.test(q.s)?1:-1};f=`[data-rr=sort][data-s="${q.s}"]`;}
  else return;
  ulang();const z=document.querySelector('.rr '+f);if(z)z.focus({preventScroll:true});});
 document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('.rr [data-rr][tabindex]')){e.preventDefault();e.target.click();}});
 try{mobileViewport.addEventListener('change',()=>{if(document.querySelector('.rr-w')&&V6X.data&&V6X.drill)ulang();});}catch(e){}
 window.dsmRegionRinci={html};
})();
