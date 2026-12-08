<?php
// Tes murni: default dealer ikut pindah saat sumber tidak memegang brand lagi (brand sales lain tidak menghalangi).
function grab(string $f, string $fn): string { $s=file_get_contents($f); preg_match('/^function '.$fn.'\(.*?^}/ms',$s,$m); if(!$m) { // one-liner
  preg_match('/^function '.$fn.'\(.*?\n/m',$s,$m);} return $m[0]; }
function text_($v){return trim((string)($v??''));}
function dayAfter_(string $iso,int $d=1):string{return (new DateTimeImmutable($iso))->modify(($d>=0?'+':'').$d.' day')->format('Y-m-d');}
eval(grab(__DIR__.'/../../lib/api_dealer_transfer_direct.php','dtdMoveDefault_'));
eval(grab(__DIR__.'/../../lib/bulk.php','transferDefaultHistory_'));
$p=0;$f=0; function ok($c,$m){global $p,$f; if($c){$p++;echo "ok  $m\n";}else{$f++;echo "FAIL $m\n";}}
$prim=['ITEL','TECNO','INFINIX','OPPO'];
$o=fn($map)=>fn($b)=>$map[$b]??'';
// 320.420: sumber VAC pegang 7 brand → semua pindah ke HASAN → bukan jalur ini tapi tetap true bila bukan canAll
ok(dtdMoveDefault_($prim,['ITEL','TECNO'],'H','V','V',$o(['INFINIX'=>'X','OPPO'=>'Y']))===true,'brand sisa milik sales lain → default pindah');
ok(dtdMoveDefault_($prim,['ITEL'],'H','V','V',$o(['TECNO'=>'V','INFINIX'=>'X']))===false,'sumber masih pegang TECNO → default tetap');
ok(dtdMoveDefault_($prim,['ITEL'],'H','V','Z',$o([]))===false,'master bukan sumber → tidak disentuh');
ok(dtdMoveDefault_($prim,[],'H','V','V',$o([]))===false,'tidak ada brand dipindah');
ok(dtdMoveDefault_(['ITEL'],['ITEL'],'H','V','V',$o([]))===true,'satu brand pindah semua');
// riwayat
$h=transferDefaultHistory_([],'D1','H','2026-12-01','tes','V','A','2026-12-08T10:00:00');
ok(count($h)===2 && $h[0]['SUMBER']==='SEED' && $h[0]['BERLAKU_SAMPAI']==='2026-11-30' && $h[1]['NIK SALES']==='H' && $h[1]['BERLAKU_SAMPAI']==='','seed + baris baru');
$h=transferDefaultHistory_([['KODE CUSTOMER'=>'D1','NIK SALES'=>'V','BERLAKU_MULAI'=>'2026-01-01','BERLAKU_SAMPAI'=>'']],'D1','H','2026-12-01','tes','V','A','x');
ok(count($h)===2 && $h[0]['BERLAKU_SAMPAI']==='2026-11-30' && $h[1]['SUMBER']==='TRANSFER_DEFAULT','tutup baris aktif');
$h=transferDefaultHistory_([['KODE CUSTOMER'=>'D2','NIK SALES'=>'Q','BERLAKU_SAMPAI'=>'']],'D1','H','2026-12-01','t','V','A','x');
ok($h[0]['BERLAKU_SAMPAI']==='' && count($h)===3,'dealer lain tak tersentuh');
echo "\n$p pass, $f fail\n"; exit($f?1:0);
