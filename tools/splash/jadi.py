# membuat assets/splash.js dari mockup dsm-splash-v2.html yang disetujui
import re,json
import os;R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')
h=open(R+'/doc/mockup/2027-01-02/dsm-splash-v2.html').read()
O=json.loads(re.search(r'const O=(\[.*?\]);const H=',h,re.S).group(1).replace('<\\/','</'))[0]
O=O.replace('<div class="sp p2">','').rsplit('</div>',1)[0].replace('class="lg pt"','class="lg"')
css='''#dsmSp{position:fixed;inset:0;z-index:2147483000;overflow:hidden;background:#0B5CAD;container-type:size;cursor:pointer;-webkit-tap-highlight-color:transparent}
#dsmSp .c{position:absolute;inset:0;display:grid;place-items:center;will-change:transform}#dsmSp .lg{width:min(68cqw,92cqh);height:auto;overflow:visible;animation:dsZm .5s .88s cubic-bezier(.2,1.4,.4,1) both}#dsmSp .lg path{transform-box:fill-box;transform-origin:center}
#dsmSp .b,#dsmSp .p,#dsmSp .h,#dsmSp .t{fill:#fff}#dsmSp .w{fill:#FFA834}
#dsmSp .kt i{position:absolute;width:var(--s);height:var(--s);background:#fff;opacity:0;animation:dsJt .7s var(--d) cubic-bezier(.2,.8,.3,1) both,dsSr .42s calc(.72s + var(--d)*.5) ease-in forwards}
#dsmSp .p{animation:dsPx .45s calc(.98s + var(--i)*.05s) cubic-bezier(.2,1.3,.4,1) both}
@keyframes dsJt{from{opacity:0;transform:translateY(var(--y))}to{opacity:var(--o);transform:none}}@keyframes dsSr{to{opacity:0;left:50%;top:47%;transform:scale(.3) rotate(90deg)}}@keyframes dsZm{from{opacity:0;transform:scale(.55)}to{opacity:1;transform:none}}
@keyframes dsPx{from{opacity:0;transform:translate(var(--x),var(--y)) rotate(200deg) scale(2.1)}50%{opacity:1}to{opacity:1;transform:none}}@keyframes dsWr{to{fill:#2274B5}}
#dsmSp.ps .lg{animation:none}#dsmSp.ps .b,#dsmSp.ps .h,#dsmSp.ps .t,#dsmSp.ps .p{animation:dsWr .2s .14s linear forwards}
#dsmSp .mt{position:absolute;left:0;right:0;bottom:14%;display:flex;justify-content:center;gap:8px;opacity:0;transition:opacity .25s}#dsmSp .mt b{width:7px;height:7px;background:#fff;animation:dsTg .6s infinite alternate}#dsmSp .mt b:nth-child(2){animation-delay:.2s}#dsmSp .mt b:nth-child(3){animation-delay:.4s}#dsmSp.tg .mt{opacity:.8}@keyframes dsTg{from{opacity:.25}}
html.dsSpAda .dl-splash{display:none!important}'''.replace('\n','')
js='''/* SPLASH DSM (2 Jan 2027, mockup doc/mockup/2027-01-02/dsm-splash-v2.html): hujan piksel jadi logo, lalu logo mengecil ke logo di kepala halaman.
   Dimuat di awal <body> supaya layar pertama langsung biru. Sekali per sesi, ketuk untuk melewati, tidak tampil bila perangkat diatur tanpa gerakan.
   Bila data belum siap, logo menunggu paling lama 5 detik. File ini hasil generator (jalur logo ditelusuri dari dsm-logo.jpg). */
(function(){'use strict';
try{
 if(sessionStorage.getItem('v6splash'))return;sessionStorage.setItem('v6splash','1');
 if(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 var D=document,R=D.documentElement,css=D.createElement('style');css.id='dsmSpCss';css.textContent=%s;D.head.appendChild(css);R.classList.add('dsSpAda');
 var el=D.createElement('div');el.id='dsmSp';el.setAttribute('aria-hidden','true');el.innerHTML=%s+'<div class="mt"><b></b><b></b><b></b></div>';D.body.appendChild(el);
 var t0=performance.now(),habis=false;
 var buang=function(){if(el.parentNode)el.remove();css.textContent='html.dsSpAda .dl-splash{display:none!important}';try{dispatchEvent(new Event('dsm-splash-selesai'));}catch(e){}};
 var token=function(){try{return !!localStorage.getItem('sp-token');}catch(e){return false;}};
 var nampak=function(q){var e=D.querySelector(q);if(!e)return null;var r=e.getBoundingClientRect();return r.width>8&&r.height>8&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth?r:null;};
 /* siap = Beranda sudah tampil, atau memang halaman masuk yang dituju */
 var siap=function(){if(D.getElementById('rsAwal'))return true;var a=D.getElementById('app');if(a&&!a.hidden){var m=D.getElementById('main');return !!(m&&m.children.length&&!m.querySelector('.v6load'));}return D.readyState!=='loading'&&!token();};
 function pergi(){if(habis)return;habis=true;el.classList.remove('tg');el.style.pointerEvents='none';
  var c=el.querySelector('.c'),g=el.querySelector('.lg').getBoundingClientRect(),q=nampak('#tnBar .tnLogo img')||nampak('#app .navBrand')||nampak('.dl-logo'),W=innerWidth,H=innerHeight,to;
  el.classList.add('ps');
  if(q){var k=Math.min(q.width/g.width,q.height/g.height);to='translate('+(q.left+q.width/2-W/2)+'px,'+(q.top+q.height/2-H/2)+'px) scale('+k+')';}else to='scale(.6)';
  if(!c.animate){buang();return;}
  c.animate([{transform:'none',opacity:1},{opacity:1,offset:.8},{transform:to,opacity:0}],{duration:500,easing:'cubic-bezier(.6,0,.2,1)',fill:'forwards'});
  el.animate([{backgroundColor:'#0B5CAD'},{backgroundColor:'rgba(11,92,173,0)'}],{duration:440,delay:60,easing:'ease-in',fill:'forwards'});
  setTimeout(buang,560);}
 function cek(){if(habis)return;var w=performance.now()-t0;if(w<1620){setTimeout(cek,1620-w);return;}if(siap()||w>5000){pergi();return;}el.classList.add('tg');setTimeout(cek,80);}
 el.addEventListener('click',function(){if(habis)return;habis=true;el.animate?el.animate([{opacity:1},{opacity:0}],{duration:160,fill:'forwards'}):0;setTimeout(buang,160);});
 setTimeout(cek,1620);
}catch(e){var x=document.getElementById('dsmSp');if(x)x.remove();}
})();
'''%(json.dumps(css),json.dumps(O,separators=(',',':')))
open(R+'/assets/splash.js','w').write(js);print(len(js))
