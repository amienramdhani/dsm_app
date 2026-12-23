<?php
/* DSM - Isi jawaban AI (2026-12-23). Mockup: doc/mockup/2026-12-23/dsm-ai-jawaban-v2.html
   Kalimat inti, 3 kartu, tabel, lalu KONDISI / PENGARUH TERBESAR / LANGKAH. Semua angka dihitung di sini, bukan oleh model AI.
   Blok 'tb': cols [h judul, k jenis (n angka, p persen), v tampil ('d' desktop saja, 'x' desktop + tombol LIHAT di HP, 's' desktop + kecil di bawah nama di HP)],
   rows [c isi, d kode dealer (baris bisa diklik), hl sorot], tot baris total. */

/** Pertanyaan contoh per jabatan: teks, fungsi, argumen. Dijawab langsung tanpa model AI dan tidak memotong jatah. */
const AI_ROLE_Q = [
    'SALES' => [['Saya kurang berapa dari target?', 'target_gap', ['me' => 1]], ['Dealer saya yang bulan lalu order, bulan ini belum', 'dealer_insight', ['mode' => 'lost']], ['KPI saya mana yang harus dikejar?', 'kpi_detail', []], ['Dealer saya yang stoknya menipis', 'dos_risk', ['status' => 'MENIPIS']]],
    'ASM' => [['Sales mana yang paling jauh dari target?', 'early_warning', ['level' => 'SALES', 'limit' => 40]], ['Dealer tim saya yang belum order bulan ini', 'dealer_insight', ['mode' => 'lost']], ['Dealer mana yang stoknya menipis?', 'dos_risk', ['status' => 'MENIPIS']]],
    'RGM' => [['Sub region mana yang tertinggal?', 'ranking', ['mode' => 'region']], ['Brand mana yang paling ketinggalan dari target?', 'brand_achievement', []], ['10 dealer prioritas kunjungan minggu ini', 'dealer_priority', ['limit' => 10]]],
];
function aiRoleKey_(string $role): string { return in_array($role, ['SALES', 'TELEMARKETING', 'SUPERVISOR'], true) ? 'SALES' : ($role === 'ASM' ? 'ASM' : 'RGM'); }
/** Pertanyaan contoh (per jabatan, daftar lain, pertanyaan lanjutan) -> [fungsi, argumen], atau null bila pertanyaan bebas. */
function aiSample_(string $q, array $brands): ?array {
    $k = aiQKey_($q);
    foreach (AI_ROLE_Q as $L) foreach ($L as $r) if (aiQKey_($r[0]) === $k) return [$r[1], $r[2]];
    $all = []; foreach (AI_GROUPS as $g) $all = array_merge($all, $g['items']); foreach (AI_FOLLOW as $f) $all = array_merge($all, $f);
    foreach ($brands as $b) $all[] = 'Dealer mana yang berpotensi menambah MOD ' . $b . '?';
    foreach ($all as $s) if (aiQKey_($s) === $k) { [$fn, $a] = aiRoute_($q, $brands); if ($fn === '') return null; $lm = aiLimitIn_($q); if ($lm > 0) $a['limit'] = $lm; return [$fn, $a]; }
    return null;
}

/* ---------- pembentuk blok ---------- */
function aiTb_(string $title, array $cols, array $rows, ?array $tot = null, string $more = ''): array { return ['t' => 'tb', 'title' => $title, 'cols' => $cols, 'rows' => $rows, 'tot' => $tot, 'more' => $more]; }
function aiK_(array $items): array { return ['t' => 'k3', 'items' => array_map(fn($i) => ['l' => $i[0], 'v' => $i[1], 's' => $i[2] ?? ''], $items)]; }
function aiConc_(string $k, string $p, string $l): array { return [['KONDISI', $k], ['PENGARUH TERBESAR', $p], ['LANGKAH', $l]]; }
function aiTgl_(?string $d): string { if (!$d || !preg_match('/^(\d{4})-(\d\d)-(\d\d)/', $d, $m)) return '—'; return (int) $m[3] . ' ' . ['', 'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'][(int) $m[2]] . ' ' . $m[1]; }
function aiPace_(array &$x): array { $e = aiEw_($x); $r = (float) ($e['run'] ?? 0); $d = (float) ($e['days'] ?? 0); return [$r, $d, max(0, $d - $r)]; }
/** Tiga kartu target: TARGET | AKTUAL, PROYEKSI, BUTUH / HARI. */
function aiTgtCards_(array &$x, float $t, float $a, string $unit = 'unit'): array {
    [$run, $days, $left] = aiPace_($x); $pr = aiProj_($a, $run, $days); $now = $run > 0 ? $a / $run : 0;
    if ($t <= 0) return aiK_([['SELL THRU', aiNum_($a) . ' ' . $unit, 'target belum ada'], ['PROYEKSI', $pr === null ? '—' : aiNum_($pr) . ' ' . $unit, 'akhir bulan'], ['RATA-RATA / HARI', aiNum_($now) . ' ' . $unit, aiNum_($run) . ' hari kerja']]);
    return aiK_([['TARGET | AKTUAL', aiNum_($t) . ' | ' . aiNum_($a), aiPct_($a / $t * 100) . ' tercapai'], ['PROYEKSI', $pr === null ? '—' : aiPct_($pr / $t * 100), 'akhir bulan'],
        $left > 0 ? ['BUTUH / HARI', aiNum_(max(0, $t - $a) / $left) . ' ' . $unit, 'sekarang ' . aiNum_($now) . ' / hari'] : ['KURANG', aiNum_(max(0, $t - $a)) . ' ' . $unit, 'hari kerja sudah habis']]);
}
/** Tabel pencapaian target + kesimpulan. $L: [n nama, t target|null, a aktual, x isi kolom tambahan]. $o: label, noun, title, verb, extra (kolom tambahan), more. */
function aiTargetView_(array &$x, array $L, array $o): array {
    [$run, $days, $left] = aiPace_($x);
    foreach ($L as &$r) { $r['t'] = $r['t'] && $r['t'] > 0 ? (float) $r['t'] : null; $r['ac'] = $r['t'] ? $r['a'] / $r['t'] * 100 : null; $p = aiProj_($r['a'], $run, $days); $r['pr'] = ($r['t'] && $p !== null) ? $p / $r['t'] * 100 : null; $r['gap'] = $r['t'] ? max(0, $r['t'] - $r['a']) : null; } unset($r);
    usort($L, fn($a, $b) => ($a['ac'] ?? 1e9) <=> ($b['ac'] ?? 1e9));
    $T = array_values(array_filter($L, fn($r) => $r['t'])); $tt = array_sum(array_column($T, 't')); $ta = array_sum(array_column($L, 'a')); $tg = array_sum(array_column($T, 'gap'));
    $big = null; foreach ($T as $r) if ($r['gap'] > 0 && (!$big || $r['gap'] > $big['gap'])) $big = $r;
    $second = null; foreach ($T as $r) if ($big && $r['n'] !== $big['n'] && $r['gap'] > 0) { $second = $r; break; }
    $ex = $o['extra'] ?? []; $n1 = fn($v) => $v === null ? '—' : aiNum_($v);
    $cols = array_merge([['h' => $o['label']], ['h' => 'TARGET', 'k' => 'n'], ['h' => 'AKTUAL', 'k' => 'n'], ['h' => 'KURANG', 'k' => 'n', 'v' => 'd'], ['h' => '% CAPAI', 'k' => 'p'], ['h' => '% PROYEKSI', 'k' => 'p']], $ex);
    $rows = array_map(fn($r) => ['c' => array_merge([$r['n'], $n1($r['t']), aiNum_($r['a']), $n1($r['gap']), aiPct_($r['ac']), aiPct_($r['pr'])], $r['x'] ?? []), 'hl' => $big && $r['n'] === $big['n'] && count($L) > 1 ? 1 : 0], $L);
    $aT = array_sum(array_column($T, 'a')); $pT = aiProj_($ta, $run, $days);
    $tot = count($L) > 1 ? array_merge(['TOTAL', $tt ? aiNum_($tt) : '—', aiNum_($ta), $tt ? aiNum_(max(0, $tt - $ta)) : '—', $tt ? aiPct_($ta / $tt * 100) : '—', $tt && $pT !== null ? aiPct_($pT / $tt * 100) : '—'], $o['xtot'] ?? array_fill(0, count($ex), '')) : null;
    $noun = $o['noun']; $conc = null;
    if ($T) {
        $bad = count(array_filter($T, fn($r) => ($left > 0 ? ($r['pr'] ?? 0) : $r['ac']) < 100)); $m = count($T);
        $k = $left > 0 ? ($bad ? $bad . ' dari ' . $m . ' ' . $noun . ' yang punya target diproyeksikan tidak mencapai target.' : 'Semua ' . $noun . ' diproyeksikan mencapai target.') : ($bad ? $bad . ' dari ' . $m . ' ' . $noun . ' belum mencapai target.' : 'Semua ' . $noun . ' sudah mencapai target.');
        if ($m === 1) $k = $left > 0 ? 'Dengan kecepatan sekarang, ' . $T[0]['n'] . ' selesai di ' . aiPct_($T[0]['pr']) . ' dari target.' : $T[0]['n'] . ' tercapai ' . aiPct_($T[0]['ac']) . '.';
        $p = $big ? $big['n'] . ' kurang ' . aiNum_($big['gap']) . ' unit' . ($m > 1 && $tg > 0 ? ', ' . aiPct_($big['gap'] / $tg * 100) . ' dari semua kekurangan.' : '.') : 'Tidak ada kekurangan target.';
        $l = $big ? $o['verb'] . ' ' . $big['n'] . ($second ? ', lalu ' . $second['n'] . ' yang kurang ' . aiNum_($second['gap']) . ' unit.' : '.') : 'Pertahankan kecepatan sekarang.';
        $conc = aiConc_($k, $p, $l);
    }
    return ['cards' => aiTgtCards_($x, (float) $tt, (float) $ta), 'table' => aiTb_($o['title'], $cols, $rows, $tot, $o['more'] ?? ''), 'conc' => $conc, 'low' => $T[0] ?? null, 'gap' => $tt ? max(0, $tt - $ta) : null, 'target' => $tt, 'aktual' => $ta];
}
/** Tabel daftar dealer (baris bisa diklik) + kesimpulan. $L: data dealer dari dashboard, sudah urut. */
function aiDealerView_(array &$x, array $L, int $all, string $title): array {
    $nm = aiSalesNm_($x); $n = count($L); $sum = 0; $old = 0; $max = null; $by = [];
    $rows = []; foreach ($L as $c) {
        $p = (float) ($c['previous']['qty'] ?? 0); $sum += $p; $j = $c['jeda'] ?? null; if ($j !== null && $j > 30) $old++; if ($j !== null && (!$max || $j > $max[0])) $max = [(int) $j, $c['nama']];
        $s = ($c['sales'] ?? '') ?: ($nm[(string) ($c['nik'] ?? '')] ?? '—'); $by[$s] = ($by[$s] ?? 0) + 1;
        $rows[] = ['c' => [(string) $c['id'], (string) $c['nama'], (string) (($c['bigRegion'] ?? '') ?: ($c['region'] ?? '')), $s, aiNum_($p), aiTgl_($c['last'] ?? null), $j === null ? '—' : (string) (int) $j], 'd' => (string) $c['id']];
    }
    $cols = [['h' => 'KODE'], ['h' => 'NAMA DEALER'], ['h' => 'REGION', 'v' => 'd'], ['h' => 'SALES', 'v' => 's'], ['h' => 'BULAN LALU', 'k' => 'n'], ['h' => 'ORDER TERAKHIR', 'k' => 'n', 'v' => 'd'], ['h' => 'JEDA HARI', 'k' => 'n']];
    arsort($by); $who = array_key_first($by); $conc = null;
    if ($n) {
        $h = min(5, (int) ceil($n / 2)); $hs = array_sum(array_map(fn($c) => (float) ($c['previous']['qty'] ?? 0), array_slice($L, 0, $h)));
        $conc = aiConc_($old ? $old . ' dealer di daftar ini sudah lebih dari 30 hari tidak order.' : ($max ? 'Jeda order terlama ' . $max[0] . ' hari.' : 'Belum ada catatan order terakhir.'),
            $n === 1 ? $L[0]['nama'] . ', ' . aiNum_($sum) . ' unit bulan lalu.' : ($sum > 0 ? $h . ' dealer teratas menyumbang ' . aiNum_($hs) . ' dari ' . aiNum_($sum) . ' unit bulan lalu.' : 'Dealer di daftar ini tidak order bulan lalu.'),
            'Mulai dari ' . $L[0]['nama'] . '.' . ($n > 1 && count($by) > 1 && $by[$who] > 1 ? ' ' . $who . ' memegang ' . $by[$who] . ' dealer di daftar ini.' : ' Klik baris dealer untuk menghubungi atau mencatat order.'));
    }
    return ['table' => aiTb_($title . ($all > $n ? ' · ' . $n . ' DARI ' . aiNum_($all) : ''), $cols, $rows), 'conc' => $conc, 'sum' => $sum, 'max' => $max, 'n' => $n];
}

/* ---------- jawaban baru ---------- */
/** "Kurang berapa dari target": per brand di cakupan aktif. */
function aiGap_(array &$x, string $region = '', bool $me = false): array {
    $r = aiBrands_($x, $region); $g = $r['data']['kurang_ke_target'] ?? null; $w = $me ? 'Anda' : $region;
    $r['summary'] = $g === null ? 'Target untuk cakupan ini belum tersedia.' : ($g > 0 ? ($w ? $w . ' kurang ' : 'Kurang ') . aiNum_($g) . ' unit dari target.' : ($w ? $w . ' sudah ' : 'Sudah ') . 'mencapai target.');
    return $r;
}
/** Satu brand: kurang berapa + dealer yang belum order brand itu. */
function aiBrandGap_(array &$x, string $brand, string $region = '', int $lim = 5): array {
    if ($brand === '') return aiGap_($x, $region);
    $b = null; foreach ($region !== '' ? aiRegBrands_($x, $region) : aiDash_($x)['brands'] ?? [] as $r) if (strcasecmp($r['brand'], $brand) === 0) $b = $r;
    $t = !empty($b['target']['exists']) ? (float) $b['target']['value'] : 0.0; $a = (float) ($b['current']['qty'] ?? 0);
    $d = aiNotOrder_($x, $brand, $region, $lim); [$run, $days, $left] = aiPace_($x); $pr = aiProj_($a, $run, $days); $n = (int) $d['data']['jumlah_belum_order']; $top = $d['data']['daftar_terbesar_bulan_lalu'];
    $sum = array_sum(array_column($top, 'qty_bulan_lalu')); $gap = max(0, $t - $a);
    $conc = aiConc_($t > 0 ? ($left > 0 ? 'Dengan kecepatan sekarang, ' . $brand . ' selesai di ' . aiPct_($pr === null ? null : $pr / $t * 100) . ' dari target.' : $brand . ' tercapai ' . aiPct_($a / $t * 100) . '.') : 'Target ' . $brand . ' belum tersedia.',
        aiNum_($n) . ' dealer belum order ' . $brand . ' bulan ini.', $top ? 'Mulai dari ' . count($top) . ' dealer ini. Bulan lalu mereka mengambil ' . aiNum_($sum) . ' unit dari semua brand.' : 'Semua dealer sudah order ' . $brand . '.');
    return ['data' => ['brand' => $brand, 'wilayah' => $region ?: 'semua', 'target' => $t ?: null, 'aktual' => $a, 'kurang' => $t ? $gap : null, 'capai_persen' => $t ? $a / $t * 100 : null, 'proyeksi_persen' => $t && $pr !== null ? $pr / $t * 100 : null, 'butuh_per_hari' => $t && $left > 0 ? $gap / $left : null, 'dealer_belum_order' => $n, 'dealer_teratas' => $top],
        'blocks' => array_merge([aiTgtCards_($x, $t, $a)], array_slice(array_values(array_filter($d['blocks'], fn($y) => $y['t'] === 'tb')), 0, 1)), 'conc' => $conc,
        'summary' => $brand . ($t ? ($gap > 0 ? ' kurang ' . aiNum_($gap) . ' unit' : ' sudah mencapai target') : ' ' . aiNum_($a) . ' unit, target belum ada') . ', ' . aiNum_($n) . ' dealer belum order ' . $brand . '.'];
}

/* ---------- kesimpulan oleh model AI (satu panggilan, tanpa memilih fungsi) ---------- */
function aiJsonCall_(string $sys, string $user): array {
    $ok = function (string $t): array { $t = preg_replace('/^```(?:json)?|```$/m', '', trim($t)); $j = json_decode(trim($t), true); if (!is_array($j)) throw new RuntimeException('Jawaban AI tidak terbaca.'); return $j; };
    $gem = function () use ($sys, $user, $ok) { $j = aiGemini_(['systemInstruction' => ['parts' => [['text' => $sys]]], 'contents' => [['role' => 'user', 'parts' => [['text' => $user]]]], 'generationConfig' => ['temperature' => 0.2, 'maxOutputTokens' => 1500, 'responseMimeType' => 'application/json']]);
        return $ok(implode('', array_map(fn($p) => (string) ($p['text'] ?? ''), $j['candidates'][0]['content']['parts'] ?? []))); };
    if (aiProvider_() === 'openai') {
        try { $j = aiOpenai_(['model' => aiOpenaiModel_(), 'messages' => [['role' => 'system', 'content' => $sys], ['role' => 'user', 'content' => $user]], 'response_format' => ['type' => 'json_object'], 'max_completion_tokens' => 4000]); return $ok((string) ($j['choices'][0]['message']['content'] ?? '')); }
        catch (Throwable $e) { if (aiGeminiKey_() === '') throw $e; }
    }
    return $gem();
}
/** Angka di teks AI harus ada di data (dibulatkan 0 atau 1 desimal). Angka 0-10 boleh. */
function aiNumsOk_(string $text, array $src): bool {
    $norm = fn(string $s) => (float) str_replace(',', '.', str_replace('.', '', $s)); $have = [];
    $walk = function ($v) use (&$walk, &$have, $norm) {
        if (is_array($v)) { foreach ($v as $k => $y) { if (is_string($k)) $walk($k); $walk($y); } return; }
        if (is_int($v) || is_float($v)) { $v = abs((float) $v); $have[(string) round($v)] = 1; $have[(string) round($v, 1)] = 1; return; }
        if (is_string($v) && preg_match_all('/\d+(?:\.\d{3})*(?:,\d+)?/', $v, $m)) foreach ($m[0] as $s) { $f = $norm($s); $have[(string) round($f)] = 1; $have[(string) round($f, 1)] = 1; }
    };
    $walk($src);
    if (preg_match_all('/\d+(?:\.\d{3})*(?:,\d+)?/', $text, $m)) foreach ($m[0] as $s) { $f = $norm($s); if ($f <= 10 && floor($f) == $f) continue; if (!isset($have[(string) round($f, 1)])) return false; }
    return true;
}
/** null = data tidak cocok dengan pertanyaan (harus dijawab lewat jalur AI penuh). */
function aiConcludeLlm_(string $q, array $r, array $x): ?array {
    $src = ['data' => $r['data'] ?? [], 'tabel' => array_map(fn($b) => ['judul' => $b['title'] ?? '', 'baris' => array_slice($b['rows'] ?? ($b['items'] ?? []), 0, 40)], $r['blocks'] ?? []), 'ringkas' => $r['conc'] ?? [], 'kalimat' => $r['summary'] ?? ''];
    $know = function_exists('aiKnowText_') ? aiKnowText_() : '';
    $sys = "Kamu DSM AI, asisten data penjualan distribusi. Tugasmu membaca DATA lalu menulis kesimpulan untuk PERTANYAAN.\n"
        . "Balas HANYA JSON: {\"cocok\": true atau false, \"kondisi\": \"...\", \"pengaruh\": \"...\", \"langkah\": \"...\"}.\n"
        . "cocok = false bila DATA tidak menjawab PERTANYAAN (misalnya menanyakan orang, wilayah, brand, tanggal, atau hal lain yang tidak ada di DATA).\n"
        . "kondisi = keadaan sekarang. pengaruh = hal di data yang paling besar pengaruhnya. langkah = tindakan yang disarankan, sebut nama dealer, brand, atau orang dari DATA. Masing-masing satu kalimat pendek, maksimal 18 kata, Bahasa Indonesia baku yang ramah, sapaan Anda.\n"
        . "Semua angka harus disalin dari DATA. Jangan menghitung angka baru dan jangan menebak penyebab di luar data. Tulis MOD, jangan DA atau Dealer Aktif. Tulis angka ribuan dengan titik dan desimal dengan koma."
        . ($know !== '' ? "\nPENGETAHUAN PERUSAHAAN:\n" . $know : '');
    $j = aiJsonCall_($sys, 'PERTANYAAN: ' . $q . "\nPERIODE: " . $x['period'] . "\nDATA: " . mb_substr((string) json_encode($src, JSON_UNESCAPED_UNICODE), 0, 14000));
    if (($j['cocok'] ?? true) === false || ($j['cocok'] ?? '') === 'false') return null;
    $t = array_map(fn($k) => trim(preg_replace('/\s+/', ' ', strip_tags((string) ($j[$k] ?? '')))), ['kondisi', 'pengaruh', 'langkah']);
    if (in_array('', $t, true)) throw new RuntimeException('Kesimpulan AI tidak lengkap.');
    if (!aiNumsOk_(implode(' ', $t), [$src, $q])) throw new RuntimeException('Angka kesimpulan AI tidak ada di data.');
    return aiConc_(...array_map(fn($s) => mb_substr($s, 0, 260), $t));
}
