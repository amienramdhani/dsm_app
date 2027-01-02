<?php
declare(strict_types=1);
/**
 * MENU PER JABATAN (2 Jan 2027, mockup doc/mockup/2027-01-02/dsm-menu-per-jabatan-v2.html).
 * Hanya Super Admin yang mengubah. Yang disimpan = daftar menu yang DISEMBUNYIKAN per jabatan (properti MENU_JABATAN).
 * Setelan ini tidak pernah memperluas akses: batas tiap jabatan tetap di tmMenuDasar (assets/telemarketing/tm.js) dan penjagaan server tiap fungsi.
 */
const MENU_JABATAN = ['SALES', 'ASM', 'RGM', 'HEAD OF SALES', 'MANAGEMENT', 'TELEMARKETING', 'ADMIN'];
const MENU_ATUR = ['customer', 'brand', 'tim', 'kpi', 'analisa', 'transaksi', 'dos', 'program', 'peringkat', 'tmactivity', 'tmorder', 'transfer', 'koreksi', 'targetso', 'ai', 'telegram', 'informasi'];
const MENU_BAWAAN = ['SALES' => ['program']];

function menuGrup_(string $role): string { return in_array($role, ['CHIEF OPERATING OFFICER', 'CHIEF COMMERCIAL OFFICER', 'BOARD OF DIRECTOR'], true) ? 'MANAGEMENT' : $role; }
/** [jabatan => [menu yang disembunyikan]] */
function menuJabatan_(): array {
    static $memo = null; if ($memo !== null) return $memo;
    $x = null; try { $x = json_decode(prop_get_('MENU_JABATAN') ?? '', true); } catch (Throwable $e) {}
    $h = is_array($x) && is_array($x['hide'] ?? null) ? $x['hide'] : MENU_BAWAAN; $o = [];
    foreach (MENU_JABATAN as $r) $o[$r] = array_values(array_intersect(MENU_ATUR, array_map('strval', (array) ($h[$r] ?? []))));
    return $memo = $o;
}
function menuHide_(string $role): array { return menuJabatan_()[menuGrup_($role)] ?? []; }
function menuSuper_($token): array { $u = guard_($token); if ($u['role'] !== 'SUPER ADMIN') fail_('Hanya Super Admin yang bisa mengatur Menu per Jabatan.'); return $u; }
function apiMenuJabatan($token) {
    menuSuper_($token); $n = array_fill_keys(MENU_JABATAN, 0); $off = acctInactive_();
    foreach (snapshot_()['meta']['people'] as $p) { $g = menuGrup_((string) ($p['role'] ?? '')); if (isset($n[$g]) && !isset($off[(string) ($p['nik'] ?? '')]) && !str_starts_with(js_upper(text_($p['nama'] ?? null)), 'VACANT')) $n[$g]++; }
    $x = json_decode(prop_get_('MENU_JABATAN') ?? '', true) ?: [];
    return ['hide' => menuJabatan_(), 'bawaan' => MENU_BAWAAN, 'orang' => $n, 'at' => (int) ($x['at'] ?? 0), 'oleh' => (string) ($x['oleh'] ?? '')];
}
function apiMenuJabatanSave($token, $hide = null) {
    $u = menuSuper_($token); if (!is_array($hide)) fail_('Setelan menu tidak terbaca. Muat ulang halaman lalu coba lagi.');
    $lama = menuJabatan_(); $baru = []; $ubah = [];
    foreach (MENU_JABATAN as $r) {
        $baru[$r] = array_values(array_intersect(MENU_ATUR, array_map('strval', (array) ($hide[$r] ?? []))));
        foreach (array_diff($baru[$r], $lama[$r]) as $m) $ubah[] = $r . ' sembunyikan ' . $m;
        foreach (array_diff($lama[$r], $baru[$r]) as $m) $ubah[] = $r . ' tampilkan ' . $m;
    }
    $at = now_ms(); prop_set_('MENU_JABATAN', json_encode(['hide' => $baru, 'at' => $at, 'oleh' => (string) ($u['nama'] ?? $u['nik'])], JSON_UNESCAPED_UNICODE));
    audit_((string) $u['nik'], 'MENU_JABATAN', mb_substr(implode(', ', $ubah) ?: 'tidak ada perubahan', 0, 900));
    return ['hide' => $baru, 'at' => $at, 'oleh' => (string) ($u['nama'] ?? $u['nik'])];
}
