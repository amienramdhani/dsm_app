<?php
// dbaSet_ mode Alihkan Portofolio: masa depan milik sumber diganti, milik orang lain dipertahankan (assignment baru dipotong).
class AppError extends Exception {} function fail_($m): never { throw new AppError($m); }
function text_($v) { return trim((string) ($v ?? '')); } function js_upper($s) { return strtoupper((string) $s); } function truthy($v) { return (bool) $v; }
function jkt_date() { return '2026-12-09'; } function iso_now() { return 'now'; } function js_or($a,$b){return $a===''||$a===null?$b:$a;}
class PortalCore { static function iso($d) { return $d; } static function person($p, $n) { return $p[$n] ?? null; } }
function dbaPrimaryBrands_() { return ['ITEL']; } function dbaCanManageNik_() { return true; } function dbaCutover_() { return '2026-01-01'; }
function js_sort_default($a) { sort($a); return $a; } function js_keys($a) { return array_keys($a); }
function dbaDayBefore_($d) { return date('Y-m-d', strtotime($d . ' -1 day')); } function dbaDayAfter_($d) { return date('Y-m-d', strtotime($d . ' +1 day')); }
$ROWS = []; function dbaRows_() { global $ROWS; return $ROWS; } function dbaWrite_($r) { global $ROWS; $ROWS = array_values($r); }
$s = file_get_contents(__DIR__ . '/../../lib/dealer_brand.php');
foreach (['dbaIndex_', 'dbaAt_', 'dbaMasterNik_', 'dealerBrandOwner_', 'dbaSet_'] as $f) { preg_match('/function ' . $f . '\(.*?\n}\n/s', $s, $m); eval($m[0]); }
$db = ['meta' => ['customers' => ['D' => ['nik' => 'OLD']], 'people' => ['OLD' => ['sales' => 1], 'VAC' => ['sales' => 1], 'TO' => ['sales' => 1], 'X' => ['sales' => 1]]], 'coverage' => []];
$u = ['role' => 'SUPER ADMIN', 'nik' => 'S']; $row = fn($n, $f, $t = '') => ['dealer' => 'D', 'brand' => 'ITEL', 'nik' => $n, 'from' => $f, 'to' => $t, 'status' => 'ACTIVE', 'note' => '', 'by' => '', 'at' => ''];
$own = fn($d) => dbaAt_(dbaIndex_(), 'D', 'ITEL', $d)['nik'] ?? '-';
$ok = 0; $bad = 0; $t = function ($n, $c) use (&$ok, &$bad) { if ($c) $ok++; else { $bad++; echo "FAIL $n\n"; } };
// 1) VAC masuk 12-04; alih portofolio VAC→TO mulai 12-04 (dari ptAssignDealer_)
$ROWS = [$row('OLD', '2026-01-01', '2026-12-03'), $row('VAC', '2026-12-04')];
dbaSet_($db, $u, 'D', 'ITEL', 'TO', '2026-12-04', 'x', 'PORTFOLIO_TRANSFER', false, ['VAC']);
$t('11-15 tetap OLD', $own('2026-11-15') === 'OLD'); $t('12-05 jadi TO', $own('2026-12-05') === 'TO');
// 2) VAC sejak 11-01, X mulai 12-04 (orang lain) → TO 11-01..12-03, X tetap
$ROWS = [$row('VAC', '2026-11-01'), $row('X', '2026-12-04')]; $ROWS[0]['to'] = '2026-12-03';
dbaSet_($db, $u, 'D', 'ITEL', 'TO', '2026-11-01', 'x', 'PORTFOLIO_TRANSFER', false, ['VAC']);
$t('11-15 TO', $own('2026-11-15') === 'TO'); $t('12-05 tetap X', $own('2026-12-05') === 'X');
// 3) mode lama (tanpa replace) tetap menolak
$ROWS = [$row('VAC', '2026-11-01', '2026-12-03'), $row('X', '2026-12-04')];
try { dbaSet_($db, $u, 'D', 'ITEL', 'TO', '2026-11-01', 'x'); $t('lama menolak', false); } catch (AppError $e) { $t('lama menolak', true); }
// 4) mode transfer Excel (true) → masa depan diganti
$ROWS = [$row('VAC', '2026-11-01', '2026-12-03'), $row('X', '2026-12-04')];
dbaSet_($db, $u, 'D', 'ITEL', 'TO', '2026-11-01', 'x', 'BULK_TRANSFER', false, true); $t('excel: 12-05 TO', $own('2026-12-05') === 'TO');
echo "pass $ok, fail $bad\n";
