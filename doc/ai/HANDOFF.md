# DSM CURRENT HANDOFF

Last updated: 2027-01-02

**REPO AMIEN: Claude belum punya akses tulis ke `amienramdhani/dsm_app` (push ditolak 403, 2 Jan 2027). Kiriman tetap lewat user seperti biasa.**

**BELUM DIKIRIM sejak 12.45: `index.php`, `assets/beranda_tren.js`, `assets/beranda_tren.css` (TREN: grafik lama kembali atas permintaan user, tombol brand HP 4 kolom).**

**PATOKAN AMIEN TERBARU: Update 02 Januari 12.45 = e6d63fc (20 file: TREN Beranda, Menu per Jabatan, Program untuk Sales dan Telemarketing, urutan 3 kolom Riwayat Akses, animasi memuat desktop). Kiriman berikutnya dihitung dari sini. Sebelumnya: Update 02 Januari 11.15 = 868184b (20 file: animasi memuat, ikon biru, perbaikan video 10.42, pemanas setelah pemasangan). Kiriman berikutnya dihitung dari sini. HTTP/2 di server masih BELUM (diminta ke Amien, tidak darurat). Sebelumnya: Update 02 Januari 10.10 = 728a61e (26 file: halaman TM baru, HP rasa aplikasi, splash, data terakhir, kecepatan). Kiriman berikutnya dihitung dari sini. Sebelumnya: Update 31 Des 15.10 = 3eb8024 (5 file: IKUT SALES sesuai CAKUPAN di KPI Telemarketing). Kiriman berikutnya dihitung dari sini. Sebelumnya: Update 31 Des 14.45 = cc9021a; Update 30 Des 16.45 = 526e504; Update 30 Des 16.35 = 3cf7b3a; Update 30 Des 14.57 = 16d0b23; Update 30 Des 13.40 = 0ebf14b; Update 30 Des 13.10 = b4e9389. Menunggu cek user: arsir dan BARU di MOTOPAD per varian, growth saat satu type diklik, ITEL per varian di HP, daftar KONTRIBUSI per varian, panel SELL THRU dan PROYEKSI sejajar, pie di HP, nama varian asli di Brand LIHAT PER VARIAN, kecepatan tren per type saat pertama dibuka, HP diputar di menu Brand, peta goyang dan garis label 11 region, TOTAL tabel lengkap per brand = Beranda, label MTD Apr 26 hilang, rincian brand di HP, 11 region di peta, STATUS KPI ASM = POSISI SAYA, target tren nasional = tabel, latar akun, jumlah penugasan TM sebelum SIMPAN, insentif khusus di Export KPI.**





## Belum dikirim ke Amien (patokan Update 02 Januari 12.45 = `e6d63fc`)
- TREN, KPI LENGKAP per potongan, EXPORT KPI RGM & TELEMARKETING (selesai dikodekan 2 Jan 2027 sore).

## URUTKAN BEBERAPA KOLOM (2 Jan 2027) · SELESAI dikoding (12.26 "gas"), sudah dikirim (Update 02 Januari 12.45) · mockup `doc/mockup/2027-01-02/dsm-urutan-beberapa-kolom-v1.html`
- Maks 3 urutan. Baris URUTAN berisi chip bernomor (klik = balik arah, × = lepas), + LALU BERDASARKAN, RESET; Shift + klik judul kolom di desktop. Usul: mulai dari Riwayat Akses.

## MENU PER JABATAN + PROGRAM UNTUK TELEMARKETING (2 Jan 2027) · SELESAI dikoding, sudah dikirim (Update 02 Januari 12.45) · mockup `doc/mockup/2027-01-02/dsm-menu-per-jabatan-v1.html`
- Admin › Pengguna & Akses › Menu per Jabatan (usul: hanya Super Admin). Setelan hanya menampilkan/menyembunyikan menu di dalam batas `tmMenuAllowed` + penjagaan server; tidak pernah memperluas data. "—" = server memang menolak jabatan itu.
- Tampilan terbaru `doc/mockup/2027-01-02/dsm-menu-per-jabatan-v2.html` (kartu jabatan, kartu menu berikon, contoh HP yang ikut berubah, tabel BANDINGKAN SEMUA); v2 DISETUJUI user 12.23 (belum "gas"); v1 dipakai untuk halaman Program Telemarketing. Bila DEALER/BRAND/TRANSAKSI disembunyikan, tempatnya di menu bawah HP diisi menu berikutnya.
- Pengaturnya TOGGLE geser warna HIJAU #16A06F (permintaan user 12.12 dan 12.16).
- Program untuk SALES: usul dibuka dengan aturan sama (dealer miliknya saja, brand bukan miliknya hanya persen), toggle awalnya MATI. Mengubah keputusan Des 2026 (Sales tidak melihat Program), menunggu persetujuan user.
- Export tetap diatur Hak Export, Klaim tetap diatur akses Klaim.
- Program untuk TELEMARKETING: `prgGuard_` dan `prgScope_` sekarang berdasarkan NIK pemegang dealer, jadi perlu cakupan dari penugasan dealer-brand. Brand yang tidak ditugaskan hanya persen (usul, belum dikonfirmasi). Dealer di luar penugasan tidak dikirim.

## BERANDA › TREN (2 Jan 2027) · mockup `doc/mockup/2027-01-02/dsm-beranda-tren-v1.html`, SELESAI dikoding susunan A, sudah dikirim (Update 02 Januari 12.45)
- A (saran): TREN dan POLA HARI di kiri, KALENDER di kanan, satu layar. B: TREN dan POLA HARI sebaris, KALENDER di bawah.
- Satu pilihan BRAND untuk ketiga panel (sekarang TREN dan pola ikut pilihan di tab lain, kalender punya sendiri). Lebar panel ikut judul biru. Berlaku semua jabatan (v6Exec, assets/beranda_low.js); BRAND SAYA untuk SALES tetap ada.

## ANIMASI MEMUAT SAAT PERTAMA MASUK (2 Jan 2027) · SELESAI, sudah dikirim (Update 02 Januari 11.15) · mockup `doc/mockup/2027-01-02/dsm-splash-memuat-v1.html`
Permintaan user: jangan masuk Beranda yang masih kosong. splash.js sekarang menyerah setelah 5 dtk. Usul: splash lanjut jadi animasi memuat (piksel berjalan + tahap asli) sampai isi Beranda dan ilustrasinya siap; kalimat penjelas setelah 7 dtk; 30 dtk/galat = COBA LAGI; juga setelah login. Menggantikan usul layar tunggu berbentuk Beranda.

## IKON APLIKASI KOTAK HITAM (2 Jan 2027) · SELESAI, user memilih A (biru), sudah dikirim (Update 02 Januari 11.15) · mockup `doc/mockup/2027-01-02/dsm-ikon-aplikasi-v1.html`
Semua ikon PNG transparan; Android mengisinya hitam di layar pembuka. Ganti icon-*.png dan apple-touch-icon.png dengan latar penuh, tambahkan ?v= di manifest. Aplikasi yang sudah terpasang: Chrome memperbarui sendiri (lambat), paling cepat hapus lalu pasang ulang.

## PERBAIKAN VIDEO 10.42 (2 Jan 2027) · SELESAI dikoding, BELUM dikirim ke Amien
Rincian di CHANGELOG. Usul belum disetujui (perlu mockup): layar tunggu pertama Beranda HP langsung memakai bentuk Beranda (ilustrasi, panel biru, tab) + kerangka, bukan judul polos. KPI/PERINGKAT Telemarketing masih ±4 dtk di server asli karena apiTMRank tidak di-cache; perlu audit data_rev_bump_ di semua simpan TM dulu.

## HALAMAN AKUN TELEMARKETING (gas 2 Jan 10.00) SELESAI dikoding, sudah dikirim (Update 02 Januari 10.10)
Rincian di CHANGELOG. Diputuskan: TANGGAL FU tetap ada, isi awal hari ini; pilihan HASIL sesuai mockup (`HASIL` di tm_saya.js).

## SPLASH BARU + SERASA APLIKASI (2 Jan 2027) · SELESAI dikoding, sudah dikirim (Update 02 Januari 10.10)
Mockup `doc/mockup/2027-01-02/`. Rincian di CHANGELOG_AI. Belum dicek: server dan HP asli, iPhone, angka di ikon (Chrome Android tidak menyediakan angkanya, HP memakai titik notifikasi bawaan), jendela pasang asli Android, ukuran data akun besar. Warna luncur aplikasi yang sudah terpasang baru berubah setelah Chrome memperbaruinya sendiri.

## MUAT SEPERLUNYA (2 Jan 2027) · SELESAI dikoding, sudah dikirim (Update 02 Januari 10.10)
Mockup `dsm-data-terakhir-v1.html` TIDAK perlu dikoding lagi: fungsinya sudah dikerjakan lewat `dsm-rasa-aplikasi-v1.html` yang disetujui user 2 Jan 07.51 (bagian SERASA APLIKASI), batas simpan 3 hari sesuai keputusan user. Layar kunci PIN belum ada di DSM; menu Kunci PIN = ganti PIN.
- KECEPATAN (2 Jan 2027, gas 08.32) SELESAI dikoding, sudah dikirim (Update 02 Januari 10.10): minta bersamaan saat buka (`DINI` di dsm.js), pemanas diperluas, setelan server di Alat Ukur Performa, pengamat diringankan. Rincian di CHANGELOG. Belum dicek di server asli: lama pemanas dengan data penuh, status OPcache/HTTP2. Sengaja tidak dikerjakan: memadatkan dsm.js, memecah apiDashboard.

## HP RASA APLIKASI + TOMBOL KEMBALI (1 Jan 2027) · SELESAI dikoding, sudah dikirim (Update 02 Januari 10.10)
Mockup `doc/mockup/2027-01-01/`. Navbar GESER LENTUR, gerak dulu data menyusul, posisi terakhir, tombol kembali (HP dan desktop), panel ikut jari, usap tab. Getar dibatalkan user. Belum dicek: HP asli (terutama 2x kembali lalu tertutup di Chrome Android, dan iPhone). Rincian di CHANGELOG_AI.

## IKUT SALES per CAKUPAN (31 Des 2026) · mockup `doc/mockup/2026-12-31/dsm-telemarketing-ikut-sales-v1.html` · SELESAI, sudah dikirim (Update 31 Des 15.10)
Belum dicek dengan data asli. Penugasan yang disimpan sebelum ada kelompok REGION × BRAND tampil "dealer dipilih satu per satu"; simpan ulang penugasannya.

## STATUS PER DEALER, KPI TM GAYA SALES, OTOMATIS + MANUAL (31 Des 2026) · SELESAI, sudah dikirim (Update 31 Des 14.45)
Mockup di `doc/mockup/2026-12-31/` (dsm-export-status-per-dealer-v1, dsm-kpi-telemarketing-gaya-sales-v1, dsm-telemarketing-otomatis-manual-v1). Rincian di CHANGELOG_AI. Belum dicek: data asli server.

## PRATINJAU UPLOAD REGIONAL lebih lengkap (31 Des 2026) · SELESAI, sudah dikirim (Update 31 Des 14.45)
`doc/mockup/2026-12-31/dsm-upload-pratinjau-v1.html`: ringkasan, PER BRAND dulu (bawaan, klik = per region), lalu PER REGION (klik = per brand), PER TANGGAL, DATA LAMA BERUBAH (dealer + type pada tanggal yang sudah pernah di-upload), peringatan region tidak berubah. Data lama dan baru sudah tersedia di `apiStageImport`/`apiStageSO` (`lib/api_import.php`), sekarang hanya `controls` per region yang dikirim ke layar.

## CAKUPAN PER KELOMPOK PENUGASAN di ATUR KPI Telemarketing (30 Des 2026) · SELESAI, sudah dikirim (Update 30 Des 16.35)
`doc/mockup/2026-12-30/dsm-telemarketing-kelompok-v1.html`: scopeMode baru GROUPS (REGION x BRAND dari penugasan) per indikator, bawaan SEMUA PENUGASAN, baris kuning bila kelompok terhitung di utama dan tambahan. Contoh SK: LILY ST REALME GROSS NAS 15%, SALSABILA ST MOTOPAD KALIMANTAN 10% dan ST MOTOROLA KALIMANTAN 5% (cap 100). Satu dealer-brand hanya bisa dipegang satu Telemarketing.
DITUNDA user 30 Des 15.50, jangan ditawarkan berulang: DEALER BELUM ADA TELEMARKETING (mockup sudah ada): `doc/mockup/2026-12-30/dsm-telemarketing-dealer-baru-v1.html`, tab di Penugasan Telemarketing; saran dari sales x brand, pilih sendiri bila sales dipegang lebih dari satu Telemarketing, ABAIKAN untuk yang memang tidak ditugaskan. Sekarang daftar dealer dikunci saat penugasan disimpan.
Ikut terkirim: `c6e949a` (dropdown tertimpa, ATURAN MOD).

## ANTREAN 30 Des 2026 siang · SELESAI, sudah dikirim (Update 30 Des 14.57)
Export DAFTAR DEALER (data dealer + SERTAKAN KONTAK), target Telemarketing di EDIT TARGET (tabel sama persis dengan Sales), SALIN KPI tanpa menghapus tambahan, STATUS DEALER di export DEALER PERFORM. Rincian di CHANGELOG.
Cek setelah deploy: EDIT TARGET › TELEMARKETING dengan data asli, sel kuning di target Sales, SIMPAN target di HP, file DAFTAR DEALER dengan dan tanpa kontak.

## Tanda bulan kosong di TREN Brand (30 Des 2026) · SELESAI bersama grafik, sudah dikirim (Update 30 Des 13.40)
- Grafik atasnya: `doc/mockup/2026-12-30/dsm-brand-tren-grafik-opsi-v1.html` (1 batang bertumpuk = usulan, 2 garis halus + label, 3 kotak per type). Simulasi susunan lengkap 4 sampai 20 type: `dsm-brand-tren-10type-v1.html` (usulan: 10 warna + LAINNYA, sorot tersambung antara batang, pie, daftar, dan tabel). Saat satu type diklik (v2: `dsm-brand-tren-10type-v2.html`): FOKUS SATU TYPE = batang type itu saja dengan skala sendiri, garis tren, angka, dan GROWTH tiap bulan, tombol SEMUA TYPE untuk kembali. Sudah dikoding.
- `doc/mockup/2026-12-30/dsm-brand-tren-arsir-v1.html`: arsir abu tanpa angka = belum ada penjualan, arsir merah + 0 = berhenti, chip BARU di GROWTH bila mulai terjual bulan ini, garis grafik mulai dari bulan pertama terjual dan berakhir tanda silang.

## KONTRIBUSI di kanan grafik TREN Brand (30 Des 2026) · SELESAI, sudah dikirim (Update 30 Des 13.10)
- `doc/mockup/2026-12-30/dsm-brand-ringkasan-v3.html` (sudah termasuk isi v2: kartu di panel SELL THRU + proyeksi ditinggikan). Tren 2/3, kontribusi 1/3 berupa batang; ikut NILAI, LIHAT PER, saringan, dan bulan yang diklik; perubahan porsi dalam poin; maksimal 6 sampai 7 baris, sisanya LAINNYA. Bentuk DIPUTUSKAN user 30 Des: PIE 3D + DAFTAR di kanannya (10 warna, sisanya abu-abu, daftar digulir, klik irisan atau baris menyorot; HP pie di atas daftar). DONAT, BERTINGKAT, BATANG tidak dipakai. Tabel tetap selebar panel. HP: di bawah grafik.

## Kartu MOD, NOO, SELL OUT, OMZET masuk ke panel SELL THRU (30 Des 2026) · SELESAI, sudah dikirim (Update 30 Des 13.10)
- `doc/mockup/2026-12-30/dsm-brand-ringkasan-v2.html`. OMZET AKSESORI jadi satu baris kecil di bawah kartu. Grafik PROYEKSI ditinggikan sampai sejajar panel SELL THRU. User: susunan kartu sudah cocok.
- Sudah dikirim (Update 30 Des 13.10): huruf grafik TREN (`assets/brand_ringkasan.js`).

## BRAND RINGKASAN redesign + TREN per type/varian (30 Des 2026) · SELESAI, sudah dikirim (Update 30 Des 11.00)
- `doc/mockup/2026-12-30/dsm-brand-ringkasan-v1.html`: panel SELL THRU gaya Beranda, PROYEKSI di sampingnya (isi grafik asli jangan diubah), 5 kartu ikut brand yang dipilih, TREN dengan NILAI (SELL THRU / SELL OUT / OMZET), LIHAT PER (TOTAL / BRAND / TYPE / VARIAN), filter TYPE dan VARIAN, 6/12 bulan. OMZET = omzet Sell Thru; Sell Out tidak punya rupiah di data. Menggantikan bagian TREN di dsm-brand-omzet-type-v1.

## BRAND: TABEL LENGKAP + LABEL MTD (30 Des 2026) · SELESAI, sudah dikirim (Update 30 Des 10.30)
- Label MTD: `lib/core.php`, `lib/api_main.php` (label MTD bulan lalu di grafik Tren SELL THRU Brand).
- TABEL LENGKAP PER BRAND (mockup v3) SELESAI dikoding, sudah dikirim: `index.php`, `panduan-content.js`, `assets/dsm.js`, `assets/brand_lengkap.js` (baru), `assets/brand_lengkap.css` (baru).

## BERANDA ASM & SALES (30 Des 2026) · SELESAI, sudah dikirim (Update 30 Des 10.00)
Rincian di CHANGELOG. Cek setelah deploy: skor STATUS KPI ASM = POSISI SAYA (contoh NIKO), garis target tren nasional = TARGET di BRAND PER REGION, akun berlatar biru tua jadi Abu Polos, waktu muat KPI SALES.

## PETA 3D di Beranda › WILAYAH (30 Des 2026) · SELESAI, sudah dikirim (Update 30 Des 10.00)
Rincian di CHANGELOG, cara membangun di tools/peta3d/README.md. Cek setelah deploy: 11 region muncul (nama REGION harus sama persis), kelancaran di laptop kantor, pembagian provinsi Sumatera dan Sulawesi (belum dikonfirmasi tegas).

## INSENTIF nominal khusus per orang (29 Des 2026) · SELESAI dikoding
File: doc/mockup/2026-12-29/dsm-insentif-khusus-orang-v1.html. Daftar TAMBAH ORANG (bisa diketik) tidak boleh terpotong tepi panel. Kosong = ikut nominal region, angka = khusus orang itu, 0 = tidak dapat. Skema tetap per jabatan. Terapkan di hitungan Export KPI (api_export2.php, $nom per orang), SALIN DARI PERIODE LALU, dan template Excel.

## ANTREAN 29 Des 2026: KEENAMNYA SELESAI dikoding (gas 29 Des 16.04), sudah dikirim (Update 29 Des 16.37). Rincian di CHANGELOG.
PENUGASAN TM v2 · INDIKATOR TAMBAHAN KPI TM · sembunyikan orang di RIWAYAT AKSES · bug Excel KPI LENGKAP (`assets/kpi_export.js`, `$kpiLite` di api_telemarketing.php): BATAS MINIMAL tidak ikut di rumus, bobot/cap memakai orang pertama per blok.

## FILTER HISTORY DEALER (29 Des 2026) · SELESAI dikoding
File: doc/mockup/2026-12-29/dsm-history-dealer-filter-v1.html. Desktop, form `#historyFilters` (.v6hf). Penyebab: kotak REGION/SUB REGION (searchable) lebih lebar dari kolomnya, PERIODE turun 2px, tiga gaya kotak. Usulan: semua kontrol satu gaya 32px, FILTER LAIN dan TAMPILKAN DATA di baris atas, chip hanya filter yang aktif (bisa dilepas), RESET/KOLOM/EXPORT di baris bawah. Isi filter dan hitungan tidak berubah; dropdown tetap bisa diketik.

## RIWAYAT AKSES: sembunyikan orang (29 Des 2026) · SELESAI dikoding
File: doc/mockup/2026-12-29/dsm-riwayat-akses-sembunyikan-v1.html. Ikon mata per baris; yang disembunyikan hilang dari tabel, angka kartu, SALIN GAMBAR, dan Excel. Usul: disimpan di server, hanya Admin/Super Admin yang mengatur, akun tidak dinonaktifkan. Kolom mata tidak ikut di gambar.

## INDIKATOR TAMBAHAN KPI TM + PENUGASAN BEBERAPA BRAND (29 Des 2026) · SELESAI dikoding
File: doc/mockup/2026-12-29/dsm-telemarketing-tambahan-penugasan-v1.html. Tambahan: bobot di luar 100% utama, poin = skor x bobot, hanya menambah, skor akhir bisa di atas 100. Target kosong pada tambahan tidak menahan status FINAL.
Penugasan v2 (menggantikan bagian PENUGASAN di v1, v1 dinilai terlalu menyatu): doc/mockup/2026-12-29/dsm-telemarketing-penugasan-v2.html. Region ceklis di kiri, langkah BRAND, SALES, DEALER di kanan; yang tercentang di atas saat dibuka. Saat koding: penugasan lama dengan sales/dealer berbeda per brand di region yang sama tidak boleh digabung diam-diam (tampilkan sebagai kelompok terpisah).
Penugasan: satu region bisa beberapa brand; klien memecah jadi kelompok per brand (server `apiTMAssignmentSave` tidak berubah). Dealer yang dipegang Sales berbeda per brand harus tetap ikut pemegang brand-nya.

## AKTIVITAS & ATUR KPI TELEMARKETING (29 Des 2026) · SELESAI dikoding sesuai v3, belum dikirim ke Amien
Lihat CHANGELOG. Setelah deploy: cek AKTUAL indikator status dealer di data asli dan kecepatan pratinjau.

## Popup EXPORT DATA seragam + MOD (29 Des 2026) · SELESAI, sudah dikirim (Update 30 Des 13.10)
Lihat CHANGELOG 29 Des. Setelah deploy: cek laptop ASM yang gagal akses (EXPORT DATA, PROGRAM), waktu VALIDASI KPI beberapa sub region di data asli.
Menunggu jawaban: HEAD TO HEAD (tab baru di PERINGKAT), POIN KPI RGM desktop masih pakai bar.

## Robot AI, PERINGKAT, KPI RGM di HP (27 Des 2026) · SELESAI dikoding sesuai v2, belum dikirim ke Amien
File: doc/mockup/2026-12-27/dsm-hp-robot-peringkat-kpirgm-v1.html. Rekomendasi: robot opsi C (di header). BOBOT dan POIN KPI tetap terpisah, kartu Peringkat tetap gaya lama. 

## Header desktop & kalender TREN (27 Des 2026) · SELESAI, belum dikirim ke Amien
Patokan kiriman terakhir: Update 26 Des 17.00 (752853f). Kartu di Beranda dan panel STATUS DEALER: JANGAN diubah. Isi/data halaman lain ditahan, perlu mockup.

## MULAI SESI BARU DARI SINI (27 Des 2026)
- Admin tahap 2 (isi APPROVAL, DATA HARIAN, DEALER) SELESAI di lab 27 Des, BELUM dikirim ke Amien. Rincian di CHANGELOG.
- BERIKUTNYA: tahap 3 KPI & TARGET, PENGGUNA & AKSES. Tahap 4 BRAND & PRODUK, WILAYAH, SISTEM, HATI-HATI. Acuan doc/mockup/2026-12-26/dsm-admin-redesign-v4.html. Tambahkan panel ke SUSUN di assets/admin_isi.js, gaya di tools/lab/mkai.py. Tampilan lama harus tetap sama (uji dengan tools/lab/lama.py).
- Perlu dicek setelah deploy: Approval massal di data asli, unggah Data Dealer dan Dealer Tutup, tampilan panel di HP asli.
- Belum dikonfirmasi setelah deploy Update 26 Des 17.00: ukuran HP di HP asli (Android, iPhone, Chrome yang masih 80%), tidak loncat di DOS dan Growth, tombol Tampilan Admin, unggah DOS Internal, waktu buka TIM & KPI, popup dealer.
- Uji loncat belum lengkap: isi panel Admin, KPI, Target SO, Form Order, Program, Transfer (juga uji Tab).
- Menunggu Bro Ary: laporan DOS lama 21 Des untuk pembanding; apakah keyboard folio MOTOPAD ZG38C07097 (1.316 unit) dihitung; isi KATEGORI dari SCM; cek MOTOROLA ST 152 / DOS 580; contoh kode dealer yang tidak kebawa di DOWNLOAD DATA DEALER; tombol RAPIKAN KODE DOBEL; baris foto yang tidak bisa diganti; baris LAINNYA JABODETABEK (target 259, LMTD 3.358).
- Mockup menunggu "gas": doc/mockup/2026-12-24/dsm-brand-omzet-type-v1.html.
- Lab uji: tools/lab/README.md (tidak dikirim ke Amien).

## HP senada (27 Des 2026): HEADER DAN KARTU SUDAH DIKODING (lab), ISI DATA DITAHAN Bro Ary
- Keputusan akhir: kepala kartu ABU, kartu angka BIRU TANPA GARIS, memuat KERANGKA. Isi data (KPI RGM dipadatkan, paragraf Peringkat, keterangan DOS) jangan dikoding dulu; kalau mau usul, mockup dulu.
- Catatan di bawah ini riwayatnya.
- Dari rekaman layar HP Bro Ary 27 Des. Mockup: doc/mockup/2026-12-27/dsm-hp-senada-v1.html (khusus HP).
- 1) BRAND, TRANSAKSI, DOS, KPI, PERINGKAT: panel judul biru menyatu dengan tab, kepala kartu abu, kartu angka (PUTIH bergaris atau MINT, tunggu pilihan), FILTER seragam. 2) Daftar Dealer dipadatkan, KPI RGM muat tanpa geser (POIN | BOBOT digabung), Peringkat: keterangan pindah ke CARA HITUNG. 3) Pindah menu: judul dan tab halaman baru langsung tampil + Memuat.
- v2 (yang berlaku): doc/mockup/2026-12-27/dsm-hp-senada-v2.html. Keputusan Bro Ary 27 Des: Daftar Dealer dan kartu Peringkat tetap gaya lama (paragraf Peringkat dibuang), KPI RGM BOBOT dan POIN KPI tetap dua kolom dan dipadatkan, transisi pindah menu tetap ada. Fokus dulu: kepala kartu + FILTER. DIPILIH: kepala kartu ABU, memuat KERANGKA. Kartu angka condong BIRU LEMBUT, tunggu pilihan BIRU LEMBUT (garis warna indikator) atau BIRU TANPA GARIS, lalu "gas".
- Temuan lain, belum masuk mockup: tab popup dealer pudar saat diketuk; tombol robot AI menutupi angka kanan; font Inter tidak dibundel sehingga tiap HP bisa beda; DOS dimuat sekitar 11 detik, STOK popup sekitar 10 detik, TRANSAKSI sekitar 6 detik.

## Ditunda Bro Ary (26 Des 2026, "nanti lagi")
- Menu KLAIM ikut ukuran tampilan HP 80%.
- TIM > Early Warning: rincian terbuka di bawah nama yang diklik (perlu mockup).
- Admin tahap 3 dan 4 (isi panel).

## Ukuran tampilan HP (26 Des 2026): SELESAI (lab), PERLU DICEK DI HP ASLI (Android, iPhone, HP yang zoom Chrome-nya 80%)
- Bro Ary: zoom 100% di HP terlalu besar, ingin 100% terasa seperti 80%, khusus HP. Mockup: doc/mockup/2026-12-26/dsm-ukuran-tampilan-hp-v1.html (100/90/85/80, dari layar asli).
- Rencana: atur lebar viewport HP, popup saran zoom 80% (zoomSuggestOverlay) dihapus, pilihan KECIL/SEDANG/BESAR di LAINNYA per HP. RISIKO: pengguna yang sudah menyetel Chrome ke 80% jangan sampai mengecil dua kali; harus dicek di HP asli.

## Brand > Growth, indikator ST vs SO (26 Des 2026): SELESAI (lab)
- Mockup dsm-growth-st-vs-so-v1.html disetujui dan sudah dikoding. Audit loncat ke atas selesai, perbaikan di assets/isian_tetap.js.
- Usul, belum diputuskan: TIM > Early Warning, rincian orang yang diklik di tabel tampil langsung di bawah barisnya (sekarang tetap di atas, halaman tidak ditarik).

## Admin · redesign (26 Des 2026): kerangka v1 disetujui ("oke bro"), Beranda Admin direvisi di v2, TUNGGU PERSETUJUAN + GAS
- v4 (dsm-admin-redesign-v4.html): v3 + isi ke-43 panel digambar ulang dengan satu set komponen. SUDAH GAS 26 Des 15.57. Tahap 1 selesai; tahap 2 sampai 4 (isi panel) belum. Aturan komponen: satu gaya tab (sg), satu baris filter berlabel di atas (br/fd), tombol aksi rata kanan, satu tombol biru per bagian, merah garis untuk yang menghapus, tabel seragam dengan TINDAKAN di kanan, ringkasan angka satu baris (sx), upload 3 langkah (up), simpan di kanan bawah (sv), tanpa kotak di dalam kotak biru. Daftar langsung tampil tanpa tombol MUAT (Region Map, Sub Region, Edit Target, Atur KPI, Badan Usaha, Riwayat Aktivitas, Checkpoint, Master Product, PIC).
- Urutan koding yang diusulkan: (1) kerangka + Beranda Admin, (2) Data Harian, Dealer, Approval, (3) KPI & Target, Pengguna & Akses, (4) sisanya. Fungsi, id, dan RPC panel tidak diubah.
- v3 (dsm-admin-redesign-v3.html): sama dengan v2, header kartu kelompok diberi warna lembut per kelompok. v2 sudah di-"gas" 26 Des 15.40, lalu ditahan untuk warna ini.
- v2: doc/mockup/2026-12-26/dsm-admin-redesign-v2.html. Beranda: strip kondisi (SELL THRU, SELL OUT, PUBLIKASI, MASTER, BACKUP, PENGGUNA), PERLU DIKERJAKAN berangka, DATA PER REGION, SERING DIPAKAI, kartu per kelompok (HP: 8 tombol kelompok). Butuh tambahan data server: rincian jumlah approval per jenis dan umurnya, waktu publikasi terakhir, waktu cek master terakhir.
- doc/mockup/2026-12-26/dsm-admin-redesign-v1.html (desktop + HP). Kepala biru dengan tab kelompok, panel langsung terbuka tanpa daftar lipat, Beranda Admin: PERLU DIKERJAKAN (menggabungkan banner Perlu perhatian dan TUGAS HARI INI), SERING DIPAKAI (sematan), SEMUA PANEL. Isi 43 panel tidak diubah. Hilang: MTD/LMTD, angka jumlah panel, warna per kelompok, donat DATA HARIAN, TERAKHIR DIBUKA.

## DOS Internal · data asli SCM 21 Des 2026 sudah masuk (26 Des 2026)
- Data mentah tidak disimpan di repo. Hasil lab HANDPHONE + TABLET (tanpa kode yang belum ada di master): stok 73.508, PO 1.566, ST 56.490.
- SUDAH DIPUTUSKAN: tetap bagi 30 hari; transit tidak dihitung (stok jadi 71.974, DOS 39,1); LIVE DEMO ikut; KATEGORI dipakai tetapi master masih FINISHED GOOD semua, sumber CONTINUE/NEW/EOL belum ada. Masih ditunggu: laporan DOS lama 21 Des untuk pembanding.
- Usul: satu kotak unggah untuk satu workbook + gaya halaman senada DSM. Mockup: doc/mockup/2026-12-26/dsm-dos-internal-satu-file-v1.html, SUDAH DIKODING 26 Des. Isinya: KATEGORI jadi kolom baru di sheet Harga (per type), tanggal Incoming PO ikut tanggal stok, menu MASTER dilebur ke UPDATE DATA.

## SELESAI (lab) · Beranda HP baru dan gaya tab (26 Des 2026)
- Sudah dikodekan sesuai "gas A": Beranda HP panel biru, tab HP 10 halaman, tab desktop menyatu judul (A), tab menempel saat digeser, ADMIN oranye. Rincian di CHANGELOG. Catatan di bawah ini riwayat pilihan mockup.
- Mockup: doc/mockup/2026-12-26/dsm-beranda-gambar-v1.html. 1 panel biru (disarankan), 2 garis tipis, 3 naik ke langit, 4 kartu putih di bawah tab, 5 mengecil sendiri.
- Bro Ary memilih susunan nomor 1 (panel biru). Warna panel, tab, dan latar: doc/mockup/2026-12-26/dsm-beranda-warna-panel-v1.html (1 biru DSM disarankan, 2 putih, 3 biru langit muda, 4 hijau petrol, 5 ikut suasana). Tunggu pilihan dan "gas".
- Usulan akhir: doc/mockup/2026-12-26/dsm-beranda-warna-otomatis-v1.html. WARNA PANEL: BIRU DSM (bawaan) atau IKUT GAMBAR (warna diambil dari gambar, kontras tulisan putih minimal 5,5, bisa dipilih manual), jadwal punya pilihan sendiri. Tunggu "gas".
- Bro Ary memilih warna statis BIRU DSM (#0B5CAD, latar #E8F1FB); IKUT GAMBAR tidak dipakai. Tab aktif tanpa kotak: doc/mockup/2026-12-26/dsm-beranda-tab-aktif-v1.html (1 garis kuning disarankan, 2 garis putih, 3 sorot tipis). Tunggu pilihan dan "gas".
- Bro Ary memilih SOROT TIPIS, sorot harus penuh sampai pojok panel: doc/mockup/2026-12-26/dsm-beranda-tab-aktif-v2.html (acuan terakhir). Tunggu "gas".
- Bro Ary suka gaya tab v2 dan minta diterapkan ke tab lain. Mockup dari halaman asli (HP): doc/mockup/2026-12-26/dsm-tab-semua-halaman-v1.html (TIM, BRAND, TRANSAKSI, ANALISA, DOS, KPI, PERINGKAT, TRANSFER, KOREKSI, NOTIFIKASI). Hanya tab utama; pilihan di dalam halaman (mis. SELL THRU | MOD | NOO) tetap. CSS acuan ada di mockup. Desktop belum diubah. Tunggu "gas".
- HP: Bro Ary bilang oke (belum bilang gas). Desktop: doc/mockup/2026-12-26/dsm-tab-desktop-v1.html, A tab menyatu di panel judul (disarankan), B panel sendiri. Halaman: BERANDA, BRAND, TIM, ANALISA, TRANSFER, KOREKSI. Pada A tab BRAND/TIM/KOREKSI naik ke atas filter dan kartu; toggle INDIKATOR di TIM tetap. Tunggu pilihan dan "gas".
- Semua opsi: nama sejajar logo, tulisan suasana tanpa kotak, tombol muat ulang pindah ke kanan. Bila diterapkan, contoh layar di Admin › Tampilan Beranda harus ikut disamakan.

## SELESAI (lab) · Audit Mode Demo (26 Des 2026)
- Penyebab data nyangkut: simpanan tab lama + token bersama antar tab. Rincian di CHANGELOG. Demo dibandingkan dengan login asli untuk SALES, ASM, RGM, TELEMARKETING: sama, kecuali tombol export dan publikasi yang memang dikunci.
- Perangkat yang telanjur terdaftar notifikasi atas nama akun Demo lepas setelah Super Admin menekan SIMPAN di Perangkat › Notifikasi dari perangkat itu.

## SELESAI (lab) · Admin › Sistem › Hari Libur & Tampilan Beranda (25 Des 2026)
- Sudah dikodekan dan diuji di lab, belum dicek di server asli. Data: `_props` TAMPILAN_CFG, foto: `storage/tampilan` (dibuat otomatis, harus bisa ditulis). Tab TANGGAL LIBUR hanya Super Admin. Batas awal pencapaian tetap 70/50/30/0 (Bro Ary belum memilih batas baru; usulan 100/90/70/50/0). Popup libur tidak muncul saat sedang di halaman Admin.
- Mockup: doc/mockup/2026-12-25/dsm-tampilan-beranda-libur-v1.html. Tab JADWAL (popup dan/atau ilustrasi Beranda HP; sekali/tiap tahun/tiap minggu; tanggal + jam), TAMPILAN BAWAAN (foto + tulisan pagi/siang/sore/malam/Minggu/libur, popup bawaan), KOLEKSI FOTO (unduh, unduh semua, contoh ukuran). Klik foto = tampil besar (SEBELUMNYA, UNDUH, TUTUP, BERIKUTNYA).
- Satu jadwal bisa FOTO DAN EFEK BERANDA BEDA DARI POPUP (foto popup 1200x600, foto Beranda 1280x800; foto Beranda kosong = ikut foto jam).
- TAMPILAN BAWAAN bisa + TAMBAH JAM (nama, mulai, selesai, foto, sapaan, tulisan), mis. PETANG 18:00-19:00. Jam tambahan menang atas jam pokok selama rentangnya; tidak boleh saling bertabrakan dan tidak boleh lewat tengah malam. Sapaan semua jam bisa diubah.
- Tab PENCAPAIAN: tingkat bebas (batas mulai %, foto, tulisan kartu, tulisan atas), hitung dari PACE atau % CAPAI TARGET, mulai hari kerja ke-N (awal 6), pilihan foto tingkat dipakai saat malam. Isi awal = aturan sekarang (70/50/30/0). Wajib ada tingkat 0%, batas tidak boleh kembar. Foto/tulisan atas kosong = ikut jam.
- EFEK per jadwal, per jam, dan per tingkat pencapaian: TANPA, KILAT PELAN, KILAT KUAT, HUJAN, HUJAN + KILAT, SALJU, KEMBANG API, CONFETTI (digambar di canvas). Efek tingkat menang atas efek jam. GIF/WEBP bergerak boleh diunggah apa adanya, maksimal 3 MB, efek otomatis dimatikan. Hormati prefers-reduced-motion; berhenti saat ilustrasi tidak terlihat.
- Urutan pakai: jadwal > hari libur > hari Minggu > pencapaian > jam tambahan > jam pokok. Tulisan kartu performa selalu ikut pencapaian. Tidak ada jadwal = bawaan. Jadwal bentrok: rentang paling pendek yang tampil.
- Akses: Admin dan Super Admin.

## SELESAI · Transisi pindah menu (25 Des 2026)
- Mockup: doc/mockup/2026-12-25/dsm-transisi-menu-v1.html. Dipasang: HP opsi 4 TUMPUK (View Transition, 0,3 detik), desktop opsi 5 KARTU BERURUTAN.
- Kode: `dsmTr` di assets/dsm.js (hold/swap/blocks/reveal). Halaman lama ditahan (.trOld) sampai render() selesai; layar loading baru muncul setelah 0,4 detik; klik menu beruntun -> yang terakhir dibuka.
- Browser tanpa View Transition (iPhone sebelum iOS 18, Chrome lama): HP memakai fade 0,18 detik. prefers-reduced-motion: tanpa animasi.
- Perlu dicek di HP asli spek rendah; kalau patah-patah ganti ke FADE HALUS.
- Bug lama filter BRAND menu TIM berubah sendiri: SUDAH diperbaiki (assets/tim_v2.js, pilihan TIM dan BRAND dipisah).
- ATURAN dari Bro Ary (25 Des 2026): kalau nemu bug langsung diperbaiki, lalu dilaporkan. Mockup + gas tetap untuk fitur/tampilan baru.

## 24 Des 2026 · Menu Brand: omzet dan histori per type (MOCKUP v1, tunggu "gas")
- Mockup: doc/mockup/2026-12-24/dsm-brand-omzet-type-v1.html
- TREN SELL THRU: pilihan UNIT/OMZET + checklist type (maks. 6). 0-1 type = batang seperti sekarang, 2+ type = garis per type + tabel per bulan. Target hanya tampil di UNIT semua type.
- RINCIAN MINGGUAN: pilihan UNIT/OMZET. SO tidak punya nilai rupiah di data; usulan: ESTIMASI OMZET SELL OUT = unit SO x harga rata-rata ST type itu (bulan ini, kalau 0 pakai bulan terakhir yang ada ST; belum pernah ada ST = "-"). % SO/ST tetap dari unit.
- Sudah di dev tapi BELUM dikirim ke Amien: KPI RGM + DOS (67ed3e2), patokan terakhir Update 24 Des 13.20.

## SELESAI · DOS: ST & SO bulan berjalan / dari awal (24 Des 2026)
Sudah dikoding, diuji di lab, belum di data asli. Belum dikirim ke Amien bersama KPI RGM (4bef5f9): hitung dari 97001d8.
Mockup: doc/mockup/2026-12-24/dsm-dos-st-so-bulan-v1.html (data lab). Tabel RINCIAN DEALER × BRAND: pilihan ST & SO = BULAN BERJALAN (bawaan) | DARI AWAL, diingat per perangkat; EST. STOCK, SO basis, DOS, kondisi tidak berubah; TOTAL dan MOD kolom ST/SO ikut; export Excel DOS dapat pilihan yang sama.
Kode: stockBalanceUnscoped_ (lib/store.php, tambah masuk/keluar sejak tanggal 1 bulan asof, dua jalur: SQL dan memori, kunci memo mvbal ikut berubah), StockCore::calculate cumST/cumSO, apiDOS view WIDE, dosExportDealerRows_, v7DosWide + tog di assets/dsm.js. Batas tanggal = asof (tanggal terkecil antara cutoff ST dan SO).

## SELESAI · KPI RGM: jarak antar kartu, desktop saja (24 Des 2026)
Sudah dikoding, diuji di lab dengan angka dari screenshot user. Belum dikirim ke Amien (hitung dari 97001d8). Judul brand satu region berlaku di desktop dan HP.
User MENOLAK opsi A dan B (dsm-kpi-rgm-rincian-v1.html), kartu sekarang dipertahankan, hanya terasa terlalu menempel. Mockup baru: doc/mockup/2026-12-24/dsm-kpi-rgm-jarak-v2.html (jarak 12px jadi 24px, latar grid biru muda + padding 20px, garis tepi kartu lebih tegas). Hanya CSS .v7rgGrid @media min-width:900px.
Tambahan user: judul brand dengan satu region cukup "ITEL JABODETABEK", tulisan "dihitung dari semua penjualan (sub) region" (.rgRb) dihapus. Yang lebih dari satu region tetap di tanda i.
Catatan opsi yang ditolak:
Mockup: doc/mockup/2026-12-24/dsm-kpi-rgm-rincian-v1.html. A = satu tabel (RGM ke samping, brand urut sama, bobot 0% disembunyikan, POIN | BOBOT digabung, TOTAL dan TERLEMAH menempel); B = kartu dirapikan. Saran: A. HP tidak diubah. Kode: v6RgmKpiHtml di assets/dsm.js (bagian det), CSS .v7rgCard di assets/dsm.css. TERLEMAH sekarang ikut menghitung indikator bobot 0%.

## SELESAI · Program: UPDATE VIA EXCEL (24 Des 2026)
Mockup: doc/mockup/2026-12-24/dsm-program-update-excel-v1.html. Ganti TEMPEL DARI EXCEL + UNDUH TEMPLATE di form program. Download peserta sekarang (.xlsx), unggah / tempel, pilih SAMAKAN DENGAN EXCEL atau TAMBAH / UBAH SAJA, pratinjau BERTAMBAH / KELUAR / TARGET BERUBAH / TETAP / BERMASALAH, lalu TERAPKAN KE DAFTAR (tersimpan setelah SIMPAN PROGRAM).
Sudah dikoding, diuji di lab, belum di data asli, terkirim di Update 24 Des 13.20. Judul kolom kode di file: KODE_DEALER_INDUK (KODE_DEALER dan kode toko tetap dibaca). Form ubah program hanya ada di desktop. apiProgramSave melewati dealer tanpa target tanpa pemberitahuan (prgClean_ `if (!$pos($v)) continue`). Form user 117 peserta, halaman detail sebelumnya 102; sebabnya belum dipastikan.

## SELESAI · Program: SALIN FOTO dan KOLOM (24 Des 2026)
Mockup: doc/mockup/2026-12-24/dsm-program-salin-foto-v1.html. Foto = tabel di layar (filter, cari, PER BULAN / PER BRAND, kolom), semua baris hasil filter. KOLOM: REGION, SUB REGION, ASM, SALES, GAP, % PROYEKSI, BUTUH / HARI bisa disembunyikan, diingat per perangkat. TOTAL mengikuti dealer yang tampil (sekarang c.total dari server = semua peserta). Pola salin: AKSES TIM di assets/dsm.js (ClipboardItem, cadangan unduh PNG).
Sudah dikoding, diuji di lab, belum di data asli. Terkirim di Update 24 Des 11.15.

## SELESAI · Koreksi: kotak kuning koreksi lepas (24 Des 2026)
Mockup: doc/mockup/2026-12-24/dsm-koreksi-lepas-v1.html. Satu baris (LIHAT / SEMBUNYIKAN), isi jadi tabel, CARI per dokumen, CABUT massal satu alasan. Sembunyi diingat per perangkat, muncul lagi bila ada koreksi lepas baru. 7 koreksi September (dealer 319.530, ke PURNAMA) masih lepas per 24 Des 10.40.

## 26 Des 2026 · Beranda HP versi MANAGEMENT (SELESAI DI DEV)
- Permintaan Bro Ary: ilustrasi khusus HOS ke atas. Mockup: doc/mockup/2026-12-26/dsm-beranda-management-v1.html, contoh gambar buatan sendiri: folder ilustrasi-management.
- Jadi: MANAGEMENT = HEAD OF SALES, COO, CCO, BOARD OF DIRECTOR (TMP_MANAJEMEN di lib/api_tampilan.php); lainnya TIM LAPANGAN (termasuk RGM, Admin, Super Admin). Foto dan tulisan terpisah per kelompok, jadwal punya TAMPIL KE (SEMUA, LAPANGAN, MANAGEMENT). Bro Ary akan mengganti gambar contoh dari Admin.

## PATOKAN AMIEN: Update 26 Des 10.30 (26 Des 2026)
- Sudah dikirim ke Amien (12 file, s.d. commit 9cef72a). Kiriman berikutnya dihitung dari 9cef72a. Menunggu cek user setelah deploy: Demo sebagai HOS (Beranda HP management) dan ganti foto dari Admin.

## Patokan sebelumnya: Update 26 Des 08.40 (26 Des 2026)
Terkirim sampai commit a931da6 (30 file, 7 baru: setelan tampilan Beranda, Mode Demo, Beranda HP dan tab baru, transisi menu, DOS bulanan). Daftar berikutnya dihitung dari commit ini; patokan 24 Des 13.20 (97001d8) tidak dipakai lagi.

## SELESAI · Koreksi: tiga sales (24 Des 2026)
Mockup: doc/mockup/2026-12-24/dsm-koreksi-tiga-sales-v1.html. Sudah dikoding, diuji di lab, belum di data asli.
- Sales maintain dihitung saat dibaca (txcOwner_), publikasi dan dsm_attr tidak diubah. Transaksi sebelum tanggal mulai pencatatan per brand tanpa pemegang tersimpan = Belum tercatat.
- Kolom SALES DI FILE ST | SALES MAINTAIN | SALES EFEKTIF + label asal. SALES MAINTAIN per dealer, per brand, per tanggal transaksi (permintaan user).
- Tombol menyebut nama tujuan + jumlah berubah, dikunci bila tidak ada yang berubah; pesan hasil tampil di layar; tanda MENUNGGU DIPROSES sampai antrean selesai.
- BUG (terlihat di lab): marker ST_BERBEDA menyimpan owner_nik = nik file ST, bukan pemegang dealer (txOwnerInfo_). Akibatnya JADIKAN SALES MAINTAIN melewati transaksi itu.
- Teks "Semua halaman sudah memakai Sales efektif yang baru" muncul sebelum antrean selesai, harus diganti.
- Usulan terpisah, belum di mockup: pilih semua hasil cari di atas 50.

## Repository

Development repository:

`aryhidayattt/dsm`

Stable branch:

`main`

Active development branch:

`dev`

The `dev` branch is the canonical current development state.

External AI chat memory, old ZIP packages, and `/home/claude/run` are supporting history only when they conflict with the repository.

---

## Current Status

- Initial DSM development baseline has been committed and pushed.
- ChatGPT GitHub integration is connected and can read/write the private DSM development repository.
- Shared AI context is stored in Git so Claude, ChatGPT, and human development can stay synchronized.
- Local secrets are separated from tracked configuration.
- `config.local.php` is ignored by Git.
- Safe example configuration exists in `config.local.example.php`.
- Development repository remains separate from Amin's final repository: `amienramdhani/dsm_app`.
- Claude's previous final handoff has been reconciled against the current `dev` code and current approved decisions.

- 2026-10-19: Fase 3 langkah 2 selesai di kode (BELUM TERUJI): `lib/tx_effective.php` + panggilan di `publish_`. Rancangan Phase 3 disetujui user. Berikutnya langkah 3 (tabel pengecualian + menu KOREKSI TRANSAKSI). Transfer masih menulis ulang partisi ST sampai langkah 5.

- 2026-12-07: Analisa › Reaktivasi: ringkasan per level + tab STATUS DEALER sudah dikode (BELUM dites dengan data asli). Terbuka: Dealer Tutup (api_tutup.php) dan halaman Analisa lama membaca kolom REGION customer sebagai sub region (dealer baru bisa tampil region besar); belum diubah, menunggu persetujuan.
- 2026-12-08: Cek Region Dealer (Admin › Region › Wilayah) sudah dikode, BELUM dites dengan data asli. Panduan sudah dibuat. Opsi PERBAIKI cuma menyimpan wilayah tambahan; koreksi region dan ganti sales lewat form dealer. Ambang dugaan kota (4 dealer, 80%) perlu dicek ke data asli.

---

## Current Workflow

Development:

DSM local / AI development
→ `aryhidayattt/dsm`
→ branch `dev`
→ test / review

After approval:

`dev`
→ `main`
→ final review
→ transfer/finalize into Amin's `dsm_app` repository.

Do not use the old numbered ZIP-package flow as the canonical development workflow anymore.

---

## Shared AI Context

Read in this order before meaningful development work:

1. `CLAUDE.md`
2. `doc/ai/PROJECT_RULES.md`
3. `doc/ai/DECISIONS.md`
4. `doc/ai/CURRENT_STATE.md`
5. `doc/ai/HANDOFF.md`
6. `doc/ai/CHANGELOG_AI.md`

For Claude specifically, also read:

`doc/ai/CLAUDE_SYNC.md`

---

## Important Current Reconciliation Findings

### Telemarketing KPI UI

Approved decisions are ahead of some current UI code.

Latest approved direction requires:

- one indicator per row,
- active/inactive indicator,
- Actual source,
- KPI parameters,
- weight,
- interactive progress toward 100%,
- `Salin ke TM lain`,
- no dominant internal IDs,
- no generic `Aksi` button as the main drill-down pattern.

Current code still contains some older patterns, so the existing UI must not be treated as the final approved design.

### KPI Validation

Latest approved Telemarketing validation structure is:

- subordinate/other TM detail panel,
- current TM's own validation panel,
- compact one-row KPI information,
- Target / Actual / Achievement / Score where relevant,
- `Rincian` drill-down,
- dealer counted/unmet/reason/Sales owner where relevant.

### Notification permission mismatch

Older handoff says all roles may send notifications within scope.

Current code gives Sales and Telemarketing no recipient scope.

This is a known code/requirement mismatch and must not be silently assumed resolved.

### Config architecture

Older instructions referring to secrets inside tracked `config.php` are obsolete.

Tracked `config.php` loads ignored `config.local.php`.

Never commit secrets.

### AI Assistant

Current repository contains a substantial Gemini-based read-only AI Assistant backend. Runtime/completeness still requires validation, but the repository is materially ahead of the older handoff description.

---

## Important Safety

Do not commit:

- `config.local.php`
- API keys
- DSM PEPPER
- credentials
- passwords
- private keys
- tokens

`storage/cache` currently remains versioned because the deployment may depend on generated JSON files.

Do not remove it from Git until the runtime/deployment dependency is confirmed.

---

## Current Priority

Before new large DSM changes:

1. use the current `dev` branch as baseline,
2. preserve approved decisions,
3. do not restore older Claude-session UI where newer decisions exist,
4. implement only requested changes,
5. update AI documentation after meaningful work.

---

## Pending

- Continue DSM development from `dev`.
- Reconcile implementation gaps against the latest approved Telemarketing KPI/validation design when the user requests coding.
- Validate notification runtime/permissions on the actual environment when requested.
- Update this document after meaningful development sessions.

---

## Sesi 2026-10-19 - Fase 1 revisi (Claude)

Rencana kerja 3 fase (disetujui user): Fase 1 = Bug #1-#5 + Request #1-#5 + #10-#12; Fase 2 = Alihkan Portofolio / Transfer Sales (#6-#9); Fase 3 = Koreksi Transaksi + Raw/Effective Sales (#13-#19). Transfer ke `amienramdhani/dsm_app` hanya setelah SEMUA fase lolos uji dan atas perintah user. `main` tidak disentuh. `backup-dev-20261018` hanya referensi.

Selesai dan dikonfirmasi user di lokal: Bug #1 (sisi Admin), #2, #3, #4, #5, Request #1 (lihat CHANGELOG_AI 2026-10-19).

Berikutnya di Fase 1: Request #10 -> #11 -> #12, lalu Request #2-#5. Aturan kerja: satu bug/request = satu commit, tandai BELUM TERUJI bila belum dites, bump versi cache loader sekali per perubahan logis, role harus divalidasi di frontend DAN backend.

Fakta kode yang perlu diingat:
- Loader aset Admin ada di assets/searchable.js (rantai portfolio_transfer -> dealer_transfer_direct -> transfer_ui_hotfix -> admin_revision -> ...), versi cache dibump manual di sana.
- Transfer Dealer native: `PAGE==='transfer'` -> `transferDealerPage()` -> `window.dsmDealerTransfer.openPage('dtdPageApp')`. Panel Transfer Dealer lama di accordion Admin (`injectAdmin()`) masih ada sampai Request #10.

## Update 2026-10-19 (Phase 1)
- Request #10/#11/#12 selesai di kode (BELUM TERUJI di app nyata). Approval terpusat = panel Admin "Approval" (group `ap`). Sisa Phase 1: Request #2-#5.
- Request #2-#5 diimplementasi (BELUM TERUJI). Phase 1 kode selesai; tinggal tes user per role. Berikutnya Phase 2 (#6-#9).


## Phase 3 langkah 3+4 (2026-10-19)

- Menu Koreksi Transaksi ditambahkan (grup Lain, Admin/Super Admin). BELUM TERUJI di app nyata.
- Berikutnya: langkah 5 (pindah 6 raw reader ke resolver, hentikan rewrite ST, export lineage), lalu Target SO per dealer, lalu QA #20.

## Phase 3 langkah 5 (2026-10-19)

- Reader ST mentah memakai `txEffRaw_`; transfer tidak lagi menulis ulang partisi ST; export RAW ST punya kolom lineage. BELUM TERUJI.
- Perlu dites: Transaksi/export/preview setelah transfer, upload ST ulang, publish dengan TXEFF_OFF=1.
- Berikutnya: Target SO per dealer, lalu QA #20. `sliceCmp` override masih ada.

## Target SO per dealer · Tahap A (2026-10-19)

- Menu Target SO + upload Excel + tinjau read-only. Skor KPI belum berubah. BELUM TERUJI.
- Tahap B (belum): skor Σ min(aktual, 1,2×target dealer)/Σ target; target ikut pemilik dealer per tanggal (pro-rata hari); fallback `_kk_target`; transfer tidak memindahkan target manual untuk dealer bertarget.

## Target SO Tahap B (2026-10-19)

- Skor SO KPI Khusus memakai target per dealer (lihat CHANGELOG_AI). Transfer dealer tidak memindahkan target dealer (mengikuti kepemilikan per tanggal); `_kk_target` manual tetap dipakai hanya jika subjek tidak punya dealer bertarget.
- Berikutnya: QA #20 lintas role/desktop/mobile; keputusan `sliceCmp`.


## Mobile kit (2026-10-19)
- `assets/mobile_kit.css` = kulit compact HP untuk Admin (Akun pengguna, Cari/Tambah dealer, Approval, form user), Koreksi, Target SO, Transfer Dealer. Presentasi saja. Perlu diuji user di HP nyata per role (Super Admin vs Admin wilayah). Desktop Approval disetujui (sudah memakai tampilan desktop yang ada); desktop user/dealer belum disetujui.

## Request dicatat - padatkan tabel desktop (2026-10-19, BELUM DIKERJAKAN)
- User minta tabel desktop berikut dipadatkan (baris lebih rendah, kolom lebih rapat, kurangi scroll). Hanya dicatat, belum ada kode; tunggu mockup/go-ahead.
- 1) Early Warning - Sell Thru (ASM): baris ~50px dengan sub-baris kecil (RGM · sales, region induk), bar Ach vs time gone, proyeksi + pill, tren 7 hari, tombol Detail.
- 2) Pencapaian Tim - ASM: baris ~50px (NAMA / RGM dengan sub-label "RGM" / REGION), area tabel tinggi terbatas dengan baris Total sticky.
- Berlaku desktop saja; HP tetap existing. Tabel berwarna yang sudah disetujui jangan disentuh. Terkait rencana gaya "Desktop 1" untuk tabel default (menunggu jawaban soal badge Ach dan kolom pertama sticky).
- 3) Tabel grup "Tim <ASM>" (kolom SALES / REGION, baris Total; klik tim membuka sales di bawahnya): user minta dirapikan. Tambahan request: saat satu tim dibuka, tim lain dibuat samar (dim/redup) supaya fokus ke tim yang terbuka. Hanya dicatat, belum ada kode. Fokus-samar murni presentasi (CSS + toggle kelas), tidak mengubah data/total; perlu cek apakah beberapa tim boleh terbuka bersamaan. Desktop dulu; HP tetap existing.

## Tabel padat desktop (2026-10-19)
- `assets/table_dense.css` (dimuat loader `searchable.js`, hanya >=761px; HP tidak berubah): (1) tabel DEFAULT (header biru muda) -> gaya Desktop 1 (header gradient, zebra, hover, baris 34px, baris total); keluarga tabel berwarna dikecualikan lewat daftar `:not(...)` + `:has(th.v7bh/.metricHead/.grp/...)`. (2) Early Warning satu baris per ASM (sub-info inline, 32px). (3) Pencapaian Tim ASM: baris 32px, label RGM inline, warna kolom tetap. (4) Perbandingan Tim (`.v6gttable`): grup tertutup meredup saat ada grup terbuka (CSS `:has`, tanpa JS; beberapa grup boleh terbuka sekaligus seperti sebelumnya).
- Tidak ada perubahan data/logika/total. Badge Ach TIDAK ditambah (tidak ada batas baru); kolom pertama sticky tidak diubah.
- Diuji hanya di fixture CSS (desktop 1440 + HP 390: tabel HP identik). BELUM diuji di app asli per role; cek tabel berwarna lain yang mungkin lolos pengecualian (jika ada tabel berwarna ikut berubah, tambahkan kelasnya ke daftar `:not` di file itu).

## Request dicatat - Beranda HP (2026-10-19, BELUM DIKERJAKAN)
- Mockup "Mockup beranda dan popup libur" board A (hero tipis) DISETUJUI hanya bagian ATAS: hero gradient (sapaan + avatar inisial + lonceng + angka Sell Thru bulan ini + time gone/sisa hari kerja) dan strip kartu kecil yang menimpa hero (Proyeksi, Dealer aktif, Early Warning, bisa digeser).
- Bagian BAWAH beranda (jalan pintas, perlu perhatian, dll di mockup) TIDAK dipakai: biarkan seperti beranda existing.
- Popup selamat berlibur (board C) dari tabel `Hari_Libur`: sekali per hari libur; status persetujuan belum dikonfirmasi user, jangan dikerjakan dulu. Peta/koordinat dealer: di-skip.
- Mockup baru dicatat, belum ada kode. Perlu go-ahead sebelum coding; HP saja, desktop beranda belum disetujui.
- UPDATE (user setuju): popup selamat berlibur (board C) DISETUJUI. Sumber tanggal/nama dari tabel `Hari_Libur`; muncul sekali per hari libur per perangkat (diingat di browser); isi: tanggal, "Selamat [nama hari libur]", catatan hari tidak dihitung sebagai hari kerja, tombol "Terima kasih". Belum dikerjakan, tunggu go-ahead. Peta dealer tetap di-skip.
- UPDATE hero beranda HP (user pilih): hero IKUT JAM buka app (pagi 05-10, siang 10-15, sore 15-18, malam 18-05; langit/matahari/bulan/bukit + sapaan), TANPA ikon wajah/mood. Kalau penjualan jelek (laju Ach vs time gone < 40%, batas dari user) muncul animasi HUJAN deras di hero. Mockup: "Mockup hero waktu dan mood" board 1. Detail hujan (tingkatan, hari awal bulan netral, reduced-motion) belum diputuskan; belum dikerjakan.

## Request dicatat - Early Warning (2026-10-19, BELUM DIKERJAKAN)
- Kolom nama di Early Warning tidak perlu menampilkan ATASAN (sub-baris "RGM <nama> · n sales"). Minimal: untuk tingkat RGM jangan tampilkan atasan (Head of Sales). User belum memutuskan apakah hilang total untuk semua tingkat; tanya ulang saat coding.
- Warna teks tingkat ASM dan RGM dibedakan (belum ditentukan warna dan bagian mana: nama saja atau juga sub-label). Hanya presentasi, jangan ubah data/urutan. Terkait pemadatan Early Warning yang sudah dikerjakan di `assets/table_dense.css` (sub-info saat ini inline, 32px).

## Request dicatat - tinggi baris & bold tabel (2026-10-19, BELUM DIKERJAKAN)
- "Pencapaian per Indikator" (tingkat SALES, per brand): baris terlalu tinggi (nama + region 2 baris, ~50px). User minta dipadatkan seperti tabel lain (nama dan region satu baris/inline atau tinggi lebih rendah). Header berwarna/hijau per brand jangan diubah.
- Tabel "Perbandingan Tim" (`.v6gttable`, baris "Tim <nama ASM>" + kolom Region): teks nama tim dan region jangan bold (font-weight normal/medium). Baris Total boleh tetap tebal (belum dikonfirmasi). Hanya presentasi.

## Keputusan hero beranda HP (2026-10-19, BELUM DIKERJAKAN, tunggu "gas")
- Referensi user: file `dsm_mobile_hero_clean_kilat.html` (5 gambar WebP: pagi, siang, sore, malam tanpa orang, badai). Gambar dipakai persis, diperkecil ke ~640px (~20-30 KB/gambar), lazy per waktu. Hanya HP, desktop tidak disentuh, bagian bawah beranda tetap existing.
- Pace = capaian Sell Thru / Time Gone (hanya Sell Thru).
- 4 tingkat: >=70% aman (gambar sesuai jam), 50-69%, 30-49%, <30% (makin gelap dan kilat makin sering). Batas persis (apakah 70 masuk aman) dan gambar tiap tingkat belum final.
- Hari awal bulan: 5 hari kerja pertama selalu tampil normal (bukan 3).
- Chip teks suasana boleh, emoji ikon di kartu ringkasan dibuang. Tanpa garis petir; kilat hanya flash lembut, patuhi prefers-reduced-motion. Malam: toko menyala dan tanpa orang (sudah oke).
- Popup selamat berlibur dari `Hari_Libur` tetap langkah terpisah.

## Hero Beranda HP - DIKERJAKAN (2026-10-19)
- File baru: `assets/mobile_hero.js`, `assets/mobile_hero.css`, `assets/hero/{pagi,siang,sore,malam,badai}.webp` (640x400, 11-16 KB). Dimuat lewat `assets/searchable.js` (CSS `?v=20261019a`, JS `?v=20261019a`). `index.php` TIDAK diubah.
- Cara kerja: MutationObserver pada `#main`; saat `PAGE==='beranda'` dan `V6X.data` ada (bukan drill), sisipkan `#dsmHero` sebagai anak pertama `#view`. Data dari V6X tanpa request baru: node `N` (level RGM ke atas) atau `O` (ASM/Sales), SELL THRU. Pace = (aktual/target) / (hari kerja berjalan/total hari kerja).
- Tingkat: >=70 aman (gambar sesuai jam: pagi 05-10, siang 10-16, sore 16-19, malam lainnya); 50-69 t1, 30-49 t2, <30 t3 = gambar badai (malam tetap gambar malam) makin gelap, kilat flash tiap 8-12 / 5-8 / 3-5 detik. Tanpa target atau hari kerja berjalan <=5: tampil normal, pace tidak ditampilkan.
- Hanya HP (`max-width:760px`); desktop `display:none`. Bagian bawah Beranda existing tidak diubah, kartu ring existing tetap ada. Avatar/bell referensi tidak dipasang karena topbar existing sudah ada. Reduced-motion: kilat tetap jalan dengan durasi lebih lembut.
- Diuji di fixture headless (HP + desktop, 4 tingkat, 5 hari awal, tanpa target). BELUM diuji di app asli: perlu QA Beranda HP per role (RGM ke atas, ASM, Sales), Ctrl+F5.
- Belum: popup selamat berlibur (langkah terpisah).
- Revisi hero (2026-10-19, setelah QA user): hero dibuat FULL-BLEED (lebar penuh, mepet atas, sudut bawah membulat 26px), sisipan pindah ke awal `#main`. Saat hero aktif, `#main` diberi class `dsmHeroOn`: judul "BERANDA" (`.ptitle`) dan baris MTD/LMTD (`.psub`) disembunyikan HANYA di Beranda HP; padding atas `#main` 0. Panel "ST belum lengkap" tetap tampil di bawah hero. Versi aset `20261019b`. Hero dilepas (class dihapus, judul kembali) saat drill-down atau halaman lain.
- Font hero (2026-10-19): hero HP memakai Plus Jakarta Sans (OFL), self-host `assets/hero/pjs-600.woff2` dan `pjs-800.woff2` (~12 KB each, subset latin), hanya untuk `#dsmHero` (font app lain tidak berubah). Nama 19px/800, pace 28px/800. Versi aset `20261019c`.
- Hero sticky (2026-10-19): hero `position:sticky` dengan `top = tinggi topbar - setengah tinggi hero`, jadi saat scroll naik sampai tersisa 50% tinggi lalu menempel di bawah header (tanpa layout shift). JS `geo()` menghitung `--hsTop`, `--hsHalf`, `--k` (0..1); sapaan turun mengikuti, chip suasana memudar. Diuji di fixture; sticky bisa gagal di app asli bila ada ancestor ber-overflow (tidak ditemukan di CSS). Versi aset `20261019d`.
- Pertanyaan terbuka: bar "Nasional / n data Sales + Filter" (`.subbar`) dan panel "ST belum lengkap" di Beranda HP, user bilang "khusus beranda ini juga ga perlu"; belum diputuskan karena Filter dipakai untuk ganti cakupan/periode.
- Filter Beranda HP (2026-10-19, keputusan user): bar `.subbar` ("Nasional / n data Sales" + tombol Filter) disembunyikan di Beranda HP (`body.dsmHeroPage`). Inisial di kanan atas (`#avatarTop`) jadi tombol (role=button, titik filter kecil): ketuk membuka popover berisi crumb + select Cakupan/Periode (`.subbar.hsOpen`, fixed di bawah topbar). Tutup saat ketuk di luar, Esc, atau setelah ganti pilihan. Halaman lain/desktop tidak berubah. Versi aset `20261019e`. Panel "ST belum lengkap" belum disentuh (menunggu keputusan user).
- Tab Beranda sticky (2026-10-19): `.v7btabs` (RINGKASAN/WILAYAH/TREN/TIM & KPI) di Beranda HP saat hero aktif memakai `top = topbar + setengah tinggi hero + 6px` supaya menempel DI BAWAH hero dan tidak overlap (var `--hsTop`/`--hsHalf` juga diset di `#main`). Versi aset `20261019f`.

## Mockup disetujui, tunggu "gas" (2026-10-19, BELUM DIKERJAKAN)
- Beranda HP: tab `.v7btabs` pakai alas solid warna halaman sampai menempel ke hero supaya konten tidak tembus di celah atas/kiri/kanan tab. Mockup: "Mockup Lainnya dan Tab".
- HP: Cakupan dan Periode dipindah ke menu Lainnya (`openMobileMore`), kartu "Cakupan & Periode" paling atas, 2 baris ketuk (select native). Titik filter di inisial kanan atas dibuang (popover `.subbar.hsOpen` diganti).
- Chip "Nasional · Sep 2026" di hero: belum diputuskan.
- Keputusan lanjutan Beranda HP (2026-10-19, BELUM DIKERJAKAN): chip "Nasional · Sep 2026" di hero TIDAK dipasang. Baris "Data lengkap s.d. ..." di header atas disembunyikan di Beranda HP (user: tidak perlu ditampilkan; usulan: tampilkan di kartu Cakupan & Periode di Lainnya). Peringatan "ST belum lengkap" tetap hanya untuk Admin/Super Admin (sudah demikian di kode), di bawah hero.

## Paket "gas semua" (2026-10-19) - DIKERJAKAN, perlu QA user
1. Beranda HP: tab `.v7btabs` tidak tembus (band fixed `#dsmBand` solid di belakang hero+tab, z 15; hero z 25). Cakupan dan Periode pindah ke kartu `.hsCard` di menu Lainnya (select asli diteruskan ke `#scopeSelect`/`#periodSelect`, ditambah "Data lengkap s.d."). Baris "Data lengkap" di topbar HP disembunyikan saat Beranda (`.v7status .v7stx`, tombol perbarui tetap). Popover filter avatar dibuang. Font hero/popup: Inter self-host (`assets/hero/inter-600/800.woff2`), pengganti Plus Jakarta Sans. Aset `mobile_hero.* ?v=20261019h`.
2. Popup selamat berlibur: `assets/holiday_popup.js` (`?v=20261019b`). Sumber `BOOT.v6hol` + nama dari `BOOT.v6holn` (BARU: `apiV6Boot` di `lib/api_analisa.php` menambah `holn` dari kolom KETERANGAN; `index.php` start() menyimpan `BOOT.v6holn`). Sekali per tanggal per perangkat (localStorage `dsmHolSeen`). Hanya tanggal di Hari_Libur (Minggu biasa tidak memicu). Judul "Selamat <KETERANGAN>"; jika KETERANGAN tidak diawali kata seperti Hari/Idul/Natal dst, jadi "Selamat Hari Libur <KETERANGAN>".
3. Early Warning: `v6EWSub()` baru di `index.php`; tingkat RGM tanpa atasan (hanya "n sales"); sub-baris atasan ASM berwarna indigo `#4B55D6`, RGM cokelat-oranye `#B45F06` (`table_dense.css`, desktop+HP). Tingkat lain tetap menampilkan atasan.
4. Pencapaian per Indikator (`#brandIndicatorRows .grouped`): baris 34px, region inline, growth (`.v7delta`) satu baris. Desktop saja (`table_dense.css ?v=20261019d`); header berwarna tidak disentuh.
5. Perbandingan Tim: nama tim dan region (`td.l` di `tr.v6gtasm`) font-weight 500; angka dan Total tetap tebal.
- Diuji di fixture headless (hero/band/Lainnya/popup). Tabel (3,4,5) belum diuji visual di app asli.
- Topbar HP (2026-10-19, permintaan user): ikon inisial `#avatarTop` disembunyikan di semua halaman HP (tidak berfungsi). Di Beranda HP topbar dibuat TRANSPARAN di atas hero (`body.dsmHeroPage .topbar` relative, background transparan, margin-bawah negatif setinggi topbar) sehingga gambar hero mulai dari paling atas layar; sapaan/chip digeser turun setinggi topbar (`--hsT`); saat scroll topbar ikut hilang dan hero 50% menempel di y=0, tab sticky tepat di bawahnya. Tombol perbarui `.v7refresh` jadi kaca putih transparan. Aset `mobile_hero.* ?v=20261019i`. Halaman lain: topbar putih sticky seperti semula.
- Koreksi (2026-10-19): ikon inisial `#avatarTop` disembunyikan HANYA di Beranda HP (`body.dsmHeroPage`), bukan semua halaman. `mobile_hero.css ?v=20261019j`.
- Keputusan final (2026-10-19): ikon inisial `#avatarTop` disembunyikan di SEMUA halaman HP (tidak berfungsi). Desktop tidak berubah. `mobile_hero.css ?v=20261019k`.
- Fix (2026-10-19): ikon inisial HP masih muncul karena `index.php` baris ~2673 (`#app .topbar .who .avatar{display:flex!important}`) lebih spesifik; selector disembunyikan diperkuat jadi `html body #app .topbar .who #avatarTop`. `mobile_hero.css ?v=20261019l`. Tabel Dealer berheader lama: ditunda user ("ntar aja").

## Disetujui, tunggu "gas" (2026-10-19, BELUM DIKERJAKAN)
- Tab Beranda HP (`.v7btabs`): gaya B (teks + garis gradasi bawah tab aktif) di atas alas navy lembut (`#1B2A5E`->`#23326C`, sudut bawah 22px) yang menyambung ke hero, sama untuk semua suasana hero. Mockup: "Mockup Tab Navy". Menggantikan tab kotak putih sekarang.
- Ide terbuka: background aplikasi HP bernuansa navy seperti ilustrasi malam; cakupan (Beranda saja atau semua halaman HP) dan bentuk (gradasi atas atau penuh dengan kartu putih) belum diputuskan.

## 2026-10-19 — Tab & latar Beranda (disetujui "gass")
- Baru `assets/beranda_style.css` (dimuat via loader searchable.js). HP: tab `.v7btabs` gaya B di alas navy lembut (#1B2A5E→#23326C), `#dsmBand` disembunyikan. Desktop: header biru pucat + tab garis-bawah gradien, hanya Beranda (`body.dsmBerandaPage` di-set `mobile_hero.js`).
- Aturan top tab di mobile_hero.css dihapus (dipindah ke beranda_style.css). Belum di-QA di app asli (Ctrl+F5). Dealer table old-header masih ditunda.
- 2026-10-19 (lanjut): latar biru pucat desktop berlaku di SEMUA halaman; tab Beranda desktop jadi navy seperti HP (beranda_style.css v20261019b). Tab halaman lain (v6tabs dll) belum diubah.
- 2026-10-19: tab aktif Beranda (HP+desktop) diberi latar gradien biru-ungu transparan agar beda dari tab lain (beranda_style.css v20261019c).
- 2026-10-19: tabel Daftar Dealer (#customerRows) dikecualikan dari rule 'tabel default' di table_dense.css (header brand berwarna kembali seperti main). Tabel lain yang berwarna sendiri perlu dicek user bila ada yang ikut berubah. v20261019e
- 2026-10-19: Early Warning: sub-teks Region diberi jarak 10px + warna abu (table_dense v20261019f).
- 2026-10-19: sub-teks inline (EW, Pencapaian Tim ASM, per Indikator) diberi strip pemisah '–' (table_dense v20261019g). Tabel lain berpola sama belum ada yang ditemukan; user akan kirim jika ada.
- 2026-10-19: Perbandingan Tim: grup yang dibuka diberi garis hitam pekat atas (baris tim) & bawah (sales terakhir) via box-shadow (table_dense v20261019h). Belum dites di data asli.
- 2026-10-19: Perbandingan Tim: prefix 'Tim ' dihapus dari baris grup level SALES (index.php gName); prefix 'RGM ' (level ASM) dibiarkan.
- 2026-10-19: Rincian Mingguan per Type · ST/SO (weeklyPanels): baris dikelompokkan per model (regex pecah RAM/storage), induk = jumlah varian, awal tertutup, klik/Enter buka varian; model 1 varian tampil 1 baris biasa; TOP ST di level grup; handler delegasi click/keydown + CSS di table_dense.css (v20261019i). Total baris tidak berubah. Diuji hanya terisolasi (node), belum di data asli.
- 2026-10-19: weeklyPanels: teks 'N varian' dihapus; model tanpa varian (tr.stsoOne) nama navy #1B2A5E (table_dense v20261019j).
- 2026-10-19: Summary Pencapaian per Brand dipadatkan (growth sebaris, baris 36px) via selector .grouped:has(button.textlink[data-brand]) di table_dense v20261019k; belum dites di data asli (selector :has tidak diuji pada tabel ini).
- 2026-10-19: Transfer Dealer (.dtdTable) dipadatkan: baris 34px, nama – kode sebaris (table_dense v20261019l).
- 2026-10-19: Summary Pencapaian per Brand desktop: 'Target / Aktual' dipisah jadi 2 kolom via assets/summary_split.js (DOM, idempoten, >=761px, hanya tabel ber-button.textlink[data-brand]) + CSS taSplit di table_dense v20261019m. Diuji di fixture (header colspan +1, Total ikut). HP tidak berubah. Tabel lain yang pakai targetActual (Pencapaian Tim ASM/per Indikator) sengaja belum.
- 2026-10-19: growth sebaris (flex-direction:row) di Summary per Brand & Pencapaian per Indikator; sebelumnya kalah oleh index.php:2767 (.v7delta column). table_dense v20261019n.
- 2026-10-19: Transfer Dealer: urutan kode dulu lalu nama ('017.110 – 321 CELL'), dealer_transfer_direct.js rowHtml swap + CSS ::after (v20261019m/o).
- 2026-10-19: Matriks Dealer × Brand: .v6csTable dikecualikan dari rule tabel default (header brand berwarna seperti main); 'unit/bln' dipindah jadi kolom baru 'Unit/bln' setelah Dealer (v6CrossHtml). table_dense v20261019p. Belum dites di data asli.
- 2026-10-19: Matriks Dealer × Brand: kode dealer (d.id) di depan nama dengan strip (.dcode, table_dense v20261019q).
- 2026-10-19: Dealer Baru · Per Sales: kolom Sales & Region dipisah (Region – Big sebaris, .v6dbS), baris tabel default padat. table_dense v20261019r.
- 2026-10-19: semua header tabel vertical-align:middle (table_dense v20261019s).
- 2026-10-19: transactionTable: sub-teks (.txSub) SJ–perusahaan & Dealer–kode sebaris + strip di desktop (table_dense v20261019t). Header gradient tabel ini belum dikecualikan (tunggu user).
- 2026-10-19: header tabel middle diperkuat (specificity 3 id, lawan rule vertical-align:bottom di index.php 945/3354/3411/3496); Transaksi: kode dealer di depan nama (.txCode). table_dense v20261019u. Penyebab header 'masih bawah' pada tabel Transaksi belum terbukti di browser.
- 2026-10-19: Sisir semua tabel desktop: assets/cell_inline.js (>=761px) — td dengan small.cellsub terakhir: kode (regex) dipindah ke depan nama + strip ('320.439 – ALDIO CELL'), sisa/sub pendek (<=36 char) sebaris dengan strip; sub panjang tetap bertumpuk. Dilewati: .v6ewTable,#teamRows,#brandIndicatorRows,.v6dbS,.dtdTable,.v6csTable,.v6gttable,.mobileCard, .txSub/.ewAsm/.ewRgm. CSS ciCode/ciIn di table_dense v20261019v. Diuji di fixture kecil (urutan benar, HP 0 perubahan); belum di data asli — user perlu cek tiap tabel (Dealer+Type, Daftar tutup, Assignment, Akun pengguna, dst).
- 2026-10-19: Dealer + TYPE desktop: kolom 'Sales / Wilayah' dipecah jadi 'Sales' dan 'Wilayah' via cell_inline.js splitSW (v20261019b). HP tidak berubah. Diuji di fixture.
- 2026-10-19: Form Catat Order popup dealer (HP <=760px) jadi BERTAHAP (pilihan user B, disetujui 'oke'): assets/telemarketing/tm_steps.js + tm_steps.css, dimuat di index.php setelah tm.css / tm_popup.js. Lapisan tampilan di atas tmDrawOrder: stepper navy 4 langkah, accordion 01-04 (satu terbuka, lainnya ringkasan satu baris), tombol 'Lanjut →' per bagian, bar aksi (Simpan order/Simpan draft/Pratinjau) dipindah ke dasar form (elemen sama, handler tetap), #tmOrderError dipindah ke bar. Simpan/draft/pratinjau tetap bisa kapan saja. Field tetap di DOM (hanya display:none) sehingga tmCollectOrder & validasi tetap; event 'invalid' otomatis membuka bagian yang bermasalah. Desktop dan halaman order non-popup tidak disentuh. Diuji di fixture (stepper, toggle, invalid->buka bagian); BELUM diuji di data/akun asli: perlu QA Simpan order, Simpan draft, Pratinjau PDF, tambah/hapus barang, ganti mode dealer (redraw), dealer NOO.
- 2026-10-19: tm_steps.css: padat — field 38px, kartu barang HP jadi grid ringkas (judul+hapus satu baris, Brand|Warna, Nama, Qty|Harga, Subtotal satu baris). Belum dilihat di data asli.
- 2026-10-19: Daftar Dealer (#customerRows/#customerTableRows) dikecualikan dari cell_inline.js; tampilan nama + 'kode · kota' bertumpuk dikembalikan sesuai permintaan user. cell_inline v20261019c.
- 2026-10-19: tombol 'Tandai/Ajukan dealer tutup' (.v6tban.plain>.chip[data-v6t=form]) merah gradien & full width, desktop+HP (beranda_style v20261019d).
- 2026-10-19: tombol '+ Catat order' (#tmDealerOrder) full width (beranda_style v20261019e).
- 2026-10-19: detail dealer: .v6tban.plain (tombol tandai/ajukan tutup) dipindah tepat di bawah .tm-dealer-actions (Catat order) via observer di tm_steps.js. Hanya reorder DOM; belum dites di app asli.
- 2026-10-19: HP: font tabel dikecilkan (td 11px, th 9.5px, cellsub 9.5px, padding 6-7px) untuk semua .table-scroll table kecuali .tm-order-table (table_dense v20261019w). Belum dilihat di HP asli; tabel dengan font khusus mungkin perlu dikecualikan.

## 2026-10-20 — Splash animasi logo
- Splash lama (ombak, `v6Splash` inline) dihapus dari index.php; diganti `assets/dsm_splash.js` (CSS+SVG inline di dalam JS, dimuat setelah tm_steps.js).
- Perilaku tetap: sekali per sesi (sessionStorage `v6splash`), "Lewati ›"/ketuk untuk skip. Reduced-motion: logo statis 1,2 dtk. Uji paksa: tambahkan `?splash=1` di URL.
- Logo: `assets/dsm-logo.svg` + `assets/dsm-logo.png` (transparan, hasil trace dari JPG). `navBrand`, `dl-logo`, dan satu img lain di index.php kini pakai PNG. JPG lama dibiarkan (belum dihapus).
- Belum diverifikasi di app nyata: CSS `.navBrand` ber-background putih di beberapa rule; cek header/login (Ctrl+F5). Rollback: kembalikan src ke dsm-logo.jpg / dsm-logo-crop.jpg.

## 2026-10-20 — Navbar biru lembut
- Sidebar desktop (.topbar ≥761px) dan topbar HP selain Beranda: gradien #E3EDFD→#C5D6F4 (blok di akhir assets/beranda_style.css). Beranda HP tetap transparan di atas hero. Belum dicek di app nyata (item aktif/hover/ikon di atas warna baru).
- Update: #mBottom dan .mmPanel (HP) ikut gradien biru; garis tree desktop digelapkan dari --v7tl per grup. Belum dicek di app nyata.
- Update: panel drawer HP kembali putih (hanya bar bawah + topbar biru). Ikon Brand di menuIcon() jadi ikon ponsel.

## 2026-10-20 — Cakupan HP
- scope_picker.js (dimuat setelah dsm_splash.js): ≤760px, #scopeSelect pointer-events:none, ketuk area select/label membuka sheet berkelompok; pilih → set value + dispatch 'change'. Diuji di fixture saja; cek di app nyata (periodSelect tidak diubah).
- Fix: Cakupan HP yang dilihat user ada di kartu drawer 'Lainnya' (.hsSel[data-for=scopeSelect], klon dari mobile_hero.js); scope_picker kini menangkap itu juga dan menutup drawer setelah pilih.
- Sheet Cakupan HP kini punya kolom cari (scope_picker.js): cocok di nama atau judul grup; grup tanpa hasil disembunyikan.

## 2026-10-20 — Chip Mode Eksekutif HP
- CSS-only di akhir beranda_style.css, selektor :has(>button[data-v6xbrand]) / [data-v6xind], ≤760px. Desktop tidak diubah. Belum dicek di app nyata.

## Catatan 2026-10-20 (halaman beku)

- Penyebab freeze: loop MutationObserver di `assets/transfer_ui_hotfix.js` (`addStyle()` menulis `textContent` tiap panggilan). Sudah diperbaiki (tulis sekali). Aturan: jangan ubah DOM/`textContent` di dalam callback MutationObserver tanpa guard.
- Cara uji freeze: muat `index.php` di Chromium headless, halaman harus `load` < 1 dtk; hitung callback MutationObserver (harus puluhan, bukan ratusan).
- Splash baru (`assets/dsm_splash.js`) bukan penyebab; di branch `rollback-splash` splash dikembalikan ke versi lama. Keputusan pakai splash baru atau lama menunggu user.

## Catatan 2026-10-20 (performa Dealer HP)

- Pola berat yang dihindari: jangan bangun tabel/DOM untuk seluruh hasil filter di HP; render lazy + bertahap. Daftar Dealer HP = 20 kartu; tabel lengkap hanya saat panel dibuka (200 baris per langkah).
- Jangan memakai `localeCompare` dengan opsi di dalam comparator sort; pakai `compareValues` (Intl.Collator tunggal).
- Uji performa: mock `api.php` di Playwright memakai data `storage/cache/*.json` (hasil `apiDashboard`) digandakan jadi 7.000 dealer; ukur render dan freeze terpanjang (heartbeat 50 ms).
- Belum dikerjakan (butuh persetujuan karena menyentuh visibilitas data): kirim `alamat`/`hp` dealer hanya saat detail dibuka untuk memangkas payload (~1,4 KB/dealer).
- `storage/cache/*.json` (313 file, 256 MB) ikut ter-commit lewat commit "update" 14:21; pertimbangkan masuk `.gitignore`.


## Heatmap HP: ketuk kotak -> rincian (2026-10-20)
- Mockup #2 dipilih user; layout/tampilan heatmap tetap seperti sebelumnya (kompak/Per Brand/landscape TIDAK dikerjakan).
- `.hc` non-kosong membawa `data-hi/hm/hq/ha/hl/ht/hj` (indikator, mode, nilai tampil, aktual, LMTD, target, proyeksi). Region diambil dari `.rn` sebelumnya, brand dari `.hd` (urutan kolom) / `data-v6xb`.
- Listener klik fase-capture hanya saat `isMobile()`; `v7HeatPass` melewatkan klik programatik dari tombol "Lihat dealer" (set `V6X.brand` lalu klik `.rn` -> drill lama + cek `ownBig`). Sheet ditempel ke `document.fullscreenElement||body` supaya tampil di layar penuh; ditutup saat fullscreenchange/Esc/backdrop.
- Hati-hati: class `.bar` sudah dipakai CSS global lain (bar jadi bergeser); sheet memakai `.v7bar`.
- Catatan uji: heatmap HP hanya terlihat di layar penuh dan pada tab `data-v7tab` yang sesuai; uji Playwright: /tmp/heat_test.py (tidak di repo).

## Toolbar heatmap tanpa label (2026-10-21)

- Permintaan user: hapus tulisan INDIKATOR dan NILAI; indikator di ujung kiri, nilai di ujung kanan. Perubahan hanya CSS di index.php (sekitar baris 3033): hapus dua aturan ::before, tambah margin-right:auto pada .v6xmetricbar dan margin-left:auto pada .v6xmodebar (perlu !important karena aturan lama .v6xhmbar margin-left:0!important).

- Uji mockup Playwright dengan CSS asli: lebar 900 -> indikator mulai x=0, nilai berakhir di sisi kanan. Lebar 390 -> toolbar mode nowrap + overflow-x, nilai masih terpotong ~57px dan perlu digeser (belum diubah, butuh persetujuan jika mau dipadatkan).


## Kredit tetap ke penjual — P1 selesai kode, belum diuji (2026-10-27)
- Rencana 4 paket: P1 daftar + resolver (SELESAI KODE), P2 kartu Wilayah ikut region pemilik dealer + chip "dijual sales luar area" + sembunyikan region kosong, P3 filter KREDIT_TETAP di Koreksi, P4 foto bulanan saat kunci periode + layar Riwayat Pemilik (baca-saja). Mockup acuan: dsm-kredit-penjual.html (dikirim ke user, tidak ada di repo).
- P1 menyentuh: `lib/keep_seller.php` (baru), `lib/portfolio_core.php` (skip di `portfolioResolveRows_`), `lib/tx_effective.php` (marker KREDIT_TETAP), `lib/api_txcorr.php` (label), `api.php` (require + whitelist + WRITE_FNS), `index.php` (satu panggilan `dsmKeepSellerPanel` sebelum `foldAdminFeatures`), `assets/keep_seller.js` (baru), `assets/searchable.js` (loader), `assets/admin_revision.js` (grup Pengguna & Akses).
- Tabel `dsm_keepseller` dibuat otomatis saat pertama dipakai dan diisi HOS + BOD (prop KEEPSELLER_SEEDED). Aturan berlaku per bulan: `period_from` s/d sebelum `period_to`. Simpan memotong aturan lama di bulan baru (bulan sebelumnya tidak berubah). Setiap simpan/cabut publish ulang dengan pengaman total company.
- UJI WAJIB di Laragon: (1) buka Admin sebagai Super Admin, panel muncul di Pengguna & Akses; (2) tambah Hendra, cek transaksinya tetap NIK Hendra setelah publish; (3) cabut, cek kembali ke pemilik dealer; (4) Admin biasa tidak melihat panel dan API menolak; (5) total company tidak berubah.
- Belum dicek: apakah Koreksi menghormati kunci periode; COO/CCO ada di daftar role pilihan tetapi tidak aktif default; hasil query cek data (antrean Oktober, NIK transaksi HOS, cakupan dealer-brand) belum dilakukan user.


## P2 Kartu Wilayah selesai kode, belum diuji (2026-10-27)
- Setelah cutover, baris kubus sudah memakai NIK pemilik dealer (Effective Sales), jadi kartu Big Region non-exempt otomatis ikut region pemilik. P2 menambah: mode region penjual kredit-tetap (TERTENTU/PEMILIK), perbaikan pembanding LMTD, data `ext` + chip + popup rincian. Periode sebelum cutover (mis. Maret) TIDAK berubah; itu urusan P4 (foto bulanan).
- Uji wajib: (1) Beranda Super Admin, brand REALME, Sell Thru: Jawa Barat menampilkan chip oranye bila ada transaksi ST_BERBEDA lintas area di Oktober; klik chip, rincian penjual lalu dealer; (2) tambah Hendra dengan region TERTENTU Kalimantan: unitnya pindah ke kartu Kalimantan, target Hendra ikut; (3) mode PEMILIK: unit masuk region dealer dan chip muncul di region itu; (4) akun RGM: chip terlihat di semua kartu tapi dealer hanya untuk area sendiri; (5) angka Nasional tidak berubah.
- Risiko diketahui: `$c['ids']` membatasi baris menurut cakupan akun; chip dari dsm_attr tidak dibatasi cakupan (hanya ringkasan penjual); PEMILIK memanggil dealerBrandOwner_ per baris exempt (aman untuk volume kecil).


## P3 Koreksi: tab Kredit Tetap ke Penjual (2026-10-27)
- Tab hanya menampilkan transaksi penjual kredit-tetap yang pemilik dealer-brand-nya berbeda dari penjual (marker KREDIT_TETAP dari effectiveRows_). Uji: tambah aturan, publish, buka Koreksi, tab muncul dengan baris; antrean Perlu Ditinjau tidak bertambah.


## P4 Riwayat Pemilik selesai kode, belum diuji (2026-10-27)
- Foto dibuat HANYA saat tombol kunci periode ditekan (apiPeriodLock, locked=true). Periode yang sudah terkunci sebelum fitur ini ada TIDAK punya foto; kunci ulang (buka lalu kunci) untuk membuatnya, tetapi foto mengambil pemilik per tanggal akhir periode memakai data organisasi SAAT INI, jadi untuk bulan lama (mis. Maret) hasilnya belum tentu sama dengan kondisi saat itu. Foto yang benar hanya terbentuk mulai bulan yang dikunci sejak fitur ini aktif.
- Koreksi Transaksi sudah menghormati kunci periode (apiTxCorrSave memanggil assertPeriodOpen_). Pencabutan koreksi (apiTxCorrRevoke) belum dicek.
- Uji wajib: (1) kunci periode uji lalu cek audit OWNER_SNAPSHOT dan jumlah baris di dsm_owner_snap_meta; (2) Admin, panel Riwayat pemilik dealer di kategori Dealer; (3) periode terkunci menampilkan label FOTO; (4) ubah pemilik dealer setelah dikunci, foto tidak berubah; (5) unduh CSV; (6) waktu kunci periode dengan banyak dealer (cek tidak timeout).
- Paket P1-P4 selesai kode. Sisa: uji di Laragon, cek data (antrean Oktober, NIK transaksi HOS, cakupan dealer-brand), keputusan merge ke main.

- 2026-10-28: Paket 1 ST vs SO (% SO/ST) di Brand + Dealer selesai (frontend). Berikutnya: Paket 2 Analisa → Perbandingan mode "ST vs SO" (`v6CmpDraw` + `apiCompare`).

- 2026-10-28: Paket 2 (ST vs SO di Analisa → Perbandingan) selesai kode; perlu uji di Laragon: cek SO lengkap/tidak lengkap, W1–W5, bulan lalu, sales pemilik dealer. Riwayat `dev` dibersihkan dari commit 6e390a1 (force-push atas izin user).

- 2026-10-28: A1 tab AKSI selesai kode (assets/aksi.js). Uji: login Sales/ASM/RGM/Admin → Beranda → tab AKSI paling kanan; cek angka = tab RINGKASAN; klik brand membuka rincian. Next: A2–A4.

- Omzet card + per badan usaha selesai (lihat CHANGELOG_AI). Perlu dicek user: total per badan usaha cocok dengan omzet total; baris "Lainnya" muncul bila dsm_attr belum lengkap.

- A2–A4 selesai di tab AKSI (lihat CHANGELOG_AI). Perlu uji nyata per role: repeat order (RGM/TOP dari `rep`), daftar belum repeat (Sales/ASM), blok Admin. Tahap 2 (komitmen mingguan tersimpan, vs kemarin) belum dikerjakan.

- Tahap 2 poin 1–2 (komitmen mingguan + review) selesai; tabel `dsm_commit` dibuat otomatis saat pertama dipakai. Belum diuji dengan MySQL asli. Belum: perbandingan vs kemarin (butuh snapshot harian).
- Tab AKSI versi HP selesai (sub-menu per layar, sheet komitmen, telepon dealer). Perlu uji di HP asli.
- Dibanding kemarin (tanpa snapshot), notifikasi komitmen, dan pengingat Senin selesai. Pengingat butuh cron notif_cli.php + push aktif; belum diuji nyata.

## Agent API + Telegram — disetujui, BELUM dikoding (2026-11-10)
- Tujuan: bot Telegram tim IT (OpenClaw + GPT) bisa baca data DSM. DSM hanya menyediakan API; setup bot sepenuhnya urusan IT.
- Mockup disetujui: `dsm-agent-telegram.html` (di luar repo): Profil belum/sudah tersambung, alur chat, Admin > Pengguna & Akses > Sambungan Telegram.
- Dokumen untuk IT: `doc/agent-api/API_UNTUK_IT.md` (v0.1, menunggu review user).
- Rencana kode (tunggu "gas"):
  1. `agent_api.php` baru (terpisah dari `api.php`), GET read-only, header `Authorization: Bearer <BOT_KEY>` + `X-Telegram-User-Id`. Whitelist resource -> fungsi baca yang sudah ada (apiDashboard, apiExec, apiKpiTree, apiTeamKpi, apiRank, apiMyRank, apiTeam, apiEarlyWarning, apiPotensi, apiWeeklyAnalysis, apiCompare, apiGrowthType, apiDOS, apiTransactionGroups, apiDealerSearch, apiDealerDetail, apiDealerStock, apiDealerHistorySummary, apiDealerTutupList, apiTMTeam/apiTMKpi/apiTMRank, apiOrderList, apiCommitBoot, apiHariLibur). Jawaban diringkas (bukan payload layar), paging maks 100, rate limit, log.
  2. Tabel baru (auto-create): `dsm_tg_link` (telegram_id, nik, username, linked_at, expires_at, last_used, revoked_at, revoked_by, session_key), `dsm_tg_code` (hash kode, nik, until, used), `dsm_agent_key` (hash, label, aktif), `dsm_agent_log`.
  3. Identitas: semua fungsi DSM menerima `$token` dan pakai `authSession_` -> agent_api membuat sesi internal per sambungan dan memanggil fungsi yang sama, jadi filter role 100% sama dengan web. `authSession_` sudah otomatis menolak bila akun nonaktif atau VERSI berubah (ganti/reset PIN) -> syarat "putus otomatis" sudah gratis.
  4. Profil: kartu Hubungkan Telegram (kode 6 digit, 5 menit, sekali pakai) + Putuskan. Admin: panel Sambungan Telegram di grup Pengguna & Akses (+ "Putuskan semua" khusus Super Admin). Super Admin: buat/cabut BOT_KEY.
- PERHATIAN saat koding:
  - `authSession_` menggeser `until` (sliding). agent_api WAJIB cek `expires_at` sambungan (tetap 30 hari) SEBELUM memakai sesi.
  - Jangan pakai `issue_()` dengan deviceId: itu masuk daftar perangkat (DEVICE_MAX=5) dan bisa mengusir perangkat web user. Buat sesi internal tanpa registrasi perangkat.
  - Login DSM pakai PIN (bukan password); teks UI "password diganti" di mockup = "PIN diganti".
  - Pastikan `api.php` (browser) tidak bisa memakai sesi internal agent untuk fungsi tulis (tandai sesi `agent=1`, tolak di DSM_WRITE_FNS).
- Diputuskan user 2026-11-10: semua role termasuk Admin/Super Admin sambungan 30 hari tetap; nomor telepon dealer/kontak DISAMARKAN di jawaban agent (contoh 0812****789). Modul Klaim TIDAK dibuka ke agent (keputusan user 2026-11-10).

## Agent API Paket 1 (fondasi) — selesai kode, diuji lokal (2026-11-10)
- File: `agent_api.php` (baru), `lib/agent.php` (baru), `tools/agent_cli.php` (baru, alat sementara sebelum panel Admin), `api.php` (tolak sesi internal agent di pintu browser).
- Resource jalan: `health`, `me`, `link` (POST), `akan_habis` (untuk pengingat H-3, cukup BOT_KEY). Resource data = Paket 3.
- Diuji di MariaDB lokal kosong (bukan data asli): health, BOT_KEY salah 401, belum terhubung, kode salah, link sukses 30 hari, kode sekali pakai, resource belum ada, VERSI berubah -> LINK_REVOKED, kedaluwarsa, akan_habis, sesi agent ditolak api.php, sesi normal tidak terganggu, tabel _sessions bersih.
- BELUM diuji: `agentCall_` (sesi sekali pakai memanggil fungsi DSM) karena belum ada resource data; nama/role/cakupan di `me` (DB uji tanpa snapshot); header Authorization di Apache Laragon (kalau kosong, tambah di .htaccess: `SetEnvIf Authorization "(.*)" HTTP_AUTHORIZATION=$1`).
- Uji wajib di Laragon: (1) `php tools/agent_cli.php key "Bot IT"` simpan BOT_KEY; (2) `php tools/agent_cli.php code <NIK asli>`; (3) curl POST `?r=link` dengan kode -> nama & role muncul; (4) `?r=me`; (5) ganti PIN user lewat web -> `?r=me` jadi LINK_REVOKED; (6) `php tools/agent_cli.php unlink-all uji` -> semua LINK_REVOKED; (7) login web user yang sama tetap normal.
- Next: Paket 2 (Profil Hubungkan Telegram, panel Sambungan Telegram + Putuskan Semua, panel BOT_KEY), tunggu "gas".
- 2026-11-16 keputusan user: DSM tidak punya halaman Profil. Kartu "Hubungkan Telegram" ditaruh di menu akun (klik kartu nama di pojok kiri bawah, sejajar Perangkat Saya / Ganti PIN / Keluar), membuka halaman baru "Telegram Agent" (pola sama seperti PAGE 'perangkat', lihat index.php sekitar baris 6507 dan render()). Paket 2 wajib mengganti semua teks "DSM > Profil > Hubungkan Telegram" (lib/agent.php, doc/agent-api/API_UNTUK_IT.md, mockup) menjadi "klik nama di pojok kiri bawah > Telegram Agent". Lokasi di HP perlu dicek saat Paket 2.
- 2026-11-16 Paket 1 LOLOS uji user di Laragon (data asli, port 8080): link dengan kode -> ARI SUPER ADMIN 30 hari; ganti PIN -> LINK_REVOKED; login web dengan PIN baru normal. Catatan: cakupan kosong untuk Super Admin, tampilkan "Nasional" di Paket 3. BOT_KEY id 859 = key uji (terlihat di screenshot), WAJIB dicabut sebelum key untuk IT dibuat.

## Agent API Paket 2 (tampilan) — selesai kode, diuji lokal (2026-11-16)
- Mockup acuan: dsm-agent-telegram-v2.html (disetujui user, di luar repo).
- File: `assets/telegram_agent.js` (baru: halaman Telegram Agent + panel Admin), `lib/agent.php` (endpoint apiTgState/apiTgCode/apiTgUnlink/apiTgAdminList/apiTgAdminUnlink/apiTgAdminUnlinkAll/apiAgentKeyList/apiAgentKeyCreate/apiAgentKeyRevoke/apiTgBotSave, teks "Profil" diganti lokasi baru, cakupan "Nasional" untuk role pusat), `api.php` (require + whitelist + WRITE_FNS), `index.php` (titles 'telegram', render() diperlakukan seperti 'perangkat', menu akun desktop, sembunyi di sidebar desktop, ikon + label drawer HP, panggil dsmTgAdminPanel), `assets/searchable.js` (loader), `assets/admin_revision.js` (panel masuk tab Pengguna & Akses).
- Lokasi: desktop = klik kartu nama kiri bawah > Telegram Agent. HP = drawer LAINNYA > Telegram (pola sama dengan Perangkat; BEDA dari mockup layar 2 yang di topbar, karena di HP menu akun memang ada di drawer).
- Semua role melihat menu (data bot otomatis sesuai hak akses). Mode Demo ditolak.
- Diuji lokal (DB uji, snapshot 3 orang): state/code/link/unlink sendiri, Sales ditolak panel admin, Admin bisa lihat & putus satu, Admin ditolak BOT_KEY & Putuskan Semua, Super Admin buat/cabut key, simpan username bot, Putuskan Semua wajib alasan >=5 huruf. Tampilan halaman + panel dirender di harness (1200px & 390px): tanpa scroll horizontal, tanpa error console.
- BELUM diuji: di dalam aplikasi asli (menu akun, drawer HP, tab Pengguna & Akses, timing load telegram_agent.js saat Admin dibuka pertama kali).
- Catatan: tabel Admin menandai "PIN DIGANTI" hanya setelah sambungan dipakai/dibuka pemiliknya (cek VERSI terjadi saat dipakai), sebelum itu masih AKTIF tetapi bot tetap ditolak.
- Next: Paket 3 (resource data). Tunggu "gas".
- 2026-11-16 Paket 2b: panel Admin Sambungan Telegram diganti sesuai mockup v3 yang disetujui user (dsm-tg-admin-v3.html, di luar repo): header biru, kartu ringkasan berikon, daftar dengan avatar + batang masa berlaku + cari + filter status + muat lagi (20/halaman), kolom kanan BOT_KEY / username bot / Putuskan Semua (container query >=900px), HP satu kolom dan tabel geser dengan kolom nama menempel. Hanya `assets/telegram_agent.js` yang berubah. Diuji di harness 1440px & 390px: tanpa scroll horizontal, tanpa error console. Belum diuji di aplikasi asli.

## Agent API Paket 3 (resource data) — selesai kode, diuji lokal terbatas (2026-11-16)
- File: `lib/agent.php` (agentResource_ + AGENT_RESOURCES, agentTrim_ paging, agentMaskDeep_ penyamaran nomor HP, agentPeople_, agentCall_ kini memanggil tmBeginRequest_ seperti api.php dan mengisi argumen null), `agent_api.php` (memuat modul yang sama dengan api.php; cabang default menjalankan resource), `doc/agent-api/API_UNTUK_IT.md` v0.2.
- Jawaban = payload asli fungsi DSM (bukan bentuk baru), dipangkas + disamarkan. Kalau ada resource yang terlalu besar/aneh untuk GPT, ringkas per resource setelah dicoba IT dengan data asli.
- Diuji lokal (snapshot uji tanpa transaksi): orang (Super Admin semua, Sales hanya dirinya), cari, periode salah, parameter wajib, resource tidak dikenal, Sales minta nik orang lain -> FORBIDDEN "Data di luar cakupan", hari_libur/komitmen/dealer_tutup/tm_peringkat jalan, sesi internal terhapus. ringkasan/peringkat gagal di DB uji karena tidak ada data periode (wajar).
- WAJIB uji di Laragon dengan data asli: semua resource sekali per role (Super Admin, ASM, Sales, Telemarketing), ukuran jawaban ringkasan/dos/transaksi (waktu & besar), cek tidak ada nomor HP utuh.
- Catatan: dealer_cari memakai daftar customers dari apiDashboard (bukan apiDealerSearch yang khusus admin).

## Paket revisi 2026-11-16 — disetujui, BELUM dikoding (tunggu "gas" per paket)
Brief lengkap: `doc/ai/BRIEF_2026-11-16_PAKET_REVISI.md`. Mockup acuan: `doc/mockup/2026-11-16/`.
- Paket 0: audit menyeluruh read-only → `doc/ai/AUDIT_2026-11.md` (hak akses API, 3 perhitungan status dealer, data uji Klaim di laporan/budget).
- Paket 1: Admin 8 tab per objek + gabungan panel + Bento B2 solid.
- Paket 2: Klaim Mode Demo satu sakelar + menu rapi (nav maks 5).
- Paket 3: Aturan Status Dealer (ST, per brand + total, 6 bulan, kunci tgl 1, penanda bulan berjalan).
- Paket 4: Background Abu Polos bawaan + pilihan biru per user.
- Paket 5: Tema gelap (Navy Malam, Hitam Pekat).
- Ditunda: tema warna, penyeragaman isi panel Admin.
- STRUKTUR FINAL 3 paket: (1) Audit + Klaim [Fable], (2) Status Dealer [Fable], (3) Admin + Background + Tema gelap [Opus]. Lihat tabel di brief.
- Ringkasan atas halaman Dealer disetujui; kartu NOO per brand & Sell Out tetap.

## Audit November 2026 — SELESAI, menunggu dibaca user (2026-11-17)
Hasil: `doc/ai/AUDIT_2026-11.md` (read-only, tidak ada kode yang diubah). Ringkasan urut bahaya ada di awal dokumen.
- KRITIS (lapor dulu, perbaikan menunggu persetujuan): `config.php` berisi PEPPER ter-commit (S-1); `storage/cache/*.json` 220 file data asli ter-commit lagi (S-2).
- Klaim: daftar klaim/petty cash tanpa cek peran (A-1); daftar Admin pakai `region` bukan wilayah tugas (A-2); Mode tes memberi Super Admin kuasa atas data asli (A-3); semua laporan belum menyaring data uji (U-1…U-16).
- DSM: tidak ditemukan jalan Admin biasa/Sales memanggil fungsi Super Admin. KPI tidak memakai status dealer.
- Status dealer dihitung di 4 tempat dengan 4 aturan (peta di Bagian 2). Keputusan yang dibutuhkan sebelum Paket Status Dealer: definisi "SUDAH ORDER = DA KPI" (D-5).
- Bug logika yang perlu dites: kredit tetap berlaku surut (B-1), kunci periode vs transfer mundur (B-2).
- BELUM dikerjakan: koding Klaim Mode Demo. Menunggu user bilang "gas".

## Tindak lanjut audit — SELESAI KODE (2026-11-17)
Dikerjakan atas "gas 1-4" dari user.
1. `storage/cache/` keluar dari git (lagi) + `.gitignore`.
2. `config.php` tidak lagi berisi PEPPER; semua rahasia di `config.local.php` (contoh: `config.local.example.php`). **Server wajib punya `config.local.php` sebelum `git pull`**, kalau tidak login gagal ("Setup portal belum selesai").
3. Klaim Mode Demo (Paket 1 bagian 2) selesai kode: `is_demo` di claims/claim_pc (migrasi otomatis sekali), data demo terpisah dari semua laporan asli, masuk-sebagai hanya akun demo, hapus permanen data demo, nav maks 5, menu dikelompokkan, header Biru DSM, pita MODE DEMO AKTIF, Realisasi jadi tab di Budget (HOS/FM). Celah A-1 & A-2 audit ditutup. Tes `klaim/tests/run.php`: 116 lolos. BELUM dites di Laragon/server dengan login DSM asli.
4. Kecepatan: CSS (418 KB) & JS utama (778 KB) dipindah dari `index.php` ke `assets/dsm.css` & `assets/dsm.js` (isi identik byte-per-byte). `index.php` 1,29 MB → 91 KB. `.htaccess`: kompresi gzip + cache aset ber-versi 1 tahun; `sw.js` & `index.php` no-cache. Diuji di Apache 2.4 lokal (dengan dan tanpa mod_headers/mod_deflate).
- Belum: ganti nilai PEPPER (keputusan user: tidak perlu selama repo private); OPcache di server (setting, bukan kode).

## Paket 2 — Aturan Status Dealer — SELESAI KODE, MENUNGGU CEK DATA ASLI (2026-11-17)
- Sumber status tunggal: `lib/dealer_status.php` (aturan pola, kunci bulanan di `storage/status/<periode>.json`, penanda bulan berjalan ikut DA KPI).
- Dipakai oleh: `PortalCore::report()` (halaman Dealer, Beranda, export, agent `dealer_cari`), Detail Dealer (`apiDealerDetail`), Analisa › Reaktivasi, filter export.
- Layar: `assets/dealer_status.js` + `.css` (ringkasan atas Dealer, penanda opsi B, detail pola 6 bulan, Admin › Brand › Aturan Status Dealer khusus Super Admin; menggantikan panel "Ambang Status Dealer" — ambang lama di Master_Brand tidak dipakai lagi untuk status).
- API baru (Super Admin): `apiDealerStatusRules`, `apiDealerStatusImpact`, `apiDealerStatusSave` (alasan wajib, tercatat di Audit_Log).
- KPI/achievement/insentif: fungsi `metrics`, `kpi`, `dealerIddle`, `api_kpi`, `api_kpikhusus` TIDAK diubah.
- Uji: `php tools/tests/dealer_status_test.php` (24 lolos, data buatan).
- TITIK CEK (wajib, belum): user jalankan `php tools/cek_status_dealer.php` di Laragon sebelum & sesudah pull → KODE KPI harus sama; kirim angka DAMPAK.
- Tampilan (2026-11-17, mockup `doc/mockup/2026-11-17/dsm-status-dealer-desktop.html` disetujui): desktop pakai opsi A (pita warna tanpa simbol, bulan sekali di atas, keterangan di kanan, legenda). HP tetap sel bersimbol. Tab detail dealer HP opsi 1: grid 3×2, ikon kiri, label KAPITAL 11px, "Histori ST/SO" disingkat HISTORI.
- SELESAI KODE 2026-11-17 (menunggu cek data asli): rapikan halaman Dealer desktop pakai opsi A `doc/mockup/2026-11-17/dsm-halaman-dealer-rapi.html` — 4 kartu KPI sejajar (SUDAH ORDER, NOO, BANGKIT + asal, SELL OUT), status jadi 1 kartu (bar + 8 chip klik = filter), sel brand tanpa pita "✓ SEP" (angka + label status + pot), filter: cari + region + brand + order + tombol FILTER LAIN. Opsi B (`-B.html`) ditolak. Tunggu "gas"; cek tampilan HP sebelum pasang.
- SELESAI KODE 2026-11-17 bagian atas (tabel tetap): halaman Tim `doc/mockup/2026-11-17/dsm-halaman-tim-rapi.html` — yang disetujui baru bagian atas (bar filter TINGKAT/BRAND/REGION + FILTER LAIN, judul + toggle SELL THRU/DEALER AKTIF/NOO, 4 kartu KPI ramping garis warna kiri, kartu bisa diklik). Tabel belum diputuskan. Resep rapi 6 aturan di file yang sama belum dikonfirmasi.
- Tim: tabel TETAP seperti sekarang (keputusan user 2026-11-17); yang dirapikan hanya bagian atas.
- SELESAI KODE 2026-11-17: `doc/mockup/2026-11-17/dsm-dos-transaksi-peringkat-rapi.html` (bagian atas DOS, Transaksi, Peringkat; tabel tetap; filter DOS langsung jalan tanpa TERAPKAN; Transaksi dapat pilihan cepat tanggal). Kondisi DOS pakai opsi B `dsm-dos-kondisi-opsi.html` (3 grup BUTUH TINDAKAN / AMAN / TIDAK BERGERAK); kartu MENIPIS/HABIS dan PERLU CEK DATA dibuang, kartu DOS tinggal 3. Rencana: digabung ke Paket 3 (Admin+Bento → Background → Rapikan halaman → Tema gelap), tiap tahap berhenti & dites.
- Belum: dokumen `doc/agent-api/` belum menyebut nama status baru (AKTIF, DI BAWAH MIN, BANGKIT, TURUN, IDLE, PASIF, NONAKTIF, LAINNYA, BELUM ORDER) — kabari tim IT bot.

## Paket 3 tahap 1 — Admin 8 tab + Beranda Admin + Background — SELESAI KODE, BELUM DITES DI DSM ASLI (2026-11-17)
- Admin (`assets/admin_revision.js` + `.css`, versi dimuat dari `assets/searchable.js` ?v=20261117a): 8 tab per objek sesuai brief 1a, seksi (SERING DIPAKAI / KEPEMILIKAN / HATI-HATI dst.), kata kunci tersembunyi untuk pencarian, label "· Super Admin" jadi badge SUPER ADMIN, hanya panel di seksi HATI-HATI yang merah, "Master & kebijakan" tampil sebagai "Publikasi Master", Brand › TERKAIT = tautan ke Region per brand (panelnya tetap di KPI & Target). Isi panel tidak diubah.
- Beranda Admin (tab pertama, Bento B2 solid): tugas hari ini (approval, region belum lengkap ST, backup), panel sematan (☆ di tiap panel), data harian %, terakhir dibuka, semua menu.
- SELESAI KODE 2026-11-17 (1b, BELUM DITES DI DSM ASLI): penggabungan panel di `assets/admin_revision.js` (`mergeAdminPanels`) + `.css`. Isi panel lama DIPINDAH ke panel gabungan (bukan ditulis ulang), jadi form, tombol, dan proses backend tetap yang lama. (1) Pengaturan Brand: sub-tab DAFTAR & KLASIFIKASI / AMBANG STATUS / WILAYAH & TARGET (Super Admin) / PIC DEALER; tidak ada sub-tab ATURAN PRODUK karena tidak ada panel terpisahnya (Product Rules sudah ada di Brand & Klasifikasi). Panel Region per brand pindah ke sini; di tab KPI & Target tinggal tautan pintas. (2) Upload Massal Dealer: pilihan Tambah + Edit / Edit Field Customer / Kontak Saja (Super Admin). (3) Download & Upload Master: satu dropdown jenis (ditambah Master Dealer, diteruskan ke Upload Massal Dealer); Admin download saja, Super Admin ditambah upload. Dropdown asli dua panel disembunyikan dan disinkronkan. Mockup: `doc/mockup/2026-11-16/01-admin-struktur-menu.html`. Tes: halaman uji data buatan (Super Admin dan Admin biasa), tanpa error console.
- Background (`assets/ui_prefs.js` + `.css`, dimuat di index.php): bawaan Biru Langit #CFE3F7 (keputusan user 2026-11-17, menggantikan Abu Polos di brief), blob + kartu kaca di HP diganti latar solid + kartu putih. Pilihan per akun: tombol "Tampilan" (desktop: menu akun; HP: drawer LAINNYA). 4 terang + 4 biru solid (judul di latar jadi putih).
- Backend: `lib/api_ui.php` (apiUiPrefs, apiUiPrefSave [diblok di Mode Demo], apiAdminHome), disimpan di Properties `UI_PREF_<NIK>`; `apiBootstrap` ikut mengirim `ui`.
- Diuji di halaman uji (data buatan) 1440 / 390 / 360: tidak ada error console, tidak ada geser horizontal. Belum dicek di DSM asli. Latar biru: teks lain yang menempel langsung di latar (di luar judul halaman) mungkin masih gelap — cek per halaman, sekalian di tahap tema gelap.

## Menu atas + rapikan halaman desktop — SELESAI KODE, BELUM DITES DI DSM ASLI (2026-11-17)
- Menu desktop opsi B (mockup `doc/mockup/2026-11-17/dsm-menu-desktop-B.html`): `assets/topnav.js` + `.css`. Bar atas: logo, Beranda, SEMUA MENU (PANTAU/ANALISA/KERJA), tombol terpisah AI Assistant / Informasi / DSM Klaim / Admin, cari menu (Ctrl K), avatar. Hanya memanggil tombol asli `#navigation button[data-page]` (hak akses role tetap sumber tunggal); sidebar lama disembunyikan, tetap di DOM. HP tidak disentuh.
- Rapikan halaman desktop: `assets/page_tidy.js` + `.css` (post-render DOM enhancement + CSS `@media(min-width:821px)`, handler lama tetap jalan). Halaman: Dealer (4 kartu, bar status, filter + FILTER LAIN), Tim bagian atas (tabel tetap), DOS (info 1 baris, 5 kartu, filter langsung jalan, chip kondisi berkelompok), Transaksi (4 kartu, rentang tanggal + HARI INI/7 HARI/BULAN INI), Peringkat (3 kartu posisi saya, pilihan 1 baris, keterangan di ⓘ). Brand/Analisa/Target SO/Transfer/Koreksi: hanya gaya bar filter seragam (`tidyGeneric`, aman, tidak memindah elemen).
- Catatan: chip kondisi DOS belum menampilkan jumlah per kondisi (backend `apiDOS` belum mengirim hitungan per kondisi; perlu perubahan backend bila mau).
- Ditunda: tema gelap, kabari tim IT bot soal nama status. (1b penggabungan panel Admin sudah selesai kode, lihat bagian Paket 3 tahap 1.)
- Tes: halaman uji data buatan 1440 & 390, tidak ada error console. BELUM: DSM asli, role selain Super Admin/Sales, tiga halaman terakhir (Brand dst.) hanya dites tidak error.

## Header halaman desktop (banner biru) + peringatan ST di bar atas — SELESAI KODE, BELUM DITES DI DSM ASLI (2026-11-17)
- Mockup disetujui: `doc/mockup/2026-11-17/dsm-halaman-dealer-header-tipis.html` (peringatan di bar atas) + banner biru solid opsi D (`dsm-halaman-dealer-header-D.html`).
- `assets/page_header.js` + `.css` (baru, dimuat di index.php): memindahkan `.ptitle` + `.psub` jadi banner biru `.phBan` (judul, keterangan per halaman, chip MTD/LMTD diperkecil tanpa tahun, chip status dikunci Dealer disalin ke banner). Dilewati: beranda, admin, ai, klaim. HP tidak disentuh (`min-width:821px`).
- `assets/topnav.js` + `.css`: penanda kuning "ST BELUM LENGKAP · N REGION" di bar atas (khusus ADMIN/SUPER ADMIN, logika sama dengan `freshnessPanel()`; banner kuning lama disembunyikan di desktop); popover tabel region. Tombol Cakupan & Periode dan garis biru permanen dari sesi ini juga di topnav.
- Tinggi freeze: 62px (bar Cakupan & Periode bawaan tertutup, bisa dibuka).

- 2026-11-17: masa sambungan Telegram diubah jadi 60 hari sejak terakhir dipakai + maks 180 hari (AGENT_LINK_DAYS=60, AGENT_MAX_DAYS=180 di lib/agent.php; logika geser di agentLinkActive_). WAJIB uji Laragon: hubungkan -> tanya -> tanggal berlaku maju; di titik 180 hari tidak lewat. Juga: log BAD_KEY kini berisi alasan (NO_HEADER/FORMAT/NOT_FOUND/REVOKED) di dsm_agent_log.status. Catatan operasional: BOT_KEY dibuat per lingkungan (Laragon dan server beda database), bikin key IT dari server yang ditembak.

## Status dealer Paket 3 - frekuensi 3 bulan (2026-11-18, DIKERJAKAN, perlu QA user)
- Aturan baru (slide briefing RGM): ACTIVE order ≥2 dari 3 bln closing · PASSIVE 1 bln · IDLE tidak order 3–5 bln berturut · INACTIVE ≥6 bln · PROSPECT belum pernah order sejak basis (2026-01). ST qty, retur = qty bersih bulan itu. Tetap dikunci tiap tanggal 1. Hanya analisa, tidak ke KPI.
- Per brand: dealer yang belum pernah ambil brand itu = PROSPECT (tanpa matriks wajib jual, keputusan user). TOTAL tanpa brand yang dimatikan (HONOR default off).
- NOO = label bulan berjalan (dealer PROSPECT yang order bulan ini), bukan status kunci.
- Mockup disetujui: doc/mockup/2026-11-18/dsm-dealer-status-hp.html (Opsi A daftar) + dsm-admin-aturan-status-hp.html (3 tab).
- Belum diputuskan user: BANGKIT (kartu desktop masih ada, di HP disembunyikan); dealer master yang nonaktif dikecualikan dari PROSPECT (sekarang: dealer TUTUP dikecualikan).
- Periode lampau yang sudah dikunci (storage/status/*.json) tetap memakai nama status lama (AKTIF/PASIF/dst); warna lama tetap dikenali.

## Simpan cepat Tahap 1+2 (2026-11-18, DIKERJAKAN, BELUM TERUJI di DSM asli)
- Tahap 1: `with_lock_($f, $name)` + `with_lock_named_()` (lib/api_import.php). Simpan kecil pakai kunci sendiri: Telemarketing (profil, penugasan, KPI TM, copy KPI, badan usaha, follow up, FORM ORDER) = `dsm_tm`; kontak dealer (ajukan, review, simpan, bulk) = `dsm_contact`; ajukan dealer tutup = `dsm_tutup`. Tidak lagi antre di belakang publikasi Admin.
- Tahap 2: jalur cepat `publishMetaOnly_` di lib/publish.php. Aktif hanya bila pemanggil membungkus `publishLight_()` DAN data ST/SO sama DAN tanda atribusi master (`publishAttrSig_`) sama. Dipasang di: kpiCommit_, apiSaveUser, apiCommitUsers, apiDealerSave (tanpa ganti induk), apiCommitCustomerBulk, apiCommitMasterBulk, apiPublishConfig. Selain itu tetap publikasi penuh.
- Tanda atribusi TIDAK memuat: policies, targets, rgmPolicies, targetBig, warnings, kontak dealer (alamat/hp/pic/kota), adminRegions. Nama dealer tetap dihitung (dipakai data stok).
- storage_prune_ sekarang ikut menyimpan mutasi stok (dsm_move) yang ditunjuk snapshot aktif/sebelumnya (jalur cepat memakai mutasi lama).
- Darurat: set properti `PUBLISH_FAST_OFF` = 1 → semua kembali publikasi penuh.
- Tes: tools/tests/publish_fast_test.php (9 lolos). Wajib uji lokal: ubah bobot KPI, simpan user ganti PIN/akses, edit kontak dealer, Form Order TM saat Admin upload ST.
- Tahap 3 (publikasi berat di belakang layar) menunggu jawaban IT: PHP-FPM / mod_php, boleh cron 1 menit.

## Simpan cepat Tahap 3 - antrean publikasi (2026-11-18, DIKERJAKAN, BELUM TERUJI di DSM asli)
- lib/publish_queue.php (baru): publish_() yang hanya publikasi ulang dari master (ST/SO sama) → masuk antrean (`pqEnqueueMaster_`), upload ST/SO → antrean (`pqEnqueueImport_`, inti dipindah ke `publishRegionImportRun_`). Pekerja `pqWork_`: upload satu per satu, master digabung jadi satu publikasi. Gagal → data lama aktif, dicoba lagi 5 menit; status di prop PUBLISH_STATE, antrean PUBLISH_QUEUE, tahan PUBLISH_HOLD (lepas otomatis 2 jam).
- Pemicu: cron CLI `* * * * * php /path/dsm/tools/publish_worker.php >> /path/dsm/storage/publish_worker.log 2>&1` (UTAMA, tanpa batas 180 dtk FPM — IT perlu pasang) + fastcgi_finish_request setelah simpan + apiPublishStatus memicu ulang bila antrean diam > 90 dtk.
- UI: assets/publish_queue.js/.css. Banner biru/kuning/merah untuk Admin & Super Admin (sebelum #view). Tombol PUBLIKASIKAN di bar atas (desktop, sebelum chip ST) / header HP, khusus Super Admin, + popup. Panel Admin › Data Harian › Publikasi Data. PUBLIKASIKAN SEKARANG & Tahan publikasi khusus Super Admin.
- API baru: apiPublishStatus (Admin), apiPublishNow, apiPublishHold (Super Admin).
- Darurat: prop PUBLISH_QUEUE_OFF = 1 → publikasi langsung seperti dulu.
- Catatan: simpan yang masuk antrean tidak lagi mengembalikan sheet bila publikasi gagal belakangan (validasi tetap di depan). Restore data (apiCommitRestore) tetap langsung.
- Belum: Tahap 4 panaskan cache setelah publikasi (hook `pqWarm_` disiapkan, belum ada isinya).

## Performa baca (2026-11-19)
- Selesai: kapasitas cache hasil (lihat CHANGELOG). Cek di server: ukuran folder storage/cache tidak melewati ruang disk (batas 1 GB).
- Selesai 2026-11-19: panaskan cache otomatis setelah publikasi (lib/warm.php). Uji: buka Dashboard & DOS beberapa akun, publikasi (mis. ubah Region Map), tunggu pekerja antrean selesai, buka lagi -> harus cepat sejak pembukaan pertama. Cek tabel dsm_warm terisi; _sessions tidak menyisakan device_id WARM. Darurat: WARM_OFF=1.
- Selesai 2026-11-19: simpan kontak tidak membuang cache Dashboard (CONTACT_PATCH_OFF) + transaksi satu dealer dari DB (TX_FAST_OFF). WAJIB uji: (1) buka Dashboard, simpan kontak 1 dealer, Dashboard lagi harus cepat & HP/alamat dealer itu terbaru di daftar Dealer; (2) popup dealer tab transaksi: TX_FAST_OFF nyala vs mati (hapus storage/cache tiap kali) -> baris, qty, amount, NIK sales sama.
- Selesai 2026-11-19: apiDealerContact pakai snapshot ringan (meta saja). Uji: buka popup dealer (Admin, Super Admin, Sales pemegang), Edit kontak & simpan; probe apiDealerContact harus jauh di bawah 1,7 dtk. Darurat: META_LIGHT_OFF=1.
- Selesai 2026-11-19: detail dealer (histori satu dealer + pengamat loading). TERUJI LOKAL (Laragon, user): PT.AGRES INFO TEKNOLOGI, HISTORY_FAST_OFF nyala vs mati -> Sell Thru & Sell Out sama; apiDealerHistory popup 6,35 dtk -> 1,3 dtk. Belum diuji di server. Uji semula: buka popup 2-3 dealer, catat angka histori; set properti HISTORY_FAST_OFF=1, buka dealer yang sama, angka harus sama persis; hapus properti lagi.
- Selesai 2026-11-19: biaya tetap per request (guard_ ringan). Uji: login semua role, Mode Demo, Telemarketing; ukur ulang ?probe=1 (apiPublishStatus/apiV6Boot harus jauh di bawah 0,5 dtk; DOS dari cache lebih cepat).
- Antrean (belum dikerjakan, perlu persetujuan): apiDOS/apiExec dingin 4,6 dtk; apiDashboard 5,3 MB; pengamat DOM dsm.js:832 di DOS (perlu profil Performance dari browser user); kontak dealer & kunci cache; panaskan otomatis per akun aktif setelah publikasi.

## Fix form_kit - simpan form pop-up (2026-11-19, DIKERJAKAN, BELUM TERUJI di DSM asli)
- Rincian di CHANGELOG_AI.md. Pelajaran: setiap perubahan yang memindahkan elemen form harus dites dengan handler simpan aslinya, bukan hanya tampilan. Uji ulang semua form pop-up yang memakai querySelector('button') (14 tempat di assets/dsm.js).

## Gabung perubahan IT - publikasi lebih ringan (2026-11-19, DIKERJAKAN, BELUM TERUJI di DSM asli)
- Rincian ada di CHANGELOG_AI.md (2026-11-19). Wajib uji Laragon/MySQL: publikasi penuh dua kali beruntun (mutasi stok dipakai bersama) -> tunggu prune -> halaman Stok/DOS masih terisi; upload ST lalu ubah Region Map; simpan bersamaan dua admin (tunggu kunci 40 dtk).
- Minta IT: konfirmasi RAM server dan pm.max_children (memori 2560M per publikasi); kerja dari dev terbaru dan kirim diff/patch, bukan file utuh (file utuh mereka dari basis lama).
- Tahap 4 (panaskan cache) status: lihat commit a4df10d "panaskan setelah publikasi"; belum diverifikasi ulang di sesi ini.

## Klaim · Draf di Beranda & Klaim saya + badan usaha (2026-11-19, DIKERJAKAN, BELUM TERUJI di DSM asli)
- WAJIB uji di Laragon (akun pemohon): simpan draf, Beranda menampilkan draf, Tambah nota (kamera HP), Lanjutkan & kirim; Klaim saya › Draft; Super Admin › Badan usaha: ubah nama, gabung MSI ke PT. MSI, hapus.
- Kartu status pendek berlaku untuk semua peran (user minta 2026-11-19).
- Mockup: doc/mockup/2026-11-19/dsm-klaim-draf-beranda.html (7 keadaan).
- Beranda pemohon: bagian "Draf belum dikirim" di BAWAH 4 kartu status, di atas Klaim terbaru; hanya bila ada draf; maks 3 (Lihat semua).
- Kartu draf: jenis, jumlah nota, total sementara, waktu simpan, foto kecil; tombol "Tambah nota" & "Lanjutkan & kirim". Draf > 3 hari ditandai oranye.
- Tambah nota cepat: isian ikut jenis (notaHtml di klaim/assets/form.js: tanggal, nominal, foto; Tol + gerbang asal/tujuan; BBM + jenis BBM). Tidak ada isian keterangan bebas. Isian boleh kosong saat simpan draf, wajib saat kirim; foto wajib.
- Klaim saya: Draft jadi tombol ketiga di bawah FILTER (Daftar klaim · Perlu tindakan saya · Draft); chip "Draft" di baris atas dihapus. Menu Klaim saya diberi angka jumlah draf.
- Badan usaha: mockup doc/mockup/2026-11-19/dsm-klaim-badan-usaha.html (keputusan: klaim lama ikut diganti; hapus yang dipakai = gabung).

## Antrean per 2026-11-18 malam (BELUM DIKERJAKAN)
- Popup detail dealer: mockup doc/mockup/2026-11-18/dsm-detail-dealer.html disetujui untuk DESKTOP saja (HP tetap seperti sekarang). Tunggu "gas".
- Konfirmasi gaya DSM pengganti confirm()/prompt() bawaan browser (43 + 9 tempat), dikerjakan bertahap.
- Keterangan header form (nama/kode dealer) per form.
- Panel Admin (±61) & tabel halaman yang belum pola tabel HP (Transaksi, Koreksi, Transfer, Target SO, Peringkat, Tim) — audit per halaman.
- Simpan cepat Tahap 4: panaskan cache setelah publikasi.
- Status dealer: dealer nonaktif untuk PROSPECT = SELESAI 2026-11-19 (diajukan tutup dikecualikan). BANGKIT sudah dibuang 18 Nov.
- Menunggu IT: pasang cron publish_worker.php.

## Paket 18 Nov malam (DIKERJAKAN, BELUM TERUJI di DSM asli)
- Popup detail dealer DESKTOP (assets/dealer_detail.js/.css): header + aksi (CATAT ORDER, Telepon, WhatsApp, ⋯ Tandai dealer tutup), tab menempel, kartu warna indikator, brand tanpa transaksi disembunyikan. HP tidak berubah.
- Konfirmasi gaya DSM `dsmConfirm()` (form_kit.js/.css): SEMUA 43 confirm() diganti (6 handler di dsm.js dijadikan async).
- Keterangan dealer di header form (dari popup dealer yang terakhir dibuka, < 15 menit).
- BANGKIT dibuang dari halaman Dealer (desktop & HP). Label NOO di kartu DA kini terkirim (core.php ds.noo).
- Header tabel standar: pita Teal tua #0E5A63 teks putih (assets/table_head.css, dimuat terakhir). Header grup berwarna (tpG/tpG2/tpL/v7bh/total/skor) tidak diubah.
- Tahap 4: pqWarm_() memuat snapshot & status dealer setelah publikasi antrean.
- PROSPECT: master dealer tidak punya status nonaktif terpisah; yang dikecualikan dealer TUTUP. Dianggap selesai.

## Tab STATUS detail dealer di HP (2026-11-19)
- Selesai (BELUM TERUJI di server): tab STATUS popup dealer di HP jadi kartu baris per brand + 12 kotak bulan (P-12..P-1), angka bulan + label tahun di kartu TOTAL, 3 bulan jendela bergaris bawah, sebelum basis = putus-putus. Mockup: doc/mockup/2026-11-19/dsm-status-dealer-hp.html.
- Data: `dsP12_()` lewat RPC baru `apiDealerP12` (cek akses = apiDealerDetail), dipanggil saat tab STATUS diketuk di HP. Popup memakai data daftar Dealer, jadi p12 tidak ikut di sana. Daftar Dealer tidak bertambah. Desktop (>760px) tidak berubah.
- Uji: buka popup dealer di HP (≤760px) tab STATUS; cek dealer dengan retur, brand dimatikan, dan PROSPECT.
- Desktop v2 (2026-11-19, BELUM TERUJI): HUBUNGI, tab segmen, HISTORI disembunyikan di desktop, alamat di tab KONTAK, STATUS 12 bulan. Mockup doc/mockup/2026-11-19/dsm-detail-dealer-desktop-v2.html.

## Status mockup 2026-11-19 (diperbarui 2026-11-19 malam) — SEMUA SUDAH DIKERJAKAN
- Sudah di `dev`: Daftar Dealer padat opsi C (f474b65), filter Daftar Dealer satu baris rapat (f99cf29 + fix tooltip 66c6633, 4ecc0d2), History Dealer per Brand + Summary gaya gabungan (0be2f4c, 7821187), Ber-promotor dilipat (52a02f2, 7d2a424), popup dealer desktop v2 + tab STATUS HP (f81c2ba, b1bb198, dst.), Klaim draf & badan usaha (e4cc0d2).
- Bukan utang kerja (belum ada mockup / ditahan user):
  - Gaya padat untuk tabel dealer lain (Brand › dealer, DOS per dealer, Early Warning): belum ada mockup khusus. Wajib mockup dulu kalau mau.
  - Tema petrol untuk semua tabel (dsm-tabel-global.html): DITAHAN, user pilih gaya per tabel.
- DOS & Analisa padat "A + WARNA BRAND" DIKERJAKAN 2026-11-19 malam (lihat CHANGELOG), perlu QA user di DSM asli. Belum diputuskan: baris TOTAL baru di Matriks dealer × brand (ada di mockup sebagai usulan).

## Popup dealer v3 (2026-11-19, desktop)
Sudah dikoding: tabel padat + TOTAL berwarna, tombol Tandai tutup terlihat, Kontak K3, font konsisten. Belum dites di DSM asli (hanya harness). Belum dikerjakan/tidak disentuh: TOTAL Matriks, HP, tabel Analisa lain, tab STATUS.

## Request dicatat - Analisa › Cross-sell (2026-11-20, BELUM DIKERJAKAN)
- Matriks dealer × brand: data dealer dipisah jadi kolom KODE · DEALER · SUB REGION · SALES (kota diganti sub region; butuh backend kirim `sub` dari `anaAreaOf_` di `lib/api_analisa.php`), 1 baris per dealer (±24px), teks panjang dipotong "…" + tooltip. User bilang "oke, catat dulu". Mockup: `doc/mockup/2026-11-20/dsm-cross-sell-matriks-split.html` (desktop + HP). Belum diputuskan: desktop saja atau HP juga (di HP: kolom DEALER sticky, nama dealer & sales tampil penuh tidak dipotong, KODE masuk tooltip). Cakupan hanya tabel matriks Cross-sell. Tunggu "gas".
- Rombak total Analisa desktop (3 opsi A/B/C): `doc/mockup/2026-11-20/dsm-analisa-desktop-rombak.html`, user belum memilih. Cakupan: 3 tab yang ada, isi data tidak berubah.
- Catatan: commit 31fb4ff (filter Analisa + cari dealer, tanpa mockup) sudah di-revert 2b4c6e8; jangan dipakai ulang tanpa mockup.
- 2026-11-20: matriks Cross-sell split disetujui user ("oke cocok"), tunggu "gas". Kartu KPI Cross-sell: "Dealer aktif" diganti "Dealer bertransaksi" (hitungan sama: ada order bulan ini/lalu; nama lama bentrok dengan definisi Dealer Aktif ≥2 unit/brand). Filter desktop: opsi F4 (rapi + cari) di `dsm-analisa-filter.html`, menunggu pilihan/"gas". Catatan: data asli ±1.686 dealer, matriks tampil 80 teratas.
- 2026-11-20: user pilih filter desktop F1 (1 baris, cari + 5 dropdown + reset). Kartu KPI Cross-sell: tanpa ikon, hijau mint muda, kartu 1 "Dealer bertransaksi", kartu 2 (ex "Peluang terbuka") nama belum dipilih (Brand belum diambil / Peluang cross-sell / Peluang tawar brand). Tombol ⓘ "Bedanya dengan menu Dealer?" di kanan tab. Mockup di `dsm-analisa-filter.html`; belum "gas".
- 2026-11-20: kolom BRAND (mis. 3/7) di matriks Cross-sell mau dibuat lebih menarik: 4 opsi di `dsm-cross-sell-matriks-split.html` (Polos / Titik brand / Bar / Badge warna), belum dipilih. Mockup matriks dipakai 7 brand.
- 2026-11-20: user "oke cocok, catat dulu" untuk mockup Cross-sell (matriks split, filter F1, kartu mint tanpa ikon, ⓘ beda dengan menu Dealer, kolom BRAND). Gaya kolom BRAND yang dipilih belum disebut eksplisit (rekomendasi: BADGE WARNA, konfirmasi saat "gas"); nama kartu 2 default "Brand belum diambil". Semua BELUM dikoding.
- 2026-11-20: request baru: kartu KPI halaman Brand diubah seperti kartu Cross-sell (tanpa ikon, hijau mint muda). Mockup: `doc/mockup/2026-11-20/dsm-brand-kartu-mint.html`. Hanya halaman Brand (desktop); jangan melebar ke halaman lain tanpa mockup.
- 2026-11-20: user "oke cocok, catat dulu" untuk mockup kartu Brand (`dsm-brand-kartu-mint.html`). Request lanjutan: SEMUA kartu KPI di bagian atas halaman (contoh yang disebut: DOS, Transaksi, Telemarketing; "pokoknya kartu-kartu yang di atas") dibuat gaya sama: tanpa ikon, hijau mint muda. BELUM ada mockup untuk halaman-halaman itu, jangan dikoding. Perlu dicek: DOS/Transaksi sekarang pakai garis kiri + angka berwarna indikator (ST biru, SO oranye, omzet cokelat, Menipis/Habis merah) yang aturannya "warna indikator jangan diubah"; tanya user apakah warna angka/garis dipertahankan di atas latar mint. Daftar halaman yang punya kartu atas perlu diaudit (Dealer, Tim, KPI, Peringkat, dll) sebelum mockup.
- 2026-11-20: request baru: tabel KPI ALL BRAND (Perbandingan KPI ASM, halaman KPI desktop) mau dirapikan: header menarik + dipadatkan. Mockup: `doc/mockup/2026-11-20/dsm-kpi-tabel-rapi.html` (SEKARANG / A header berwarna indikator / B header abu muda). Belum dipilih, belum dikoding. Tabel RGM/Sales di bawahnya belum disentuh.
- 2026-11-20: user: tabel di Rincian KPI Tim ada beberapa, gayanya nanti disamakan. Struktur di kode (`desktopKpiComparison`, dsm.js): panel "Perbandingan KPI ASM" dan "Perbandingan KPI Sales", masing-masing berisi tabel ringkasan KPI ALL BRAND (`v7kSum`) + satu tabel detail per grup KPI (`kpiCompareGroup`/`kpiCompareTable`). Setelah user memilih A/B, mockup diperluas ke tabel detail per grup + versi Sales SEBELUM dikoding.
- 2026-11-20: user setuju USULAN A untuk tabel KPI ALL BRAND (target/aktual dipisah kolom) + minta garis penegas pembeda antar indikator: ditambahkan garis kiri 3px warna indikator dari header sampai TOTAL (mockup `dsm-kpi-tabel-rapi.html` diperbarui). Belum "gas"; tabel detail per grup + versi Sales masih perlu mockup.
- 2026-11-20: tabel KPI usulan A: kolom nama ASM/Sales + AREA (sub region) dibekukan (sticky) saat digeser horizontal; ditunjukkan di mockup dengan tombol LAYAR SEMPIT. Berlaku juga untuk tabel detail/Sales saat disamakan.
- 2026-11-20: user "oke cocok, catat dulu" untuk mockup tabel KPI ALL BRAND usulan A (target/aktual terpisah, garis penegas indikator, nama+area freeze). Belum dikoding. Sisa sebelum "gas": mockup tabel detail per grup + versi Sales (gaya disamakan).
- 2026-11-20: tabel "RINGKASAN SKOR KPI" (ASM·AREA | KPI ALL BRAND | KPI MOTOPAD | SKOR AKHIR | RATA-RATA TIM) ditambahkan ke mockup `dsm-kpi-tabel-rapi.html` dengan gaya usulan A yang sama (nama+area dipisah & freeze, header per kolom berwarna, garis penegas, RATA-RATA TIM mengikuti warna kolom). Menunggu persetujuan user.
- 2026-11-20: user "oke cocok" untuk tabel Ringkasan Skor KPI (gaya A, garis bawah header). Catat: belum dikoding.
- 2026-11-20: request baru: halaman Transaksi desktop dirapikan: tabel "Transaksi Harian" (heatmap per brand) dan "Rincian Transaksi" (daftar). Mockup: `doc/mockup/2026-11-20/dsm-transaksi-tabel-rapi.html`. Belum dikoding.

- 2026-11-20 Transaksi: "Rincian Transaksi" mockup DISETUJUI (cocok). "Transaksi Harian": user TIDAK mau heatmap. Mockup dsm-transaksi-tabel-rapi.html punya 3 opsi tanpa heatmap (H1 polos + tint kolom, H2 bar tipis, H3 puncak ditandai ▲), menunggu pilihan. Belum dikoding, tunggu "gas".
- 2026-11-20 Transaksi Harian: hari Minggu diarsir MERAH (permintaan user). Ditambah opsi H4 = gabungan H1 (tint kolom) + H3 (puncak ▲ sel warna brand pekat). Menunggu pilihan H1/H2/H3/H4. Belum dikoding.
- 2026-11-20 Transaksi Harian DISETUJUI: gaya H4 (tint kolom brand tipis + puncak tiap brand ▲ sel warna brand pekat, angka putih), tanpa heatmap, Minggu diarsir merah, kolom Tanggal/Hari sempit, baris TOTAL menempel. Rincian Transaksi juga disetujui. Mockup: doc/mockup/2026-11-20/dsm-transaksi-tabel-rapi.html. Status: APPROVED, menunggu "gas" (belum dikoding). Cakupan hanya 2 tabel di halaman Transaksi desktop.
- 2026-11-20 Peringkat desktop: user minta tambah kolom ASM + REGION (dekat NAMA) dan redesign. Mockup doc/mockup/2026-11-20/dsm-peringkat-desktop.html (SEKARANG vs USULAN; nama ASM = contoh). Menunggu persetujuan, belum dikoding.
- 2026-11-20 Peringkat desktop revisi: kolom BIG REGION ditambah (khusus desktop), urutan NAMA, ASM, BIG REGION, REGION; header "KLP" diganti "Σ GRUP KPI" (tidak disingkat). Mockup dsm-peringkat-desktop.html. Menunggu persetujuan.
- 2026-11-20 Peringkat desktop: garis atas header 3px ditambah untuk kolom netral (hitam kebiruan #15303F), kolom KPI tetap berwarna. Menunggu persetujuan.
- 2026-11-20 Peringkat desktop DISETUJUI ("oke cocok", catat dulu): mockup doc/mockup/2026-11-20/dsm-peringkat-desktop.html. Isi: judul ringkas + chip periode MTD/LMTD; tab & filter 1 baris (cari + JABATAN/PERINGKAT/DASAR); info panjang jadi ⓘ; legenda 3 teratas/3 terbawah/KPI Akhir ≥90% di judul papan; tabel padat 25px, header abu muda #E6EBF1 + garis atas 3px (netral #15303F, KPI berwarna) + garis bawah 2px; kolom #, NAMA, ASM (baru), BIG REGION (baru, khusus desktop), REGION, KPI ALL BRAND, KPI MOTOPAD, Σ GRUP KPI (tidak disingkat), KPI AKHIR (batang mini ≥90 hijau/60–89 kuning/<60 merah), STATUS; 3 teratas aksen emas/perak/perunggu, 3 terbawah aksen merah. Catatan teknis: nama ASM & Big Region di mockup = contoh; cek dulu backend peringkat punya field ASM/Big Region. Cakupan: papan Sales desktop saja (ASM/Telemarketing butuh mockup). Status: APPROVED, menunggu "gas".
- 2026-11-20 Tabel "KPI RGM" (panel atas halaman KPI, desktop): user minta dirapikan, boleh tidak full width. Mockup doc/mockup/2026-11-20/dsm-kpi-rgm-tabel.html (SEKARANG vs USULAN). Menunggu persetujuan, belum dikoding. Juga diminta (belum dimockup, belum dikoding): Rincian KPI Tim terbuka dari awal di halaman KPI (sub-panel ASM/Sales tertutup), perlu mockup + pertimbangan beban apiKpiTree.
- 2026-11-20 Tabel KPI RGM desktop DISETUJUI ("oke cocok"): mockup dsm-kpi-rgm-tabel.html. Tidak full width, baris 26px, header abu muda + garis atas 3px (brand berwarna, TOTAL POIN biru), kotak brand, batang mini di samping angka, TOTAL POIN batang gabungan + chip %, RATA-RATA warna = header kolom, 2 teratas aksen emas/perak. Status: APPROVED, menunggu "gas".
- 2026-11-20 CROSS-SELL DIKODEKAN (setelah "gas"): matriks split + sub region (backend field `sub`), filter F1 + cari dealer (desktop, tab Cross-sell), kartu mint, ⓘ, kolom BRAND badge. Default dipakai: badge warna, kartu 2 "Brand belum diambil", batas 80 dealer tetap. Perlu dites di server nyata (data asli). Belum: kartu mint di tab Reaktivasi/Dealer Baru & halaman lain (belum mockup/izin), Cari dealer di Reaktivasi.
- 2026-11-20 Menu ANALISA di-HIDE sementara (permintaan user, JANGAN dihapus): `HIDDEN_PAGES=['analisa']` di assets/dsm.js (menu atas, drawer HP, #analisa dialihkan ke Beranda). Semua kode Analisa (termasuk Cross-sell yang baru) utuh. Untuk memunculkan lagi: kosongkan array HIDDEN_PAGES.

## 2026-11-20 — Paket rombak desain dikodekan (user: "sekalian semua")
- DIKODEKAN & di-push ke dev: KPI ALL BRAND + Ringkasan (ASM, lalu diperluas ke SEMUA grup KPI + versi Sales, kelas `kcA`, `assets/kpi_tabel.css`); tabel KPI RGM (`kcR`, mockup dsm-kpi-rgm-tabel); Peringkat desktop (`rkT`, kolom ASM + Big Region, backend `apiRank` kirim `asm` via `rankAsmName_`; admin Cari & Kroscek + banner judul halaman BELUM disentuh); Transaksi desktop (Harian H4 + Rincian + filter tanggal `trxD`/`trxFF`); kartu mint desktop di Dealer, Peringkat, DOS, Transaksi, Telemarketing (HP tetap lama); Rincian KPI Tim terbuka default di desktop (sub-panel ASM/Sales tetap tertutup); Brand mint cards; UNIT/BLN dibulatkan; Analisa di-hide.
- Catatan teknis: tabel baru harus dikecualikan dari daftar `:not(...)` di `table_dense.css` dan skip-list `v7TblStyle`/`alignTable` di index.php (`.rgT,.v7kc,.kcA,.kcR,.rkT,.trxD`), CSS pakai 6× `#app`.
- Belum: mockup untuk HP versi tabel baru, Peringkat mode ASM/Telemarketing, bagian atas Peringkat (judul + Cari & Kroscek satu baris), mint cards di Beranda/KPI/Tim. Perlu dites di server nyata.
- 2026-11-20 Transaksi Harian desktop + OMZET DISETUJUI ("oke cocok, catat dulu"), BELUM dikoding, tunggu "gas": mockup `doc/mockup/2026-11-20/dsm-transaksi-harian-omzet.html`, opsi O1 (tiap brand 2 sub-kolom UNIT|OMZET) + garis pemisah 1px warna brand pucat (color-mix 55%) di awal tiap brand, TOTAL SELLTHRU, dan OMZET; kolom OMZET total di kanan (header cokelat, format Rp x jt/M); baris Minggu tetap diarsir merah; Dealer Produktif dirapatkan. Backend: tambah omzet per brand per hari di `lib/core.php` (daily.brands sekarang hanya qty; metrics(...)['omzet'] sudah ada). Sekalian: bug sel VILLAON puncak (7 Sep) tampil kosong di app asli, belum ketemu penyebabnya (cek rule yang menimpa background sel puncak / kolom kedua dari kanan). Desktop saja.
- 2026-11-20 Tabel KPI per grup: TOTAL TIM + header menempel (mockup dsm-kpi-total-freeze.html) sudah dikodekan (592f7ac).
- 2026-11-20 Transaksi desktop: Kalender Sell Thru + Pola Hari diringkas 2 kolom DISETUJUI ("oke cocok"), BELUM dikoding, tunggu "gas": mockup `doc/mockup/2026-11-20/dsm-transaksi-kalender-pola.html` (kiri Kalender memanjang mengikuti tinggi kolom kanan; kanan atas Pola Hari Penjualan grafik pendek; kanan bawah tabel "Indeks Hari per Brand" + ringkasan; legenda masuk judul, keterangan jadi ⓘ). Desktop saja, HP tidak berubah. Kode: `v6Calendar`, `v6DowPanel` di assets/dsm.js.

- 2026-11-20 (paket lanjutan, semua SUDAH DIKODING di dev): Transaksi Harian + kolom OMZET per brand (2162d2d); Kalender Sell Thru + Pola Hari 2 kolom, tabel indeks hari padat (e5bc764); Beranda kartu KPI mint desktop + HP 2 kolom, progress tipis + chip growth vs bulan lalu (00f6406); Peringkat desktop: filter REGION (= Big Region, kolom wilayah) + RESET dalam satu baris (kolom tabel "REGION" diganti label SUB REGION; hierarki: Sub Region di bawah Big Region) (hanya menyaring tampilan, peringkat tetap dihitung dari seluruh cakupan); Peringkat mode ASM: kolom ASM diganti Σ SALES (backend `salesCount` di apiRank). Belum: Peringkat mode Telemarketing (belum dimockup). Dites hanya di harness lokal; perlu cek di app asli (pull dev + hard refresh).
- 2026-11-20 Peringkat: user minta panel "Cari & Kroscek KPI" turun (mockup doc/mockup/2026-11-20/dsm-peringkat-kroscek-bawah.html, opsi A di bawah baris filter / B paling bawah). User bilang "kaya gini" tapi belum "gas": BELUM DIKODING, konfirmasi opsi dulu.
- 2026-11-20 Popup Validasi (ST ITEL dst): user minta tabel dirapikan. Mockup doc/mockup/2026-11-20/dsm-validasi-tabel-rapi.html. Belum dikoding, tunggu "gas".
- 2026-11-20 Popup Validasi: tabel usulan + header H2 DISETUJUI dan DIKODING (desktop; HP header lama). Peringkat: Kroscek KPI opsi A dikoding (di bawah baris filter, desktop). Masih menunggu pilihan user: pemilih Sales/Telemarketing (mockup dsm-pilih-sales-telemarketing.html S1-S4), belum dikoding.
- 2026-11-20 Pemilih Sales/Telemarketing: opsi S4 (toggle di sejajar judul halaman) DISETUJUI dan DIKODING untuk KPI + Peringkat desktop (tm.js tmAttachTabs, tm.css). HP tetap tombol lama.
- 2026-11-20 Menu TIM rombak: user "oke cocok" pada opsi T1+T3 (doc/mockup/2026-11-20/dsm-tim-rombak-opsi.html): judul polos + toggle SALES/TELEMARKETING (S4), filter TINGKAT/BRAND/BIG REGION (baru, bertingkat ke REGION)/REGION, kartu mint ringkasan, tab EARLY WARNING (daftar+rincian+tabel lengkap, klik nama = rincian) | PENCAPAIAN TIM | PER INDIKATOR, target/aktual kolom terpisah di semua tabel, istilah status Tertinggal/Mengejar/Tembus, filter INDIKATOR di kanan baris tab, tabel rincian bisa digeser dengan kolom Sales menempel. BELUM DIKODING, tunggu "gas".
- 2026-11-20 PENAMAAN WILAYAH (instruksi user, berlaku semua menu/halaman, TAMPILAN LAYAR SAJA): Big Region -> "REGION"; Region (tengah) -> "SUB REGION"; Sub Region lama -> "AREA" (nama AREA gue pilih sendiri, user belum menyebut nama). Dikerjakan lewat assets/region_labels.js (menerjemahkan teks di layar; sumber kode tetap istilah lama, jadi label baru di kode harus ditulis dengan istilah LAMA: "Big Region" utk level atas, "Region" utk level tengah). Dikecualikan: halaman Admin (petunjuk template Import menyebut kolom file), Export Excel, template Import, database. Elemen bisa dikecualikan dengan atribut data-nolabel.
- 2026-11-20 Menu TIM T1+T3: user "oke cocok semua" (FINAL, belum "gas", BELUM DIKODING). Rincian final di mockup dsm-tim-rombak-opsi.html tab T1+T3: tab EARLY WARNING = daftar urut risiko (maks 5) + rincian Sales terpilih (kartu, tren 7 hari bertitik+angka+tanggal, tabel per brand TARGET/AKTUAL/%ACHV/LMTD/GROWTH tanpa TOTAL/ASM/Sub Region, bisa digeser, kolom Sales menempel) + panel "SEMUA SALES · TABEL LENGKAP" (klik nama = ganti rincian). Tab PENCAPAIAN TIM: kolom NAMA/ASM/SUB REGION, ST+DA (TARGET/AKTUAL/%ACHV/LMTD/GROWTH), NOO (T/A), SELL OUT, OMZET, pemisah tipis antar indikator, TOTAL menempel. Tab PER INDIKATOR: SALES/ASM/SUB REGION + per brand (T/A/%/LMTD/GROWTH) + pemisah antar brand + TOTAL; segmen INDIKATOR di kanan baris tab (ST/DA/NOO/SO/Omzet). Growth = chip persen saja. Filter atas: TINGKAT, BRAND, REGION, SUB REGION (bertingkat), FILTER LAIN. Istilah status: Tertinggal/Mengejar/Tembus. Header: judul polos + toggle SALES/TELEMARKETING.
- 2026-11-20 Menu TIM HP (B2: FILTER oren+panel, ringkasan satu strip mint, tab, EW tabel padat + lembar rincian, chip loncat) dikodekan di tim_v2.js (dipakai juga di HP; kode HP lama team() tidak dipakai lagi untuk non-telemarketing). Menu TIM T1+T3 DIKODEKAN (user "gas", desktop saja): `assets/tim_v2.js` + `assets/tim_v2.css` (dipanggil dari awal `team()` di dsm.js bila `!isMobile()&&!tmIsMe()`; HP tetap kode lama). page_header.js: halaman `tim` dikecualikan dari banner biru. Data: apiEarlyWarning (tren `daily7`) + apiTeam per brand (LMTD/growth), tanpa field API baru. Tambahan atas mockup: kolom RUN RATE + BUTUH/HARI + tombol LIHAT DETAIL KPI (baris & panel rincian), kartu RUN RATE di rincian. BELUM: toggle SALES/TELEMARKETING di TIM (S4 baru ada di KPI & Peringkat); panel lama "Ringkasan Analisa TIM" tidak dibawa (tidak ada di mockup). Filter: REGION (Big Region), SUB REGION (Region tengah), FILTER LAIN berisi tingkat bawah (tampil "AREA"). Diuji hanya di harness lokal.
- 2026-11-20 Menu TIM tren Early Warning (mockup dsm-tim-tren-mingguan.html, user "gasss"): di rincian Sales (desktop panel + HP bottom sheet) ada toggle PER HARI | PER MINGGU dan BATANG | GARIS (default PER MINGGU + BATANG). PER HARI = sebulan penuh (libur abu "libur", hari belum jalan putus-putus), tanpa pembanding. PER MINGGU = W1 1–7, W2 8–14, W3 15–21, W4 22–28, W5 29–akhir, bulan ini vs bulan lalu + tabel kecil (HK, UNIT, RATA/HARI tanpa desimal, BULAN LALU, VS BULAN LALU). Tabel per brand TETAP ada (tabel minggu hanya tambahan). Backend: `apiEarlyWarning` menambah `mdays`, `weeks`, `prevPeriod`, dan per baris `dm`, `wk`, `wkL` (dibungkus try/catch). BELUM dites ke DB asli (hanya php -l + harness).
- 2026-11-20 Menu TIM: (1) filter BRAND punya opsi SEMUA BRAND (value ALL) dan itu DEFAULT pas pertama buka TIM (mockup dsm-tim-filter-semua-brand.html, "gas"). Backend: `apiTeam` memakai helper `teamTarget_` (target ALL = jumlah target tiap brand device, sama seperti apiEarlyWarning) dan sell out ALL → brand null. BELUM dites ke DB asli. (2) Baris TOTAL di tabel lengkap (desktop) / tfoot + strip mint (HP) bisa diklik → rincian gabungan; default rincian = "AREA SAYA" (TOTAL), klik nama → rincian Sales + tombol ← AREA SAYA (mockup dsm-tim-total-rincian.html, "gas"). Judul mengikuti filter: "TOTAL · <wilayah>" bila filter dipersempit.
- 2026-11-20 Klaim Perdin balik nota: DIKODING sesuai mockup `doc/mockup/2026-11-20/dsm-klaim-perdin-balik-nota.html` (server `lib/pnota.php`, commit 9a0243b; UI `klaim/assets/screens.js` pnotaHtml/pnotaBind/R.pnota). Aturan DIKONFIRMASI user 2026-11-21 (lihat DECISIONS.md): tenggat = tgl pulang + pc_grace_days, telat memblokir klaim baru, sisa disetor / lebih jadi klaim reimburse, foto nota wajib. WAJIB jalankan klaim/migrate.php di DB asli (kolom claims.nota_* + tabel claim_rnotes). Dites lokal (SQLite + browser), BELUM di MySQL asli. Daftar "Perlu tindakan saya" sudah memuat balik nota (commit berikutnya). PDF: bagian Balik nota sudah dikoding (pn_pdf_html di lib/report.php).
- 2026-11-24: Dealer Baru panel "Order Lagi atau Nggak?" dirapikan, opsi A di `doc/mockup/2026-11-24/dsm-analisa-noo-funnel-rapi.html`, disetujui dan DIKODEKAN (`v6NooHtml` fun() di assets/dsm.js + CSS `.v6funTag/.v6funSub/.v6fv` di assets/dsm.css). Analisa masih di-hide.
- 2026-11-24: Mockup panel baru "Daftar Dealer Baru <bulan>" (1 baris = 1 dealer, chip brand NOO + qty, filter brand, cari, ringkasan NOO per brand, label "dealer baru" vs dealer lama buka brand baru, kartu di HP): `doc/mockup/2026-11-24/dsm-analisa-noo-list-dealer.html`. Sumber `v6ANA.noo.pairs` (m===current), tanpa ubah backend. Tunggu "gas".
- Cross-sell: user mau cek dulu bagian mana yang ditampilkan lagi. Jangan disentuh.
- 2026-11-24 ATURAN USER (berlaku umum): urutan kolom identitas dealer di tabel = KODE | NAMA DEALER | REGION | SALES (kode selalu sebelum nama).
- 2026-11-24 CATAT DULU (belum "gas"): rombak tab Analisa > Dealer Baru. Mockup desktop `doc/mockup/2026-11-24/dsm-analisa-dealer-baru-full.html`, HP `dsm-analisa-dealer-baru-mobile.html`. User bilang cocok ("keren") untuk panel Per Bulan; lainnya belum dikonfirmasi satu-satu. Isi:
  - Kartu KPI flat mint (label KAPITAL kecil tebal, angka besar tebal, ket abu, warna hijau tua #0F4C3A, border tipis #CDE6D8, tanpa garis kiri). FONT HARUS KONSISTEN (Inter, tanpa monospace di kartu & panel Per Bulan).
  - Order Lagi opsi A (SUDAH dikodekan, commit b46c33d).
  - Panel BARU "Daftar Dealer Baru <bulan>": kolom KODE | NAMA DEALER | REGION | SALES | BRAND NOO (tag 1 kotak warna brand, tanpa kotak kecil di dalam) | Σ BRAND | QTY | TGL NOO; garis kiri 4px (ungu = dealer baru, abu = dealer lama buka brand baru); filter brand berupa tombol; HP tetap tabel, KODE sticky, ketuk baris = bottom sheet. Sumber `v6ANA.noo.pairs`, tanpa ubah backend.
  - Panel Per Sales: user bilang "ga perlu" (di mockup dibuang). BELUM ditanya apakah tabel Per Sales yang sekarang di app benar-benar dihapus, jangan hapus dulu.
  - Panel Per Bulan: kolom "Bulan pertama" (100%) dibuang, ganti kolom DEALER BARU; sel 1 baris "41% | 30 dealer"; 4 tingkat hijau + legenda; bulan berjalan garis putus; baris RATA-RATA hanya dari bulan penuh.
  - Gaya tool Ary (gradasi) sudah dicoba untuk Per Sales dan DITOLAK user.
- 2026-11-24 ATURAN UMUM: font di kartu/tabel harus konsisten (jangan campur font biasa dengan monospace tanpa alasan).

- 2026-11-24 SUDAH DIKODEKAN (menggantikan catatan "CATAT DULU" di atas): menu Analisa tampil lagi, tab hanya Reaktivasi Dealer + Dealer Baru tanpa ikon (Cross-sell tetap di kode, disembunyikan lewat `V6ANA_HIDDEN_TABS`, `HIDDEN_PAGES` dikosongkan). Reaktivasi = papan per status (desktop 4 kolom + bar distribusi, HP bar % + kartu status opsi E). Dealer Baru = KPI mint, Order Lagi atau Nggak, Daftar Dealer Baru (KODE|NAMA|REGION|SALES|BRAND NOO|Σ BRAND|QTY|TGL NOO), cohort Per Bulan (hitungan NOO = pasangan dealer×brand). Panel Per Sales tidak dirender (kode `bySales` masih ada, tanya user mau dihapus atau tidak). Backend: `lib/api_analisa.php` pairs NOO ditambah field `df` (tanggal pertama dealer muncul, semua brand) untuk penanda dealer baru. Baris tabel membuka popup detail dealer yang ada (bukan bottom sheet baru). BELUM dites dengan data asli, hanya render test data stub + syntax check. CSS baru: `assets/analisa_rombak.css`.

- 2026-11-24 HP: Reaktivasi + Dealer Baru memakai bottom sheet (`v6Sheet`, `v6ReSheet`, `v6NooSheet`, CSS `ar*` di assets/analisa_rombak.css). Reaktivasi HP: ketuk kartu = bottom sheet (desktop tetap langsung detail dealer). Dealer Baru HP: pilih bulan + 4 kartu kategori (`v6NooMobSelHtml`) menyatu dengan daftar kartu; desktop tetap tabel + panel Order Lagi. Tombol "BUKA DETAIL LENGKAP DEALER" di sheet membuka detail dealer yang ada. Mockup: doc/mockup/2026-11-24/dsm-analisa-dealer-baru-mobile-v3.html, dsm-analisa-reaktivasi-bottomsheet.html. BELUM dites di HP/data asli (hanya syntax + render stub). Mode HP ditentukan saat render (`isMobile()`), tidak berubah otomatis saat layar diputar tanpa render ulang.

- 2026-11-24 DISETUJUI, BELUM DIKERJAKAN (tunggu instruksi "gas" dari Bro Ary, akan dikerjakan dengan model lain): model dropdown desktop (gabungan opsi A + D: kotak putih sudut ±8px, bayangan tipis, tombol panah terpisah di kanan; warna aktif BIRU DSM `#0B5CAD` opsi A, bukan hijau) diterapkan ke SEMUA dropdown versi desktop di DSM, KECUALI DSM Klaim (jangan disentuh). Mockup: `doc/mockup/2026-11-24/dsm-analisa-dropdown-biru.html` (warna) dan `dsm-analisa-dropdown-opsi.html` (bentuk). Saat ini CSS baru ada di `assets/analisa_rombak.css` (blok "model dropdown filter Analisa", hanya `#v6AnaFilter select`, warna aktif masih hijau tua `#0F4C3A` => harus diganti ke `#0B5CAD`). Daftar terbuka masih bawaan browser; dropdown kustom dengan kolom cari belum dibuat (opsional, tanya dulu). Awas aturan CSS lama berspesifisitas tinggi dan menu Klaim.

- 2026-11-24 SUDAH DIKODEKAN (menggantikan catatan "DISETUJUI, BELUM DIKERJAKAN" dropdown di atas): `assets/dropdown_std.css` + `assets/dropdown_std.js` (dimuat di index.php setelah analisa_rombak.css). Semua <select> tunggal di #app dan .modal, layar >=761px: kotak putih radius 8, bayangan tipis, tombol panah terpisah; aktif (opsi pertama "Semua…/ALL" dan yang dipilih bukan itu) = kelas `dd-on`, biru #0B5CAD. Lebar/tinggi tiap halaman tidak diubah. Kecualikan dengan atribut `data-nodd`. DSM Klaim (klaim/index.php) tidak memuat file ini. Blok dropdown hijau lama di analisa_rombak.css dihapus. Dicek render dengan CSS asli (dsm.css, page_tidy, form_kit, tim_v2, analisa_cross) di Chromium; BELUM dicek di semua halaman app asli.

- Brand: grafik "MTD vs LMTD per Type" + "Siapa yang paling mengubah angka? Top 3 & Bottom 3" disembunyikan lewat `V6GT_HIDE_CHARTS` (dsm.js). Set `false` untuk memunculkan lagi.
- Brand tab terpasang (mockup dsm-brand-tab-full.html). Belum dites di app dengan data asli (sticky offset, role Top/Me).
- Brand RINGKASAN (disetujui arahnya, belum dikoding): layout B (kartu brand + detail) + tabel lengkap gaya G2 (mockup dsm-brand-tabel-lengkap-opsi.html, tombol G2). Aturan: urutan TARGET dulu baru AKTUAL; tampilkan angka LMTD + selisih; ada kolom Omzet; desktop tabel terbuka otomatis, HP terlipat. Tab DETAIL BRAND digabung ke RINGKASAN. Cek dulu apakah pembanding LMTD omzet per brand tersedia di API.


## 2026-11-24 · Brand RINGKASAN SUDAH DIKODEKAN
- Rombakan RINGKASAN (layout B, tabel G2, kartu M3d, tren gap A) sudah masuk kode. Perlu dicek di Laragon/server dengan data asli: angka Sell Out LMTD per brand, tampilan role Top/Me, sticky tab.
- Keputusan sementara gue: chip SEMUA BRAND jadi default; tab MINGGUAN/DEALER pakai chip brand sendiri (tanpa SEMUA BRAND).

## DSM Klaim desktop non-sales — tahap 2 (disetujui mockup dsm-klaim-desktop-nonsales.html, belum dikodekan)
- Detail klaim 2 kolom (info+nota+BA kiri, foto besar+rute+riwayat kanan), bar aksi menempel bawah, tombol Sebelumnya/Berikutnya.
- Budget (HOS/FM): kartu per kategori + tabel per orang dengan bar %. Transfer (FT): tabel centang + tandai sudah ditransfer (FILE TRANSFER = fitur baru, konfirmasi dulu).
- Menu Balik nota: daftar perdin (perlu diperiksa/menunggu pemohon/lewat tenggat/selesai) + panel kanan; butuh API daftar balik nota + angka dana belum dipertanggungjawabkan.

## AI via OpenAI — menunggu tes user
- Penyedia OpenAI sudah dipasang (commit 163dd62), Gemini tetap bawaan/cadangan. Aktif lewat DSM_AI_PROVIDER/DSM_OPENAI_KEY/DSM_OPENAI_MODEL di config.local.php server.
- Dicatat, BELUM dikerjakan: longgarkan `aiSysPrompt_` supaya AI boleh jawab pertanyaan umum di luar DSM. Tunggu user selesai tes dan bilang "gas".

## 2026-11-26 · Klaim › Peran klaim pengguna (desktop) — DISETUJUI MOCKUP, BELUM DIKODEKAN
Mockup: `doc/mockup/2026-11-26/dsm-klaim-peran-ringkas.html`, tab **E · Semua kolom tetap ada** (user: "oke cocok", minta dicatat dulu, jangan koding).
- Kolom TIDAK boleh ada yang dihilangkan: centang, NAMA (avatar), USERNAME, JABATAN, PERAN, REGION, WILAYAH TUGAS, DITANGANI ADMIN, BADAN USAHA, AKTIF (toggle), UBAH ›. Tombol + PENGGUNA BARU dan chip peran lengkap (SEMUA, PEMOHON, ADMIN, RGM, HOS, FM, FT, AUDIT, SA) tetap.
- Baris chip region/area yang panjang diganti satu dropdown **REGION: Semua ▾** (berpencarian, multi-centang, ada jumlah orang per region).
- Kolom kiri: daftar Admin + jumlah orang (Semua / Belum ada Admin / per Admin) sebagai filter Ditangani Admin.
- Wilayah tugas panjang: 1 area + "+N area", isi lengkap saat hover.
- Bar tugaskan melayang di bawah tabel (Tugaskan ke Admin… / Kembali otomatis).
- Panel detail kanan (opsi C) dibuang karena tidak ada data yang disembunyikan.

## 2026-11-26 · Klaim › Hak klaim desktop + navbar — MOCKUP DISETUJUI ("oke cocok", minta dicatat dulu), BELUM DIKODEKAN
Mockup: `doc/mockup/2026-11-26/dsm-klaim-hak-desktop.html`.
- Tabel padat desktop menggantikan daftar kartu: NAMA, JABATAN, REGION, DITANGANI ADMIN (baru), BADAN USAHA, PENGAJUAN, TRANSPORTASI, ENTERTAIN, PERDIN, OPERASIONAL, SUPPORT DEALER, PETTY CASH, ATUR ›. Klik baris tetap buka halaman atur detail.
- Toggle penanganan di atas tabel: SEMUA ORANG / YANG SAYA TANGANI / BUKAN YANG SAYA TANGANI (dengan jumlah), diingat per perangkat. Kolom DITANGANI ADMIN: SAYA / nama Admin lain / Otomatis. Untuk Super Admin, "saya tangani" = yang di-assign ke dia sendiri.
- Dropdown REGION (gaya tab E), filter chip status, bar bawah Salin hak ke yang dipilih (fitur salin yang ada dipindah).
- Menu Hak klaim masuk sidebar grup KERJA (desktop). HP tidak berubah.
- Dikerjakan bersama Peran klaim pengguna tab E (user belum bilang "gas").

## 2026-11-26 · Regroup menu Admin — MOCKUP BELUM DISETUJUI, JANGAN KODING
Mockup: `doc/mockup/2026-11-26/dsm-admin-menu-regroup.html` (SEKARANG vs USULAN, interaktif). Tab baru **Region**; semua brand di Brand, region di Region, target di KPI & Target, KPI di KPI. Telegram (Sambungan Telegram + Notifikasi khusus) pindah ke Sistem; bukan tampilan gaya Telegram.
- Keputusan user: **Hari libur masuk Master Data** (bukan Region; mockup masih menaruh di Region, ubah dulu).
- Masih menunggu user: Kunci periode & Status Sync ke Sistem, Badan usaha tetap di Master Data.

## 2026-11-26 · DIKODEKAN (user: "gas semua")
- Regroup menu Admin (`assets/admin_revision.js` GROUPS): tab baru Region; Master Product → Brand; Penugasan telemarketing → KPI & Target; Hari libur & Badan usaha tetap di Master Data; Sambungan Telegram + Notifikasi khusus + Status Sync + Kunci periode + Catatan kualitas → Sistem (seksi Telegram / Data & penyimpanan / Log). Isi panel tidak berubah. Perlu dicek di server dengan akun Admin.
- Edit target: baris ASM gaya C (sub judul #DCE6F2 + badge OTOMATIS, sales menjorok) — `v6tAsm` di dsm.css/dsm.js.
- Edit target: warna zigzag per grup ASM opsi B (v6tz0/v6tz1), disetujui user.
- Edit target: Enter/↓ turun, Shift+Enter/↑ naik, Tab/Shift+Tab pindah kolom (ala Excel). Menunggu user pilih gaya kotak input halus (mockup dsm-edit-target-input-halus.html) + lebar 46 (disetujui, belum dikodekan).

## 2026-11-26 · Beranda › Wilayah › Heatmap bawaan tertutup — MOCKUP DISETUJUI ("oke cocok", minta dicatat dulu), BELUM DIKODEKAN
Mockup: `doc/mockup/2026-11-26/dsm-beranda-heatmap-lipat.html`.
- Panel HEATMAP NASIONAL · REGION × BRAND di tab WILAYAH jadi panel lipat gaya Summary History (latar #d5d4fc, garis kiri 5px #6663c4, bulatan panah, tombol BUKA/TUTUP). Bawaan TERTUTUP, status buka/tutup diingat per perangkat (localStorage).
- Cakupan hanya heatmap ini; panel lain di Beranda tidak diubah.

## Edit target — menunggu pilihan user (belum dikodekan)
- Lebar kotak input 46 disetujui. Gaya kotak lebih halus: mockup `dsm-edit-target-input-halus.html` opsi A/B/C, user belum memilih (rekomendasi C).

## 2026-11-26 · Beranda › tab KOMITMEN terpisah dari AKSI — MOCKUP DISETUJUI ("oke cocok"), BELUM DIKODEKAN
Mockup: `doc/mockup/2026-11-26/dsm-beranda-komitmen-tab.html`. Tab baru KOMITMEN (paling kanan setelah AKSI) berisi Komitmen minggu ini, Review minggu lalu, Komitmen tim. Tab AKSI tinggal Dibanding kemarin + Prioritas tindakan. Isi panel tidak berubah. Menunggu "gas" untuk koding.
- AI Assistant: tombol melayang HP (logo gelembung robot, bisa digeser, nempel tepi, label ASSISTANT 3 detik sekali per sesi) di assets/ai_fab.js/.css; disetujui user (mockup dsm-ai-tombol-final.html opsi 2, 3 detik). LAINNYA tetap ada. Cek di HP asli.
- DIKODEKAN (user: gas): Beranda tab KOMITMEN (desktop) + heatmap nasional lipat bawaan tertutup; Edit target lebar input 46. Gaya kotak input halus (A/B/C) masih menunggu pilihan.
- Edit target: gaya kotak input C (polos, border saat hover/fokus, placeholder –) dikodekan; sel wajib kosong tetap kuning.

## 2026-11-26 · Edit target › bentuk tabel seperti Pencapaian — MOCKUP DISETUJUI ("oke cocok"), BELUM DIKODEKAN
Mockup: `doc/mockup/2026-11-26/dsm-edit-target-gaya-pencapaian.html` (opsi USULAN).
- Kolom depan: # · NAMA · SUB REGION (NIK disembunyikan dari tampilan, tetap dipakai di belakang). Header abu muda (#EEF2F6), huruf kecil tebal; baris tipis berpemisah.
- Hanya judul kolom dan baris TOTAL yang tebal; nama, angka, baris ASM tidak tebal.
- Baris ASM di bawah timnya: latar zigzag biru/hijau, garis kiri 4px, badge OTOMATIS, sub region di kolom sendiri.
- Kotak input samar tapi kelihatan (garis tipis + garis bawah lebih tegas, hover biru, "–" saat kosong). Ukuran huruf seragam 12px.
- DIKODEKAN: tabel Edit target gaya Pencapaian. Heatmap nasional di Beranda DISEMBUNYIKAN sementara (flag HEAT_HIDE di index.php v7HeatFold; set false untuk munculkan lagi sebagai panel lipat).
- DIKODEKAN: Status pola dealer HP 2 kolom ringkas tanpa ikon (opsi B, dealer_status.css). Persen dari total (mis. 52,7%) disembunyikan sesuai mockup.
- DIKODEKAN: Edit dealer › Big Region default jadi dropdown (Super Admin) + Berlaku mulai; simpan lewat apiDealerRegionSave (Dealer_Region, kode induk). Admin biasa tetap readonly. Beranda mengikuti lewat RegionCore::route per tanggal.

## 2026-11-27 Validasi Region Dealer
- Panel Admin > Region "Validasi Region Dealer" (Super Admin): apiDealerRegionValidate di lib/bulk.php, v6RegionValidPanel di assets/dsm.js. Tanda curiga = wilayah sales beda dengan Big Region sekarang. Belum: popup dari kartu Beranda (opsi A), kolom Aktual. Hanya dites sintaks, belum di server.

## 2026-11-27 Cek Dealer (status)
- Admin > Brand > Aturan Status Dealer: tab CEK DEALER (Super Admin) + apiDealerStatusDiag (lib/dealer_status.php). Menampilkan qty per bulan per brand, hitung ulang vs status tersimpan. Dibuat untuk menelusuri anomali ITEL/MOTOPAD (PASSIVE padahal order 3 bulan). Penyebab belum ditemukan. Hanya dites sintaks.

## 2026-11-28 Riwayat sales dealer (dipilih B, belum dikoding)
- Mockup doc/mockup/2026-11-27/dsm-dealer-riwayat-sales.html. Pilihan Bro Ary: opsi B (batang per brand, warna = sales, tab SALES di popup dealer, ketuk segmen untuk tanggal/alasan/pemindah). Menunggu "gas".
- Transfer dealer: approval tetap Admin; pengajuan tidak gagal total bila kepemilikan berubah (5949f32). Banyak tujuan per pengajuan: mockup dsm-transfer-banyak-tujuan.html belum dipilih.

## 2026-11-28 Daftar bug dari Bro Ary (dicatat, belum dikerjakan)
1. Telemarketing > popup dealer > tab STATUS: status dealer cuma tampil 3 bulan (AGU, SEP, OKT). Contoh CV. ERA MOBILE ABADI (003.001), status dikunci 1 Nov. Jumlah bulan yang seharusnya tampil belum dikonfirmasi ke Bro Ary.
2. Form Order > tabel Barang Pesanan tidak senada: header QTY dan SUBTOTAL berlatar terang/biru muda (beda dari header lain yang teal gelap), header SUBTOTAL rata kanan dengan garis bawah biru, kolom QTY dan SUBTOTAL juga beda warna latar di baris data.
3. [Permintaan fitur] Form Order: tombol "Pratinjau Foto" di samping Pratinjau PDF. Order dirender jadi gambar, tampil pratinjau, lalu bisa langsung dibagikan (share sheet HP, mis. ke WA). Foto tidak disimpan ke server. Belum mockup, menunggu konfirmasi pemahaman.
4. Popup Ajukan Dealer Tutup: tampilan kurang rapi (tombol "Kirim pengajuan" kecil dan sejajar teks "Menunggu persetujuan admin wilayah" yang terbungkus, Kirim dan BATAL tidak sebaris, judul dan label tidak seragam). Juga kadang pengajuan tidak masuk ke ADMIN maupun SUPERADMIN (perlu telusuri alur simpan dan query daftar approval).
   - Penyebab (ditemukan 28 Nov): role TELEMARKETING lewat whitelist di lib/api_telemarketing.php tmBeginRequest_() yang tidak memuat apiDealerTutupAjukan, jadi server menolak ("Menu ini tidak tersedia untuk Telemarketing") dan tidak ada baris yang tersimpan. Rencana fix: tambahkan apiDealerTutupAjukan ke $allowed (cakupan dealer sudah dicek lewat allowed_ -> tmAllowedIds_). Di assets/dsm.js baris 1010 tombol Kirim tetap disabled kalau rpc gagal, perlu dipulihkan.
   - Catatan Bro Ary: banyak fitur di Telemarketing belum mengikuti update yang sudah ada di Sales; perlu audit menyeluruh Telemarketing vs Sales.
5. Edit kontak & alamat dari Telemarketing (dicek 28 Nov, belum dikerjakan): jalur pengajuan sudah diizinkan (apiDealerContact & apiSubmitDealerContact ada di whitelist TM, contactCanSubmit_ cek pasangan TM), masuk ke Approval admin wilayah pemilik dealer. Masalah: form tetap menampilkan Nama PIC bisa diedit, tapi server (lib/api_contact.php apiSubmitDealerContact) diam-diam membuang perubahan PIC dari TM; kalau TM hanya ubah PIC muncul "Belum ada perubahan", kalau ubah PIC+HP/alamat PIC-nya hilang tanpa pemberitahuan. Pesan error "Hanya Sales pemegang dealer" juga tidak cocok untuk TM. Perlu keputusan Bro Ary: TM boleh ubah PIC atau tidak.
6. [Permintaan fitur] Invoice/PDF Form Order: tampilkan nomor rekening per badan usaha. Master badan usaha sudah ada (tabel _tm_business: name, logo, active; disimpan lewat apiTMBusinessSave di lib/api_telemarketing.php), rencana tambah daftar rekening (bank, no rekening, atas nama, bisa lebih dari 1) yang diatur admin, lalu tampil di PDF dan foto order. Belum mockup.
   - Keputusan Bro Ary 28 Nov: rekening diinput lewat menu SUPER ADMIN (bukan admin biasa); rekening tetap tampil di invoice walau "Cantumkan harga" tidak dicentang.
   - Keputusan Bro Ary 28 Nov (dealer tutup): kalau dealer berstatus tutup tapi masih ada order, order tetap dihitung ke KPI sales.
7. Telemarketing > Aktivitas > tab Prioritas Follow Up: tabel kurang rapi dan boros tempat (Sales/Sub Region dua baris untuk sebagian dealer, kode/nama/sub region dealer pakai pemisah "–" tidak rapi, kolom kosong lebar). Ingin rapi dan padat seperti tabel di halaman Sales. Perlu mockup.
- Status 28 Nov (sesudah "gas"): #1 #2 #3 #4 #6 #7 SUDAH dikoding (lihat CHANGELOG_AI 2026-11-28), perlu dites Bro Ary di server. Masih menunggu: #5 keputusan TM boleh ubah PIC; audit lanjutan dealer tutup (target sales, stok/DOS, notifikasi admin); audit menyeluruh Telemarketing vs Sales.
- #5 SUDAH dikoding 28 Nov: TM boleh ubah PIC (lib/api_contact.php), pesan error disesuaikan.
- Wilayah tambahan: keputusan dicatat di DECISIONS 28 Nov, mockup doc/mockup/2026-11-28/dsm-wilayah-tambahan.html, menunggu persetujuan + "gas".
8. [Permintaan fitur 28 Nov] Form Order: Credit Note bisa lebih dari 1 baris, tiap baris ada keterangan (mis. CN program, CN retur). Perlu mockup dulu.
- Wilayah tambahan: tahap 1 SUDAH dikoding 28 Nov (admin + chip kartu). BELUM: tab 4 mockup (Ridha tampil di tabel tim RGM/ASM Sulsel khusus dealer Sulsel) dan rincian aktual per region di KPI (tab 3). KPI gabungan sudah otomatis karena dealer atas nama Ridha.
- #8 Credit Note multi SUDAH dikoding 28 Nov (mockup dsm-credit-note-multi.html).
- Wilayah tambahan tahap 2 sebagian (apiTeam). Early Warning / tim_v2 belum.
- [Lanjut Senin] Bro Ary: bahas lagi wilayah tambahan tahap 2 (tabel Early Warning / tim_v2 belum memuat sales wilayah tambahan; tanya halaman mana yang dipakai RGM/ASM). Masih antre: audit dealer tutup (target, stok/DOS, notif admin), audit Telemarketing vs Sales, tes server semua paket 28 Nov.
- 2026-11-30 Audit tabel: ±48 tabel pakai "tabel default" table_dense.css (header gradasi biru, 34px, sub-teks strip). Usulan ganti ke gaya Tim (tvT) lewat satu aturan; mockup doc/mockup/2026-11-30/dsm-tabel-default-clean.html, menunggu gas. Catatan: CSS #7 (.tmQ) kalah spesifisitas dari aturan default, ikut dibereskan di paket ini.
- 2026-11-30 Kartu Ringkasan popup dealer: DIPILIH opsi B (satu strip ringkas bersekat, aksen kotak warna kecil, angka gelap seragam) dengan latar MINT muda (mockup doc/mockup/2026-11-30/dsm-popup-kartu-ringkasan.html). Catat dulu, belum dikoding, tunggu "gas".
- 2026-11-30 Audit header teal/petrol + teks keterangan nempel di atas tabel: mockup doc/mockup/2026-11-30/dsm-header-teal-dan-keterangan.html, menunggu gas.
- 2026-12-01 DOS format lebar (mockup doc/mockup/2026-12-01/dsm-dos-per-brand-lebar.html): disetujui Bro Ary arahnya. Keputusan: tab baru "DEALER × BRAND (LEBAR)" jadi tab PERTAMA/default; per brand kolom ST · SO · EST. STOCK · SO [basis] · DOS (hari); ST & SO kumulatif dari awal basis stok (StockCore::BASE 2025-12-01) s.d. cutoff, sehingga EST. STOCK = ST - SO; kolom SO basis & DOS ikut tombol BASIS SELL OUT; baris TOTAL & DEALER AKTIF di atas. Menunggu "gas".

## 2026-12-01 · Klaim → Google Form Transfer — RENCANA, BELUM DIKODEKAN (lanjut di sesi baru)
- Tujuan: masa transisi, input + approval admin di DSM Klaim; setelah approval admin, DSM otomatis mengisi Google Form "FORM TRANSFER PT. MEDIA SELULAR INDONESIA" (wajib login Google, bukan harus email kantor). Approval Form via Apps Script yang sudah ada: Admin Data → Finance Manager. Finance kerja dari Responses.
- Cara: Apps Script Web App penghubung (doPost, kode rahasia) → simpan PDF invoice DSM ke Drive → FormApp createResponse+submit → log tab DSM_LOG. Tulis langsung ke Sheet DITOLAK (tidak memicu approval/Responses).
- Pemetaan: Email/Nama/No WA dari akun pengaju; Divisi = CSO; rekening/bank dari klaim (bank di luar daftar → LAIN-LAIN); Jumlah = disetujui admin; Keperluan = jenis + nomor klaim; Reffnote = ref note DSM (pilihan ikut DSM, skrip menambah pilihan bila belum ada); Status Transfer = Pengajuan Baru / Revisi (kirim ulang setelah revisi). Upload file tidak bisa diisi skrip → minta IT tambah pertanyaan "Link Invoice DSM".
- Risiko dicek bareng IT: email login respon skrip = pemilik skrip; skrip approval harus pakai pertanyaan "Email Address". Pemicu on-submit harus diuji dengan respon skrip.
- Dokumen: doc/mockup/2026-12-01/dsm-klaim-kirim-gform.html (layar DSM), dsm-klaim-gform-penghubung.html (Apps Script), DSM-Klaim-ke-GForm-Arsitektur.pdf (untuk IT). Status: user minta akses editor ke IT; belum ada "gas".
- Belum dibahas: mockup penghubung belum disetujui; PDF belum memuat mockup penghubung; field No WA di profil DSM perlu dicek ada/tidak.

## 2026-12-01 - Video tutorial Authenticator
- File & cara render ulang: `doc/panduan/video-authenticator/README.md`.
- Belum dicek di HP asli: dialog "Tambahkan kode?" dan label menu Google Authenticator (di video berupa ilustrasi).
- Teks "Masukkan kunci setelan" di index.php beda dengan PDF/video ("penyiapan"). Keputusan user: dibiarkan.

## 2026-12-02 · Reaktivasi Dealer & KPI perpindahan status — status
- Sudah: tab ANALISA › REAKTIVASI DEALER (+ PRIORITAS HUBUNGI), Download status dealer (hak export STATUS), metrik KPI RECOVERY/REACTIVATION/ACTIVATION/RETENTION di editor KPI & KPI RGM + target.
- Belum: KPI Khusus belum punya 4 metrik ini; AI DSM & Agent API belum membaca perpindahan status; kartu "BERHASIL AKTIF LAGI" di PRIORITAS HUBUNGI belum disamakan (menunggu keputusan). Belum dites dengan data asli.

## 2026-12-05 · Bug besar loading KPI & Validasi KPI: DITELUSURI, BELUM DIKODING (tunggu "gas")
Mockup: `doc/mockup/2026-12-05/dsm-kpi-loading.html`. Temuan dari baca kode, belum diukur dengan data asli.
- `kpiOwnValidationModal` (assets/telemarketing/tm_update.js) menunggu `apiKpiValidation` sebelum membuka modal; ganti filter ASM/Sales juga tanpa indikator.
- `kpiValidationCompute_` (lib/api_telemarketing.php): `dbaIndex_()` dibangun ulang tiap dealer; metrik IDDLE memindai cube 3 bulan tiap dealer; seluruh KPI dihitung untuk mengambil satu indikator.
- `apiKpiRgmPanel` tidak ada di `DSM_CACHEABLE`; `apiKpiTree` di-cache tapi tidak ada di `DSM_WARM_FNS` (dingin setelah tiap publikasi).
- `apiKpiTree` menghitung `PortalCore::kpi` per orang, tiap simpul memindai cube sebulan (belum diubah di rencana tahap 1).
Rencana tahap 1: loading sesuai mockup; `dbaIndex_()` sekali + rekap IDDLE sekali; cache + panaskan KPI. Hasil angka harus sama persis.

## 2026-12-05 · Tahap 1 loading/percepatan KPI SELESAI KODE (belum diuji di server)
- Menunggu dari Amien: RAM, CPU, ukuran file data aktif, memory_limit, max_children/MaxRequestWorkers; lalu tes beban bertahap.
- Tahap 2 (belum "gas", ukur dulu): hitungan per orang di apiKpiTree; cache apiPersonKpi/apiKpiValidation.
- Perlu dicek terpisah: IDDLE di validasi membandingkan kode dealer sebagai teks; kode angka murni tanpa titik tidak pernah terhitung (perilaku lama dipertahankan).

## 2026-12-05 · Generator ST masuk DSM: ARAH DISETUJUI, BELUM DIKODING (tunggu "gas", mockup dulu)
- Menu di Admin › Data & Upload; raw .xlsb tetap di-upload; dealer, brand, produk dari database; hasil masuk pratinjau upload ST yang ada (apiStageImport), bukan tulis langsung.
- Setelan bersama di database (preset filter, keputusan beda pemegang, batas analisa), ada catatan siapa/kapan; tombol EXPORT SETELAN di generator HTML lama + IMPORT SETELAN sekali di DSM.
- Pemetaan SALES PERSON → NIK disimpan di database, bisa DOWNLOAD / UPLOAD (permintaan Bro Ary). Siapa yang boleh update: BELUM diputuskan.
- File sumber generator: Generator_ST_DSM_per_brand_v5.html (dari Bro Ary, tidak ada di repo).

### Tambahan 2026-12-05 05:43 · keputusan Bro Ary
- Setelan generator & master SALES PERSON → NIK disimpan sebagai FILE DI SERVER (bukan database): di storage/ (gitignore, tidak tertimpa copy manual), pakai file lock + cek versi. Yang boleh ubah hanya Admin dan Super Admin.
- Raw data tetap diproses di browser.
- Mockup filter HP: doc/mockup/2026-12-05/dsm-generator-filter.html (menunggu masukan, BELUM "gas").

- Masukan Bro Ary 05:46: pilihan yang seluruh barisnya habis karena filter lain (mis. HONOR semua RETAIL, RETAIL dibuang) harus otomatis pindah ke daftar DIBUANG berlabel "ikut ...", dan kembali sendiri bila filter dibawa lagi (tidak disimpan ke setelan). Mockup: doc/mockup/2026-12-05/dsm-generator-filter-v2.html (menunggu persetujuan).
- 05:50: v2 filter disetujui ("sip"); sales yang dibuang juga tampil di daftar DIBUANG. Mockup lengkap: doc/mockup/2026-12-05/dsm-generator-full.html (menunggu persetujuan, BELUM "gas").
- Ide (belum disetujui): akses generator tanpa login untuk kondisi urgent. Saran: jangan; pakai akun Admin cadangan, tool HTML lama untuk darurat.
- 05:59 (koreksi Bro Ary): SALES PERSON dengan NIK tidak ada di DSM JANGAN ditolak. Dianggap EXTERNAL, penjualan masuk ke NIK pemegang dealer (selaras stRemapNik_ di lib/publish.php), tidak ikut Beda Pemegang; tampilkan daftarnya di pratinjau upload untuk cek salah ketik. Dealer tanpa pemegang yang sah tetap ditolak.
- 06:02 (koreksi Bro Ary): SALES PERSON yang TIDAK ADA di master sales person = DITOLAK sampai ditambahkan (beda dari tool lama yang mengisi pemegang dealer). Yang ADA di master tapi NIK kosong / tidak ada di DSM = external, ikut pemegang dealer. Generator tetap menampilkan preview dealer, produk, sales person yang belum ada di database. Belum diputuskan: baris dengan kolom sales kosong di raw.

#### Generator ST · WAJIB: tidak ada fitur tool lama yang hilang (Bro Ary 06:03)
Audit 2026-12-05 terhadap Generator_ST_DSM_per_brand_v5.html. Mockup dsm-generator-full.html BELUM memuat:
- Raw: deteksi baris dobel (buang / pakai semua / download daftar), ringkasan isi file per brand, bulan, region, info baris IMEI dilewati.
- Filter: "tampilkan yang dikecualikan saja" di sales.
- Hasil: info master/raw/screening terakhir + screening ulang, perbandingan sebelum/sesudah, peringatan data (mulai bukan tgl 1, hari kosong, lewat batas, multi-bulan, unit turun), kartu bisa diklik, tandai langkah sudah/batal.
- Lengkapi master: kolom preview lengkap sesuai template (user, dealer, produk).
- Cek region: tabel region tidak standar + saran, download Edit Field Customer, ubah daftar region resmi, sales luar area per dealer + rincian transaksi.
- Beda pemegang: pilihan PER DEALER + kembali ikut pasangan + tanda campuran; rincian transaksi dealer (rekap bulan x sales); pemegang ikut transaksi; tanggal transfer berlaku; kartu ringkasan; simulasi dampak; cari; kelompokkan; urutkan; filter; aksi massal per grup + reset; peringatan pilihan lama + reset.
- Transfer: pratinjau sheet Transfer_Dealer.
- Ditolak / Analisa: rincian baris per jenis + keterangan.
- Ringkasan: heatmap region x brand + banding screening sebelumnya.
- Download: pecah file bila lewat batas baris; daftar masalah.
Saran teknis: pindahkan kode asli tool (logika + fitur) ke DSM, hanya ganti sumber master, penyimpanan, tampilan; jangan tulis ulang.
- 06:07: halaman SETELAN harus memuat juga filter default dikecualikan dan daftar region resmi (bukan hanya 4 angka). Screening paling kritis: wajib uji banding tool lama vs DSM pada file raw + master yang sama, hasil per baris harus identik kecuali aturan baru yang disepakati.
- 06:09: Bro Ary setuju (setelan tersimpan lewat tombol SIMPAN). Permintaan baru: sebelum upload tampil ringkasan periode dari-sampai, brand, region; ceklis form Upload Regional terisi otomatis; beri peringatan kombinasi region x brand tanpa transaksi dan region tidak standar.
- Mockup v3 dari kode asli tool: doc/mockup/2026-12-05/dsm-generator-v3.html (menunggu cek Bro Ary, BELUM "gas" koding). Yang sengaja diganti: upload/hapus master (kini dari database) dan peringatan umur master. Belum diputuskan: baris dengan sales person kosong di raw (sementara ikut pemegang).

- 2026-12-05 Generator ST: mockup UI v4 (doc/mockup/2026-12-05/dsm-generator-v4.html). Fungsi sama dengan v3; urutan kerja jadi daftar tugas 3 kelompok, satu tugas per layar (ada BATAL SELESAI), filter bisa dilipat, pilihan per dealer di HP jadi kartu (pengecualian dari aturan tabel, tunggu persetujuan). Belum ada kode aplikasi.

- 2026-12-05 Generator ST v5 (mockup): header dibedakan dan diperbesar. Usulan lokasi menu: Admin > Data Harian > DATA MASUK, di atas Upload regional (menunggu konfirmasi). Keputusan Bro Ary: Admin bisa generate dan upload SEMUA region, tidak dibatasi wilayah tugas. Upload regional di kode sudah begitu (stageRegionImport_ tidak memeriksa adminRegions). Saat koding: master dealer untuk generator harus semua region, hanya untuk Admin dan Super Admin.

- 2026-12-05 Generator ST SUDAH dikoding (lihat CHANGELOG). Menunggu: uji banding dengan 1 file raw + master asli dari Bro Ary, deploy oleh Amien (storage/ harus bisa ditulis; upload SALES PERSON → NIK sekali di awal). Sumber `assets/generator/gen.js` dirakit dari tool asli; perubahan berikutnya edit file itu langsung dan naikkan `?g=` di index.html. Panduan (panduan-content.js) belum dibuat.

## 2026-12-05 · Popup di dalam aplikasi (Notifikasi Khusus) SELESAI KODE, dites lokal
- Mockup doc/mockup/2026-12-05/dsm-popup-info.html, bentuk B disetujui ("gas"). Revisi disetujui: desktop (>=861px) popup di tengah, HP tetap dari bawah. Isi popup maks. 500, berlaku maks. 90 hari, pengirim ikut cakupan lama.
- Kolom baru di _nt_msg (popup, popup_until, push; body jadi 600) dan _nt_log (read_at) dibuat otomatis saat panel notifikasi dibuka.
- Popup dicek saat aplikasi dibuka dan saat kembali ke aplikasi (jeda minimal 5 menit). Tidak muncul di Mode Demo.
- Popup terjadwal tetap butuh cron notif_cli.php.
- Panel Notifikasi Khusus hanya ada di halaman Perangkat (topik Panduan a-notif masih menyebut Admin › Master & KPI: belum diperiksa/dirapikan).
- Belum dites: server asli, MySQL asli, HP sungguhan, akun Telemarketing.

## 2026-12-05 · Region dealer baru ikut Sales (sudah dikodekan)
- Lihat CHANGELOG. Catatan: Dealer Tutup dan halaman Analisa (tersembunyi) masih membaca kolom REGION master sebagai "sub", jadi dealer baru tampil region besar di sana (sama seperti dealer lama yang sudah dirapikan). Belum diubah.

- 2026-12-07 Page Unresponsive: sudah diperbaiki di index.php (layout thrash tabel lebar). Masih terbuka: History Dealer per Brand dihitung server 8-17 dtk (cache hasil ada, tapi miss setelah publikasi/deploy dan per user); Summary level SALES (ratusan baris) masih berat di browser.

## Atur KPI per LEVEL (Sales / ASM) — sudah dikerjakan 2026-12-07 (belum dites dengan data asli)
- Mockup disetujui dan "gas": doc/mockup/2026-12-07/dsm-atur-kpi-level.html. Diimplementasikan: kolom LEVEL di KPI_Config (kosong = Sales), meta.asmPolicies, PortalCore::kpi memakai set ASM untuk owner ASM (tim, bukan ASM acting), kolom target ASM ikut di Edit Target, tombol SALES/ASM + SALIN DARI SALES di Atur KPI. Tes: tools/tests/kpi_level_test.php.
- Maksud: KPI 2027 beda indikator per level (Sales: ST + MOD + Dealer Recovery; ASM: ST + Dealer Activation + Dealer Reactivation; RGM: ST + Dealer Retention), bobot tiap level berdiri sendiri dan harus 100%. Target tetap diinput per sales (semua jenis perpindahan); ASM = jumlah sales; yang dinilai hanya indikator terpilih.
- Usulan teknis: kolom LEVEL pada KPI_Config (SALES/ASM), set ASM kosong = ikut Sales (bulan lama tidak berubah), tombol SALIN DARI SALES, pola KPI_RGM tetap.
- Default yang dipakai: satu KELOMPOK per level (bobot dikunci 100 per kelompok), pilihan per brand lewat kolom BRAND seperti sekarang. Belum dicek: tampilan/ekspor lain yang menyusun daftar indikator ASM dari set Sales (Telemarketing, Export, Dealer status) tetap memakai set Sales.

## DOS Internal (2026-12-08) - status
- Tahap 1 selesai dikodekan (lihat CHANGELOG_AI). Belum dites dengan data asli SCM dan belum dideploy. storage/dos harus bisa ditulis web server (git-ignored, dilindungi storage/.htaccess).
- Menyusul: halaman RGM ke atas di dalam DSM; tahap 2 (Motopad per region, STOCK DL/DOS DL, ST 14D). Pertanyaan terbuka: arti "-S" dan NEW/OLD Motopad.

## 2026-12-08 · Ditunda: brand NONAKTIF masih muncul di Edit Target
- Bro Ary melapor brand nonaktif masih muncul (halaman/brand belum disebut). Kode: `apiTargetGet` (lib/api_kpi.php) hanya menyembunyikan brand nonaktif pada kolom kosong; kolom yang dipakai indikator KPI bulan itu atau sudah ada isi target tetap tampil.
- SELESAI 2026-12-09 (gas Bro Ary): kolom brand nonaktif disembunyikan walau sudah ada isi, KECUALI masih dipakai indikator KPI periode itu; Atur KPI tidak menawarkan brand nonaktif (kecuali sudah dipakai). Lihat CHANGELOG 2026-12-09.

## 2026-12-11 — PROGRAM DEALER (SUDAH DIKERJAKAN 11 Des, cek di server)
- Mockup: doc/mockup/2026-12-10/dsm-program-dealer-v3.html (desktop) + dsm-program-dealer-hp-v2.html (HP). Menu baru PROGRAM (menu atas desktop, drawer LAINNYA HP).
- Keputusan: target ST/SO/OMZET atau kombinasi, per brand / type; periode bebas; wilayah NASIONAL atau beberapa REGION (usul: + SUB REGION); peserta PILIH DEALER (checklist + filter Sub Region/Sales/brand/status + PILIH SEMUA HASIL FILTER + tempel Excel) atau SEMUA DEALER DI WILAYAH; hanya Admin/Super Admin yang buat; Sales tidak lihat.
- Akses: program muncul hanya bila ada peserta di wilayah user; tampil semua peserta se-atasan (ASM: se-RGM; RGM: semua) diurut peringkat (rata-rata % capai, tiap target maks 150%); dealer wilayah sendiri highlight tipis + angka lengkap, dealer lain hanya % (target/aktual/butuh disembunyikan DI SERVER). Strip POSISI SUB REGION.
- Aktual per induk. SO ikut tanggal upload terakhir. Dealer TERCAPAI = semua target tercapai. ISI SAMA SEMUA: usul hanya isi yang kosong (belum dijawab).
- WASPADA: checklist/pilihan tidak boleh bikin halaman loncat ke atas.

- Belum: kecualikan dealer tertentu pada mode SEMUA DEALER; form Buat Program di HP (sengaja desktop); notifikasi program.

## 2026-12-11 · Disetujui lalu DIKERJAKAN (gas 09.07): approval dealer tutup, reset authenticator, pemilih bulan, program multi periode + download Excel admin
- Mockup doc/mockup/2026-12-11/dsm-approval-tutup-reset-2fa.html DISETUJUI:
  - Pengajuan dealer tutup masuk Admin › Dealer › APPROVAL (chip DEALER TUTUP), ceklis + pilih semua, SETUJUI/TOLAK N TERPILIH (satu alasan tolak untuk semua), kolom KODE | NAMA DEALER (nama saja) | REGION | SUB REGION | DIAJUKAN OLEH (nama · jabatan, tanpa jam) | TANGGAL TUTUP | ALASAN | ST 3 BLN TERAKHIR | AKSI. Tab DEALER TUTUP sisa DAFTAR, UPLOAD/DOWNLOAD, RIWAYAT.
  - Tombol RESET AUTHENTICATOR di tabel Akun Pengguna (hanya akun yang pakai authenticator, Super Admin; pakai apiResetTfa).
- Mockup dsm-upload-pilih-bulan.html DISETUJUI: pemilih bulan/tanggal DSM untuk Upload regional + semua kolom bulan (format "Desember 2026", mis. BULAN di Atur KPI).

## Status 19 Des 2026 (akhir sesi)
- Patokan kirim Amien terakhir: **Update 18 Des 13.45** (Transfer Dealer default otomatis, Master Product Download & Upload).
- `lib/api_export2.php` (export KPI tanpa sales nonaktif) SUDAH dikirim ke Amien. Tidak ada perubahan tertunda.
- Perlu dicek user setelah deploy: transfer dealer hilang dari sales lama; upload Lengkapi Master lewat panel Data Product; IPIN GLOBAL CELL per pemegang; export Brand/DOS RGM 2 region.
- Mockup disimpan, belum dikerjakan: doc/mockup/2026-12-18/dsm-master-product-edit.html (Cari & Edit Product inline) — hanya bila user minta.
- Usulan belum dikerjakan: Cek Kesehatan sales yg REGION berisi nama region; exclude dealer di Program mode ALL; optimasi form Program di HP.
- 19 Des 12.30: Generator ST bug pemegang (brand MOTOPAD terbaca TECNO, pemegang hari ini bukan per tanggal) diperbaiki: lib/api_generator.php, assets/generator/gen.js, assets/generator/index.html. Belum dikirim ke Amien.
- 19 Des 14.xx: Export KPI (KPI SAYA, VALIDASI KPI, VALIDASI TIM) + Export No Sale 2 tabel dikerjakan. Belum dikirim ke Amien. Cek di server: waktu proses VALIDASI TIM untuk RGM.
- Patokan kirim Amien terbaru: **Update 19 Des 13.55** (Generator ST pemegang per brand/tanggal, Export KPI SAYA/VALIDASI/VALIDASI TIM, Export No Sale 2 tabel; 8 file). Cek setelah deploy: Agres 317.811 tidak lagi di Beda Pemegang; angka KPI SAYA = menu KPI; waktu proses VALIDASI TIM untuk RGM.
- 19 Des 14.30: Export KPI Admin VALIDASI KPI per sub region dikerjakan (lib/api_export2.php, assets/dsm.js, panduan-content.js). Belum dikirim ke Amien (patokan masih Update 19 Des 13.55).
- Patokan kirim Amien terbaru: **Update 19 Des 14.20** (Export KPI Admin VALIDASI KPI per sub region; 3 file). Tidak ada perubahan tertunda.
- 19 Des 14.56 · INSENTIF (mockup doc/mockup/2026-12-19/dsm-insentif-v2.html) DISETUJUI, tunggu "gas": Admin › Master & KPI › INSENTIF (nominal per periode × jabatan SALES/ASM × REGION × kelompok KPI; skema pencairan per periode × jabatan, cara × SKOR maks / % NOMINAL / RUPIAH / PENALTY; download/upload, salin periode lalu). Export KPI Admin: pilihan INSENTIF menambah blok (%) INSENTIF CAIR, INSENTIF CAIR (penalty boleh minus, total boleh minus), OMZET (ST DPP+PPN MTD per brand kelompok, ikut pemilik dealer-brand), OVERDUE kosong (rumus SUM) di sheet detail region, Sales & ASM. Hanya Admin & Super Admin. RGM/Telemarketing menyusul. Punishment No Sale terpisah.
- 19 Des 15.xx: INSENTIF dikerjakan (gas 14.58). Belum dikirim Amien. Cek: nominal tersimpan, angka insentif & omzet vs hitungan manual Excel JAWA TIMUR.
- Patokan kirim Amien terbaru: **Update 19 Des 15.15** (Insentif, rapikan Admin & Generator ST; 11 file termasuk file baru lib/api_insentif.php). Tidak ada perubahan tertunda. Cek setelah deploy: isi nominal & skema Desember lalu export KPI + INSENTIF, cocokkan JAWA TIMUR dengan Excel manual; Generator ST sampai tab HASIL.
- 19 Des 15.25: panel Insentif dipindah ke Admin › Target & KPI › KPI (admin_revision.js, searchable.js). Belum dikirim Amien.
- 19 Des 15.40: fix Insentif nominal tidak tampil setelah simpan (api_insentif.php, dsm.js). Belum dikirim Amien.
- 19 Des 15.45: centang konfirmasi masih belum berubah di server → kemungkinan ui_rules.css tidak ikut/cached (commit 33294ed jam 15:15 bersamaan kirim). Spesifisitas dinaikkan + versi ui_rules 20261219b.
- 19 Des 15.50: Export KPI judul blok INSENTIF/OMZET/OVERDUE center across selection (dsm.js). Insentif kosong di file user = nominal belum tersimpan (bug kapital, fix 95625f2).
- 19 Des 15.55: Akun Pengguna rapi (opsi A) dikerjakan (dsm.js). Belum dikirim Amien.
- 19 Des 15.51 · Keamanan Akun rapi (mockup doc/mockup/2026-12-19/dsm-keamanan-akun.html) DISETUJUI, TUNGGU — user mau sekalian dengan permintaan berikutnya. Jangan dikoding sebelum user bilang gas.
- 19 Des 15.54 · Hak Export rapi OPSI B (mockup doc/mockup/2026-12-19/dsm-hak-export.html: chip sebaris + PILIH SEMUA/KOSONGKAN + tabel daftar hak semua pengguna dengan EDIT) DISETUJUI, TUNGGU sekalian dengan Keamanan Akun.
- 19 Des 15.56 · Insentif panel (DISETUJUI, TUNGGU): input nominal bisa Tab (kanan) & Enter (turun ke region berikutnya, kolom sama) tanpa halaman loncat; ubah skema (skor mulai/cara/nilai) tidak render ulang seluruh panel — fokus & posisi scroll tetap, urutan dirapikan saat SIMPAN/keluar kolom; tombol UPLOAD EXCEL teksnya sejajar tengah seperti tombol lain.
- 19 Des 15.58 · Tambah user massal digabung ke Akun Pengguna (mockup dsm-akun-user-massal.html: tombol TAMBAH USER MASSAL di toolbar → popup 3 langkah; panel terpisah hilang). DISETUJUI 16.00, TUNGGU gas.
- 19 Des 16.02 · Status Sync (panel v6SyncPanelHtml) DISEMBUNYIKAN lewat flag (kode tetap), TUNGGU gas bersama antrean lain. Sync/jadwal di server tidak diubah.
- 19 Des 16.05 · DOS Internal (Admin) rapi: mockup dsm-dos-internal-admin.html (kartu kecil mint, link ringkas, tab AKUN SCM/PIN LIHAT/ALAMAT TERKUNCI/AKTIVITAS). BUG: Catatan Aktivitas isinya '-' karena log.json berbentuk array [at,who,act,note] tapi dos_admin.js baca l.at/l.who → ikut diperbaiki. TUNGGU setuju + gas.
- 19 Des 16.11 · Rapikan menu Admin (mockup dsm-admin-menu-rapi.html) DISETUJUI kecuali (8): Alat ukur performa TETAP TAMPIL. Termasuk: (1) Edit massal dealer → Data Dealer (pilih cara), (2) Region Dealer gabungan Big Region per dealer + Validasi, (3) Kelengkapan Data toggle TABEL/PETA, (4) Download & Upload Master gabungan, (5) Penugasan Telemarketing → Pengguna & Akses, (6) Kredit tetap ke penjual → KPI & Target, (7) Catatan kualitas data → Data Harian, (9) Status Sync disembunyikan. TUNGGU gas.
- 19 Des 16.12: user selesai untuk hari ini; Amien sudah pulang, kiriman berikutnya Senin. Belum dikirim sejak Update 19 Des 15.15: lib/api_insentif.php, assets/dsm.js, assets/ui_rules.css, assets/searchable.js, assets/admin_revision.js. Antrean 1-7 (lihat atas) DISETUJUI, menunggu gas.

- 19 Des 16.40: antrean 1-7 DIKERJAKAN (gas 16.13). Belum dikirim Amien. Cek di server: gabungan tab Region Dealer & Kelengkapan Data, popup Tambah user massal.
- 19 Des 16.50: fix Export KPI circular reference (region tanpa kelompok KPI, mis. KALIMANTAN) di dsm.js.
- 19 Des 16.27 · REQUEST BERIKUTNYA (belum dibahas): cara Admin mengecek kesesuaian dealer vs sales yang maintain, yang mudah & simple. Mulai dari diskusi + mockup di sesi berikutnya.
- 21 Des 09.25: fix tombol dobel popup (form_kit.js, admin_revision.js, searchable.js). Kiriman 19 Des (Update 15.15 → sekarang) BELUM dikirim ke Amien.
- 21 Des 10.40: kolom SALES master dealer disamakan dengan NIK default (dealer.php, bulk.php, api_portfolio.php, default_fix.php, api.php, dsm.js). Belum dikirim Amien. Setelah deploy: Admin › Perbaiki default dealer › PERBAIKI NAMA SALES sekali.
- Patokan kirim Amien terbaru: **Update 21 Des 10.50** (12 file sejak Update 19 Des 15.15, s.d. commit faf1ffd). Tidak ada perubahan tertunda. Masih terbuka: usulan perbaikan Alihkan Portofolio (skip langkah dealer bila 0, lepas rangkap langsung bila kosong, pesan jelas) menunggu jawaban/gas; request cek kesesuaian dealer-sales menunggu jawaban.
- 21 Des 11.30: Kelengkapan Data per Brand dipasang (api_export2.php, api.php, dsm.js, admin_revision.js, searchable.js). Belum dikirim Amien.
- Patokan kirim Amien terbaru: **Update 21 Des 11.20** (ditulis user '12 Des 11.20'), s.d. commit a9b2b5b. Tidak ada perubahan tertunda.
- 21 Des: latar default jadi Abu Polos (ui_prefs.js). Belum dikirim Amien.
- Patokan kirim Amien terbaru: **Update 21 Des 11.25** (s.d. commit 6dc24fc). Tidak ada perubahan tertunda.
- 21 Des 11.50: Transfer Dealer bisa mundurkan tanggal (lib/bulk.php). Belum dikirim Amien.
- Patokan kirim Amien terbaru: **Update 21 Des 11.50** (s.d. commit 52934bb). Tidak ada perubahan tertunda.
- 21 Des 12.15: Generator rincian dealer sorot transaksi bermasalah (gen.js, gen.css, generator/index.html). Belum dikirim Amien.
- Patokan kirim Amien terbaru: **Update 21 Des 12.12** (ditulis user '19 Des 12.12'), s.d. commit c4a1a90. Tidak ada perubahan tertunda.
- 21 Des 16.10: Riwayat Akses Pengguna dipasang. Belum dikirim Amien.
- Patokan kirim Amien terbaru: **Update 21 Des 16.10** (s.d. commit fbb219f). Tidak ada perubahan tertunda.
- 21 Des 17.00: fix riwayat akses (api.php, lib/api_akses.php). Belum dikirim Amien.
- 21 Des 17.15: Riwayat Akses kotak ikut 3/7/14 + mulai 21 Des. Belum dikirim Amien.
- Patokan kirim Amien terbaru: **Update 21 Des 17.05** (s.d. commit 09df3f2). Tidak ada perubahan tertunda.
- 21 Des 19.50: Riwayat Akses v8 (penggunaan menu) dipasang. Belum dikirim Amien.
- Patokan kirim Amien terbaru: **Update 22 Des 08.20** (s.d. commit 6e12d33). Tidak ada perubahan tertunda.
- 22 Des 08.40: preview gambar + fix HANYA BUKA palsu (dsm.js, api_akses.php). Belum dikirim Amien.
- Patokan kirim Amien terbaru: **Update 22 Des 08.40** (s.d. commit 2620b43). Tidak ada perubahan tertunda.
- 22 Des 09.30: Atur KPI label ikut metrik + peringatan (dsm.js). Belum dikirim Amien.
- 22 Des 09.35: fix filter Big Region Rincian KPI Tim (dsm.js). Belum dikirim Amien.
- Patokan kirim Amien terbaru: **Update 22 Des 09.25** (s.d. commit b1aa65b). Tidak ada perubahan tertunda.
- 22 Des 10.45: Papan Peringkat sembunyikan nonaktif & VACANT (lib/api_main.php). Belum dikirim Amien.
- Patokan kirim Amien terbaru: **Update 22 Des 10.40** (s.d. commit ad47009, lib/api_main.php). Tidak ada perubahan tertunda.
- 22 Des 10.55: status DURASI BELUM TERCATAT + rata-rata dibagi hari berdata (dsm.js). Belum dikirim Amien.
- 22 Des 11.00: per type 1 varian bisa dibuka (dsm.js). Belum dikirim Amien.
- Patokan kirim Amien terbaru: **Update 22 Des 10.55** (s.d. commit f24249f). Tidak ada perubahan tertunda.
- 22 Des 11.10: fix kondisi DOS 0 (lib/api_export2.php). Belum dikirim Amien.
- Patokan kirim Amien terbaru: **Update 22 Des 11.08** (s.d. commit cc93765). Tidak ada perubahan tertunda.
- 22 Des 13.45: kolom ANALISA/PERINGKAT/LAINNYA di Riwayat Akses (api_akses.php, dsm.js). Belum dikirim Amien.
- Patokan kirim Amien terbaru: **Update 22 Des 13.45** (s.d. commit a9aed2e). Tidak ada perubahan tertunda.
- 22 Des 17.15: diagnosis perangkat Riwayat Akses (api_akses.php, dsm.js). Belum dikirim Amien. Kasus MUH RIDHA ADHARI: akses tercatat tapi data menu tidak pernah masuk.
- 22 Des malam: AUDIT menu Admin selesai (laporan PDF ke user, kode belum diubah), tunggu user pilih nomor. Bug edit user terbukti: (B1) form_kit.js enhance() mempertahankan .mfoot lama bila form id sama (userEditor) -> SIMPAN mati setelah TAMBAH dibatalkan; (B2) userSaveError tertutup di layar pendek/HP; (B3) userEditor mengunci tombol pertama (ppField), bukan SIMPAN; (B4) region lama jadi kosong. (L1) panduan-content.js baris 406+ memakai G di luar IIFE -> 5 topik tidak termuat sejak 19 Des. Diagnosis Riwayat Akses 9332794 belum dikirim Amien.
- 22 Des malam: user 'gas revisi semua' → semua nomor audit dikerjakan (lihat CHANGELOG). Diuji di halaman asli dengan server tiruan; apiDealerCocok & aksesDiam_ diuji logikanya dengan data buatan, BELUM di MySQL asli. Cek Kesesuaian = tafsiran sendiri atas permintaan 19 Des, tunggu tanggapan user. Baseline Amien: Update 22 Des 13.45; belum terkirim: 9332794 + commit ini.
- 22 Des 20.50: audit konsistensi halaman Sales/ASM/RGM DITAHAN user ('nanti dulu'). Opsi menu desktop A–E (PDF doc/mockup/2026-12-22/dsm-opsi-menu-desktop.pdf) dikirim, tunggu pilihan; rekomendasi A (menu utama di bar + LAINNYA). Temuan: di layar 1366/1280 avatar Super Admin keluar layar (topnav.js).
- 22 Des 21.01: user condong opsi A, minta ANALISA di bar + ikon → mockup doc/mockup/2026-12-22/dsm-menu-desktop-A-v2.html (klik) + PDF. Tunggu 'cocok' lalu 'gas'. File terdampak nanti: assets/topnav.js, topnav.css.
- 22 Des 21.02: user minta layar laptop/tablet kecil dipikirkan → v3 (dsm-menu-desktop-A-v3.html): >=1240 ikon di samping, 821-1239 ikon di atas tulisan, otomatis pindah ke LAINNYA bila tak muat. Tunggu 'cocok'/'gas'.
- 22 Des 21.04: user minta ikon di atas & tulisan di bawah untuk SEMUA ukuran → v4 (dsm-menu-desktop-A-v4.html) = acuan. Tunggu 'gas'.
- 22 Des 21.06: ikon dikecilkan 19 → 16,5 px → v5 = acuan (dsm-menu-desktop-A-v5.html). Pertanyaan terbuka: PERINGKAT & PROGRAM ikut naik ke bar? Tunggu 'gas'.
- 22 Des 21.09: user setuju PERINGKAT & PROGRAM naik ke bar bila layar lega (otomatis turun ke LAINNYA bila sempit). Menu desktop v5 + ini JANGAN di-gas dulu, dikerjakan sekalian setelah audit konsistensi Sales/ASM/RGM (audit dimulai).
- 22 Des malam: AUDIT TAMPILAN 6 akun (Sales, ASM, RGM, TM, Admin, SA; desktop+HP) selesai, 28 temuan: `doc/audit/2026-12-22/dsm-audit-tampilan-semua-menu.pdf`. BELUM ADA KODE. Tunggu user pilih nomor, lalu mockup (kecuali bug 1–4), lalu 'gas'. Digabung dengan menu desktop v5 + PERINGKAT & PROGRAM.
  - Bug 1: `lib/api_telemarketing.php` apiTMOrderSave: closure `use($u,$input)` tidak membawa `$token`, order dealer terdaftar gagal "SESI (S1)" untuk semua selain Telemarketing.
  - Bug 2: `lib/api_export2.php` apiDOS view WIDE: kunci 'statusCount' ditulis dua kali, yang kedua `js_obj([])` menimpa. Fix cc93765 (Update 22 Des 13.45) TIDAK jalan.
  - Bug 3: `assets/dsm.js` kpis(): panel teamKpiPanel ikut dibuat untuk SALES, padahal apiKpiTree menolak SALES.
  - Bug 4: `assets/nosale.js` & `assets/dsm.js` (#akR): opsi "Semua Region" diganti region_labels.js jadi "Semua Sub Region"; beri data-nolabel.
  - Bug 5: `assets/program.js` filter HP menciut. Bug 6: Form Order kotak Tanggal menimpa Sub Region. Bug 7: avatar SA keluar layar di 1366/1280 (beres di menu v5).
- 22 Des 22.25 keputusan user atas audit tampilan: 1–7 GAS (selesai dikodekan), 16 tombol export KPI dihapus (selesai). DIABAIKAN: 9, 13, 18, 23. Nomor 11 HANYA kartu di menu Dealer. MOCKUP dulu lalu tunggu 'gas': 8, 10, 11 (Dealer), 12, 14, 15, 16 (tabel KPI RGM dilebarkan), 17, 19, 20, 21, 22, 24–28. Beranda RGM & ASM dibiarkan. Selisih angka Beranda vs Brand dibahas di diskusi berikutnya.
- 22 Des malam: mockup nomor 8, 10, 11, 12, 14, 15, 16, 17, 19–22, 24–28 = `doc/mockup/2026-12-22/dsm-perapihan-audit-v1.html`. Tunggu 'gas' (sekalian menu desktop v5 + PERINGKAT & PROGRAM).
- 22 Des 22.52 keputusan user atas mockup v1: nomor 8 HANYA tab (kotak hijau → garis bawah), isi Transfer Dealer tidak disentuh (istilah Area/Preview/Owner dan tombolnya juga tetap); nomor 12 & 16 DIABAIKAN (tombol export KPI tetap sudah dihapus); nomor 21 hanya kolom INDIKATOR (nama brand tidak diulang, judul tidak patah). Mockup acuan: `doc/mockup/2026-12-22/dsm-perapihan-audit-v2.html` (8, 10, 11, 14, 15, 17, 19–22, 24–28). BELUM dikodekan, tunggu 'gas', sekalian menu desktop v5 + PERINGKAT & PROGRAM.
- 22 Des malam ('gas'): SELESAI DIKODE semua isi mockup v2 + menu desktop v5. Kartu KPI RGM dipertahankan apa adanya (permintaan user). Kartu ORDER BULAN INI di Dealer HP dipertahankan (isinya lebih lengkap dari mockup). TERBUKA: diskusi beda angka Beranda vs Brand (RGM/ASM); judul file Excel sengaja tidak diubah. Belum dicek di server/data asli dan HP fisik; DSM Klaim tidak bisa dites di lab.
- 23 Des: DA → MOD di jawaban AI selesai. USULAN AI (belum disetujui, tunggu 'gas'): olah data DSM di lab hanya 0,13–0,31 dtk, sisanya menunggu model (minimal 2 panggilan: pilih fungsi, lalu tulis kalimat). Ide: (1) pertanyaan contoh & pertanyaan yang jelas dijawab langsung tanpa model, (2) angka/tabel tampil dulu lalu kalimat AI menyusul, (3) simpan jawaban sama per orang + cakupan + versi data, (4) ringkas data yang dikirim ke model. Mode dasar yang harus dibetulkan dulu: "Dealer yang hilang bulan ini" terbaca nama sales GILANG; "DOS per brand basis 7 hari" terbaca penjualan 7 hari.
- 23 Des: mockup jawaban AI = `doc/mockup/2026-12-23/dsm-ai-jawaban-v1.html` (jalur langsung tanpa model, angka dulu lalu kesimpulan AI, KONDISI / PENGARUH TERBESAR / LANGKAH). BELUM dikodekan, tunggu 'gas'. Salah tangkap tambahan: kata "bulan lalu" di "dealer bulan lalu order…" terbaca pindah periode.
- 23 Des 01.45: user COCOK mockup jawaban AI v1, minta tambahan → `doc/mockup/2026-12-23/dsm-ai-jawaban-v2.html` = acuan (tambahan: baris dealer buka detail, pertanyaan contoh per jabatan, tombol JAWABAN SALAH ke Ajari AI, "Data s.d.", pertanyaan contoh tidak memotong jatah). BELUM dikodekan, tunggu 'gas'. Ditunda: ringkasan otomatis pagi, kirim WhatsApp, grafik tambahan.
- 23 Des 01.53: user GAS jawaban AI v2 → SELESAI DIKODE (lihat CHANGELOG). Di luar mockup: daftar pertanyaan contoh lama tetap ada lewat tombol PERTANYAAN LAIN. Telemarketing tidak punya menu AI. Jawaban tanpa tiga baris kesimpulan: istilah, penjualan harian, pola hari, tren mingguan, type terlaris, konsentrasi dealer, DOS per brand/type. Setelah deploy: bandingkan DURATION_MS di sh_ai_audit_log (MODEL "DSM langsung" vs model AI) dan cek kesimpulan AI asli.

- 23 Des 2026: `kpidata/` (KPI Monitoring) selesai dikode dan dites dengan data contoh, BELUM dites dengan data asli/Laragon/server. Menunggu Bro Ary mencoba di Laragon, lalu impor data dan mencocokkan skor. Sebelum naik server: tanyakan Nginx/Apache, siapkan `data_dir` di luar folder web. Pertanyaan terbuka: apakah `storage/` DSM sudah diblok di server bila memakai Nginx (`.htaccess` tidak berlaku di sana).
- Patokan kirim Amien terbaru: **Update 23 Des 09.00** (s.d. commit 0665ac9). 50 file DSM + folder baru `kpidata/` beserta panduan pasangnya. Tidak ada perubahan tertunda.
- `kpidata/` sudah bisa dibuka di Laragon Bro Ary (23 Des 08.37). Belum: impor data asli dan cocokkan skor November/Desember dengan versi lama, pasang di server. Menunggu jawaban Amien: Nginx/Apache dan apakah `storage/` DSM terblokir dari browser.
- Menunggu kabar deploy Update 23 Des 09.00, lalu hasil cek user: Form Order, KONDISI DOS, Edit user, KPI LENGKAP, AI asli, menu Klaim.
- SETELAH Update 23 Des 09.00 (belum dikirim ke Amien): `lib/api_main.php`, `assets/dsm.js` (KPI Sales untuk HOS/COO/CCO/BOD). Temuan, belum diubah: skor di judul Perbandingan KPI beda antara desktop (KPI total region) dan HP (rata-rata skor per orang).
- PATOKAN: Update 23 Des 09.40 sudah dikirim ke Amien (s.d. commit d396883: lib/api_main.php, assets/dsm.js). Kiriman berikutnya dihitung dari d396883.
- 23 Des 09.43: user minta mockup cara penilaian ASM per orang (KPI ASM / KPI SALES), contoh ARHMAN ISMAIL RATULOLY (BALI NUSRA, belum punya set ASM jadi ikut set Sales). Mockup: doc/mockup/2026-12-23/dsm-asm-kpi-sales-v1.html. BELUM dikodekan, tunggu 'gas'. Belum dijawab user: insentif ASM ini ikut nominal ASM atau Sales (usulan: ASM); skor judul Perbandingan KPI desktop vs HP disamakan atau tidak.
- 23 Des 09.51: user putuskan (1) insentif ASM yang dinilai KPI SALES tetap nominal ASM, (2) skor judul Perbandingan KPI HP disamakan dengan desktop (skor total). User kurang suka tabel terpisah (v1) karena terlihat menyempil. Mockup v2: doc/mockup/2026-12-23/dsm-asm-kpi-sales-v2.html, satu tabel, indikator berbeda ditulis di baris orangnya. BELUM disetujui, BELUM dikodekan, tunggu 'gas'.
- 23 Des 09.54: user setuju arah v2 (satu tabel) dan minta baris ASM dengan KPI SALES di-highlight. Mockup terakhir: doc/mockup/2026-12-23/dsm-asm-kpi-sales-v3.html (baris kuning muda + garis kiri kuning; TOTAL TIM menulis jumlah orang di bawah target REACTIVATION/ACTIVATION karena MOD/RECOVERY tidak ikut). BELUM dikodekan, tunggu 'gas'.
- 23 Des 09.55: user minta baris ASM dengan KPI SALES ditaruh paling bawah (di atas TOTAL TIM). Mockup v3 sudah diperbarui. BELUM dikodekan, tunggu 'gas'.
- 23 Des: 'gas' untuk mockup v3 → SELESAI dikodekan bersama perapihan Riwayat Akses. Belum dikirim ke Amien (hitung dari d396883). MENUNGGU keputusan user: Excel Export KPI per region + insentif ASM masih memakai set SALES untuk semua ASM.
- 23 Des 10.07: user minta panel baru SUMMARY KPI PER BRAND PER REGION untuk jabatan di atas RGM (HOS, COO, CCO, BOD, ADMIN, SUPER ADMIN). Mockup: doc/mockup/2026-12-23/dsm-summary-kpi-brand-region-v1.html. BELUM disetujui, BELUM dikodekan, tunggu 'gas'.
- 23 Des 10.09: user bilang mockup summary KPI 'cocok banget' dan minta indikator Sales DAN ASM masuk. Mockup v2: doc/mockup/2026-12-23/dsm-summary-kpi-brand-region-v2.html (semua indikator Atur KPI, SKOR KPI SALES dan SKOR KPI ASM dipisah). BELUM dikodekan, tunggu 'gas'.
- 23 Des 10.10: 'gas' untuk summary KPI v2 → SELESAI dikodekan. Belum dikirim ke Amien (hitung dari d396883, gabung dengan cara penilaian ASM dan Riwayat Akses).
- PATOKAN: Update 23 Des 10.15 sudah dikirim ke Amien (16 file, s.d. commit 69903a9). Kiriman berikutnya dihitung dari 69903a9.
- 23 Des 10.28: user bilang baris KPI SALES di Perbandingan KPI ASM kurang rapi (angka MOD/RECOVERY tidak sejajar). Mockup: doc/mockup/2026-12-23/dsm-asm-kpi-sales-v4.html (baris judul kecil INDIKATOR KPI SALES, angka lurus dengan kolom). BELUM dikodekan, tunggu 'gas'.
- 23 Des 10.30: user tidak suka judul kecil di antara RIVENJER dan ARHMAN. Mockup v5: doc/mockup/2026-12-23/dsm-asm-kpi-sales-v5.html (KPI SALES dengan indikator sama = urutan biasa + tanda; kuning di bawah hanya yang indikatornya berbeda). BELUM dikodekan, tunggu 'gas'.
- 23 Des 10.31: 'gas' untuk mockup v5 → SELESAI dikodekan. Belum dikirim ke Amien (hitung dari 69903a9).
- PATOKAN: Update 23 Des 10.33 sudah dikirim ke Amien (3 file, s.d. commit fa5c30d). Kiriman berikutnya dihitung dari fa5c30d.
- 23 Des 10.48: perbaikan MOD ASM kembar di Summary KPI (lib/api_kpi_summary.php). Belum dikirim ke Amien (hitung dari fa5c30d).
- PATOKAN: Update 23 Des 10.50 sudah dikirim ke Amien (1 file, s.d. commit 696a0b8). Kiriman berikutnya dihitung dari 696a0b8.
- 23 Des 11.43: filter Sub Region kembar di TIM dihapus, belum dikirim ke Amien (hitung dari 696a0b8). ANTREAN: audit isi layar ganda di semua role, rincian di doc/ai/AUDIT-UI-GANDA.md, dijalankan saat user memintanya (mode high). Laporan dulu, jangan koding.
- 23 Des: AUDIT ISI LAYAR GANDA SELESAI, 17 temuan (9 mengganggu, 8 rapi-rapi), termasuk Edit Target loncat. Laporan `doc/audit/2026-12-23/dsm-audit-isi-layar-ganda.pdf`, letak kode di `doc/ai/AUDIT-UI-GANDA.md`. Nomor 1, 3, 4, 5, 6 SUDAH dikoding 23 Des sore (hitung kiriman Amien dari 696a0b8). Sisanya (2, 7–17): mockup `doc/mockup/2026-12-23/dsm-audit-perbaikan-v1.html` sudah dikirim, tunggu persetujuan lalu "gas". Temuan tambahan belum dikerjakan: Cek Kesehatan tampil di ADMIN tapi `apiHealthCheck` hanya untuk Super Admin; Wilayah Tambahan dulu (28 Nov) direncanakan untuk Admin juga, sekarang disembunyikan. Keputusan yang ditunggu: insentif ASM di Excel Export KPI masih memakai set KPI SALES. `assets/tim_v2.js` (6d0fa9f) dikirim ke Amien sekalian nanti.
- 23 Des sore: nomor 2, 7, 8, 10-15, 17 SELESAI dikodekan ("gas"). Nomor 9 (tanggal SELL OUT di Beranda) PENDING kata user. Nomor 16 DIABAIKAN. Belum dikirim ke Amien, hitung dari 696a0b8 (gabung dengan 8554a3c).
- 23 Des 15.27: 28 file (s.d. 7620efc) BELUM dikirim ke Amien, ditahan user karena mau merapikan Atur KPI RGM sekalian. Mockup: doc/mockup/2026-12-23/dsm-atur-kpi-rgm-v1.html (KELOMPOK/BRAND/REGION di judul brand, tanpa geser, daftar kiri REGION/RGM/ASM). Tabel yang sama dipakai editor REGION. BELUM dikodekan, tunggu "gas".
- 23 Des sore: Atur KPI v1 SELESAI dikodekan (user "setuju"). Belum dikirim ke Amien, hitung dari 696a0b8. Sisa istilah "DA Biasa" di KPI Khusus dan KPI Telemarketing belum diubah (di luar mockup).
- PATOKAN: Update 23 Des 15.50 sudah dikirim ke Amien (29 file, s.d. commit 47da342). Kiriman berikutnya dihitung dari 47da342. Menunggu deploy, lalu cek user: Edit Target JAWA TIMUR, Excel Export KPI, KPI RGM ROBBY AGUSTINA. Nomor 9 audit masih pending.
- 23 Des 16.00: user bilang baris MOD TYPE WAJIB (dua kotak bertumpuk) di Atur KPI bikin bingung. Mockup: doc/mockup/2026-12-23/dsm-atur-kpi-mod-v2.html (satu tombol ATURAN MOD, semua baris sama tinggi). BELUM dikodekan, tunggu "gas". Hitung kiriman dari 47da342.
- 23 Des 16.03: user minta dropdown di Atur KPI ikut gaya standar DSM (kotak panah abu di kanan). Mockup terakhir = acuan: doc/mockup/2026-12-23/dsm-atur-kpi-mod-v3.html (menggantikan v2). BELUM dikodekan, tunggu "gas".
- 23 Des sore: Atur KPI v3 (aturan MOD satu baris, dropdown standar) SELESAI dikodekan. Belum dikirim ke Amien: assets/dsm.js, assets/kpi_tabel.css (hitung dari 47da342).
- PATOKAN: Update 23 Des 16.30 sudah dikirim ke Amien (2 file, s.d. commit 92bd78e). Kiriman berikutnya dihitung dari 92bd78e.
- 23 Des 16.44: RINGKASAN SKOR KPI (freeze + VACANT) selesai, belum dikirim ke Amien: assets/dsm.js, assets/kpi_tabel.css (hitung dari 92bd78e).
- 23 Des 16.47: user minta aktual Program Dealer dipecah per bulan bila periode lintas bulan, buka-tutup. Mockup: doc/mockup/2026-12-23/dsm-program-per-bulan-v1.html (+ PER BULAN dan + PER BRAND, HP di rincian dealer, Excel ikut). BELUM dikodekan, tunggu "gas". Kode: prgActual_/prgCalc1_/prgExportBook_ di lib/api_program.php, hTable/rowSheet di assets/program.js.
- 23 Des 16.52: user tanya brand per bulan juga. Mockup terakhir = acuan: doc/mockup/2026-12-23/dsm-program-per-bulan-v2.html (menggantikan v1): tiap bulan punya tombol + untuk membuka brand bulan itu. BELUM dikodekan, tunggu "gas".
- 23 Des sore: Program per bulan v2 SELESAI dikodekan, belum dikirim ke Amien. Kiriman berikutnya dihitung dari 92bd78e (gabung dengan RINGKASAN SKOR KPI).
- PATOKAN: Update 23 Des 17.00 sudah dikirim ke Amien (6 file, s.d. commit 00faccc). Kiriman berikutnya dihitung dari 00faccc. Menunggu cek user: + PER BULAN di MSIS PRIVILEGE PARTNER, RINGKASAN SKOR KPI, MOD-Q Megapad. Nomor 9 audit masih pending.
- 24 Des 09.02: user minta kolom + dropdown filter BADAN USAHA di menu Koreksi. Mockup: doc/mockup/2026-12-24/dsm-koreksi-badan-usaha-v1.html. BELUM dikodekan, tunggu "gas". Berkas: assets/tx_correction.js, assets/konsisten.css (kartu HP), lib/api_txcorr.php (filter + cari company).
- 24 Des: dicek, koreksi transaksi menempel lagi setelah upload ulang (diuji di lab: urutan diacak, nama sales berubah, baris ditambah). LEPAS bila qty/omzet/tanggal/SKU berubah, atau ID_BARIS dulu kosong lalu sekarang terisi (atau sebaliknya), karena kunci txKeys_ beda (C| vs L|). 7 koreksi September yang yatim tersimpan dengan kunci C| (tanpa ID_BARIS), jadi diduga ini penyebabnya. Usulan: pencocokan cadangan bila tepat satu baris cocok. BELUM dikerjakan, tunggu keputusan user.
- 24 Des: Koreksi badan usaha + pencocokan cadangan SELESAI dikodekan, belum dikirim ke Amien (hitung dari 00faccc). Cek setelah publikasi: 7 koreksi September di kotak kuning harus hilang bila dugaan ID_BARIS benar.
- PATOKAN: Update 24 Des 09.30 sudah dikirim ke Amien (6 file, s.d. commit 2866558). Kiriman berikutnya dihitung dari 2866558. Menunggu cek user: kotak kuning 7 koreksi September setelah data diproses ulang.

## 26 Des 2026 · Beranda WILAYAH: redesign BRAND PER REGION (SELESAI DI DEV, letak LUAR WILAYAH nomor 3)
- Mockup: doc/mockup/2026-12-26/dsm-brand-per-region-v1.html. A TABEL PERINGKAT (rekomendasi), B KARTU PADAT, C FOKUS KEKURANGAN. Kode sekarang: v6ExecDraw, panel v6xbpbpanel di assets/dsm.js.
- Bro Ary pilih A. v2: doc/mockup/2026-12-26/dsm-brand-per-region-v2.html, batang tebal gaya RSM dan kelompok kolom VS BULAN LALU (LMTD, SELISIH, GROWTH).
- v3: doc/mockup/2026-12-26/dsm-brand-per-region-v3.html. SELL THRU dan MOD pakai target seperti v2. NOO, SELL OUT, OMZET tanpa target: garis batang = LMTD, tabel AKTUAL, KONTRIBUSI, PROYEKSI, HARI INI, LMTD, SELISIH, GROWTH (NOO tanpa GROWTH), urut selisih turun terdalam. SELL OUT memakai soCut/soRun yang sudah ada di dev.
- v4: doc/mockup/2026-12-26/dsm-brand-per-region-v4.html. Indikator tanpa target tidak memakai batang isi lagi; di desktop kolom SELISIH diberi grafik naik turun dari garis tengah (pilihan ANGKA SAJA juga ada, belum dipilih Bro Ary). HP angka saja.
- v5: doc/mockup/2026-12-26/dsm-brand-per-region-v5.html. Grafik naik turun ditolak. Baris diberi warna lembut per pulau (JAWA, SUMATERA, KALIMANTAN, SULAWESI) + URUTAN PER PULAU | SEMUA REGION. Growth tanpa target: opsi A angka bersih (rekomendasi), B sel berwarna, C dua batang. Rincian HP baru (ritme per hari, vs bulan lalu, per brand). HP: indikator jadi tab, brand jadi kotak 4 kolom.
- v6: doc/mockup/2026-12-26/dsm-brand-per-region-v6.html. Keputusan Bro Ary: growth desktop sel berwarna (semua indikator), HP angka bersih. Tambahan usulan: Admin > Wilayah > WARNA REGION (kelompok, 8 warna lembut siap pakai, region ke kelompok), bawaan ditebak dari nama region, region baru tak dikenal = tanpa warna.
- v6 diperbarui: kolom harian pindah ke samping AKTUAL dengan judul bertanggal (AKTUAL 23 DES), ikut tanggal data terakhir indikator itu (SELL OUT ikut tanggal data SO). Istilah HARI INI / HARI TERAKHIR tidak dipakai di panel ini.
- v6 diperbarui lagi: pilihan URUTAN (PER PULAU | SEMUA REGION) tidak ada di Beranda, hanya di Admin (panel WARNA DAN URUTAN REGION, bawaan PER PULAU).
- v6 diperbarui: panel WARNA DAN URUTAN REGION ditaruh di Admin > Sistem (bukan Wilayah). Penjualan luar wilayah (SELL THRU saja): desktop tulisan kecil "N luar" di bawah AKTUAL membuka popup, HP tombol DIJUAL SALES LUAR WILAYAH di rincian region. Isi popup sama dengan keep_seller.js sekarang (sales, wilayah utama, unit, dealer, tanda LUAR WILAYAH / WILAYAH TAMBAHAN).
- v7 (yang berlaku): doc/mockup/2026-12-26/dsm-brand-per-region-v7.html = v6 + tiga letak LUAR WILAYAH di desktop: 1 kolom sendiri, 2 samping nama, 3 baris di bawah tabel (rekomendasi). Letak di bawah angka AKTUAL ditolak Bro Ary.

## 26 Des 2026 · Beranda RINGKASAN: redesign (SELESAI DI DEV, belum dikirim ke Amien, hitung dari 9cef72a)
- Mockup: doc/mockup/2026-12-26/dsm-beranda-ringkasan-v1.html. Donat dan kartu SELL THRU digabung jadi satu ringkasan, 4 kartu indikator lain, PENCAPAIAN PER BRAND tabel (rekomendasi) atau kartu, isi grafik proyeksi tidak diubah.
- v2: doc/mockup/2026-12-26/dsm-beranda-ringkasan-v2.html. Klik brand membuka rincian di bawah barisnya seperti sekarang (rata-rata dan butuh per hari, SELL THRU | MOD per region, tiga proyeksi terendah ditandai).
- v3 (yang berlaku): doc/mockup/2026-12-26/dsm-beranda-ringkasan-v3.html. Bro Ary pilih brand TABEL. Keterangan PENCAPAIAN PER BRAND = "Nasional · klik brand untuk lebih detail". Grafik proyeksi berdampingan dengan KONTRIBUSI PER BRAND (batang + garis porsi target = rekomendasi, atau donat). Keputusan Bro Ary: kontribusi pakai BATANG, tampilan untuk SEMUA jabatan, tabel brand di HP memuat AKTUAL hari terakhir (bertanggal) untuk SELL THRU dan MOD.

## 26 Des 2026 · Download data dealer (Admin) ada yang tidak kebawa: MENUNGGU CONTOH KODE
- Tombol mengeluarkan semua baris Master_Customer. Dugaan: dealer belum ada di master, dicari pakai kode induk/kode toko, atau file lama yang terbuka. Export Daftar Dealer (jalur lain) sudah diperbaiki.

## 26 Des 2026 · Menu DEALER: bagian atas (SELESAI DI DEV, mockup v3, belum dikirim ke Amien, hitung dari 9cef72a)
- Mockup: doc/mockup/2026-12-26/dsm-dealer-menu-v1.html (desktop + HP). Brand jadi tab di judul biru dan menggantikan filter Brand; status jadi baris batang (sudah order dari total) dengan BELUM ORDER; RGM dan STATUS ORDER pindah (FILTER LAIN / klik status); tabel KODE, NAMA DEALER terpisah; kolom brand A kotak status (rekomendasi) atau B batang potensi; HP kartu diganti tabel, ketuk membuka rincian per brand.
- v2 (yang berlaku): doc/mockup/2026-12-26/dsm-dealer-menu-v2.html. Bro Ary hanya mau bagian atas yang diubah (tab brand di judul biru, STATUS DEALER, BULAN INI); Daftar Dealer tetap. HP: status tetap KARTU, dirapikan jadi 6 kartu sama besar (kartu keenam TUTUP) dengan SUDAH ORDER | BELUM ORDER yang bisa diketuk. Tunggu "gas".
- v3 (yang berlaku): doc/mockup/2026-12-26/dsm-dealer-menu-v3.html. SELL OUT dibuang dari BULAN INI (desktop dan HP). HP: BULAN INI satu baris 3 kartu, kartu status dipadatkan, label ditulis lengkap SUDAH ORDER dan BELUM ORDER (jangan disingkat). Tunggu "gas".

## 26 Des 2026 · Kode toko dobel (BT09710): tunggu keputusan Bro Ary
- Usulan tombol RAPIKAN KODE DOBEL (gabungkan baris yang KODE_DEALER dan induknya sama, isi kolom kosong dari baris kembarnya, ada cadangan). HAPUS di Cari & edit dealer menghapus SEMUA baris dengan kode itu, jangan dipakai untuk kasus ini. Belum dikoding.

## PATOKAN AMIEN: Update 26 Des 13.40 = commit 61728e4 (25 file)
- Kiriman berikutnya dihitung dari 61728e4. Beranda RINGKASAN, BRAND PER REGION, menu Dealer bagian atas, Early Warning, cek kode dobel, dan perbaikan pilih foto sudah termasuk.
- Menunggu Bro Ary: hasil cek setelah deploy, baris foto yang tidak bisa diganti, contoh kode dealer yang tidak kebawa download, keputusan tombol RAPIKAN KODE DOBEL.

## 26 Des 2026 · Beranda: halaman rincian region (SUDAH DIKODING, disetujui 26 Des dengan garis growth di TREN tetap ada)
- Mockup: doc/mockup/2026-12-26/dsm-rincian-region-v1.html (desktop + HP). Donat diganti ringkasan seperti RINGKASAN; heatmap dan kartu SUB REGION digabung jadi satu panel PER SUB REGION (TABEL | HEATMAP BRAND); proyeksi berdampingan dengan PENYEBAB UTAMA; TREN BULANAN tanpa garis growth, berdampingan dengan KALENDER; blok DESEMBER MTD di bawah tren dibuang karena sama dengan ringkasan atas.
- Baris LAINNYA di tabel: target 259 dan LMTD 3.358 JABODETABEK tidak ada di kartu sub region. Cek sumbernya saat koding.
- Yang sudah dikoding hari ini dan belum dikirim (hitung dari 61728e4): assets/beranda_ringkas.js/.css, assets/brand_region.js/.css, assets/region_rinci.js/.css (baru), assets/dsm.js, index.php, lib/api_exec.php, panduan-content.js.

## 26 Des 2026 · Beranda tab AKSI (mockup v1) dan TIM & KPI (mockup v3): SUDAH DIKODING, sudah dikirim ke Amien (Update 26 Des 14.55)
- Mockup: doc/mockup/2026-12-26/dsm-aksi-v1.html (desktop + HP, nasional + ASM). KOMITMEN tidak diubah. Aturan prioritas dan ambangnya tetap.
- Baru: rincian angka per prioritas dengan tombol ke halaman terkait, NOO per region, tiga daftar dealer jadi satu panel bertab.
- Bug yang ditemukan: DEALER PERLU DIKUNJUNGI di akun ASM bisa menampilkan NIK sebagai nama kelompok (dealer milik sales di luar tim ASM). Bereskan saat koding.

## 26 Des 2026 · Popup dealer HP dan desktop v2: SUDAH DIKODING, sudah dikirim ke Amien (Update 26 Des 14.55)
- Mockup: doc/mockup/2026-12-26/dsm-popup-dealer-hp-v1.html (HP) dan dsm-popup-dealer-desktop-v1.html (desktop, hanya lima kartu jadi satu baris). Semua isi tab lama tetap ada; alamat dan telepon pindah ke KONTAK; TANDAI/AJUKAN DEALER TUTUP selalu terlihat (HP: baris bawah, desktop: kanan atas), permintaan Bro Ary.
- Pilihan lain untuk desktop: dsm-popup-dealer-desktop-v2.html (redesign total, PIC dan status masuk tabel PER BRAND, HISTORI dan KONTAK di RINGKASAN). Bro Ary COCOK dengan v2; sudah gas 26 Des.
- Isi tab STATUS popup dealer TIDAK diubah (desktop dan HP), permintaan Bro Ary 26 Des. Tab lain mengikuti mockup.
