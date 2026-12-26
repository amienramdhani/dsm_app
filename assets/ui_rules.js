/* DSM aturan UI global (2026-11-30): tombol berbentuk kapsul diubah jadi kotak dengan ujung membulat (8px).
   Kapsul = radius >= setengah tinggi dan lebar jelas lebih besar dari tinggi. Tombol bulat (ikon) tidak diubah. */
(function(){
'use strict';
const SEL='button,.chip,[role="tab"],[role="tablist"],.btn,a.btn,input[type="button"],input[type="submit"]';
function fix(root){(root.querySelectorAll?root:document).querySelectorAll(SEL).forEach(el=>{if(el.dataset.uiR||el.matches('.brTabs,.tvTabs,.v8tabs,.tpAna,.v7dtb,.tm-role-tabs,.dtdTabs,.txcTabs,.ntTabs'))return;/* panel tab punya sudut sendiri */const r=el.getBoundingClientRect();if(!r.width||!r.height)return;el.dataset.uiR='1';const cs=getComputedStyle(el),rad=parseFloat(cs.borderTopLeftRadius)||0;if(rad>=Math.min(r.height*0.38,12)&&r.width>r.height*1.3&&rad>8)el.style.setProperty('border-radius','8px','important');});}
/* 2026-12-02 anti-freeze: hanya proses elemen yang BARU ditambahkan (bukan seluruh halaman tiap ada perubahan). */
let t=0,Q=new Set();const run=()=>{clearTimeout(t);t=setTimeout(()=>{const roots=[...Q];Q.clear();roots.forEach(r=>{if(r.isConnected){if(r.matches&&r.matches(SEL))fix({querySelectorAll:()=>[r]});fix(r);}});},80);};
new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1)Q.add(n);if(Q.size)run();}).observe(document.documentElement,{childList:true,subtree:true});
const all=()=>{Q.add(document.documentElement);run();};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',all);else all();
})();
/* 2026-11-30: desktop: SEMUA dropdown (>= 2 pilihan); HP: semua dropdown (sejak 23 Des 2026), otomatis bisa diketik untuk mencari (dsmSearchable).
   Nilai tetap harus dari daftar. Dropdown pendek (Jenis order, Nominal/%) tetap biasa. Tambah kelas .dsmNoSearch untuk mengecualikan. */
(function(){
'use strict';
function auto(root){root=root||document;if(typeof window.dsmSearchable!=='function')return;root.querySelectorAll('.ss>select.ss-native').forEach(s=>{const i=s.parentNode.querySelector('.ss-in');if(i&&document.activeElement!==i){const l=s.options[s.selectedIndex]?.text||'';if(i.value!==l)i.value=l;}});const sels=root===document?document.querySelectorAll('#app select,#mask select,#v6SheetC select'):[...(root.matches&&root.matches('select')?[root]:[]),...root.querySelectorAll('select')].filter(x=>x.closest('#app,#mask,#v6SheetC'));sels.forEach(s=>{if(s.dataset.ss||s.multiple||s.size>1||s.disabled||s.classList.contains('dsmNoSearch')||s.closest('.dsmNoSearch')||s.options.length<2||s.hasAttribute('data-nodd'))return;if([...s.classList].some(c=>/native/i.test(c))||s.dataset.pp||getComputedStyle(s).opacity==='0')return;const r=s.getBoundingClientRect();if(r.width<40||r.height<14)return;try{window.dsmSearchable(s,'Ketik untuk mencari…');if(window.innerWidth<=760&&s.options.length<7){const i=s.parentNode.querySelector('.ss-in');if(i)i.setAttribute('inputmode','none');}/* 23 Des 2026: HP semua dropdown gaya DSM; pilihan pendek tidak memunculkan keyboard */}catch(e){}});}
let t=0,Q=new Set();new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1&&!(n.classList&&(n.classList.contains('ss-list')||n.classList.contains('ss'))))Q.add(n);if(!Q.size)return;clearTimeout(t);t=setTimeout(()=>{const r=[...Q];Q.clear();r.forEach(x=>{if(x.isConnected&&x.querySelectorAll)auto(x);});},120);}).observe(document.documentElement,{childList:true,subtree:true});
setTimeout(()=>auto(document),300);
document.addEventListener('click',()=>{if(window.innerWidth<=760)setTimeout(()=>auto(document),120);},true);/* panel FILTER HP yang baru dibuka */
})();
/* 2026-11-30: baris TOTAL yang selnya kurang dari jumlah kolom dilengkapi sel kosong,
   supaya saat menempel di bawah tidak ada isi baris lain yang "tembus" di kolom kanan (overlap). */
(function(){
'use strict';
const span=tr=>[...tr.cells].reduce((n,c)=>n+(c.colSpan||1),0);
function pad(root){root=root||document;const tbs=root===document?document.querySelectorAll('#app table,#mask table'):[...(root.matches&&root.matches('table')?[root]:[]),...root.querySelectorAll('table'),...(root.closest?[root.closest('table')].filter(Boolean):[])];new Set(tbs).forEach(tb=>{if(!tb.closest('#app,#mask'))return;const h=tb.tHead&&tb.tHead.rows[tb.tHead.rows.length-1];if(!h)return;let cols=0;for(const r of tb.tHead.rows)cols=Math.max(cols,span(r));tb.querySelectorAll('tbody tr.totalRow,tfoot tr').forEach(tr=>{let n=span(tr);while(n<cols){const td=document.createElement(tr.cells[0]?.tagName==='TH'?'th':'td');td.className='uiPad';tr.appendChild(td);n++;}});});}
let t=0,Q=new Set();new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1&&!(n.classList&&n.classList.contains('uiPad')))Q.add(n);if(!Q.size)return;clearTimeout(t);t=setTimeout(()=>{const r=[...Q];Q.clear();r.forEach(x=>{if(x.isConnected&&x.querySelectorAll)pad(x);});},150);}).observe(document.documentElement,{childList:true,subtree:true});
setTimeout(()=>pad(document),300);
})();

/* 9 Des 2026 (+11 Des: juga pilihan dropdown): centang checkbox/radio tidak boleh membuat halaman/tabel loncat ke atas (banyak halaman merender ulang list saat dicentang).
   Posisi scroll jendela & semua kotak scroll dicatat sebelum handler jalan, lalu dikembalikan sesudah render ulang. Berlaku di semua halaman. */
(function(){
  if(window.__dsmKeepScroll)return;window.__dsmKeepScroll=1;
  const key=el=>{const p=[];while(el&&el!==document.body&&p.length<8){if(el.id){p.unshift('#'+el.id);break}const par=el.parentElement;const i=par?[...par.children].indexOf(el):0;p.unshift(el.tagName+'.'+(el.className&&el.className.baseVal===undefined?String(el.className).trim().split(/\s+/)[0]:'')+':'+i);el=par}return p.join('>')};
  const find=k=>{const parts=k.split('>');let el=null;for(const s of parts){if(s[0]==='#'){el=document.getElementById(s.slice(1));if(!el)return null;continue}const i=+s.split(':').pop();el=(el||document.body).children[i];if(!el)return null}return el};
  const capture=()=>{const list=[];document.querySelectorAll('*').forEach(el=>{if(el.scrollTop>0||el.scrollLeft>0)list.push([key(el),el.scrollTop,el.scrollLeft])});return {x:window.scrollX,y:window.scrollY,list}};
  const restore=s=>{if(Math.abs(window.scrollY-s.y)>4)window.scrollTo(s.x,s.y);s.list.forEach(([k,t,l])=>{const el=find(k);if(el&&(Math.abs(el.scrollTop-t)>4||Math.abs(el.scrollLeft-l)>4)){el.scrollTop=t;el.scrollLeft=l}})};
  document.addEventListener('change',e=>{const t=e.target;if(!t||!(t.type==='checkbox'||t.type==='radio'||t.tagName==='SELECT'))return;const s=capture();Promise.resolve().then(()=>restore(s));setTimeout(()=>restore(s),0);requestAnimationFrame(()=>restore(s));setTimeout(()=>restore(s),120)},true);
  /* 11 Des 2026: klik kartu/tombol yang merender ulang isi halaman juga tidak boleh melempar ke atas.
     Hanya bila tetap di halaman yang sama (PAGE tidak berubah) dan bukan klik navigasi. Juga kotak scroll terdekat. */
  const pg=()=>{try{return typeof PAGE!=='undefined'?PAGE:''}catch(e){return ''}};
  const NAV='a[href]:not([href^="#"]),nav,[data-page],[data-nav],.bnav,.bottomNav,.v7nav,.topnav,.drawer,#drawer,.navTabs,[data-no-keep]';
  document.addEventListener('click',e=>{const t=e.target;if(!t||!t.closest||t.closest(NAV)||t.closest('.modal,.sheet,.v7sheet'))return;
    const y=window.scrollY,x=window.scrollX,p=pg();if(y<60)return;
    let box=t.parentElement;while(box&&box!==document.body&&!(box.scrollHeight>box.clientHeight+4&&/(auto|scroll)/.test(getComputedStyle(box).overflowY)))box=box.parentElement;
    const bk=box&&box!==document.body?key(box):null,bt=box?box.scrollTop:0;
    const back=()=>{if(pg()!==p)return;if(window.scrollY<y-80)window.scrollTo(x,y);if(bk){const b=find(bk);if(b&&b.scrollTop<bt-40)b.scrollTop=bt;}};
    Promise.resolve().then(back);requestAnimationFrame(back);setTimeout(back,120);setTimeout(back,350);},true);
})();
/* 11 Des 2026: dropdown pilihan (ceklis brand/indikator/status, popover type Program) tidak boleh terpotong komponen lain.
   Saat dibuka, kotak pilihannya ditaruh "fixed" di atas semua elemen, menempel di bawah tombolnya (atau di atas bila ruang bawah sempit). */
(function(){
  if(window.__dsmPopFix)return;window.__dsmPopFix=1;
  const SEL='details[open]>.historyBrandChoices';
  function place(pop,anchor){const r=anchor.getBoundingClientRect();if(!r.width&&!r.height)return;const vw=innerWidth,vh=innerHeight;
    pop.style.setProperty('position','fixed','important');pop.style.setProperty('z-index','9500','important');pop.style.setProperty('margin','0','important');
    const w=Math.min(Math.max(pop.offsetWidth,r.width,220),vw-16);let left=Math.min(Math.max(8,r.left),vw-w-8);
    const below=vh-r.bottom-8,above=r.top-8,up=below<200&&above>below,maxH=Math.max(140,(up?above:below)-4);
    pop.style.setProperty('left',left+'px','important');pop.style.setProperty('right','auto','important');pop.style.setProperty('max-height',maxH+'px','important');pop.style.setProperty('overflow','auto','important');
    if(up){pop.style.setProperty('top','auto','important');pop.style.setProperty('bottom',(vh-r.top+4)+'px','important');}else{pop.style.setProperty('bottom','auto','important');pop.style.setProperty('top',(r.bottom+4)+'px','important');}}
  function fixAll(){document.querySelectorAll(SEL).forEach(p=>{const d=p.parentElement,s=d.querySelector(':scope>summary');if(s)place(p,s);});
    document.querySelectorAll('.prg .tpp').forEach(p=>{const a=p.parentElement&&p.parentElement.querySelector('button');if(a)place(p,a);});}
  document.addEventListener('toggle',e=>{const d=e.target;if(d&&d.tagName==='DETAILS'&&d.open&&d.querySelector(':scope>.historyBrandChoices'))requestAnimationFrame(fixAll);},true);
  new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1&&n.classList&&n.classList.contains('tpp')){requestAnimationFrame(fixAll);return;}}).observe(document.documentElement,{childList:true,subtree:true});
  addEventListener('scroll',()=>{if(document.querySelector(SEL+',.prg .tpp'))fixAll();},true);addEventListener('resize',fixAll);
  // tutup ceklis yang terbuka bila klik di luar
  document.addEventListener('click',e=>{document.querySelectorAll('details[open]').forEach(d=>{if(d.querySelector(':scope>.historyBrandChoices')&&!d.contains(e.target))d.open=false;});},true);
})();

/* 23 Des 2026 (mockup dsm-audit-perbaikan-v1 nomor 11): filter wilayah/orang yang pilihannya cuma satu disembunyikan, muncul lagi kalau pilihannya lebih dari satu.
   Hanya filter halaman (bukan Admin, form isian, atau popup). Selama filter wilayah lain sedang dipakai, keadaannya tidak diubah supaya bar filter tidak loncat. */
(function(){
'use strict';
const RE=/^(big region|region|sub region|rgm|asm|sales|tingkat)$/i,ALLV=/^(all|semua.*|memuat.*|)$/i;
const name=l=>{for(const n of l.childNodes)if(n.nodeType===3&&n.data.trim())return n.data.trim();const s=l.querySelector(':scope>span:not(.ss)');return s?s.textContent.trim():'';};
const isAll=o=>!o||o.value===''||ALLV.test(o.value)||/^semua\b/i.test(o.text.trim());
function run(){let pg='';try{pg=PAGE}catch(e){}if(['admin','transfer','koreksi','tmorder'].includes(pg))return;
 const L=[];document.querySelectorAll('#view label,#v6SheetC label').forEach(l=>{const s=l.querySelector('select');if(!s||s.multiple||!RE.test(name(l)))return;const f=l.closest('form');if(f&&f.id!=='historyFilters')return;L.push([l,s,l.parentElement]);});
 L.forEach(([l,s,p])=>{const real=[...s.options].filter(o=>!isAll(o)),used=L.some(x=>x[1]!==s&&x[2]===p&&!/^tingkat$/i.test(name(x[0]))&&!isAll(x[1].options[x[1].selectedIndex]));
  if(used&&l.dataset.uiOne)return;if([...s.options].some(o=>/^memuat/i.test(o.text)))return;const one=real.length<=1;l.dataset.uiOne=one?'1':'0';l.classList.toggle('uiOneHide',one);if(one)l.style.setProperty('display','none','important');else l.style.removeProperty('display');});}
let t=0;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(run,60);}).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener('DOMContentLoaded',run);
})();
