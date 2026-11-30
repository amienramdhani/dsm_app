/* DSM aturan UI global (2026-11-30): tombol berbentuk kapsul diubah jadi kotak dengan ujung membulat (8px).
   Kapsul = radius >= setengah tinggi dan lebar jelas lebih besar dari tinggi. Tombol bulat (ikon) tidak diubah. */
(function(){
'use strict';
const SEL='button,.chip,[role="tab"],[role="tablist"],.btn,a.btn,input[type="button"],input[type="submit"]';
function fix(root){(root.querySelectorAll?root:document).querySelectorAll(SEL).forEach(el=>{if(el.dataset.uiR)return;const r=el.getBoundingClientRect();if(!r.width||!r.height)return;el.dataset.uiR='1';const cs=getComputedStyle(el),rad=parseFloat(cs.borderTopLeftRadius)||0;if(rad>=Math.min(r.height*0.38,12)&&r.width>r.height*1.3&&rad>8)el.style.setProperty('border-radius','8px','important');});}
let t=0;const run=()=>{clearTimeout(t);t=setTimeout(()=>fix(document),60);};
new MutationObserver(run).observe(document.documentElement,{childList:true,subtree:true});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
/* 2026-11-30: desktop: SEMUA dropdown (>= 2 pilihan); HP: daftar panjang (>= 7 pilihan, supaya keyboard tidak muncul untuk pilihan pendek) otomatis bisa diketik untuk mencari (dsmSearchable).
   Nilai tetap harus dari daftar. Dropdown pendek (Jenis order, Nominal/%) tetap biasa. Tambah kelas .dsmNoSearch untuk mengecualikan. */
(function(){
'use strict';
function auto(){if(typeof window.dsmSearchable!=='function')return;document.querySelectorAll('.ss>select.ss-native').forEach(s=>{const i=s.parentNode.querySelector('.ss-in');if(i&&document.activeElement!==i){const l=s.options[s.selectedIndex]?.text||'';if(i.value!==l)i.value=l;}});document.querySelectorAll('#app select,#mask select').forEach(s=>{if(s.dataset.ss||s.multiple||s.size>1||s.disabled||s.classList.contains('dsmNoSearch')||s.closest('.dsmNoSearch')||s.options.length<(window.innerWidth>760?2:7)||s.hasAttribute('data-nodd'))return;if([...s.classList].some(c=>/native/i.test(c))||s.dataset.pp||getComputedStyle(s).opacity==='0')return;const r=s.getBoundingClientRect();if(r.width<40||r.height<14)return;try{window.dsmSearchable(s,'Ketik untuk mencari…');}catch(e){}});}
let t=0;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(auto,120);}).observe(document.documentElement,{childList:true,subtree:true});
setTimeout(auto,300);
})();
/* 2026-11-30: baris TOTAL yang selnya kurang dari jumlah kolom dilengkapi sel kosong,
   supaya saat menempel di bawah tidak ada isi baris lain yang "tembus" di kolom kanan (overlap). */
(function(){
'use strict';
const span=tr=>[...tr.cells].reduce((n,c)=>n+(c.colSpan||1),0);
function pad(){document.querySelectorAll('#app table,#mask table').forEach(tb=>{const h=tb.tHead&&tb.tHead.rows[tb.tHead.rows.length-1];if(!h)return;let cols=0;for(const r of tb.tHead.rows)cols=Math.max(cols,span(r));tb.querySelectorAll('tbody tr.totalRow,tfoot tr').forEach(tr=>{let n=span(tr);while(n<cols){const td=document.createElement(tr.cells[0]?.tagName==='TH'?'th':'td');td.className='uiPad';tr.appendChild(td);n++;}});});}
let t=0;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(pad,150);}).observe(document.documentElement,{childList:true,subtree:true});
setTimeout(pad,300);
})();
