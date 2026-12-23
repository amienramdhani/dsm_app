<?php
/* Satu pintu untuk semua aksi. POST JSON {"a":"nama.aksi","p":{...}} */
require __DIR__ . '/lib/boot.php';
headerAman(); header('Content-Type: application/json; charset=utf-8');
$out = null;
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST' || ($_SERVER['HTTP_X_KPI'] ?? '') !== '1' || !dariSini()) { http_response_code(403); $out = ['ok' => false, 'error' => 'Permintaan ditolak.', 'code' => 'FORBID']; }
else {
  $b = json_decode(file_get_contents('php://input'), true);
  if (!is_array($b)) $out = ['ok' => false, 'error' => 'Data terlalu besar atau rusak. Batas kiriman server: ' . ini_get('post_max_size') . '.', 'code' => 'ERR'];
  else {
    $a = is_string($b['a'] ?? null) ? $b['a'] : ''; $p = is_array($b['p'] ?? null) ? $b['p'] : []; $pra = ['masuk.nama' => 'masukNama', 'masuk.link' => 'masukLink', 'masuk.pin' => 'masukPin', 'masuk.pulih' => 'masukPulih'];
    if (isset($pra[$a])) { try { $out = ['ok' => true, 'data' => $pra[$a]($p)]; } catch (KpiError $e) { $out = ['ok' => false, 'error' => $e->getMessage(), 'code' => $e->kode]; } catch (Throwable $e) { error_log('kpidata ' . $a . ': ' . $e->getMessage()); $out = ['ok' => false, 'error' => 'Terjadi kesalahan di server. Coba lagi.', 'code' => 'SERVER']; } }
    else { $out = jalankan('penggunaSesi', $a, $p); if ($a === 'me.logout') taruhCookie('kpi_s', '', true); }
  }
}
echo js($out);
