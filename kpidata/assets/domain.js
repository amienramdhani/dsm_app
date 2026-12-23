var Domain=(function(){
'use strict';
/* Logika murni (tanpa akses Sheets). Pasangan server: lib/domain.php. Kalau salah satu diubah,
   ubah juga yang lain lalu jalankan tools/kpidata_test. */
function pad(n){return String(n).padStart(2,'0')}
function dim(ym){return new Date(Date.UTC(+ym.slice(0,4),+ym.slice(5,7),0)).getUTCDate()}
function dates(ym){var n=dim(ym),o=[];for(var i=1;i<=n;i++)o.push(ym+'-'+pad(i));return o}
function dow(d){return new Date(Date.UTC(+d.slice(0,4),+d.slice(5,7)-1,+d.slice(8,10))).getUTCDay()}
function tms(s){return Date.UTC(+s.slice(0,4),+s.slice(5,7)-1,+s.slice(8,10),+(s.slice(11,13)||0),+(s.slice(14,16)||0))}
function mins(a,b){return Math.round((tms(a)-tms(b))/60000)}
function addDays(d,n){var t=new Date(Date.UTC(+d.slice(0,4),+d.slice(5,7)-1,+d.slice(8,10))+n*864e5);return t.getUTCFullYear()+'-'+pad(t.getUTCMonth()+1)+'-'+pad(t.getUTCDate())}

/* versi jadwal/cutoff yang berlaku pada suatu tanggal (efektif per tanggal) */
function verAt(t,date){
 var vs=t.versions||[];
 if(!vs.length)return{from:t.from,sch:t.sch,cutoff:t.cutoff};
 var v=null;vs.forEach(function(x){if(x.from<=date&&(!v||x.from>=v.from))v=x});return v}
function onSch(sc,date){
 if(!sc)return false;
 if(sc.type==='dom')return (sc.dom||[]).indexOf(+date.slice(8,10))>=0;
 return (sc.days||[]).indexOf(dow(date))>=0}
function sched(st,t,date){
 if(t.status==='Disembunyikan')return false;                                   /* disembunyikan = tidak dihitung sama sekali */
 if((t.gaps||[]).some(function(g){return g.to&&date>=g.from&&date<=g.to}))return false;   /* masa disembunyikan sebelumnya dikecualikan */
 if(date<t.from||(t.to&&date>t.to))return false;
 var v=verAt(t,date);if(!v||!onSch(v.sch,date))return false;
 return !(st.holidays||[]).some(function(h){return h.d===date})}
function cutoffAt(t,date){var v=verAt(t,date);return v?v.cutoff:t.cutoff}
function leaveOn(st,owner,date,onlyApproved){
 return (st.leaves||[]).find(function(l){return l.owner===owner&&l.from<=date&&l.to>=date&&(l.status==='Disetujui'||(!onlyApproved&&l.status==='Pending'))})}
function cin(st,tid,date){return (st.checkins||[]).find(function(c){return c.task===tid&&c.date===date&&!c.void})}
function stat(st,c){
 var t=st.tasks.find(function(x){return x.id===c.task});
 if(c.err||c.rev)return 'err';
 if((c.actualAt||'').slice(0,16)>c.date+'T'+cutoffAt(t,c.date))return 'late';
 return 'ok'}
function susulan(c){return mins(c.checkedAt,c.actualAt)>=60}
function cmpOpen(c){return !!c.cmp&&!c.err&&!c.rev&&c.cmpRes!=='Selesai'}

/* Nama report → Capitalize Each Word. Singkatan di ACR tetap kapital semua (tambah di sini kalau ada yang ketinggalan). */
var ACR=['KPI','ST','SO','DA','DOS','DAQ','DCR','CSA','WJ','EJ','HP','PIC','SKU','ID','DSM','UI','PT','CV','RSC','ACC','NOO','SP'];
function title(s){
 return String(s==null?'':s).replace(/[A-Za-z\u00C0-\u024F]+/g,function(w){var u=w.toUpperCase();return ACR.indexOf(u)>=0?u:u.charAt(0)+w.slice(1).toLowerCase()})}
function repStats(st,owners){
 var el=0,done=0,q=0,late=0,err=0,cmpN=0,skip=0,miss=0,hold=0,pol=st.policy||{};
 st.tasks.forEach(function(t){
  if(owners&&owners.indexOf(t.owner)<0)return;
  if(!owners&&(st.nokpi||[]).indexOf(t.owner)>=0)return;      /* owners=null → lingkup KPI: Divisi lain tidak dihitung */
  dates(st.month).forEach(function(d){
   if(!sched(st,t,d))return;
   if(d>st.today||(d===st.today&&st.hm<cutoffAt(t,d)))return;
   if(leaveOn(st,t.owner,d,true)){skip++;return}
   el++;var c=cin(st,t.id,d);
   if(!c){miss++;return}
   done++;var s=stat(st,c);
   if(s==='err')err++;
   else{if(s==='late')late++;                       /* telat hanya informasi, tidak mengurangi skor */
    if(pol.holdComplaint&&cmpOpen(c))hold++;else q++}
   if(cmpOpen(c))cmpN++})});
 return{el:el,done:done,q:q,late:late,err:err,cmpOpen:cmpN,skip:skip,miss:miss,hold:hold,cap:el?Math.min(100,q/el*100):null}}

function incStats(st){
 var pol=st.policy||{},inM=function(d){return !!d&&d.slice(0,7)===st.month},A=st.incentives||[];
 var el=A.filter(function(i){return inM(i.calcDue)&&(i.calcDue<=st.today||!!i.calcAt)});   /* sudah selesai hitung sebelum batas → langsung dinilai */
 var okPay=function(i){return !(i.payDue<st.today&&!i.paidAt)&&!(i.paidAt&&i.paidAt>i.payDue)};
 var q=el.filter(function(i){return i.calcAt&&i.calcAt<=i.calcDue&&!i.rev&&!i.err&&(!pol.payInScore||okPay(i))}).length;
 /* KPI Insentif = berdasarkan PEMBAYARAN: hanya periode yang target cairnya jatuh di bulan KPI.
    Lolos = cair <= target cair. Belum cair & target sudah lewat = gagal. Belum cair & target belum lewat = belum dinilai.
    Revisi/error TIDAK menjadi syarat. */
 var pd=A.filter(function(i){return inM(i.payDue)&&(!!i.paidAt||i.payDue<st.today)});
 var pq=pd.filter(function(i){return i.paidAt&&i.paidAt<=i.payDue}).length;
 var pend=A.filter(function(i){return inM(i.payDue)&&!i.paidAt&&i.payDue>=st.today}).length;
 var pm=A.filter(function(i){return i.pm===st.month});
 var sum=function(a){return a.reduce(function(s,i){return s+Number(i.amt||0)},0)};
 return{el:el.length,q:q,cap:el.length?q/el.length*100:null,pel:pd.length,pq:pq,pend:pend,pcap:pd.length?pq/(pd.length+pend)*100:null,   /* penyebut = semua insentif bulan ini; yang belum realisasi tetap dihitung di penyebut */
  
  sched:sum(pm),paid:sum(pm.filter(function(i){return i.paidAt})),
  rev:pm.reduce(function(s,i){return s+(i.rev||0)},0),err:pm.filter(function(i){return i.err}).length}}

function dsmStats(st){
 var F=(st.feats||[]).filter(function(f){return f.status!=='Dibatalkan'});
 var tw=F.reduce(function(a,f){return a+f.w},0),dw=F.filter(function(f){return f.status==='Selesai'}).reduce(function(a,f){return a+f.w},0);
 var gl=(st.miles||[]).find(function(m){return m.gl})||null;
 var live=!!(gl&&gl.status==='Selesai'&&gl.actual);
 return{prog:tw?dw/tw*100:null,done:F.filter(function(f){return f.status==='Selesai'}).length,total:F.length,gl:gl,live:live,
  late:F.filter(function(f){return f.status!=='Selesai'&&f.due&&f.due<st.today}).length}}

/* Skor KPI Reporting: dasarnya penuh; tiap error/revisi −10 poin (dari bobot); lebih dari 3 error → 0 poin.
   Persentase kelengkapan report (r.cap) hanya informasi, tidak masuk skor. Dikembalikan sebagai % dari bobot. */
function repScore(r,wRep){
 if(!r.el)return null;
 if(r.err>3)return 0;
 if(!(wRep>0))return 100;
 return Math.max(0,(wRep-10*r.err)/wRep*100)}
/* st.adj = {rep:skor%, inc:skor%, dsm:skor%} adjustment Atasan yang sedang berlaku (opsional). Skor adjustment menggantikan skor sistem. */
function kpi(st){
 var r=repStats(st,null),i=incStats(st),d=dsmStats(st),w=st.weights,adj=st.adj||{};
 var rs=repScore(r,w.rep);
 var il=i.pel?(i.pend?' (Sementara)':''):' (Belum Dinilai)';
 var rows=[['Reporting Harian & Reguler',rs,w.rep,'rep'],['Pencairan Insentif Tepat Waktu'+il,i.pcap,w.inc,'inc'],['Project DSM Go Live'+(d.live?'':' (Berjalan)'),d.prog,w.dsm,'dsm']];
 rows.forEach(function(x){x.push(x[1]);x.push(false);if(adj[x[3]]!=null){x[1]=Number(adj[x[3]]);x[5]=true}});   /* x[4]=skor sistem, x[5]=disesuaikan */
 var pts=rows.map(function(x){return x[1]==null?null:x[1]/100*x[2]});
 var sysPts=rows.map(function(x){return x[4]==null?null:x[4]/100*x[2]});
 return{r:r,i:i,d:d,rows:rows,pts:pts,sysPts:sysPts,adj:adj,total:pts.reduce(function(a,b){return a+(b||0)},0),sysTotal:sysPts.reduce(function(a,b){return a+(b||0)},0),na:pts.some(function(p){return p==null}),weights:w}}

return{pad:pad,dim:dim,dates:dates,dow:dow,mins:mins,addDays:addDays,verAt:verAt,onSch:onSch,sched:sched,cutoffAt:cutoffAt,leaveOn:leaveOn,cin:cin,stat:stat,susulan:susulan,cmpOpen:cmpOpen,repStats:repStats,incStats:incStats,dsmStats:dsmStats,kpi:kpi,repScore:repScore,title:title};
})();
/* KPI per bulan: indikator bebas + aturan potongan. Dipakai server & layar */
(function(){var B=Domain.kpi;
Domain.kpi=function(st){var k=B(st),c=st.cfg;if(!c)return k;var adj=st.adj||{},rows=[],pts=[],sysP=[],items=[],pot=0;
 c.items.forEach(function(it){var err=it.k==='rep'?k.r.err:0,b,V=it.v||[],R=it.rules||[],own=0,pi=0,pt=0,n=err+V.length;
  if(it.k==='rep')b=k.r.el?100:null;else if(it.k==='inc')b=k.i.pcap;else if(it.k==='dsm')b=k.d.prog;
  else if(it.k==='num')b=it.tv>0?Math.min(100,it.av/it.tv*100):null;else{var t=it.ts.reduce(function(a,x){return a+x.w},0);b=t?it.ts.reduce(function(a,x){return a+(x.d?x.w:0)},0)/t*100:null}
  R.forEach(function(r){if(r.auto){if(r.f==='t')own+=r.p*err;else pi+=r.p*err}});
  V.forEach(function(v){var r=v.free?v:R.filter(function(x){return x.id===v.rid})[0]||v;if(r.f==='t')pt+=r.p;else pi+=r.p});
  var hang=it.hz>0&&n>it.hz,sys=b==null?null:hang?0:Math.max(0,b-pi-(it.w?own/it.w*100:0)),a=adj[it.id]!=null,v=a?Number(adj[it.id]):sys;
  pot+=pt;items.push(Object.assign({},it,{base:b,err:err,n2:n,own:own,pi:pi,pt:pt,hang:hang}));
  rows.push([it.n+(it.k==='inc'?(k.i.pel?(k.i.pend?' (Sementara)':''):' (Belum Dinilai)'):it.k==='dsm'?(b==null?' (Belum Dinilai)':b>=100?' (Tercapai)':st.fin?' (Tidak Tercapai)':' (Berjalan)'):''),v,it.w,it.id,sys,a]);
  pts.push(v==null?null:v/100*it.w);sysP.push(sys==null?null:sys/100*it.w)});
 var S=function(x){return Math.max(0,x.reduce(function(a,b){return a+(b||0)},0)-pot)};
 return Object.assign(k,{rows:rows,pts:pts,sysPts:sysP,items:items,pot:pot,total:S(pts),sysTotal:S(sysP),na:pts.some(function(p){return p==null})})}})();
