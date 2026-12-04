<?php
/**
 * Punishment No Sale (menu TIM, tab PUNISHMENT NO SALE).
 * Aturan (mockup doc/mockup/2026-12-03/dsm-tim-punishment-nosale.html, disetujui 2026-12-03):
 * - Periode 23 s/d 22 bulan berikutnya, diberi nama dari bulan awal (mis. 2026-10 = 23 Okt - 22 Nov).
 * - Sales tidak jualan = ST SEMUA brand device sehari <= 0 (atribusi sales efektif, dsm_attr).
 * - Hari libur (Minggu + master Hari_Libur) dan hari bebas (CUTI/IZIN/SAKIT/KHUSUS dari Admin) dilewati, tidak memutus hitungan.
 * - Dua hari kerja berturut-turut tidak jualan = Rp 25.000 di hari kedua, lalu hitungan mulai dari nol.
 * - Sales VACANT otomatis tidak kena. Hari sebelum transaksi pertama sales itu dan hari setelah data terakhir tidak dihitung.
 * - Admin/Super Admin menandai bebas. Sales melihat semua sales di RGM yang sama, jumlah jualan harian orang lain disembunyikan DI SERVER.
 */
const NS_RATE = 25000;
const NS_JENIS = ['CUTI', 'IZIN', 'SAKIT', 'KHUSUS'];

function nsSchema_(): void {
    static $done = false; if ($done) return;
    db_()->exec("CREATE TABLE IF NOT EXISTS dsm_nosale_free (id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY, nik VARCHAR(100) NOT NULL, d_from CHAR(10) NOT NULL, d_to CHAR(10) NOT NULL, jenis VARCHAR(10) NOT NULL, note VARCHAR(300) NOT NULL DEFAULT '', actor VARCHAR(100) NOT NULL DEFAULT '', created_at VARCHAR(30) NOT NULL DEFAULT '', KEY idx_nik (nik), KEY idx_rng (d_from, d_to)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
    $done = true;
}
/** Awal periode (YYYY-MM) yang memuat tanggal $ymd. */
function nsStartOf_(string $ymd): string {
    $y = (int) substr($ymd, 0, 4); $m = (int) substr($ymd, 5, 2); $d = (int) substr($ymd, 8, 2);
    if ($d < 23) { $m--; if ($m < 1) { $m = 12; $y--; } }
    return sprintf('%04d-%02d', $y, $m);
}
function nsDates_(string $start): array {
    $y = (int) substr($start, 0, 4); $m = (int) substr($start, 5, 2);
    $t = gmmktime(0, 0, 0, $m, 23, $y); $out = [];
    for ($i = 0; $i < 31; $i++) { $d = gmdate('Y-m-d', $t + $i * 86400); $out[] = $d; if (substr($d, 8, 2) === '22' && $i > 0) break; }
    return $out;
}
/**
 * Inti hitung (murni, bisa dites tanpa DB).
 * @param array $dates   daftar tanggal periode (Y-m-d)
 * @param array $qty     ST semua brand per indeks tanggal (null = belum ada data / dilewati)
 * @param array $skip    indeks => 'l' (libur) | 'b' (bebas)
 * @param int   $from    indeks pertama yang dihitung (hari sebelum transaksi pertama sales itu = 'x')
 * @param int   $last    indeks terakhir yang datanya sudah ada (sesudahnya = 'f')
 * @return array ['st'=>[kode], 'ev'=>[['at'=>i,'zero'=>[i,i]]], 'nol'=>n, 'den'=>rupiah]
 * Kode: s jualan, z tidak jualan, p kena punishment, l libur, b bebas, f belum ada data, x belum mulai.
 */
function nsCompute_(array $dates, array $qty, array $skip, int $from, int $last): array {
    $st = []; $ev = []; $run = 0; $zero = [];
    foreach ($dates as $i => $_) {
        if ($i > $last) { $st[] = 'f'; continue; }
        if (isset($skip[$i])) { $st[] = $skip[$i]; continue; }
        if ($i < $from) { $st[] = 'x'; continue; }
        if (($qty[$i] ?? 0) > 0) { $run = 0; $zero = []; $st[] = 's'; continue; }
        $run++; $zero[] = $i;
        if ($run >= 2) { $st[] = 'p'; $ev[] = ['at' => $i, 'zero' => $zero]; $run = 0; $zero = []; }
        else $st[] = 'z';
    }
    $nol = 0; foreach ($st as $c) if ($c === 'z' || $c === 'p') $nol++;
    return ['st' => $st, 'ev' => $ev, 'nol' => $nol, 'den' => count($ev) * NS_RATE];
}
function nsIsVac_(array $p): bool {
    return (bool) (preg_match('/^VAC/i', (string) ($p['nik'] ?? '')) || preg_match('/^VACANT\b/i', trim((string) ($p['nama'] ?? ''))));
}
function nsRgmNik_(array $people, array $p): string {
    $asm = function_exists('targetAsm_') ? targetAsm_($people, $p) : null; if (!$asm) return '';
    $b = PortalCore::person($people, $asm['atasan'] ?? ''); return $b ? (string) $b['nik'] : '';
}
/** Sales yang boleh dilihat pemanggil. */
function nsVisible_(array $people, array $u): array {
    $role = $u['role']; $out = [];
    if ($role === 'TELEMARKETING') fail_('Tidak tersedia untuk akun ini.');
    if ($role === 'SALES') {
        $me = PortalCore::person($people, $u['nik']); $rg = $me ? nsRgmNik_($people, $me) : '';
        $asmMe = $me && function_exists('targetAsm_') ? targetAsm_($people, $me) : null;
        foreach ($people as $p) {
            if ($p['role'] !== 'SALES' || isInactiveSales_($p)) continue;
            if ((string) $p['nik'] === (string) $u['nik']) { $out[(string) $p['nik']] = $p; continue; }
            if ($rg !== '') { if (nsRgmNik_($people, $p) === $rg) $out[(string) $p['nik']] = $p; }
            elseif ($asmMe) { $a = targetAsm_($people, $p); if ($a && (string) $a['nik'] === (string) $asmMe['nik']) $out[(string) $p['nik']] = $p; }
        }
        return $out;
    }
    $set = array_flip(array_map('strval', array_merge([$u['nik']], PortalCore::scope($people, $u['nik']))));
    foreach ($people as $p) if ($p['role'] === 'SALES' && isset($set[(string) $p['nik']]) && !isInactiveSales_($p)) $out[(string) $p['nik']] = $p;
    return $out;
}
function nsPeriods_(string $cur): array {
    $out = []; $y = (int) substr($cur, 0, 4); $m = (int) substr($cur, 5, 2);
    for ($i = 0; $i < 8; $i++) { $out[] = sprintf('%04d-%02d', $y, $m); $m--; if ($m < 1) { $m = 12; $y--; } }
    return $out;
}
function nsLabel_(array $dates): string {
    $mn = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    $a = $dates[0]; $b = $dates[count($dates) - 1];
    return (int) substr($a, 8, 2) . ' ' . $mn[(int) substr($a, 5, 2) - 1] . ' – ' . (int) substr($b, 8, 2) . ' ' . $mn[(int) substr($b, 5, 2) - 1] . ' ' . substr($b, 0, 4);
}

function apiNoSaleList($token, $start = null) {
    $db = snapshot_(); $u = guard_($token, false, false, $db); nsSchema_(); txAttrSchema_();
    $people = $db['meta']['people'];
    $cur = nsStartOf_(jkt_date('Y-m-d'));
    $start = is_string($start) && preg_match('/^\d{4}-\d{2}$/', $start) ? $start : $cur;
    if (strcmp($start, $cur) > 0) $start = $cur;
    $dates = nsDates_($start); $n = count($dates); $d0 = $dates[0]; $d1 = $dates[$n - 1];
    $visible = nsVisible_($people, $u); $isSales = $u['role'] === 'SALES';
    $hol = function_exists('anaHol_') ? anaHol_() : [];
    $holSet = array_flip($hol); $idxOf = array_flip($dates);
    $libur = []; foreach ($dates as $i => $d) if ((int) gmdate('w', strtotime($d . 'T00:00:00Z')) === 0 || isset($holSet[$d])) $libur[$i] = true;
    // data terakhir yang sudah dipublikasikan
    $q = db_()->prepare('SELECT MAX(tx_date) FROM dsm_attr WHERE tx_date <= ?'); $q->execute([$d1]); $cut = (string) $q->fetchColumn();
    $last = -1; foreach ($dates as $i => $d) if ($cut !== '' && strcmp($d, $cut) <= 0) $last = $i;
    // ST semua brand device per sales per hari (atribusi sales efektif)
    $brands = array_keys(array_flip(anaDeviceBrands_($db['meta']))); $niks = array_keys($visible);
    $qty = []; $first = [];
    if ($brands && $niks) {
        $pm = []; foreach ([substr($d0, 0, 7), substr($d1, 0, 7)] as $m) $pm[$m] = 1; $pm = array_keys($pm);
        $bp = implode(',', array_fill(0, count($brands), '?')); $pp = implode(',', array_fill(0, count($pm), '?'));
        $st = db_()->prepare("SELECT eff_nik, tx_date, SUM(qty) AS q FROM dsm_attr WHERE period IN ($pp) AND tx_date BETWEEN ? AND ? AND brand IN ($bp) GROUP BY eff_nik, tx_date");
        $st->execute(array_merge($pm, [$d0, $d1], $brands));
        $want = array_flip(array_map('strval', $niks));
        foreach ($st->fetchAll(PDO::FETCH_ASSOC) as $r) { $k = (string) $r['eff_nik']; if (!isset($want[$k]) || !isset($idxOf[$r['tx_date']])) continue; $qty[$k][$idxOf[$r['tx_date']]] = (int) $r['q']; }
        // transaksi pertama tiap sales (supaya sales baru tidak dihukum untuk hari sebelum mulai jualan)
        $st2 = db_()->prepare("SELECT eff_nik, MIN(tx_date) AS f FROM dsm_attr WHERE brand IN ($bp) AND qty > 0 GROUP BY eff_nik");
        $st2->execute($brands);
        foreach ($st2->fetchAll(PDO::FETCH_ASSOC) as $r) if (isset($want[(string) $r['eff_nik']])) $first[(string) $r['eff_nik']] = (string) $r['f'];
    }
    // hari bebas
    $free = []; $freeRows = [];
    if ($niks) {
        $ph = implode(',', array_fill(0, count($niks), '?'));
        $st = db_()->prepare("SELECT id, nik, d_from, d_to, jenis, note, actor FROM dsm_nosale_free WHERE nik IN ($ph) AND d_to >= ? AND d_from <= ? ORDER BY id");
        $st->execute(array_merge(array_map('strval', $niks), [$d0, $d1]));
        foreach ($st->fetchAll(PDO::FETCH_ASSOC) as $r) {
            $k = (string) $r['nik']; $freeRows[$k][] = ['id' => (int) $r['id'], 'from' => $r['d_from'], 'to' => $r['d_to'], 'jenis' => $r['jenis'], 'note' => $r['note'], 'by' => $r['actor']];
            foreach ($dates as $i => $d) if (strcmp($d, $r['d_from']) >= 0 && strcmp($d, $r['d_to']) <= 0) $free[$k][$i] = [$r['jenis'], $r['note']];
        }
    }
    $rows = []; $tot = ['den' => 0, 'nol' => 0, 'ev' => 0, 'kena' => 0];
    foreach ($visible as $nik => $p) {
        $vac = nsIsVac_($p); $mine = (string) $nik === (string) $u['nik'];
        $skip = $libur; foreach (($free[$nik] ?? []) as $i => $_) $skip[$i] = 'b';
        $f0 = isset($first[$nik]) ? ($idxOf[$first[$nik]] ?? (strcmp($first[$nik], $d0) < 0 ? 0 : $n)) : $n;
        if ($vac) $f0 = $n;
        $c = nsCompute_($dates, $qty[$nik] ?? [], $skip, $f0, $last);
        $asm = function_exists('targetAsm_') ? targetAsm_($people, $p) : null;
        $showQ = !$isSales || $mine;
        $q = null; if ($showQ) { $q = []; for ($i = 0; $i < $n; $i++) $q[] = $c['st'][$i] === 's' ? (int) ($qty[$nik][$i] ?? 0) : ($c['st'][$i] === 'z' || $c['st'][$i] === 'p' ? 0 : null); }
        $fd = []; foreach (($free[$nik] ?? []) as $i => $v) $fd[$i] = $v;
        $rows[] = ['nik' => (string) $nik, 'nama' => (string) ($p['nama'] ?? ''), 'area' => js_or($p['portfolio'] ?? null, $p['region'] ?? ''), 'asm' => $asm['nama'] ?? '', 'region' => (string) ($p['wilayah'] ?? ($p['region'] ?? '')), 'mine' => $mine, 'vacant' => $vac, 'noTx' => !$vac && !isset($first[$nik]),
            'st' => $c['st'], 'q' => $q, 'nol' => $c['nol'], 'ev' => array_map(fn($e) => ['at' => $e['at'], 'zero' => $e['zero']], $c['ev']), 'den' => $c['den'], 'free' => $freeRows[$nik] ?? [], 'fd' => (object) $fd];
        $tot['den'] += $c['den']; $tot['nol'] += $c['nol']; $tot['ev'] += count($c['ev']); if ($c['den'] > 0) $tot['kena']++;
    }
    usort($rows, fn($a, $b) => ($b['den'] <=> $a['den']) ?: strcmp($a['nama'], $b['nama']));
    $holName = []; foreach ($dates as $i => $d) if (isset($libur[$i])) $holName[$i] = isset($holSet[$d]) ? 'Hari libur' : 'Minggu';
    return ['start' => $start, 'label' => nsLabel_($dates), 'periods' => array_map(function ($s) { return ['v' => $s, 'l' => nsLabel_(nsDates_($s))]; }, nsPeriods_($cur)),
        'dates' => $dates, 'libur' => (object) $holName, 'cutoff' => $cut, 'last' => $last, 'rate' => NS_RATE, 'rows' => $rows, 'total' => $tot,
        'role' => $u['role'], 'canFree' => in_array($u['role'], ['ADMIN', 'SUPER ADMIN'], true), 'jenis' => NS_JENIS];
}

function nsAdminScope_(array $people, array $u, string $nik): void {
    $p = PortalCore::person($people, $nik); if (!$p || $p['role'] !== 'SALES') fail_('Sales tidak ditemukan.');
    if (nsIsVac_($p)) fail_('Sales VACANT otomatis tidak kena punishment.');
    if ($u['role'] === 'ADMIN') { $set = array_flip(array_map('strval', PortalCore::scope($people, $u['nik']))); if (!isset($set[$nik])) fail_('Di luar wilayah admin Anda.'); }
}
function apiNoSaleFreeSave($token, $nik, $from, $to, $jenis, $note) {
    $db = snapshot_(); $u = adminGuard_($token, $db); nsSchema_();
    $nik = trim((string) $nik); $jenis = js_upper(trim((string) $jenis)); $note = trim((string) $note);
    $f = PortalCore::iso($from); $t = PortalCore::iso($to ?: $from);
    if (!truthy($f) || !truthy($t)) fail_('Tanggal tidak valid.');
    if (strcmp($f, $t) > 0) fail_('Tanggal akhir tidak boleh sebelum tanggal awal.');
    if (!in_array($jenis, NS_JENIS, true)) fail_('Jenis harus CUTI, IZIN, SAKIT, atau KHUSUS.');
    if (mb_strlen($note) < 5) fail_('Keterangan minimal 5 karakter.');
    if (mb_strlen($note) > 300) fail_('Keterangan maksimal 300 karakter.');
    if ((strtotime($t . 'T00:00:00Z') - strtotime($f . 'T00:00:00Z')) / 86400 > 62) fail_('Rentang maksimal 62 hari.');
    nsAdminScope_($db['meta']['people'], $u, $nik);
    db_()->prepare('INSERT INTO dsm_nosale_free (nik, d_from, d_to, jenis, note, actor, created_at) VALUES (?,?,?,?,?,?,?)')->execute([$nik, $f, $t, $jenis, $note, (string) $u['nik'], jkt_date('Y-m-d H:i:s')]);
    audit_($u['nik'], 'NOSALE_BEBAS_SIMPAN', $nik . ' ' . $f . '..' . $t . ' ' . $jenis . ' ' . $note);
    return ['ok' => true];
}
function apiNoSaleFreeDelete($token, $id) {
    $db = snapshot_(); $u = adminGuard_($token, $db); nsSchema_();
    $q = db_()->prepare('SELECT nik, d_from, d_to, jenis FROM dsm_nosale_free WHERE id = ?'); $q->execute([(int) $id]); $r = $q->fetch(PDO::FETCH_ASSOC);
    if (!$r) fail_('Data bebas tidak ditemukan.');
    nsAdminScope_($db['meta']['people'], $u, (string) $r['nik']);
    db_()->prepare('DELETE FROM dsm_nosale_free WHERE id = ?')->execute([(int) $id]);
    audit_($u['nik'], 'NOSALE_BEBAS_HAPUS', $r['nik'] . ' ' . $r['d_from'] . '..' . $r['d_to'] . ' ' . $r['jenis']);
    return ['ok' => true];
}
