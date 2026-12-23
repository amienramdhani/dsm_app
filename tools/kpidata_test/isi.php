<?php
/* Isi database sementara dengan data contoh (bukan data asli). Hanya CLI + KPIDATA_DIR. Mencetak akses tiap peran. */
if (PHP_SAPI !== 'cli' || !getenv('KPIDATA_DIR')) exit(1); require __DIR__ . '/../../kpidata/lib/boot.php';
$j = json_decode(file_get_contents(__DIR__ . '/contoh.json'), true);
$o = Db::tx(function () use ($j) {
  foreach ($j['T'] as $t => $R) if (isset(SCHEMA[$t])) foreach ($R as $r) { unset($r['token']); if ($t === 'ATTACHMENTS') { @mkdir(dirname(attPath($r)), 0770, true); file_put_contents(attPath($r), 'contoh isi ' . $r['name']); } Db::insert($t, $r); }
  foreach ($j['CFG'] as $m => $c) cfgTulis(['id' => $m, 'items' => $c['items'], 'pj' => ['t' => $c['pj']['t'] ?? '', 'd' => $c['pj']['d'] ?? ''], 'h' => $c['h']]);
  $o = []; foreach (Db::all('USERS') as $u) { if (pakaiLink($u)) { $k = newToken(); Db::update('USERS', $u['id'], ['linkHash' => sidik($k)]); $o[$u['id']] = ['k' => $k]; } else Db::update('USERS', $u['id'], ($u['role'] === 'admin' ? ['recHash' => sidik($c = newToken())] : []) + ['pinHash' => password_hash('4826', PASSWORD_DEFAULT), 'pinTemp' => $u['name'] === 'Fajar']); if ($u['role'] === 'admin') $o[$u['id']] = ['c' => $c]; } return $o; });
echo json_encode($o);
