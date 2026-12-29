<?php
/**
 * 19 Des 2026 · Insentif Sales & ASM (mockup doc/mockup/2026-12-19/dsm-insentif-v2.html).
 * Disimpan per periode: nominal (JABATAN × REGION × KELOMPOK KPI) dan skema pencairan (per JABATAN).
 * Hitungan insentif TIDAK disimpan; dihitung saat Export KPI (kpiExportInsentif_ di api_export2.php).
 * Hanya Admin & Super Admin. Admin hanya mengubah nominal region aksesnya.
 */
const INS_NOM_SHEET = 'Insentif_Nominal';
const INS_NOM_HEADS = ['PERIODE', 'JABATAN', 'REGION', 'KELOMPOK', 'NOMINAL', 'UPDATED_BY', 'UPDATED_AT'];
const INS_SK_SHEET = 'Insentif_Skema';
const INS_SK_HEADS = ['PERIODE', 'JABATAN', 'URUT', 'MULAI', 'CARA', 'NILAI', 'UPDATED_BY', 'UPDATED_AT'];
/** 29 Des 2026 (mockup dsm-insentif-khusus-orang-v1): nominal yang beda dari region untuk orang tertentu. Hanya sel yang diisi yang disimpan; 0 = tidak dapat insentif kelompok itu. Skema tetap per jabatan. */
const INS_OR_SHEET = 'Insentif_Orang';
const INS_OR_HEADS = ['PERIODE', 'JABATAN', 'NIK', 'KELOMPOK', 'NOMINAL', 'UPDATED_BY', 'UPDATED_AT'];
const INS_JABATAN = ['SALES', 'ASM'];
const INS_CARA = ['SKOR', 'PERSEN', 'RUPIAH', 'PENALTY'];

function insNum_($v): float { $s = str_replace([' ', 'Rp', 'rp'], '', (string) $v); if (preg_match('/^-?\d{1,3}(\.\d{3})+(,\d+)?$/', $s)) $s = str_replace(['.', ','], ['', '.'], $s); else $s = str_replace(',', '.', $s); return is_numeric($s) ? (float) $s : 0.0; }
/** Nominal periode: [JABATAN][REGION][KELOMPOK] => rupiah */
function insNominal_(string $period): array {
    $out = [];
    foreach (optionalTable_(INS_NOM_SHEET) as $r) {
        if (text_($r['PERIODE'] ?? null) !== $period) continue;
        $n = insNum_($r['NOMINAL'] ?? 0); if ($n <= 0) continue;
        $out[js_upper(text_($r['JABATAN'] ?? null))][js_upper(text_($r['REGION'] ?? null))][js_upper(text_($r['KELOMPOK'] ?? null))] = $n;
    }
    return $out;
}
/** Nominal khusus: [JABATAN][NIK][KELOMPOK] => rupiah (0 = tidak dapat) */
function insOrang_(string $period): array {
    $out = [];
    foreach (optionalTable_(INS_OR_SHEET) as $r) {
        if (text_($r['PERIODE'] ?? null) !== $period || text_($r['NOMINAL'] ?? null) === '') continue;
        $out[js_upper(text_($r['JABATAN'] ?? null))][text_($r['NIK'] ?? null)][js_upper(text_($r['KELOMPOK'] ?? null))] = max(0.0, insNum_($r['NOMINAL'] ?? 0));
    }
    return $out;
}
/** Orang yang bisa diberi nominal khusus, per jabatan (nonaktif tidak ikut). */
function insPeople_(array $db, array $regions): array {
    $out = ['SALES' => [], 'ASM' => []];
    foreach ($db['meta']['people'] ?? [] as $p) {
        $nik = (string) ($p['nik'] ?? ''); $reg = js_upper(text_($p['wilayah'] ?? null)); if ($nik === '' || $nik === '-' || !in_array($reg, $regions, true) || (function_exists('isInactiveSales_') && isInactiveSales_($p))) continue;
        $x = ['nik' => $nik, 'nama' => (string) ($p['nama'] ?? $nik), 'region' => $reg, 'sub' => (string) js_or($p['portfolio'] ?? null, js_or($p['region'] ?? null, ''))];
        if (truthy($p['sales'] ?? null) || ($p['role'] ?? '') === 'SALES') $out['SALES'][] = $x;
        if (($p['role'] ?? '') === 'ASM') $out['ASM'][] = $x;
    }
    foreach ($out as &$l) usort($l, fn($a, $b) => strcmp($a['nama'], $b['nama'])); unset($l);
    return $out;
}
/** Skema periode: [JABATAN] => [[mulai, cara, nilai], ...] urut skor tertinggi dulu */
function insSkema_(string $period): array {
    $out = [];
    foreach (optionalTable_(INS_SK_SHEET) as $r) {
        if (text_($r['PERIODE'] ?? null) !== $period) continue;
        $j = js_upper(text_($r['JABATAN'] ?? null)); $c = js_upper(text_($r['CARA'] ?? null)); if (!in_array($c, INS_CARA, true)) continue;
        $out[$j][] = ['mulai' => insNum_($r['MULAI'] ?? 0), 'cara' => $c, 'nilai' => insNum_($r['NILAI'] ?? 0)];
    }
    foreach ($out as &$l) usort($l, fn($a, $b) => $b['mulai'] <=> $a['mulai']); unset($l);
    return $out;
}
/** Hitung insentif satu kelompok. $score dalam persen (mis. 92.5). Return ['pct'=>float|null,'label'=>string,'rp'=>float] */
function insCair_(array $skema, float $nominal, ?float $score): array {
    if ($score === null) return ['pct' => null, 'label' => '', 'rp' => 0.0];
    foreach ($skema as $s) {
        if ($score + 1e-9 < $s['mulai']) continue;
        if ($s['cara'] === 'SKOR') { $p = min($score, $s['nilai'] > 0 ? $s['nilai'] : $score) / 100; return ['pct' => $p, 'label' => '', 'rp' => round($nominal * $p)]; }
        if ($s['cara'] === 'PERSEN') { $p = $s['nilai'] / 100; return ['pct' => $p, 'label' => '', 'rp' => round($nominal * $p)]; }
        if ($s['cara'] === 'RUPIAH') return ['pct' => $nominal > 0 ? $s['nilai'] / $nominal : null, 'label' => 'RUPIAH', 'rp' => round($s['nilai'])];
        return ['pct' => null, 'label' => 'PENALTY', 'rp' => -round($s['nilai'])];
    }
    return ['pct' => 0.0, 'label' => '', 'rp' => 0.0];
}
function insRegionsFor_(array $db, array $u): array {
    $all = RegionCore::regions($db['meta']);
    return $u['role'] === 'SUPER ADMIN' ? $all : array_values(array_filter($all, fn($r) => in_array($r, $u['adminRegions'] ?? [], true)));
}
function insPeriods_(array $db, string $cur): array {
    $ps = function_exists('kpiExportPeriods_') ? kpiExportPeriods_($db) : [];
    foreach ([optionalTable_(INS_NOM_SHEET), optionalTable_(INS_SK_SHEET), optionalTable_(INS_OR_SHEET)] as $t) foreach ($t as $r) { $p = text_($r['PERIODE'] ?? null); if (preg_match('/^\d{4}-\d{2}$/', $p)) $ps[] = $p; }
    if ($cur !== '') $ps[] = $cur; $ps = array_values(array_unique($ps)); rsort($ps, SORT_STRING); return $ps;
}

function apiInsentifGet($token, $period = null) {
    $db = snapshot_(); $u = adminGuard_($token, $db); $period = text_($period);
    if (!preg_match('/^\d{4}-\d{2}$/', $period)) $period = jkt_date('Y-m');
    $groups = array_values(array_unique(array_map('js_upper', function_exists('kpiExportGroups_') ? kpiExportGroups_($db, $period) : []))); // nama kelompok disimpan KAPITAL; samakan supaya nominal tersimpan tampil lagi
    foreach ($db['meta']['asmPolicies'] ?? [] as $x) if (($x['period'] ?? null) === $period) { $g = js_upper(text_($x['group'] ?? null)); if ($g !== '' && !in_array($g, $groups, true)) $groups[] = $g; } // 23 Des 2026: kelompok yang hanya ada di set KPI ASM ikut bisa diisi nominalnya
    $nom = insNominal_($period); foreach ($nom as $j => $byR) foreach ($byR as $r => $byG) foreach ($byG as $g => $_) if (!in_array($g, $groups, true)) $groups[] = $g; // kelompok lama yang sudah ada nominal tetap tampil
    $khusus = insOrang_($period); foreach ($khusus as $byN) foreach ($byN as $byG) foreach ($byG as $g => $_) if (!in_array($g, $groups, true)) $groups[] = $g;
    $prev = null; foreach (insPeriods_($db, '') as $p) if (strcmp($p, $period) < 0 && (insNominal_($p) || insSkema_($p) || insOrang_($p))) { $prev = $p; break; }
    return ['period' => $period, 'periods' => insPeriods_($db, $period), 'groups' => array_values($groups), 'regions' => RegionCore::regions($db['meta']), 'editable' => insRegionsFor_($db, $u),
        'nominal' => (object) $nom, 'orang' => js_obj(array_map('js_obj', $khusus)), 'people' => insPeople_($db, array_map('js_upper', RegionCore::regions($db['meta']))), 'skema' => (object) insSkema_($period), 'prev' => $prev, 'jabatan' => INS_JABATAN, 'cara' => INS_CARA, 'role' => $u['role']];
}
/** $orang: [NIK => [KELOMPOK => rupiah]] nominal khusus; null = biarkan yang tersimpan.
 * $nominal: [REGION => [KELOMPOK => rupiah]] untuk satu jabatan. $skema: [[mulai,cara,nilai],...]. */
function apiInsentifSave($token, $period, $jabatan, $nominal, $skema, $orang = null) {
    $db = snapshot_(); $u = adminGuard_($token, $db); $period = text_($period); $jabatan = js_upper(text_($jabatan));
    if (!preg_match('/^\d{4}-\d{2}$/', $period)) fail_('Periode wajib YYYY-MM.');
    if (!in_array($jabatan, INS_JABATAN, true)) fail_('Jabatan tidak valid.');
    $edit = array_flip(insRegionsFor_($db, $u)); $nominal = is_array($nominal) ? $nominal : []; $skema = is_array($skema) ? $skema : [];
    $clean = [];
    foreach ($skema as $i => $s) {
        $s = (array) $s; $c = js_upper(text_($s['cara'] ?? ($s[1] ?? ''))); $m = insNum_($s['mulai'] ?? ($s[0] ?? 0)); $v = insNum_($s['nilai'] ?? ($s[2] ?? 0));
        if (!in_array($c, INS_CARA, true)) fail_('Skema baris ' . ($i + 1) . ': cara tidak valid.');
        if ($m < 0 || $m > 1000 || $v < 0) fail_('Skema baris ' . ($i + 1) . ': angka tidak valid.');
        $clean[] = [$m, $c, $v];
    }
    usort($clean, fn($a, $b) => $b[0] <=> $a[0]);
    for ($i = 1; $i < count($clean); $i++) if ($clean[$i][0] == $clean[$i - 1][0]) fail_('Skema: skor mulai ' . $clean[$i][0] . '% dobel.');
    $now = jkt_date('Y-m-d H:i:s'); $by = (string) ($u['nik'] ?? '');
    return with_lock_named_('dsm_insentif', function () use ($db, $period, $jabatan, $nominal, $clean, $edit, $now, $by, $u, $orang) {
        $rows = []; $kept = 0;
        foreach (optionalTable_(INS_NOM_SHEET) as $r) {
            $same = text_($r['PERIODE'] ?? null) === $period && js_upper(text_($r['JABATAN'] ?? null)) === $jabatan;
            if ($same && isset($edit[text_($r['REGION'] ?? null)])) continue; // diganti isi baru (hanya region yang boleh diubah)
            $rows[] = array_map(fn($h) => $r[$h] ?? '', INS_NOM_HEADS);
        }
        foreach ($nominal as $reg => $byG) {
            $reg = js_upper(text_($reg)); if (!isset($edit[$reg])) continue;
            foreach ((array) $byG as $g => $n) { $n = insNum_($n); $g = js_upper(text_($g)); if ($n <= 0 || $g === '') continue; $rows[] = [$period, $jabatan, $reg, $g, $n, $by, $now]; $kept++; }
        }
        putTable_(INS_NOM_SHEET, INS_NOM_HEADS, $rows);
        $sk = [];
        foreach (optionalTable_(INS_SK_SHEET) as $r) if (!(text_($r['PERIODE'] ?? null) === $period && js_upper(text_($r['JABATAN'] ?? null)) === $jabatan)) $sk[] = array_map(fn($h) => $r[$h] ?? '', INS_SK_HEADS);
        foreach ($clean as $i => $c) $sk[] = [$period, $jabatan, $i + 1, $c[0], $c[1], $c[2], $by, $now];
        putTable_(INS_SK_SHEET, INS_SK_HEADS, $sk);
        $nk = 0;
        if (is_array($orang)) {
            $boleh = function (string $nik) use ($db, $edit, $u) { $p = person_($db, $nik); return $p ? isset($edit[js_upper(text_($p['wilayah'] ?? null))]) : $u['role'] === 'SUPER ADMIN'; };
            $rows = []; $isi = [];
            foreach ($orang as $nik => $byG) { $nik = text_($nik); if ($nik === '' || !person_($db, $nik) || !$boleh($nik)) continue; foreach ((array) $byG as $g => $n) { $g = js_upper(text_($g)); if ($g === '' || text_($n) === '') continue; $v = insNum_($n); if ($v < 0) fail_('Nominal khusus tidak boleh minus.'); $isi[] = [$period, $jabatan, $nik, $g, $v, $by, $now]; $nk++; } }
            foreach (optionalTable_(INS_OR_SHEET) as $r) { if (text_($r['PERIODE'] ?? null) === $period && js_upper(text_($r['JABATAN'] ?? null)) === $jabatan && $boleh(text_($r['NIK'] ?? null))) continue; $rows[] = array_map(fn($h) => $r[$h] ?? '', INS_OR_HEADS); }
            if ($isi || $rows || sheet_exists_(INS_OR_SHEET)) putTable_(INS_OR_SHEET, INS_OR_HEADS, array_merge($rows, $isi));
        }
        audit_($by, 'INSENTIF_SAVE', $period . ' ' . $jabatan . ' nominal=' . $kept . ' khusus=' . $nk . ' skema=' . count($clean));
        return ['saved' => $kept, 'orang' => $nk, 'skema' => count($clean)];
    });
}
