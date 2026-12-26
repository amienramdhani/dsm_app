<?php
// Foto Tampilan Beranda & popup hari libur (nama berkas dari isi file, dari storage/tampilan).
$f = (string) ($_GET['f'] ?? '');
if (!preg_match('/^[a-f0-9]{20}\.(jpg|png|webp|gif)$/D', $f, $m)) { http_response_code(404); exit; }
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/lib/data.php';
$p = storage_dir_('tampilan') . '/' . $f;
if (!is_file($p)) { http_response_code(404); exit; }
header('Content-Type: ' . ['jpg' => 'image/jpeg', 'png' => 'image/png', 'webp' => 'image/webp', 'gif' => 'image/gif'][$m[1]]);
header('Content-Length: ' . filesize($p));
header('Cache-Control: public, max-age=31536000, immutable');
header('X-Content-Type-Options: nosniff');
readfile($p);
