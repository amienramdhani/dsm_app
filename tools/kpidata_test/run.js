const fs=require('fs'),L=require('./lib.js'),b=L.mulai(),D0=L.domain();let clock=null;
const t=()=>clock?Math.floor(clock.getTime()/1000):null,K=q=>b.kirim({...q,t:t()});
const tok={};
const g={INC_STATUS:K({op:'fn',f:'constant',p:['INC_STATUS']}),APP:{set clock(v){clock=v},get clock(){return clock}},D:()=>D0,window:{},newId:p=>p+'_'+require('crypto').randomBytes(6).toString('hex'),newToken:()=>require('crypto').randomBytes(24).toString('hex'),
 nowIso:()=>new Date((clock||new Date()).getTime()+7*36e5).toISOString().slice(0,19),
 api:(k,a,p)=>K({op:'api',u:k,a,p:p||{}}),
 Db:{all:tab=>K({op:'all',tab}),get:(tab,id)=>{const r=K({op:'get',tab,id});if(r&&tab==='USERS')r.token=r.id;return r},insert:(tab,o)=>{const r=K({op:'insert',tab,o});if(tab==='USERS')r.token=r.id;return r},update:(tab,id,o)=>K({op:'update',tab,id,o})},
 finalSnap:m=>K({op:'fn',f:'finalSnap',p:[m]}),adjCurrent:m=>{const r=K({op:'fn',f:'adjCurrent',p:[m]});return Array.isArray(r)?{}:r},adjLog:m=>K({op:'fn',f:'adjLog',p:[m]}),
 Utilities:{newBlob:x=>({getBytes:()=>Buffer.from(x),getDataAsString:()=>Buffer.from(x).toString()}),base64Encode:x=>Buffer.from(x).toString('base64'),base64Decode:x=>Buffer.from(x,'base64')},
 rusakkanFolder:()=>{const f=b.dir+'/data/files';fs.renameSync(f,f+'_x');fs.writeFileSync(f,'');return()=>{fs.unlinkSync(f);fs.renameSync(f+'_x',f)}}};
const src=fs.readFileSync(__dirname+'/acceptance.js','utf8').replace(/module\.exports[^\n]*/,'');
const R=new Function(...Object.keys(g),src+'\n;return runAll_();')(...Object.values(g));
R.filter(r=>!r.ok).forEach(r=>console.log('GAGAL',r.id,'|',r.name.slice(0,80),'|',r.err));console.log('Penerimaan:',R.filter(r=>r.ok).length+'/'+R.length);const lg=b.log().split('\n').filter(x=>x&&!/gagal menulis lampiran/.test(x));if(lg.length)console.log('LOG PHP:',lg.slice(0,8).join('\n'));b.tutup();process.exit(R.every(r=>r.ok)&&!lg.length?0:1);
