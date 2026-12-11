/* Penamaan wilayah di LAYAR (2026-11-20, permintaan user). Hanya tampilan: Export/Import/database tidak berubah.
   Big Region -> REGION, Region (tengah) -> SUB REGION, Sub Region (lama) -> AREA.
   Kode sumber tetap memakai istilah lama; teks di layar diterjemahkan di sini. Halaman Admin dikecualikan
   (petunjuk template Import menyebut nama kolom file yang belum diganti). Beri atribut data-nolabel untuk mengecualikan elemen. */
(function(){
 /* 11 Des 2026: istilah AREA dihapus dari layar (permintaan user). "Sub Region" di sumber tetap tampil SUB REGION.
    Wadah yang sudah memakai istilah baru (ada "Sub Region" tanpa "Big Region") tidak diterjemahkan lagi, supaya "Region" tetap REGION. */
 const MAP={'big region':'Region','sub region':'Sub Region','region':'Sub Region'};
 const SCOPE='table,form,.toolbar,.filterGrid,.filterCard,.v6rBar,.fl,.ph,.pb,section,.box,.panel';
 function keepOf(p){const sc=p.closest(SCOPE)||p;if(sc.dataset&&sc.dataset.rlm)return sc.dataset.rlm==='new';const t=sc.textContent||'',isNew=/sub[ -]region/i.test(t)&&!/big region/i.test(t);if(sc.dataset)sc.dataset.rlm=isNew?'new':'old';return isNew;}
 const RE=/\b(big region|sub[ -]region|region)\b/gi,RT=/\b(big region|sub[ -]region|region)\b/i;
 const conv=(s,keep)=>s.replace(RE,m=>{const k=m.toLowerCase().replace('-',' ');if(keep&&k==='region')return m;const t=MAP[k];if(!t)return m;return m===m.toUpperCase()?t.toUpperCase():m[0]===m[0].toLowerCase()?t.toLowerCase():t;});
 const done=new WeakMap(),SKIP='script,style,textarea,input,[data-nolabel],[contenteditable]';
 let adminNow=()=>{try{return typeof PAGE!=='undefined'&&PAGE==='admin';}catch(e){return false;}};
 function text(n){if(n.nodeType!==3)return;const d=n.data;if(done.get(n)===d||!RT.test(d))return;const p=n.parentElement;if(!p||p.closest(SKIP))return;const o=conv(d,keepOf(p));done.set(n,o);if(o!==d)n.data=o;}
 const ATTR=['title','placeholder','aria-label','data-v6tip'];
 function attrs(el){if(el.nodeType!==1||el.closest('[data-nolabel]'))return;ATTR.forEach(a=>{const v=el.getAttribute&&el.getAttribute(a);if(!v||!/region/i.test(v)||el.dataset&&el.dataset.rlc===a+v)return;const o=conv(v,keepOf(el));el.setAttribute(a,o);if(el.dataset)el.dataset.rlc=a+o;});}
 function walk(root){if(adminNow()){adminBig(root);return;}if(root.nodeType===3){text(root);return;}if(root.nodeType!==1)return;if(root.matches&&root.matches(SKIP))return;attrs(root);const w=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){if(n.nodeType===3)text(n);else{if(n.matches(SKIP)){continue;}attrs(n);}}}
 /* 2026-11-30: di Admin hanya "Big Region" -> "Region" (selalu berarti level teratas); petunjuk Import (panel dengan input file) tetap. */
 function adminBig(root){const el=root.nodeType===1?root:root.parentElement;if(!el)return;const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const p=n.parentElement;if(!p||p.closest(SKIP)||p.closest('details:has(input[type=file]),.panel:has(input[type=file])'))continue;if(/big region/i.test(n.data))n.data=n.data.replace(/big region/gi,m=>m===m.toUpperCase()?'REGION':'Region');}}
 let q=new Set(),sch=false;
 function flush(){sch=false;const a=[...q];q=new Set();a.forEach(walk);}
 function enqueue(n){q.add(n);if(!sch){sch=true;requestAnimationFrame(flush);}}
 new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')enqueue(m.target);else m.addedNodes.forEach(enqueue);}}).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
 document.addEventListener('DOMContentLoaded',()=>enqueue(document.body));
})();
