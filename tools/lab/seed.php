<?php
ini_set('memory_limit','2560M');$root='/tmp/lab/dsm';
foreach (file($root.'/api.php') as $l) if (preg_match("~^require_once __DIR__ \\. '(/lib/[a-z0-9_]+\\.php)'~",$l,$m)) require_once $root.$m[1];
require_once $root.'/lib/schema.php';mt_srand(7);dsm_install_schema_();store_schema_();
prop_set_('ROLE_SCHEMA','2');$now=iso_now();
$SUB=['JAWA TIMUR 1'=>'JAWA TIMUR','JAWA TIMUR 2'=>'JAWA TIMUR','SEMARANG'=>'JAWA TENGAH','BIG PURWOKERTO'=>'JAWA TENGAH','JAKARTA'=>'JABODETABEK','BIG CISUKA'=>'JABODETABEK'];
putTable_('Region_Map',['REGION','WILAYAH_KPI'],array_map(fn($k)=>[$k,$SUB[$k]],array_keys($SUB)));
$S=[];$au=[];$P=function($nik,$n,$r,$reg,$at)use(&$S,&$au){$S[]=[$nik,$n,$r,$reg,$at];};
$P('SA01','ARY HIDAYAT CONTOH','SUPER ADMIN','','');$P('AD01','DEWI ADMIN CONTOH','ADMIN','','');$P('HOS1','BUDI SANTOSO WIJAYA','HEAD OF SALES','','');
$P('2015.01.01','RIDWAN MAULANA PUTRA','RGM','JAWA TIMUR 1','HOS1');$P('2015.01.02','HENDRA GUNAWAN','RGM','JAKARTA','HOS1');
$ASM=['JAWA TIMUR 1'=>['2018.03.01','AGUS SETIAWAN','2015.01.01'],'JAWA TIMUR 2'=>['2018.03.02','EKO PRASETYO NUGROHO','2015.01.01'],'SEMARANG'=>['2018.03.03','WAHYUDI','2015.01.01'],'BIG PURWOKERTO'=>['2018.03.04','DIAN KURNIAWAN','2015.01.01'],'JAKARTA'=>['2018.03.05','RIZKY RAMADHAN','2015.01.02'],'BIG CISUKA'=>['2018.03.06','YUSUF ABDULLAH RAHMAN','2015.01.02']];
foreach($ASM as $r=>$a)$P($a[0],$a[1],'ASM',$r,$a[2]);
$NM=['MUHAMMAD FAJAR SHIDIQ RAMADHAN','ANDI','SITI NURHALIZA','DEDE KURNIA','BAYU SEGARA','IPIN SAEPUDIN','RATNA SARI DEWI','TRI YUDHA','GILANG','ARIF HIDAYATULLOH','NOVAL','SUPRIYADI','INDAH PERMATA','YOGA PRATAMA','FEBRI','ILHAM SAPUTRA','LUTFI HAKIM','REZA'];$sales=[];$i=0;
foreach($ASM as $r=>$a)for($k=0;$k<3;$k++){$nik=sprintf('2021.%02d.%02d',$i%12+1,$i+1);$P($nik,$NM[$i],'SALES',$r,$a[0]);$sales[$nik]=$r;$i++;}
$P('VACANT-SMG','VACANT SEMARANG','SALES','SEMARANG','2018.03.03');$sales['VACANT-SMG']='SEMARANG';
$P('2022.09.09','TELE CONTOH','TELEMARKETING','JAWA TIMUR 1','2015.01.01');
putTable_('Master_Sales',['NIK KARYAWAN','SALES','POSISI','REGION','NIK ATASAN'],$S);
putTable_('Admin_Access',['NIK','WILAYAH'],[['AD01','JAWA TIMUR'],['AD01','JAWA TENGAH']]);
$A=[];foreach($S as $s){$salt='s'.$s[0];$A[]=[$s[0],$salt,hash_($s[0].'|'.$salt.'|1234'),$s[0]!=='2021.06.18',1,false,0,0];}putTable_('_Auth',AUTH_HEADS,$A);
$B=['TECNO'=>[['SPARK 40',1500],['CAMON 40 PRO 5G',3300],['POVA 7',2300],['SPARK GO 2',1200]],'ITEL'=>[['A90',1050],['P70',1400],['CITY 100',1600]],'MOTOPAD'=>[['PAD 60 LITE',2100],['PAD 60 NEO',3000]],'VILLAON'=>[['V20',210],['V12I',160]],'GROSS NAS'=>[['G1',180]]];
putTable_('Product_Rules',['BRAND','BRAND_UTAMA','KATEGORI','MASUK_QTY','CATATAN'],array_merge(array_map(fn($b)=>[$b,$b,'HP','YA',''],array_keys($B)),[['TECNO ACC','TECNO','ACC','TIDAK','']]));
$pr=[];$sku=[];$n=1;foreach($B as $b=>$ts)foreach($ts as $t)foreach([['4/128','BLACK'],['8/256','TITANIUM GREY'],['8/256','GOLD']] as $v){$c=sprintf('BRG%04d',$n++);$pr[]=[$c,"HP $b {$t[0]} {$v[0]} {$v[1]}",$b,'HP',$t[0],'ACTIVE'];$sku[$b][]=[$c,$t[1]*1000,$t[0]];}
$pr[]=['ACC0001','TECNO BUDS TRUE 1','TECNO ACC','ACC','BUDS','ACTIVE'];putTable_('Master_Product',['KODE BARANG','NAMA BARANG','BRAND','KATEGORI PRODUK','TYPE','STATUS'],$pr);
putTable_('Master_Brand',BRAND_HEADS,array_map(fn($b)=>[$b,'YA','','SA01',$now,1,3],array_keys($B)));
putTable_('DOS_Config',['WILAYAH','DOS_MIN','DOS_MAX'],[['ALL',7,45]]);
$KOTA=['JAWA TIMUR 1'=>['SURABAYA','SIDOARJO'],'JAWA TIMUR 2'=>['MALANG','KEDIRI'],'SEMARANG'=>['SEMARANG','KUDUS'],'BIG PURWOKERTO'=>['PURWOKERTO','TEGAL'],'JAKARTA'=>['JAKARTA TIMUR','DEPOK'],'BIG CISUKA'=>['TANGERANG','SERANG']];
$X=['CELL','PONSEL','SELULER','PHONE SHOP','GADGET STORE'];$Y=['SINAR JAYA','ADELIA','MAJU BERSAMA','BINTANG TIMUR','PUTRA MANDIRI','SUMBER REJEKI ABADI SENTOSA','RAJAWALI','KING','ANUGERAH','BAROKAH','MEGA','DUTA'];
$C=[];$cust=[];$k=1;foreach($sales as $nik=>$r)for($j=0;$j<($nik==='VACANT-SMG'?5:15);$j++){$id=sprintf('%03d.%03d',5+$k%7,$k);$nm=$Y[$k%12].' '.$X[$k%5].($k%4==0?' '.$KOTA[$r][$k%2]:'');$C[]=[$id,$id,$nm,$nm,$nik,array_values(array_filter($S,fn($s)=>$s[0]===$nik))[0][1],$SUB[$r],$r,$KOTA[$r][$k%2],'BPK. CONTOH '.$k,'JL. RAYA '.$KOTA[$r][$k%2].' NO. '.$k,'0812'.str_pad((string)(3000000+$k),8,'0',STR_PAD_LEFT)];$cust[]=[$id,$nik,$SUB[$r],$k];$k++;}
putTable_('Master_Customer',['ID_DEALER','KODE CUSTOMER','NAMA CUSTOMER','NAMA INDUK CUSTOMER','NIK SALES','SALES','REGION','SUB REGION','KOTA','NAMA PIC','ALAMAT','No. HP'],$C);
putTable_('Hari_Libur',['TANGGAL','KETERANGAN','AKTIF'],[['2026-12-25','HARI RAYA NATAL','YA'],['2026-12-16','LIBUR CONTOH','YA']]);
putTable_('Period_Locks',['PERIODE','TERKUNCI','ALASAN','OLEH','WAKTU'],[]);putTable_('Version_Log',['WAKTU','OLEH','ALASAN','SNAPSHOT'],[]);putTable_('Audit_Log',['WAKTU','NIK','AKSI','DETAIL'],[]);putTable_('Dealer_Region',['KODE CUSTOMER','WILAYAH','BERLAKU_MULAI','CATATAN'],[]);putTable_('Dealer_Assignment_History',ASSIGNMENT_HEADERS,[]);
putTable_('Export_Access',['NIK','JENIS_EXPORT','AKTIF','UPDATED_BY','UPDATED_AT'],[]);
$ms=[];for($y=2025,$m=12;"$y-".sprintf('%02d',$m)<='2026-12';){$ms[]=sprintf('%d-%02d',$y,$m);if(++$m>12){$m=1;$y++;}}
$kp=[];foreach(array_slice($ms,-3) as $p)foreach(['SALES','ASM'] as $lv)foreach(array_unique(array_values($SUB)) as $w){foreach(['TECNO','ITEL'] as $b)foreach([['QTY',50,'SELL THRU '.$b],['DA',30,'MOD '.$b],['NOO',20,'NOO '.$b]] as $q)$kp[]=[$lv,$p,$w,$b,$q[0],$b,$q[1],120,'','',$q[2],'','','','','YA'];$kp[]=[$lv,$p,$w,'MOTOPAD','QTY','MOTOPAD',100,120,'','','SELL THRU MOTOPAD','','','','','YA'];}
putTable_('KPI_Config',['LEVEL','PERIODE','WILAYAH_KPI','KELOMPOK_KPI','METRIK','BRAND','BOBOT','BATAS_SKOR','BATAS_MIN','INDIKATOR_ID','LABEL','TYPE_FILTER','MIN_QTY_DA','TYPE_WAJIB','MIN_QTY_PER_PROMOTOR','AKTIF'],$kp);
$tg=[];foreach(array_slice($ms,-3) as $p)foreach($sales as $nik=>$r)foreach(['TECNO'=>120,'ITEL'=>60,'MOTOPAD'=>12,'VILLAON'=>40] as $b=>$q){$tg[]=[$p,$nik,$b,'QTY',$q+mt_rand(-10,25),''];if($b!=='VILLAON'&&$b!=='MOTOPAD'){$tg[]=[$p,$nik,$b,'DA',$b==='TECNO'?11:7,''];$tg[]=[$p,$nik,$b,'NOO',2,''];}$tg[]=[$p,$nik,$b,'SO',$q,''];}
putTable_('Target_Periode',['PERIODE','NIK','BRAND','METRIK','TARGET','INDIKATOR_ID'],$tg);
$parts=['ST'=>[],'SO'=>[]];$doc=1;$W=['TECNO'=>46,'ITEL'=>26,'MOTOPAD'=>6,'VILLAON'=>18,'GROSS NAS'=>4];
foreach($ms as $p){$last=$p==='2026-12'?'2026-12-21':PortalCore::end($p);$st=[];$so=[];$nd=(int)substr($last,8);
 foreach($cust as [$id,$nik,$w,$kk]){ if($kk%13===0&&$p>'2026-09')continue; if($kk%11===0&&$p<'2026-12')continue;
  $act=1.6*(($kk*7)%5+1)/3*$nd/30*(1+0.15*sin($kk+(int)substr($p,5)));$t=(int)floor($act)+(mt_rand(0,99)<($act-floor($act))*100?1:0);
  for($z=0;$z<$t;$z++){$d=mt_rand(1,$nd);$dt=$p.'-'.sprintf('%02d',$d);if((int)date('w',strtotime($dt))===0)continue;$dn='SI/'.$p.'/'.$doc++;$nb=mt_rand(1,2);for($l=0;$l<$nb;$l++){$r=mt_rand(1,100);foreach($W as $b=>$pc){$r-=$pc;if($r<=0)break;}$sk=$sku[$b][mt_rand(0,count($sku[$b])-1)];$q=mt_rand(1,$b==='VILLAON'?10:5);
    $raw=($kk%29===0)?array_keys($sales)[($kk+3)%18]:$nik;$st[$w][]=['date'=>$dt,'company'=>'PT CONTOH','doc'=>$dn,'sj'=>'SJ'.$doc,'sku'=>$sk[0],'customer'=>$id,'nik'=>$raw,'qty'=>$q,'amount'=>$q*$sk[1],'line'=>$dn.'-'.$l,'ref'=>'','region'=>$w];
    for($u=0;$u<$q;$u++){$o=min($nd,$d+mt_rand(0,20));if(mt_rand(0,9)<8)$so[$w][]=['date'=>$p.'-'.sprintf('%02d',$o),'customer'=>$id,'sku'=>$sk[0],'qty'=>1,'region'=>$w];}}
    if(mt_rand(0,9)===0)$st[$w][]=['date'=>$dt,'company'=>'PT CONTOH','doc'=>$dn,'sj'=>'','sku'=>'ACC0001','customer'=>$id,'nik'=>$nik,'qty'=>2,'amount'=>300000,'line'=>$dn.'-a','ref'=>'','region'=>$w];}}
 foreach(array_unique(array_values($SUB)) as $w){$parts['ST'][$p][$w]=['file'=>partWrite_('ST',$p,$w,$st[$w]??[]),'cutoff'=>$last];$parts['SO'][$p][$w]=['file'=>partWrite_('SO',$p,$w,$so[$w]??[]),'cutoff'=>$p==='2026-12'?'2026-12-20':$last];}}
$r=publish_(meta_(),[], [], 'SA01','Data uji lokal',null,$parts);echo json_encode(['rows'=>$r['rows'],'notes'=>$r['notes']]),"\n";
