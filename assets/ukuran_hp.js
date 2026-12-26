/* UKURAN TAMPILAN HP (26 Des 2026, mockup doc/mockup/2026-12-26/dsm-ukuran-tampilan-hp-v1.html).
   Khusus HP: 100% di browser tampil seperti zoom 80%. Pilihan KECIL 80, SEDANG 90, BESAR 100 ada di menu LAINNYA dan diingat per HP.
   Dimuat di <head> tepat setelah meta viewport supaya ukurannya benar sejak awal. Desktop dan tablet tidak berubah.
   Pengaman: HP yang zoom browsernya sudah dikecilkan sendiri tidak dikecilkan dua kali. */
(function(){
'use strict';
const KEY='dsm-ukuran-hp',BAWAAN=80,PIL=[[80,'KECIL'],[90,'SEDANG'],[100,'BESAR']],D=document.documentElement,meta=document.querySelector('meta[name=viewport]'),ASLI='width=device-width,initial-scale=1';
if(!meta||window.dsmUkuranHp)return;
const hp=()=>Math.min(screen.width,screen.height)<=600&&(navigator.maxTouchPoints>0||matchMedia('(pointer:coarse)').matches);
const baca=()=>{let v=0;try{v=+localStorage.getItem(KEY)}catch(e){}return PIL.some(p=>p[0]===v)?v:BAWAAN};
const tegak=()=>matchMedia('(orientation:portrait)').matches,lebarHp=()=>{const a=Math.min(screen.width,screen.height),b=Math.max(screen.width,screen.height);return tegak()?a:b};
let kini=ASLI;const tulis=v=>{if(v!==kini){kini=v;meta.setAttribute('content',v)}};
/* lebar = lebar halaman sebelum diatur. Lebih besar dari lebar HP berarti pengguna sudah mengecilkan zoom browser. */
let awal=0,arah=null;
function pasang(){if(!hp()){tulis(ASLI);return}
 const u=baca(),s=lebarHp();if(arah!==tegak()){arah=tegak();awal=0}
 if(kini===ASLI)awal=D.clientWidth||innerWidth;
 const zoom=awal?awal/s:1;let w=Math.round(s*100/u);
 if(s<=760&&w>760)w=760; /* posisi mendatar: jangan sampai berubah ke tampilan desktop */
 if(u===100||w<=s||zoom>1.03&&awal>=w*.97){tulis(ASLI);return}
 const k=Math.round(s/w*1e4)/1e4;tulis('width='+w+',initial-scale='+k+',minimum-scale='+k)}
const css=document.createElement('style');css.textContent='html{-webkit-text-size-adjust:100%;text-size-adjust:100%;touch-action:manipulation}';(document.head||D).append(css);
pasang();
document.addEventListener('DOMContentLoaded',pasang);
addEventListener('orientationchange',()=>setTimeout(()=>{if(hp()){tulis(ASLI);requestAnimationFrame(()=>requestAnimationFrame(pasang))}},120));
const tombol=()=>PIL.map(p=>`<button type="button" data-uhp="${p[0]}" aria-pressed="${p[0]===baca()}" class="${p[0]===baca()?'on':''}">${p[1]}</button>`).join('');
window.dsmUkuranHp={baca,kotak:()=>hp()?`<div class="mmUk"><div class="mmGl">UKURAN TAMPILAN</div><div class="mmUkB" role="group" aria-label="Ukuran tampilan">${tombol()}</div></div>`:''};
document.addEventListener('click',e=>{const b=e.target instanceof Element&&e.target.closest('[data-uhp]');if(!b)return;e.stopPropagation();try{localStorage.setItem(KEY,b.dataset.uhp)}catch(x){}
 b.parentElement.innerHTML=tombol();pasang();setTimeout(()=>dispatchEvent(new Event('resize')),60)},true);
})();
