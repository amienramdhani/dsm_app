<?php
// Uji per role: ASM, RGM, ADMIN, SUPER ADMIN transfer ke Sales & VACANT di bawahnya (kasus RIPADLI → VACANT-SULSEL).
class AppError extends Exception {}
function fail_($m): never { throw new AppError($m); }
function text_($v) { return trim((string) ($v ?? '')); } function js_upper($s) { return strtoupper((string) $s); }
function js_or($a, $b) { return ($a === null || $a === '') ? $b : $a; } function truthy($v) { return (bool) $v; }
function js_every($a, $f) { foreach ($a as $x) if (!$f($x)) return false; return true; } function js_some($a, $f) { foreach ($a as $x) if ($f($x)) return true; return false; }
function jkt_date() { return '2026-12-08'; } function custInduk_($m, $d) { return $d; }
$PEOPLE = [
 'ASM1' => ['nik' => 'ASM1', 'role' => 'ASM', 'sales' => 0, 'wilayah' => 'SULSEL'],
 'RGM1' => ['nik' => 'RGM1', 'role' => 'RGM', 'sales' => 0, 'wilayah' => 'SULSEL'],
 'RIPADLI' => ['nik' => 'RIPADLI', 'role' => 'SALES', 'sales' => 1, 'wilayah' => 'SULSEL'],
 'VACANT-SULSEL' => ['nik' => 'VACANT-SULSEL', 'role' => 'SALES', 'sales' => 1, 'wilayah' => ''],
 'BUDI' => ['nik' => 'BUDI', 'role' => 'SALES', 'sales' => 1, 'wilayah' => 'SULSEL'],
 'LUAR' => ['nik' => 'LUAR', 'role' => 'SALES', 'sales' => 1, 'wilayah' => 'JATIM'],
];
$SCOPE = ['ASM1' => ['ASM1', 'RIPADLI', 'VACANT-SULSEL', 'BUDI'], 'RGM1' => ['RGM1', 'ASM1', 'RIPADLI', 'VACANT-SULSEL', 'BUDI']];
class PortalCore { static function iso($d) { return $d; } static function person($p, $n) { return $p[$n] ?? null; } static function scope($p, $k) { global $SCOPE; return $SCOPE[$k] ?? [$k]; } }
function dbaIndex_() { return []; } function dbaPrimaryBrands_() { return ['ITEL', 'REALME']; }
function dealerBrandOwner_($db, $d, $b, $date, $idx) { return ['nik' => 'RIPADLI', 'nama' => 'RIPADLI', 'big' => 'SULSEL']; }
function dbaMasterNik_($db, $d) { return 'RIPADLI'; } function dealerBrandOwnerLabel_($o) { return $o['nik']; }
$ex = function ($file, $fn) { $s = file_get_contents(__DIR__ . '/../../lib/' . $file); preg_match('/function ' . $fn . '\(.*?\n}\n/s', $s, $m); if (!$m) die("no $fn\n"); eval($m[0]); };
$s = file_get_contents(__DIR__ . '/../../lib/dealer_brand.php'); preg_match('/function dbaTrust_.*?\nfunction dbaTrusted_[^\n]*\n/s', $s, $m); eval($m[0]);
$ex('dealer_brand.php', 'dbaCanManageNik_'); $ex('publish.php', 'canManageUser_'); $ex('api_dealer_transfer_direct.php', 'dtdPersonOk_'); $ex('bulk.php', 'transferRows_');
$db = ['meta' => ['customers' => ['D1' => ['nama' => 'D1']], 'people' => $PEOPLE]];
$ok = 0; $bad = 0; $t = function ($n, $c) use (&$ok, &$bad) { if ($c) $ok++; else { $bad++; echo "FAIL $n\n"; } };
// alur seperti dtdBuildStage_: dtdPersonOk_ → dbaTrust_ → transferRows_(…, true)
$run = function (array $u, string $dest) use ($db) {
  $GLOBALS['DBA_TRUST'] = []; $GLOBALS['DTD_SCOPE'] = [];
  foreach (['RIPADLI', $dest] as $n) if (!dtdPersonOk_($u, $db, $db['meta']['people'][$n])) return 'TOLAK-SCOPE';
  dbaTrust_(['RIPADLI', $dest]);
  try { $r = transferRows_([['KODE CUSTOMER' => 'D1', 'BRAND' => 'ITEL', 'NEW_SALES_NIK' => $dest, 'EFFECTIVE_DATE' => '2026-12-08']], $db, $u, true); return $r ? 'OK' : 'KOSONG'; }
  catch (AppError $e) { return 'ERR ' . $e->getMessage(); }
};
$ASM = $PEOPLE['ASM1']; $RGM = $PEOPLE['RGM1']; $ADM = ['nik' => 'A', 'role' => 'ADMIN', 'adminRegions' => ['SULSEL']]; $SA = ['nik' => 'S', 'role' => 'SUPER ADMIN'];
foreach (['ASM' => $ASM, 'RGM' => $RGM, 'SUPER ADMIN' => $SA] as $k => $u) {
  $t("$k → VACANT", $run($u, 'VACANT-SULSEL') === 'OK'); $t("$k → BUDI", $run($u, 'BUDI') === 'OK');
}
$t('ADMIN → BUDI', $run($ADM, 'BUDI') === 'OK');
$t('ASM → luar scope ditolak', $run($ASM, 'LUAR') === 'TOLAK-SCOPE');
$t('RGM → luar scope ditolak', $run($RGM, 'LUAR') === 'TOLAK-SCOPE');
// Tanpa perbaikan (tanpa trust) ASM pasti gagal → membuktikan penyebab
$GLOBALS['DBA_TRUST'] = []; try { transferRows_([['KODE CUSTOMER' => 'D1', 'BRAND' => 'ITEL', 'NEW_SALES_NIK' => 'VACANT-SULSEL', 'EFFECTIVE_DATE' => '2026-12-08']], $db, $ASM); $t('bug lama', false); } catch (AppError $e) { $t('bug lama terbukti', str_contains($e->getMessage(), 'di luar kewenangan')); }
// ADMIN menyetujui pengajuan ASM ke VACANT: trust dari pemohon dipasang dulu (alur APPROVE)
$GLOBALS['DBA_TRUST']=[];dbaTrust_(['RIPADLI','VACANT-SULSEL']);$t('ADMIN approve pengajuan ASM → VACANT', dtdPersonOk_($ADM,$db,$PEOPLE['VACANT-SULSEL']) && count(transferRows_([['KODE CUSTOMER'=>'D1','BRAND'=>'ITEL','NEW_SALES_NIK'=>'VACANT-SULSEL','EFFECTIVE_DATE'=>'2026-12-08']],$db,$ADM,true))===1);
echo "ADMIN → VACANT (wilayah kosong): " . $run($ADM, 'VACANT-SULSEL') . "\n";
echo "pass $ok, fail $bad\n";
