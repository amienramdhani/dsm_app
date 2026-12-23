# KPI Monitoring (kpidata)
Aplikasi terpisah dari DSM: login, database, dan halaman sendiri. PHP 7.4+ dan SQLite 3.27+, tanpa database server dan tanpa Composer.

## Coba di Laragon
1. Tarik branch `dev`, jalankan Apache di Laragon.
2. Buka Terminal Laragon, masuk ke folder DSM, lalu: `php kpidata/cli/admin-baru.php "Bro Ary"`
3. Muncul **alamat**, **PIN awal**, dan **kunci cadangan**. Simpan kunci cadangan (dipakai kalau lupa PIN), tidak bisa ditampilkan lagi. Kalau alamat depannya beda (misalnya `localhost:8080`), ganti bagian depannya.
4. Buka `.../kpidata/cek.php`, semua yang wajib harus OK. Lalu buka `.../kpidata/`, pilih nama Admin, isi PIN awal, dan buat PIN sendiri.
5. Data lama: Pengaturan › DATA › Impor data lama.

## Pasang di server Ubuntu
1. Salin folder `kpidata/` ke folder DSM. Jangan sertakan `kpidata/data/` bila ada.
2. Buat folder data **di luar folder web** dan beri izin ke PHP:
   `sudo mkdir -p /var/kpidata && sudo chown www-data:www-data /var/kpidata && sudo chmod 770 /var/kpidata`
3. Salin `config.local.example.php` menjadi `config.local.php`, isi `data_dir` dan `base_url`.
4. Buat Admin sebagai pengguna web: `sudo -u www-data php kpidata/cli/admin-baru.php "Bro Ary"`. Berikan PIN awal dan kunci cadangan yang muncul hanya ke Admin.
5. Buka `.../kpidata/cek.php`.

Di Nginx, `.htaccess` tidak berlaku. Karena itu aplikasi menolak jalan kalau folder data masih di dalam folder web. Pengaman tambahan (opsional) di blok server:
```
location ~ ^/(.*/)?kpidata/(lib|cli|data)/ { deny all; }
```
Aturan itu harus ditulis sebelum `location ~ \.php$`.

## Update versi
Timpa isi `kpidata/`. **Jangan hapus** folder data dan `config.local.php`. Kolom database baru ditambah otomatis saat halaman dibuka.

## Cadangan
- Otomatis tiap hari saat aplikasi dibuka: `<data_dir>/backup/`, 14 terakhir.
- Manual: Pengaturan › DATA › Unduh cadangan (tanpa lampiran). Lampiran ada di `<data_dir>/files/`.
- Memulihkan: hentikan akses, hapus `kpi.db`, `kpi.db-wal`, `kpi.db-shm`, lalu salin file cadangan menjadi `kpi.db`.

## Peta file
`api.php` satu pintu aksi · `lib/actions.php` daftar aksi dan hak peran · `lib/state.php` susunan data per bulan · `lib/domain.php` rumus server (pasangan `assets/domain.js`) · `lib/kpi.php` indikator, potongan, project · `lib/reporting.php` · `lib/incentive.php` · `lib/auth.php` cara masuk · `lib/impor.php` · `assets/app.js` tampilan.

Rumus diubah? Ubah `lib/domain.php` dan `assets/domain.js`, lalu jalankan tes di `tools/kpidata_test/` (Linux, Node 20+, Python + Playwright): `node run.js`, `node baru.js`, `node masuk.js`, `node impor.js`, `python3 tampil.py hasil/`, `python3 alur.py hasil/`.
