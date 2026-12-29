/* Tombol AI Assistant di header (HP), sebelah kanan. 27 Des 2026: dulu melayang di kanan bawah dan menutup angka.
   Mockup: doc/mockup/2026-12-27/dsm-hp-robot-peringkat-kpirgm-v2.html (opsi C) */
(function(){
'use strict';
let fab=null;
const LOGO='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 3C12.4 3 3 11 3 21c0 5.4 2.8 10.2 7.2 13.5-.3 3-1.6 6-3.7 8.5 4.6-.4 8.6-2.1 11.4-4.3 1.9.4 3.9.6 6.1.6 11.6 0 21-8 21-18S35.6 3 24 3z" fill="#fff"/><rect x="11" y="13" width="26" height="17" rx="7" fill="#0B5CAD"/><rect x="13.5" y="15.5" width="21" height="12" rx="5" fill="#fff"/><circle cx="19.5" cy="20.5" r="1.8" fill="#0B5CAD"/><circle cx="28.5" cy="20.5" r="1.8" fill="#0B5CAD"/><path d="M21 24.2q3 2.4 6 0" fill="none" stroke="#0B5CAD" stroke-width="1.5" stroke-linecap="round"/></svg>';
const page=()=>{try{return typeof PAGE!=='undefined'?PAGE:''}catch(e){return ''}};
const eligible=()=>{const mb=document.getElementById('mBottom');if(!mb||getComputedStyle(mb).display==='none'||!mb.offsetHeight)return false;const p=page();if(p==='ai')return false;if(document.getElementById('mobileMore'))return false;return !!document.querySelector('#navigation [data-page="ai"]');};
/* di kiri chip DEMO, tombol publikasi data (Super Admin), atau tombol perbarui bila salah satunya ada di ujung kanan header */
function atur(){let r=12;const w=innerWidth;fab.classList.toggle('kecil',w<=380&&!!document.querySelector('#pqTopWrap .pqTop'));['#demoBanner .demoMini','#pqTopWrap .pqTop'].concat(document.body.classList.contains('dsmHeroPage')?['#app .topbar .v7refresh']:[]).forEach(q=>{const e=document.querySelector(q);if(!e||!e.offsetWidth)return;const x=e.getBoundingClientRect().left;if(x>w/2)r=Math.max(r,Math.round(w-x)+8);});fab.style.right=r+'px';document.documentElement.style.setProperty('--aiKiri',(r+fab.offsetWidth+8)+'px');}
function build(){fab=document.createElement('button');fab.type='button';fab.id='dsmAiFab';fab.setAttribute('aria-label','Buka AI Assistant');fab.innerHTML=LOGO+'<span>AI</span>';fab.hidden=true;document.body.appendChild(fab);
 fab.onclick=()=>{try{navigateTo('ai')}catch(e){}};addEventListener('resize',()=>{if(!fab.hidden)atur()});}
function sync(){if(!fab){if(!document.body)return;build()}const ok=eligible();if(fab.hidden===ok)fab.hidden=!ok;if(ok)atur()}
setInterval(sync,700);document.addEventListener('DOMContentLoaded',sync);
/* tombol publikasi muncul/berubah lebar (persen) kapan saja: geser saat itu juga, tidak menunggu putaran 700 ms */
new MutationObserver(m=>{if(fab&&!fab.hidden&&m.some(x=>x.target.id==='pqTopWrap'||[...x.addedNodes].some(n=>n.id==='pqTopWrap')))atur();}).observe(document.documentElement,{childList:true,subtree:true});
})();
