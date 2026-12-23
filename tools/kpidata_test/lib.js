/* koneksi sinkron Node → bridge.php lewat FIFO file descriptor */
const {spawn}=require('child_process'),fs=require('fs'),os=require('os'),path=require('path'),cp=require('child_process');
exports.mulai=function(){
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'kpit-')),fi=dir+'/in',fo=dir+'/out';cp.execSync(`mkfifo ${fi} ${fo}`);fs.mkdirSync(dir+'/data');
  const ch=spawn('sh',['-c',`exec php ${__dirname}/bridge.php < ${fi} > ${fo} 2> ${dir}/err.log`],{env:{...process.env,KPIDATA_DIR:dir+'/data'},stdio:'ignore'});
  const wi=fs.openSync(fi,'w'),ri=fs.openSync(fo,'r');let buf='';const B=Buffer.alloc(1<<20);let sisa=Buffer.alloc(0);
  return{dir,kirim(q){fs.writeSync(wi,JSON.stringify(q)+'\n');for(;;){const i=sisa.indexOf(10);if(i>=0){const s=sisa.slice(0,i).toString('utf8');sisa=sisa.slice(i+1);const o=JSON.parse(s);if(o.err)throw new Error(o.err);return o.r}const n=fs.readSync(ri,B,0,B.length);if(!n)throw new Error('PHP berhenti: '+fs.readFileSync(dir+'/err.log','utf8'));sisa=Buffer.concat([sisa,Buffer.from(B.slice(0,n))])}},
    log:()=>fs.readFileSync(dir+'/err.log','utf8'),tutup(){fs.closeSync(wi);ch.kill();fs.rmSync(dir,{recursive:true,force:true})}}};
exports.domain=function(){const src=fs.readFileSync(__dirname+'/../../kpidata/assets/domain.js','utf8');return new Function(src+'\n;return Domain;')()};
