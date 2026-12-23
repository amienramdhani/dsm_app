<?php
/* Jembatan tes: menerima perintah JSON per baris dari stdin, menjalankan server kpidata sungguhan. Hanya CLI, memakai folder data sementara (KPIDATA_DIR). */
if (PHP_SAPI !== 'cli' || !getenv('KPIDATA_DIR')) exit(1);
require __DIR__ . '/../../kpidata/lib/boot.php';
while (($l = fgets(STDIN)) !== false) {
  $q = json_decode($l, true); Waktu::$paku = $q['t'] ?? null; $r = null; $err = null; Db::$cache = [];
  try { switch ($q['op']) {
    case 'api': $id = $q['u']; $r = jalankan(function () use ($id) { $u = $id ? Db::get('USERS', $id) : null; return $u && $u['active'] ? $u : null; }, $q['a'], $q['p'] ?? []); break;
    case 'all': $r = Db::all($q['tab']); break; case 'get': $r = Db::get($q['tab'], $q['id']); break; case 'insert': $r = Db::insert($q['tab'], $q['o']); break; case 'update': $r = Db::update($q['tab'], $q['id'], $q['o']); break;
    case 'fn': $r = call_user_func_array($q['f'], $q['p']); break; } } catch (Throwable $e) { $err = $e->getMessage(); }
  echo js(['r' => $r, 'err' => $err]), "\n"; flush();
}
