<?php
/**
 * Wilayah tambahan per orang (keputusan Bro Ary 2026-11-28, mockup doc/mockup/2026-11-28/dsm-wilayah-tambahan.html).
 *
 * Satu Sales/ASM boleh memegang region lain selain wilayah utamanya. Efek (tahap 1):
 *   - penjualannya di region tambahan TIDAK dihitung "dijual sales luar area" (chip kartu Big Region jadi biru "wilayah tambahan").
 * Tidak mengubah: wilayah utama, atasan, kepemilikan dealer-brand, KPI (tetap ikut pemilik dealer), target.
 * Dikelola Admin dan Super Admin, wajib tanggal berlaku + alasan, ada riwayat (baris tidak dihapus).
 */

function xrSchema_(): void {
    static $done = false; if ($done) return;
    db_()->exec("CREATE TABLE IF NOT EXISTS dsm_extra_region (id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY, nik VARCHAR(100) NOT NULL, region VARCHAR(120) NOT NULL, date_from CHAR(10) NOT NULL, date_to CHAR(10) NOT NULL DEFAULT '', reason VARCHAR(500) NOT NULL DEFAULT '', actor VARCHAR(100) NOT NULL DEFAULT '', created_at VARCHAR(40) NOT NULL DEFAULT '', ended_by VARCHAR(100) NOT NULL DEFAULT '', ended_at VARCHAR(40) NOT NULL DEFAULT '', active TINYINT NOT NULL DEFAULT 1, KEY idx_xr_nik(nik)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
    $done = true;
}

/** Baris aktif (cache per request). */
function xrRows_(bool $reset = false): array {
    static $cache = null; if ($reset) $cache = null;
    if ($cache !== null) return $cache;
    try { xrSchema_(); $cache = db_()->query('SELECT id, nik, region, date_from, date_to FROM dsm_extra_region WHERE active = 1')->fetchAll(PDO::FETCH_ASSOC); }
    catch (Throwable $e) { $cache = []; }
    return $cache;
}

/** Apakah $nik memegang Big Region $big sebagai wilayah tambahan pada tanggal $date (YYYY-MM-DD; kosong = hari ini). date_to eksklusif. */
function xrHas_(string $nik, string $big, string $date = ''): bool {
    if ($nik === '' || $big === '') return false;
    $d = $date !== '' ? substr($date, 0, 10) : jkt_date('Y-m-d');
    foreach (xrRows_() as $r) if ($r['nik'] === $nik && $r['region'] === $big && $r['date_from'] <= $d && ($r['date_to'] === '' || $d < $r['date_to'])) return true;
    return false;
}

function xrGuard_($token, ?array $db = null): array {
    $db = $db ?: snapshot_(); $u = guard_($token, true, false, $db);
    if (!in_array($u['role'] ?? '', ['ADMIN', 'SUPER ADMIN'], true)) fail_('Khusus Admin dan Super Admin.');
    return $u;
}

function apiExtraRegionBoot($token) {
    $db = snapshot_(); $u = xrGuard_($token, $db); $meta = $db['meta']; xrSchema_();
    $rows = db_()->query('SELECT * FROM dsm_extra_region ORDER BY id DESC LIMIT 500')->fetchAll(PDO::FETCH_ASSOC);
    $name = function ($nik) use ($meta) { $p = PortalCore::person($meta['people'] ?? [], (string) $nik); return $p ? text_($p['nama'] ?? '') : (string) $nik; };
    $cand = [];
    foreach ($meta['people'] as $p) {
        if (!in_array($p['role'] ?? '', ['SALES', 'ASM'], true)) continue;
        $cand[] = ['nik' => (string) $p['nik'], 'nama' => text_($p['nama'] ?? ''), 'role' => text_($p['role'] ?? ''), 'wilayah' => text_($p['wilayah'] ?? '')];
    }
    usort($cand, fn($a, $b) => strcmp($a['nama'], $b['nama']));
    $out = array_map(fn($r) => ['id' => (int) $r['id'], 'nik' => $r['nik'], 'nama' => $name($r['nik']), 'region' => $r['region'], 'from' => $r['date_from'], 'to' => $r['date_to'],
        'reason' => $r['reason'], 'actor' => $name($r['actor']), 'at' => $r['created_at'], 'endedBy' => $r['ended_by'] !== '' ? $name($r['ended_by']) : '', 'endedAt' => $r['ended_at'], 'active' => (int) $r['active'] === 1], $rows);
    return ['rows' => $out, 'candidates' => $cand, 'regions' => array_values(RegionCore::regions($meta)), 'today' => jkt_date('Y-m-d')];
}

function apiExtraRegionSave($token, $input = null) {
    demoAssertWritable_($token); $input = is_array($input) ? $input : [];
    $db = snapshot_(); $u = xrGuard_($token, $db); $meta = $db['meta'];
    $nik = text_($input['nik'] ?? ''); $region = text_($input['region'] ?? ''); $from = text_($input['from'] ?? ''); $reason = text_($input['reason'] ?? '');
    $p = PortalCore::person($meta['people'] ?? [], $nik); if (!$p || !in_array($p['role'] ?? '', ['SALES', 'ASM'], true)) fail_('Pilih Sales atau ASM yang valid.');
    if (!in_array($region, RegionCore::regions($meta), true)) fail_('Pilih region yang valid.');
    if ($region === text_($p['wilayah'] ?? '')) fail_('Region ini sudah wilayah utama orang tersebut.');
    if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $from)) fail_('Tanggal berlaku tidak valid.');
    if (mb_strlen($reason) < 5) fail_('Isi alasan minimal 5 karakter.');
    return with_lock_named_('dsm_xr', function () use ($u, $nik, $region, $from, $reason) {
        xrSchema_();
        $s = db_()->prepare("SELECT id FROM dsm_extra_region WHERE active = 1 AND nik = ? AND region = ? AND (date_to = '' OR date_to > ?)"); $s->execute([$nik, $region, $from]);
        if ($s->fetch()) fail_('Orang ini sudah memegang region tersebut pada tanggal itu.');
        db_()->prepare('INSERT INTO dsm_extra_region (nik, region, date_from, reason, actor, created_at, active) VALUES (?,?,?,?,?,?,1)')->execute([$nik, $region, $from, mb_substr($reason, 0, 500), $u['nik'], iso_now()]);
        xrRows_(true); data_rev_bump_('ExtraRegion'); audit_($u['nik'], 'EXTRA_REGION_ADD', $nik . ' ' . $region . ' dari ' . $from . ' · ' . $reason);
        return ['ok' => true];
    });
}

function apiExtraRegionEnd($token, $id = null, $to = null) {
    demoAssertWritable_($token); $u = xrGuard_($token); $id = (int) $id; $to = text_($to ?? '');
    if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $to)) fail_('Tanggal berakhir tidak valid.');
    return with_lock_named_('dsm_xr', function () use ($u, $id, $to) {
        xrSchema_(); $s = db_()->prepare('SELECT * FROM dsm_extra_region WHERE id = ? AND active = 1'); $s->execute([$id]); $r = $s->fetch(PDO::FETCH_ASSOC);
        if (!$r) fail_('Data tidak ditemukan.'); if ($r['date_to'] !== '') fail_('Wilayah tambahan ini sudah berakhir.');
        if ($to <= $r['date_from']) { db_()->prepare('UPDATE dsm_extra_region SET active = 0, ended_by = ?, ended_at = ? WHERE id = ?')->execute([$u['nik'], iso_now(), $id]); }
        else db_()->prepare('UPDATE dsm_extra_region SET date_to = ?, ended_by = ?, ended_at = ? WHERE id = ?')->execute([$to, $u['nik'], iso_now(), $id]);
        xrRows_(true); data_rev_bump_('ExtraRegion'); audit_($u['nik'], 'EXTRA_REGION_END', $r['nik'] . ' ' . $r['region'] . ' s.d. ' . $to);
        return ['ok' => true];
    });
}

/** NIK yang memegang $big sebagai wilayah tambahan pada sebagian bulan $period (YYYY-MM). */
function xrPeopleFor_(string $big, string $period): array {
    $s = $period . '-01'; $e = PortalCore::end($period); $out = [];
    foreach (xrRows_() as $r) if ($r['region'] === $big && $r['date_from'] <= $e && ($r['date_to'] === '' || $r['date_to'] > $s)) $out[$r['nik']] = true;
    return array_keys($out);
}

/** Baris transaksi $nik di bulan $period yang dealernya berlokasi di $big dan tanggalnya dalam masa wilayah tambahan. */
function xrRowsIn_(array $source, string $period, string $nik, string $big, $cut = null): array {
    $v = coverageView_($source, $period, [$nik], 'ST', null); $out = [];
    foreach (PortalCore::slice($v, $period, [$nik], $cut) as $r) {
        if (!xrHas_($nik, $big, (string) ($r['date'] ?? ''))) continue;
        try { $lb = js_str(RegionCore::route($v, ['customer' => (string) $r['customer'], 'date' => (string) ($r['date'] ?? ''), 'nik' => $nik], 'ST')); } catch (Throwable $e) { continue; }
        if ($lb === $big) $out[] = $r;
    }
    return [$out, $v];
}
