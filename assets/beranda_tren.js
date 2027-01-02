/* BERANDA › TREN, semua jabatan (2 Jan 2027, mockup dsm-beranda-tren-v1 susunan A): TREN BULANAN + POLA HARI di kiri, KALENDER di kanan.
   Satu pilihan brand (V6X.calB) untuk ketiga panel. Hitungan tetap dari dsm.js: v6XHist (data-rows), v6XPola, dan aturan warna v7TrxCal.
   Dipanggil v6ExecDraw0 (kunci 'N') dan beranda_low.js (kunci 'O'). Gaya: beranda_tren.css. */
(function(){
'use strict';
if(window.dsmBerandaTren)return;
const E=s=>esc(String(s??'')),HR=['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
const P=v=>(Math.round(v*10)/10).toLocaleString('id-ID')+'%',kl=c=>c>=100?'up':c>=80?'wr':'dn';
let hp=false;
const sg=(at,L,on)=>`<span class="bt-sg">${L.map(x=>`<button type="button" ${at}="${E(x[0])}" class="${String(x[0])===String(on)?'on':''}" aria-pressed="${String(x[0])===String(on)}">${E(x[1])}</button>`).join('')}</span>`;
/* 2 Jan 2027 siang: grafik kembali memakai v6XHist (garis growth di atas batang), pilihan user; klik bulan dan kotak rinciannya ditangani v7Trend (index.php) */
function tren(d,key,B){return `<section class="bt-pn bt-t" id="btTren"><header><div><h2>TREN BULANAN SELL THRU</h2><small>Klik bulan untuk melihat rinciannya</small></div><button type="button" title="Layar penuh" aria-label="Layar penuh" class="v6xfsBtn" data-v6projfs="btTren">⛶</button></header><div class="bt-is">${v6XHist(d,key,B)}</div></section>`;}
function pola(d,key,B,o){const {cnt,vals,avg,needD}=v6XPola(d,key,B,o),T=v6XM(o,B,'st').t||0,ok=vals.map((v,i)=>cnt[i]?i:-1).filter(i=>i>=0),hi=ok.length?ok.reduce((a,i)=>vals[i]>vals[a]?i:a,ok[0]):-1,lo=ok.length?ok.reduce((a,i)=>vals[i]<vals[a]?i:a,ok[0]):-1,mx=Math.max(1,...vals)*1.02,isi=ok.some(i=>vals[i]>0);
 return `<section class="bt-pn bt-p"><header><div><h2>POLA HARI SENIN SAMPAI SABTU</h2><small>Rata-rata unit per hari kerja, 1 sampai ${tgl(d.cutoff)}</small></div></header><div class="bt-is">${isi?`<div class="bt-pl"><span class="h">HARI</span><span></span><span class="h r">UNIT / HARI</span><span class="h r">VS RATA-RATA</span>${vals.map((v,i)=>{const p=cnt[i]&&avg?(v-avg)/avg*100:null;return `<span class="d" title="${cnt[i]} hari">${HR[i]}</span><div class="tr"><u class="${hi!==lo&&i===hi?'hi':hi!==lo&&i===lo?'lo':''}" style="width:${v/mx*100}%!important"></u><em style="left:${avg/mx*100}%!important"></em></div><span class="r">${cnt[i]?num(v):'—'}</span><span class="r ${p==null?'':'bt-'+(p<0?'dn':'up')}">${p==null?'—':(p<0?'▼ ':'▲ ')+P(Math.abs(p))}</span>`;}).join('')}</div><div class="bt-ft"><span>┆ Rata-rata <b>${num(avg)}</b> / hari</span>${needD?`<span>Butuh <b>${num(needD)}</b> / hari</span>`:T&&d.days?`<span>Target <b>${num(T/d.days)}</b> / hari</span>`:''}${hi!==lo?`<span>Tertinggi <b>${HR[hi]}</b></span><span>Terendah <b>${HR[lo]}</b></span>`:''}</div>`:'<p class="bt-ks">Belum ada penjualan untuk pilihan ini.</p>'}</div></section>`;}
function kalender(d,key,B,o){const src=(d.daily||{})[key]||{},jml=x=>B==='ALL'?Object.values(x).reduce((a,b)=>a+b,0):(x[B]||0),rp=typeof REPORT!=='undefined'&&REPORT&&REPORT.period===d.period?REPORT:null,dl={};
 /* jumlah dealer hanya dipakai bila unitnya sama persis dengan laporan (cakupan sama) */
 if(rp&&B==='ALL')(rp.daily||[]).forEach(x=>dl[x.date]=x);
 const T=v6XM(o,B,'st').t||0,tg=T&&d.days?T/d.days:0,akhir=+PortalCore_end(d.period).slice(8),run=+d.cutoff.slice(8),sisa=Math.max(0,d.days-d.run),lead=(new Date(d.period+'-01T00:00:00').getDay()+6)%7,Q={};let total=0;
 for(let t=1;t<=run;t++){const k=d.period+'-'+String(t).padStart(2,'0');Q[t]=src[k]?jml(src[k]):0;total+=Q[t];}
 const butuh=sisa&&T?Math.max(0,T-total)/sisa:0,best=Math.max(0,...Object.keys(Q).filter(t=>!v6Off(d.period+'-'+String(t).padStart(2,'0'))).map(t=>Q[t]));
 let h=['SEN','SEL','RAB','KAM','JUM','SAB'].map(x=>`<span class="hh">${x}</span>`).join('')+'<span class="hh m">MIN</span>'+(hp?'':'<span class="hh">TOTAL<span class="lb2"> MINGGU</span></span>')+'<span></span>'.repeat(lead),s=0,w=0,f=false;const mg=[];
 const tutup=()=>{const p=w?s/w*100:null,n=mg.length+1;mg.push([n,s,p,f]);if(!hp)h+=`<div class="bt-dy mg"><i>MINGGU ${n}</i><q></q><b>${f&&!w?'—':num(s)}</b><small class="${f||p==null?'':'bt-'+kl(p)}">${f?(w?'berjalan':'belum'):p==null?'':Math.round(p)+'% target'}</small></div>`;s=0;w=0;f=false;};
 for(let t=1;t<=akhir;t++){const k=d.period+'-'+String(t).padStart(2,'0'),off=v6Off(k),q=Q[t]||0,dow=(lead+t-1)%7;
  if(t>run){f=true;h+=off?`<div class="bt-dy l"><i>${t}</i><q></q><b>Libur</b></div>`:`<div class="bt-dy s"><i>${t}</i><q></q><b>${butuh?(hp?'':'butuh ')+num(butuh):'—'}</b></div>`;}
  else if(off&&!q)h+=`<div class="bt-dy l"><i>${t}</i><q></q><b>Libur</b></div>`;
  else{s+=q;if(!off)w+=tg;const p=tg&&!off?q/tg*100:null,c=off?'l':p==null?'n':p>=100?'g':p>=60?'w':'r',x=dl[k]&&dl[k].qty===q?dl[k].outlets:null;
   h+=`<button type="button" class="bt-dy ${c} ${best&&q===best&&!off?'top':''} ${hp?'v6tipD':''}" data-v6xday="${k}" data-ctx="${E(key)}"${v6Tip({t:E(tgl(k)),rows:[['SELL THRU',num(q)+' unit']].concat(x==null?[]:[['Dealer order',num(x)]]).concat(p==null?[]:[['Target harian',num(Math.round(tg))+' unit'],['Capaian',pct(p)]])})}><i>${t}</i><q>${p==null?'':Math.floor(p)+'%'}</q><b>${num(q)}</b>${x==null||hp?'':`<small>${num(x)} dealer</small>`}</button>`;}
  if(dow===6||t===akhir){if(dow!==6&&!hp)h+='<span></span>'.repeat(6-dow);tutup();}}
 return `<section class="bt-pn bt-k"><header><div><h2>KALENDER SELL THRU HARIAN</h2><small>${tg?`Target ${num(Math.round(tg))} unit per hari kerja`:'Target harian belum tersedia'} · klik tanggal untuk rincian</small></div></header><div class="bt-is"><div class="bt-kl">${h}</div>${hp?`<div class="bt-mg" style="grid-template-columns:repeat(${mg.length},1fr)!important">${mg.map(z=>`<div><span>MG ${z[0]}</span><b>${z[3]&&!z[1]?'—':num(z[1])}</b><span class="${z[3]||z[2]==null?'':'bt-'+kl(z[2])}">${z[3]?(z[1]?'berjalan':'belum'):z[2]==null?'—':Math.round(z[2])+'%'}</span></div>`).join('')}</div>`:''}<div class="bt-lg">${tg?'<span><i style="background:#8CCBB6!important"></i>Target tercapai</span><span><i style="background:#F0D282!important"></i>60 sampai 99%</span><span><i style="background:#EFA9A5!important"></i>Di bawah 60%</span>':''}<span><i style="border:1.5px solid #0B5CAD!important"></i>Tertinggi</span></div></div></section>`;}
function isi(d,key){hp=isMobile();const B=d.brands.includes(V6X.calB)?V6X.calB:'ALL',o=d.nodes[key]||{};
 return `<div class="bt-fl"><b>BRAND</b>${sg('data-bt-b',[['ALL','SEMUA']].concat(d.brands.map(b=>[b,b])),B)}<span class="kt">Berlaku untuk ketiga panel · data s.d. ${tgl(d.cutoff)}</span></div><div class="bt-gr">${tren(d,key,B)}${pola(d,key,B,o)}${kalender(d,key,B,o)}</div>`;}
const html=(d,key)=>`<div class="v6xaksi bl-w" data-v7tab="t"><div class="btr brg ${isMobile()?'hp':''}" data-nolabel data-key="${key}">${isi(d,key)}</div></div>`;
/* hanya bagian ini yang digambar ulang; posisi halaman dan geseran tetap */
function ulang(R){const d=V6X.data;if(!d)return;const y=scrollY,b=R.querySelector('.v7tscroll')?.scrollLeft||0;R.innerHTML=isi(d,R.dataset.key);R.classList.toggle('hp',hp);window.dsmTren?.();const c=R.querySelector('.v7tscroll');if(c&&b)c.scrollLeft=b;if(Math.abs(scrollY-y)>1)scrollTo(scrollX,y);}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('.btr [data-bt-b]');if(!t)return;const R=t.closest('.btr'),b=t.dataset.btB;V6X.calB=b;ulang(R);R.querySelector(`[data-bt-b="${CSS.escape(b)}"]`)?.focus({preventScroll:true});});
try{mobileViewport.addEventListener('change',()=>document.querySelectorAll('.btr').forEach(R=>ulang(R)));}catch(e){}
window.dsmBerandaTren={html};
})();
