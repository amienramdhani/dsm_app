<?php
/**
 * DOS Internal (2026-12-08).
 * Data harian (stok, incoming PO, ST 30 hari) dan master (item, gudang, harga modal) disimpan sebagai FILE di
 * storage/dos, BUKAN di database. Semua hitungan DOS dikerjakan di browser (pola sama dengan Generator ST).
 *
 * Akses tanpa akun DSM, lewat PIN:
 *  - PIN pribadi tim SCM  -> halaman SCM (upload, master, setelan, riwayat)
 *  - PIN lihat bersama    -> halaman lihat (hanya baca) untuk divisi lain
 * PIN disimpan sebagai HMAC (dengan PEPPER), tidak bisa dibaca ulang. Dicek di server (dos.php).
 * Kelola PIN: Admin > Super Admin (apiDosAdmin, apiDosAdminSave di file ini).
 */
require_once __DIR__ . '/js.php';

const DOS_KINDS = ['stok', 'po', 'st'];
const DOS_MASTERS = ['item', 'gudang', 'harga'];
const DOS_KIND_NAMA = ['stok' => 'Stok', 'po' => 'Incoming PO', 'st' => 'ST 30 hari', 'item' => 'Master Item', 'gudang' => 'Master Gudang', 'harga' => 'Harga Modal'];
const DOS_MASTER_COLS = ['item' => 8, 'gudang' => 5, 'harga' => 4]; // item: kode,item,brand,group,category,type,warna,kategori | gudang: kode,nama,region,company,devisi | harga: brand,type,harga,kategori (CONTINUE/NEW/EOL)
const DOS_MAX_ROWS = 80000;
const DOS_HIST_DAYS = 30;
const DOS_TOKEN_TTL = 1800;
const DOS_DEFAULT_GROUPS = ['HANDPHONE', 'TABLET'];

function dosDir_(string $sub = ''): string { return storage_dir_('dos' . ($sub !== '' ? '/' . $sub : '')); }

function dosLock_(callable $fn) {
    static $h = null, $depth = 0; // boleh dipanggil bersarang (satu proses, satu kunci)
    if ($depth === 0) {
        $h = fopen(dosDir_() . '/.lock', 'c');
        if (!$h) fail_('Folder penyimpanan DOS tidak bisa ditulis (storage/dos).');
        flock($h, LOCK_EX);
    }
    $depth++;
    try { return $fn(); } finally { $depth--; if ($depth === 0) { flock($h, LOCK_UN); fclose($h); $h = null; } }
}
function dosRead_(string $file, $def = []) {
    if (!is_file($file)) return $def;
    $x = json_decode((string) file_get_contents($file), true);
    if (!is_array($x)) fail_('File data DOS rusak (' . basename($file) . '). Hubungi Super Admin.');
    return $x;
}
function dosWrite_(string $file, $data): void {
    $tmp = $file . '.' . bin2hex(random_bytes(4)) . '.tmp';
    if (file_put_contents($tmp, json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)) === false) fail_('Gagal menyimpan file DOS (storage/dos tidak bisa ditulis).');
    rename($tmp, $file);
}
function dosB64_(string $s): string { return rtrim(strtr(base64_encode($s), '+/', '-_'), '='); }
function dosUnb64_(string $s): string { return (string) base64_decode(strtr($s, '-_', '+/')); }
function dosIp_(): string { return preg_replace('/[^0-9a-fA-F:.]/', '', (string) ($_SERVER['REMOTE_ADDR'] ?? 'cli')) ?: 'cli'; }
function dosU_(string $s): string { return mb_strtoupper(trim(preg_replace('/\s+/u', ' ', $s)), 'UTF-8'); }
function dosT_($s, int $max = 200): string { return mb_substr(trim(preg_replace('/\s+/u', ' ', (string) $s)), 0, $max, 'UTF-8'); }

// ------------------------------------------------------------------ PIN, sesi, log
function dosPepper_(): string {
    if (!defined('DSM_PEPPER') || DSM_PEPPER === '' || DSM_PEPPER === 'GANTI_DENGAN_PEPPER_ASLI_DARI_APPS_SCRIPT') fail_('Setup portal belum selesai.');
    return (string) DSM_PEPPER;
}
function dosPinHash_(string $pin, string $salt): string { return hash_hmac('sha256', $salt . '|' . $pin, dosPepper_()); }
function dosPins_(): array { $p = dosRead_(dosDir_() . '/pins.json', []); $p['scm'] = $p['scm'] ?? []; $p['view'] = $p['view'] ?? null; return $p; }
function dosPinsSave_(array $p): void { dosWrite_(dosDir_() . '/pins.json', $p); }
/** Cari pemilik PIN: ['role'=>'view'] atau ['role'=>'scm','id'=>..]. */
function dosPinFind_(array $pins, string $pin): ?array {
    $hit = null;
    if (is_array($pins['view']) && hash_equals((string) $pins['view']['hash'], dosPinHash_($pin, (string) $pins['view']['salt']))) $hit = ['role' => 'view'];
    foreach ($pins['scm'] as $p) {
        if (hash_equals((string) $p['hash'], dosPinHash_($pin, (string) $p['salt'])) && !empty($p['active'])) $hit = $hit ?: ['role' => 'scm', 'id' => (string) $p['id']];
    }
    return $hit;
}
function dosPinFindAny_(array $pins, string $pin): bool { // termasuk akun nonaktif: PIN baru tidak boleh bentrok
    if (is_array($pins['view']) && hash_equals((string) $pins['view']['hash'], dosPinHash_($pin, (string) $pins['view']['salt']))) return true;
    foreach ($pins['scm'] as $p) if (hash_equals((string) $p['hash'], dosPinHash_($pin, (string) $p['salt']))) return true;
    return false;
}
function dosPinNew_(array $pins): string {
    for ($i = 0; $i < 200; $i++) { $pin = (string) random_int(100000, 999999); if (!dosPinFindAny_($pins, $pin)) return $pin; }
    fail_('Gagal membuat PIN unik, coba lagi.');
}
function dosPinWeak_(string $p): bool {
    if (preg_match('/^(\d)\1{5}$/', $p) || preg_match('/^(\d{2})\1\1$/', $p) || preg_match('/^(\d{3})\1$/', $p)) return true;
    $a = true; $d = true;
    for ($i = 1; $i < 6; $i++) { if ((int) $p[$i] !== ((int) $p[$i - 1] + 1) % 10) $a = false; if ((int) $p[$i] !== ((int) $p[$i - 1] + 9) % 10) $d = false; }
    return $a || $d;
}
/* PIN ketikan Super Admin atau SCM sendiri: 6 angka, tidak mudah ditebak, unik. Kosong = dibuatkan otomatis (dikembalikan sebagai $gen). */
function dosPinChoose_(array $pins, $typed, ?bool &$gen = null): string {
    $t = trim((string) $typed);
    if ($t === '') { $gen = true; return dosPinNew_($pins); }
    $gen = false;
    if (!preg_match('/^\d{6}$/', $t)) fail_('PIN harus 6 angka.');
    if (dosPinWeak_($t)) fail_('PIN terlalu mudah ditebak (angka sama, berurutan, atau berulang). Pilih angka lain.');
    if (dosPinFindAny_($pins, $t)) fail_('PIN ini tidak bisa dipakai. Pilih angka lain.');
    return $t;
}
function dosPinEntry_(string $pin): array { $salt = bin2hex(random_bytes(8)); return ['salt' => $salt, 'hash' => dosPinHash_($pin, $salt)]; }

function dosFailGet_(string $ip): array { $f = dosRead_(dosDir_() . '/fail.json', []); return $f[$ip] ?? ['n' => 0, 'until' => 0]; }
function dosFailAdd_(string $ip): void {
    dosLock_(function () use ($ip) {
        $f = dosRead_(dosDir_() . '/fail.json', []);
        $now = time();
        foreach ($f as $k => $v) if (($v['until'] ?? 0) < $now && ($v['t'] ?? 0) < $now - 86400) unset($f[$k]);
        $e = $f[$ip] ?? ['n' => 0, 'until' => 0];
        $e['n'] = (int) $e['n'] + 1; $e['t'] = $now;
        if ($e['n'] >= 5) { $e['until'] = $now + 900; $e['n'] = 0; }
        $f[$ip] = $e;
        dosWrite_(dosDir_() . '/fail.json', $f);
    });
}
function dosFailClear_(string $ip): void {
    dosLock_(function () use ($ip) { $f = dosRead_(dosDir_() . '/fail.json', []); if (isset($f[$ip])) { unset($f[$ip]); dosWrite_(dosDir_() . '/fail.json', $f); } });
}

function dosLog_(string $who, string $act, string $res = ''): void {
    dosLock_(function () use ($who, $act, $res) {
        $f = dosDir_() . '/log.json'; $l = dosRead_($f, []);
        array_unshift($l, [date('c'), dosT_($who, 80), dosT_($act, 120), dosT_($res, 240)]);
        dosWrite_($f, array_slice($l, 0, 500));
    });
}

function dosToken_(array $who): string {
    $pins = dosPins_(); $ver = 0;
    if ($who['role'] === 'view') $ver = (int) ($pins['view']['ver'] ?? 0);
    else foreach ($pins['scm'] as $p) if ((string) $p['id'] === (string) $who['id']) $ver = (int) ($p['ver'] ?? 0);
    $pl = dosB64_(json_encode([$who['role'], (string) ($who['id'] ?? ''), $ver, time() + DOS_TOKEN_TTL]));
    return $pl . '.' . dosB64_(hash_hmac('sha256', $pl, dosPepper_(), true));
}
/** Cek token; hasil: ['role','id','nama']. */
function dosAuth_($t): array {
    $err = 'Sesi habis. Masuk lagi dengan PIN.';
    if (!is_string($t) || substr_count($t, '.') !== 1) fail_($err);
    [$pl, $sig] = explode('.', $t);
    if (!hash_equals(dosB64_(hash_hmac('sha256', $pl, dosPepper_(), true)), $sig)) fail_($err);
    $x = json_decode(dosUnb64_($pl), true);
    if (!is_array($x) || count($x) !== 4 || (int) $x[3] < time()) fail_($err);
    $pins = dosPins_();
    if ($x[0] === 'view') {
        if (!is_array($pins['view']) || (int) ($pins['view']['ver'] ?? 0) !== (int) $x[2]) fail_($err);
        return ['role' => 'view', 'id' => '', 'nama' => 'Divisi lain'];
    }
    if ($x[0] === 'scm') foreach ($pins['scm'] as $p) {
        if ((string) $p['id'] === (string) $x[1] && !empty($p['active']) && (int) ($p['ver'] ?? 0) === (int) $x[2]) return ['role' => 'scm', 'id' => (string) $p['id'], 'nama' => (string) $p['nama']];
    }
    fail_($err);
}
function dosLogin_($pin): array {
    $ip = dosIp_(); $f = dosFailGet_($ip);
    if ((int) ($f['until'] ?? 0) > time()) fail_('Terlalu banyak PIN salah. Coba lagi dalam ' . (int) ceil(((int) $f['until'] - time()) / 60) . ' menit.');
    $pin = is_string($pin) ? trim($pin) : '';
    $hit = preg_match('/^\d{6}$/', $pin) ? dosPinFind_(dosPins_(), $pin) : null;
    if (!$hit) { dosFailAdd_($ip); fail_('PIN salah.'); }
    dosFailClear_($ip);
    $nama = 'Divisi lain';
    if ($hit['role'] === 'scm') {
        dosLock_(function () use ($hit, &$nama) {
            $p = dosPins_();
            foreach ($p['scm'] as &$e) if ((string) $e['id'] === $hit['id']) { $e['last'] = date('c'); $e['count'] = (int) ($e['count'] ?? 0) + 1; $nama = (string) $e['nama']; }
            unset($e); dosPinsSave_($p);
        });
        dosLog_($nama . ' (SCM)', 'Masuk', 'PIN benar');
    }
    return ['t' => dosToken_($hit), 'role' => $hit['role'], 'nama' => $nama];
}

// ------------------------------------------------------------------ penyimpanan versi (riwayat)
function dosHistIndex_(): array { return dosRead_(dosDir_('hist') . '/index.json', []); }
function dosCurFile_(string $kind): string { return dosDir_() . '/cur_' . $kind . '.json'; }
function dosCur_(string $kind): ?array { $f = dosCurFile_($kind); return is_file($f) ? dosRead_($f, null) : null; }

/** Simpan satu versi: file riwayat + salinan aktif + indeks. $meta: ringkasan untuk daftar riwayat. */
function dosStore_(string $kind, array $payload, array $meta, string $who): array {
    return dosLock_(function () use ($kind, $payload, $meta, $who) {
        $id = date('Ymd-His') . '_' . $kind . '_' . bin2hex(random_bytes(2));
        $payload['id'] = $id; $payload['at'] = date('c'); $payload['by'] = $who;
        dosWrite_(dosDir_('hist') . '/' . $id . '.json', $payload);
        dosWrite_(dosCurFile_($kind), $payload);
        $idx = dosHistIndex_();
        array_unshift($idx, ['id' => $id, 'kind' => $kind, 'at' => $payload['at'], 'by' => $who] + $meta);
        // bersihkan: > 30 hari dibuang, tapi 3 versi terakhir tiap jenis selalu disimpan
        $keep = []; $n = [];
        $limit = time() - DOS_HIST_DAYS * 86400;
        foreach ($idx as $e) {
            $k = (string) $e['kind']; $n[$k] = ($n[$k] ?? 0) + 1;
            if ($n[$k] <= 3 || strtotime((string) $e['at']) >= $limit) $keep[] = $e;
            else @unlink(dosDir_('hist') . '/' . $e['id'] . '.json');
        }
        dosWrite_(dosDir_('hist') . '/index.json', $keep);
        return $payload;
    });
}

function dosDate_($s): string {
    $s = trim((string) $s);
    if (!preg_match('/^(\d{4})-(\d{2})-(\d{2})$/', $s, $m) || !checkdate((int) $m[2], (int) $m[3], (int) $m[1])) fail_('Tanggal tidak valid: "' . dosT_($s, 20) . '". Format yang dipakai: 2026-12-08.');
    return $s;
}

/** Bersihkan baris [gudang, kode, qty]; baris sama dijumlahkan. */
function dosCleanRows_($rows): array {
    if (!is_array($rows) || !$rows) fail_('Tidak ada baris data.');
    if (count($rows) > DOS_MAX_ROWS) fail_('Terlalu banyak baris (maksimal ' . DOS_MAX_ROWS . ').');
    $agg = []; $skip = 0;
    foreach ($rows as $r) {
        if (!is_array($r) || count($r) < 3) { $skip++; continue; }
        $g = dosU_((string) $r[0]); $k = dosU_((string) $r[1]);
        if ($g === '' || $k === '' || !is_numeric($r[2])) { $skip++; continue; }
        $key = $g . "\t" . $k;
        $agg[$key] = ($agg[$key] ?? 0) + (float) $r[2];
    }
    if (!$agg) fail_('Tidak ada baris yang valid (gudang, kode barang, dan jumlah harus terisi).');
    $out = []; $tot = 0;
    foreach ($agg as $key => $q) { [$g, $k] = explode("\t", (string) $key); $q = round($q, 2); $q = $q == floor($q) ? (int) $q : $q; $tot += $q; $out[] = [$g, (string) $k, $q]; }
    return ['rows' => $out, 'total' => $tot, 'skip' => $skip];
}

/** Periksa data harian tanpa menyimpan. Hasil: [isi, ringkasan]. */
function dosPrepDaily_(string $kind, array $in): array {
    if (!in_array($kind, DOS_KINDS, true)) fail_('Jenis data tidak dikenal.');
    $c = dosCleanRows_($in['rows'] ?? null);
    $p = ['kind' => $kind, 'fname' => dosT_($in['fname'] ?? '', 120), 'rows' => $c['rows'], 'count' => count($c['rows']), 'total' => $c['total'],
        'warn' => array_slice(array_map(fn($w) => dosT_($w, 300), is_array($in['warn'] ?? null) ? $in['warn'] : []), 0, 12)];
    if ($kind === 'st') {
        $p['from'] = dosDate_($in['from'] ?? ''); $p['to'] = dosDate_($in['to'] ?? '');
        if ($p['from'] > $p['to']) fail_('Periode ST salah: tanggal "dari" lebih besar dari "sampai".');
        if ((strtotime($p['to']) - strtotime($p['from'])) / 86400 > 400) fail_('Periode ST terlalu panjang.');
        $meta = ['from' => $p['from'], 'to' => $p['to']];
    } else { $p['date'] = dosDate_($in['date'] ?? ''); $meta = ['date' => $p['date']]; }
    $meta += ['fname' => $p['fname'], 'count' => $p['count'], 'total' => $p['total'], 'warn' => count($p['warn'])];
    return [$p, $meta];
}
function dosSaveDaily_(array $auth, string $kind, array $in): array {
    [$p, $meta] = dosPrepDaily_($kind, $in);
    $prev = dosCur_($kind);
    $s = dosStore_($kind, $p, $meta, $auth['nama']);
    dosLog_($auth['nama'] . ' (SCM)', 'Upload ' . DOS_KIND_NAMA[$kind], number_format($p['count'], 0, ',', '.') . ' baris' . ($p['warn'] ? ' · ' . count($p['warn']) . ' catatan' : ''));
    return ['id' => $s['id'], 'count' => $p['count'], 'total' => $p['total'], 'prevTotal' => $prev['total'] ?? null];
}

function dosCleanMaster_(string $kind, $rows): array {
    $n = DOS_MASTER_COLS[$kind];
    if (!is_array($rows) || !$rows) fail_('Master kosong. File tidak terbaca atau kolom tidak sesuai.');
    if (count($rows) > 60000) fail_('Master terlalu besar (maksimal 60.000 baris).');
    $out = []; $dup = 0; $seen = []; $bad = 0;
    foreach ($rows as $r) {
        if (!is_array($r)) { $bad++; continue; }
        $r = array_pad(array_values($r), $n, '');
        if ($kind === 'item') $c = [dosU_((string) $r[0]), dosT_($r[1]), dosU_((string) $r[2]), dosU_((string) $r[3]), dosU_((string) $r[4]), dosU_((string) $r[5]), dosU_((string) $r[6]), dosU_((string) $r[7])];
        elseif ($kind === 'gudang') { $dv = dosU_((string) $r[4]); $c = [dosU_((string) $r[0]), dosT_($r[1]), dosU_((string) $r[2]), dosU_((string) $r[3]), in_array($dv, ['OFFLINE', 'ONLINE'], true) ? $dv : '']; }
        else { $h = is_numeric($r[2]) ? round((float) $r[2], 2) : 0; $kt = dosU_(dosT_($r[3], 40)); if ($h <= 0 && $kt === '') { $bad++; continue; } $c = [dosU_((string) $r[0]), dosU_((string) $r[1]), max(0, $h), $kt]; }
        $key = $kind === 'harga' ? $c[0] . '|' . $c[1] : $c[0];
        if ($key === '' || ($kind === 'harga' && ($c[0] === '' || $c[1] === ''))) { $bad++; continue; }
        if (isset($seen[$key])) { $dup++; $out[$seen[$key]] = $c; continue; }
        $seen[$key] = count($out); $out[] = $c;
    }
    if (!$out) fail_('Tidak ada baris master yang valid.');
    return ['rows' => $out, 'dup' => $dup, 'bad' => $bad];
}
function dosSaveMaster_(array $auth, string $kind, array $in): array {
    if (!in_array($kind, DOS_MASTERS, true)) fail_('Jenis master tidak dikenal.');
    $c = dosCleanMaster_($kind, $in['rows'] ?? null);
    $p = ['kind' => $kind, 'fname' => dosT_($in['fname'] ?? '', 120), 'rows' => $c['rows'], 'count' => count($c['rows'])];
    $prev = dosCur_($kind);
    $s = dosStore_($kind, $p, ['fname' => $p['fname'], 'count' => $p['count'], 'warn' => $c['dup'] + $c['bad']], $auth['nama']);
    dosLog_($auth['nama'] . ' (SCM)', 'Upload ' . DOS_KIND_NAMA[$kind], $p['count'] . ' baris' . ($c['dup'] ? ' · ' . $c['dup'] . ' dobel digabung' : '') . ($c['bad'] ? ' · ' . $c['bad'] . ' baris dibuang' : ''));
    return ['id' => $s['id'], 'count' => $p['count'], 'dup' => $c['dup'], 'bad' => $c['bad'], 'prevCount' => $prev['count'] ?? null];
}

/** Simpan satu file berisi banyak data sekaligus. Semua diperiksa dulu; bila satu gagal, tidak ada yang tersimpan. Master yang isinya sama tidak disimpan ulang. */
function dosSaveAll_(array $auth, array $in): array {
    $items = $in['items'] ?? null; $fname = dosT_($in['fname'] ?? '', 120);
    if (!is_array($items) || !$items || count($items) > 6) fail_('Tidak ada data untuk disimpan.');
    $siap = [];
    foreach ($items as $it) {
        $kind = is_array($it) ? (string) ($it['kind'] ?? '') : '';
        if (isset($siap[$kind])) fail_('Jenis data dobel dalam satu file.');
        if (in_array($kind, DOS_KINDS, true)) $siap[$kind] = dosPrepDaily_($kind, ['fname' => $fname] + $it);
        elseif (in_array($kind, DOS_MASTERS, true)) { $c = dosCleanMaster_($kind, $it['rows'] ?? null); $siap[$kind] = [['kind' => $kind, 'fname' => $fname, 'rows' => $c['rows'], 'count' => count($c['rows'])], ['fname' => $fname, 'count' => count($c['rows']), 'warn' => $c['dup'] + $c['bad']]]; }
        else fail_('Jenis data tidak dikenal.');
    }
    $out = []; $nama = [];
    foreach (array_merge(DOS_MASTERS, DOS_KINDS) as $kind) if (isset($siap[$kind])) {
        [$p, $meta] = $siap[$kind];
        if (in_array($kind, DOS_MASTERS, true)) { $cur = dosCur_($kind); if ($cur && json_encode($cur['rows'] ?? null) === json_encode($p['rows'])) { $out[$kind] = ['count' => $p['count'], 'same' => true]; continue; } }
        dosStore_($kind, $p, $meta, $auth['nama']); $out[$kind] = ['count' => $p['count'], 'same' => false]; $nama[] = DOS_KIND_NAMA[$kind];
    }
    dosLog_($auth['nama'] . ' (SCM)', 'Upload file harian', ($nama ? implode(', ', $nama) : 'Tidak ada perubahan') . ($fname !== '' ? ' · ' . $fname : ''));
    return ['saved' => $out];
}

function dosRestore_(array $auth, $id): array {
    $id = (string) $id;
    if (!preg_match('/^[0-9]{8}-[0-9]{6}_[a-z]+_[0-9a-f]{4}$/', $id)) fail_('Versi tidak valid.');
    return dosLock_(function () use ($auth, $id) {
        $e = null; foreach (dosHistIndex_() as $x) if ($x['id'] === $id) $e = $x;
        $f = dosDir_('hist') . '/' . $id . '.json';
        if (!$e || !is_file($f)) fail_('Versi ini sudah tidak tersimpan.');
        $cur = dosCur_((string) $e['kind']);
        if ($cur && ($cur['id'] ?? '') === $id) fail_('Versi ini sudah aktif.');
        $p = dosRead_($f, null);
        dosWrite_(dosCurFile_((string) $e['kind']), $p);
        dosLog_($auth['nama'] . ' (SCM)', 'Pulihkan ' . DOS_KIND_NAMA[$e['kind']], date('d M Y H:i', strtotime((string) $e['at'])) . ' · ' . $e['by']);
        return ['kind' => $e['kind']];
    });
}

// ------------------------------------------------------------------ setelan tampilan
function dosSettings_(): array {
    $s = dosRead_(dosDir_() . '/settings.json', []);
    $g = is_array($s['groups'] ?? null) ? $s['groups'] : null;
    if ($g === null) { $g = []; foreach (DOS_DEFAULT_GROUPS as $n) $g[$n] = ['show' => true, 'def' => true]; $s['default'] = true; }
    return ['groups' => $g, 'by' => (string) ($s['by'] ?? ''), 'at' => (string) ($s['at'] ?? ''), 'default' => !empty($s['default'])];
}
function dosAllowed_(array $set): array { $a = []; foreach ($set['groups'] as $n => $v) if (!empty($v['show'])) $a[] = (string) $n; return $a; }
function dosSaveSettings_(array $auth, $groups): array {
    if (!is_array($groups) || !$groups) fail_('Setelan kosong.');
    $g = []; $show = 0; $def = 0;
    foreach ($groups as $n => $v) {
        $n = dosU_((string) $n); if ($n === '' || !is_array($v)) continue;
        $s = !empty($v['show']); $d = $s && !empty($v['def']);
        $g[$n] = ['show' => $s, 'def' => $d]; $show += $s ? 1 : 0; $def += $d ? 1 : 0;
    }
    if ($show < 1) fail_('Pilih minimal satu Product Group yang ditampilkan.');
    if ($def < 1) fail_('Pilih minimal satu Product Group sebagai default (dari yang ditampilkan).');
    dosLock_(function () use ($g, $auth) { dosWrite_(dosDir_() . '/settings.json', ['groups' => $g, 'by' => $auth['nama'], 'at' => date('c')]); });
    dosLog_($auth['nama'] . ' (SCM)', 'Ubah setelan tampilan', 'Tampil: ' . implode(', ', array_keys(array_filter($g, fn($x) => $x['show']))));
    return dosSettings_();
}

// ------------------------------------------------------------------ data untuk halaman
function dosData_(array $auth): array {
    $set = dosSettings_(); $allow = array_flip(dosAllowed_($set));
    $item = dosCur_('item'); $gud = dosCur_('gudang'); $har = dosCur_('harga');
    $cur = []; foreach (DOS_KINDS as $k) $cur[$k] = dosCur_($k);
    $meta = fn($m) => $m ? array_diff_key($m, ['rows' => 1]) : null;
    $out = ['role' => $auth['role'], 'nama' => $auth['nama'], 'settings' => $set + ['allowed' => array_keys($allow)], 'server' => date('c')];
    if ($auth['role'] === 'view') {
        // Divisi lain hanya menerima Product Group yang ditampilkan SCM. Kode yang tidak ada di master tetap ikut.
        $grp = []; if ($item) foreach ($item['rows'] as $r) $grp[$r[0]] = $r[3];
        $used = [];
        foreach (DOS_KINDS as $k) if ($cur[$k]) {
            $rows = [];
            foreach ($cur[$k]['rows'] as $r) { $gr = $grp[$r[1]] ?? null; if ($gr !== null && !isset($allow[$gr])) continue; $rows[] = $r; $used[$r[1]] = 1; }
            $cur[$k]['rows'] = $rows;
        }
        if ($item) $item['rows'] = array_values(array_filter($item['rows'], fn($r) => isset($used[$r[0]])));
    }
    $out['masters'] = ['item' => $item, 'gudang' => $gud, 'harga' => $har];
    $out['cur'] = $cur;
    if ($auth['role'] === 'scm') {
        $out['hist'] = array_slice(dosHistIndex_(), 0, 80);
        $out['log'] = array_slice(dosRead_(dosDir_() . '/log.json', []), 0, 80);
    }
    return $out;
}

function dosApi_(string $a, array $in): array {
    if ($a === 'login') return dosLogin_($in['pin'] ?? '');
    $auth = dosAuth_($in['t'] ?? null);
    $r = [];
    if ($a === 'data') $r = dosData_($auth);
    elseif ($a === 'ping') $r = ['role' => $auth['role'], 'nama' => $auth['nama']];
    else {
        if ($auth['role'] !== 'scm') fail_('Halaman ini hanya untuk melihat data.');
        if ($a === 'save') $r = dosSaveDaily_($auth, (string) ($in['kind'] ?? ''), $in);
        elseif ($a === 'master') $r = dosSaveMaster_($auth, (string) ($in['kind'] ?? ''), $in);
        elseif ($a === 'saveAll') $r = dosSaveAll_($auth, $in);
        elseif ($a === 'settings') $r = dosSaveSettings_($auth, $in['groups'] ?? null);
        elseif ($a === 'restore') $r = dosRestore_($auth, $in['id'] ?? '');
        elseif ($a === 'pin') $r = dosChangeOwnPin_($auth, (string) ($in['old'] ?? ''), (string) ($in['new'] ?? ''));
        else fail_('Perintah tidak dikenal.');
    }
    $r['t'] = dosToken_($auth); // sesi diperpanjang tiap aktivitas
    return $r;
}

function dosChangeOwnPin_(array $auth, string $old, string $new): array {
    if (!preg_match('/^\d{6}$/', $new)) fail_('PIN baru harus 6 angka.');
    if (dosPinWeak_($new)) fail_('PIN terlalu mudah ditebak (angka sama, berurutan, atau berulang). Pilih angka lain.');
    return dosLock_(function () use ($auth, $old, $new) {
        $pins = dosPins_(); $i = null;
        foreach ($pins['scm'] as $k => $p) if ((string) $p['id'] === $auth['id']) $i = $k;
        if ($i === null || !hash_equals((string) $pins['scm'][$i]['hash'], dosPinHash_($old, (string) $pins['scm'][$i]['salt']))) fail_('PIN lama salah.');
        if (dosPinFindAny_($pins, $new)) fail_('PIN ini tidak bisa dipakai. Pilih angka lain.');
        $pins['scm'][$i] = array_merge($pins['scm'][$i], dosPinEntry_($new), ['ver' => (int) ($pins['scm'][$i]['ver'] ?? 0) + 1]);
        dosPinsSave_($pins);
        dosLog_($auth['nama'] . ' (SCM)', 'Ganti PIN sendiri', '');
        return ['relogin' => true];
    });
}

// ------------------------------------------------------------------ Admin DSM (Super Admin)
function dosAdminGuard_($token): array {
    $u = adminGuard_($token);
    if ($u['role'] !== 'SUPER ADMIN') fail_('Hanya Super Admin yang bisa mengelola akses DOS Internal.');
    return $u;
}
function dosAdminState_(): array {
    $pins = dosPins_(); $scm = [];
    foreach ($pins['scm'] as $p) $scm[] = ['id' => (string) $p['id'], 'nama' => (string) $p['nama'], 'active' => !empty($p['active']), 'last' => (string) ($p['last'] ?? ''), 'count' => (int) ($p['count'] ?? 0)];
    $locks = []; $now = time();
    foreach (dosRead_(dosDir_() . '/fail.json', []) as $ip => $v) if ((int) ($v['until'] ?? 0) > $now) $locks[] = ['ip' => (string) $ip, 'sisa' => (int) ceil(((int) $v['until'] - $now) / 60)];
    return ['scm' => $scm, 'view' => $pins['view'] ? ['at' => (string) ($pins['view']['at'] ?? ''), 'by' => (string) ($pins['view']['by'] ?? '')] : null,
        'locks' => $locks, 'log' => array_slice(dosRead_(dosDir_() . '/log.json', []), 0, 60)];
}
function apiDosAdmin($token) { dosAdminGuard_($token); return dosAdminState_(); }
function apiDosAdminSave($token, $in) {
    $u = dosAdminGuard_($token); $in = is_array($in) ? $in : [];
    $op = (string) ($in['op'] ?? ''); $who = 'Super Admin ' . (string) ($u['nama'] ?? $u['nik']); $pin = null; $gen = true;
    dosLock_(function () use ($op, $in, $who, &$pin, &$gen) {
        $pins = dosPins_();
        if ($op === 'add') {
            $nama = dosT_($in['nama'] ?? '', 60); if (mb_strlen($nama) < 2) fail_('Nama minimal 2 huruf.');
            $pin = dosPinChoose_($pins, $in['pin'] ?? '', $gen);
            $pins['scm'][] = ['id' => 's' . bin2hex(random_bytes(4)), 'nama' => $nama, 'active' => true, 'at' => date('c'), 'last' => '', 'count' => 0, 'ver' => 1] + dosPinEntry_($pin);
            dosLog_($who, 'Tambah orang SCM', $nama);
        } elseif ($op === 'reset' || $op === 'active') {
            $f = false;
            foreach ($pins['scm'] as &$p) if ((string) $p['id'] === (string) ($in['id'] ?? '')) {
                $f = true;
                if ($op === 'reset') { $pin = dosPinChoose_($pins, $in['pin'] ?? '', $gen); $p = array_merge($p, dosPinEntry_($pin), ['ver' => (int) ($p['ver'] ?? 0) + 1]); dosLog_($who, 'Atur ulang PIN', (string) $p['nama']); }
                else { $p['active'] = !empty($in['active']); dosLog_($who, !empty($in['active']) ? 'Aktifkan akun SCM' : 'Nonaktifkan akun SCM', (string) $p['nama']); }
            }
            unset($p);
            if (!$f) fail_('Akun SCM tidak ditemukan.');
        } elseif ($op === 'viewReset') {
            $pin = dosPinChoose_($pins, $in['pin'] ?? '', $gen);
            $pins['view'] = dosPinEntry_($pin) + ['ver' => (int) ($pins['view']['ver'] ?? 0) + 1, 'at' => date('c'), 'by' => $who];
            dosLog_($who, 'Atur ulang PIN lihat', '');
        } elseif ($op === 'unlock') {
            $f = dosRead_(dosDir_() . '/fail.json', []); unset($f[(string) ($in['ip'] ?? '')]); dosWrite_(dosDir_() . '/fail.json', $f);
            dosLog_($who, 'Buka kunci', (string) ($in['ip'] ?? ''));
            return;
        } else fail_('Perintah tidak dikenal.');
        dosPinsSave_($pins);
    });
    return ['pin' => $gen ? $pin : null, 'custom' => $pin !== null && !$gen, 'state' => dosAdminState_()];
}
