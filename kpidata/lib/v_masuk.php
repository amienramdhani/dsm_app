<?php
if (!function_exists('h')) exit;
$nama = []; $siap = false;
if (empty($galat)) { try { $nama = masukNama(); foreach (Db::all('USERS') as $x) if ($x['role'] === 'admin') $siap = true; } catch (Throwable $e) { $galat = $e instanceof KpiError ? $e->getMessage() : 'Aplikasi belum siap.'; error_log('kpidata masuk: ' . $e->getMessage()); } }
?><!doctype html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#f4f6fb"><title>Masuk · KPI Monitor</title>
<link rel="icon" href="<?= aset('ikon.svg') ?>" type="image/svg+xml"><link rel="stylesheet" href="<?= aset('app.css') ?>"><link rel="stylesheet" href="<?= aset('masuk.css') ?>"></head>
<body class="mlog"><main class="mk"><div class="mkh"><div class="logo"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity=".25"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg></div><h1>KPI MONITOR</h1></div>
<?php if (!empty($galat)): ?><div class="call w"><b>Aplikasi belum bisa dibuka</b><br><?= h($galat) ?></div><p class="hint">Buka <a href="cek.php">halaman cek</a> untuk melihat bagian yang belum siap.</p>
<?php elseif (!$siap): ?><div class="call w"><b>Belum ada Admin</b><br>Jalankan perintah ini sekali di komputer/server tempat aplikasi dipasang:<br><code>php kpidata/cli/admin-baru.php "Nama Admin"</code></div><p class="hint">Cek kesiapan server di <a href="cek.php">halaman cek</a>.</p>
<?php else: ?><div id="mk"><p class="hint">Memuat…</p></div><?php endif ?></main>
<script type="application/json" id="nama"><?= str_replace('<', '\u003c', js($nama)) ?></script><script src="<?= aset('masuk.js') ?>"></script></body></html>
