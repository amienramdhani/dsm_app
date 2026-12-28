# Lab uji DSM (dipakai Claude, bukan untuk server, tidak dikirim ke Amien)
Data di seed.php semuanya buatan. Semua skrip memakai jalur tetap /tmp/lab.

Menyiapkan dari nol:
1. Pasang PHP (pdo_mysql, mbstring, zip, gd, curl), MariaDB, Python Playwright + Chromium. Playwright: coba `python3 -c "import playwright"` dulu.
2. `mkdir -p /tmp/lab/n /tmp/lab/dsm`, salin isi folder ini ke /tmp/lab dan seluruh repo (tanpa .git) ke /tmp/lab/dsm.
3. Buat /tmp/lab/dsm/config.local.php khusus lab: DSM_PEPPER bebas, database dsmlab, user lab, DSM_TFA_OFF true. JANGAN PERNAH di-commit.
4. Buat database dan user, jalankan `php seed.php`, lalu `bash up.sh`. Harus muncul "lab 200". Server lab sering mati, jalankan up.sh lagi.
5. Setiap habis mengubah kode: `bash sync.sh`.

Akun PIN 1234: SA (SA01), ADMIN (AD01), HOS (HOS1), RGM, ASM, SALES, TM. Jalankan skrip satu per satu, login bersamaan dengan akun yang sama saling mengeluarkan.
- `aud.py`: uji loncat. PG='brand:GROWTH|MINGGUAN' LAMBAT=700 WW=390 RR=ADMIN python3 aud.py
- `tabt.py`: uji Tab di isian. `semua.py`: buka semua panel Admin (RR, WW). `sw2.py`: ganti tampilan Admin.
- `kt.py`: popup dealer. `gst.py`: Growth ST vs SO. `uk.py`: ukuran HP. `dos2.py`, `dos3.py`: DOS Internal (isi PIN lab sendiri, butuh file SCM dari Bro Ary).
- `mkdp.py` membuat assets/dealer_popup.css, `mkab.py` membuat assets/admin_baru.css. Ubah CSS lewat generatornya.
- Tahap 2 Admin: `dt.py` (data contoh approval, tutup, SCM; sekali setelah seed), `isi.py` (semua sub tab ap/h/d), `proses.py` (approval, unggah, tahan publikasi; mengubah data lab), `lama.py` (rekam tampilan lama untuk dibandingkan antar versi), `mkai.py` membuat assets/admin_isi.css.
- `r3.py` = kelas W (login + halaman). Mengosongkan tabel _devices lab karena batas 5 perangkat.
