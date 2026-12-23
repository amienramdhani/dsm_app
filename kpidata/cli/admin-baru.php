<?php
/* Buat Admin pertama, atau pulihkan akses Admin kalau PIN dan kunci cadangan hilang. Hanya bisa dari terminal.
   Pakai:  php kpidata/cli/admin-baru.php "Nama Admin" [https://alamat/kpidata/] */
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }
require __DIR__ . '/../lib/boot.php';
$n = clean($argv[1] ?? '', 60); $b = rtrim($argv[2] ?? conf('base_url', 'http://localhost/' . basename(dirname(__DIR__, 2)) . '/kpidata/'), '/') . '/';
try {
  $r = Db::tx(function () use ($n) {
    $A = array_values(array_filter(Db::all('USERS'), function ($u) { return $u['role'] === 'admin'; })); $u = null;
    if ($n !== '') foreach ($A as $x) if (mb_strtolower($x['name']) === mb_strtolower($n)) $u = $x;
    if (!$u && $A) { if ($n === '' && count($A) === 1) $u = $A[0]; else fail('Admin yang ada: ' . implode(', ', array_column($A, 'name')) . '. Tulis namanya persis.'); }
    if (!$u) { if ($n === '') fail('Tulis nama Admin, contoh: php kpidata/cli/admin-baru.php "Bro Ary"'); $u = Db::insert('USERS', ['id' => newId('u'), 'name' => $n, 'role' => 'admin', 'active' => true, 'joined' => todayStr(), 'nominal' => true]); }
    return adminBaru($u, 'Lewat perintah server', false) + ['n' => $u['name']];
  });
  /* dijalankan sebagai root di server: kembalikan kepemilikan file supaya PHP web tetap bisa menulis */
  if (function_exists('posix_geteuid') && posix_geteuid() === 0) { $d = dataDir(); $o = fileowner($d); $g = filegroup($d); foreach (array_merge(glob("$d/kpi.db*") ?: [], glob("$d/*", GLOB_ONLYDIR) ?: [], ["$d/.htaccess", "$d/index.html"]) as $f) { @chown($f, $o); @chgrp($f, $g); } if ($o === 0) echo "\nPERHATIAN: folder data milik root. Jalankan: chown -R www-data:www-data " . $d . "\n"; }
  echo "\nAdmin: {$r['n']}\n\nBUKA DI BROWSER:\n{$b}\n\nPIN AWAL (pilih nama {$r['n']}, isi PIN ini, lalu buat PIN sendiri):\n{$r['pin']}\n\nKUNCI CADANGAN (dipakai kalau lupa PIN, simpan di tempat lain, sekali pakai):\n{$b}#c={$r['kunci']}\n\nPIN awal dan kunci cadangan tidak bisa ditampilkan lagi. Kalau alamat depannya beda (misalnya pakai port 8080), ganti saja bagian sebelum tanda #.\n\n";
} catch (Throwable $e) { fwrite(STDERR, 'Gagal: ' . $e->getMessage() . "\n"); exit(1); }
