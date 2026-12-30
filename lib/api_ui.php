<?php
/**
 * Preferensi tampilan per akun (Paket 3): latar belakang, panel Admin yang disematkan, panel Admin terakhir dibuka.
 * Disimpan di Properties dengan kunci UI_PREF_<NIK>. Tidak menyentuh data penjualan / KPI.
 */
require_once __DIR__ . '/common.php';

/* 30 Des 2026: latar biru tua (biru, petrol, navy, royal) dihapus; pilihan lama yang tidak ada di daftar ini otomatis kembali ke bawaan (abu) */
const UI_BG_OPTIONS = ['abu', 'langit', 'sky', 'tosca'];

function uiPrefDefault_(): array { return ['bg' => 'abu', 'pins' => [], 'recent' => []]; }

function uiPrefsGet_(string $nik): array {
    $raw = json_decode(prop_get_('UI_PREF_' . $nik) ?? '', true);
    return uiPrefClean_(is_array($raw) ? $raw : [], uiPrefDefault_());
}

function uiPrefClean_(array $in, array $base): array {
    $o = $base;
    if (array_key_exists('bg', $in) && in_array((string) $in['bg'], UI_BG_OPTIONS, true)) $o['bg'] = (string) $in['bg'];
    if (array_key_exists('pins', $in) && is_array($in['pins'])) {
        $p = [];
        foreach ($in['pins'] as $x) { $x = trim(mb_substr((string) $x, 0, 80)); if ($x !== '' && !in_array($x, $p, true)) $p[] = $x; if (count($p) >= 12) break; }
        $o['pins'] = $p;
    }
    if (array_key_exists('recent', $in) && is_array($in['recent'])) {
        $r = []; $seen = [];
        foreach ($in['recent'] as $x) {
            if (!is_array($x)) continue; $k = trim(mb_substr((string) ($x['k'] ?? ''), 0, 80)); $t = (int) ($x['t'] ?? 0);
            if ($k === '' || isset($seen[$k]) || $t <= 0) continue; $seen[$k] = 1; $r[] = ['k' => $k, 't' => $t]; if (count($r) >= 6) break;
        }
        $o['recent'] = $r;
    }
    return $o;
}

function apiUiPrefs($token) {
    $u = guard_($token);
    return uiPrefsGet_((string) $u['nik']);
}

/** $patch hanya berisi kunci yang berubah (bg / pins / recent). */
function apiUiPrefSave($token, $patch = null) {
    $u = guard_($token);
    $cur = uiPrefsGet_((string) $u['nik']);
    $next = uiPrefClean_(is_array($patch) ? $patch : [], $cur);
    prop_set_('UI_PREF_' . $u['nik'], json_encode($next, JSON_UNESCAPED_UNICODE));
    return $next;
}

/** Ringkasan halaman depan Admin: backup, kesehatan master, publikasi gagal, pengguna tidak akses. Approval & kelengkapan region sudah ada di browser.
 *  Tiap bagian berdiri sendiri: bila satu gagal dibaca, yang lain tetap tampil. */
function apiAdminHome($token) {
    $u = guard_($token);
    if (!in_array($u['role'], ['ADMIN', 'SUPER ADMIN'], true)) fail_('Khusus Admin.');
    $b = function_exists('backupStatus_') ? backupStatus_() : null;
    $out = ['backup' => $b ? ['ok' => !$b['overdue'], 'time' => $b['last']['WAKTU'] ?? null] : null, 'health' => null, 'publish' => null, 'akses' => null];
    try { // hasil CEK KESEHATAN terakhir (dipakai bila umurnya <= 24 jam)
        $h = json_decode(prop_get_('V6_HEALTH_SUM') ?? '', true);
        if (is_array($h) && (int) ($h['at'] ?? 0) + 86400000 > now_ms()) $out['health'] = ['red' => (int) ($h['red'] ?? 0), 'orange' => (int) ($h['orange'] ?? 0)];
    } catch (Throwable $e) {}
    try { if (function_exists('pqState_')) { $s = pqState_(); if (($s['status'] ?? '') === 'err') $out['publish'] = ['err' => mb_substr((string) ($s['err'] ?? 'lihat Publikasi Data'), 0, 200)]; } } catch (Throwable $e) {}
    try { if (function_exists('aksesDiam_')) $out['akses'] = aksesDiam_(3); } catch (Throwable $e) {}
    // 26 Des 2026: strip kondisi di Beranda Admin (hasil terakhir, berapa pun umurnya)
    try { $h = json_decode(prop_get_('V6_HEALTH_SUM') ?? '', true); if (is_array($h) && !empty($h['at'])) $out['cek'] = ['red' => (int) ($h['red'] ?? 0), 'orange' => (int) ($h['orange'] ?? 0), 'at' => (int) $h['at']]; } catch (Throwable $e) {}
    try { if (function_exists('pqState_')) { $s = pqState_(); $out['pub'] = ['status' => (string) ($s['status'] ?? 'idle'), 'at' => (int) ($s['last'] ?? 0), 'errAt' => (int) ($s['errAt'] ?? 0)]; } } catch (Throwable $e) {}
    return $out;
}

/** Tampilan menu Admin: 'baru' (bawaan) atau 'lama'. Satu pilihan untuk semua Admin, hanya Super Admin yang mengubah. */
function adminTampilan_(): string { return prop_get_('ADMIN_TAMPILAN') === 'lama' ? 'lama' : 'baru'; }
function apiAdminTampilanSave($token, $v = '') {
    $u = guard_($token);
    if ($u['role'] !== 'SUPER ADMIN') fail_('Hanya Super Admin yang bisa mengganti tampilan Admin.');
    if (!in_array($v, ['baru', 'lama'], true)) fail_('Pilihan tampilan tidak dikenal.');
    prop_set_('ADMIN_TAMPILAN', $v); audit_((string) $u['nik'], 'ADMIN_TAMPILAN', $v);
    return ['tampilan' => $v];
}
