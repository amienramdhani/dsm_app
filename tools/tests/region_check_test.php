<?php
/** Uji Cek Region Dealer dengan data buatan, tanpa database. Jalankan: php tools/tests/region_check_test.php */
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }
$root = dirname(__DIR__, 2);
define('DSM_STORAGE', sys_get_temp_dir() . '/dsm_rc_test');
/* lib disalin ke folder sementara supaya snapshot_() bisa diganti data uji tanpa DB */
$tmp = sys_get_temp_dir() . '/dsm_rc_' . getmypid(); @mkdir("$tmp/lib", 0775, true); copy("$root/config.php", "$tmp/config.php");
foreach (glob("$root/lib/*.php") as $f) copy($f, "$tmp/lib/" . basename($f));
$rw = function (string $file, string $fn, string $body) {
    $s = file_get_contents($file); $i = strpos($s, "function $fn("); if ($i === false) die("tidak ada $fn\n");
    $b = strpos($s, '{', $i); $d = 0; for ($j = $b; $j < strlen($s); $j++) { if ($s[$j] === '{') $d++; elseif ($s[$j] === '}') { $d--; if ($d === 0) break; } }
    file_put_contents($file, substr($s, 0, $b) . '{' . $body . '}' . substr($s, $j + 1));
};
$rw("$tmp/lib/data.php", 'snapshot_', 'global $DB; return $DB;');
require_once "$tmp/lib/common.php"; require_once "$tmp/lib/core.php"; require_once "$tmp/lib/region.php";
function adminGuard_($t, $db = null) { global $ROLE; return ['role' => $ROLE, 'nik' => 'X']; }
function mcGrid_() { global $GRID; return ['heads' => [], 'rows' => $GRID]; }
function mcUniq_($r) { return $r['KODE_UNIQ'] ?? $r['KODE CUSTOMER']; }
function dealerClosed_() { global $CLOSED; return $CLOSED; }
function xrRows_() { global $XR; return $XR; }
if (!function_exists('custInduk_')) { function custInduk_($m, $c) { return text_($c); } }
if (!function_exists('jkt_date')) { function jkt_date($f) { return '2026-12-08'; } }
require_once "$tmp/lib/region_check.php";
$pass = 0; $fail = 0;
function t($n, $f) { global $pass, $fail; try { $f(); $pass++; echo "  ✓ $n\n"; } catch (Throwable $e) { $fail++; echo "  ✗ $n — " . $e->getMessage() . "\n"; } }
function eq($a, $b, $m = '') { if ($a !== $b) throw new Exception($m . ' expected ' . json_encode($b) . ' got ' . json_encode($a)); }
$ROLE = 'SUPER ADMIN'; $CLOSED = ['400001' => '2026-11-01']; $XR = [];
$people = [
 ['nik' => 'H', 'nama' => 'HENDRA', 'role' => 'SALES', 'sales' => true, 'wilayah' => 'SULAWESI SELATAN'],
 ['nik' => 'B', 'nama' => 'BUDI', 'role' => 'SALES', 'sales' => true, 'wilayah' => 'JAWA TENGAH'],
 ['nik' => 'D', 'nama' => 'DIMAS', 'role' => 'SALES', 'sales' => true, 'wilayah' => 'JAWA TIMUR'],
];
$row = fn($k, $nm, $kota, $reg, $sub, $nik) => ['KODE CUSTOMER' => $k, 'KODE_UNIQ' => $k . '-1', 'NAMA INDUK CUSTOMER' => $nm, 'NAMA CUSTOMER' => $nm, 'KOTA' => $kota, 'REGION' => $reg, 'SUB REGION' => $sub, 'NIK SALES' => $nik];
$GRID = [
 $row('319568', 'SINAR JAYA', 'BANJARMASIN', 'KALIMANTAN', 'KALIMANTAN SELATAN', 'H'),
 $row('008338', 'ADELIA', 'PONTIANAK', 'KALIMANTAN', 'KALIMANTAN BARAT', 'B'),
 $row('204771', 'BERKAH', 'SURABAYA', 'JAWA TIMUR', 'JAWA TIMUR 1', 'D'),
 $row('300001', 'OK SBY', 'SURABAYA', 'JAWA TIMUR', 'JAWA TIMUR 2', 'D'),
 $row('300002', 'OK SBY2', 'SURABAYA', 'JAWA TIMUR', 'JAWA TIMUR 2', 'D'),
 $row('300003', 'OK SBY3', 'SURABAYA', 'JAWA TIMUR', 'JAWA TIMUR 2', 'D'),
 $row('300004', 'OK SBY4', 'SURABAYA', 'JAWA TIMUR', 'JAWA TIMUR 2', 'D'),
 $row('300005', 'OK SBY5', 'SURABAYA', 'JAWA TIMUR', 'JAWA TIMUR 2', 'D'),
 $row('400001', 'TUTUP', 'BANJARMASIN', 'KALIMANTAN', 'KALIMANTAN SELATAN', 'H'),
];
$DB = ['meta' => ['people' => $people, 'regionList' => ['KALIMANTAN', 'JAWA TENGAH', 'JAWA TIMUR', 'SULAWESI SELATAN'], 'dealerRegions' => [], 'customers' => []],
  'routing' => ['customers' => ['319568' => 'KALIMANTAN', '008338' => 'JAWA TENGAH', '204771' => 'JAWA TIMUR', '300001' => 'JAWA TIMUR', '300002' => 'JAWA TIMUR', '300003' => 'JAWA TIMUR', '300004' => 'JAWA TIMUR', '300005' => 'JAWA TIMUR', '400001' => 'KALIMANTAN'], 'sales' => []]];
$res = apiRegionCheckList('t'); $by = []; foreach ($res['rows'] as $r) $by[$r['kode']] = $r;
t('Sinar Jaya: default di luar region sales, saran ganti sales', function () use ($by) { eq($by['319568']['tags'], ['DEFAULT_LUAR_SALES']); eq($by['319568']['kind'], 'sales'); eq($by['319568']['to'], 'KALIMANTAN'); eq($by['319568']['red'], true); });
t('Adelia: master beda default, saran koreksi default ke KALIMANTAN', function () use ($by) { eq($by['008338']['tags'], ['MASTER_BEDA']); eq($by['008338']['kind'], 'koreksi'); eq($by['008338']['to'], 'KALIMANTAN'); eq($by['008338']['saran'], 'Koreksi default ke KALIMANTAN'); });
t('Berkah: hanya dugaan kota (kuning), saran cek dulu', function () use ($by) { eq($by['204771']['tags'], ['DUGAAN_KOTA']); eq($by['204771']['red'], false); eq($by['204771']['saran'], 'Cek dulu (biasanya JAWA TIMUR 2)'); });
t('Dealer tutup tidak ikut; dealer sehat tidak muncul', function () use ($by) { eq(isset($by['400001']), false); eq(isset($by['300001']), false); });
t('Hitungan', function () use ($res) { eq($res['count']['all'], 3); eq($res['count']['master'], 1); eq($res['count']['luar'], 1); eq($res['count']['kota'], 1); eq($res['count']['diperiksa'], 8); });
t('Urutan: merah dulu', function () use ($res) { eq($res['rows'][2]['kode'], '204771'); });
t('Wilayah tambahan menghilangkan flag sales', function () use (&$XR, $DB) { $XR = [['id' => 1, 'nik' => 'H', 'region' => 'KALIMANTAN', 'date_from' => '2026-12-01', 'date_to' => '']]; $r = apiRegionCheckList('t'); $k = array_column($r['rows'], 'kode'); eq(in_array('319568', $k, true), false); });
t('Wilayah tambahan yang sudah berakhir tidak dihitung', function () use (&$XR) { $XR = [['id' => 1, 'nik' => 'H', 'region' => 'KALIMANTAN', 'date_from' => '2026-11-01', 'date_to' => '2026-12-01']]; $r = apiRegionCheckList('t'); eq(in_array('319568', array_column($r['rows'], 'kode'), true), true); });
t('Admin boleh lihat tapi tidak boleh perbaiki', function () use (&$ROLE) { $ROLE = 'ADMIN'; $r = apiRegionCheckList('t'); eq($r['canFix'], false); eq(count($r['rows']) > 0, true); $ROLE = 'SUPER ADMIN'; eq(apiRegionCheckList('t')['canFix'], true); });
echo "\n$pass lulus, $fail gagal\n"; exit($fail ? 1 : 0);
