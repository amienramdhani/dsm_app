<?php
/** Uji orRestoreDealer_ (kembalikan pemilik dealer-brand ke posisi periode lalu), tanpa DB. Jalankan: php tools/tests/owner_restore_test.php */
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }
$root = dirname(__DIR__, 2);
require $root . '/lib/js.php';
class PortalCore { static function iso($s){ return preg_match('/^\d{4}-\d{2}-\d{2}$/',$s)?$s:''; } }
$src = file_get_contents($root . '/lib/dealer_brand.php');
foreach (['dbaIsoOptional_', 'dbaIndex_', 'dbaAt_'] as $fn) { preg_match('/function ' . $fn . '\(.*?\n\}\n/s', $src, $m); eval($m[0]); }
$src = file_get_contents($root . '/lib/portfolio_core.php'); preg_match('/function portfolioOwnerAt_\(.*?\n\}\n/s', $src, $m); eval($m[0]);
require $root . '/lib/owner_restore.php';
$p = 0; $f = 0; function t($n, $ok) { global $p, $f; $ok ? $p++ : $f++; echo ($ok ? '  ✓ ' : '  ✗ ') . $n . "\n"; }
$row = fn($d,$b,$n,$from,$to,$note='',$by='x',$at='2026-10-01T01:00:00.000Z')=>['dealer'=>$d,'brand'=>$b,'nik'=>$n,'from'=>$from,'to'=>$to,'status'=>'ACTIVE','note'=>$note,'by'=>$by,'at'=>$at];
$stamp = ['by'=>'ADM','at'=>'2026-12-08T03:00:00.000Z','tag'=>'KEMBALI KE PEMILIK 2026-11'];
$ASOF='2026-11-30'; $TODAY='2026-12-08';
// Kasus 1: D1 ITEL: S1 sampai 3 Des, VACANT sejak 4 Des (salah). D1 VILLAON tidak berubah.
$dba = [
 $row('D1','ITEL','S1','2026-10-01','2026-12-03','BASELINE MASTER CUSTOMER'),
 $row('D1','ITEL','VAC','2026-12-04','','UPLOAD','ARI','2026-12-04T02:00:00.000Z'),
 $row('D1','VILLAON','S1','2026-10-01','','BASELINE MASTER CUSTOMER'),
];
$r = orRestoreDealer_($dba, [], 'S1', 'D1', ['ITEL','VILLAON'], $ASOF, $TODAY, $stamp);
t('ITEL: then=S1 now=VAC, ok', $r['pairs']['ITEL']['then']==='S1' && $r['pairs']['ITEL']['now']==='VAC' && $r['pairs']['ITEL']['ok']===true);
t('VILLAON: pemilik sudah sama -> tidak diproses', $r['pairs']['VILLAON']['ok']===false && $r['pairs']['VILLAON']['why']==='Pemilik sudah sama.');
$g = dbaIndex_($r['dba']);
t('baris VAC dihapus, baris S1 dibuka lagi (to kosong) dan dicap', count($g['D1']['ITEL'])===1 && $g['D1']['ITEL'][0]['nik']==='S1' && $g['D1']['ITEL'][0]['to']==='' && $g['D1']['ITEL'][0]['by']==='ADM' && strpos($g['D1']['ITEL'][0]['note'],'KEMBALI KE PEMILIK')!==false);
t('VILLAON tidak disentuh', count($g['D1']['VILLAON'])===1 && $g['D1']['VILLAON'][0]['at']==='2026-10-01T01:00:00.000Z');
t('pemilik hari ini = S1 sesudah pemulihan', orOwner_($r['dba'],[], 'S1','D1','ITEL',$TODAY)==='S1');
t('perubahan yang hilang: VAC oleh ARI tercatat', ($r['pairs']['ITEL']['lost'][0]['nik']??'')==='VAC' && $r['pairs']['ITEL']['lost'][0]['by']==='ARI');
// Kasus 2: dua perubahan sesudah (VAC lalu THEO)
$dba2 = [
 $row('D2','ITEL','S1','2026-10-01','2026-12-03','BASELINE MASTER CUSTOMER'),
 $row('D2','ITEL','VAC','2026-12-04','2026-12-06','UPLOAD','ARI','2026-12-04T02:00:00.000Z'),
 $row('D2','ITEL','THEO','2026-12-07','','PORTFOLIO_TRANSFER','ARI','2026-12-07T06:00:00.000Z'),
];
$r2 = orRestoreDealer_($dba2, [], 'S1', 'D2', ['ITEL'], $ASOF, $TODAY, $stamp);
t('dua perubahan hilang, kembali ke S1', $r2['pairs']['ITEL']['ok'] && count($r2['pairs']['ITEL']['lost'])===2 && orOwner_($r2['dba'],[], 'S1','D2','ITEL',$TODAY)==='S1');
// Kasus 3: pemilik periode itu dari riwayat generik; DBA hanya punya baris sesudah (VAC). Master sudah diubah ke VAC oleh perubahan yang dihapus.
$hist3 = [
 ['KODE CUSTOMER'=>'D3','NIK SALES'=>'S1','BERLAKU_MULAI'=>'','BERLAKU_SAMPAI'=>'2026-12-03','SUMBER'=>'SEED','NOTE'=>'','UPDATED_BY'=>'x','UPDATED_AT'=>'2026-10-01T01:00:00.000Z'],
 ['KODE CUSTOMER'=>'D3','NIK SALES'=>'VAC','BERLAKU_MULAI'=>'2026-12-04','BERLAKU_SAMPAI'=>'','SUMBER'=>'PORTFOLIO_TRANSFER','NOTE'=>'Mutasi','UPDATED_BY'=>'ARI','UPDATED_AT'=>'2026-12-04T02:00:00.000Z'],
];
$dba3 = [$row('D3','ITEL','VAC','2026-12-04','','PORTFOLIO_TRANSFER · Mutasi','ARI','2026-12-04T02:00:00.000Z')];
$r3 = orRestoreDealer_($dba3, $hist3, 'VAC', 'D3', ['ITEL'], $ASOF, $TODAY, $stamp);
t('via riwayat generik: ok dan master ikut kembali ke S1', $r3['pairs']['ITEL']['ok'] && $r3['histFixed'] && $r3['master']==='S1' && orOwner_($r3['dba'],$r3['hist'],'S1','D3','ITEL',$TODAY)==='S1');
t('riwayat generik: baris VAC dihapus, baris S1 dibuka lagi', count($r3['hist'])===1 && $r3['hist'][0]['NIK SALES']==='S1' && $r3['hist'][0]['BERLAKU_SAMPAI']==='');
// Kasus 4: master berubah manual (bukan oleh perubahan yang dihapus) dan tidak ada penugasan lama -> tidak bisa
$r4 = orRestoreDealer_([], [], 'VAC', 'D4', ['ITEL'], $ASOF, $TODAY, $stamp);
t('tanpa jejak: pemilik sama (master) -> tidak diproses', $r4['pairs']['ITEL']['ok']===false);
// Kasus 5: master tidak boleh ditimpa bila bukan hasil perubahan yang dihapus
$hist5 = [['KODE CUSTOMER'=>'D5','NIK SALES'=>'S1','BERLAKU_MULAI'=>'','BERLAKU_SAMPAI'=>'2026-12-03','SUMBER'=>'SEED','NOTE'=>'','UPDATED_BY'=>'x','UPDATED_AT'=>''],
          ['KODE CUSTOMER'=>'D5','NIK SALES'=>'VAC','BERLAKU_MULAI'=>'2026-12-04','BERLAKU_SAMPAI'=>'','SUMBER'=>'X','NOTE'=>'','UPDATED_BY'=>'ARI','UPDATED_AT'=>'']];
$r5 = orRestoreDealer_([], $hist5, 'S9', 'D5', ['ITEL'], $ASOF, $TODAY, $stamp);
t('master S9 (bukan dari perubahan yang dihapus) tidak diubah', $r5['master']===null && $r5['pairs']['ITEL']['ok']);
// Kasus 6: hanya brand terpilih yang diproses (VILLAON berubah juga tapi tidak dipilih)
$dba6 = [$row('D6','ITEL','S1','2026-10-01','2026-12-03'),$row('D6','ITEL','VAC','2026-12-04',''),$row('D6','VILLAON','S1','2026-10-01','2026-12-03'),$row('D6','VILLAON','VAC','2026-12-04','')];
$r6 = orRestoreDealer_($dba6, [], 'S1', 'D6', ['ITEL'], $ASOF, $TODAY, $stamp); $g6=dbaIndex_($r6['dba']);
t('hanya ITEL dikembalikan, VILLAON tetap VAC', orOwner_($r6['dba'],[], 'S1','D6','ITEL',$TODAY)==='S1' && orOwner_($r6['dba'],[], 'S1','D6','VILLAON',$TODAY)==='VAC' && count($g6['D6']['VILLAON'])===2);
echo "\n$p lulus, $f gagal\n"; exit($f ? 1 : 0);
