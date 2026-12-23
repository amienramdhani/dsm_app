<?php
foreach (['core', 'domain', 'state', 'reporting', 'incentive', 'kpi', 'auth', 'actions'] as $f) require_once __DIR__ . "/$f.php";
function headerAman($html = false) {
  header('Cache-Control: no-store, private'); header('X-Content-Type-Options: nosniff'); header('Referrer-Policy: no-referrer'); header('X-Robots-Tag: noindex, nofollow'); header('X-Frame-Options: SAMEORIGIN');
  if ($html) header("Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self'; frame-src 'self' blob:; frame-ancestors 'self'; base-uri 'none'; form-action 'self'");
}
/* tolak permintaan dari situs lain */
function dariSini() { $s = $_SERVER['HTTP_SEC_FETCH_SITE'] ?? ''; if ($s !== '' && $s !== 'same-origin') return false; $o = $_SERVER['HTTP_ORIGIN'] ?? ''; if ($o !== '' && $o !== 'null') { $h = parse_url($o, PHP_URL_HOST); $p = parse_url($o, PHP_URL_PORT); if (strcasecmp($h . ($p ? ':' . $p : ''), $_SERVER['HTTP_HOST'] ?? '') !== 0) return false; } elseif ($o === 'null') return false; return true; }
function aset($f) { return 'assets/' . $f . '?v=' . substr(md5_file(dirname(__DIR__) . '/assets/' . $f), 0, 8); }
function h($s) { return htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8'); }
