<?php
/** Uji hitung Program Dealer (tanpa database). php tools/tests/program_test.php */
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }
define('DSM_STORAGE', sys_get_temp_dir() . '/dsm_prg_test');
$root = dirname(__DIR__, 2);
foreach (['common', 'core', 'sheetio', 'auth', 'bulk', 'publish', 'api_program'] as $f) require_once "$root/lib/$f.php";
$ok = 0; $bad = 0; $t = function ($n, $c) use (&$ok, &$bad) { if ($c) { $ok++; echo "  ✓ $n\n"; } else { $bad++; echo "  ✗ $n\n"; } };
$P = fn($nik, $role, $atasan, $wil, $port) => ['nik' => $nik, 'nama' => $nik, 'role' => $role, 'atasan' => $atasan, 'wilayah' => $wil, 'portfolio' => $port, 'region' => $port, 'sales' => $role === 'SALES'];
$people = [$P('R1', 'RGM', '', 'JAWA TIMUR', ''), $P('A1', 'ASM', 'R1', 'JAWA TIMUR', 'JAWA TIMUR 1'), $P('A2', 'ASM', 'R1', 'JAWA TIMUR', 'JAWA TIMUR 2'),
  $P('S1', 'SALES', 'A1', 'JAWA TIMUR', 'JAWA TIMUR 1'), $P('S2', 'SALES', 'A2', 'JAWA TIMUR', 'JAWA TIMUR 2'), $P('R2', 'RGM', '', 'JAWA BARAT', ''), $P('S3', 'SALES', 'R2', 'JAWA BARAT', 'BIG CIREBON')];
$cust = ['D1' => ['nama' => 'TOKO 1', 'nik' => 'S1', 'aliases' => []], 'D2' => ['nama' => 'TOKO 2', 'nik' => 'S2', 'aliases' => []], 'D3' => ['nama' => 'TOKO 3', 'nik' => 'S3', 'aliases' => []]];
$cube = fn($d, $c, $b, $ty, $q, $a) => ['date' => $d, 'customer' => $c, 'brand' => $b, 'type' => $ty, 'q' => $q, 'a' => $a, 'nik' => 'x'];
$db = ['id' => 't1', 'meta' => ['people' => $people, 'customers' => $cust, 'products' => []], 'coverage' => ['2026-12' => ['cutoff' => '2026-12-06']],
  'cubes' => ['2026-11' => [$cube('2026-11-25', 'D1', 'ITEL', 'A70', 10, 1e7), $cube('2026-11-20', 'D1', 'ITEL', 'A70', 99, 0)],
              '2026-12' => [$cube('2026-12-02', 'D1', 'ITEL', 'A80', 5, 5e6), $cube('2026-12-03', 'D2', 'ITEL', 'A70', 30, 3e7), $cube('2026-12-03', 'D2', 'TECNO', 'X', 50, 0), $cube('2026-12-04', 'D3', 'ITEL', 'A70', 7, 0)]]];
$prog = ['id' => 'P1', 'nama' => 'RUSH', 'start' => '2026-11-24', 'end' => '2026-12-05', 'regions' => ['NASIONAL'], 'mode' => 'PICK', 'note' => '',
  'targets' => [['basis' => 'ST', 'brand' => 'ITEL', 'types' => []], ['basis' => 'ST', 'brand' => 'ITEL', 'types' => ['A70']], ['basis' => 'OMZET', 'brand' => 'ITEL', 'types' => []]],
  'allvals' => [], 'dealers' => ['D1' => [20, 10, 2e7], 'D2' => [25, 20, null], 'D3' => [10, null, null]]];
$act = prgActual_($db, $prog, ['D1', 'D2', 'D3']);
$t('ST periode bebas lintas bulan (20 Nov tidak masuk)', ($act['D1'][0] ?? 0) == 15 && ($act['D1'][1] ?? 0) == 10);
$t('OMZET dari amount', ($act['D1'][2] ?? 0) == 1.5e7);
$t('brand lain tidak ikut', ($act['D2'][0] ?? 0) == 30);
$adm = prgCalc_($db, $prog, ['nik' => 'X', 'role' => 'SUPER ADMIN']);
$t('admin lihat 3 dealer lengkap', count($adm['rows']) === 3 && $adm['full'] && isset($adm['rows'][0]['ts'][0]['t']));
$t('peringkat: D2 (target tercapai) di atas', $adm['rows'][0]['id'] === 'D2' && $adm['rows'][0]['ok'] === true);
$asm = prgCalc_($db, $prog, ['nik' => 'A1', 'role' => 'ASM']);
$ids = array_column($asm['rows'], 'id');
$t('ASM lihat se-RGM (D1,D2) bukan D3', $ids == ['D2', 'D1'] || $ids == ['D1', 'D2']);
$d2 = array_values(array_filter($asm['rows'], fn($r) => $r['id'] === 'D2'))[0];
$d1 = array_values(array_filter($asm['rows'], fn($r) => $r['id'] === 'D1'))[0];
$t('dealer ASM lain: angka target/aktual tidak dikirim', !isset($d2['ts'][0]['t']) && !isset($d2['ts'][0]['a']) && !isset($d2['sales']) && isset($d2['ts'][0]['cap']));
$t('dealer sendiri: lengkap', isset($d1['ts'][0]['t']) && $d1['me']);
$t('posisi per sub region', count($asm['pos']) === 2 && $asm['posKey'] === 'sub');
$s3 = prgCalc_($db, $prog, ['nik' => 'R2', 'role' => 'RGM']);
$t('RGM lain lihat semua, lengkap hanya region sendiri', $s3 && count($s3['rows']) === 3 && count(array_filter($s3['rows'], fn($r) => $r['me'])) === 1);
$p2 = $prog; $p2['dealers'] = ['D3' => [10, null, null]];
$t('program tanpa peserta di wilayah ASM tidak muncul', prgCalc_($db, $p2, ['nik' => 'A1', 'role' => 'ASM']) === null);
$p3 = $prog; $p3['mode'] = 'ALL'; $p3['regions'] = ['JAWA TIMUR']; $p3['allvals'] = [5, null, null];
$t('mode SEMUA DEALER: hanya dealer region program', count(prgCalc_($db, $p3, ['nik' => 'X', 'role' => 'SUPER ADMIN'])['rows']) === 2);
// beberapa periode: P1 24-30 Nov (selesai), P2 1-5 Des (selesai, cutoff 6 Des), aturan minimal 1 dari 2
$pm = array_merge($prog, ['periods' => [['start' => '2026-11-24', 'end' => '2026-11-30'], ['start' => '2026-12-01', 'end' => '2026-12-05']], 'rule' => ['at' => 'MIN', 'min' => 1, 'per' => 'ALL'],
  'dealers' => ['D1' => [[10, null, null], [10, null, null]], 'D2' => [[5, null, null], [40, null, null]]]]);
$m = prgCalc_($db, $pm, ['nik' => 'X', 'role' => 'SUPER ADMIN']); $by = array_column($m['summary'], null, 'id');
$t('multi: aktual per periode (D1 P1=10, P2=5)', $m['periods'][0]['calc']['rows'] && array_column($m['periods'][0]['calc']['rows'], null, 'id')['D1']['ts'][0]['a'] == 10 && array_column($m['periods'][1]['calc']['rows'], null, 'id')['D1']['ts'][0]['a'] == 5);
$t('multi: minimal 1 dari 2 -> D1 LULUS (P1 tercapai)', $by['D1']['hasil'] === 'LULUS' && $by['D1']['okN'] === 1);
$t('multi: D2 0 periode tercapai -> TIDAK LULUS', $by['D2']['hasil'] === 'TIDAK LULUS');
$pm['rule'] = ['at' => 'ALL', 'min' => 0, 'per' => 'ALL'];
$t('multi: aturan semua periode -> D1 TIDAK LULUS', array_column(prgCalc_($db, $pm, ['nik' => 'X', 'role' => 'SUPER ADMIN'])['summary'], null, 'id')['D1']['hasil'] === 'TIDAK LULUS');
$pm['periods'][1]['end'] = '2026-12-31';
$t('multi: periode berjalan -> MENUNGGU', array_column(prgCalc_($db, $pm, ['nik' => 'X', 'role' => 'SUPER ADMIN'])['summary'], null, 'id')['D1']['hasil'] === 'MENUNGGU');
$t('multi: ASM tetap disaring wilayah', count(prgCalc_($db, $pm, ['nik' => 'A1', 'role' => 'ASM'])['summary']) === 2 && !array_column(prgCalc_($db, $pm, ['nik' => 'A1', 'role' => 'ASM'])['summary'], null, 'id')['D2']['me']);
// brand lebih dari satu + REWARD
$pb = array_merge($prog, ['targets' => [['basis' => 'ST', 'brands' => ['ITEL', 'TECNO'], 'types' => []]], 'dealers' => ['D1' => [10], 'D2' => [70]], 'reward' => ['type' => 'P', 'groups' => [['n' => 'REWARD 1', 'v' => '1'], ['n' => 'REWARD 2', 'v' => '0,5']], 'map' => ['D1' => 0, 'D2' => 1]]]);
$cb = prgCalc_($db, $pb, ['nik' => 'X', 'role' => 'SUPER ADMIN']); $bb = array_column($cb['rows'], null, 'id');
$t('brand ITEL+TECNO dijumlah (D2 = 30 ITEL + 50 TECNO)', $bb['D2']['ts'][0]['a'] == 80 && $cb['targets'][0]['label'] === 'ST ITEL+TECNO');
$t('reward 1% omzet brand program D1 (tercapai)', $bb['D1']['rw']['g'] === 'REWARD 1' && $bb['D1']['rw']['est'] == round(0.01 * 1.5e7));
$t('reward D2 tercapai 0,5% omzet 3e7', $bb['D2']['rw']['est'] == round(0.005 * 3e7) && $cb['rewardTot'] == round(0.01 * 1.5e7 + 0.005 * 3e7));
$ca = prgCalc_($db, $pb, ['nik' => 'A1', 'role' => 'ASM']); $ba = array_column($ca['rows'], null, 'id');
$t('reward dealer luar cakupan tidak dikirim', !isset($ba['D2']['rw']) && isset($ba['D1']['rw']));
$t('aktual per brand D2 (ITEL 30, TECNO 50) + total', $bb['D2']['ts'][0]['br'] == ['ITEL' => 30, 'TECNO' => 50] && $cb['total'][0]['br']['TECNO'] == 50);
$t('aktual per brand dealer luar cakupan tidak dikirim', !isset($ba['D2']['ts'][0]['br']) && !isset($ba['D2']['ts'][0]['a']));
$t('target satu brand tanpa rincian brand', !isset(array_column(prgCalc_($db, $prog, ['nik' => 'X', 'role' => 'SUPER ADMIN'])['rows'], null, 'id')['D1']['ts'][0]['br']));
echo "\n$ok lulus, $bad gagal\n"; exit($bad ? 1 : 0);
