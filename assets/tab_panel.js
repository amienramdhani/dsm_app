/* Tab halaman menyatu dengan panel judul di desktop (26 Des 2026, pilihan A). Tab asli tetap ada dan disembunyikan; klik di panel judul diteruskan ke tab asli,
   jadi isi dan fungsi halaman tidak berubah. 27 Des 2026: HP memakai cara yang sama (SELHP), baris tab digeser supaya tab aktif kelihatan. */
(function(){
 'use strict';
 var SEL={beranda:'.v7btabs',brand:'.brTabs',tim:'.tvTabs',analisa:'.tpAna',transfer:'.dtdTabs',koreksi:'.txcTabs',customer:'.dsSeg',kpi:'.tm-role-tg',peringkat:'.tm-role-tg'},SELHP={brand:'.brTabs',tim:'.tvTabs',analisa:'.tpAna',transfer:'.dtdTabs',koreksi:'.txcTabs',transaksi:'.v8tabs',dos:'.v7dtb',kpi:'.tm-role-tabs',peringkat:'.tm-role-tabs'},HP='.txcTabs,.tpAna,.ntTabs,.tvTabs,.v8tabs,.brTabs';
 var mq=matchMedia('(min-width:821px)'),pg=function(){try{return typeof PAGE!=='undefined'?PAGE:'';}catch(e){return '';}};
 var btns=function(t){return Array.prototype.filter.call(t.children,function(c){return /^(BUTTON|A)$/.test(c.tagName)&&!c.hidden;});};
 var aktif=function(b){return b.classList.contains('on')||b.classList.contains('primary')||b.getAttribute('aria-selected')==='true';};
 function sel(p){return (mq.matches?SEL:SELHP)[p];}
 /* KPI & PERINGKAT desktop: pilihan SALES/TELEMARKETING ada di samping judul, bukan di #view */
 function cari(main,q){return q&&(q==='.tm-role-tg'?main.querySelector('.phBan '+q):main.querySelector('#view '+q));}
 function lepas(main){
  var n=main.querySelector('.tpIn');if(n)n.remove();
  main.querySelectorAll('.phTab,.tpSrc,.tpHide,.tpSisa').forEach(function(e){e.classList.remove('phTab','tpSrc','tpHide','tpSisa');});
 }
 function desk(main){
  var p=pg(),ban=main.querySelector(':scope>.phBan'),q=sel(p),src=cari(main,q),old=main.querySelector('.tpIn');
  if(!ban||!q){if(old)lepas(main);return;}
  if(!src){/* halaman sedang memuat ulang isinya: tab lama dipertahankan supaya panel tidak naik turun */
   if(old&&old.dataset.p===p&&(main.querySelector('#view .v6load,#view .empty')||!main.querySelector('#view').children.length))return;
   if(old)lepas(main);return;}
  var bs=btns(src);if(bs.length<2){if(old)lepas(main);return;}
  bs.forEach(function(b){if(!b.classList.contains('tpHide'))b.classList.add('tpHide');});
  var sisa=Array.prototype.some.call(src.children,function(c){return bs.indexOf(c)<0&&!c.hidden&&c.textContent.trim();});
  src.classList.toggle('tpSrc',!sisa);src.classList.toggle('tpSisa',sisa);
  var sig=p+'|'+bs.map(function(b){return b.innerHTML+(aktif(b)?'*':'');}).join('|');
  if(old&&old.parentNode===ban&&old.dataset.s===sig)return;
  var fok=old&&old.contains(document.activeElement)?Array.prototype.indexOf.call(old.children,document.activeElement):-1;
  var n=document.createElement('div');n.className='tpIn';n.dataset.p=p;n.dataset.s=sig;n.setAttribute('role','tablist');
  bs.forEach(function(b,i){var c=document.createElement('button');c.type='button';c.setAttribute('role','tab');c.setAttribute('aria-selected',aktif(b)?'true':'false');if(aktif(b))c.className='on';c.innerHTML=b.innerHTML;
   c.querySelectorAll('[id]').forEach(function(e){e.removeAttribute('id');});
   c.onclick=function(){var m=document.getElementById('main'),s=m&&cari(m,sel(pg())),a=s&&btns(s)[i];if(a)a.click();};n.appendChild(c);});
  if(old)old.replaceWith(n);else ban.appendChild(n);
  if(n.parentNode!==ban)ban.appendChild(n);
  ban.classList.add('phTab');if(fok>=0&&n.children[fok])n.children[fok].focus({preventScroll:true});
 }
 function hp(main){
  main.querySelectorAll(HP+',.tpIn').forEach(function(t){if(t.scrollWidth<=t.clientWidth+2)return;var a=btns(t).filter(aktif)[0];if(!a)return;var i=btns(t).indexOf(a)+':'+t.scrollWidth;if(t.dataset.tpI===i)return;t.dataset.tpI=i;
   var l=a.offsetLeft-t.offsetLeft,r=l+a.offsetWidth;if(a.offsetParent===t){l=a.offsetLeft;r=l+a.offsetWidth;}if(r>t.scrollLeft+t.clientWidth||l<t.scrollLeft)t.scrollLeft=Math.max(0,l-(t.clientWidth-a.offsetWidth)/2);});
 }
 /* baris tab menempel di bawah menu atas saat digeser: tinggi menu diukur karena berbeda di desktop dan HP */
 var tq=0;
 function atas(){tq=0;var main=document.getElementById('main');if(!main)return;
  var el=Array.prototype.filter.call(document.querySelectorAll('#tnBar,#app>.topbar'),function(e){var c=getComputedStyle(e);return c.display!=='none'&&c.visibility!=='hidden'&&/sticky|fixed/.test(c.position)&&e.offsetHeight>2;})[0];
  var T=el?Math.max(0,Math.min(110,Math.round(el.getBoundingClientRect().bottom))):0,ban=main.querySelector('.phTab'),v=T;
  if(mq.matches||ban){if(!ban)return;var n=ban.querySelector('.tpIn');v=T-(ban.offsetHeight-(n?n.offsetHeight:40));ban.classList.toggle('phNempel',ban.getBoundingClientRect().top<=v+1&&scrollY>4);}
  if(main.style.getPropertyValue('--tpTop')!==v+'px')main.style.setProperty('--tpTop',v+'px');}
 function nanti(){if(!tq)tq=requestAnimationFrame(atas);}
 addEventListener('scroll',nanti,{passive:true});addEventListener('resize',nanti);
 /* tinggi baris tab yang menempel, dipakai elemen lain yang ikut menempel di bawahnya */
 window.dsmTabH=function(){var m=document.getElementById('main'),t=m&&(m.querySelector('.tpIn')||(mq.matches?null:m.querySelector(HP+',.v7dtb,.dtdTabs,.tm-role-tabs')));return t?t.offsetHeight:0;};
 /* mengukur lebar tab memaksa browser menghitung ulang tata letak: cukup sekali per gambar, bukan tiap perubahan isi */
 var hq=0;function hpNanti(){if(!hq)hq=requestAnimationFrame(function(){hq=0;var m=document.getElementById('main');if(m&&!mq.matches)try{hp(m);}catch(e){}});}
 function run(){var main=document.getElementById('main');if(!main||window.dsmTrHold)return;try{desk(main);if(!mq.matches)hpNanti();nanti();}catch(e){if(window.console)console.warn('tab_panel',e);}}
 function init(){var main=document.getElementById('main');if(!main){setTimeout(init,300);return;}
  new MutationObserver(run).observe(main,{childList:true,subtree:true,attributes:true,attributeFilter:['class','aria-selected','hidden']});
  document.addEventListener('dsm-pageheader',run);if(mq.addEventListener)mq.addEventListener('change',run);run();}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
