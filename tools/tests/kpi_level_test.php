<?php
/** Uji KPI per level (Sales / ASM) dengan data buatan tanpa database. Jalankan: php tools/tests/kpi_level_test.php */
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }
$root = dirname(__DIR__, 2);
define('DSM_STORAGE', sys_get_temp_dir() . '/dsm_kl_test');
require_once $root . '/lib/common.php'; require_once $root . '/lib/core.php';
$pass = 0; $fail = 0;
function t($n, $f) { global $pass, $fail; try { $f(); $pass++; echo "  ✓ $n\n"; } catch (Throwable $e) { $fail++; echo "  ✗ $n — " . $e->getMessage() . "\n"; } }
function eq($a, $b, $m = '') { if ($a !== $b) throw new Exception($m . ' expected ' . json_encode($b) . ' got ' . json_encode($a)); }
$P = '2026-12';
$pol = fn($lv, $g, $m, $w) => ['level' => $lv, 'period' => $P, 'region' => 'JAWA BARAT', 'group' => $g, 'metric' => $m, 'brand' => 'ALL', 'weight' => $w, 'cap' => 120, 'indicator' => '', 'label' => '', 'types' => [], 'minDA' => 2, 'minNOO' => 1, 'must' => [], 'perProm' => 0];
$people = [
  ['nik' => 'S1', 'nama' => 'S1', 'role' => 'SALES', 'sales' => true, 'wilayah' => 'JAWA BARAT', 'portfolio' => 'BIG BANDUNG', 'atasan' => 'A1'],
  ['nik' => 'A1', 'nama' => 'A1', 'role' => 'ASM', 'sales' => false, 'wilayah' => 'JAWA BARAT', 'portfolio' => 'BIG BANDUNG'],
];
$mk = function (array $asm) use ($pol, $people, $P) {
    return ['meta' => ['people' => $people, 'targets' => [], 'rgmPolicies' => [],
        'policies' => [$pol('SALES', 'UTAMA', 'QTY', 50), $pol('SALES', 'UTAMA', 'MOD', 25), $pol('SALES', 'UTAMA', 'RECOVERY', 25)],
        'asmPolicies' => $asm], 'cubes' => [], 'coverage' => [$P => ['cutoff' => '2026-12-07']], 'periods' => [$P]];
};
$labels = fn($k) => array_map(fn($i) => $i['metric'] . ':' . $i['weight'], array_merge(...array_map(fn($g) => $g['indicators'], $k['groups'])));
$asmSet = [$pol('ASM', 'UTAMA', 'QTY', 50), $pol('ASM', 'UTAMA', 'ACTIVATION', 30), $pol('ASM', 'UTAMA', 'REACTIVATION', 20)];
t('Sales memakai set Sales', function () use ($mk, $asmSet, $P, $people, $labels) {
    $k = PortalCore::kpi($mk($asmSet), $P, ['S1'], 'JAWA BARAT', $people[0]); eq($labels($k), ['QTY:50', 'MOD:25', 'RECOVERY:25']);
});
t('ASM dengan set ASM memakai set ASM (bobot beda)', function () use ($mk, $asmSet, $P, $people, $labels) {
    $k = PortalCore::kpi($mk($asmSet), $P, ['S1'], 'JAWA BARAT', $people[1]); eq($labels($k), ['QTY:50', 'ACTIVATION:30', 'REACTIVATION:20']);
});
t('ASM tanpa set ASM ikut set Sales', function () use ($mk, $P, $people, $labels) {
    $k = PortalCore::kpi($mk([]), $P, ['S1'], 'JAWA BARAT', $people[1]); eq($labels($k), ['QTY:50', 'MOD:25', 'RECOVERY:25']);
});
t('ASM tanpa owner (tanpa jabatan) tetap set Sales', function () use ($mk, $asmSet, $P, $labels) {
    $k = PortalCore::kpi($mk($asmSet), $P, ['S1'], 'JAWA BARAT'); eq($labels($k), ['QTY:50', 'MOD:25', 'RECOVERY:25']);
});
t('ASM acting (hanya dirinya sendiri) memakai set Sales', function () use ($mk, $asmSet, $P, $people, $labels) {
    $k = PortalCore::kpi($mk($asmSet), $P, ['A1'], 'JAWA BARAT', $people[1]); eq($labels($k), ['QTY:50', 'MOD:25', 'RECOVERY:25']);
});
t('RGM merangkap sales: baris sales (hanya dirinya) memakai set Sales, bukan KPI RGM', function () use ($mk, $asmSet, $P, $labels, $pol) {
    $r = ['nik' => 'R1', 'nama' => 'R1', 'role' => 'RGM', 'sales' => true, 'wilayah' => 'JAWA BARAT', 'portfolio' => 'BIG BANDUNG'];
    $db = $mk($asmSet); $db['meta']['people'][] = $r; $db['meta']['rgmPolicies'] = [['nik' => 'R1'] + $pol('RGM', 'KPI RGM', 'QTY', 100)];
    $k = PortalCore::kpi($db, $P, ['R1'], 'JAWA BARAT', $r); eq($labels($k), ['QTY:50', 'MOD:25', 'RECOVERY:25']);
    $k2 = PortalCore::kpi($db, $P, ['R1', 'S1'], 'JAWA BARAT', $r); eq(empty($k2['rgm']), false, 'tim RGM tetap KPI RGM');
});
t('Cara penilaian ASM: KPI SALES mengalahkan set ASM, mulai bulan itu dan terbawa, bulan sebelumnya tetap', function () use ($mk, $asmSet, $P, $people, $labels) {
    $S = ['QTY:50', 'MOD:25', 'RECOVERY:25']; $A = ['QTY:50', 'ACTIVATION:30', 'REACTIVATION:20'];
    $go = function (array $sets) use ($mk, $asmSet, $P, $people) { $db = $mk($asmSet); $db['meta']['asmSets'] = $sets; return PortalCore::kpi($db, $P, ['A1', 'S1'], 'JAWA BARAT', $people[1], 'ASM'); };
    $r = fn($f, $s) => ['from' => $f, 'nik' => 'A1', 'set' => $s];
    $k = $go([$r('2026-12', 'SALES')]); eq($labels($k), $S); eq($k['kpiSet'], 'SALES');
    eq($labels($go([$r('2026-10', 'SALES')])), $S, 'terbawa'); eq($labels($go([$r('2027-01', 'SALES')])), $A, 'bulan sebelum mulai');
    eq($labels($go([$r('2026-12', 'ASM'), $r('2026-10', 'SALES')])), $A, 'pilihan terbaru menang');
});
t('ASM tanpa tim: bawaan set Sales, KPI ASM bila dipilih; baris sales miliknya tetap set Sales', function () use ($mk, $asmSet, $P, $people, $labels) {
    $db = $mk($asmSet); $S = ['QTY:50', 'MOD:25', 'RECOVERY:25'];
    eq($labels(PortalCore::kpi($db, $P, ['A1'], 'JAWA BARAT', $people[1], 'ASM')), $S);
    $db['meta']['asmSets'] = [['from' => $P, 'nik' => 'A1', 'set' => 'ASM']];
    eq($labels(PortalCore::kpi($db, $P, ['A1'], 'JAWA BARAT', $people[1], 'ASM')), ['QTY:50', 'ACTIVATION:30', 'REACTIVATION:20']);
    eq($labels(PortalCore::kpi($db, $P, ['A1'], 'JAWA BARAT', $people[1])), $S, 'baris sales');
});
echo "\n$pass lulus, $fail gagal\n"; exit($fail ? 1 : 0);
