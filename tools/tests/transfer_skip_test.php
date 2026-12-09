<?php
// Uji: baris yang sudah sesuai → SUDAH SESUAI (dilewati), sebagian brand sudah sesuai → hanya sisanya diproses.
class AppError extends Exception {}
function fail_($m): never { throw new AppError($m); }
function text_($v) { return trim((string) ($v ?? '')); } function js_upper($s) { return strtoupper((string) $s); }
function js_or($a, $b) { return ($a === null || $a === '') ? $b : $a; } function truthy($v) { return (bool) $v; }
function js_every($a, $f) { foreach ($a as $x) if (!$f($x)) return false; return true; } function js_some($a, $f) { foreach ($a as $x) if ($f($x)) return true; return false; }
function jkt_date() { return '2026-12-08'; } function custInduk_($m, $d) { return $d; }
class PortalCore { static function iso($d) { return $d; } static function person($p, $n) { return $p[$n] ?? null; } }
function dbaCanManageNik_() { return true; } function dbaIndex_() { return []; } function dbaPrimaryBrands_() { return ['ITEL', 'REALME', 'SAMSUNG']; }
$OWN = []; $MASTER = [];
function dealerBrandOwner_($db, $d, $b, $date, $idx) { global $OWN; $n = $OWN[$d][$b][$date] ?? $OWN[$d][$b]['*'] ?? ''; return ['nik' => $n, 'nama' => $n, 'big' => 'JATIM']; }
function dbaMasterNik_($db, $d) { global $MASTER; return $MASTER[$d] ?? ''; }
function dealerBrandOwnerLabel_($o) { return $o['nik']; }
$src = file_get_contents(__DIR__ . '/../../lib/bulk.php'); preg_match('/function transferRows_.*?\n}\n/s', $src, $m); eval($m[0]);
$db = ['meta' => ['customers' => ['D1' => ['nama' => 'D1'], 'D2' => ['nama' => 'D2']], 'people' => ['RIDHO' => ['sales' => 1, 'wilayah' => 'JATIM'], 'DEBI' => ['sales' => 1, 'wilayah' => 'JATIM']]]];
$ok = 0; $bad = 0; $t = function ($n, $c) use (&$ok, &$bad) { if ($c) $ok++; else { $bad++; echo "FAIL $n\n"; } };
$row = fn($d, $b, $n, $dt = '2026-12-01') => ['KODE CUSTOMER' => $d, 'BRAND' => $b, 'NEW_SALES_NIK' => $n, 'EFFECTIVE_DATE' => $dt];
// D1 REALME sudah RIDHO → sudah sesuai
$OWN['D1']['REALME']['*'] = 'RIDHO'; $OWN['D1']['ITEL']['*'] = 'OLD'; $OWN['D1']['SAMSUNG']['*'] = 'RIDHO'; $MASTER['D1'] = 'OLD';
try { transferRows_([$row('D1', 'REALME', 'RIDHO')], $db, []); $t('sesuai', false); } catch (AppError $e) { $t('sesuai', str_starts_with($e->getMessage(), 'SUDAH SESUAI')); }
// Sudah dipindah hari ini (masa depan relatif EFFECTIVE_DATE): pemilik 12-01 OLD, hari ini RIDHO → sesuai
$OWN['D2']['ITEL']['2026-12-01'] = 'OLD'; $OWN['D2']['ITEL']['2026-12-08'] = 'RIDHO'; $MASTER['D2'] = 'OLD';
try { transferRows_([$row('D2', 'ITEL', 'RIDHO')], $db, []); $t('sesuai hari ini', false); } catch (AppError $e) { $t('sesuai hari ini', str_starts_with($e->getMessage(), 'SUDAH SESUAI')); }
// ALL: hanya ITEL yang diproses
$r = transferRows_([$row('D1', 'ALL', 'RIDHO')], $db, []); $t('ALL sisa ITEL', $r[0]['brands'] === ['ITEL']);
// Pindah beneran
$r = transferRows_([$row('D1', 'ITEL', 'DEBI')], $db, []); $t('pindah biasa', $r[0]['brands'] === ['ITEL'] && $r[0]['newNik'] === 'DEBI');
// ALL, semua brand sudah RIDHO tapi default OLD → hanya default
$OWN['D1']['ITEL']['*'] = 'RIDHO'; $r = transferRows_([$row('D1', 'ALL', 'RIDHO')], $db, []); $t('ALL default saja', $r[0]['brands'] === []);
// ALL, semua sesuai termasuk default → SUDAH SESUAI
$MASTER['D1'] = 'RIDHO'; try { transferRows_([$row('D1', 'ALL', 'RIDHO')], $db, []); $t('ALL sesuai', false); } catch (AppError $e) { $t('ALL sesuai', str_starts_with($e->getMessage(), 'SUDAH SESUAI')); }
// Error beneran tetap ditolak
try { transferRows_([$row('DX', 'ITEL', 'RIDHO')], $db, []); $t('dealer salah', false); } catch (AppError $e) { $t('dealer salah', str_contains($e->getMessage(), 'tidak ditemukan')); }
echo "pass $ok, fail $bad\n";
