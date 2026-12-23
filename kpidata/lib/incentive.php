<?php
/* Insentif weekly/bulanan + lampiran. Berkas disimpan privat di folder data dan hanya dibuka lewat server setelah hak akses dicek. */
const INC_STATUS = ['Draft', 'Dihitung', 'Proses Validasi', 'Diajukan', 'Disetujui', 'Cair'];
function rupiah($n) { return 'Rp ' . number_format($n, 0, ',', '.'); }
function incSave($u, $p) {
  $id = s($p, 'id'); $ex = $id ? Db::get('INCENTIVES', $id) : null; if ($id && (!$ex || $ex['deleted'])) fail('Periode insentif tidak ditemukan.'); $today = todayStr();
  $type = oneOf($p['type'] ?? '', ['Weekly', 'Bulanan'], 'Tipe'); $label = clean($p['label'] ?? '', 80); if ($label === '') fail('Label periode wajib diisi.'); $pm = $p['pm'] ?? ''; if (!isMonth($pm)) fail('Bulan pencairan tidak valid.');
  $amt = toNum($p['amt'] ?? 0, 'Nominal', 0); if (!is_int($amt)) fail('Nominal harus bilangan bulat rupiah.'); $cd = $p['calcDue'] ?? ''; $pd = $p['payDue'] ?? ''; if (!isDate($cd) || !isDate($pd)) fail('Batas hitung & target cair wajib diisi (tanggal valid).');
  $ca = s($p, 'calcAt'); $pa = s($p, 'paidAt'); if ($ca && !isDate($ca)) fail('Tanggal selesai hitung tidak valid.'); if ($pa && !isDate($pa)) fail('Tanggal cair tidak valid.'); if ($ca > $today || $pa > $today) fail('Tanggal realisasi tidak boleh di masa depan.');
  if ($type === 'Bulanan' && (substr($pd, 0, 7) !== $pm || (int)substr($pd, 8) > 15)) fail('Target cair bulanan harus di bulan pencairan (' . $pm . ') dan maksimal tanggal 15.');
  $rev = (int)floor(toNum($p['rev'] ?? 0, 'Jumlah revisi', 0)); $old = $ex ? $ex['rev'] : 0; $log = $ex ? $ex['revLog'] : []; if ($rev < $old) fail('Jumlah revisi tidak bisa dikurangi (riwayat revisi tidak boleh dihapus).'); if ($rev > 99) fail('Jumlah revisi tidak valid.'); $rn = clean($p['revNote'] ?? '', 300);
  if ($rev > $old) { if ($rn === '') fail('Isi alasan revisi (apa yang direvisi).'); for ($k = $old; $k < $rev; $k++) $log[] = ['at' => nowIso(), 'by' => $u['name'], 'note' => $rn]; }
  $err = !empty($p['err']); $en = clean($p['errNote'] ?? '', 300); if ($err && $en === '') fail('Isi catatan kesalahan terverifikasi.');
  $st = oneOf(s($p, 'status') ?: ($pa ? 'Cair' : ($ca ? 'Dihitung' : 'Draft')), INC_STATUS, 'Status'); if ($st === 'Cair' && !$pa) fail('Status Cair butuh tanggal realisasi cair.'); if ($st !== 'Draft' && !$ca) fail('Status ' . $st . ' butuh tanggal selesai hitung.');
  $sd = s($p, 'stAt') ?: $today; if (!isDate($sd) || $sd > $today) fail('Tanggal status tidak valid atau di masa depan.'); $sl = $ex ? $ex['stLog'] : []; if (!$ex || $ex['status'] !== $st) $sl[] = ['st' => $st, 'd' => $sd, 'by' => $u['name'], 'at' => nowIso()];
  $v = ['type' => $type, 'label' => $label, 'pp' => clean($p['pp'] ?? '', 80), 'pm' => $pm, 'calcDue' => $cd, 'calcAt' => $ca, 'payDue' => $pd, 'paidAt' => $pa, 'amt' => $amt, 'rev' => $rev, 'revLog' => $log, 'err' => $err, 'errNote' => $en, 'status' => $st, 'note' => clean($p['note'] ?? '', 500), 'updatedBy' => $u['id'], 'stLog' => $sl];
  $r = $ex ? Db::update('INCENTIVES', $id, $v) : Db::insert('INCENTIVES', ['id' => newId('i')] + $v); $k = array_flip(['label', 'amt', 'calcAt', 'paidAt', 'rev', 'err', 'status']);
  audit($u, 'Insentif', $r['id'], $ex ? 'Ubah' : 'Tambah', $label . ' · ' . rupiah($amt), $ex ? array_intersect_key($ex, $k) : null, array_intersect_key($v, $k)); if ($rev > $old) audit($u, 'Insentif', $r['id'], 'Revisi +', "$label: $old → $rev", ['rev' => $old], ['rev' => $rev], $rn); return ['id' => $r['id']];
}
function incDelete($u, $p) { $i = Db::get('INCENTIVES', s($p, 'id')); if (!$i || $i['deleted']) fail('Periode insentif tidak ditemukan.'); Db::update('INCENTIVES', $i['id'], ['deleted' => true, 'updatedBy' => $u['id']]); audit($u, 'Insentif', $i['id'], 'Hapus', $i['label'] . ' · ' . rupiah($i['amt']) . ($i['paidAt'] ? ' · SUDAH CAIR ' . niceD($i['paidAt']) : ''), ['label' => $i['label'], 'amt' => $i['amt'], 'status' => $i['status']], ['deleted' => true], clean($p['reason'] ?? '', 300)); return ['id' => $i['id']]; }

/* ---------- lampiran ---------- */
const ATT_EXT = ['pdf' => 'application/pdf', 'png' => 'image/png', 'jpg' => 'image/jpeg', 'jpeg' => 'image/jpeg', 'webp' => 'image/webp', 'csv' => 'text/csv', 'txt' => 'text/plain', 'xlsx' => 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'xls' => 'application/vnd.ms-excel', 'docx' => 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'doc' => 'application/msword'];
const ATT_TAB = ['incentive' => 'INCENTIVES', 'extra' => 'EXTRA_TASKS', 'leave' => 'LEAVE_REQUESTS', 'milestone' => 'DSM_MILESTONES', 'feature' => 'DSM_FEATURES'];
function attEntity($et, $eid) { $r = isset(ATT_TAB[$et]) ? Db::get(ATT_TAB[$et], $eid) : null; if (!$r) fail('Data induk lampiran tidak ditemukan.'); return $r; }
function attCan($u, $et, $rec, $tulis) {
  if ($et === 'incentive') return isAdmin($u) || (!$tulis && isRO($u) && $u['nominal']);
  if ($et === 'extra' || $et === 'leave') { if (isAdmin($u)) return true; if (isRO($u)) return !$tulis; return $u['role'] === 'member' && $rec['owner'] === $u['id']; }
  return $tulis ? isAdmin($u) : $u['role'] !== 'member';
}
function attPath($a) { return dataDir() . '/files/' . $a['et'] . '/' . preg_replace('/[^A-Za-z0-9_\-]/', '_', $a['id']) . '.bin'; }
function safeName($n) { $n = mb_substr(preg_replace('#[\\\\/:*?"<>|\x00-\x1f]#u', '_', clean($n, 300)), 0, 120); return $n === '' ? 'file' : $n; }
function attUpload($u, $p) {
  $et = oneOf($p['et'] ?? '', array_keys(ATT_TAB), 'Jenis lampiran'); $rec = $u['role'] === 'management' || $u['role'] === 'viewer' ? [] : attEntity($et, s($p, 'eid')); if (!attCan($u, $et, $rec, true)) fail('Ditolak: kamu tidak boleh menambah lampiran di sini.', 'FORBID');
  $name = safeName($p['name'] ?? ''); $ext = strtolower(pathinfo($name, PATHINFO_EXTENSION)); if (!isset(ATT_EXT[$ext])) fail('Tipe file .' . $ext . ' tidak diizinkan. Boleh: ' . implode(', ', array_keys(ATT_EXT)) . '.');
  $b = $p['b64'] ?? ''; if (!is_string($b) || $b === '') fail('File kosong.'); $mb = getSettings()['maxAttachMb']; if (strlen($b) > $mb * 1048576 * 1.4 + 100) fail("Ukuran file melebihi $mb MB."); $bin = base64_decode($b, true); if ($bin === false) fail('Isi file rusak. Coba unggah ulang.'); if ($bin === '') fail('File kosong.'); if (strlen($bin) > $mb * 1048576) fail("Ukuran file melebihi $mb MB.");
  $a = ['id' => newId('f'), 'et' => $et, 'eid' => $rec['id'], 'fid' => 'lokal', 'name' => $name, 'mime' => ATT_EXT[$ext], 'size' => strlen($bin), 'byId' => $u['id'], 'by' => $u['name'], 'at' => nowIso()]; $f = attPath($a);
  if (!is_dir(dirname($f))) @mkdir(dirname($f), 0770, true); if (@file_put_contents($f, $bin) !== strlen($bin)) { @unlink($f); error_log('kpidata: gagal menulis lampiran ' . $f); fail('Gagal menyimpan file. Tidak ada data yang tersimpan.', 'FILE'); }
  try { Db::insert('ATTACHMENTS', $a); audit($u, 'Lampiran', $a['id'], 'Unggah', $name . ' (' . round(strlen($bin) / 1024) . ' KB) → ' . $et, null, ['name' => $name, 'et' => $et, 'eid' => $a['eid']], '', $rec['owner'] ?? ''); } catch (Throwable $e) { @unlink($f); throw $e; }
  return ['id' => $a['id'], 'name' => $name, 'size' => $a['size'], 'et' => $et, 'eid' => $a['eid'], 'by' => $u['name'], 'at' => $a['at']];
}
function attGet($u, $p) { $a = Db::get('ATTACHMENTS', s($p, 'id')); if (!$a || $a['deleted']) fail('Lampiran tidak ditemukan.'); if (!attCan($u, $a['et'], attEntity($a['et'], $a['eid']), false)) fail('Ditolak: kamu tidak punya akses ke lampiran ini.', 'FORBID'); $f = attPath($a); if (!is_file($f)) fail('Berkas lampiran ini belum ada di server. Kalau dari data lama, impor dulu zip lampirannya.', 'FILE'); return ['name' => $a['name'], 'mime' => $a['mime'], 'b64' => base64_encode(file_get_contents($f))]; }
function attRemove($u, $p) { $a = Db::get('ATTACHMENTS', s($p, 'id')); if (!$a || $a['deleted']) fail('Lampiran tidak ditemukan.'); $rec = attEntity($a['et'], $a['eid']); if (!attCan($u, $a['et'], $rec, true)) fail('Ditolak: kamu tidak boleh menghapus lampiran ini.', 'FORBID'); Db::update('ATTACHMENTS', $a['id'], ['deleted' => true, 'deletedBy' => $u['id'], 'deletedAt' => nowIso()]); audit($u, 'Lampiran', $a['id'], 'Hapus (logis)', $a['name'], ['name' => $a['name']], ['deleted' => true], '', $rec['owner'] ?? ''); return ['id' => $a['id']]; }
