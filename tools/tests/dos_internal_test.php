<?php
// php tools/tests/dos_internal_test.php  — uji lib/dos_internal.php (tanpa database)
$tmp = sys_get_temp_dir() . '/dsm_dos_test_' . getmypid(); @mkdir($tmp, 0775, true);
define('DSM_STORAGE', "$tmp/storage"); define('DSM_PEPPER', 'pepper-uji');
require __DIR__ . '/../../lib/data.php';
require __DIR__ . '/../../lib/dos_internal.php';
$ROLE = 'SUPER ADMIN';
function adminGuard_($t, $db = null) { global $ROLE; return ['role' => $ROLE, 'nik' => '1', 'nama' => 'Ary']; }
$ok = 0; $bad = 0;
function t($n, $c) { global $ok, $bad; if ($c) { $ok++; echo "  ok  $n\n"; } else { $bad++; echo "FAIL  $n\n"; } }
function thrown(callable $f): string { try { $f(); } catch (AppError $e) { return $e->getMessage(); } return ''; }
$_SERVER['REMOTE_ADDR'] = '10.0.0.1';

// --- PIN & akun
$r = apiDosAdminSave('x', ['op' => 'add', 'nama' => 'Budi']); $pin = $r['pin'];
t('PIN 6 angka dibuat', preg_match('/^\d{6}$/', $pin) === 1);
$vp = apiDosAdminSave('x', ['op' => 'viewReset'])['pin'];
t('PIN lihat beda dari PIN SCM', $vp !== $pin);
t('hash PIN tidak menyimpan PIN asli', strpos(file_get_contents(DSM_STORAGE . '/dos/pins.json'), $pin) === false);
$m = thrown(fn() => dosApi_('login', ['pin' => '000000'])); t('PIN salah ditolak', $m === 'PIN salah.');
$L = dosApi_('login', ['pin' => $pin]); t('login SCM', $L['role'] === 'scm' && $L['nama'] === 'Budi');
$V = dosApi_('login', ['pin' => $vp]); t('login lihat', $V['role'] === 'view');
for ($i = 0; $i < 5; $i++) thrown(fn() => dosApi_('login', ['pin' => '111111']));
$m = thrown(fn() => dosApi_('login', ['pin' => $pin])); t('terkunci setelah 5 salah (PIN benar pun ditolak)', strpos($m, 'Terlalu banyak') === 0);
t('daftar kunci di Admin', count(apiDosAdmin('x')['locks']) === 1);
apiDosAdminSave('x', ['op' => 'unlock', 'ip' => '10.0.0.1']);
t('buka kunci', dosApi_('login', ['pin' => $pin])['role'] === 'scm');
$m = thrown(fn() => dosApi_('data', ['t' => $L['t'] . 'x'])); t('token rusak ditolak', strpos($m, 'Sesi habis') === 0);

// --- master
$t = $L['t']; $vt = $V['t'];
$item = [['FG-1', 'ITEL A80 BLACK', 'itel', 'handphone', 'HANDPHONE', 'A80', 'black', 'continue'], ['FG-2', 'GIFT BOX', 'ITEL', 'GIFT', 'GIFT', 'BOX', '', ''], ['FG-1', 'ITEL A80 BLACK', 'ITEL', 'HANDPHONE', 'HANDPHONE', 'A80', 'BLACK', 'CONTINUE'], ['FG-3', 'TAB X', 'ZTE', 'TABLET', 'TABLET', 'X1', 'GREY', 'NEW']];
$r = dosApi_('master', ['t' => $t, 'kind' => 'item', 'rows' => $item, 'fname' => 'mi.xlsx']);
t('master item: kode dobel digabung', $r['count'] === 3 && $r['dup'] === 1);
dosApi_('master', ['t' => $t, 'kind' => 'gudang', 'rows' => [['GMJKT', 'JKT', 'jakarta', 'PT MSI', 'offline'], ['GBO', 'ONLINE', 'online', 'PT MSI', 'online'], ['GTSBY', 'SBY', 'JATIM', 'CV TOP', 'x']]]);
dosApi_('master', ['t' => $t, 'kind' => 'harga', 'rows' => [['itel', 'a80', '1350000'], ['', 'x', 5], ['ZTE', 'X1', 'abc']]]);
$d = dosApi_('data', ['t' => $t]);
t('gudang: devisi tidak valid dikosongkan, huruf besar', $d['masters']['gudang']['rows'][2][4] === '' && $d['masters']['gudang']['rows'][0][4] === 'OFFLINE');
t('harga: baris rusak dibuang', $d['masters']['harga']['count'] === 1);
t('master item huruf besar', $d['masters']['item']['rows'][0][2] === 'ITEL' && $d['masters']['item']['rows'][0][5] === 'A80');

// --- harian
$stok = [['GMJKT', 'FG-1', 10], ['gmjkt', 'fg-1', 5], ['GBO', 'FG-2', 7], ['GBO', 'FG-3', 3], ['GBO', 'FG-9', 2], ['', 'X', 1], ['GBO', 'FG-3', 'abc']];
$r = dosApi_('save', ['t' => $t, 'kind' => 'stok', 'date' => '2026-12-08', 'rows' => $stok, 'fname' => 's.xlsx', 'warn' => ['contoh']]);
t('stok: baris sama dijumlah, baris rusak dibuang', $r['count'] === 4 && $r['total'] === 27);
t('tanggal salah ditolak', thrown(fn() => dosApi_('save', ['t' => $t, 'kind' => 'stok', 'date' => '2026-13-40', 'rows' => $stok])) !== '');
t('periode ST terbalik ditolak', thrown(fn() => dosApi_('save', ['t' => $t, 'kind' => 'st', 'from' => '2026-12-08', 'to' => '2026-11-08', 'rows' => $stok])) !== '');
dosApi_('save', ['t' => $t, 'kind' => 'st', 'from' => '2026-11-08', 'to' => '2026-12-07', 'rows' => [['GMJKT', 'FG-1', 20]]]);
$r2 = dosApi_('save', ['t' => $t, 'kind' => 'stok', 'date' => '2026-12-09', 'rows' => [['GMJKT', 'FG-1', 99]]]);
t('stok kedua: total sebelumnya dilaporkan', $r2['prevTotal'] === 27);

// --- satu file sekaligus (saveAll)
$hg = [['ITEL', 'A80', 1350000, 'continue'], ['ITEL', 'S25', '', 'NEW'], ['ITEL', 'P55', 0, '']];
$r = dosApi_('saveAll', ['t' => $t, 'fname' => 'harian.xlsx', 'items' => [['kind' => 'harga', 'rows' => $hg], ['kind' => 'po', 'date' => '2026-12-09', 'rows' => [['GMJKT', 'FG-1', 4]]]]]);
$d = dosApi_('data', ['t' => $t]);
t('saveAll: dua jenis tersimpan', $d['cur']['po']['total'] === 4 && $d['masters']['harga']['count'] === 2);
t('harga: kategori tersimpan, type tanpa harga boleh asal ada kategori', $d['masters']['harga']['rows'][0][3] === 'CONTINUE' && $d['masters']['harga']['rows'][1][2] == 0 && $d['masters']['harga']['rows'][1][3] === 'NEW');
$r = dosApi_('saveAll', ['t' => $t, 'items' => [['kind' => 'harga', 'rows' => $hg]]]); t('saveAll: master sama tidak disimpan ulang', $r['saved']['harga']['same'] === true);
$m = thrown(fn() => dosApi_('saveAll', ['t' => $t, 'items' => [['kind' => 'po', 'date' => '2026-12-10', 'rows' => [['GMJKT', 'FG-1', 77]]], ['kind' => 'stok', 'date' => 'x', 'rows' => $stok]]]));
t('saveAll: satu gagal, tidak ada yang tersimpan', $m !== '' && dosApi_('data', ['t' => $t])['cur']['po']['total'] === 4);
t('saveAll: jenis dobel ditolak', thrown(fn() => dosApi_('saveAll', ['t' => $t, 'items' => [['kind' => 'harga', 'rows' => $hg], ['kind' => 'harga', 'rows' => $hg]]])) !== '');
t('saveAll: PIN lihat ditolak', thrown(fn() => dosApi_('saveAll', ['t' => $vt, 'items' => [['kind' => 'harga', 'rows' => $hg]]])) !== '');

// --- tampilan lihat memfilter Product Group
$dv = dosApi_('data', ['t' => $vt]);
t('lihat: tidak ada histori/log', !isset($dv['hist']) && !isset($dv['log']));
t('lihat: default hanya HANDPHONE+TABLET', $dv['settings']['allowed'] === ['HANDPHONE', 'TABLET']);
dosApi_('save', ['t' => $t, 'kind' => 'stok', 'date' => '2026-12-08', 'rows' => $stok]);
$dv = dosApi_('data', ['t' => $vt]);
$kodes = array_column($dv['cur']['stok']['rows'], 1);
t('lihat: baris GIFT dibuang di server', !in_array('FG-2', $kodes, true) && in_array('FG-1', $kodes, true));
t('lihat: kode tanpa master tetap ikut', in_array('FG-9', $kodes, true));
t('lihat: master item hanya yang dipakai', count($dv['masters']['item']['rows']) === 2);
$ds = dosApi_('data', ['t' => $t]);
t('SCM melihat semua baris', in_array('FG-2', array_column($ds['cur']['stok']['rows'], 1), true) && count($ds['hist']) >= 5);
$m = thrown(fn() => dosApi_('save', ['t' => $vt, 'kind' => 'stok', 'date' => '2026-12-08', 'rows' => $stok])); t('lihat tidak boleh upload', strpos($m, 'hanya untuk melihat') !== false);

// --- setelan
t('setelan tanpa default ditolak', thrown(fn() => dosApi_('settings', ['t' => $t, 'groups' => ['HANDPHONE' => ['show' => true, 'def' => false]]])) !== '');
dosApi_('settings', ['t' => $t, 'groups' => ['HANDPHONE' => ['show' => true, 'def' => true], 'GIFT' => ['show' => true, 'def' => false], 'TABLET' => ['show' => false, 'def' => true]]]);
$dv = dosApi_('data', ['t' => $vt]);
t('setelan: GIFT tampil, TABLET disembunyikan (default tanpa tampil diabaikan)', $dv['settings']['allowed'] === ['HANDPHONE', 'GIFT'] && !in_array('FG-3', array_column($dv['cur']['stok']['rows'], 1), true));

// --- riwayat
$h = array_values(array_filter(dosApi_('data', ['t' => $t])['hist'], fn($e) => $e['kind'] === 'stok'));
t('riwayat berisi versi stok', count($h) === 3);
$old = null; foreach ($h as $e) if ($e['total'] === 27) $old = $e; // versi terbaru tanggal 8 Des juga 27; ambil yang tanggalnya 9 Des untuk uji pulih
$e9 = null; foreach ($h as $e) if (($e['date'] ?? '') === '2026-12-09') $e9 = $e;
dosApi_('restore', ['t' => $t, 'id' => $e9['id']]);
t('pulihkan versi: data aktif berubah', dosApi_('data', ['t' => $t])['cur']['stok']['date'] === '2026-12-09');
t('pulihkan versi yang sudah aktif ditolak', thrown(fn() => dosApi_('restore', ['t' => $t, 'id' => $e9['id']])) !== '');
t('id riwayat aneh ditolak', thrown(fn() => dosApi_('restore', ['t' => $t, 'id' => '../pins'])) !== '');

// --- PIN: ganti sendiri, reset, nonaktif
$m = thrown(fn() => dosApi_('pin', ['t' => $t, 'old' => '999999', 'new' => '864209'])); t('PIN lama salah ditolak', $m === 'PIN lama salah.');
dosApi_('pin', ['t' => $t, 'old' => $pin, 'new' => '246810']);
t('token lama mati setelah ganti PIN', thrown(fn() => dosApi_('data', ['t' => $t])) !== '');
$t = dosApi_('login', ['pin' => '246810'])['t']; t('login dengan PIN baru', dosApi_('ping', ['t' => $t])['role'] === 'scm');
$id = apiDosAdmin('x')['scm'][0]['id'];
$np = apiDosAdminSave('x', ['op' => 'reset', 'id' => $id])['pin'];
t('reset PIN mematikan token', thrown(fn() => dosApi_('ping', ['t' => $t])) !== '');
apiDosAdminSave('x', ['op' => 'active', 'id' => $id, 'active' => false]);
t('akun nonaktif tidak bisa masuk', thrown(fn() => dosApi_('login', ['pin' => $np])) !== '');
$ROLE = 'ADMIN'; t('Admin biasa tidak boleh kelola PIN', strpos(thrown(fn() => apiDosAdmin('x')), 'Super Admin') !== false);
t('log tercatat', count(dosRead_(DSM_STORAGE . '/dos/log.json')) > 8);

// --- PIN ketikan sendiri
$ROLE = 'SUPER ADMIN';
foreach (['123456', '111111', '654321', '121212', '123123', '12345', 'abcdef'] as $w) t("PIN lemah/salah ditolak: $w", thrown(fn() => apiDosAdminSave('x', ['op' => 'add', 'nama' => 'Lemah', 'pin' => $w])) !== '');
$r = apiDosAdminSave('x', ['op' => 'add', 'nama' => 'Sari', 'pin' => '482915']);
t('PIN ketikan dipakai, tidak dikembalikan', $r['pin'] === null && $r['custom'] === true && dosApi_('login', ['pin' => '482915'])['role'] === 'scm');
t('PIN ketikan harus unik', strpos(thrown(fn() => apiDosAdminSave('x', ['op' => 'add', 'nama' => 'Dobel', 'pin' => '482915'])), 'tidak bisa dipakai') !== false);
$r = apiDosAdminSave('x', ['op' => 'viewReset', 'pin' => '739215']); t('PIN lihat ketikan', $r['pin'] === null && dosApi_('login', ['pin' => '739215'])['role'] === 'view');
$sid = null; foreach (apiDosAdmin('x')['scm'] as $a) if ($a['nama'] === 'Sari') $sid = $a['id'];
apiDosAdminSave('x', ['op' => 'reset', 'id' => $sid, 'pin' => '905173']); t('reset PIN ketikan', dosApi_('login', ['pin' => '905173'])['role'] === 'scm');
$r = apiDosAdminSave('x', ['op' => 'reset', 'id' => $sid]); t('reset kosong = otomatis', preg_match('/^\d{6}$/', (string) $r['pin']) === 1);
$m = thrown(fn() => dosApi_('pin', ['t' => dosApi_('login', ['pin' => $r['pin']])['t'], 'old' => $r['pin'], 'new' => '111111'])); t('ganti PIN sendiri ke PIN lemah ditolak', strpos($m, 'mudah ditebak') !== false);

echo "\n$ok lulus, $bad gagal\n"; exec('rm -rf ' . escapeshellarg($tmp)); exit($bad ? 1 : 0);
