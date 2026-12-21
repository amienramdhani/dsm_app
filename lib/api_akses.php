<?php
/* 21 Des 2026 (mockup dsm-riwayat-akses-v4): riwayat akses pengguna per hari.
   Akses = membuka DSM (login baru atau sesi lanjut). Dicatat paling sering tiap 10 menit per sesi (ikut DEVICE_TOUCH_MS). */
declare(strict_types=1);

const AKSES_START = '2026-12-21'; // 21 Des 2026: hitungan mulai hari pencatatan akses; log login lama diabaikan
function aksesSchema_(): void {
    static $done = false; if ($done) return; $done = true;
    db_()->exec("CREATE TABLE IF NOT EXISTS dsm_akses (nik VARCHAR(100) NOT NULL, tgl DATE NOT NULL, first_ms BIGINT NOT NULL, last_ms BIGINT NOT NULL, hits INT NOT NULL DEFAULT 1, PRIMARY KEY (nik, tgl)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
}
/** Catat akses (dipanggil dari login & sesi berjalan). Tidak boleh menggagalkan request. */
function aksesTouch_(string $nik): void {
    if ($nik === '') return;
    try { aksesSchema_(); $now = now_ms();
        db_()->prepare('INSERT INTO dsm_akses (nik,tgl,first_ms,last_ms,hits) VALUES (?,?,?,?,1) ON DUPLICATE KEY UPDATE last_ms=GREATEST(last_ms,VALUES(last_ms)), hits=hits+1')->execute([$nik, jkt_date('Y-m-d'), $now, $now]);
    } catch (Throwable $e) { error_log('[dsm] akses gagal: ' . $e->getMessage()); }
}
/** Untuk permintaan yang dilayani cache: tulis hanya bila akses terakhir hari ini > 10 menit lalu. */
function aksesHit_(string $nik): void {
    if ($nik === '') return;
    try { aksesSchema_(); $q = db_()->prepare('SELECT last_ms FROM dsm_akses WHERE nik=? AND tgl=?'); $q->execute([$nik, jkt_date('Y-m-d')]); $l = $q->fetchColumn();
        if ($l === false || now_ms() - (int) $l > 600000) aksesTouch_($nik); } catch (Throwable $e) {}
}
function apiAksesRiwayat($token, $days = 14) {
    $db = snapshot_(); $u = adminGuard_($token, $db); aksesSchema_();
    $days = max(7, min(60, (int) $days)); $today = jkt_date('Y-m-d');
    $from = date('Y-m-d', strtotime($today . ' -' . ($days - 1) . ' day')); $list = [];
    for ($t = strtotime($from); count($list) < $days; $t += 86400) $list[] = date('Y-m-d', $t);
    $acc = []; $last = [];
    $q = db_()->prepare('SELECT nik, tgl, last_ms FROM dsm_akses WHERE tgl >= ? AND tgl >= ?'); $q->execute([$from, AKSES_START]);
    foreach ($q->fetchAll(PDO::FETCH_NUM) as [$n, $d, $ms]) { $acc[$n][$d] = 1; if ((int) $ms > ($last[$n] ?? 0)) $last[$n] = (int) $ms; }
    $q = db_()->prepare('SELECT nik, MAX(last_ms) FROM dsm_akses WHERE tgl >= ? GROUP BY nik'); $q->execute([AKSES_START]); foreach ($q->fetchAll(PDO::FETCH_NUM) as [$n, $ms]) if ((int) $ms > ($last[$n] ?? 0)) $last[$n] = (int) $ms;
    $people = $db['meta']['people'] ?? []; $by = []; foreach ($people as $p) $by[(string) $p['nik']] = $p;
    $up = function (string $nik, string $role) use ($by) { $seen = []; $p = $by[$nik] ?? null; while ($p && !isset($seen[$p['nik']])) { $seen[$p['nik']] = 1; if (js_upper((string) ($p['role'] ?? '')) === $role) return $p; $p = $by[(string) ($p['atasan'] ?? '')] ?? null; } return null; };
    $off = acctInactive_(); $hide = ['ADMIN' => 1, 'SUPER ADMIN' => 1]; $rows = [];
    foreach ($people as $p) { $nik = (string) $p['nik']; $role = js_upper((string) ($p['role'] ?? '')); if (isset($hide[$role]) || $nik === '' || stripos($nik, 'VACANT') !== false) continue;
        $asm = $up($nik, 'ASM'); $rgm = $up($nik, 'RGM');
        $rows[] = ['nik' => $nik, 'nama' => (string) ($p['nama'] ?? $nik), 'role' => $role, 'region' => (string) ($p['wilayah'] ?? ''), 'sub' => (string) js_or($p['portfolio'] ?? null, js_or($p['region'] ?? null, '')),
            'asm' => $asm ? (string) $asm['nama'] : '', 'atasan' => (string) (($by[(string) ($p['atasan'] ?? '')]['nama'] ?? '') ?: ''), 'rgm' => $rgm ? (string) $rgm['nama'] : '', 'off' => isset($off[$nik]),
            'd' => array_map(fn($d) => isset($acc[$nik][$d]) ? 1 : 0, $list), 'last' => $last[$nik] ?? null]; }
    return ['days' => $list, 'start' => AKSES_START, 'rows' => $rows];
}
