<?php
/* 21 Des 2026 (mockup dsm-riwayat-akses-v4): riwayat akses pengguna per hari.
   Akses = membuka DSM (login baru atau sesi lanjut). Dicatat paling sering tiap 10 menit per sesi (ikut DEVICE_TOUCH_MS). */
declare(strict_types=1);

const AKSES_START = '2026-12-21'; // 21 Des 2026: hitungan mulai hari pencatatan akses; log login lama diabaikan
function aksesSchema_(): void {
    static $done = false; if ($done) return; $done = true;
    db_()->exec("CREATE TABLE IF NOT EXISTS dsm_pakai (nik VARCHAR(100) NOT NULL, tgl DATE NOT NULL, menu VARCHAR(40) NOT NULL, tab VARCHAR(60) NOT NULL DEFAULT '', opens INT NOT NULL DEFAULT 0, sec INT NOT NULL DEFAULT 0, aksi INT NOT NULL DEFAULT 0, PRIMARY KEY (nik, tgl, menu, tab)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
    db_()->exec("CREATE TABLE IF NOT EXISTS dsm_pakai_log (id BIGINT NOT NULL AUTO_INCREMENT, nik VARCHAR(100) NOT NULL, tgl DATE NOT NULL, ms BIGINT NOT NULL, menu VARCHAR(40) NOT NULL, tab VARCHAR(60) NOT NULL DEFAULT '', sec INT NOT NULL DEFAULT 0, aksi INT NOT NULL DEFAULT 0, PRIMARY KEY (id), KEY k_nt (nik, tgl)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
    db_()->exec("CREATE TABLE IF NOT EXISTS dsm_akses (nik VARCHAR(100) NOT NULL, tgl DATE NOT NULL, first_ms BIGINT NOT NULL, last_ms BIGINT NOT NULL, hits INT NOT NULL DEFAULT 1, PRIMARY KEY (nik, tgl)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
    db_()->exec("CREATE TABLE IF NOT EXISTS dsm_akses_hide (nik VARCHAR(100) NOT NULL PRIMARY KEY, actor VARCHAR(100) NOT NULL, at DATETIME NOT NULL) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
    // 22 Des 2026: diagnosis - perangkat terakhir & kapan data menu terakhir diterima
    foreach (['ua VARCHAR(200) NULL', 'pk_ms BIGINT NULL', 'pk_err VARCHAR(200) NULL'] as $col) { try { db_()->exec('ALTER TABLE dsm_akses ADD COLUMN ' . $col); } catch (Throwable $e) {} }
}
/** Catat akses (dipanggil dari login & sesi berjalan). Tidak boleh menggagalkan request. */
function aksesTouch_(string $nik): void {
    if ($nik === '') return;
    try { aksesSchema_(); $now = now_ms();
        $ua = mb_substr((string) ($_SERVER['HTTP_USER_AGENT'] ?? ''), 0, 200); db_()->prepare('INSERT INTO dsm_akses (nik,tgl,first_ms,last_ms,hits,ua) VALUES (?,?,?,?,1,?) ON DUPLICATE KEY UPDATE last_ms=GREATEST(last_ms,VALUES(last_ms)), hits=hits+1, ua=VALUES(ua)')->execute([$nik, jkt_date('Y-m-d'), $now, $now, $ua]);
    } catch (Throwable $e) { error_log('[dsm] akses gagal: ' . $e->getMessage()); }
}
/** Untuk permintaan yang dilayani cache: tulis hanya bila akses terakhir hari ini > 10 menit lalu. */
function aksesHit_(string $nik): void {
    if ($nik === '') return;
    try { aksesSchema_(); $q = db_()->prepare('SELECT last_ms FROM dsm_akses WHERE nik=? AND tgl=?'); $q->execute([$nik, jkt_date('Y-m-d')]); $l = $q->fetchColumn();
        if ($l === false || now_ms() - (int) $l > 600000) aksesTouch_($nik); } catch (Throwable $e) {}
}
const PAKAI_KEEP_DAYS = 7; // rincian menu disimpan 7 hari; urutan per kunjungan hanya hari ini
const PAKAI_MENU = ['BERANDA', 'DEALER', 'BRAND', 'TRANSAKSI', 'TIM', 'KPI', 'ANALISA', 'DOS']; // menu lain digabung LAINNYA di tampilan
/** Kirim dari browser: [{m:menu,t:tab,s:startMs,d:detikAktif,a:aksi,o:1 bila baru dibuka}] */
function apiPakaiLog($token, $items = null) {
    if (!is_array($items) || !$items) return true;
    $auth = authSession_($token); $s = $auth['s'];
    if (!empty($s['demoNik']) || !empty($s['warm']) || !empty($s['agent'])) return true;
    $nik = (string) $s['nik']; aksesSchema_(); $pdo = db_(); $today = jkt_date('Y-m-d'); $n = 0;
    if (isset($items['err'])) { try { $pdo->prepare('UPDATE dsm_akses SET pk_err=? WHERE nik=? AND tgl=?')->execute([mb_substr((string) $items['err'], 0, 200), $nik, $today]); } catch (Throwable $e) {} return true; }
    $up = $pdo->prepare('INSERT INTO dsm_pakai (nik,tgl,menu,tab,opens,sec,aksi) VALUES (?,?,?,?,?,?,?) ON DUPLICATE KEY UPDATE opens=opens+VALUES(opens), sec=sec+VALUES(sec), aksi=aksi+VALUES(aksi)');
    $lg = $pdo->prepare('INSERT INTO dsm_pakai_log (nik,tgl,ms,menu,tab,sec,aksi) VALUES (?,?,?,?,?,?,?)');
    foreach (array_slice($items, 0, 60) as $it) { if (!is_array($it)) continue;
        $m = mb_substr(js_upper(trim((string) ($it['m'] ?? ''))), 0, 40); $t = mb_substr(js_upper(trim((string) ($it['t'] ?? ''))), 0, 60); if ($m === '') continue;
        $sec = max(0, min(3600, (int) ($it['d'] ?? 0))); $ak = max(0, min(500, (int) ($it['a'] ?? 0))); $op = !empty($it['o']) ? 1 : 0; $ms = (int) ($it['s'] ?? now_ms());
        if (!$sec && !$op && !$ak) continue;
        $tg = gmdate('Y-m-d', intdiv($ms, 1000) + 25200); if ($tg > $today || $tg < date('Y-m-d', strtotime($today . ' -1 day'))) $tg = $today;
        $up->execute([$nik, $tg, $m, $t, $op, $sec, $ak]); if ($tg === $today) $lg->execute([$nik, $tg, $ms, $m, $t, $sec, $ak]); $n++; }
    try { $now = now_ms(); $pdo->prepare('INSERT INTO dsm_akses (nik,tgl,first_ms,last_ms,hits,pk_ms) VALUES (?,?,?,?,1,?) ON DUPLICATE KEY UPDATE pk_ms=VALUES(pk_ms)')->execute([$nik, $today, $now, $now, $now]); } catch (Throwable $e) {}
    if ($n && random_int(1, 50) === 1) { $pdo->prepare('DELETE FROM dsm_pakai WHERE tgl < ?')->execute([date('Y-m-d', strtotime($today . ' -' . (PAKAI_KEEP_DAYS + 7) . ' day'))]); $pdo->prepare('DELETE FROM dsm_pakai_log WHERE tgl < ?')->execute([$today]); }
    return true;
}
/** RGM ke atas: tim sendiri (rantai ATASAN); Admin & Super Admin: semua. */
function aksesScope_(array $db, $token): array {
    $u = guard_($token, false, false, $db); $role = js_upper((string) ($u['role'] ?? ''));
    if (in_array($role, ['ADMIN', 'SUPER ADMIN'], true)) return [$u, null];
    if (PortalCore::LEVEL[$role] ?? 0) { if ((PortalCore::LEVEL[$role] ?? 0) < 3) fail_('Riwayat akses hanya untuk RGM ke atas.'); } else fail_('Riwayat akses hanya untuk RGM ke atas.');
    $by = []; foreach ($db['meta']['people'] ?? [] as $p) $by[(string) $p['nik']] = $p; $me = (string) $u['nik']; $ok = [];
    foreach ($by as $nik => $p) { $seen = []; $q = $by[(string) ($p['atasan'] ?? '')] ?? null; while ($q && !isset($seen[$q['nik']])) { $seen[$q['nik']] = 1; if ((string) $q['nik'] === $me) { $ok[$nik] = 1; break; } $q = $by[(string) ($q['atasan'] ?? '')] ?? null; } }
    return [$u, $ok];
}
function apiAksesRincian($token, $nik = null) {
    $db = snapshot_(); [, $ok] = aksesScope_($db, $token); $nik = (string) $nik; if ($ok !== null && !isset($ok[$nik])) fail_('Di luar cakupan Anda.');
    aksesSchema_(); $today = jkt_date('Y-m-d'); $from = date('Y-m-d', strtotime($today . ' -' . (PAKAI_KEEP_DAYS - 1) . ' day'));
    $q = db_()->prepare('SELECT tgl, menu, tab, opens, sec, aksi FROM dsm_pakai WHERE nik=? AND tgl>=? ORDER BY tgl, sec DESC'); $q->execute([$nik, $from]);
    $days = []; foreach ($q->fetchAll(PDO::FETCH_NUM) as [$d, $m, $t, $o, $sc, $a]) $days[$d][] = [$m, $t, (int) $o, (int) $sc, (int) $a];
    $q = db_()->prepare('SELECT ms, menu, tab, sec, aksi FROM dsm_pakai_log WHERE nik=? AND tgl=? ORDER BY ms'); $q->execute([$nik, $today]);
    $log = array_map(fn($r) => [(int) $r[0], $r[1], $r[2], (int) $r[3], (int) $r[4]], $q->fetchAll(PDO::FETCH_NUM));
    $q = db_()->prepare('SELECT tgl, last_ms, ua, pk_ms, pk_err FROM dsm_akses WHERE nik=? ORDER BY tgl DESC LIMIT 1'); $q->execute([$nik]); $dg = $q->fetch(PDO::FETCH_ASSOC) ?: null;
    return ['from' => $from, 'today' => $today, 'days' => js_obj($days), 'log' => $log, 'diag' => $dg ? ['tgl' => $dg['tgl'], 'last' => (int) $dg['last_ms'], 'ua' => (string) ($dg['ua'] ?? ''), 'pk' => $dg['pk_ms'] !== null ? (int) $dg['pk_ms'] : null, 'err' => (string) ($dg['pk_err'] ?? '')] : null];
}
/** 23 Des 2026 (Bro Ary): Riwayat Akses hanya menampilkan pengguna yang masih bekerja. Disembunyikan: Admin, VACANT, akun nonaktif, dan Sales yang tidak memegang dealer lagi. */
function aksesTampil_(array $db): callable {
    $off = acctInactive_(); $today = jkt_date('Y-m-d'); $held = [];
    foreach ($db['meta']['customers'] ?? [] as $c) $held[(string) ($c['nik'] ?? '')] = 1;
    $idx = dbaIndex_(); foreach ($idx as $dealer => $byBrand) foreach ($byBrand as $brand => $_) { $a = dbaAt_($idx, (string) $dealer, (string) $brand, $today); if ($a) $held[(string) $a['nik']] = 1; }
    return function (array $p) use ($off, $held): bool {
        $nik = (string) $p['nik']; $role = js_upper((string) ($p['role'] ?? ''));
        if ($nik === '' || in_array($role, ['ADMIN', 'SUPER ADMIN'], true) || isset($off[$nik])) return false;
        if (preg_match('/^VAC/i', $nik) || preg_match('/^VACANT\b/i', trim((string) ($p['nama'] ?? '')))) return false;
        return $role !== 'SALES' || isset($held[$nik]);
    };
}
/** 29 Des 2026 (mockup dsm-riwayat-akses-sembunyikan-v1): orang yang disembunyikan Admin dari RIWAYAT AKSES (mis. sudah resign, akun belum dinonaktifkan).
    Hanya tampilan riwayat akses: akun, login, jualan, dan KPI tidak berubah. */
function aksesHide_(): array { aksesSchema_(); return array_fill_keys(array_map('strval', db_()->query('SELECT nik FROM dsm_akses_hide')->fetchAll(PDO::FETCH_COLUMN)), 1); }
function apiAksesHide($token, $nik = null, $on = null) {
    demoAssertWritable_($token); $db = snapshot_(); $u = adminGuard_($token, $db); $nik = text_($nik); $p = person_($db, $nik); if (!$p) fail_('Pengguna tidak ditemukan.'); aksesSchema_();
    if (truthy($on)) db_()->prepare('INSERT IGNORE INTO dsm_akses_hide (nik,actor,at) VALUES (?,?,?)')->execute([(string) $p['nik'], (string) $u['nik'], jkt_date('Y-m-d H:i:s')]);
    else db_()->prepare('DELETE FROM dsm_akses_hide WHERE nik=?')->execute([(string) $p['nik']]);
    audit_((string) $u['nik'], truthy($on) ? 'AKSES_SEMBUNYIKAN' : 'AKSES_TAMPILKAN', (string) $p['nik'] . ' ' . (string) ($p['nama'] ?? ''));
    return ['hide' => truthy($on)];
}
/** Jumlah pengguna aktif yang tidak membuka DSM >= $n hari (untuk Beranda Admin). null = pencatatan belum sepanjang itu. */
function aksesDiam_(int $n): ?array {
    $today = jkt_date('Y-m-d'); $from = date('Y-m-d', strtotime($today . ' -' . ($n - 1) . ' day'));
    if (strcmp(AKSES_START, $from) > 0) return null;
    aksesSchema_(); $q = db_()->prepare('SELECT DISTINCT nik FROM dsm_akses WHERE tgl >= ?'); $q->execute([$from]); $on = array_flip(array_map('strval', $q->fetchAll(PDO::FETCH_COLUMN)));
    $c = 0; $db = snapshot_(); $show = aksesTampil_($db); $off = aksesHide_();
    foreach ($db['meta']['people'] ?? [] as $p) {
        if (isset($on[(string) $p['nik']]) || isset($off[(string) $p['nik']]) || !$show($p)) continue; $c++;
    }
    return ['n' => $c, 'hari' => $n];
}
function apiAksesRiwayat($token, $days = 14) {
    $db = snapshot_(); [$u, $ok] = aksesScope_($db, $token); aksesSchema_();
    $days = max(7, min(60, (int) $days)); $today = jkt_date('Y-m-d');
    $from = date('Y-m-d', strtotime($today . ' -' . ($days - 1) . ' day')); $list = [];
    for ($t = strtotime($from); count($list) < $days; $t += 86400) $list[] = date('Y-m-d', $t);
    $acc = []; $last = [];
    $q = db_()->prepare('SELECT nik, tgl, last_ms FROM dsm_akses WHERE tgl >= ? AND tgl >= ?'); $q->execute([$from, AKSES_START]);
    foreach ($q->fetchAll(PDO::FETCH_NUM) as [$n, $d, $ms]) { $acc[$n][$d] = 1; if ((int) $ms > ($last[$n] ?? 0)) $last[$n] = (int) $ms; }
    $q = db_()->prepare('SELECT nik, MAX(last_ms) FROM dsm_akses WHERE tgl >= ? GROUP BY nik'); $q->execute([AKSES_START]); foreach ($q->fetchAll(PDO::FETCH_NUM) as [$n, $ms]) if ((int) $ms > ($last[$n] ?? 0)) $last[$n] = (int) $ms;
    $pk = []; $q = db_()->prepare('SELECT nik, tgl, menu, SUM(opens), SUM(sec), SUM(aksi) FROM dsm_pakai WHERE tgl >= ? GROUP BY nik, tgl, menu'); $q->execute([$from]);
    foreach ($q->fetchAll(PDO::FETCH_NUM) as [$n, $d, $m, $o, $sc, $a]) { $pk[$n]['d'][$d] = ($pk[$n]['d'][$d] ?? 0) + (int) $sc; $pk[$n]['m'][$d][$m] = [(int) $o, (int) $sc]; $pk[$n]['a'][$d] = ($pk[$n]['a'][$d] ?? 0) + (int) $a; }
    $ps = db_()->query('SELECT MIN(tgl) FROM dsm_pakai')->fetchColumn();
    $people = $db['meta']['people'] ?? []; $by = []; foreach ($people as $p) $by[(string) $p['nik']] = $p;
    $up = function (string $nik, string $role) use ($by) { $seen = []; $p = $by[$nik] ?? null; while ($p && !isset($seen[$p['nik']])) { $seen[$p['nik']] = 1; if (js_upper((string) ($p['role'] ?? '')) === $role) return $p; $p = $by[(string) ($p['atasan'] ?? '')] ?? null; } return null; };
    $show = aksesTampil_($db); $off = aksesHide_(); $rows = [];
    foreach ($people as $p) { $nik = (string) $p['nik']; $role = js_upper((string) ($p['role'] ?? '')); if (!$show($p)) continue;
        if ($ok !== null && (!isset($ok[$nik]) || isset($off[$nik]))) continue; // selain Admin: yang disembunyikan tidak dikirim sama sekali
        $asm = $up($nik, 'ASM'); $rgm = $up($nik, 'RGM');
        $rows[] = (isset($off[$nik]) ? ['hide' => 1] : []) + ['nik' => $nik, 'nama' => (string) ($p['nama'] ?? $nik), 'role' => $role, 'region' => (string) ($p['wilayah'] ?? ''), 'sub' => (string) js_or($p['portfolio'] ?? null, js_or($p['region'] ?? null, '')),
            'asm' => $asm ? (string) $asm['nama'] : '', 'atasan' => (string) (($by[(string) ($p['atasan'] ?? '')]['nama'] ?? '') ?: ''), 'rgm' => $rgm ? (string) $rgm['nama'] : '',
            'd' => array_map(fn($d) => isset($acc[$nik][$d]) ? 1 : 0, $list), 'last' => $last[$nik] ?? null,
            'sec' => array_map(fn($d) => (int) ($pk[$nik]['d'][$d] ?? 0), $list), 'menu' => js_obj($pk[$nik]['m'] ?? []), 'aksi' => js_obj($pk[$nik]['a'] ?? [])]; }
    return ['days' => $list, 'start' => AKSES_START, 'pakaiStart' => $ps ?: null, 'menus' => PAKAI_MENU, 'scope' => $ok === null ? 'ALL' : 'TEAM', 'canHide' => $ok === null && empty(authSession_($token)['s']['demoNik']), 'me' => (string) $u['nama'], 'rows' => $rows];
}
