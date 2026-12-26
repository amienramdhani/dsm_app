/* Tampilan Beranda HP & popup hari libur (25 Des 2026). Dipakai mobile_hero.js, holiday_popup.js, tampilan_admin.js.
   Setelan dari server: BOOT.v6tamp (Admin › Sistem › Hari Libur). Bagian yang belum disetel memakai DEF di bawah.
   Urutan: jadwal > hari libur > hari Minggu > pencapaian > jam tambahan > jam pokok. */
(function(){
 if(window.dsmTamp)return;
 const V='?v=20261019m',HERO=['pagi','siang','sore','malam','badai','m_pagi','m_siang','m_sore','m_malam','m_badai'];
 const DEF={
  B:[['pagi','PAGI','05:00','Pagi cerah · siap mulai visit dealer'],['siang','SIANG','10:00','Siang cerah · lanjut follow-up dealer'],['sore','SORE','16:00','Sore · waktunya closing visit'],['malam','MALAM','19:00','Hari selesai · waktunya istirahat']].map(r=>({k:r[0],n:r[1],j:r[2],t:r[3],im:'hero:'+r[0],ef:'',s:'Selamat '+r[0]}))
   .concat([{k:'minggu',n:'HARI MINGGU',j:'',t:'Hari Minggu · selamat beristirahat',im:'',ef:'',s:''},{k:'libur',n:'HARI LIBUR',j:'',t:'{NAMA LIBUR} · selamat beristirahat',im:'',ef:'',s:''}]),
  PD:{ju:'Selamat {NAMA LIBUR}',is:'Hari ini libur dan tidak dihitung sebagai hari kerja. Selamat beristirahat dan menikmati waktu bersama keluarga.',bn:'Terima kasih',im:'',ef:''},
  T:[{m:70,n:'Performa aman',t:'',im:'',ef:'',c:'#1E8E4E'},{m:50,n:'Mulai tertinggal · perlu dikejar',t:'Sedikit di bawah ritme · masih bisa dikejar',im:'hero:badai',ef:'KILAT',c:'#D99A00'},{m:30,n:'Warning · tertinggal dari Time Gone',t:'Performa mulai tertinggal dari Time Gone',im:'hero:badai',ef:'KILAT',c:'#D9661F'},{m:0,n:'Kritis · tertinggal jauh',t:'Target kritis · fokus recovery plan',im:'hero:badai',ef:'KILAT2',c:'#C0322C'}],
  PS:{d:'PACE',h:6,g:0},J:[]};
 /* 26 Des 2026: bawaan untuk MANAGEMENT (Head of Sales, COO, CCO, Board of Director) */
 const DEFM=JSON.parse(JSON.stringify(DEF).replace(/hero:/g,'hero:m_')),TM={pagi:'Pagi cerah · saatnya pantau performa tim',siang:'Siang cerah · cek progres tiap region',sore:'Sore · tinjau hasil hari ini'};
 DEFM.B.forEach(b=>{if(TM[b.k])b.t=TM[b.k];});DEFM.T.forEach(t=>{if(t.m===0)t.t='Target kritis · cek region terendah';});
 const bawaan=g=>g==='M'?DEFM:DEF;
 const clone=x=>JSON.parse(JSON.stringify(x)),pad=n=>String(n).padStart(2,'0');
 const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()),hms=d=>pad(d.getHours())+':'+pad(d.getMinutes()),mn=t=>{const p=String(t||'0:0').split(':');return +p[0]*60+ +p[1];};
 function cfg(){let c=null;try{c=BOOT&&BOOT.v6tamp;}catch(e){}c=c||{};const Z=bawaan(c.g);return {g:c.g==='M'?'M':'L',B:c.B||Z.B,PD:c.PD||Z.PD,T:c.T||Z.T,PS:c.PS||Z.PS,J:c.J||[]};}
 const url=im=>!im?'':/^data:/.test(im)?im:im.startsWith('hero:')?'assets/hero/'+(HERO.includes(im.slice(5))?im.slice(5):'siang')+'.webp'+V:'tampilan_img.php?f='+encodeURIComponent(im);
 /* jam yang berlaku: jam tambahan menang selama rentangnya */
 const slots=c=>c.B.filter(b=>b.j),pokok=c=>slots(c).filter(b=>!b.x).sort((a,b)=>mn(a.j)-mn(b.j));
 function slotAt(c,m){const x=slots(c).find(b=>b.x&&mn(b.j)<=m&&m<mn(b.z));if(x)return x;const p=pokok(c);return [...p].reverse().find(b=>mn(b.j)<=m)||p[p.length-1];}
 const slotIm=(c,s)=>s.im||((pokok(c).filter(b=>mn(b.j)<=mn(s.j)).pop()||pokok(c).pop()||{}).im)||'hero:siang';
 /* jadwal: tayang terus dari tanggal+jam mulai sampai tanggal+jam selesai. Hasil {from,len} bila sedang tayang. */
 function kena(j,now){
  const t=hms(now),d=ymd(now);if(!j.on)return null;
  if(j.u==='MINGGU')return now.getDay()===0&&t>=j.ja&&t<=j.jz?{from:d,len:mn(j.jz)-mn(j.ja)}:null;
  const at=(x,h)=>new Date(x+'T'+h+':00').getTime();
  const ok=(a,z)=>{const f=at(a,j.ja),e=at(z,j.jz)+59999;return now.getTime()>=f&&now.getTime()<=e?{from:a,len:(e-f)/60000}:null;};
  if(j.u!=='TAHUNAN')return ok(j.a,j.z);
  const y=now.getFullYear(),gap=+j.z.slice(0,4)-+j.a.slice(0,4),aman=(Y,md)=>md==='02-29'&&new Date(Y,1,29).getMonth()!==1?Y+'-02-28':Y+'-'+md;
  for(const Y of [y,y-1]){if(Y<+j.a.slice(0,4))continue;const r=ok(aman(Y,j.a.slice(5)),aman(Y+gap,j.z.slice(5)));if(r)return r;}
  return null;
 }
 function jadwal(kind,now){let best=null;const K=cfg();for(const j of K.J){if(!j[kind]||(j.ke&&j.ke!==K.g))continue;const k=kena(j,now);if(!k)continue;if(!best||k.len<best.k.len||(k.len===best.k.len&&j.id>best.j.id))best={j,k};}return best;}
 function liburNama(now){try{const t=ymd(now);if(Array.isArray(BOOT.v6hol)&&BOOT.v6hol.includes(t))return String((BOOT.v6holn&&BOOT.v6holn[t])||'').trim()||'Hari Libur';}catch(e){}return '';}
 const isi=(s,n)=>String(s||'').split('{NAMA LIBUR}').join(n);
 /* c = {cap,tg,pace,run,days,normal} dari mobile_hero; null = belum ada data */
 const tingkat=(C,v)=>{const T=[...C.T].sort((a,b)=>b.m-a.m);return T.find(x=>v>=x.m)||T[T.length-1];};
 function hero(c,now){
  now=now||new Date();const C=cfg(),s=slotAt(C,now.getHours()*60+now.getMinutes()),n=liburNama(now),ming=now.getDay()===0;
  const v=C.PS.d==='CAPAI'?c&&c.cap:c&&c.pace,on=!!(c&&!c.normal&&c.run>=C.PS.h&&v!=null),tk=on?tingkat(C,v):tingkat(C,100);
  const o={sapa:s.s||'',im:slotIm(C,s),ch:s.t||'',ef:s.ef||'',judul:tk.n,nilai:on?Math.round(v):null,label:C.PS.d==='CAPAI'?'Capai':'Pace',gelap:0,malam:/hero:(m_)?malam/.test(slotIm(C,s))||s.k==='malam'};
  const J=jadwal('b',now),L=n?C.B.find(b=>b.k==='libur'):ming?C.B.find(b=>b.k==='minggu'):null;
  const pakai=(im,ch,ef)=>{if(im){o.im=im;o.malam=/^hero:(m_)?malam$/.test(im);o.ef='';}if(ch)o.ch=ch;if(ef)o.ef=ef;};
  if(J){const j=J.j;pakai(j.p&&j.bd?j.im2:j.im,j.ch,j.p&&j.bd?j.ef2:j.ef);}
  else if(L)pakai(L.im,isi(L.t,n),L.ef);
  else if(on){const ma=s.k==='malam'&&!C.PS.g;pakai(ma?'':tk.im,tk.t,tk.ef);if(/^hero:(m_)?badai$/.test(tk.im)&&c.pace!=null)o.gelap=c.pace>=70?0:c.pace>=50?1:c.pace>=30?2:3;}
  return o;
 }
 /* ---------- efek di atas foto (canvas) ---------- */
 const EF=[['','TANPA EFEK'],['KILAT','KILAT PELAN'],['KILAT2','KILAT KUAT'],['HUJAN','HUJAN'],['BADAI','HUJAN + KILAT'],['SALJU','SALJU'],['KEMBANG','KEMBANG API'],['CONFETTI','CONFETTI']];
 function efek(host,kind){
  host.querySelectorAll(':scope>canvas.tmpFx').forEach(c=>c.remove());
  if(!kind||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const c=document.createElement('canvas');c.className='tmpFx';c.setAttribute('aria-hidden','true');c.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:4';host.append(c);
  const x=c.getContext('2d'),R=Math.random,k=kind,jml={HUJAN:70,BADAI:90,SALJU:55,CONFETTI:50}[k]||0,WC=['#FFD766','#FF8FA3','#7CC8FF','#8EE3B5'];let w=0,h=0,p=[],b=[],f=0,nx=0,last=0,cek=0,lihat=true;
  const ukur=()=>{const q=Math.min(2,window.devicePixelRatio||1),W=Math.round(c.offsetWidth*q),H=Math.round(c.offsetHeight*q);if(!W||(W===w&&H===h))return;w=c.width=W;h=c.height=H;p=Array.from({length:jml},(_,i)=>({x:R()*w,y:R()*h,v:.6+R()*.8,r:(1+R()*2)*q,c:WC[i%4],a:R()*6,q}));};
  const go=t=>{
   if(!c.isConnected)return;if(lihat)requestAnimationFrame(go);else setTimeout(()=>requestAnimationFrame(go),800);/* tidak terlihat: istirahat */
   if(!lihat||t-cek>400){cek=t;const r=c.getBoundingClientRect();lihat=r.width>0&&r.bottom>0&&r.top<innerHeight;ukur();}
   if(!lihat||document.hidden||!w){last=t;return;}
   const d=Math.min(40,t-last)/16;last=t;x.clearRect(0,0,w,h);const q=w/(c.offsetWidth||w);
   if(k==='KILAT'||k==='KILAT2'||k==='BADAI'){const kuat=k!=='KILAT';if(!nx)nx=t+900;if(t>nx){f=t;nx=t+(kuat?3000:5500)+R()*(kuat?2500:4000);}const z=t-f;if(f&&z<700){const a=Math.max(0,z<90?1:z<170?.12:z<260?.85:1-(z-260)/440)*(kuat?.42:.24),g=x.createRadialGradient(w*.64,h*.17,0,w*.64,h*.17,w*.8);g.addColorStop(0,`rgba(242,248,255,${a})`);g.addColorStop(1,`rgba(208,229,255,${a*.25})`);x.fillStyle=g;x.fillRect(0,0,w,h);}}
   if(k==='HUJAN'||k==='BADAI'){x.strokeStyle='rgba(215,230,250,.5)';x.lineWidth=.9*q;x.beginPath();for(const o of p){o.y+=8*q*o.v*d;o.x-=1.3*q*o.v*d;if(o.y>h){o.y=-14*q;o.x=R()*(w+30*q);}x.moveTo(o.x,o.y);x.lineTo(o.x-1.7*q,o.y+10*q*o.v);}x.stroke();}
   if(k==='SALJU'){x.fillStyle='rgba(255,255,255,.88)';for(const o of p){o.y+=.75*q*o.v*d;o.a+=.02*d;o.x+=Math.sin(o.a)*.35*q*d;if(o.y>h){o.y=-5;o.x=R()*w;}x.beginPath();x.arc(o.x,o.y,o.r,0,7);x.fill();}}
   if(k==='CONFETTI')for(const o of p){o.y+=1.15*q*o.v*d;o.a+=.07*d;if(o.y>h){o.y=-8*q;o.x=R()*w;}x.save();x.translate(o.x,o.y);x.rotate(o.a);x.fillStyle=o.c;x.fillRect(-2.7*q,-1.7*q,5.4*q,3.4*q*Math.abs(Math.cos(o.a)));x.restore();}
   if(k==='KEMBANG'){if(t>nx){nx=t+850;b.push({x:w*(.2+R()*.6),y:h*(.12+R()*.38),t,c:WC[(b.length+(R()*3|0))%4]});b=b.slice(-4);}for(const o of b){const z=(t-o.t)/1300;if(z>1)continue;x.globalAlpha=1-z;x.fillStyle=o.c;for(let i=0;i<26;i++){const a=i*.2417,l=(1-(1-z)**3)*w*.17*(i%2?1:.65);x.beginPath();x.arc(o.x+Math.cos(a)*l,o.y+Math.sin(a)*l+z*z*11*q,1.8*q*(1-z)+.4,0,7);x.fill();}x.globalAlpha=1;}}
  };
  requestAnimationFrame(t=>{last=t;ukur();go(t);});
 }
 window.dsmTamp={DEF,bawaan,EF,cfg,clone,url,mn,ymd,slots,pokok,slotAt,slotIm,tingkat,kena,jadwal,hero,isi,liburNama,efek};
})();
