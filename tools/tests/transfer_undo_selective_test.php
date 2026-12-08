<?php
/** Uji pembatalan PER DEALER (fungsi murni undoScan_/undoApply_/undoOwners_), tanpa DB. Jalankan: php tools/tests/transfer_undo_selective_test.php */
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }
$root = dirname(__DIR__, 2);
require $root . '/lib/js.php';
const DBA_SHEET = 'Dealer_Brand_Assignment'; const PT_EXIT_SHEET = 'Portfolio_Exit';
// ambil fungsi asli dari dealer_brand.php tanpa memuat auth.php
$src = file_get_contents($root . '/lib/dealer_brand.php');
foreach (['dbaIsoOptional_', 'dbaIndex_', 'dbaAt_'] as $fn) { preg_match('/function ' . $fn . '\(.*?\n\}\n/s', $src, $m); eval($m[0]); }
class PortalCore { static function iso($s){ return $s; } }
require $root . '/lib/transfer_undo.php';
$p = 0; $f = 0; function t($n, $ok) { global $p, $f; $ok ? $p++ : $f++; echo ($ok ? '  ✓ ' : '  ✗ ') . $n . "\n"; }
$DH = ['KODE CUSTOMER','BRAND','NIK SALES','BERLAKU_MULAI','BERLAKU_SAMPAI','STATUS','NOTE','UPDATED_BY','UPDATED_AT'];
$HH = ['KODE CUSTOMER','NIK SALES','BERLAKU_MULAI','BERLAKU_SAMPAI','SUMBER','NOTE','UPDATED_BY','UPDATED_AT'];
$MH = ['KODE CUSTOMER','NAMA','NIK SALES'];
$ms = fn($iso) => strtotime($iso) * 1000;
// Kondisi AWAL (sebelum entri E1 pukul 2026-12-07 11:40): D1,D2,D3 milik S1 (VAC bukan), D4 milik S9
$before = [
  'Master_Customer' => [$MH, ['D1','Satu','S1'], ['D2','Dua','S1'], ['D3','Tiga','S1'], ['D4','Empat','S9']],
  'Dealer_Assignment_History' => [$HH],
  DBA_SHEET => [$DH, ['D1','OPPO','S1','2026-10-01','','ACTIVE','BASELINE','x','2026-10-01T01:00:00.000Z'],
                     ['D2','OPPO','S1','2026-10-01','','ACTIVE','BASELINE','x','2026-10-01T01:00:00.000Z'],
                     ['D3','OPPO','S1','2026-10-01','','ACTIVE','BASELINE','x','2026-10-01T01:00:00.000Z']],
];
// E1 (11:40 WIB = 04:40Z) memindah D1,D2,D3 dari S1 ke VAC; lalu E2 (13:18 WIB = 06:18Z) memindah D3 dari VAC ke S5
$cur = [
  'Master_Customer' => [$MH, ['D1','Satu','VAC'], ['D2','Dua','VAC'], ['D3','Tiga','S5'], ['D4','Empat','S9']],
  'Dealer_Assignment_History' => [$HH],
  DBA_SHEET => [$DH,
     ['D1','OPPO','S1','2026-10-01','2026-11-30','ACTIVE','BASELINE','x','2026-10-01T01:00:00.000Z'],
     ['D1','OPPO','VAC','2026-12-01','','ACTIVE','PORTFOLIO_TRANSFER · Mutasi','ARI','2026-12-07T04:40:10.000Z'],
     ['D2','OPPO','S1','2026-10-01','2026-11-30','ACTIVE','BASELINE','x','2026-10-01T01:00:00.000Z'],
     ['D2','OPPO','VAC','2026-12-01','','ACTIVE','PORTFOLIO_TRANSFER · Mutasi','ARI','2026-12-07T04:40:10.000Z'],
     ['D3','OPPO','S1','2026-10-01','2026-11-30','ACTIVE','BASELINE','x','2026-10-01T01:00:00.000Z'],
     ['D3','OPPO','VAC','2026-12-01','2026-12-01','ACTIVE','PORTFOLIO_TRANSFER · Mutasi','ARI','2026-12-07T04:40:10.000Z'],
     ['D3','OPPO','S5','2026-12-02','','ACTIVE','PORTFOLIO_TRANSFER · Resign','ARI','2026-12-07T06:18:19.000Z']],
];
$at1 = $ms('2026-12-07T04:41:00Z');   // waktu entri E1 tercatat
$at2 = $ms('2026-12-07T06:19:00Z');
$s1 = undoScan_($before, $cur, $at1);
t('E1: D1 dan D2 bisa dikembalikan (OK)', ($s1['D1']['status'] ?? '') === 'OK' && ($s1['D2']['status'] ?? '') === 'OK');
t('E1: D3 konflik karena sudah dipindah lagi oleh E2', ($s1['D3']['status'] ?? '') === 'KONFLIK' && $s1['D3']['latestNik'] === 'S5');
t('E1: D4 (tidak disentuh) tidak ikut', !isset($s1['D4']));
// foto sebelum E2 = kondisi sesudah E1
$before2 = $cur; $before2['Master_Customer'][3][2] = 'VAC';
$before2[DBA_SHEET] = array_values(array_filter($cur[DBA_SHEET], fn($r) => !is_array($r) || ($r[8] ?? '') !== '2026-12-07T06:18:19.000Z'));
$before2[DBA_SHEET][6][4] = '';
$s2 = undoScan_($before2, $cur, $at2);
t('E2: hanya D3 dan statusnya OK', array_keys($s2) === ['D3'] && $s2['D3']['status'] === 'OK');
// terapkan pembatalan E1 hanya untuk D1
$new = undoApply_($before, $cur, ['D1']);
$mast = undoMasterNiks_($new['Master_Customer']);
t('apply: master D1 balik ke S1, D2 tetap VAC, D3 tetap S5', $mast['D1'] === 'S1' && $mast['D2'] === 'VAC' && $mast['D3'] === 'S5');
$g = undoGroup_($new[DBA_SHEET]);
t('apply: baris DBA D1 kembali persis seperti awal (1 baris)', count($g['D1']) === 1 && $g['D1'][0]['NIK SALES'] === 'S1' && $g['D1'][0]['BERLAKU_SAMPAI'] === '');
t('apply: baris DBA D2 dan D3 tidak berubah', count($g['D2']) === 2 && count($g['D3']) === 3);
// setelah D1 dikembalikan, pindai ulang: D1 tidak berbeda lagi
$cur2 = $cur; $cur2['Master_Customer'] = $new['Master_Customer']; $cur2[DBA_SHEET] = $new[DBA_SHEET];
$s1b = undoScan_($before, $cur2, $at1);
t('scan ulang: D1 hilang dari daftar, D2 masih OK', !isset($s1b['D1']) && ($s1b['D2']['status'] ?? '') === 'OK');
// pemilik: sekarang vs kembali ke
$brands = ['OPPO'];
t('pemilik sekarang D1 = VAC; kembali ke = S1', undoOwners_($cur, 'D1', $brands, '2026-12-08') === ['VAC'] && undoOwners_($before, 'D1', $brands, '2026-12-08') === ['S1']);
t('pemilik D3 sekarang = S5', undoOwners_($cur, 'D3', $brands, '2026-12-08') === ['S5']);
// perubahan master tanpa jejak waktu tidak dianggap milik entri
$cur3 = $before; $cur3['Master_Customer'][4][2] = 'S7';
t('perubahan master manual tanpa jejak waktu tidak disentuh', undoScan_($before, $cur3, $at1) === []);
// urutan kolom beda di sheet sekarang tidak merusak baris yang dipulihkan
$cur4 = $cur; $cur4[DBA_SHEET] = array_map(fn($r) => array_reverse($r), $cur[DBA_SHEET]); 
$new4 = undoApply_($before, $cur4, ['D1']); $gg = undoGroup_($new4[DBA_SHEET]);
t('kolom beda urutan: baris D1 dipetakan per nama kolom', ($gg['D1'][0]['NIK SALES'] ?? '') === 'S1' && ($gg['D1'][0]['BRAND'] ?? '') === 'OPPO');
echo "\n$p lulus, $f gagal\n"; exit($f ? 1 : 0);
