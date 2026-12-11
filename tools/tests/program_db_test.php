<?php
/** Uji simpan Program Dealer beberapa periode ke MySQL lokal (DSM_DB_HOST=127.0.0.1). Ditulis 11 Des 2026. */
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }
define('DSM_DB_HOST', '127.0.0.1'); define('DSM_STORAGE', sys_get_temp_dir() . '/dsm_prgdb');
$root = dirname(__DIR__, 2); foreach (['common', 'core', 'sheetio', 'auth', 'bulk', 'schema', 'api_program'] as $f) require_once "$root/lib/$f.php";
dsm_install_schema_(); prgSchema_();
$ok = 0; $bad = 0; $t = function ($n, $c) use (&$ok, &$bad) { if ($c) { $ok++; echo "  ✓ $n\n"; } else { $bad++; echo "  ✗ $n\n"; } };
$db = ['id' => 'x', 'meta' => ['people' => [['nik' => 'S1', 'nama' => 'S1', 'role' => 'SALES', 'wilayah' => 'JAWA TIMUR', 'portfolio' => 'JAWA TIMUR 1']], 'customers' => ['D1' => ['nama' => 'T1', 'nik' => 'S1', 'aliases' => []]], 'products' => []]];
$in = ['nama' => 'UJI MULTI', 'regions' => ['JAWA TIMUR'], 'mode' => 'PICK', 'targets' => [['basis' => 'ST', 'brand' => 'ITEL']],
  'periods' => [['start' => '2026-10-01', 'end' => '2026-10-31'], ['start' => '2026-11-01', 'end' => '2026-11-30'], ['start' => '2026-12-01', 'end' => '2026-12-31']],
  'rule' => ['at' => 'MIN', 'min' => 2, 'per' => 'ALL'], 'dealers' => ['D1' => [['10'], ['12'], ['']]]];
$c = prgClean_($in, $db);
$t('clean: start/end dari periode', $c['start'] === '2026-10-01' && $c['end'] === '2026-12-31' && count($c['periods']) === 3);
$t('clean: nilai per periode', $c['dealers']['D1'][1][0] == 12 && $c['dealers']['D1'][2][0] === null);
$e = null; try { prgClean_(array_merge($in, ['rule' => ['at' => 'MIN', 'min' => 3]]), $db); } catch (Throwable $x) { $e = $x->getMessage(); }
$t('clean: minimal harus < jumlah periode', $e !== null && str_contains($e, 'minimal'));
$e = null; try { prgClean_(array_merge($in, ['periods' => [['start' => '2026-10-01', 'end' => '2026-10-31'], ['start' => '2026-10-15', 'end' => '2026-11-30']]]), $db); } catch (Throwable $x) { $e = $x->getMessage(); }
$t('clean: periode tumpang tindih ditolak', $e !== null);
$pdo = db_(); $pdo->prepare('DELETE FROM dsm_program WHERE id=?')->execute(['PRGTEST']);
$pdo->prepare('INSERT INTO dsm_program (id,nama,start,end,regions,mode,targets,allvals,note,status,actor,created_at,updated_at,periods,rule) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)')->execute(['PRGTEST', $c['nama'], $c['start'], $c['end'], json_encode($c['regions']), 'PICK', json_encode($c['targets']), '[]', '', 'AKTIF', 'X', '', '', json_encode($c['periods']), json_encode($c['rule'])]);
$pdo->prepare('REPLACE INTO dsm_program_dealer (program_id,dealer,vals) VALUES (?,?,?)')->execute(['PRGTEST', 'D1', json_encode($c['dealers']['D1'])]);
$l = prgLoad_('PRGTEST')['PRGTEST'];
$t('load: periode & aturan terbaca', count($l['periods']) === 3 && $l['rule']['at'] === 'MIN' && $l['rule']['min'] === 2 && $l['dealers']['D1'][1][0] == 12);
$t('load: program lama tanpa kolom periode tetap satu periode', (function () use ($pdo) { $pdo->prepare('UPDATE dsm_program SET periods=NULL, rule=NULL WHERE id=?')->execute(['PRGTEST']); $x = prgLoad_('PRGTEST')['PRGTEST']; return $x['periods'] === [] && $x['rule']['at'] === 'ALL'; })());
$pdo->prepare('DELETE FROM dsm_program WHERE id=?')->execute(['PRGTEST']); $pdo->prepare('DELETE FROM dsm_program_dealer WHERE program_id=?')->execute(['PRGTEST']);
echo "\n$ok lulus, $bad gagal\n";
