<?php
require __DIR__ . '/lib/boot.php';
headerAman(true);
try { $u = penggunaSesi(true); $init = $u ? loadAll($u) : null; if ($u) cadangan(); }
catch (Throwable $e) { error_log('kpidata index: ' . $e->getMessage()); $galat = $e instanceof KpiError ? $e->getMessage() : 'Aplikasi belum siap.'; http_response_code(500); require __DIR__ . '/lib/v_masuk.php'; exit; }
if (!$u) { require __DIR__ . '/lib/v_masuk.php'; exit; }
?><!doctype html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#f4f6fb"><title>KPI Monitor</title>
<link rel="icon" href="<?= aset('ikon.svg') ?>" type="image/svg+xml"><link rel="stylesheet" href="<?= aset('app.css') ?>"></head>
<body class="pv2">
<div class="app">
<aside class="side"><div class="brand"><div class="logo"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity=".25"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg></div><div><b>KPI Monitor</b><small>KPI per bulan</small></div></div><nav id="nav"></nav><div class="side-foot" id="who"></div></aside>
<main class="main">
<div class="top"><div><h1 id="ttl">KPI Monitor</h1><div class="sub" id="sub"></div></div>
<div class="ctl"><div id="month"></div><button type="button" class="ak4" data-act="akun" aria-label="Akun dan logout"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg></button></div></div>
<div id="view"></div>
</main></div>
<div class="mnav" id="mnav"></div><div id="mmore"></div><div id="mm"></div><div id="cf"></div><div class="toast" id="toast" role="status"></div><div id="ld" aria-live="polite"><i></i><div class="pill"><span class="sp"></span><b>Memuat data…</b></div></div>
<script type="application/json" id="init"><?= str_replace(['<', "\u{2028}", "\u{2029}"], ['\u003c', '\u2028', '\u2029'], js($init)) ?></script>
<script src="<?= aset('domain.js') ?>"></script><script src="<?= aset('app.js') ?>"></script>
</body></html>
