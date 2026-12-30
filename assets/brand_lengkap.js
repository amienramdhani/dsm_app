/* Brand › RINGKASAN: TABEL LENGKAP PER BRAND (30 Des 2026, mockup dsm-brand-tabel-lengkap-v3).
   Dipanggil v6BrSummary dan v6BrBind (dsm.js). Angka dari v6BrRows, sama dengan tampilan lama; modul ini hanya menampilkan. */
(function(){
 'use strict';
 if(window.dsmBrandLengkap)return;
 const E=s=>esc(String(s??'')),S={k:'ak',dir:-1,g:0},BL=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
 const n1=v=>v.toLocaleString('id-ID',{minimumFractionDigits:1,maximumFractionDigits:1}),p1=v=>v==null||!isFinite(v)?'—':n1(v)+'%';
 const rp=v=>v==null?'—':moneyShort(v),nn=v=>v==null?'—':num(v),sl=(v,f)=>(v<0?'−':'+')+f(Math.abs(v));
 const rent=iso=>iso?'1 sampai '+(+iso.slice(8,10))+' '+BL[+iso.slice(5,7)-1]:'';
 let W={tg:100,run:0,days:0},R=[],T=null;
 function siap(rows){W=v6Pace(REPORT);const L=rows.map(b=>{const x={n:b.n,tot:b.tot,tg:b.tg>0?b.tg:null,ak:b.ak,p:b.ac,mt:b.tda>0?b.tda:null,ma:b.da,mp:b.dac,noo:b.noo,so:b.so,om:b.om,kali:W.run>0?W.days/W.run:null};
   x.pr=x.p==null||x.kali==null?null:x.p*x.kali;x.mr=x.mp==null||x.kali==null?null:x.mp*x.kali;
   [['g','lm',b.gst],['mg','ml',b.gda],['sg','sl',b.gso],['og','ol',b.gom]].forEach(([g,l,v])=>{x[g]=v?v.p:null;x[l]=v?v.old:null;x[g+'d']=v?v.d:null;});return x;});
  R=L.filter(x=>!x.tot);T=L.find(x=>x.tot);}
 const LM=()=>v6BrLm();
 const GR=()=>[['SELL THRU','g1',[['tg','TARGET'],['ak','AKTUAL'],['p','% CAPAI'],['pr','% PROYEKSI'],['lm',LM()],['g','GROWTH']]],['MOD','g2',[['mt','TARGET'],['ma','AKTUAL'],['mp','% CAPAI'],['mr','% PROYEKSI'],['ml',LM()],['mg','GROWTH']]],['NOO','g3',[['noo','AKTUAL']]],['SELL OUT','g4',[['so','AKTUAL'],['sl',LM()],['sg','GROWTH']]],['OMZET','g5',[['om','AKTUAL'],['ol',LM()],['og','GROWTH']]]];
 const heat=g=>{if(Math.abs(g)<.05)return '';const a=Math.min(1,Math.abs(g)/30);return `background:rgba(${g>0?'18,134,106':'210,69,63'},${(.16+a*.62).toFixed(2)})!important${a>.72?';color:#fff!important':''}`;};
 const ar=g=>(g>0?'▲ ':g<0?'▼ ':'')+p1(Math.abs(g)),cl=g=>g>0?'bl-up':g<0?'bl-dn':'';
 /* Warna % CAPAI dinilai terhadap waktu berjalan: hijau sesuai, kuning minimal 80% dari yang seharusnya, merah di bawah itu. */
 const nilai=(v,t)=>v==null?'—':t?p1(v):`<span class="bl-pj ${W.tg>0?(v/W.tg<.8?'r':v/W.tg<1?'y':'h'):''}">${p1(v)}</span>`;
 const tumbuh=(b,k)=>{const f=k==='og'?rp:nn;if(b[k]==null)return b[k+'d']==null?'—':'<span class="bl-ns">basis 0</span>';return b.tot?`<span class="${cl(b[k])}" title="Selisih ${E(sl(b[k+'d'],f))}">${ar(b[k])}</span>`:`<span class="bl-gb" style="${heat(b[k])}" title="Selisih ${E(sl(b[k+'d'],f))}">${ar(b[k])}</span>`;};
 function isi(b,k){return k==='p'||k==='mp'?nilai(b[k],b.tot):k==='pr'||k==='mr'?p1(b[k]):['g','mg','sg','og'].includes(k)?tumbuh(b,k):k==='om'||k==='ol'?rp(b[k]):nn(b[k]);}
 function ring(p,cls,teks){const r=19,C=2*Math.PI*r,v=p==null?0:Math.max(0,Math.min(100,p));return `<svg class="${cls}" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="${r}" fill="none" stroke="#E3E9F0" stroke-width="4.2"/>${v?`<circle cx="22" cy="22" r="${r}" fill="none" stroke="${p<50?'#D2453F':'#0B5CAD'}" stroke-width="4.2" stroke-dasharray="${C*v/100} ${C}" transform="rotate(-90 22 22)"/>`:''}${W.tg<100?`<line x1="22" y1="1" x2="22" y2="7" stroke="#14263B" stroke-width="1.8" transform="rotate(${W.tg*3.6} 22 22)"/>`:''}<text x="22" y="${teks?25.2:27}" text-anchor="middle" font-size="${teks?8.8:Math.round(v)>=100?12.4:14.2}" font-weight="700" fill="#14263B">${p==null?'—':teks?p1(p):Math.round(p)+'%'}</text></svg>`;}
 const urut=()=>[...R].sort((a,b)=>{if(S.k==='n')return a.n.localeCompare(b.n,'id')*-S.dir;const x=a[S.k],y=b[S.k];if(x==null||y==null)return x==null&&y==null?0:x==null?1:-1;return (x-y)*S.dir||a.n.localeCompare(b.n,'id');});
 function gambar(){const hp=isMobile(),all=GR();if(S.g>=all.length)S.g=0;
  const gs=hp?[[...all[S.g].slice(0,2),all[S.g][2].filter(c=>!(S.g<2&&(c[0]==='lm'||c[0]==='ml')))]]:all,ti=k=>S.k===k?(S.dir<0?' ▼':' ▲'):'';
  const as=k=>S.k===k?` aria-sort="${S.dir<0?'descending':'ascending'}"`:'';
  const row=b=>`<tr data-blb="${E(b.n)}"${hp?' role="button" tabindex="0"':''}><td class="bl-n" title="${b.p==null?'Target belum ada':p1(b.p)+' dari target SELL THRU'}"><span class="bl-nw">${ring(b.p,'bl-lk')}<b>${E(b.n)}</b></span></td>${gs.map(g=>g[2].map((c,i)=>`<td class="${g[1]}${i?'':' bl-g'}">${isi(b,c[0])}</td>`).join('')).join('')}</tr>`;
  const cut=REPORT.coverage?.cutoff,tutup=W.tg>=100;
  return `<div class="bl-k"><b>TABEL LENGKAP PER BRAND</b><small>${E(rent(cut))} ${E(String(cut||'').slice(0,4))} · target bulan penuh · SELL OUT ${E(soNote().replace(/^SO /,''))}</small></div>`
   +(hp?`<div class="bl-ch">${all.map((g,i)=>`<button type="button" data-blg="${i}" class="${i===S.g?'on':''}" aria-pressed="${i===S.g}">${g[0]}</button>`).join('')}</div>`:'')
   +`<div class="bl-tw"><table class="bl-t" data-v7uni="1"><thead><tr><th class="bl-n" rowspan="2" data-bls="n"${as('n')}>BRAND${ti('n')}</th>${gs.map(g=>`<th class="${g[1]} bl-g bl-gh" colspan="${g[2].length}">${g[0]}</th>`).join('')}</tr><tr>${gs.map(g=>g[2].map((c,i)=>`<th class="${g[1]}${i?'':' bl-g'}" data-bls="${c[0]}"${as(c[0])}>${E(c[1])}${ti(c[0])}</th>`).join('')).join('')}</tr></thead><tbody>${R.length?urut().map(row).join(''):`<tr><td class="bl-0" colspan="20">Tidak ada data.</td></tr>`}</tbody>${T?`<tfoot>${row(T)}</tfoot>`:''}</table></div>`
   +`<div class="bl-lg">${tutup?'':`<span><i></i>Garis di lingkaran = waktu berjalan ${p1(W.tg)} (${W.run} dari ${W.days} hari kerja)</span>`}<span>${tutup?'Warna % CAPAI: hijau tercapai, kuning minimal 80%, merah di bawah 80%':'Warna % CAPAI dinilai terhadap waktu berjalan: hijau sesuai, kuning sedikit tertinggal, merah tertinggal jauh'}</span>${REPORT.previousCutoff?`<span>${LM()} = ${E(rent(REPORT.previousCutoff))}</span>`:''}<span>${hp?'Ketuk brand untuk rincian':'Klik judul kolom untuk mengurutkan'}</span></div>`;}
 function rinci(b){const m=Math.max(1,b.ak,b.lm||0),gg=k=>b[k]==null?'':`<em class="${cl(b[k])}">${ar(b[k])}</em>`,lm=(v,f)=>v==null?'':`<small>${LM()} ${f(v)}</small>`;
  return `<div class="bl-rc"><div class="bl-r1">${ring(b.p,'bl-lb',1)}<div><h5>${E(b.n)}</h5><div class="bl-r3"><div><small>TARGET</small><span>${nn(b.tg)}</span></div><div><small>AKTUAL</small><span>${nn(b.ak)}</span></div><div><small>KURANG</small><span>${b.tg==null?'—':nn(Math.max(0,b.tg-b.ak))}</span></div></div></div></div>
   <div class="bl-pb"><div><span>${LM()==='LM'?'AKTUAL':'MTD'}</span><u style="width:${Math.max(0,b.ak)/m*100}%;background:#0B5CAD!important"></u><span>${nn(b.ak)}</span></div>${b.lm==null?'':`<div><span>${LM()}</span><u style="width:${Math.max(0,b.lm)/m*100}%;background:#C3CDD8!important"></u><span>${nn(b.lm)}</span></div>`}${b.gd==null?'':`<p class="${cl(b.gd)}">SELL THRU ${b.g==null?'':ar(b.g)} (${sl(b.gd,nn)} unit)</p>`}</div>
   <div class="bl-r4"><div><small>MOD ${p1(b.mp)}</small><span>${nn(b.mt)} | ${nn(b.ma)}</span>${gg('mg')}${lm(b.ml,nn)}</div><div><small>NOO</small><span>${nn(b.noo)}</span></div><div><small>SELL OUT</small><span>${nn(b.so)}</span>${gg('sg')}${lm(b.sl,nn)}</div><div><small>OMZET</small><span>${rp(b.om)}</span>${gg('og')}${lm(b.ol,rp)}</div></div></div><button type="button" class="brShX" onclick="v6SheetClose()">TUTUP</button>`;}
 function ulang(el,fok){const tw=el.querySelector('.bl-tw'),x=tw?tw.scrollLeft:0,y=scrollY;el.innerHTML=gambar();const t2=el.querySelector('.bl-tw');if(t2&&!fok?.startsWith('[data-blg'))t2.scrollLeft=x;if(scrollY!==y)scrollTo(0,y);if(fok)el.querySelector(fok)?.focus({preventScroll:true});}
 window.dsmBrandLengkap={
  html(rows){siap(rows);return `<section class="brg bl-p" data-nolabel="1" id="brLengkap">${gambar()}</section>`;},
  bind(v){const el=v.querySelector('#brLengkap');if(!el)return;
   el.addEventListener('click',e=>{const s=e.target.closest('[data-bls]'),g=e.target.closest('[data-blg]'),b=e.target.closest('[data-blb]');
    if(s){const k=s.dataset.bls;if(S.k===k)S.dir*=-1;else{S.k=k;S.dir=-1;}ulang(el);}
    else if(g){S.g=+g.dataset.blg;const c=GR()[S.g][2],d=c[0][0]==='tg'?'ak':c[0][0]==='mt'?'ma':c[0][0];S.k=d;S.dir=-1;ulang(el,`[data-blg="${S.g}"]`);}
    else if(b&&isMobile()){const r=[...R,T].find(x=>x&&x.n===b.dataset.blb);if(r)v6Sheet(rinci(r));}});
   el.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-blb]')){e.preventDefault();e.target.click();}});}
 };
})();
