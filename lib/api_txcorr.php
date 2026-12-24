<?php
/**
 * Koreksi Transaksi (Phase 3 langkah 3 + 4): antrean Perlu Ditinjau, pencarian transaksi, koreksi Sales efektif satu transaksi, pencabutan.
 * Hanya Admin/Super Admin (adminGuard_). Data ST mentah, kepemilikan dealer, dan target tidak disentuh;
 * koreksi disimpan di dsm_txcorr dan diterapkan oleh effectiveRows_ saat publish.
 */

const TXC_MARKERS = ['KOREKSI' => 'Koreksi khusus', 'TRANSFER' => 'Dialihkan melalui transfer', 'ST_BERBEDA' => 'Sales ST berbeda', 'KREDIT_TETAP' => 'Kredit tetap ke penjual'];
const TXC_CODES = ['KOREKSI' => 'Sudah dikoreksi', 'TRANSFER' => 'Dialihkan melalui transfer', 'ST_BERBEDA' => 'Sales di file ST berbeda dari pemilik dealer-brand', 'DEALER_BARU' => 'Dealer belum ada di Master Customer', 'RETUR' => 'Retur berbeda Sales dari transaksi asal', 'KREDIT_TETAP' => 'Penjual masuk daftar Kredit tetap ke penjual'];

function txcPerson_(array $meta, $nik): array {
    $nik = (string) $nik; $p = $nik !== '' ? PortalCore::person($meta['people'], $nik) : null;
    return ['nik' => $nik, 'nama' => $p ? text_($p['nama'] ?? '') : '', 'wilayah' => $p ? text_($p['wilayah'] ?? '') : ''];
}
/** Sales maintain = pemegang dealer untuk brand itu di tanggal transaksi. Dihitung saat dibaca: dsm_attr.owner_nik berisi NIK file ST bila pemegang hanya tercatat di master (24 Des 2026).
 *  Sebelum tanggal mulai pencatatan per brand (dbaCutover_), pemegang dari master hari ini tidak berlaku mundur: dikosongkan. */
function txcOwner_(array $meta, string $induk, string $brand, string $date): string {
    static $ctx = null, $cut = '', $memo = [];
    if ($ctx === null) { $ctx = ['dba' => function_exists('dbaIndex_') ? dbaIndex_() : [], 'gen' => function_exists('portfolioAssignmentIndex_') ? portfolioAssignmentIndex_() : []]; $cut = function_exists('dbaCutover_') ? dbaCutover_() : '2026-10-01'; }
    $brand = js_upper($brand); $k = $induk . '|' . $brand . '|' . $date; if (isset($memo[$k])) return $memo[$k];
    [$nik, $kind] = txOwnerInfo_($ctx + ['meta' => $meta], $induk, $brand, $date);
    return $memo[$k] = ($kind === 'MASTER' && $date < $cut) ? '' : (string) $nik;
}
function txcOrphanIds_(): array { $o = json_decode((string) prop_get_('TXC_ORPHANS'), true); return array_values(array_unique(array_map(fn($x) => (int) ($x['id'] ?? 0), is_array($o) ? $o : []))); }
/** Koreksi yang sudah disimpan tetapi belum ikut dipublikasi: [tx_key => ['id', 'nik']] ; nik kosong = pencabutan yang menunggu. */
function txcPending_(array $keys, array $corrOf): array {
    if (!$keys) return []; txcSchema_(); $out = []; $keys = array_values($keys); $orph = array_flip(txcOrphanIds_());
    $q = db_()->prepare('SELECT id, tx_key, new_nik FROM dsm_txcorr WHERE active = 1 AND tx_key IN (' . implode(',', array_fill(0, count($keys), '?')) . ') ORDER BY id'); $q->execute($keys);
    foreach ($q->fetchAll(PDO::FETCH_ASSOC) as $r) if ((int) $r['id'] !== (int) ($corrOf[$r['tx_key']] ?? 0) && !isset($orph[(int) $r['id']])) $out[$r['tx_key']] = ['id' => (int) $r['id'], 'nik' => (string) $r['new_nik']];
    $ids = array_values(array_unique(array_filter(array_map('intval', $corrOf))));
    if ($ids) { $off = array_flip(array_map('intval', db_()->query('SELECT id FROM dsm_txcorr WHERE active = 0 AND id IN (' . implode(',', $ids) . ')')->fetchAll(PDO::FETCH_COLUMN)));
        foreach ($corrOf as $k => $id) if ($id && isset($off[(int) $id]) && !isset($out[$k])) $out[$k] = ['id' => 0, 'nik' => '']; }
    return $out;
}
/** Baris dsm_attr -> keluaran halaman, termasuk Sales maintain dan tanda menunggu diproses. */
function txcOutAll_(array $list, array $meta): array {
    $corrOf = []; foreach ($list as $a) $corrOf[$a['tx_key']] = (int) ($a['corr_id'] ?? 0);
    $pend = txcPending_(array_keys($corrOf), $corrOf); $o = [];
    foreach ($list as $a) {
        $a['owner_nik'] = txcOwner_($meta, (string) $a['induk'], (string) $a['brand'], (string) $a['tx_date']); $p = $pend[$a['tx_key']] ?? null;
        if ($p) { if ($p['nik'] !== '') $a['eff_nik'] = $p['nik']; $a['corr_id'] = $p['id'] ?: null; }
        $o[] = txcOut_($a, $meta) + ['pending' => (bool) $p, 'corrected' => ($a['marker'] ?? '') === 'KOREKSI' || ($p && $p['nik'] !== '')];
    }
    return $o;
}
function txcOut_(array $a, array $meta): array {
    $c = $meta['customers'][$a['induk']] ?? null; $m = (string) ($a['marker'] ?? '');
    return ['key' => $a['tx_key'], 'period' => $a['period'], 'date' => $a['tx_date'], 'company' => $a['company'], 'doc' => $a['doc'], 'line' => $a['line'], 'ref' => (string) ($a['ref_tx'] ?? ''), 'sku' => $a['sku'], 'brand' => $a['brand'],
        'customer' => $a['customer'], 'induk' => $a['induk'], 'dealer' => $c ? text_($c['nama'] ?? '') : '', 'region' => $a['region'], 'qty' => (int) $a['qty'], 'amount' => (float) $a['amount'],
        'raw' => txcPerson_($meta, $a['raw_nik']), 'owner' => txcPerson_($meta, $a['owner_nik']), 'eff' => txcPerson_($meta, $a['eff_nik']),
        'marker' => $m, 'markerLabel' => TXC_MARKERS[$m] ?? '', 'review' => (int) ($a['review'] ?? 0) === 1, 'code' => (string) ($a['code'] ?? ''), 'why' => TXC_CODES[$a['code'] ?? ''] ?? '', 'corrId' => $a['corr_id'] !== null ? (int) $a['corr_id'] : null];
}
function txcLike_(string $q): string { return '%' . str_replace(['\\', '%', '_'], ['\\\\', '\\%', '\\_'], $q) . '%'; }
function txcTotals_(array $snap, string $period): array {
    $q = 0; $a = 0.0; foreach ($snap['cubes'][$period] ?? [] as $r) { $q += $r['q']; $a += $r['a']; }
    return [$q, round($a, 2)];
}
/** NIK Sales yang boleh dilihat/dikelola Admin ini (null = Super Admin: semua). */
function txcScope_(array $db, array $u): ?array {
    if (($u['role'] ?? '') === 'SUPER ADMIN') return null;
    $o = []; foreach ($db['meta']['people'] as $p) if (dbaCanManageNik_($u, $db, (string) $p['nik'])) $o[(string) $p['nik']] = true;
    return $o;
}
function txcCandidates_(array $db, array $u): array {
    $out = [];
    foreach ($db['meta']['people'] as $p) {
        if (!truthy($p['sales'] ?? null) || (function_exists('ptIsVac_') && ptIsVac_($p))) continue;
        if (function_exists('dbaCanManageNik_') && !dbaCanManageNik_($u, $db, (string) $p['nik'])) continue;
        $out[] = ['nik' => (string) $p['nik'], 'nama' => text_($p['nama'] ?? ''), 'role' => text_($p['role'] ?? ''), 'wilayah' => text_($p['wilayah'] ?? ''), 'region' => js_or(text_($p['portfolio'] ?? ''), text_($p['region'] ?? ''))];
    }
    usort($out, fn($a, $b) => strcmp($a['nama'], $b['nama'])); return $out;
}
function txcPeriods_(array $db): array { $k = array_map('strval', array_keys($db['raw'] ?? [])); rsort($k, SORT_STRING); return $k; }

/** Isi baris dari catatan koreksi (tx_ref + fp), untuk koreksi lepas yang barisnya tidak ada lagi. */
function txcRefInfo_(string $ref, string $fp, array $meta): array {
    $r = explode('|', $ref); $f = explode('|', $fp); $c = $r[0] === 'C'; $code = $c ? ($r[5] ?? '') : ''; $cu = $meta['customers'][$code] ?? null;
    return ['company' => $r[1] ?? '', 'doc' => $r[2] ?? '', 'sub' => $c ? (($r[3] ?? '') !== '' ? 'SJ ' . $r[3] : '') : 'baris ' . ($r[3] ?? ''), 'dealer' => $code, 'dealerNama' => $cu ? text_($cu['nama'] ?? '') : '', 'date' => $f[0] ?? '', 'sku' => $f[1] ?? '', 'qty' => (float) ($f[2] ?? 0), 'amount' => (float) ($f[3] ?? 0)];
}
function apiTxCorrBoot($token) {
    $db = snapshot_(); $u = adminGuard_($token, $db); $meta = $db['meta']; $periods = txcPeriods_($db); $cur = jkt_date('Y-m');
    $orph = json_decode((string) prop_get_('TXC_ORPHANS'), true); $orph = is_array($orph) ? $orph : []; $out = [];
    if ($orph) {
        txcSchema_(); $ids = array_values(array_unique(array_map(fn($o) => (int) $o['id'], $orph))); $ph = implode(',', array_fill(0, count($ids), '?'));
        $q = db_()->prepare('SELECT id, tx_ref, fp, period, raw_nik, new_nik, reason, created_at FROM dsm_txcorr WHERE active = 1 AND id IN (' . $ph . ')'); $q->execute($ids); $rows = []; foreach ($q->fetchAll(PDO::FETCH_ASSOC) as $r) $rows[(int) $r['id']] = $r;
        $why = ['FINGERPRINT' => 'Baris berubah sejak dikoreksi', 'NIK_TIDAK_AKTIF' => 'Sales tujuan tidak ada lagi', 'TIDAK_DITEMUKAN' => 'Baris tidak ada di data ST'];
        $sc0 = txcScope_($db, $u);
        foreach ($orph as $o) { $r = $rows[(int) $o['id']] ?? null; if (!$r) continue; if ($sc0 !== null && !isset($sc0[(string) $r['new_nik']])) continue; $out[] = ['id' => (int) $r['id'], 'period' => $r['period'], 'ref' => $r['tx_ref'], 'to' => txcPerson_($meta, $r['new_nik']), 'reason' => $r['reason'], 'at' => $r['created_at'], 'why' => $why[$o['why']] ?? $o['why']] + txcRefInfo_((string) $r['tx_ref'], (string) $r['fp'], $meta); }
    }
    txAttrSchema_(); $cos = []; foreach (db_()->query("SELECT DISTINCT period, company FROM dsm_attr WHERE company <> '' ORDER BY company")->fetchAll(PDO::FETCH_ASSOC) as $r) $cos[(string) $r['period']][] = (string) $r['company'];
    $brs = []; foreach (db_()->query("SELECT DISTINCT period, brand FROM dsm_attr WHERE brand <> '' ORDER BY brand")->fetchAll(PDO::FETCH_ASSOC) as $r) $brs[(string) $r['period']][] = (string) $r['brand'];
    return ['companies' => $cos ?: new stdClass(), 'brands' => $brs ?: new stdClass(), 'periods' => $periods, 'period' => in_array($cur, $periods, true) ? $cur : ($periods[0] ?? $cur), 'regions' => array_values(RegionCore::regions($meta)), 'candidates' => txcCandidates_($db, $u), 'orphans' => $out,
        'markers' => TXC_MARKERS, 'superuser' => $u['role'] === 'SUPER ADMIN'];
}

/** Arti kata cari selain teks kolom: tanggal, omzet, unit, dan keterangan (24 Des 2026). */
function txcQuery_(string $q): array {
    $q = js_upper(trim($q)); $o = ['date' => '', 'amount' => '', 'qty' => null, 'markers' => [], 'codes' => []];
    $mon = ['JAN' => 1, 'FEB' => 2, 'MAR' => 3, 'APR' => 4, 'MEI' => 5, 'JUN' => 6, 'JUL' => 7, 'AGU' => 8, 'SEP' => 9, 'OKT' => 10, 'NOV' => 11, 'DES' => 12];
    if (preg_match('/^(\d{1,2})\s+([A-Z]{3})[A-Z]*(?:\s+(\d{4}))?$/', $q, $m) && isset($mon[$m[2]])) $o['date'] = sprintf('%s-%02d-%02d', $m[3] ?? '____', $mon[$m[2]], $m[1]);
    elseif (preg_match('#^(\d{1,2})[/-](\d{1,2})(?:[/-](\d{4}))?$#', $q, $m)) $o['date'] = sprintf('%s-%02d-%02d', $m[3] ?? '____', $m[2], $m[1]);
    elseif (preg_match('/^\d{4}-\d{2}-\d{2}$/', $q)) $o['date'] = $q;
    $n = preg_replace('/^RP\s*|[.\s]/', '', $q); if (preg_match('/^\d{4,}$/', $n)) $o['amount'] = $n;
    if (preg_match('/^(-?\d+)\s*UNIT$/', $q, $m)) $o['qty'] = (int) $m[1];
    if (mb_strlen($q) >= 3) { foreach (TXC_MARKERS as $k => $v) if (mb_strpos(js_upper($v), $q) !== false) $o['markers'][] = $k; foreach (TXC_CODES as $k => $v) if (mb_strpos(js_upper($v), $q) !== false) $o['codes'][] = $k; }
    return $o;
}
/** Syarat SQL dsm_attr untuk keterangan + Sales (nama/NIK) yang cocok. */
function txcAttrCond_(array $x, array $sn): array {
    $c = []; $p = []; $in = fn($l) => '(' . implode(',', array_fill(0, count($l), '?')) . ')';
    if ($x['markers']) { $c[] = 'marker IN ' . $in($x['markers']); $p = array_merge($p, $x['markers']); }
    if ($x['codes']) { $c[] = '(review = 1 AND code IN ' . $in($x['codes']) . ')'; $p = array_merge($p, $x['codes']); }
    if ($sn) { $c[] = 'raw_nik IN ' . $in($sn); $c[] = 'eff_nik IN ' . $in($sn); $p = array_merge($p, $sn, $sn); }
    return [$c, $p];
}
function txcDate_($v): string { $v = text_($v); return preg_match('/^\d{4}-\d{2}-\d{2}$/', $v) ? $v : ''; }
function txcSalesNiks_(array $meta, string $q): array {
    $q = js_upper($q); $o = []; foreach ($meta['people'] as $p) if ($q !== '' && (mb_strpos(js_upper(text_($p['nama'] ?? '')), $q) !== false || js_upper((string) $p['nik']) === $q || (mb_strlen($q) >= 4 && mb_strpos(js_upper((string) $p['nik']), $q) !== false))) $o[] = (string) $p['nik'];
    return $o;
}

/** Antrean dari tabel pengecualian (server-side filter + paginasi). */
function apiTxCorrList($token, $f = null) {
    $db = snapshot_(); $u = adminGuard_($token, $db); $meta = $db['meta']; $f = is_array($f) ? $f : [];
    $period = PortalCore::month($f['period'] ?? jkt_date('Y-m')); $status = js_upper(text_($f['status'] ?? 'REVIEW')); $region = text_($f['region'] ?? ''); $company = text_($f['company'] ?? ''); $brand = js_upper(text_($f['brand'] ?? '')); $date = txcDate_($f['date'] ?? ''); $q = trim(text_($f['q'] ?? ''));
    $size = in_array((int) ($f['size'] ?? 25), [25, 50, 100], true) ? (int) ($f['size'] ?? 25) : 25; $page = max(1, (int) ($f['page'] ?? 1));
    txAttrSchema_(); $w = ['period = ?']; $p = [$period];
    if ($status === 'REVIEW') $w[] = 'review = 1'; elseif ($status === 'CORRECTED') { $oi = txcOrphanIds_(); txcSchema_(); $w[] = "(marker = 'KOREKSI' OR tx_key IN (SELECT tx_key FROM dsm_txcorr WHERE active = 1" . ($oi ? ' AND id NOT IN (' . implode(',', $oi) . ')' : '') . '))'; } elseif ($status === 'KEEP') $w[] = "marker = 'KREDIT_TETAP'";
    if ($region !== '') { $w[] = 'region = ?'; $p[] = $region; }
    if ($company !== '') { $w[] = 'company = ?'; $p[] = $company; }
    if ($brand !== '') { $w[] = 'brand = ?'; $p[] = $brand; }
    if ($date !== '') { $w[] = 'tx_date = ?'; $p[] = $date; }
    $sc = txcScope_($db, $u);
    if ($sc !== null) { if (!$sc) $w[] = '1 = 0'; else { $sk = array_keys($sc); $ph = implode(',', array_fill(0, count($sk), '?')); $w[] = "(raw_nik IN ($ph) OR eff_nik IN ($ph) OR owner_nik IN ($ph))"; $p = array_merge($p, $sk, $sk, $sk); } }
    if ($q !== '') {
        $like = txcLike_(js_upper($q)); $c = ['UPPER(company) LIKE ?', 'UPPER(doc) LIKE ?', 'UPPER(ref_tx) LIKE ?', 'UPPER(line) LIKE ?', 'UPPER(sku) LIKE ?', 'UPPER(customer) LIKE ?', 'UPPER(induk) LIKE ?', 'UPPER(brand) LIKE ?', 'UPPER(region) LIKE ?']; $pp = array_fill(0, 9, $like);
        $dn = []; foreach ($meta['customers'] as $id => $cu) if (mb_strpos(js_upper(text_($cu['nama'] ?? '')), js_upper($q)) !== false) $dn[] = (string) $id;
        if ($dn) { $dn = array_slice($dn, 0, 200); $c[] = 'induk IN (' . implode(',', array_fill(0, count($dn), '?')) . ')'; $pp = array_merge($pp, $dn); }
        $sn = txcSalesNiks_($meta, $q);
        $x = txcQuery_($q); [$c2, $p2] = txcAttrCond_($x, $sn); $c = array_merge($c, $c2); $pp = array_merge($pp, $p2);
        if ($sn) { // Sales maintain
            $ow = []; $o1 = db_()->prepare('SELECT tx_key, induk, brand, tx_date FROM dsm_attr WHERE period = ?'); $o1->execute([$period]);
            foreach ($o1->fetchAll(PDO::FETCH_ASSOC) as $r) if (in_array(txcOwner_($meta, $r['induk'], $r['brand'], $r['tx_date']), $sn, true)) $ow[] = $r['tx_key'];
            if ($ow) { $ow = array_slice($ow, 0, 20000); $c[] = 'tx_key IN (' . implode(',', array_fill(0, count($ow), '?')) . ')'; $pp = array_merge($pp, $ow); }
        }
        if ($x['date'] !== '') { $c[] = 'tx_date LIKE ?'; $pp[] = $x['date']; }
        if ($x['amount'] !== '') { $c[] = 'CAST(ROUND(amount) AS CHAR) LIKE ?'; $pp[] = '%' . $x['amount'] . '%'; }
        if ($x['qty'] !== null) { $c[] = 'qty = ?'; $pp[] = $x['qty']; }
        $w[] = '(' . implode(' OR ', $c) . ')'; $p = array_merge($p, $pp);
    }
    $where = implode(' AND ', $w); $cnt = db_()->prepare('SELECT COUNT(*) FROM dsm_attr WHERE ' . $where); $cnt->execute($p); $total = (int) $cnt->fetchColumn();
    $st = db_()->prepare('SELECT * FROM dsm_attr WHERE ' . $where . ' ORDER BY tx_date DESC, doc, tx_key LIMIT ' . $size . ' OFFSET ' . (($page - 1) * $size)); $st->execute($p);
    $items = txcOutAll_($st->fetchAll(PDO::FETCH_ASSOC), $meta);
    return ['items' => $items, 'total' => $total, 'page' => $page, 'size' => $size, 'pages' => max(1, (int) ceil($total / $size))];
}

/** Cari transaksi mana pun pada satu periode (untuk koreksi yang tidak ada di antrean). Maksimal 50 hasil. */
function apiTxCorrSearch($token, $f = null) {
    $db = snapshot_(); $u = adminGuard_($token, $db); $meta = $db['meta']; $f = is_array($f) ? $f : [];
    $period = PortalCore::month($f['period'] ?? jkt_date('Y-m')); $q = js_upper(trim(text_($f['q'] ?? ''))); $region = text_($f['region'] ?? ''); $company = text_($f['company'] ?? ''); $brand = js_upper(text_($f['brand'] ?? '')); $date = txcDate_($f['date'] ?? '');
    if (mb_strlen($q) < 3 && $date === '') fail_('Ketik minimal 3 karakter (invoice, badan usaha, dealer, brand, SKU, Sales, omzet, atau keterangan), atau pilih tanggal.');
    if (!isset($db['raw'][$period])) return ['items' => [], 'total' => 0, 'capped' => false];
    @ini_set('memory_limit', '1536M');
    $rows = txPrepRows_($meta, dataRowsUnscoped_((string) $db['raw'][$period])); $keys = txKeys_($rows); $sn = txcSalesNiks_($meta, $q); $hit = []; $total = 0; $sc = txcScope_($db, $u); $cos = []; $brs = [];
    $x = txcQuery_($q); $ax = []; [$c2, $p2] = $q !== '' ? txcAttrCond_($x, $sn) : [[], []];
    if ($c2) { txAttrSchema_(); $st = db_()->prepare('SELECT tx_key FROM dsm_attr WHERE period = ? AND (' . implode(' OR ', $c2) . ')'); $st->execute(array_merge([$period], $p2)); $ax = array_flip($st->fetchAll(PDO::FETCH_COLUMN)); }
    $dre = $x['date'] !== '' ? '/^' . str_replace('_', '\\d', $x['date']) . '$/' : '';
    foreach ($rows as $i => $t) {
        $co = text_($t['company'] ?? ''); if ($co !== '') $cos[$co] = true; if ($company !== '' && $co !== $company) continue;
        $br = js_upper(text_($meta['products'][$t['sku'] ?? '']['brand'] ?? '')); if ($br !== '') $brs[$br] = true; if ($brand !== '' && $br !== $brand) continue; if ($date !== '' && ($t['date'] ?? '') !== $date) continue;
        if ($region !== '' && ($t['region'] ?? '') !== $region) continue;
        if ($sc !== null && !isset($sc[(string) $t['nik']])) continue;
        $cu = $meta['customers'][$t['customer']] ?? null;
        $hay = js_upper($co . '|' . $br . '|' . ($t['region'] ?? '') . '|' . ($t['doc'] ?? '') . '|' . ($t['ref'] ?? '') . '|' . ($t['line'] ?? '') . '|' . ($t['sku'] ?? '') . '|' . ($t['uniq'] ?? $t['customer']) . '|' . ($t['customer'] ?? '') . '|' . ($cu ? text_($cu['nama'] ?? '') : ''));
        if ($q !== '' && mb_strpos($hay, $q) === false && !in_array((string) $t['nik'], $sn, true) && !isset($ax[$keys[$i]['key']])
            && !($sn && in_array(txcOwner_($meta, (string) $t['customer'], $br, (string) $t['date']), $sn, true))
            && !($dre !== '' && preg_match($dre, (string) ($t['date'] ?? ''))) && !($x['amount'] !== '' && strpos(number_format((float) $t['amount'], 0, '', ''), $x['amount']) !== false) && !($x['qty'] !== null && (int) $t['qty'] === $x['qty'])) continue;
        $total++; if (count($hit) < 50) $hit[] = $i;
    }
    $cur = []; if ($hit) { txAttrSchema_(); $ks = array_map(fn($i) => $keys[$i]['key'], $hit); $st = db_()->prepare('SELECT * FROM dsm_attr WHERE tx_key IN (' . implode(',', array_fill(0, count($ks), '?')) . ')'); $st->execute($ks); foreach ($st->fetchAll(PDO::FETCH_ASSOC) as $a) $cur[$a['tx_key']] = $a; }
    $prods = $meta['products']; $items = [];
    foreach ($hit as $i) {
        $t = $rows[$i]; $k = $keys[$i]['key'];
        $a = $cur[$k] ?? ['tx_key' => $k, 'period' => $period, 'tx_date' => $t['date'], 'company' => $t['company'] ?? '', 'doc' => $t['doc'] ?? '', 'line' => $t['line'] ?? '', 'ref_tx' => $t['ref'] ?? '', 'sku' => $t['sku'] ?? '', 'brand' => js_upper(text_($prods[$t['sku']]['brand'] ?? '')),
            'customer' => $t['uniq'] ?? $t['customer'], 'induk' => $t['customer'], 'region' => $t['region'] ?? '', 'qty' => $t['qty'], 'amount' => $t['amount'], 'raw_nik' => $t['nik'], 'owner_nik' => $t['nik'], 'eff_nik' => $t['nik'], 'marker' => '', 'review' => 0, 'code' => '', 'corr_id' => null];
        $items[] = $a;
    }
    $items = txcOutAll_($items, $meta);
    return ['items' => $items, 'total' => $total, 'capped' => $total > 50, 'companies' => array_map('strval', array_keys($cos)), 'brands' => array_map('strval', array_keys($brs))];
}

/** Id koreksi aktif untuk kunci baris ini, termasuk yang dipasang lagi setelah ID_BARIS berubah (kunci lama berbeda, terhubung lewat dsm_attr.corr_id). */
function txcActiveIds_(array $keys): array {
    if (!$keys) return []; txAttrSchema_(); txcSchema_(); $keys = array_values($keys); $ph = implode(',', array_fill(0, count($keys), '?'));
    $q = db_()->prepare("SELECT id FROM dsm_txcorr WHERE active = 1 AND (tx_key IN ($ph) OR id IN (SELECT corr_id FROM dsm_attr WHERE corr_id IS NOT NULL AND tx_key IN ($ph)))"); $q->execute(array_merge($keys, $keys));
    return array_map('intval', $q->fetchAll(PDO::FETCH_COLUMN));
}
function apiTxCorrHistory($token, $key) {
    $db = snapshot_(); adminGuard_($token, $db); $key = text_($key); if (!preg_match('/^[0-9a-f]{40}$/', $key)) fail_('Kunci transaksi tidak valid.');
    txAttrSchema_(); txcSchema_(); $q = db_()->prepare('SELECT id, raw_nik, new_nik, reason, actor, created_at, active, revoked_by, revoked_at, revoke_reason FROM dsm_txcorr WHERE tx_key = ? OR tx_key IN (SELECT c.tx_key FROM dsm_attr a JOIN dsm_txcorr c ON c.id = a.corr_id WHERE a.tx_key = ?) ORDER BY id DESC LIMIT 20'); $q->execute([$key, $key]); $out = [];
    foreach ($q->fetchAll(PDO::FETCH_ASSOC) as $r) $out[] = ['id' => (int) $r['id'], 'from' => txcPerson_($db['meta'], $r['raw_nik']), 'to' => txcPerson_($db['meta'], $r['new_nik']), 'reason' => $r['reason'], 'actor' => txcPerson_($db['meta'], $r['actor'])['nama'] ?: $r['actor'], 'at' => $r['created_at'], 'active' => (int) $r['active'] === 1, 'revokedBy' => $r['revoked_by'], 'revokedAt' => $r['revoked_at'], 'revokeReason' => $r['revoke_reason']];
    return ['items' => $out];
}

/** Publish ulang + pengaman total company; bila total berubah, dikembalikan oleh $undo dan dipublish ulang. */
function txcRepublish_(array $db, array $u, string $period, string $reason, callable $undo): bool {
    $before = txcTotals_($db, $period); $meta2 = meta_(); validateConfigChange_($db, $meta2); $published = false;
    try {
        $pub = publish_($meta2, $db['raw'], $db['coverage'], $u['nik'], $reason); $published = true;
        $after = txcTotals_(snapshot_(), $period);
        if ($before[0] !== $after[0] || abs($before[1] - $after[1]) > 0.01) fail_('Total company periode ' . $period . ' berubah (' . $before[0] . ' unit menjadi ' . $after[0] . '). Perubahan dibatalkan.');
    } catch (Throwable $e) {
        $undo();
        if ($published) { try { $m = meta_(); publish_($m, $db['raw'], $db['coverage'], $u['nik'], 'PEMULIHAN KOREKSI · ' . $reason); } catch (Throwable $e2) { error_log('[dsm] pemulihan koreksi gagal: ' . $e2->getMessage()); } }
        throw $e;
    }
    return is_array($pub) && !empty($pub['queued']);
}

function apiTxCorrSave($token, $period, $key, $newNik, $reason = null) {
    $reason = text_($reason); if (mb_strlen($reason) < 5) fail_('Isi alasan minimal 5 karakter.');
    $period = PortalCore::month($period); $key = text_($key); $newNik = text_($newNik);
    if (!preg_match('/^[0-9a-f]{40}$/', $key)) fail_('Kunci transaksi tidak valid.');
    return with_lock_(function () use ($token, $period, $key, $newNik, $reason) {
        @ini_set('memory_limit', '2560M');
        $db = snapshot_(); $u = adminGuard_($token, $db); $meta = $db['meta']; assertPeriodOpen_($period);
        if (!isset($db['raw'][$period])) fail_('Periode ini tidak punya data ST.');
        $rows = txPrepRows_($meta, dataRowsUnscoped_((string) $db['raw'][$period])); $keys = txKeys_($rows); $idx = null;
        foreach ($keys as $i => $k) if ($k['key'] === $key) { $idx = $i; break; }
        if ($idx === null) fail_('Transaksi tidak ditemukan pada data ST periode ini.');
        $t = $rows[$idx]; $k = $keys[$idx]; unset($rows);
        $p = PortalCore::person($meta['people'], $newNik);
        if (!$p || !truthy($p['sales'] ?? null) || (function_exists('ptIsVac_') && ptIsVac_($p))) fail_('Sales tujuan tidak valid.');
        txAttrSchema_(); txcSchema_();
        $q = db_()->prepare('SELECT eff_nik, corr_id FROM dsm_attr WHERE tx_key = ?'); $q->execute([$key]); $ca = $q->fetch(PDO::FETCH_ASSOC); $raw = (string) $t['nik']; $eff = $ca ? (string) $ca['eff_nik'] : $raw;
        $pn = txcPending_([$key], [$key => (int) ($ca['corr_id'] ?? 0)])[$key]['nik'] ?? ''; if ($pn !== '') $eff = $pn; // koreksi sebelumnya masih menunggu diproses
        if ($newNik === $eff) fail_('Sales tujuan sama dengan Sales efektif saat ini.');
        if (!dbaCanManageNik_($u, $db, $eff) || !dbaCanManageNik_($u, $db, $newNik)) fail_('Sales sumber atau tujuan di luar kewenangan Admin.');
        $pdo = db_(); $now = iso_now(); $deact = [];
        $deact = txcActiveIds_([$key]);
        checkpoint_($u['nik'], 'Koreksi transaksi ' . $k['ref'] . ' · ' . $reason);
        $newId = 0;
        $undo = function () use ($pdo, &$newId, $deact) {
            if ($newId) $pdo->prepare('DELETE FROM dsm_txcorr WHERE id = ?')->execute([$newId]);
            foreach ($deact as $id) $pdo->prepare("UPDATE dsm_txcorr SET active = 1, revoked_by = '', revoked_at = '', revoke_reason = '' WHERE id = ?")->execute([$id]);
        };
        try {
            if ($deact) $pdo->prepare("UPDATE dsm_txcorr SET active = 0, revoked_by = ?, revoked_at = ?, revoke_reason = 'DIGANTI KOREKSI BARU' WHERE active = 1 AND id IN (" . implode(',', $deact) . ')')->execute([$u['nik'], $now]);
            $pdo->prepare('INSERT INTO dsm_txcorr (tx_key, tx_ref, period, raw_nik, new_nik, reason, actor, created_at, fp, active) VALUES (?,?,?,?,?,?,?,?,?,1)')->execute([$key, mb_substr($k['ref'], 0, 400), $period, $raw, $newNik, mb_substr($reason, 0, 500), $u['nik'], $now, $k['fp']]);
            $newId = (int) $pdo->lastInsertId();
            $queued = txcRepublish_($db, $u, $period, 'KOREKSI_TRANSAKSI ' . $k['ref'] . ' · ' . $reason, $undo);
        } catch (Throwable $e) { if ($newId) $undo(); throw $e; }
        audit_($u['nik'], 'TX_CORRECTION', $k['ref'] . ' · ' . $eff . ' -> ' . $newNik . ' (raw ' . $raw . ') · ' . $reason);
        return ['ok' => true, 'queued' => $queued, 'id' => $newId, 'key' => $key, 'from' => txcPerson_($meta, $eff), 'to' => txcPerson_($meta, $newNik)];
    });
}

/** Koreksi massal: jadikan Sales efektif banyak transaksi = Sales di file ST (RAW) atau pemilik dealer-brand (OWNER). Satu periode, maks. 200, satu kali publish ulang. */
function apiTxCorrBulk($token, $period, $keys, $mode, $reason = null) {
    $reason = text_($reason); if (mb_strlen($reason) < 5) fail_('Isi alasan minimal 5 karakter.');
    $mode = js_upper(text_($mode)); if (!in_array($mode, ['RAW', 'OWNER'], true)) fail_('Mode koreksi tidak valid.');
    $period = PortalCore::month($period); if (is_string($keys)) $keys = json_decode($keys, true);
    $keys = is_array($keys) ? array_values(array_unique(array_map('strval', $keys))) : [];
    if (!$keys) fail_('Pilih minimal satu transaksi.'); if (count($keys) > 200) fail_('Maksimal 200 transaksi per proses.');
    foreach ($keys as $k) if (!preg_match('/^[0-9a-f]{40}$/', $k)) fail_('Kunci transaksi tidak valid.');
    return with_lock_(function () use ($token, $period, $keys, $mode, $reason) {
        @ini_set('memory_limit', '2560M');
        $db = snapshot_(); $u = adminGuard_($token, $db); $meta = $db['meta']; assertPeriodOpen_($period);
        if (!isset($db['raw'][$period])) fail_('Periode ini tidak punya data ST.');
        txAttrSchema_(); txcSchema_(); $pdo = db_();
        $rows = txPrepRows_($meta, dataRowsUnscoped_((string) $db['raw'][$period])); $tk = txKeys_($rows); $want = array_flip($keys); $idx = [];
        foreach ($tk as $i => $k) if (isset($want[$k['key']])) $idx[$k['key']] = $i;
        $ph = implode(',', array_fill(0, count($keys), '?')); $q = $pdo->prepare("SELECT tx_key, eff_nik, marker, corr_id FROM dsm_attr WHERE period = ? AND tx_key IN ($ph)"); $q->execute(array_merge([$period], $keys));
        $at = []; foreach ($q->fetchAll(PDO::FETCH_ASSOC) as $a) $at[$a['tx_key']] = $a;
        $pend = txcPending_($keys, array_map(fn($a) => (int) ($a['corr_id'] ?? 0), $at));
        $todo = []; $skip = ['tidak ditemukan' => 0, 'sudah sesuai' => 0, 'kredit tetap ke penjual' => 0, 'Sales maintain belum tercatat' => 0, 'Sales tujuan tidak valid' => 0, 'di luar kewenangan' => 0];
        foreach ($keys as $key) {
            if (!isset($idx[$key])) { $skip['tidak ditemukan']++; continue; }
            $t = $rows[$idx[$key]]; $a = $at[$key] ?? null; $raw = (string) $t['nik']; $cur = $a && (string) $a['eff_nik'] !== '' ? (string) $a['eff_nik'] : $raw; if (($pend[$key]['nik'] ?? '') !== '') $cur = $pend[$key]['nik'];
            if ($a && ($a['marker'] ?? '') === 'KREDIT_TETAP') { $skip['kredit tetap ke penjual']++; continue; }
            $target = $mode === 'RAW' ? $raw : txcOwner_($meta, (string) $t['customer'], js_upper(text_($meta['products'][$t['sku'] ?? '']['brand'] ?? '')), (string) $t['date']);
            if ($target === '') { $skip['Sales maintain belum tercatat']++; continue; }
            if ($target === $cur) { $skip['sudah sesuai']++; continue; }
            $p = PortalCore::person($meta['people'], $target);
            if (!$p || !truthy($p['sales'] ?? null) || (function_exists('ptIsVac_') && ptIsVac_($p))) { $skip['Sales tujuan tidak valid']++; continue; }
            if (!dbaCanManageNik_($u, $db, $cur) || !dbaCanManageNik_($u, $db, $target)) { $skip['di luar kewenangan']++; continue; }
            $todo[] = ['key' => $key, 'ref' => $tk[$idx[$key]]['ref'], 'fp' => $tk[$idx[$key]]['fp'], 'raw' => $raw, 'from' => $cur, 'to' => $target];
        }
        $skip = array_filter($skip);
        if (!$todo) return ['ok' => true, 'changed' => 0, 'skipped' => $skip, 'requested' => count($keys)];
        unset($rows);
        $now = iso_now(); $newIds = []; $deact = txcActiveIds_(array_column($todo, 'key'));
        checkpoint_($u['nik'], 'Koreksi massal ' . count($todo) . ' transaksi (' . $mode . ') · ' . $reason);
        $undo = function () use ($pdo, &$newIds, $deact) {
            foreach ($newIds as $id) $pdo->prepare('DELETE FROM dsm_txcorr WHERE id = ?')->execute([$id]);
            foreach ($deact as $id) $pdo->prepare("UPDATE dsm_txcorr SET active = 1, revoked_by = '', revoked_at = '', revoke_reason = '' WHERE id = ?")->execute([$id]);
        };
        try {
            if ($deact) $pdo->prepare("UPDATE dsm_txcorr SET active = 0, revoked_by = ?, revoked_at = ?, revoke_reason = 'DIGANTI KOREKSI MASSAL' WHERE active = 1 AND id IN (" . implode(',', $deact) . ')')->execute([$u['nik'], $now]);
            $ins = $pdo->prepare('INSERT INTO dsm_txcorr (tx_key, tx_ref, period, raw_nik, new_nik, reason, actor, created_at, fp, active) VALUES (?,?,?,?,?,?,?,?,?,1)');
            foreach ($todo as $x) { $ins->execute([$x['key'], mb_substr($x['ref'], 0, 400), $period, $x['raw'], $x['to'], mb_substr($reason, 0, 500), $u['nik'], $now, $x['fp']]); $newIds[] = (int) $pdo->lastInsertId(); }
            $queued = txcRepublish_($db, $u, $period, 'KOREKSI_MASSAL ' . count($todo) . ' transaksi (' . $mode . ') · ' . $reason, $undo);
        } catch (Throwable $e) { $undo(); throw $e; }
        audit_($u['nik'], 'TX_CORRECTION_BULK', count($todo) . ' transaksi · ' . $period . ' · ' . $mode . ' · ' . $reason);
        return ['ok' => true, 'queued' => $queued, 'changed' => count($todo), 'skipped' => $skip, 'requested' => count($keys), 'mode' => $mode];
    });
}

function apiTxCorrRevoke($token, $id, $reason = null) {
    $reason = text_($reason); if (mb_strlen($reason) < 5) fail_('Isi alasan pencabutan minimal 5 karakter.'); $id = (int) $id;
    return with_lock_(function () use ($token, $id, $reason) {
        @ini_set('memory_limit', '2560M');
        $db = snapshot_(); $u = adminGuard_($token, $db); txcSchema_(); $pdo = db_();
        $q = $pdo->prepare('SELECT * FROM dsm_txcorr WHERE id = ? AND active = 1'); $q->execute([$id]); $r = $q->fetch(PDO::FETCH_ASSOC); if (!$r) fail_('Koreksi tidak ditemukan atau sudah dicabut.');
        assertPeriodOpen_($r['period']);
        if (!dbaCanManageNik_($u, $db, (string) $r['new_nik'])) fail_('Koreksi ini di luar kewenangan Admin.');
        checkpoint_($u['nik'], 'Cabut koreksi transaksi #' . $id . ' · ' . $reason);
        $pdo->prepare('UPDATE dsm_txcorr SET active = 0, revoked_by = ?, revoked_at = ?, revoke_reason = ? WHERE id = ?')->execute([$u['nik'], iso_now(), mb_substr($reason, 0, 500), $id]);
        $undo = function () use ($pdo, $id) { $pdo->prepare("UPDATE dsm_txcorr SET active = 1, revoked_by = '', revoked_at = '', revoke_reason = '' WHERE id = ?")->execute([$id]); };
        try { $queued = txcRepublish_($db, $u, $r['period'], 'CABUT_KOREKSI #' . $id . ' · ' . $reason, $undo); } catch (Throwable $e) { throw $e; }
        audit_($u['nik'], 'TX_CORRECTION_REVOKE', '#' . $id . ' ' . $r['tx_ref'] . ' · ' . $reason);
        return ['ok' => true, 'queued' => $queued, 'id' => $id];
    });
}

/** Cabut banyak koreksi lepas sekaligus. Koreksi lepas tidak sedang diterapkan, jadi angka tidak berubah dan tidak perlu publikasi ulang. */
function apiTxCorrDrop($token, $ids, $reason = null) {
    $reason = text_($reason); if (mb_strlen($reason) < 5) fail_('Isi alasan pencabutan minimal 5 karakter.');
    if (is_string($ids)) $ids = json_decode($ids, true); $ids = is_array($ids) ? array_values(array_unique(array_filter(array_map('intval', $ids)))) : [];
    if (!$ids) fail_('Pilih minimal satu koreksi.'); if (count($ids) > 200) fail_('Maksimal 200 koreksi per proses.');
    return with_lock_(function () use ($token, $ids, $reason) {
        $db = snapshot_(); $u = adminGuard_($token, $db); txcSchema_(); txAttrSchema_(); $pdo = db_(); $in = implode(',', $ids);
        if (array_diff($ids, txcOrphanIds_()) || (int) $pdo->query("SELECT COUNT(*) FROM dsm_attr WHERE corr_id IN ($in)")->fetchColumn() > 0) fail_('Ada koreksi yang sekarang sudah terpasang di transaksinya. Muat ulang halaman, lalu cabut dari tab SUDAH DIKOREKSI.');
        $rows = $pdo->query("SELECT id, tx_ref, period, new_nik FROM dsm_txcorr WHERE active = 1 AND id IN ($in)")->fetchAll(PDO::FETCH_ASSOC); if (!$rows) fail_('Koreksi tidak ditemukan atau sudah dicabut.');
        foreach ($rows as $r) { assertPeriodOpen_($r['period']); if (!dbaCanManageNik_($u, $db, (string) $r['new_nik'])) fail_('Ada koreksi di luar kewenangan Admin.'); }
        $pdo->prepare("UPDATE dsm_txcorr SET active = 0, revoked_by = ?, revoked_at = ?, revoke_reason = ? WHERE active = 1 AND id IN ($in)")->execute([$u['nik'], iso_now(), mb_substr($reason, 0, 500)]);
        audit_($u['nik'], 'TX_CORRECTION_DROP', count($rows) . ' koreksi lepas · ' . implode(' ; ', array_map(fn($r) => '#' . $r['id'] . ' ' . $r['tx_ref'], array_slice($rows, 0, 40))) . ' · ' . $reason);
        return ['ok' => true, 'dropped' => count($rows)];
    });
}
