# DSM AI CHANGELOG

Records meaningful changes performed with AI assistance.

This is not a replacement for Git commit history.

---

## 2 Jan 2027 (sore) · EXPORT KPI: KPI RGM, KPI TELEMARKETING, diminta per bagian
- Popup EXPORT KPI: centang KPI RGM dan KPI TELEMARKETING; KPI DETAIL & RANKING bisa dilepas (INSENTIF ikut lepas). Mockup dsm-export-kpi-rgm-telemarketing-v1, rincian per orang tertutup saat dibuka (outline Excel).
- `apiKPIExportData` dengan `selection.bagian` (KEPALA, REGION, RANK, ORANG, MINE, TEAM) lewat `kpiExportBagian_`; VALIDASI bisa dilanjutkan dengan `from`/`next`. Tanpa `bagian` = cara lama. Browser: `kxAmbil` di dsm.js, sheet `kxOrangSheet`.
- Hak: RGM = Admin (region tugas), Super Admin, HOS ke atas; Telemarketing = `tmCanViewPerson_`.
- Bug: skor RGM di KPI LENGKAP dari akun Admin terlalu kecil bila RGM memegang region di luar tugas Admin (target penuh, aktual sebagian). Kini penuh, sama dengan panel KPI RGM. VALIDASI KPI RGM dari akun Admin masih hanya memuat dealer region tugasnya.

## 2 Jan 2027 (sore) · KPI LENGKAP tidak timeout lagi
- `apiKpiExport($token,$period,$part)`: diminta per potongan orang (`from`/`to`), berhenti sendiri setelah 12 detik dan mengembalikan `next`. Tanpa `$part` = cara lama. Batas memori tidak diturunkan lagi ke 1024M.
- Telemarketing dihitung paling akhir (hitungannya mengosongkan memo). Validasi memakai baris milik orang itu saja (`$ctx['rows']`), tidak memindai semua transaksi sebulan per indikator.
- `assets/kpi_export.js`: 2 permintaan bersamaan, kabar "Menghitung KPI x dari y orang", potongan gagal dibagi dua dan dicoba lagi (maks 6), berhenti bila data berganti di tengah proses.
- Uji lab: isi sama persis dengan cara lama (data asli lab dan data yang diperbesar).

## 2027-01-02 · TREN: grafik kembali ke yang lama, tombol brand HP
- Permintaan user 13.29: grafik TREN BULANAN kembali memakai `v6XHist` + kotak rincian `v7Trend` (dibuka lewat `window.dsmTren`). Pola hari dan kalender tetap versi baru. Huruf grafik dibesarkan di laptop karena panelnya lebih sempit.
- Tombol brand di HP: 4 kolom (sama seperti WILAYAH). Dulu satu baris yang tombolnya ikut menyusut, sehingga 7 brand terpotong; lab hanya punya 6 brand.

## 2027-01-02 · TREN Beranda, Menu per Jabatan, Program untuk Sales dan Telemarketing, urutan 3 kolom
- TREN: `assets/beranda_tren.js/.css` (mockup dsm-beranda-tren-v1 susunan A) untuk semua jabatan; dipanggil `v6ExecDraw0` dan `beranda_low.js`. Angka dari `v6XHist` (data-rows), `v6XPola` (baru, dipecah dari `v6XTren`). Satu pilihan brand `V6X.calB`; tidak lagi ikut pilihan brand tab WILAYAH.
- Menu per Jabatan: `lib/api_menu_jabatan.php` (prop MENU_JABATAN, hanya Super Admin), `assets/menu_jabatan.js/.css`, `user.menuHide` di apiBootstrap. `tmMenuDasar` = batas jabatan, `tmMenuAllowed` = dikurangi yang dimatikan. Menu bawah HP: `dsmNavIsi`/`navBawah`. Bawaan: Program mati untuk SALES, nyala untuk TELEMARKETING.
- Program: cakupan SALES/TELEMARKETING per dealer-brand (`prgPair_`, `prgOpen_`). Target yang memuat brand orang lain tidak dikirim angkanya, hanya persen; dasar hadiahnya juga. `tmBeginRequest_` melewatkan apiProgramList/Detail tanpa snapshot terbatas karena persen dihitung dari semua brand.
- Riwayat Akses: sampai 3 urutan (`so` = [[kolom, arah]]), baris URUTAN, Shift + klik.

## 2027-01-02 · Mengurutkan kolom ikut memindahkan baris judul kelompok
- Riwayat Akses (Admin dan TIM › AKSES TIM): urutan kolom kini di dalam tiap RGM (`so`, `NS`, `srt` di `aksesMount`), bertahan saat RGM dibuka/ditutup atau filter diganti, dan dipakai juga oleh gambar dan Excel. Tanggal dan durasi diurutkan dari nilainya, bukan tulisannya. Ringkasan di baris RGM tidak lagi terpotong di kanan.
- `sortDomTable` (pengurut umum): bila baris pertama selebar tabel, isi diurutkan di dalam tiap kelompok (mis. Akun Pengguna); baris selebar tabel lainnya dianggap rincian dan ikut baris di atasnya.

## 2027-01-02 · Animasi memuat menimpa logo di desktop
- `assets/splash.js`: jarak tulisan dari logo dulu dibatasi 118px (ukuran HP), padahal logo desktop jauh lebih besar. Kini mengikuti ukuran logo; kotak dan tulisan ikut membesar di layar lebar, menghilang lebih cepat saat logo membesar keluar. Diukur di 10 ukuran layar (360 sampai 2560).

## 2027-01-02 · Animasi memuat saat masuk dan ikon aplikasi biru
- `assets/splash.js`: bila data belum siap setelah 1,6 dtk, splash lanjut menjadi layar memuat (tahap mengikuti proses asli) sampai isi halaman dan ilustrasi Beranda lengkap. Kalimat penjelas setelah 7 dtk, COBA LAGI setelah 30 dtk (MASUK SAJA ikut tampil bila halaman sudah terbuka). Selain Beranda, paling lama 8 dtk setelah halaman terbuka. Sesi yang sama dimuat ulang: hanya bila lebih dari 1 dtk.
- `window.dsmSplashMuat()` dipakai setelah login, kode authenticator, dan ganti PIN (`dsm.js`).
- Yang dihitung "sedang memuat" hanya `.v6load` yang terlihat di layar; panel Admin yang tertutup selalu punya `.v6load` dan pernah membuat layar memuat tidak selesai.
- Ikon: 5 file PNG kini berlatar penuh #0B5CAD (dulu transparan, Android mengisinya hitam/putih); alamat ikon di manifest diberi `?v=20270102` karena Chrome hanya memeriksa ulang ikon bila alamatnya berubah. Lencana notifikasi memakai `assets/badge-96.png` (putih transparan).

## 2027-01-02 · Perbaikan dari video user 10.42 (HP, sesaat setelah pemasangan)
- Cache server memuat versi kode, jadi tiap pemasangan membuang semua hasil hitungan. `warmDeployKick_/Run_` (`lib/warm.php`, dipanggil `api.php` dan `tools/publish_worker.php`): sekali per versi, mulai 90 dtk setelah file PHP terakhir berubah, di belakang, maks 240 dtk lewat web / 480 dtk lewat cron.
- Kilasan susunan lama Beranda: `v6ExecDraw` kini menggambar + merapikan (`dsmBerandaRapi`, `dsmHeroBuild`) dalam satu langkah, dan menunggu aksi.js dkk.
- Pindah tab Beranda melempar halaman 291px (scrollTo di index.php) -> hanya bila sudah digulir melewati baris tab. Baris tab tidak lagi hilang sesaat.
- Halaman bisa tergeser ke samping sampai kosong saat pindah tab: `hp_app.css` (clip, overscroll-x).
- KPI/PERINGKAT Telemarketing: tab SALES | TELEMARKETING tetap ada selama memuat, tulisan memuat tidak menumpuk kerangka. Kerangka TRANSAKSI menandai tab yang benar. Urutan panel KPI tidak berubah setelah memuat. Angka kartu bergerak sekali saja per nilai.

## 2027-01-02 · Halaman akun Telemarketing baru (mockup dsm-telemarketing-beranda-kpi-v1)
- Baru `assets/telemarketing/tm_saya.js/.css`: BERANDA, KPI, PERINGKAT untuk akun TELEMARKETING (jabatan lain memakai fungsi lama), form CATAT FU baru, daftar order HP ringkas + TOTAL (dipakai semua jabatan yang membuka FORM ORDER di HP).
- Setelah CATAT FU, status dealer dihitung di layar dengan aturan yang sama dengan apiTMActivity (`catat`), halaman tidak dimuat ulang. Bila aturan status di server berubah, ubah juga di sini.
- `apiTMActivity` menambah `result` (hasil FU terakhir). `hp_app.js`: `window.dsmTabIsi` memberi isi tab tujuan saat digeser, tanpa kerangka.
- Selisih dari mockup: filter STATUS FU dipertahankan (untuk LAMA TIDAK FU), metode KUNJUNGAN/LAINNYA dipertahankan, ada TANGGAL LAIN dan BUKA DETAIL DEALER, judul KPI/PERINGKAT memakai panel judul DSM yang biasa.

## 2027-01-02 · Dua tulisan yang salah untuk Telemarketing
- BRAND: "174 sales" menjadi "174 dealer penugasan" (`brand_ringkasan.js`). PERINGKAT: keterangan judul tidak lagi menyebut Sales dan ASM saja (`page_header.js`).

## 2027-01-02 · Kecepatan: minta bersamaan, pemanas lebih lengkap, setelan server
- `assets/dsm.js` `DINI`: apiDashboard + apiExec dikirim bersamaan dengan apiBootstrap saat DSM dibuka, memakai periode + cakupan dari buka sebelumnya (localStorage `dsm-dini`, tanpa token dan tanpa data). Tidak cocok = dibuang, jalur biasa. Dilewati saat Demo dan saat simpanan HP dipakai (rasa_app.js sudah paralel). Dihapus di storeToken dan logout. Lab, jeda 0,6 dtk per permintaan: 2,4 -> 1,2 dtk sampai Beranda tampil (HP dan desktop).
- `lib/warm.php`: dari 4 menjadi 12 fungsi; urutan Beranda + DOS, KPI, lalu menu lain (`DSM_WARM_ORDER`), maks 600 kombinasi, batas waktu lama tetap. `apiWeeklySales` kini masuk `DSM_CACHEABLE`. Uji: 26 kombinasi berhasil, 8 yang punya pembanding sama persis dengan jawaban asli, tidak ada sesi tersisa.
- `opcacheInfo_()` (rescache.php) lewat apiAdmin khusus Super Admin; `v7Server` di Alat Ukur Performa: OPcache, HTTP/2, kompresi.
- `tab_panel.js`: ukur baris tab HP sekali per gambar; `enhanceFilterToolbars` melewati yang sudah ditandai.

## 2027-01-02 · Splash baru + serasa aplikasi (enam butir)
- Mockup `doc/mockup/2027-01-02/` (dsm-splash-v2, dsm-rasa-aplikasi-v1), gas 2 Jan 07.51.
- `assets/splash.js` (baru, hasil `tools/splash/jadi.py`): dimuat di awal body, menggantikan `v6Splash` di dsm.js dan CSS `#v6splash`. Logo terbang ke logo kepala yang benar-benar tampil; menunggu data paling lama 5 detik; ketuk = lewati.
- `assets/rasa_app.js/.css` (baru), khusus HP: jawaban RPC baca-saja (daftar `BACA`) disimpan di IndexedDB `dsm-rasa`. Kunci = `dsm-rasa-gen` + token + fungsi + argumen. `bersih()` dipanggil di storeToken, logout, idnReload, ganti token di tab lain, dan mulai Demo. Demo tidak pernah disimpan. Maks 60 jawaban / 40 MB / 3 hari. RPC baca baru yang perlu tampil tanpa sinyal: tambahkan di `BACA`. JANGAN masukkan fungsi simpan, Admin, atau export.
- Sambungan di dsm.js: `rpc`, `rpc0`, `terapReport` (dipisah dari `refresh`), pembuka sesi. Dibuka tanpa sinyal tidak lagi mengeluarkan akun.
- `sw.js` v16: aset versi otomatis dari simpanan dulu; `index.php` dari server bila di bawah 0,7 detik, selain itu dari simpanan lalu pita "Ada pembaruan DSM". Didaftarkan dengan alamat tetap `sw.js` (bukan `?v=`). Klaim, generator, DOS tetap ambil server dulu. `api.php` tidak pernah lewat sini.
- Warna luncur dan bilah atas #0B5CAD. Ajakan pasang (NANTI = 7 hari). Angka di ikon dari popup notifikasi yang belum dibaca. Respons sentuhan memakai properti `scale`.
- Uji lab (CPU 4x lebih lambat, latensi 0,6 detik per permintaan, tanpa splash): buka ulang sampai Beranda tampil 15,2 menjadi 2,7 detik. Diuji: HOS, ASM, SALES, TM, ADMIN, SA, demo, sesi dicabut, ganti akun, periode baru, tanpa koneksi. API angka di ikon membuat Chromium headless crash walau di halaman kosong; itu bug browser uji.

## 2027-01-02 · Muat seperlunya
- `assets/tunda.js` (baru) + daftar `$tunda` di `index.php`: kelompok admin, panduan, program, pdf diambil saat menunya dibuka (`render()` menunggu `dsmTunda.halaman(PAGE)`), lalu diunduh diam-diam 6 detik setelah DSM tampil untuk menu yang dimiliki. Di luar halaman itu pakai `await dsmPerlu('pdf')`.
- CSS Admin ditandai `<link data-tunda data-href>` di tempat aslinya supaya urutan gaya tetap. File khusus Admin dikeluarkan dari daftar di `searchable.js`. `keep_seller.js` tetap dimuat dari awal karena menangani klik di halaman lain.
- Lab, CPU 4x lebih lambat, file sudah tersimpan: nilai tengah buka aplikasi Sales 2,31 menjadi 1,91 dtk, Super Admin 2,27 menjadi 1,65 dtk; kode yang dibaca 4.150 menjadi 3.365 KB. Panel Admin dibandingkan sampai gaya elemen: sama.

## 2027-01-01 · HP rasa aplikasi + tombol kembali
- `dsmTr` (`assets/dsm.js`): di HP kerangka/simpanan tampil dulu, `render()` setelahnya. Halaman yang ditinggalkan disimpan (maks 4, hanya selama REPORT sama, ADMIN tidak) lengkap dengan posisi gulir. Menu lain bisa diketuk saat masih memuat (`dsmTr.no`). `kerangka_hp.js` sekarang untuk semua menu.
- `assets/hp_app.js/.css` (baru): riwayat browser HP = daftar menu `S`, entri `dsmI` 0..n, entri -1 = pintu keluar; lapisan terbuka ditutup lalu `history.forward`. Panel baru yang perlu ikut: tambahkan di daftar `LAP`. Desktop: satu entri `dsmP` per menu.
- Usap tab: klik tab dicegat di HP, tampilan pengganti (`.hpTb`) digeser dulu baru tab asli diklik. Mati di ADMIN, DSM AI, saat baris tab tidak kelihatan, dan bila mulai dari kotak yang lebih lebar dari layar.
- Uji lab CPU 4x lebih lambat + latensi 0,6 dtk: halaman mulai bergerak 0,16 sampai 0,28 dtk (sebelumnya 0,55 sampai 1,7 dtk).

## 2026-12-31 · KPI Telemarketing: IKUT SALES sesuai CAKUPAN
- `tmSalesTarget_` (`lib/api_telemarketing.php`): target = jumlah target Sales per kelompok REGION x BRAND di `scope.groups`; mengembalikan alasan bila tidak bisa, Sales yang belum punya target, dan rincian. Dulu hanya untuk penugasan satu kelompok penuh.
- Penanda baru `ikutCakupan`. `inherit` tetap dipakai hanya untuk penugasan satu kelompok penuh, karena bawaannya menyala diam-diam di indikator yang ditargetkan manual.
- SALIN KE TELEMARKETING LAIN tanpa target: penanda ikut milik tujuan dipertahankan, supaya target manual tujuan tidak tertimpa.

## 2026-12-31 · Export status per dealer, KPI Telemarketing gaya Sales, sumber Otomatis + Manual
- `apiDealerStatusExport(..., $per='DEALER')` + `dsPerDealer_` (`lib/api_analisa.php`): status dari kunci `total`, brand per bulan jendela, bulan berjalan. Brand milik sales di luar cakupan pembuka hanya disebut namanya. PER BRAND tidak berubah. Popup `v6StatusDlOpen`, file `v6StatusXlsx(d,'D')`.
- `tmRankBoard` (`tm_update.js`): satu tabel `kcA` per kumpulan brand indikator utama, RINGKASAN di atas, INDIKATOR TAMBAHAN terpisah. `apiTMRank` mengirim scoreMain, scoreExtra, point.
- Bug: kolom peringkat dikunci oleh nama indikator, jadi dua indikator bernama sama pada satu orang saling menimpa di tabel (skor tidak terpengaruh). Sekarang `tmRankKey_` (aturan hitung, kembar diberi akhiran).
- Indikator `source` = BOTH: aktual = otomatis + `actual` manual (kosong = 0); tampil sebagai actualAuto/actualManual.

## 2026-12-31 · Upload Regional: pratinjau perubahan lengkap
- Mockup dsm-upload-pratinjau-v1 (gas 31 Des 12.09, brand dulu baru region). Server: `importDiff_` di `lib/api_import.php` menambah `diff` (matrix brand x region, dates, changes maks. 500 terbesar) ke hasil PERIKSA FILE ST dan SO. Aturan pemeriksaan, `controls`, dan publikasi tidak berubah.
- Tampilan baru `assets/upload_pratinjau.js/.css`; tabel lama tetap dipakai bila `diff` tidak ada. Mode beberapa bulan mendapat tab PER BULAN. SELL OUT tanpa kolom AMOUNT.
- Tanggal lama = tidak melewati cutoff region sebelumnya DAN tanggal data terakhir brand itu. Perbandingan per tanggal + dealer induk + brand + type; pindah region tidak dianggap berubah. Perubahan nama sales saja tidak ditampilkan.
- Uji lab: 1 susulan, 1 hilang, 1 qty berubah, 1 amount berubah, 30 baris baru, semuanya terbaca tepat; file sama persis; SELL OUT; HP 488. Belum: file asli 20 ribu baris, mode beberapa bulan.

## 2026-12-30 · KPI Telemarketing: BRAND bisa diceklis beberapa
- Kolom BRAND jadi kotak ceklis (`pilihBrand` di `tm_update.js`). Beberapa brand tersimpan sebagai brand ALL + kelompok penugasan brand itu (server tidak berubah); `banyak(r)` membaca balik daftar brand. Brand yang belum ada di Penugasan bulan itu tidak bisa digabung. CAKUPAN mengikuti brand yang dicentang (SEMUA REGION = semua region brand itu).
- Uji lab: ITEL 43 + TECNO 27 = 70; ITEL 43 + VILLAON 90 = 133; tersimpan dan terbuka lagi sama.

## 2026-12-30 · CAKUPAN KPI Telemarketing per kelompok penugasan
- Mockup dsm-telemarketing-kelompok-v1 (gas 30 Des 15.23). scopeMode baru `GROUPS` + `scopeGroups` ['REGION|BRAND'] per indikator; `tmScopeGroups_`, `tmGroupPairs_` di `lib/api_telemarketing.php`. Bawaan tetap SEMUA PENUGASAN, KPI lama tidak berubah.
- Kolom CAKUPAN pindah ke samping BRAND; SEMUA DEALER SALES dan DEALER TERTENTU tetap ada di kotak yang sama. Baris kuning bila tambahan dan utama berindikator sama menghitung kelompok yang sama, tombol KELUARKAN DARI KPI UTAMA (berlaku ke semua indikator utama).
- Server menolak kelompok yang tidak ada di penugasan bulan itu. SALIN KPI: kelompok milik orang tujuan dipertahankan, kelompok sumber hanya ikut bila orang tujuan punya kelompok itu. Rincian validasi tetap disaring sesuai hak lihat.
- Region kelompok dibaca dari pemegang dealer-brand pada akhir periode (`tmPairGroup_`), bukan sales saat penugasan disimpan; sales resign/VACANT/mutasi tidak menggeser kelompok (uji: 27 pasangan sales lama pindah region, angka tetap).
- Indikator tambahan lebih dari satu brand: BRAND ALL + centang kelompoknya; nama otomatis menyebut brand dan region (`tmKelompokNama`), mis. SELL THRU MOTOROLA JABODETABEK + MOTOPAD JAWA BARAT.
- Uji lab: SELL THRU 299 dikurangi kelompok 34 = 265, MOD 54 jadi 47, skor layar = server (95,3).

## 2026-12-30 · ATUR KPI Telemarketing: dropdown tertimpa + ATURAN MOD sama dengan Sales
- Daftar pilihan INDIKATOR tertimpa kolom menempel di baris bawahnya. Aturan umum di `assets/dropdown_std.css`: sel yang dropdown-nya terbuka selalu di atas (berlaku untuk semua tabel).
- Kolom baru ATURAN MOD memakai kotak `v6KModPop` yang sama dengan Sales (argumen ke-4 = daftar type). MINIMAL UNIT jadi kolom sendiri. Data tetap: variant BASIC/DAQ/IOT, requirements, minQty, perProm.
- Uji lab 1366 dan HP 488: semua pilihan terlihat; TYPE WAJIB minimal 7 = 1 dealer, minimal 3 = 10 dealer, tersimpan dan terbuka lagi sama.

## 2026-12-30 · Target Telemarketing di EDIT TARGET + export DAFTAR DEALER jadi data dealer
- EDIT TARGET punya tab SALES | TELEMARKETING. Baru: `lib/api_tm_target.php` (apiTMTargetGet/Save/Export/ImportCheck), `assets/telemarketing/tm_target.js`. Permintaan terakhir user (menggantikan tabel di mockup v3): tabel sama persis dengan target Sales, jadi memakai kelas `v6tTable` dan gaya `:is(#v6tBox,#ttBox)`. Satu kolom satu kotak; indikator manual punya kolom AKTUAL; indikator tambahan bertanda TAMBAHAN.
- Data tetap di `_tm_kpi` (tidak ada migrasi). Simpan memakai nomor revisi per orang, semua diperiksa dulu baru ditulis; aktual manual tercatat di `_tm_kpi_actual_log`.
- ATUR KPI Telemarketing: TARGET dan AKTUAL manual hanya tampil, tombol ISI TARGET DI EDIT TARGET. Ganti indikator/brand mengosongkan targetnya.
- `apiTMKpiCopy`: bawaan hanya KPI utama, tambahan milik tujuan tidak pernah dihapus, target tujuan untuk indikator yang sama tetap; argumen baru `withExtra`. `tmIndKey_` = kunci indikator yang sama antar orang/bulan.
- DAFTAR DEALER (`apiExportDealerExcel`, `downloadDealerExcelXlsx`): kelompok IDENTITAS, KONTAK (opsional), WILAYAH, KONDISI DEALER, TOTAL. Sales/ASM/region = pemilik dealer. SERTAKAN KONTAK hanya Admin (region miliknya) & Super Admin, ditolak server untuk jabatan lain, tercatat di audit.
- Bug lama dibetulkan: baris SIMPAN di HP tersembunyi di balik tombol FILTER (termasuk target Sales); sel kuning/biru di tabel target tertimpa gaya kotak isian.
- Uji lab: 5 Telemarketing contoh, desktop 1366 & HP 488, skor layar ATUR KPI = server, import/tempel/salin bulan/bentrok revisi/hak akses; DAFTAR DEALER 290 dealer cocok dengan DEALER PERFORM. Belum: data server, Excel asli, HP asli.

## 2026-12-30 · Export DEALER PERFORM: kolom STATUS DEALER selalu AKTIF (bug)
- `downloadDealerHistoryXlsx` (`assets/dsm.js`) menulis 'AKTIF' untuk semua dealer yang tidak tutup; status dari server sudah benar tapi tidak dipakai. Sekarang TUTUP atau status asli bulan akhir (ACTIVE/PASSIVE/IDLE/INACTIVE/PROSPECT/NOO), sama dengan DAFTAR DEALER (lab: 290 dealer cocok semua).
- Kartu DAFTAR DEALER di EXPORT DATA (`assets/export_hub.js`): keterangan "ST per bulan" salah, isinya total per brand. Versi aset di `searchable.js` naik.
- Belum diubah: DAFTAR DEALER memakai sales yang BERJUALAN di periode, DEALER PERFORM memakai PEMILIK dealer (9 dari 290 beda di lab). Menunggu keputusan Bro Ary, juga usulan isi DAFTAR DEALER.

## 30 Des 2026 · Brand TREN: batang bertumpuk, fokus satu type, arsir bulan kosong
- Mockup dsm-brand-tren-10type-v2 dan dsm-brand-tren-arsir-v1 (gas 30 Des 13.28). `assets/brand_ringkasan.js/.css`: LIHAT PER BRAND/TYPE/VARIAN = batang bertumpuk (10 warna + LAINNYA) menggantikan garis; warna sama di batang, pie, daftar, tabel. Klik satu type di mana saja (termasuk pie di mode TOTAL) = batang type itu dengan skala sendiri, garis tren, angka, GROWTH per bulan, tombol SEMUA TYPE. Pilihan garis maksimal 6 dihapus.
- Tabel: arsir abu = belum ada penjualan dalam 12 bulan yang ditarik; arsir merah + 0 = sebelumnya ada (bulan berjalan hanya bila tanggal yang sama bulan lalu ada penjualan, atau bulan lalu sudah 0); BARU di GROWTH.
- Uji lab dengan 14 type buatan dan data lab: 1366, 1905, 390; SA, ASM, Sales; tidak loncat, tanpa galat. Belum dicek di data server.

## 30 Des 2026 · Brand RINGKASAN: kartu di panel SELL THRU, proyeksi lebih tinggi, KONTRIBUSI pie 3D
- Mockup dsm-brand-ringkasan-v3 (gas 30 Des 11.23). MOD, NOO, SELL OUT, OMZET masuk panel SELL THRU; OMZET AKSESORI satu baris. PROYEKSI digambar setinggi panel di sebelahnya (`v6CumPanel(r, uk)`, uk = ukuran; Beranda tidak berubah), label aktual dan proyeksi tidak bertumpuk. TREN 2/3 + KONTRIBUSI 1/3 (pie 3D SVG + daftar: 10 warna, sisanya abu-abu; ikut NILAI, LIHAT PER, saringan, bulan). HP: pie di atas daftar.
- Uji lab: 1905, 1366, 390; SA, ASM, Sales; tinggi sejajar, tidak loncat, porsi berjumlah 100%, layar penuh. Belum dicek di data server.

## 30 Des 2026 · Huruf grafik TREN Brand ikut membesar di layar lebar
- Grafik di `assets/brand_ringkasan.js` digambar untuk lebar 1.290px lalu diregangkan. Sekarang digambar sesuai lebar panel (skala 1:1), tinggi 250 sampai 330px, dan digambar ulang bila jendela diubah. Uji lab 1905, 1500, 1366, 390.

## 30 Des 2026 · Peta 3D berputar otomatis
- Bawaan PUTAR OTOMATIS = goyang pelan kanan-kiri (sekitar 11 derajat, satu bolak-balik 28 detik), sekarang juga jalan bila animasi Windows dimatikan (dulu diam). Putaran penuh ditolak user (terlalu ekstrem). Berhenti saat region dipilih, TUR, atau 3,5 detik setelah digeser. Pilihan mematikan diingat per perangkat (dsm-peta-putar). Label dari samping/belakang disusun lajur kiri-kanan supaya garis tidak bersilangan.

## 30 Des 2026 · Brand › RINGKASAN baru + TREN per type dan varian
- Mockup dsm-brand-ringkasan-v1 (gas 30 Des 10.40). `lib/api_brand_tren.php` (apiBrandTren: 12 bulan ST, SO, OMZET + pembandingnya per brand/type/varian; di-cache; boleh untuk Telemarketing) dan `assets/brand_ringkasan.js/.css`. PROYEKSI tetap v6CumPanel. Kartu mint total semua brand disembunyikan hanya di RINGKASAN. v6Hero dan qtyTrend masih ada sebagai cadangan.
- Bug: sejak Update 30 Des 10.30, bila lebar layar melewati 760px (HP diputar) saat di menu Brand, isinya tertimpa Beranda, karena brand_region.js mengenali kelas .brg. Sekarang hanya jalan di Beranda.
- Uji lab: jumlah per type = grafik tren dan sell out lama (selisih 0, SA/ASM/Sales); 1366, 390, 360; bulan tertutup; tidak loncat; galat server tampil sebagai pesan. Belum diuji: data server (kecepatan 12 bulan, nama varian asli), Telemarketing dengan penugasan.

## 30 Des 2026 · TABEL LENGKAP PER BRAND baru (Brand › RINGKASAN)
- Mockup dsm-brand-tabel-lengkap-v3 (gas 30 Des 10.23). Modul baru `assets/brand_lengkap.js/.css`, dipanggil v6BrSummary dan v6BrBind; angka tetap dari v6BrRows. Tampilan lama (v6BrTbl, v6BrCards) masih ada sebagai cadangan. Panel tidak dilipat lagi di HP.
- Lingkaran % capai SELL THRU di samping brand, warna chip di % CAPAI terhadap waktu berjalan (80% / 100%), GROWTH berwarna, klik judul untuk urut. HP: satu indikator per layar, ketuk brand membuka rincian. Panduan br-lengkap.
- Uji lab (SA, ASM, Sales; 1366, 390, 360, 360 ukuran BESAR; bulan berjalan dan November): muat, tidak loncat, tanpa galat. Belum dicek di server dan HP asli.

## 30 Des 2026 · Label MTD di bulan lalu (Brand, grafik Tren SELL THRU)
- Bug: bulan lalu yang datanya sudah sampai akhir bulan tetap ditulis MTD bila ada region yang memang tidak punya data di bulan itu. `PortalCore::report` (lib/core.php) kini menganggapnya bulan penuh dan membandingkannya dengan satu bulan penuh; `comparisonPeriod` punya parameter baru `$penuh`; riwayat per brand di lib/api_main.php ikut. Bulan berjalan dan bulan yang datanya berhenti sebelum akhir bulan tidak berubah.
- Uji lab: April tanpa data satu region, dulu MTD, sekarang bulan penuh. Belum dicek di data server.

## 30 Des 2026 · PETA PENJUALAN 3D di Beranda › WILAYAH (desktop)
- Mockup dsm-beranda-peta-3d-v3.html (gas Bro Ary). Di bawah BRAND PER REGION, tombol LIHAT PETA, LAYAR PENUH, TUR REGION.
- Baru: `assets/peta_region.js/.css` (panel, kartu), `assets/peta/peta3d.js` (mesin, three.js dibundel) dan `assets/peta/tanah.jpg`. Sumber di tools/peta3d.
- Angka dari `dsmBrandRegion.data()` (hasil hitung tabel), tidak ada RPC baru. Akses BUKA RINCIAN sama dengan baris tabel (`kunci`).
- Diunduh saat panel mendekati layar. HP, ASM, dan Sales tidak mengunduh. Panel dan kanvas dipakai ulang saat Beranda digambar ulang; gerakan berhenti saat peta tidak terlihat.
- Uji lab: SA, RGM, HOS, ASM, SALES, HP 450; ganti brand/indikator, layar penuh, buka rincian lalu kembali, pindah menu. Belum: laptop asli dan data asli.

## 30 Des 2026 · Beranda ASM & Sales, KPI SALES di tim ASM, latar biru tua dihapus
- Mockup dsm-beranda-asm-sales-v1.html (gas Bro Ary), kecuali grafik TREN BULANAN tetap gambar lama (`v6XHist`) selebar halaman.
- File baru `assets/beranda_low.js/.css` (`window.dsmBerandaLow.wilayah/.tren`), dipanggil `v6ExecLow`. Tampilan lama tetap ada sebagai cadangan bila file tidak termuat.
- `assets/aksi_tim.js`: panel KPI SALES (apiRank SALES tim sendiri, rincian apiRankDetail) dan KPI SALES SAYA (`kpiSales` dari server, hanya ASM merangkap Sales yang punya target).
- BUG STATUS KPI ASM di Beranda memakai set KPI Sales, jadi beda dengan PERINGKAT. `api_exec.php` sekarang mengirim orang dan levelnya ke `PortalCore::kpi`. Skor ASM di Beranda bisa berubah, ikut PERINGKAT.
- BUG garis target di grafik tren nasional belum ikut target region manual. Sekarang sama dengan tabel BRAND PER REGION.
- Latar biru, petrol, navy, royal dihapus (`ui_prefs.js`, `UI_BG_OPTIONS`); akun yang memakainya otomatis Abu Polos.
- Uji lab: ASM, ASM merangkap Sales, Sales, RGM, HOS, SA; 1366 dan 450 px; tidak loncat, tidak melebar, tanpa galat. Belum: data asli dan HP asli.

## 30 Des 2026 · Latar bawaan server ikut Abu Polos
- `uiPrefDefault_` di lib/api_ui.php masih 'langit', jadi akun yang belum memilih latar tetap Biru Langit walau `ui_prefs.js` sudah 'abu' (21 Des). Sekarang 'abu' di keduanya, cadangan di `apply()` juga. Pilihan yang sudah tersimpan tidak berubah.

## 29 Des 2026 · Enam antrean: tambahan & penugasan TM, akses, Excel KPI, insentif orang, filter History
- INDIKATOR TAMBAHAN (`extra`, `TM_EXTRA`): di luar bobot 100%, poin = skor x bobot ditambah ke skor akhir (`scoreMain`, `scoreExtra`), tidak menahan FINAL. Ikut peringkat, KPI TM, dan Excel.
- PENUGASAN TM: `tmAssignmentEditor` baru (`tp*` di tm.css). Klien memecah per brand, server tetap. Uji acak 25 susunan: hasil kirim = penugasan asal.
- Excel KPI LENGKAP (`kpi_export.js`): BATAS MINIMAL ikut rumus, bobot/batas per orang, indikator bernama sama tidak saling menimpa. Dihitung ulang LibreOffice: Sales 19, ASM 6, TM 1, RGM 2 orang, 0 selisih.
- RIWAYAT AKSES: tabel `dsm_akses_hide`, RPC `apiAksesHide` (Admin/Super Admin). Selain Admin tidak menerima barisnya; hitungan Beranda Admin ikut.
- INSENTIF: sheet `Insentif_Orang`, `insOrang_`, argumen ke-6 `apiInsentifSave`; dipakai di Export KPI, SALIN, template (kolom NIK, NAMA) dan UPLOAD.
- FILTER HISTORY DEALER: `.v6hf` ditulis ulang di dsm.css, chip `historyChips` bisa dilepas, kelas `historyFilterCard` dilepas supaya strip "Filter aktif" ganda hilang.

## 29 Des 2026 · Atur KPI Telemarketing + blok dealer Aktivitas Telemarketing
- Mockup dsm-telemarketing-v3.html (gas Bro Ary). Kartu, tabel tim, dan panel kanan di AKTIVITAS tidak diubah.
- Indikator TM baru: RETENTION, ACTIVATION, REACTIVATION, RECOVERY (`tmMoveStatus_`, sama dengan `PortalCore::dealerMove`, satu dealer dihitung sekali walau brand ALL). BATAS MINIMAL % (`min`) lewat `PortalCore::kpiScore`; KPI lama tanpa `min` = 0, `cap` lama tetap, indikator baru bawaan 120.
- RPC baru: `apiTMKpiPreview` (aktual sebelum disimpan), `apiTMKpiStatus` (tanda di daftar nama).
- UI: `tmKpiPanelDraw`, `tmKpiEditor`, `tmActBlok` di `assets/telemarketing/tm_update.js`, gaya awalan `tk` di `tm.css`. Panel dimuat sendiri tanpa tombol. Saringan aktivitas jalan di browser.
- Uji lab: 9 metrik (aktual pratinjau = aktual tersimpan, skor layar = skor server), batas minimal, simpan; SA, ASM, TM; 1440, 1900, 1366, 390 px.

## 29 Des 2026 · Tombol AI HP tidak menumpuk saat publikasi data
- Super Admin di HP: tombol publikasi (persen) menutupi tombol AI, dan di Beranda juga tombol perbarui. `assets/ai_fab.js` menghindari `#pqTopWrap`, `assets/publish_queue.css` memberi jarak. Uji 495, 390, 360 px (proses, antrean, gagal).

## 29 Des 2026 · Popup export seragam, REGION/SUB REGION ceklis, MOD 1/0, transisi desktop dicopot
- Mockup dsm-popup-export-v1.html (gas Bro Ary) + tambahan: semua pilihan REGION/SUB REGION jadi ceklis. 7 popup (BRAND, KPI, DOS, DAFTAR DEALER, DEALER PERFORM, STATUS DEALER, RAW) memakai `xpSek/xpWil/xpPasang` di `assets/dsm.js` dan gaya `.xpF` di `assets/form_kit.css`.
- DEALER PERFORM: DATA = SELL THRU, SELL OUT, OMZET, MOD (1/0, `modMin` 2 atau 1 unit). Server: `historyRegionPick_`, indikator MOD hanya untuk export.
- RAW: REGION PIC boleh beberapa. KPI › VALIDASI KPI: beberapa sub region, diminta satu per satu (`onlyVal`) lalu digabung dalam satu sheet. Dasar ranking bawaan KPI Akhir.
- PROGRAM ikut `dsmTunggu` (pesan "Menu Program belum termuat" bila satu file lain gagal dimuat).
- Transisi KARTU BERURUTAN di desktop dicopot (HP tetap). Lab SA 1366 px, waktu sampai halaman tampil: Dealer 1.339 -> 89 ms, Brand 4.603 -> 774 ms.
- Uji lab: unduh semua jenis sebagai SA, MOD dicocokkan ke ST (11.000 sel, 0 salah), ASM dan RGM, 390 px.

## 29 Des 2026 · Bug export ASM
- Export Brand/DOS region kosong: `regionLive_` membuang region yang tidak punya SALES aktif. Sekarang ASM/RGM yang ikut jualan dihitung aktif, dan bila seluruh daftar user tersaring habis daftar aslinya dipakai.
- "dsmExportHub is not defined": file di `assets/searchable.js` dulu dimuat berantai (satu gagal, sisanya hilang). Sekarang paralel tetap berurutan, yang gagal dicoba ulang; EXPORT DATA, KOREKSI, TARGET SO, TELEGRAM menunggu filenya (`dsmTunggu`).
- Label Export History Dealer: REGION (tadinya SUB REGION dua kali).
- (Sudah dikoding, lihat atas) pilihan ST/SO/OMZET di Export History Dealer, doc/mockup/2026-12-29/dsm-export-history-pilih-data-v2.html (ditambah MOD 1/0, menunggu pilihan minimal 1 atau 2 unit; untuk ST SO OMZET server sudah menerima `indicators`, tinggal form).

## 27 Des 2026 · HP: AI di header, PERINGKAT tanpa paragraf, KPI RGM muat satu layar
- Mockup dsm-hp-robot-peringkat-kpirgm-v2.html (gas Bro Ary). Khusus HP, desktop tidak berubah.
- `assets/ai_fab.js/.css`: tombol AI tetap di kanan header (di kiri tombol perbarui di Beranda, di kiri chip DEMO saat Mode Demo). Tidak bisa digeser lagi, tidak menutup data.
- PERINGKAT: paragraf keterangan pindah ke tombol i, tanda 3 TERATAS / 3 TERBAWAH / KPI AKHIR >=90% satu baris kecil. Kartu tidak berubah.
- KPI RGM: semua kolom muat, POIN KPI tanpa bar dan warnanya mengikuti % CAPAI, TOTAL KPI jadi baris tabel. BOBOT dan POIN KPI tetap terpisah.
- Uji lab 360, 390, 450 px; SA, RGM, SALES, TM, Mode Demo.

## 27 Des 2026 · Lebih cepat: DOS, popup STOK, Rincian Transaksi HP
- `stockBalance_` (lib/store.php): rekap mutasi dibaca mengalir, bukan GROUP BY (tabel sementara di disk). `StockCore::calculate`: urutan memakai nomor urut, data dealer dihitung sekali per dealer, filter `customer`. Popup STOK (`apiDealerStock`) hanya membaca mutasi dealer itu.
- `apiDOS` menerima `ringkas`: daftar dealer x brand dijumlahkan per brand di server (dipakai layar DOS, daftar penuh tetap untuk pemanggil lain).
- Rincian Transaksi HP: baris dibuat saat tanggal dibuka. Bug lama diperbaiki: data lebih dari 5.000 baris membuat tanggal belakangan tidak tampil; sekarang judul semua tanggal tampil dan isinya diambil saat dibuka.
- Uji data buatan 3.700 dealer, 250 ribu baris ST, 650 ribu baris SO (lab, tanpa cache): DOS 10,2 -> 2,2 detik, popup STOK 9,3 -> 0,5 detik. 180 jawaban di 5 akun identik dengan versi lama, juga TM di lab kecil. Belum diukur di server.
- Mockup menunggu persetujuan: doc/mockup/2026-12-27/dsm-hp-robot-peringkat-kpirgm-v1.html.

## 27 Des 2026 · Header desktop seragam + kalender TREN Beranda memakai kalender TRANSAKSI
- Desktop (`assets/kepala_desktop.css`, baru): KPI & PERINGKAT pilihan SALES/TELEMARKETING jadi tab di panel judul (`tab_panel.js`), chip MTD/LMTD kotak, kepala kartu abu, panel TRANSFER & PANDUAN biru solid, penjelasan KOREKSI/TARGET SO pindah ke subjudul, BUAT KODE Telegram biru. Tabel, kartu angka, dan STATUS DEALER tidak disentuh.
- HP: kartu di Beranda dikembalikan ke gaya asli (permintaan Bro Ary: jangan diotak-atik).
- Kalender TREN Beranda dan rincian region/sales memakai `v7TrxCal`; klik tanggal memakai `v8DaySheet` (HP) / `v6DayPopup` (desktop). Region/sales yang sedang dibuka langsung terpilih. Akun yang kalendernya nasional tetapi rincian transaksinya cakupan sendiri (RGM): selisihnya tampil sebagai "DI LUAR CAKUPAN ANDA" tanpa nama sales, dealer, omzet (`v6DayMerge`).
- Uji lab: SA, RGM, ASM, SALES di 450 dan 1366 px; TM header desktop saja. Belum dicek di data asli.

## 2026-12-27 · HP: header, kepala kartu, kartu angka, FILTER, dan kerangka seragam di semua menu
- Sesuai mockup dsm-hp-senada-v2.html (gas Bro Ary). Khusus lebar sampai 820px; desktop tidak berubah.
- page_header.js dan tab_panel.js sekarang jalan di HP: judul + tab masuk panel biru di 19 menu, tab menempel saat digeser. Beranda, Dealer, Admin, DSM AI, Klaim memakai header sendiri. Gaya baru: assets/kepala_hp.css.
- Kepala kartu abu, kartu angka biru lembut tanpa garis (termasuk BULAN INI di Dealer dan INDIKATOR LAIN di Beranda). Panel STATUS DEALER tidak disentuh (permintaan Bro Ary).
- FILTER semua halaman: "FILTER N AKTIF". Panel gradasi: KOREKSI dan TARGET SO disembunyikan di HP, keterangannya di bawah judul; TRANSFER dan PANDUAN jadi biru solid. BUAT KODE di Telegram jadi biru.
- Pindah menu (HP): data belum siap 0,18 detik setelah diketuk, transisi jalan duluan ke judul + tab + kerangka (dsmTr.kerangka di dsm.js, assets/kerangka_hp.js). DOS tetap memakai layar persen. Label tab diingat di perangkat, angka tidak disimpan.
- Perbaikan: tab popup dealer tidak lagi memudar saat diketuk; label DES di kartu dealer tidak terpotong.
- Isi data sengaja tidak diubah: tabel KPI RGM, paragraf Peringkat, keterangan DOS.
- Tes lab: 23 menu, SA/RGM/SALES/TM, 360/390/450 px, server dilambatkan. Belum di HP asli.

## 2026-12-27 · Admin tahap 2: isi panel APPROVAL, DATA HARIAN, DEALER
- Sesuai mockup dsm-admin-redesign-v4.html (gas Bro Ary). Baru: assets/admin_isi.js/.css (CSS dibuat oleh tools/lab/mkai.py). Kode lama tetap menggambar panel, lalu admin_isi.js menata ulang; tabel Approval, Publikasi, Riwayat Transfer, dan Dealer Tutup digambar di admin_isi.js lewat kait `dsmIsi.on()`. RPC tidak berubah.
- Approval: tiga jenis pengajuan jadi satu tabel, klik baris membuka rincian, centang + bar bawah untuk massal (kontak dan transfer sekarang juga bisa massal).
- Beda dari mockup: Kepemilikan tetap punya TRANSAKSI TERAKHIR, Region Dealer tetap punya REGION MASTER dan SARAN, Riwayat Transfer punya JENIS dan ALASAN, DURASI PER TAHAP publikasi dilipat, upload Dealer Tutup langsung diperiksa tanpa tombol PERIKSA FILE.
- Riwayat Transfer: kolom DARI dan KE diisi mulai transfer setelah versi ini (undoDariKe_). Riwayat lama tampil garis.
- BUG: SUB REGION di Approval dan Dealer Tutup (termasuk filter dan download) berisi REGION. Sekarang sub region pemegang dealer. Berlaku juga di tampilan lama.
- BUG: angka approval di menu tidak ikut turun bila diproses dari tab selain SEMUA (tampilan baru).
- Tes lab: tampilan lama dibandingkan elemen per elemen dengan kode sebelumnya, 1366 dan 488: sama kecuali perbaikan SUB REGION. Tampilan baru di 1366, 488, 390 (Super Admin, Admin), proses dengan server dilambatkan 0,7 detik. Belum: server asli, HP asli, data ribuan baris.
- Lab: r3.py yang belum masuk repo dibuat ulang; baru isi.py, proses.py, lama.py, dt.py, mkai.py.

## 2026-12-26 · Ukuran tampilan HP: bawaan setara 80%
- Sesuai mockup dsm-ukuran-tampilan-hp-v1.html (gas Bro Ary). Baru: assets/ukuran_hp.js di <head> mengatur meta viewport khusus HP (lebar halaman = lebar HP / 0,8). Pilihan KECIL 80 / SEDANG 90 / BESAR 100 di LAINNYA (localStorage dsm-ukuran-hp). Mendatar dibatasi 760 px supaya tidak jadi tampilan desktop. Tablet dan desktop tidak berubah.
- Popup saran zoom 80% (zoomSuggestOverlay) dihapus. HP yang zoom browsernya sudah kecil tidak dikecilkan lagi (dites dengan simulasi, belum di Chrome HP asli). Menu Klaim dan halaman DOS Internal belum ikut.
- Panduan baru m-ukuran-hp. Tulisan menu LAINNYA tidak lagi keluar kotak di HP sempit.

## 2026-12-26 · Admin: ganti tampilan lama/baru pindah ke Sistem
- Permintaan Bro Ary. Panel baru Sistem › Tampilan Admin (Super Admin), sama di tampilan lama dan baru. Tombol di Beranda Admin dan di dekat kolom cari dihapus.

## 2026-12-26 · Growth ST vs SO dirapikan + klik tidak loncat ke atas di semua halaman
- Sesuai mockup dsm-growth-st-vs-so-v1.html (gas Bro Ary). ST vs SO memakai kerangka yang sama dengan SELL THRU/SELL OUT/OMZET: filter satu baris (PERIODE), ringkasan, grafik 5 TERENDAH/TERTINGGI, tabel yang bisa diurutkan. HP: INDIKATOR di luar tombol FILTER (berlaku untuk semua indikator), tabel mulai dari TOTAL. Rumus dan batas warna (50/80) tidak diubah.
- BUG (semua halaman): penjaga di ui_rules.js hanya 0,35 detik, jadi halaman loncat ke atas bila server lebih lama (DOS: kartu kondisi, region, judul brand; Growth: urut kolom). assets/isian_tetap.js sekarang menahan tinggi halaman sejak klik sampai data selesai dimuat, termasuk kotak scroll di dalam tabel dan popup.
- TIM > Early Warning: klik nama di tabel lengkap tidak lagi menarik halaman ke rincian di atas.
- Tes lab dengan server dilambatkan 0,7 detik, desktop 1366 dan HP 390.

## 2026-12-26 · Admin tampilan baru tahap 1 (kerangka dan Beranda) + isian tidak loncat di semua halaman
- Sesuai mockup dsm-admin-redesign-v4.html (gas Bro Ary). Baru: assets/admin_baru.js/.css. admin_revision.js menyerahkan ke dsmAdminBaru.pasang bila V6ADMIN.tampilan bukan 'lama'. Isi panel dipindah apa adanya, belum diseragamkan (tahap 2 sampai 4).
- Cadangan: kode tampilan lama tidak dihapus. Tombol TAMPILAN LAMA / TAMPILAN BARU (Super Admin, apiAdminTampilanSave, prop ADMIN_TAMPILAN, berlaku untuk semua Admin). Branch cadangan: backup/admin-lama-2026-12-26.
- apiAdminHome menambah cek (master) dan pub (publikasi). dsm.js: window.dsmApprovalRinci dan window.dsmAdminBanner.
- BUG (semua halaman): tabel yang digambar ulang saat nilai berubah menghilangkan fokus, Tab berikutnya lari ke menu atas (Target Region, Atur KPI, Region Map). Baru: assets/isian_tetap.js mengembalikan fokus dan posisi scroll. Dropdown yang bisa diketik (searchable.js): pilihan tidak lagi ikut urutan Tab, Enter tidak melepas fokus.
- Tes lab: Super Admin 43 panel (1366 dan 390 px), Admin 27 panel, bolak-balik tampilan lama/baru, 33 penekanan tombol per panel isian.

## 2026-12-26 · DOS Internal: unggah satu file, kategori, dan gaya DSM
- Sesuai mockup dsm-dos-internal-satu-file-v1.html (gas Bro Ary). SCM mengunggah satu workbook, tiap sheet dibagi otomatis (D.splitWorkbook), diperiksa, lalu SIMPAN SEMUA. Backend baru: perintah saveAll di lib/dos_internal.php; semua diperiksa dulu, bila satu gagal tidak ada yang tersimpan; master yang sama tidak disimpan ulang.
- Menu MASTER dilebur ke UPDATE DATA (UNGGAH TERPISAH). Tanggal Incoming PO ikut tanggal stok bila kosong. Pemilih tanggal memakai month_picker.js.
- KATEGORI: kolom ke-4 di sheet Harga (per type). FINISHED GOOD/MATERIAL/AKTIVA dianggap belum diisi. Filter kategori muncul bila ada isinya. PERLU DIISI punya UNDUH HARGA DAN KATEGORI.
- Kode yang belum ada di Master Item TIDAK dihitung lagi (dulu dihitung sebagai BELUM ADA DI MASTER); jumlahnya ditulis di bawah tabel.
- BUG: CATATAN AKTIVITAS di halaman SCM kosong; jam update sebelum pukul 07.00 mundur satu hari; master aktif di RIWAYAT tidak bertanda AKTIF.
- Tes: dos_internal_test.php 57 lulus; lab dengan data asli 21 Des (desktop, HP 390, halaman Lihat, foto, Excel, 7 file bermasalah). Belum dites di server.

## 2026-12-26 · Popup dealer desktop: tab KONTAK, dan DOS Internal: gudang transit dikeluarkan
- Popup dealer desktop: KONTAK pindah ke tab sendiri, PER BRAND dan HISTORI 6 BULAN sama tinggi. HP tidak berubah.
- DOS Internal: gudang transit (nama memuat TRANSIT/TRANSIS, atau kode #HPM) tidak dihitung; jumlah unit yang dikeluarkan ditulis di bawah tabel.
- Keputusan Bro Ary: DOS tetap dibagi 30 hari walau periode ST 31 hari; LIVE DEMO tetap dihitung; KATEGORI (CONTINUE/NEW/EOL) tetap dipakai.

## 2026-12-26 · DOS Internal: baca workbook banyak sheet dan perbaikan harga
- BUG: hanya sheet pertama yang dibaca, sehingga workbook SCM (Stock, Incoming PO, ST 30D, Master Item, Master Gudang, Harga) yang diunggah ke kotak Incoming PO tersimpan sebagai stok tanpa peringatan. Sekarang sheet dipilih sesuai jenis data (D.pickSheet); bila tidak jelas ditolak. File yang salah kotak juga ditolak.
- BUG: harga kosong/0/#N/A bisa menimpa harga benar untuk type yang sama. Baris itu sekarang dilewati dengan catatan.
- BUG: PERLU DIISI bagian harga memuat gift/aksesori dan melewatkan type berharga 0. Sekarang hanya type yang ditampilkan, ada stok/PO, dan belum punya harga.
- File: assets/dos/dos_core.js, scm.js, scm.html, lihat.html. Rumus DOS tidak diubah.
- Diuji di lab dengan data asli SCM 21 Des 2026.

## 2026-12-26 · Popup rincian dealer didesain ulang (desktop dan HP)
- Modul baru assets/dealer_popup.js/.css, dipanggil detail(id) di dsm.js. Tampilan lama (dealer_detail.js) tetap ada sebagai cadangan.
- Kepala biru, tombol aksi selalu terlihat termasuk AJUKAN/TANDAI DEALER TUTUP. PIC dan status masuk tabel PER BRAND (desktop). TRANSAKSI punya BADAN USAHA. HISTORI PENJUALAN BULANAN PER BRAND tetap ada di desktop.
- Isi tab STATUS tidak diubah kecuali judul bulan jadi tiga huruf.
- Formulir tutup dealer, catat order, catat FU, dan ubah kontak memakai fungsi yang sudah ada.
- Diuji di lab: SA, Admin, HOS, ASM, Sales, Telemarketing; 1366, 1024, 800, 390, 360 px.

## 2026-12-26 · Beranda: tab AKSI dan TIM & KPI didesain ulang
- Modul baru assets/aksi_tim.js/.css, dipanggil assets/aksi.js. Tampilan lama tetap ada sebagai cadangan. KOMITMEN tidak diubah.
- AKSI: rincian per prioritas dengan tombol ke halaman terkait, repeat order dan NOO per region, daftar dealer satu panel bertab. Ambang prioritas tidak berubah.
- TIM & KPI: SKOR KPI ASM per brand (RGM ke atas), KPI dan omzet per region, STATUS KPI dengan GAP dan POIN KPI, POSISI SAYA di tim, region, nasional untuk Sales dan ASM. Posisi dan skor ASM dari apiRank, diambil saat tab dibuka.
- Perbaikan: jumlah region/sales jauh di bawah time gone dulu berhenti di 3; dealer milik sales di luar tim ASM dulu tampil sebagai NIK.
- lib/api_exec.php: kpiMe membawa skor, batas minimal; dealer membawa nama sales pemilik.
- Diuji di lab: HOS, RGM, ASM, Sales, Super Admin; 1366/1440, 390, 360 px; simulasi 23 ASM dan 7 brand.

## 2026-12-26 · Beranda: halaman rincian region didesain ulang
- Modul baru assets/region_rinci.js/.css, dipanggil v6ExecDrill (gambar lama tetap ada sebagai cadangan). Heatmap dan kartu SUB REGION jadi satu panel PER SUB REGION. Grafik proyeksi, tren (dengan garis growth) dan kalender memakai gambar yang sama seperti sebelumnya.
- lib/api_exec.php: orgHeat punya `td` (aktual tanggal data terakhir) untuk tabel per ASM dan SALES. Angka lama tidak berubah.
- Baris LAINNYA = total region dikurangi jumlah baris, supaya tabel cocok dengan TOTAL.
- Judul halaman BERANDA disembunyikan di halaman rincian karena judul region sudah menggantikannya.
- Diuji di lab: HOS, RGM, Super Admin; 1366/1440, 390, 360 px; semua tombol, layar penuh, kembali ke nasional, jumlah baris sama dengan TOTAL.

## 2026-12-26 · Beranda: rincian brand dan popup region lebih jelas
- PENCAPAIAN PER BRAND: rincian brand punya kolom AKTUAL tanggal data terakhir (SELL THRU dan MOD). Brand lain diburamkan saat satu brand dibuka.
- Popup region di HP (WILAYAH): PER BRAND punya judul kolom, semua bagian menyebut indikatornya (SELL THRU, MOD, dan seterusnya) dan satuannya.
- Diuji di lab: HOS, RGM, ASM, Super Admin; 1366, 390, 360 px. Jumlah kolom baru sama dengan baris TOTAL.

## 2026-12-26 · Pilih foto Tampilan Beranda
- Laporan Bro Ary: ada foto yang tidak bisa diganti (baris belum disebut). Di lab semua baris bisa diganti, dua kelompok, desktop dan HP, sebelum maupun sesudah perbaikan.
- Titik rawan diperbaiki: input file sekarang menempel di halaman selama jendela pilih file terbuka (assets/tampilan_admin.js). Belum terbukti ini penyebabnya.

## 2026-12-26 · Kode toko dobel di Master Customer (kasus BT09710, induk 317.218)
- Cek Kesehatan langkah 4 sekarang mencantumkan KODE_DEALER yang tercatat lebih dari satu baris (nomor baris dan induknya).
- Pengaman mcDobelGuard_: ganti induk dan upload dealer dibatalkan bila membuat kode toko baru jadi dobel.
- Tambah dealer dan upload dengan kode sama memang sudah ditolak / dilewati (diuji di lab). Asal baris dobel di server belum diketahui pasti.

## 2026-12-26 · Menu Dealer: bagian atas baru; Early Warning: tabel digulir di dalam kotak
- Menu Dealer (mockup dsm-dealer-menu-v3.html): tab brand di judul biru, STATUS DEALER (desktop baris batang, HP 6 kartu), BULAN INI tanpa SELL OUT, dealer tutup jadi popup LIHAT. Kode di assets/dealer_status.js, gaya di berkas baru assets/dealer_atas.css.
- Bug: klik kartu status dulu memunculkan daftar yang tidak sama dengan angkanya (lab: PASSIVE 44 di kartu, 219 di daftar) karena status per brand ikut dihitung. Sekarang memakai customerFilter.kartu, isi daftar dan export sama dengan angka yang diklik. Filter STATUS manual tidak berubah.
- Klik kartu tidak lagi menggeser halaman ke daftar.
- Tim > Early Warning > tabel lengkap: judul kolom dan TOTAL diam, data digulir di dalam kotak (assets/tim_v2.css), sama dengan Pencapaian Tim.
- Diuji di lab saja: Super Admin, RGM, ASM, SALES; 1366, 800, 390 px. Belum dicek di server asli atau HP asli.

## 2026-12-26 · Bug: Export Daftar Dealer tidak sama dengan layar
- Menu Dealer: file sekarang berisi persis dealer yang tampil. Sebelumnya server menyaring STATUS dengan cara berbeda (lab: PASSIVE 219 di layar, 44 di file) dan mengabaikan filter RGM, ASM, SALES. Layar mengirim daftar kode, server memotongnya ke dealer yang boleh dilihat user.
- EXPORT DATA > DAFTAR DEALER: sisa filter dari menu Dealer tidak ikut lagi, selalu semua dealer. Dialog menulis filter yang aktif.
- Admin > DOWNLOAD DATA DEALER: tidak ditemukan penyaringan, 6.500 baris uji keluar utuh. Nama file ditambah jam supaya tidak tertukar dengan unduhan lama. Laporan dealer tidak kebawa di tombol ini BELUM ketemu penyebabnya, menunggu contoh kode dealer dari Bro Ary.

## 2026-12-26 · Beranda RINGKASAN: tampilan baru (semua jabatan)
- Berkas baru assets/beranda_ringkas.js dan assets/beranda_ringkas.css, dipanggil dari dsmAksiMount (assets/aksi.js). Tampilan lama jadi cadangan kalau berkas baru belum termuat.
- Donat + kartu SELL THRU jadi satu panel, 4 kartu indikator lain, PENCAPAIAN PER BRAND jadi tabel (klik brand membuka rincian), proyeksi berdampingan dengan KONTRIBUSI PER BRAND.
- Tetap ada: SKOR KPI (ASM, SALES), pembanding NASIONAL (RGM), "Saya sendiri" (ASM), garis peringatan, Dealer saya, Ringkasan analisa. Isi grafik proyeksi tidak diubah.
- Panduan Ringkasan Pencapaian ditulis ulang.
- Diuji di lab saja: HOS, RGM, ASM, SALES, Demo; desktop 1366, HP 390 dan 360 px. Belum dicek di server asli atau HP asli.

## 2026-12-26 · Bug: judul REGION jadi SUB REGION di rincian brand Beranda
- Penerjemah istilah otomatis mengubah judul kolom REGION di tabel rincian PENCAPAIAN PER BRAND. Tabel itu sekarang dikecualikan (assets/aksi.js).

## 2026-12-26 · Beranda WILAYAH: tabel BRAND PER REGION + warna region
- Donat dan 12 kartu diganti ringkasan satu baris + tabel region (assets/brand_region.js, assets/brand_region.css). Dipanggil v6ExecDraw; kartu lama tetap ada sebagai cadangan kalau berkas baru belum termuat.
- SELL THRU dan MOD memakai target. NOO, SELL OUT, OMZET (dan brand tanpa target nasional) memakai bulan lalu sebagai ukuran. Rumus tidak berubah (v6XCalc).
- HP: rincian region dari bawah, tab indikator, kotak brand. Popup penjualan luar wilayah baru, dipakai juga oleh heatmap (keep_seller.js).
- Admin > Sistem > Warna & Urutan Region: apiRegionWarnaAdmin, apiRegionWarnaSave, _props REGION_WARNA, dikirim lewat apiV6Boot (rgw).
- Pengurut, perata, dan pewarna tabel otomatis dikecualikan untuk .brg.
- Diuji di lab: Super Admin, HOS, RGM, desktop 1366 dan HP 390 px, bentuk data 12 region dari screenshot. Belum dicek di server asli.

## 2026-12-26 · Bug: SELL OUT di Beranda WILAYAH ikut tanggal data ST
- Sebelumnya aktual, LMTD, hari kerja, dan proyeksi SELL OUT dipotong di tanggal data ST. Kalau data SO telat, bandingan bulan lalu dan proyeksi jadi tidak adil, dan angkanya beda dari menu Brand.
- Sekarang memakai tanggal data SO (soCut, soPrevCut, soRun di lib/api_exec.php; v6XSoD di assets/dsm.js). Diuji di lab: total nasional, RGM, ASM, SALES; nasional sama dengan menu Brand (461).

## 2026-12-26 · Beranda HP versi MANAGEMENT
- Head of Sales, COO, CCO, dan Board of Director dapat ilustrasi dan tulisan sendiri (5 gambar baru di assets/hero/m_*.webp). Jabatan lain, termasuk RGM, tetap versi tim lapangan.
- Admin > Hari Libur & Tampilan Beranda: tab TAMPILAN BAWAAN dan PENCAPAIAN punya pilihan UNTUK (TIM LAPANGAN | MANAGEMENT), disimpan terpisah (kunci M di TAMPILAN_CFG). Jadwal punya TAMPIL KE (SEMUA | LAPANGAN | MANAGEMENT); jadwal lama dianggap SEMUA. Koleksi foto memuat gambar management.
- Server hanya mengirim setelan dan jadwal milik kelompok akun itu.
- Diuji di lab: HOS, RGM, SALES, Admin, dan Demo sebagai HOS; desktop dan HP 390 px. Belum dicek di server asli.

## 2026-12-26 · Beranda HP baru, gaya tab panel biru, ADMIN oranye
- Beranda HP: performa pindah dari atas gambar ke panel biru yang menyatu dengan tab; nama di samping logo; tombol muat ulang di kanan. Contoh layar dan contoh ukuran di Admin ikut disamakan.
- Tab HP di 10 halaman jadi panel biru dengan sorot penuh sampai pojok dan garis kuning. Desktop (6 halaman): tab menyatu di panel judul. Tab asli tetap ada dan disembunyikan, klik diteruskan (assets/tab_panel.js).
- Tab menempel di bawah menu atas saat digeser, desktop dan HP.
- Menu ADMIN desktop selalu oranye #F07A0C, lebih tua saat dibuka.
- Warna latar tidak dipaksa: tetap mengikuti pilihan latar tiap pengguna.
- File baru: assets/tab_panel.css, assets/tab_panel.js. File berubah: index.php, assets/{beranda_style.css,dsm.js,mobile_hero.css,mobile_hero.js,searchable.js,tampilan_admin.css,tampilan_admin.js,topnav.css,ui_rules.js}.

## 2026-12-26 · Dua bug tampilan HP
- Koreksi › BEDA SUB REGION: halaman melebar 1.350 px, sekarang pas layar (tabel tetap bisa digeser).
- Transfer Dealer › VIA EXCEL: form download dan upload tersembunyi di balik dua tombol FILTER, sekarang tampil langsung.
- File: assets/tx_correction.js, assets/dsm.js, assets/searchable.js.

## 2026-12-26 · Audit Mode Demo: data dua akun tercampur
- Ganti akun di tab yang sama (mulai/akhiri Demo, keluar lalu masuk akun lain) kini memuat ulang halaman, jadi simpanan data dan filter akun lama tidak terbawa (dulu mis. TIM akun Sales menampilkan 18 sales).
- Token dipakai bersama semua tab: tiap permintaan menyebut akun yang tampil (`as`), server menolak dengan `IDENTITAS:` bila akun sudah berganti, tab memuat ulang.
- Refresh dan tab baru tidak lagi mematikan Demo diam-diam. Demo berakhir lewat tombol KEMBALI KE SUPER ADMIN, keluar, atau saat DSM dibuka lagi setelah semua tab Demo tertutup > 3 menit (`sp-demo-hb`).
- Dikunci saat Demo: apiPushSave, apiPushTest, apiNotifOpened, apiRenameDevice, apiRemoveDevice. Perangkat Super Admin tidak tampil di akun Demo. Simpan notifikasi melepas perangkat itu dari akun lain.
- File: api.php, lib/auth.php, lib/api_push.php, assets/dsm.js.

## 2026-12-25 · Setelan Hari Libur & Tampilan Beranda
- Admin › Sistem: jadwal popup dan ilustrasi Beranda HP, tampilan bawaan per jam + jam tambahan, tingkat pencapaian, efek, GIF, koleksi foto (unduh, tampil besar). Digabung ke halaman Hari Libur.
- Tanpa setelan, tampilan sama dengan sebelumnya. Foto ikut backup. Panduan ditambah.
- File baru: lib/api_tampilan.php, tampilan_img.php, assets/tampilan.js, assets/tampilan_admin.js, assets/tampilan_admin.css.
- File berubah: api.php, lib/activity.php, lib/api_analisa.php, lib/api_backup.php, panduan-content.js, assets/admin_revision.js, assets/dsm.js, assets/holiday_popup.js, assets/mobile_hero.js, assets/searchable.js.

## 2026-12-25 · Perbaikan ilustrasi Beranda HP
- Hari Minggu dan tanggal di Hari_Libur: tulisan menjadi "selamat beristirahat", bukan ajakan visit atau peringatan ritme.
- Celah putih antara ilustrasi dan tab dihilangkan (termasuk saat halaman digeser).
- File: assets/mobile_hero.js, assets/beranda_style.css, assets/searchable.js.

## 2026-12-25 · Perbaikan filter BRAND di menu TIM
- Menu TIM dan BRAND memakai variabel brandChoice yang sama sehingga saling menimpa. TIM kini memakai S.br sendiri.
- File: assets/tim_v2.js.

## 2026-12-25 · Transisi pindah menu
- HP: halaman baru menutupi halaman lama searah menu. Desktop: kartu muncul berurutan. Halaman lama ditahan sampai yang baru siap.
- Banner antrean publikasi tidak lagi memicu halaman memudar ulang di HP. Angka berjalan di kartu tidak bisa tampil di bawah nol.
- File: assets/dsm.js, assets/dsm.css, assets/mobile_hero.js, assets/searchable.js, index.php.

## 2026-12-24 · DOS: kolom ST & SO bulan berjalan atau dari awal
- lib/store.php stockBalanceUnscoped_: stM/outM (tanggal 1 s.d. asof) di jalur SQL dan memori. lib/stock.php: mST/mSO. lib/api_export2.php: apiDOS WIDE kirim stM/soM/nSTM/nSOM; apiDOSExportData menerima stso (M/A, tanpa pilihan = kumulatif). Stok, SO basis, dan DOS tidak berubah.
- assets/dsm.js: pilihan BULAN BERJALAN (bawaan) / DARI AWAL per akun di perangkat (dsm_dosst_NIK), ganti tanpa muat ulang; pilihan yang sama di Export DOS. assets/dsm.css, panduan-content.js.

## 2026-12-24 · KPI RGM: kartu tidak menempel, judul brand dipendekkan
- assets/dsm.css: .v7rgGrid desktop jarak 24px, latar biru muda, garis tepi kartu lebih tegas. HP tetap.
- assets/dsm.js (v6RgmKpiHtml): brand dengan satu region cukup "ITEL JABODETABEK", tanpa "dihitung dari semua penjualan region". Yang lebih dari satu region tetap di tanda i.

## 2026-12-24 · Program: UPDATE VIA EXCEL dengan pratinjau
- lib/api_program.php: apiProgramPesertaFile (xlsx isi form saat ini), apiProgramPesertaRead (baca .xlsx/.csv/tempelan, cocokkan kode termasuk nol yang hilang dan kode toko; hanya membaca). api.php: dua RPC didaftarkan.
- assets/program.js: xDiff/xHtml/xBind menggantikan pasteBox dan template CSV. SAMAKAN DENGAN EXCEL mengeluarkan dealer yang tidak ada di file; baris bermasalah tidak mengubah apa pun; tersimpan lewat apiProgramSave seperti biasa. assets/searchable.js (versi), panduan-content.js.

## 2026-12-24 · Program: SALIN FOTO, KOLOM, TOTAL ikut filter
- assets/program.js: fotoModel/fotoCanvas/salinFoto (gambar dari hTable/sTable yang sama dengan layar; ClipboardItem dengan cadangan unduh PNG), kolBtn + HID (localStorage dsmPrgKolom), totOf/rwSum (TOTAL dihitung dari dealer yang tampil; tanpa filter tetap angka server). assets/searchable.js (versi), panduan-content.js.

## 2026-12-24 · Koreksi: KOREKSI LEPAS dirapikan
- Kotak kuning jadi satu baris (LIHAT / SEMBUNYIKAN per perangkat, muncul lagi bila ada id baru), isi berupa tabel, CARI per dokumen, CABUT massal.
- lib/api_txcorr.php: apiTxCorrDrop (hanya koreksi yang memang lepas, tanpa publikasi ulang karena angka tidak berubah), txcRefInfo_. api.php: RPC didaftarkan (tulis).
- assets/tx_correction.js, assets/konsisten.css, assets/searchable.js (versi), panduan-content.js.

## 2026-12-24 · Koreksi: SALES DI FILE ST | SALES MAINTAIN | SALES EFEKTIF
- lib/api_txcorr.php: txcOwner_ (pemegang per dealer, brand, tanggal), txcPending_ (koreksi tersimpan tetapi belum dipublikasi), txcOutAll_; cari nama juga mencocokkan Sales maintain; tab SUDAH DIKOREKSI ikut menampilkan yang menunggu; simpan mengembalikan queued.
- Perbaikan: JADIKAN SALES MAINTAIN dulu memakai nik file ST untuk transaksi "Sales ST berbeda", sekarang pemegang sebenarnya.
- assets/tx_correction.js: kolom baru, label asal, tombol bernama + jumlah berubah, pesan melayang, MENUNGGU DIPROSES, pantau antrean sampai selesai. assets/konsisten.css: kartu HP, bar koreksi di atas menu bawah. Panduan ikut diperbarui.

## 2026-12-24 · Koreksi: badan usaha + koreksi tetap terpasang walau ID_BARIS berubah (mockup dsm-koreksi-badan-usaha-v1, "gas")
- `lib/tx_effective.php`: `txcRematch_()` pencocokan cadangan bila kunci tidak ketemu atau nomornya dipakai baris lain. Koreksi tanpa ID_BARIS: badan usaha, no transaksi, no SJ, SKU, dealer, tanggal, qty, amount harus sama. Koreksi dengan ID_BARIS: badan usaha, no transaksi, tanggal, SKU, qty, amount. Hanya bila tepat satu baris cocok; baris kembar tetap dilaporkan. Kunci di `dsm_txcorr` tidak ditulis ulang.
- `lib/api_txcorr.php`: `txcActiveIds_()` supaya ganti koreksi/riwayat mengenali koreksi yang terpasang lewat kunci lama; filter dan cari badan usaha; `companies` per periode.
- `assets/tx_correction.js`, `assets/konsisten.css`: kolom + dropdown BADAN USAHA, kolom centang ramping, popup detail, kartu HP.
- Tambahan 09.22: dropdown Semua brand (bisa digabung dengan badan usaha, juga di CARI TRANSAKSI); filter HP dua kolom.
- Tambahan 09.26: filter tanggal (pemilih DSM; tanggal di bulan lain memindahkan periode; di CARI TRANSAKSI bisa tanpa kata cari). Kolom cari mencakup semua kolom (`txcQuery_`, `txcAttrCond_`): brand, sub region, omzet, unit ("5 unit"), tanggal, keterangan, NIK sebagian, Sales efektif; huruf kecil sekarang ketemu di daftar.
- Uji lab: 14 skenario upload ulang; alur penuh lewat antrean publikasi (koreksi lama terpasang lagi, diganti, dicabut, kembali semula); desktop 1900/1366 dan HP 390. Belum dengan data asli; 7 koreksi September baru bisa dipastikan setelah publikasi di server.

## 2026-12-23 · Program Dealer: aktual per bulan dan brand per bulan (mockup dsm-program-per-bulan-v2, "gas")
- `lib/api_program.php`: `prgActual_` ikut mengumpulkan aktual per bulan (dan brand di bulan itu), `months` dikirim hanya bila datanya sudah lebih dari satu bulan (`prgMoList_`); dealer di luar cakupan tidak dikirimi angka. Excel menambah kolom per bulan dan brand per bulan.
- `assets/program.js`: + PER BULAN, tombol + di tiap bulan, + LIHAT DETAIL AKTUAL jadi + PER BRAND (pilihan diingat per perangkat); keterangan "s.d." bila bulan tidak penuh; HP di rincian dealer. Baris judul kedua menempel tepat di bawah baris pertama (dulu bertumpuk 5px).
- Uji lab: 40 dealer x 3 target (OMZET, ST, SO): jumlah bulan = aktual, brand = bulan, dan tiap bulan = program yang periodenya bulan itu saja, 0 selisih. Program 3 bulan, tengah bulan, beberapa periode, Excel, RGM/ASM, HP. Belum dengan data asli.

## 2026-12-23 · RINGKASAN SKOR KPI: RATA-RATA TIM menempel, VACANT tanpa jualan disembunyikan
- `assets/kpi_tabel.css`: baris RATA-RATA TIM dan judul menempel (dulu hanya tabel rincian), nama dan SUB REGION tidak dipotong.
- `assets/dsm.js` `kpiShow()`: sembunyikan VACANT tanpa jualan dan orang tanpa target & aktual, di ringkasan, tabel rincian per brand, dan daftar HP. Rata-rata/TOTAL tetap dihitung dari semua orang; jumlahnya ditulis "x dari y orang".
- Uji lab dengan orang buatan: desktop 1440/1366, daftar HP lewat fungsi render, RGM/TM/SALES tanpa error. Belum dengan data asli.

## 2026-12-23 · Atur KPI: aturan MOD satu baris, dropdown standar (mockup dsm-atur-kpi-mod-v3, "gas")
- `assets/dsm.js` (`v6KDaRule`, `v6KModPop`, `v6KTy`), `assets/kpi_tabel.css`: MOD BIASA / TYPE WAJIB / PER PROMOTOR beserta type dan jumlah unitnya diatur dari satu tombol; semua baris indikator sama tinggi. Nama brand tidak diulang di nama type (hanya tampilan, data tetap nama lengkap). PER PROMOTOR dikunci kalau brand masih ALL.
- BRAND, METRIK, FILTER TYPE, ATURAN MOD, REGION memakai gaya dropdown standar DSM (kotak panah abu di kanan).
- Uji lab: ganti ketiga aturan, simpan, muat ulang; desktop 1616/1366, HP 390.
- Diketahui, belum diubah (perilaku lama): indikator yang pernah TYPE WAJIB / PER PROMOTOR / FILTER TYPE dan sudah disimpan tetap memakai INDIKATOR_ID sendiri setelah dikembalikan ke MOD BIASA, jadi targetnya tetap di kolom terpisah.

## 2026-12-23 · Atur KPI dirapikan (mockup dsm-atur-kpi-rgm-v1, user "setuju")
- `assets/dsm.js`, gaya `kpx*` di `assets/kpi_tabel.css`: KELOMPOK, BRAND, REGION di judul brand (`v6KBlocks`, berlaku untuk semua indikator di bawahnya); satu indikator satu baris, muat di 1366 tanpa geser; KEMBALIKAN KE OTOMATIS jadi tombol ↺ di kotak TARGET; TOTAL BOBOT menempel; kotak pratinjau dihapus. Berlaku untuk RGM, REGION, SUB REGION (Sales dan ASM).
- Daftar kiri dibagi REGION / RGM / ASM + kolom cari. Pindah tab saat ada isian belum disimpan hanya mengganti daftarnya.
- Urutan indikator dan format simpan tidak berubah (`_bk` hanya penanda layar). Isi target / min unit tidak menggambar ulang tabel. Istilah DA → MOD di aturan MOD.
- Uji lab: ketik + Tab, tombol ↺, tiga aturan MOD, tambah brand/indikator, pilih region, label salah, simpan RGM dan REGION, desktop 1616/1366 dan HP 390. Belum dengan data asli.

## 2026-12-23 · Audit isi layar ganda nomor 2, 7, 8, 10-15, 17 (mockup dsm-audit-perbaikan-v1, "gas")
- 2 Edit Target: sel yang tidak wajib memakai class `v6tNo`, sama dengan kolom nomor yang menempel, sehingga selnya menimpa NAMA. Diganti `v6tOff`. Label TOTAL menempel, geser berhenti pas di tepi kolom NAMA.
- Filter dengan satu pilihan disembunyikan otomatis (`assets/ui_rules.js`, kecuali Admin/Transfer/Koreksi/Form Order). DOS desktop langsung menyaring tanpa TERAPKAN, dropdown KONDISI dihapus (pakai chip). Dropdown HP seragam gaya DSM, termasuk lembar FILTER DOS; daftar pendek tidak memunculkan keyboard.
- Angka ganda di Beranda/Dealer Sales dirapikan, istilah (MOD, REGION, SUB REGION, Unit) dan format bulan diseragamkan, tabel follow up Telemarketing satu baris per tombol.
- Cek Kesehatan hanya Super Admin. Wilayah Tambahan tetap Super Admin.
- Excel Export KPI: ASM dihitung dengan cara yang sama dengan halaman KPI (`PortalCore::kpi(...,'ASM')`). Bila indikatornya beda dari Sales, ASM pindah ke sheet "ASM <REGION>"; skor total kosong bila susunan KPI campur. `lib/api_insentif.php`: kelompok yang hanya ada di KPI ASM ikut bisa diisi nominal.
- Uji lab (data buatan): 6 ASM skor Excel = halaman KPI; Edit Target ketik/Tab/tempel/batal/simpan; Sales, RGM, TM, Admin, Super Admin desktop, dan HP 390. Belum diuji: data asli, rupiah insentif ASM (nominal di lab kosong).

## 2026-12-23 · Audit isi layar ganda nomor 1, 3, 4, 5, 6 ("Gas")
- 1 Edit Target: isi satu sel tidak menggambar ulang tabel; hanya sel, baris ASM, TOTAL, jumlah perubahan yang diperbarui (`assets/dsm.js`). Tempel dan Batalkan juga tanpa gambar ulang.
- 3 Edit Target: target set KPI ASM hanya wajib bila ASM-nya dinilai KPI ASM (`targetUsesAsmSet_` di `lib/api_kpi.php`, aturan sama dengan `PortalCore::kpiPolicy`). Nomor urut tidak menghitung VACANT. Template Excel ikut aturan ini.
- 4 TIM TINGKAT: `<option>` diberi `value` (`assets/tim_v2.js`, `assets/dsm.js`).
- 5 ADMIN: Kelengkapan Data (PER BRAND, PETA), Beda Region, Perlu perhatian dibuka, dibatasi `adminRegions`. Koreksi tetap Super Admin. Brand & Klasifikasi, Aturan Status Dealer, Wilayah Tambahan disembunyikan dari ADMIN.
- 6 Telemarketing: tab MINGGUAN dan menu Telegram disembunyikan.

## 2026-12-23 · TIM: filter Sub Region kembar dihapus
- `assets/tim_v2.js`: `teamSub` di FILTER LAIN (desktop) dan lembar FILTER (HP) berisi sama dengan `teamRegion`. Dihapus; tombol RESET pindah ke bar filter. Diuji SALES & RGM desktop, SA HP.

## 2026-12-23 · Summary KPI: indikator kembar "MOD ASM"
- `lib/api_kpi_summary.php`: indikator khusus (INDIKATOR_ID / filter TYPE) dinamai dari labelnya, dan indikator ASM yang aturannya sama dengan Sales memakai kolom yang sama. Sebelumnya MOD-Q MEGAPAD di set ASM terbaca MOD, bentrok dengan MOD biasa, lalu muncul sebagai MOD ASM. Hitungan tidak berubah. Diuji dengan 4 susunan buatan dan lab.

## 2026-12-23 · Baris KPI SALES sejajar kolom (mockup dsm-asm-kpi-sales-v5)
- Perbandingan KPI ASM: hanya ASM yang indikatornya berbeda dari tabel yang turun ke bagian kuning, dengan baris judul INDIKATOR KPI SALES per susunan (`kpiSpBlock`); angka lurus dengan TARGET/AKTUAL/% CAPAI/POIN. KPI SALES dengan indikator sama tetap di urutan biasa dengan tanda. Ringkasan dan HP memakai aturan warna yang sama (`kpiSpDiff`). Hitungan tidak berubah.
- `assets/dsm.js`, `assets/kpi_tabel.css`, `panduan-content.js`. Uji lab desktop & HP.

## 2026-12-23 · Panel SUMMARY KPI PER BRAND PER REGION (mockup dsm-summary-kpi-brand-region-v2)
- Baru: `lib/api_kpi_summary.php` (RPC `apiKpiBrandRegion`, ikut cache hasil), `assets/kpi_summary.js`; gaya di `assets/kpi_tabel.css`. Hanya HOS/COO/CCO/BOD/ADMIN/SUPER ADMIN (dicek di server), Admin sesuai region aksesnya, ikut pilihan cakupan.
- Angka dari `PortalCore::kpi` dengan `$as` = `SET_SALES` / `SET_ASM` (set apa adanya, tanpa KPI Khusus per orang). Indikator Sales dan ASM digabung bila aturannya sama. TOTAL = jumlah region yang punya target; bobot = yang paling banyak dipakai region.
- `index.php`, `dsm.js`: tabel `.ksm` dikecualikan dari penata dan pengurut tabel otomatis.
- Uji lab (data buatan): skor dan indikator = halaman KPI, sub region berjumlah sama dengan region, desktop 1366 dan HP 390, akses per jabatan. Belum dengan data asli.

## 2026-12-23 · Cara penilaian ASM per orang (mockup dsm-asm-kpi-sales-v3) + Riwayat Akses
- Sheet baru `KPI_ASM_Set` (MULAI, NIK, NAMA, DINILAI_PAKAI; dibuat otomatis saat simpan pertama, ikut checkpoint dan gabung akun) → `meta.asmSets`. `PortalCore::asmPick`, `kpiPolicy`; `kpi()` punya parameter `$as` supaya baris ASM tanpa tim dibedakan dari baris sales miliknya. RPC `apiKpiSaveAsmSet`; `apiKpiGet` mengirim `asms`.
- Tanpa pilihan, hitungan sama seperti sebelumnya (ASM tanpa tim atau region tanpa set ASM = KPI SALES).
- Perbandingan KPI ASM: satu tabel, KPI SALES baris kuning paling bawah, indikator berbeda di baris orangnya, jumlah orang di TOTAL. Urut kolom: KPI SALES dan TOTAL tetap di bawah. Skor judul HP = desktop (`v6KpiRegionScore`).
- Riwayat Akses: VACANT (NIK atau nama), akun nonaktif, dan Sales tanpa dealer (master maupun dealer-brand aktif) disembunyikan (`aksesTampil_`, dipakai juga di Beranda Admin). Filter STATUS AKUN dihapus.
- Uji: `kpi_level_test.php` 8/8; lab desktop & HP (SA, RGM, ASM, SALES), regresi t1. Belum dengan data asli.
- Temuan, belum diubah: Excel Export KPI per region menghitung baris ASM (dan insentif ASM) dengan set SALES, karena `kpiExportRegionSheet_` memanggil `kpi()` tanpa owner.

## 2026-12-23 · KPI Sales tampil untuk HOS/COO/CCO/BOD
- `apiKpiTree` (`lib/api_main.php`) dulu hanya mengirim ASM untuk jabatan puncak; sekarang juga Sales (nonaktif tetap disembunyikan). `assets/dsm.js`: judul panel RINCIAN KPI TIM · ASM / SALES. Diminta user 23 Des.
- Diuji di lab lewat Mode Demo HEAD OF SALES, desktop & HP, termasuk filter Region.

## 2026-12-23 · Jawaban AI baru (mockup dsm-ai-jawaban-v2)
- Alur `apiAIChat`: pertanyaan contoh dijawab langsung (tanpa model, tidak memotong jatah) → arahan Super Admin → pola yang dikenal (data dulu, `pending`) → AI penuh. `apiAIConclude` = kesimpulan AI satu panggilan; bila data tidak cocok dengan pertanyaan, diganti jawaban AI penuh. Angka di kesimpulan AI dicocokkan dengan data (`aiNumsOk_`); tidak cocok atau gagal → kesimpulan hitungan DSM.
- `lib/api_ai_view.php` (baru): blok `k3`/`tb`, KONDISI / PENGARUH TERBESAR / LANGKAH, pertanyaan contoh per jabatan (`AI_ROLE_Q`), fungsi baru `target_gap`, `brand_gap`.
- `assets/ai_view.js`, `assets/ai_view.css` (baru): tampilan jawaban, baris dealer membuka detail, JAWABAN SALAH (`apiAIFeedback`, tabel `dsm_ai_bad` dibuat otomatis, tampil di Ajari AI), Data s.d., sisa jatah. Fungsi lamanya dipindah dari `dsm.js`.
- Salah tangkap: "hilang" ≠ sales GILANG, "DOS … 7 hari" ≠ penjualan harian, "bulan lalu order, bulan ini belum" tidak pindah periode. Kalimat jawaban memakai bahasa baku.
- Diuji di lab (data buatan) dengan server AI tiruan: cocok, tidak cocok, angka ngawur, gagal, jatah habis. BELUM dengan Gemini/OpenAI asli.

## 2026-12-23 · Jawaban AI: DA jadi MOD
- `lib/api_ai.php`, `lib/api_ai_teach.php`: judul tabel, kartu, ringkasan, keterangan fungsi, dan nama tujuan di Ajari AI memakai MOD. Perintah ke model: wajib tulis MOD. Kunci data & status "BELUM MINIMUM DA" tidak berubah; pertanyaan yang memakai kata "DA" tetap dikenali.
- Diuji di lab: 44 pertanyaan (mode dasar, tanpa kunci AI), tidak ada "DA" di jawaban.

## 2026-12-22 malam · Perapihan tampilan (mockup dsm-perapihan-audit-v2) + menu desktop v5
- Menu desktop (`topnav.js/css`): ikon di atas teks, ANALISA di bilah, PERINGKAT & PROGRAM naik bila layar cukup, sisanya LAINNYA (PANTAU/KERJA/LAIN), cari menu ikon / Ctrl+K.
- Nomor 8 tab Transfer Dealer jadi garis bawah (isi halaman tidak diubah) · 10 pita judul Beranda · 11 kartu menu Dealer · 14 dropdown berpanah · 15/17 tombol kotak 6px & biru seragam. CSS baru `assets/konsisten.css` (dimuat `searchable.js`).
- HP: 19 tombol atas jadi PERIODE & CAKUPAN · 20 filter Akses Tim di lembar bawah · 21 tabel KPI RGM cukup nama indikator (kartu KPI RGM tetap) · 22 kartu Peringkat & Koreksi.
- Teks 24–28: SELL THRU, % CAPAI, MOD, DEALER UNIK, CAKUPAN ANDA, Region/Sub Region, tanggal "21 Des 2026", bahasa formal. Tampilan saja: kunci data, status, dan judul file Excel tidak berubah.
- Diuji di MySQL lokal data buatan (6 akun, desktop & HP), belum di data asli.

## 2026-12-22 malam · Audit tampilan: bug 1–7 + nomor 16
- Bug 1 Form Order dealer terdaftar tersimpan lagi (`apiTMOrderSave` closure membawa `$token`). Bug 2 DOS KONDISI tampilan lebar (kunci `statusCount` dobel di `api_export2.php`; perbaikan cc93765 sebelumnya tidak jalan). Bug 3 KPI Sales tanpa panel Rincian KPI tim. Bug 4 filter Region No Sale & Akses Tim (`data-nolabel`). Bug 5 filter Program di HP. Bug 6 Form Order: Tanggal & Sub Region satu baris masing-masing. Bug 7 `topnav.js` fit(): menu dirapatkan bertahap bila kelebihan lebar (sementara sampai menu desktop v5).
- Nomor 16: tombol export di halaman KPI dihapus. Export KPI semua orang (dulu tombol Admin di KPI) pindah ke EXPORT DATA › KHUSUS ADMIN › KPI LENGKAP. Panduan diperbarui.
- `page_header.js`: pita judul tidak terlewat saat pindah dari Beranda.
- Diuji di MySQL lokal dengan data buatan (desktop 1366 & HP 390), belum di data asli.

## 2026-12-22 malam · Perapihan menu Admin (hasil Audit-Menu-Admin-DSM.pdf, "gas semua")
- Bug SIMPAN Edit user: `form_kit.js` membandingkan elemen form (bukan id), galat & kolom kosong tampil di kaki popup, tombol MENYIMPAN…, `userEditor` mengunci tombol yang benar + anti kirim ganda, region yang dihapus dari Region Map harus dipilih ulang, panel & scroll kembali setelah simpan (`dsmAdminKeep`).
- Menu 47 → 42 panel, 9 kelompok (`admin_revision.js` GROUPS/MERGES): Kepemilikan Dealer, Region Dealer, Atur KPI, Cek Kesehatan jadi tab; kelompok HATI-HATI; checkpoint panel sendiri; sematan nama lama dialihkan (ALIAS). `v6RegionValidPanel` disembunyikan (window.DSM_SHOW_REGION_VALID).
- `dsmConfirm` opsi `ketik` & `alasan` (Pemulihan, Checkpoint, Kunci periode, Ganti induk, Hapus dealer).
- CEK KESESUAIAN: `apiDealerCocok` (`owner_snapshot.php`, sumber `dsm_attr`), UI di `owner_history.js`. Baca-saja.
- Beranda Admin: `apiAdminHome` + health, publish, akses (`aksesDiam_`). Chip masalah per kelompok.
- Ikon garis, satu judul per panel, kontrol tidak menimpa, tabel Akun muat di 1440 + kartu HP diperbaiki.
- Panduan: 5 topik yang tidak termuat sejak 19 Des hidup lagi, 7 topik baru, jalur menu diperbarui (juga di pesan lib).
- Koreksi audit: T2 (Dealer Tutup) ternyata sudah benar sejak sebelumnya; temuan itu muncul karena server tiruan.

## Format

### YYYY-MM-DD - Short title

AI:
Claude / ChatGPT / Other

Scope:
What area was changed.

Files:
- file1
- file2

Changes:
- change
- change

Validation:
- test performed
- result

Pending:
- unresolved item if any

---

### 2026-11-21 - Transaksi desktop: kalender ringkas, sejajar kolom kanan
- Mockup doc/mockup/2026-11-21/dsm-transaksi-kalender-tinggi.html tab "A · KECIL + POLA PENDEK" disetujui ("gass").
- Penyebab kalender satu layar penuh: trxSyncCal mengukur panel kalender lama yang sudah dibungkus ulang jadi <details> oleh foldDesktopPanels (tinggi 0) dan kolom kanan yang ikut melar karena grid stretch -> kalender terus dipanjangkan.
- Perbaikan: kotak tanggal ringkas (tanggal + unit satu baris, dealer di bawah, min 46px), grafik Pola Hari desktop maks 62px, kolom kanan align-self:start, trxSyncCal mengukur panel yang aktif dan menyejajarkan ujung kalender dengan ujung panel terakhir kolom kanan.
- Panel "Indeks hari per brand" (desktop) berganti judul "Pola SELL THRU per brand", isi tetap indeks, default terbuka. HP tidak diubah.
- Dites di harness lokal (CSS asli, 1500px), belum di aplikasi asli.

### 2026-11-21 - Klaim: perbaikan temuan review (Amien) sebelum produksi
- pc_blocked: filter is_demo (Demo dan Produksi tidak saling memblokir).
- link_files: validasi berkas (harus ada; belum terpakai + diunggah pengguna sendiri, atau milik dokumen yang sama) + update bersyarat + cek ulang. files_check dipanggil sebelum cek SHA di pn_submit dan pc_add_note. Berlaku untuk semua pemanggil (klaim, BA, transfer, petty cash, balik nota, setoran).
- pn_submit/pn_review/pn_setoran/pn_close: transaksi + lock_row (SELECT ... FOR UPDATE di MySQL) + perubahan status atomik (UPDATE ... WHERE state=... dicek rowCount), klaim reimburse dibuat setelah status terkunci -> tidak bisa ganda.
- pn_excess_claim: semua foto nota tersalin (LIMIT 1 dihapus).
- migrate_schema: membuat indeks dari schema.sql kalau belum ada (aman diulang).
- Transfer FT: status DONE + pn_start dalam satu transaksi, transfer ganda ditolak.
- Tes: 145 lolos (SQLite) termasuk 8 uji permintaan review. Race condition sungguhan (dua request paralel) dan FOR UPDATE belum dites di MySQL.

### 2026-11-20 - Klaim Perdin balik nota
- Perdin bisa diajukan di muka (tanggal masa depan, lampiran opsional); setelah transfer klaim tetap DONE dengan status nota WAIT/CEK/REV/SETOR/OK.
- Server: klaim/lib/pnota.php, api pn_submit/pn_review/pn_setoran/pn_close, kolom baru lewat migrate_schema. UI: detail klaim + layar #/pnota/<id>.
- Tes: 136 lolos (SQLite) + alur UI via browser lokal. Belum dites di MySQL asli.

# History

## 2026-11-19 - Popup detail dealer: tabel padat, TOTAL, tombol tutup, Kontak K3 (desktop)
- Mockup disetujui: doc/mockup/2026-11-19/dsm-popup-dealer-tabel-kontak.html (K3 + tutup A).
- assets/dealer_detail.css: font Inter konsisten, tabel Histori/Stok/Transaksi padat, TOTAL per kolom = warna header (Histori teal muda, bukan biru mockup), TOTAL Transaksi sticky di bawah, header Stok teal semua, style K3 dan tombol tutup.
- assets/dealer_detail.js: menu ⋯ diganti tombol merah TANDAI DEALER TUTUP + popover form (form asli dipindah, berfungsi dari semua tab); Kontak dibangun ulang jadi tabel K3 (tombol edit dan link asli dipindah, bukan dibuat ulang).
- assets/dsm.js: v8StokBrand / v8StokStatus (kotak warna brand + badge status di tab Stok, desktop saja).
- Dites hanya di harness (CSS asli + data palsu, Playwright), BELUM di DSM asli.

## 2026-11-19 - Fix DOS & Analisa padat tidak tampil
- Sebab: BRC (peta warna brand) ada di dalam IIFE index.php (script v7ux), tidak global -> v8PadTag berhenti di baris pertama. Tes Playwright sebelumnya memakai BRC global, jadi tidak ketahuan.
- index.php: window.V8BRC=BRC setelah definisi BRC. dsm.js v8PadTag memakai window.V8BRC; juga mengenali panel yang sudah dilipat jadi <details> (foldDesktopPanels).
- Dicek ulang di render tiruan dengan BRC tertutup (bukan global): 4 tabel ditandai.

## 2026-11-19 - DOS & Analisa: tabel padat "A + WARNA BRAND" (desktop, BELUM TERUJI di DSM asli)
- Mockup disetujui: doc/mockup/2026-11-19/dsm-dos-analisa-padat.html (opsi A + WARNA BRAND).
- assets/dsm.js: V8PAD + v8PadTag(root) — menandai table.v8pad hanya di panel: DOS per wilayah, DOS ringkasan brand, Dealer + TYPE, Dealer + Brand, Matriks dealer × brand, Per sales · bulan lalu vs bulan ini, Dealer Baru per Bulan. Kolom teks .v8t, kolom brand jadi kotak warna (BRC), ringkasan brand garis kiri warna brand, judul brand Matriks latar muda + garis atas. Dipanggil di akhir dosView & v6AnaDraw. Desktop saja.
- assets/table_theme.css: gaya v8pad (padding 3px 9px, 11px, judul & TOTAL abu muda #E6EBF1 garis 2px #15303F, judul angka rata kanan sejajar nilai, angka Inter tabular — bukan monospace, badge kondisi kotak kecil). Selektor #app x5 karena aturan table_dense.css (:not(#customerRows *)) ikut ber-id.
- Dicek di Playwright dengan CSS asli (render tiruan, bukan DSM asli): baris 22px (1 baris) / 34px (2 baris), header abu, rata kanan cocok.
- TIDAK dikerjakan: baris TOTAL baru di Matriks (usulan di mockup, belum dijawab user). HP tidak diubah. Tabel Analisa lain (Daftar telepon, Top peluang) tidak diubah.

## 2026-11-19 - Status dealer: file kunci format lama dihitung ulang (bug 12 status di halaman Dealer)
- Gejala (HP user, data s.d. 30 Sep): ringkasan status Dealer berisi 5 status baru (hampir semua 0) + label lama AKTIF/TURUN/PASIF/NONAKTIF/DI BAWAH MIN/BELUM ORDER/BANGKIT.
- Sebab: dsLocked_ memakai storage/status/<P>.json untuk periode lampau walau dibuat rumus sebelum Paket 3 (label lama).
- Perbaikan lib/dealer_status.php: dsLockOk_() — file kunci hanya dipakai bila semua status (total & per brand) termasuk DS_BASE; selain itu dihitung ulang dengan aturan sekarang dan ditulis ulang bila bulan sudah ditutup.
- Tes dealer_status_test 31 lolos (+2, termasuk file kunci label lama -> status baru & file ditulis ulang).

## 2026-11-19 - Status dealer: dealer yang sedang DIAJUKAN tutup tidak dihitung PROSPECT
- Keputusan user: "nonaktif" = pengajuan tutup yang belum disetujui (master dealer tidak punya penanda nonaktif lain; TUTUP sudah dikecualikan).
- lib/dealer.php dealerPendingClose_() (baris terakhir per dealer di Dealer_Tutup = PENGAJUAN). lib/dealer_status.php dsEligible_() = master minus TUTUP minus diajukan tutup; dsCount_ menghitung PROSPECT langsung dari dealer yang ikut dihitung (dulu: master dikurangi jumlah berstatus -> dealer tutup yang pernah order mengurangi dua kali). Dipakai Admin › Aturan Status (pratinjau dampak).
- assets/dealer_status.js stOf: dealer diajukan tutup yang statusnya PROSPECT (total / per brand) tidak dihitung; status lain (mis. ACTIVE) tetap dihitung.
- Tes: tools/tests/dealer_status_test.php 29 lolos (+3); stOf dicek di Node (6 kasus).
- Belum: daftar dealer per chip filter lama (dsm.js) masih memakai c.status apa adanya.

## 2026-11-19 - Klaim: kartu status pendek untuk semua peran
- klaim/assets/core.js: Beranda semua peran memakai .kc.kcs (±46 px). app.css: kartu tanpa angka (mis. Semua klaim, menu Super Admin) label langsung setelah ikon. Diuji Playwright: admin, fm, rgm, sa.

## 2026-11-19 - Klaim: draf di Beranda & Klaim saya, tambah nota cepat, kartu status pendek, ubah/hapus badan usaha (BELUM TERUJI di DSM asli)
- Mockup disetujui: doc/mockup/2026-11-19/dsm-klaim-draf-beranda.html, dsm-klaim-badan-usaha.html.
- Server (klaim/lib/claims.php): draft_list (draf milik pembuat, ringkasan nota/foto/belum lengkap), draft_note_add (satu nota ke draf; diolah seperti claim_save: bbm_notes, norm_gate, sync_files, claim_gate; isian boleh kosong, foto wajib, tanggal tidak boleh masa depan; Perdin/Uang makan/Reimburse PC tidak bisa). Validasi lengkap tetap saat kirim (claim_check, tidak diubah).
- Server (klaim/lib/core.php): entity_usage, entity_change (ganti nama / gabung di claim_lookup, claim_users (daftar koma, tanpa dobel), claims, claim_pc, claim_transfers; satu transaksi; dicatat di riwayat). klaim/api.php: draft_list, draft_note_add, entity_rename, entity_list (jumlah pengguna/klaim), entity_del (+ tujuan = gabung). draft_note_add & entity_rename diblok di Mode lihat.
- Tampilan: klaim/assets/draft.js (baru; kartu draf + lembar Tambah nota, isian ikut jenis: Tol gerbang, BBM jenis + hitung liter). core.js: draf di bawah kartu status Beranda pemohon (maks 3), kartu status pemohon lebih pendek (.kcs ±46px), angka draf di menu Klaim saya, Klaim saya: Draft jadi tombol ketiga di bawah FILTER (chip Draft dihapus; #/mine?tab=draft tetap jalan). admin.js saBu: Ubah/Hapus per baris, gabung. app.css ditambah di akhir.
- Catatan: nama fungsi pickFiles sempat bentrok dengan form.js -> diganti draftPick sebelum commit (form edit diuji tetap bisa tambah foto).
- Tes: klaim/tests/run.php 129 lolos (116 lama + 13 baru: draf & badan usaha). UI diuji Playwright di mode mandiri SQLite (dewi & sa): Beranda, tambah nota Tol & BBM, Klaim saya › Draft, form edit draf, ubah/gabung/hapus badan usaha.

## 2026-11-19 - Panaskan cache otomatis setelah publikasi (BELUM TERUJI di DSM asli)
- lib/warm.php (baru, dimuat api.php): warmNote_ mencatat apiDashboard/apiDOS yang bisa di-cache (akun + argumen) ke tabel dsm_warm (dibuat otomatis). warmRun_ dipanggil pekerja antrean (lib/publish_queue.php pqWork_) SETELAH ada publikasi: kombinasi 3 hari terakhir (maks 200, paling sering dulu) dihitung atas nama akun itu dengan sesi sekali pakai bertanda 'warm' (ditolak api.php seperti sesi bot), disimpan ke cache (format CS: untuk Dashboard), sesi dihapus.
- Rem: batas waktu (cron CLI 8 menit, lewat web 60 dtk), berhenti bila ada antrean publikasi / snapshot berganti (hasil lama tidak disimpan), yang sudah ada di cache dilewati, Telemarketing / nonaktif / wajib ganti PIN dilewati. Darurat: properti WARM_OFF = 1. Catatan > 14 hari dihapus.
- lib/rescache.php: dsm_cache_key_ menyimpan NIK untuk warmNote_ (sekali pakai).
- Tes tools/tests/warm_test.php (13): isi cache byte-sama dengan jawaban api.php atas nama akun yang benar, sesi selalu terhapus (juga saat error), semua rem.
- Butuh cron publish_worker.php (IT) agar andal; tanpa cron hanya ±60 dtk setelah publikasi lewat web.

## 2026-11-19 - Simpan kontak tidak membuang cache Dashboard + transaksi satu dealer (BELUM TERUJI di DSM asli)
- Cache apiDashboard: kontak dealer keluar dari kunci cache (lib/rescache.php DSM_CONTACT_PATCH = ['apiDashboard'], hasil audit: hp/alamat hanya di objek ber-id dealer di 3 tempat). Isi cache diawali "CS:<status kontak saat dihitung>"; status berbeda -> kontak terbaru (override) ditempel ke objek {id, hp/alamat/pic}, disimpan ulang. Darurat: properti CONTACT_PATCH_OFF = 1. api.php: baca/tulis cache memakai format ini. Fungsi cache lain TIDAK diubah.
- Tes tools/tests/contact_patch_test.php (11): hasil tempel byte-sama dengan hitung ulang (652 KB, ±9 ms), {} tetap {}, alur status sama/berubah.
- apiTransactions dengan dealer (popup): baris diambil per kode dealer dari dsm_st (lib/store.php dataRowsCustomer_; lib/publish.php custCodesFor_ = kode itu + induk + alias + kode lama/rantai), saringan lama tetap dipakai. Darurat/pembanding: properti TX_FAST_OFF = 1.
- Tes tools/tests/tx_customer_test.php (4): 189 kode, baris identik urutan & isi. BELUM teruji: txEffRaw_ (koreksi transaksi / kredit tetap ke penjual) pada subset dealer -> user bandingkan TX_FAST_OFF nyala/mati pada dealer yang punya koreksi.

## 2026-11-19 - Snapshot ringan (meta saja) untuk apiDealerContact (BELUM TERUJI di DSM asli)
- Probe popup: apiDealerContact 1,7 dtk untuk 0 KB = hampir seluruhnya memuat snapshot penuh.
- lib/data.php snapshot_meta_(): meta snapshot aktif dari file kecil <ACTIVE>-meta (meta MENTAH, dibuat sekali; tiap request tetap adaptMeta + kontak dealer terbaru, sama dengan snapshot_()). Bila snapshot penuh sudah dimuat di request itu -> dipakai. Telemarketing -> snapshot_() (meta di-scope). Darurat: properti META_LIGHT_OFF = 1.
- lib/api_contact.php apiDealerContact memakai snapshot_meta_(). lib/store.php: <ACTIVE/PREVIOUS>-meta tidak dihapus prune.
- Tes tools/tests/meta_light_test.php (9 lolos): 35 kombinasi role x dealer identik (termasuk revision & pesan tolak), kontak berubah tanpa publikasi, publikasi baru, file rusak, sakelar, Telemarketing.
- Catatan: bug sempat masuk saat menyisipkan komentar // di baris satu-baris (guard ikut jadi komentar) -> ketahuan oleh tes sebelum commit. Di file satu-baris pakai /* */.
- Berikutnya (belum): apiTransactions satu dealer baca baris dealer itu saja (kode alias/induk harus ikut) + sakelar pembanding.

## 2026-11-19 - Detail dealer lebih cepat: histori satu dealer + pengamat loading (BELUM TERUJI di DSM asli)
- Probe user (popup detail dealer): apiDealerHistory 4,7-6,4 dtk, apiDealerHistorySummary 5,1 dtk; pengamat DOM dsm.js:832 total 20,8 dtk (539x, maks 2,2 dtk).
- lib/api_menu.php dealerHistoryData_: bila filters.customer diisi (popup satu dealer), dealer lain dilewati sejak awal (daftar customer, cube ST, dan stockMoves_ memakai filter customer SQL ber-indeks). Dulu menghitung SEMUA dealer cakupan lalu membuang di akhir; hasil seharusnya identik. Darurat: properti HISTORY_FAST_OFF = 1. BELUM dijalankan (butuh DB lengkap) -> user bandingkan angka popup dengan sakelar nyala/mati.
- assets/dsm.js baris 832 (pengamat tanda "Memuat…"): document.querySelector('.v6loading,.v6skel') dulu dijalankan di SETIAP perubahan DOM (±5 ms per cek di halaman ±300 rb elemen). Sekarang dicek sekali tiap v6MarkLoading jalan (tanda hanya dibuat fungsi itu, satu-satunya pemanggil = pengamat ini). Uji browser tiruan: 300 sisipan di halaman besar 7.190 ms -> 38 ms; 6 langkah siklus tanda loading/skeleton identik dengan versi lama.

## 2026-11-19 - Biaya tetap per request: guard_ tanpa snapshot penuh (BELUM TERUJI di server)
- Sebab: api.php memanggil tmBeginRequest_() SEBELUM cek cache -> guard_() tanpa $db -> snapshot_() membaca & decode snapshot penuh di SETIAP request, termasuk jawaban dari cache (probe: apiPublishStatus 0 KB tetap ±0,5 dtk).
- lib/data.php: snapshot_people_() = meta.people snapshot aktif (sudah adaptMeta) dari file kecil <ACTIVE>-people (dibuat sekali dari snapshot penuh, tulis tmp+rename, salah id/rusak -> dibuat ulang). Bila snapshot penuh sudah dimuat di request itu, dipakai langsung. snapshot_forget_ ikut mengosongkan.
- lib/auth.php guard_(): tanpa $db memakai snapshot_people_() (sebelumnya snapshot_()). Dengan $db tidak berubah.
- lib/store.php storage_prune_: <ACTIVE>-people & <PREVIOUS>-people tidak dihapus.
- Darurat: properti PEOPLE_LIGHT_OFF = 1 -> kembali memuat snapshot penuh.
- Tes tools/tests/guard_light_test.php (11 lolos): 56 kombinasi role/Demo/admin/wajib ganti PIN/akun hilang = hasil & pesan identik; snapshot uji 47 MB: guard_ 389 ms -> 10 ms per request. Telemarketing tetap memuat snapshot di tmBeginRequest_ (perlu untuk scoping).

## 2026-11-19 - Cache hasil: kapasitas lebih besar + buang yang paling lama tidak dipakai (BELUM TERUJI di server)
- Ukur ?probe=1 (server): apiDOS 4,65 dtk dingin -> 0,86-1,0 dtk dari cache; apiExec 4,6 dtk; apiDashboard 0,8 dtk tapi 5,3 MB; fungsi kecil (apiPublishStatus 0 KB) tetap ±0,5 dtk = biaya tetap per request (dugaan: muat snapshot, belum dicek).
- lib/rescache.php: batas 300 file (dipangkas ke 200) -> 3000 file DAN 1024 MB (ubah lewat DSM_CACHE_MAX_FILES / DSM_CACHE_MAX_MB di config.local.php), dipangkas ke 80%. Cache yang dibaca di-touch, jadi pemangkasan membuang yang paling lama TIDAK DIPAKAI (dulu: paling lama dibuat).
- Kunci cache tetap per NIK: Admin membuka semua menu TIDAK memanaskan cache user lain.
- Tes: tools/tests/rescache_prune_test.php (8 lolos).
- DITAHAN: (A) pengamat DOM dsm.js:832 (probe 685 ms di DOS) tidak terulang di browser tiruan (±20 ms); dua versi perbaikan tidak lebih cepat -> butuh profil asli. (B) kontak dealer keluar dari kunci cache: apiDashboard ikut mengirim hp/alamat dealer -> nomor lama tampil sampai publikasi berikutnya; perlu cara lain (mis. terapkan kontak saat cache dibaca).
- Belum: panaskan cache otomatis per akun aktif setelah publikasi.

## 2026-11-19 - Fix form_kit: simpan form pop-up gagal diam-diam (BELUM TERUJI di DSM asli)
- Gejala: Simpan Perubahan di Edit kontak dealer (dan form pop-up lain) tidak menyimpan, tanpa pesan error. Sebab: form_kit.js memindahkan tombol simpan ke kaki pop-up, sedangkan handler lama memakai e.target.querySelector('button') lalu b.disabled=true -> null -> TypeError sebelum request terkirim. Bug masuk di ad1be2b (form_kit, 2026-11-18), ada juga di 141a887.
- Perbaikan: assets/form_kit.js saja. form.querySelector/querySelectorAll dilengkapi agar tombol yang dipindah tetap ditemukan di urutan DOM aslinya (penanda posisi). Isi form dan proses simpan tidak diubah.
- Tes: harness Playwright memakai adminContactForm asli + form_kit.js asli: sebelum fix rpc tidak terpanggil (TypeError), sesudah fix apiSaveDealerContact terpanggil dengan data benar. Urutan pencarian tombol dicek di 3 susunan form.
- Form lain berpola sama BELUM dites satu per satu (dealerEditor, userEditor, contactForm, v6BrEdit, v6DealerBrandEdit, v6DealerBrandCutover, panel upload). Wajib uji: simpan kontak dealer, Tambah dealer, Edit user, Ajukan perubahan kontak.

## 2026-11-19 - Gabung perubahan IT: publikasi lebih ringan (BELUM TERUJI di DSM asli / MySQL)
- Sumber: file IT (basis lama, sebelum Tahap 1-3 dan Paket 3) digabung SELEKTIF, bukan ditimpa.
- Diambil utuh: lib/js.php (jalan pintas js_norm/jkey/js_str/js_trim/text_), lib/data.php (memo di $GLOBALS + snapshot_forget_()), lib/store.php (movesHash_/movesCount_/movesStore_ pakai ulang baris dsm_move bila isi sama, chunk insert 5.000, storage_prune_later_, penjaga moveSafe di prune).
- lib/core.php: HANYA blok sort NOO jadi array_multisort (versi IT masih field Status Dealer lama, tidak dipakai).
- lib/api_import.php: HANYA tunggu kunci 'dsm_publish' 15 -> 40 dtk; kunci bernama tetap 15 dtk. with_lock_named_/antrean Tahap 3 dipertahankan.
- lib/publish.php: publish_memory_() (naik ke 2560M), penciutan $prior + snapshot_forget_() DIPASANG SETELAH hook jalur cepat/antrean (keduanya butuh $prior utuh), movesStore_ menggantikan movesWrite_, prune jalan setelah respons (storage_prune_later_) pada jalur penuh. publishMetaOnly_ tetap prune sinkron.
- Tes: php -l semua file; publish_fast_test (9), dealer_status_test (26); fuzz js.php 200 ribu iterasi + sort NOO 300 set acak = hasil sama dengan versi lama; tools/tests/moves_store_test.php (8, SQLite tiruan).
- BELUM diuji: MySQL asli (prune dengan dsm_move dipakai bersama, publikasi dua kali beruntun), penghematan memori snapshot_forget_() (pemanggil seperti apiSaveUser masih memegang $db, hematnya belum tentu sebesar klaim), RAM server untuk 2560M paralel.

## 2026-11-18 - Detail dealer desktop, konfirmasi DSM, header tabel Teal, BANGKIT dibuang (BELUM TERUJI di DSM asli)
- assets/dealer_detail.js/.css, assets/table_head.css baru; form_kit.js/.css (dsmConfirm, keterangan header); confirm() → await dsmConfirm() di 37 tempat (dsm.js, dealer_status.js, publish_queue.js, dealer_target.js, dealer_transfer_direct.js, portfolio_transfer.js, telegram_agent.js).
- dealer_status.js & page_tidy.js: BANGKIT dibuang. lib/core.php: ds.noo & ds.gap dikirim ke halaman. lib/publish_queue.php: pqWarm_.

## 2026-11-18 - Simpan cepat Tahap 3: antrean publikasi (BELUM TERUJI di DSM asli)
- lib/publish_queue.php + tools/publish_worker.php baru; lib/publish.php (tunda ke antrean), lib/api_import.php (upload via antrean), api.php (require + 3 API).
- assets/publish_queue.js/.css baru, dimuat di index.php; assets/dsm.js (panel Admin), assets/admin_revision.js (grup Data Harian).
- Mockup disetujui: doc/mockup/2026-11-18/dsm-publikasi-data.html.

## 2026-11-18 - Simpan cepat Tahap 1+2 (BELUM TERUJI di DSM asli)
- lib/api_import.php: kunci simpan bisa diberi nama; lib/api_telemarketing.php, api_contact.php, api_tutup.php pakai kunci sendiri.
- lib/publish.php: jalur publikasi cepat (ganti master saja) untuk KPI/target/user/kontak bila atribusi tidak berubah; lib/store.php prune menjaga mutasi stok yang masih dipakai.
- lib/api_kpi.php, dealer.php, bulk.php, users_bulk.php, api_import.php: simpan dibungkus publishLight_().
- tools/tests/publish_fast_test.php baru (9 lolos).

## 2026-11-18 - Status dealer Paket 3: frekuensi order 3 bulan closing (BELUM TERUJI di DSM asli)
- lib/dealer_status.php: mesin pola 6 bulan diganti aturan frekuensi (ACTIVE/PASSIVE/IDLE/INACTIVE/PROSPECT), konfigurasi baru DEALER_STATUS_RULES_V3 (win, act, inact, since, off). Ringkasan per brand menghitung PROSPECT.
- assets/dealer_status.js + .css: tampilan HP Opsi A (kartu DA bulan ini + daftar status + label NOO); panel Admin › Pengaturan Brand › Ambang Status ditulis ulang (RUMUS STATUS / BRAND / CEK DAMPAK). Desktop tetap kartu lama (page_tidy).
- lib/core.php (statusInfo.rule), lib/api_menu.php (filter status), lib/api_analisa.php + assets/dsm.js + assets/page_tidy.js: nama status baru dikenali.
- tools/tests/dealer_status_test.php ditulis ulang: 26 lolos.

## 2026-11-05 - Fitur Presentasi DSM tahap 1 (BELUM TERUJI di DSM asli)
- Menu baru "Presentasi" (ASM, RGM, Head of Sales, COO/CCO/BOD, Admin, Super Admin; Admin ikut atas rekomendasi, perlu dikonfirmasi user). Grup ANALISA di drawer Lainnya.
- File baru: `assets/presentasi.js`, `assets/presentasi.css`. Perubahan kecil: `index.php` (titles, route render, ikon, tag script/link, grup drawer), `assets/telemarketing/tm.js` (`tmMenuAllowed`).
- Data slide dari `apiExec` (sumber yang sama dengan Beranda), jadi cakupan role mengikuti server. Tidak ada RPC atau tabel baru.
- Slide tahap 1: Sampul, Kartu indikator, Heatmap region, Brand nasional, Kartu region, Tren akumulasi, ASM teratas/terendah, Penutup, plus Slide teks buatan user. Edit judul/analisa/teks tambahan/catatan presenter tersimpan di localStorage perangkat.
- BELUM: Review Mingguan (tombol dinonaktifkan), modul Dealer, DOS, KPI, Analisa, Telemarketing, Klaim, ekspor PPTX. Mockup disetujui: dsm-presentasi-v3.html.
- Dites hanya dengan data tiruan di Playwright (render slide, navigasi, slide teks, tampilan HP). Belum dicoba dengan data/role asli.

## 2026-10-29 - Modul DSM Klaim masuk ke repo (folder klaim/, BELUM TERUJI di MySQL DSM)

AI:
Claude

Scope:
Integrasi modul Klaim (pengajuan, approval, BA, petty cash, BBM) ke DSM. Rancangan disetujui user 2026-10-29. Branch `feat/klaim`, belum ada push/merge ke `dev`.

Files:
- klaim/ (baru: api.php, index.php, migrate.php, lib/, assets/, sql/, tests/, README.md, CHECKLIST_TES.md)
- lib/core.php, lib/users_bulk.php, lib/totp.php, lib/auth.php, lib/api_main.php
- index.php

Changes:
- Posisi baru `OPERASIONAL` (level 0.5, di bawah SALES): tanpa bawahan sehingga `PortalCore::scope()` hanya mengembalikan dirinya sendiri (tidak melihat data sales). Dikecualikan dari wajib Region_Map. Template user massal menerimanya (hanya Super Admin).
- 2FA wajib untuk OPERASIONAL (totp.php).
- Sesi 1 hari tanpa aktivitas (sliding) KHUSUS akun yang memegang peran FM/FT di tabel `claim_users` (`klaimFinance_`, `deviceIdleMs_($role,$nik)`). Posisi lain tidak berubah.
- `apiBootstrap` mengembalikan `user.klaim` (peran Klaim bila ada). Tombol menu `DSM Klaim` hanya muncul bila ada akses; OPERASIONAL langsung dialihkan ke `klaim/` setelah login.
- Klaim memakai token DSM (header X-DSM-Token -> `authSession_`), tidak punya login sendiri. Peran Klaim disimpan di `claim_users` (kunci NIK) dan diatur Super Admin DSM di dalam Klaim. Super Admin DSM otomatis dapat akses SA Klaim.
- Tabel `claim_*` dibuat additive lewat `klaim/migrate.php` (tidak menghapus apa pun, tanpa pengguna uji). `install.php` lama dan reset data dihapus/dinonaktifkan di mode DSM.

Validation:
- php -l semua file yang diubah lolos; tes backend Klaim 59 lolos (SQLite, mode mandiri).
- Alur token/NIK/peran diuji di sandbox dengan DSM palsu (stub `authSession_`): tanpa token ditolak, Super Admin auto-provision, NIK tak dikenal ditolak, login & reset dimatikan.

Pending:
- Belum dijalankan di MySQL DSM sungguhan (lewat Laragon): jalankan `php klaim/migrate.php`, tes login OPERASIONAL + 2FA, menu DSM Klaim, dan CHECKLIST_TES.md.
- Angka konfigurasi (ambang BA, N hari, tarif, tenggat petty cash, harga BBM) diisi ulang saat live.
- `test_mode` Klaim default aktif (Super Admin bebas melompati tahap): WAJIB dimatikan sebelum live.

---

## 2026-10-19 - Fase 3 langkah 2: resolver Effective Sales di publish (BELUM TERUJI)

AI:
Claude

Scope:
Fase 3 (Request #15, #17 bagian fondasi). Rancangan: doc Rancangan Phase 3 (disetujui user 2026-10-19). Hanya fondasi backend; belum ada menu/UI.

Files:
- lib/tx_effective.php (baru)
- lib/publish.php
- api.php

Changes:
- `effectiveRows_()` dipanggil di `publish_` sebelum `PortalCore::build`: NIK file ST -> pemilik dealer-brand menurut tanggal (`portfolioResolveRows_`) -> koreksi manual per transaksi. Dihitung ulang tiap publish, jadi tahan upload ulang. Data ST mentah tidak ditulis ulang oleh resolver.
- `txKeys_()`: kunci transaksi stabil tanpa NIK (ID_BARIS bila ada; cadangan memuat SJ/SKU/dealer asli/tanggal/qty/amount + nomor urut kembaran) plus sidik jari baris.
- Tabel baru `dsm_txcorr` (dibuat otomatis, saat ini kosong). Koreksi yang tidak cocok (baris hilang, sidik jari berubah, NIK tidak aktif) tidak diterapkan diam-diam dan dilaporkan sebagai yatim di catatan publish.
- Catatan publish memuat jumlah baris yang disesuaikan resolver (untuk melihat dampak publish pertama).
- Saklar darurat: prop `TXEFF_OFF` = '1' mematikan resolver.
- `ptPartsForPublish_` sengaja TIDAK diubah: transfer masih menulis ulang partisi ST sampai enam pembaca baris mentah (api_menu x2, api_export2, preview api_portfolio dan api_dealer_transfer_direct) dipindah ke resolver (langkah 5).

Validation:
- php -l (3 file) lolos.
- Harness stub: kunci tidak berubah oleh NIK/urutan, baris kembar dibedakan, koreksi menempel, baris hilang/sidik jari berubah jadi yatim, saklar off = perilaku lama.
- Belum diuji di aplikasi nyata.

Pending:
- Uji nyata: publish ulang lalu baca catatan jumlah baris disesuaikan; bandingkan total per Sales bulan tanpa transfer; transfer lalu upload ulang bulan sama.
- Langkah 3 berikutnya: tabel pengecualian atribusi + menu KOREKSI TRANSAKSI.

---

## 2026-10-19 - Fase 1 (bagian 1): Bug #1-#5 dan Transfer Dealer menu native

AI:
Claude

Scope:
Fase 1 dari rencana 3 fase (docs/claude-handoff/revisi-bug.md + request-revisi.md #1). Baseline kode: 76cb12b. Bug dan request dikerjakan terpisah, satu commit per item.

Files:
- index.php
- assets/telemarketing/tm.js
- assets/dealer_transfer_direct.js
- assets/transfer_ui_hotfix.js
- assets/admin_revision.js
- assets/admin_revision.css
- assets/searchable.js (hanya bump versi cache loader)

Changes:
- Bug #1 + Request #1 (21527e1): Transfer Dealer jadi menu native di grup LAINNYA (`PAGE==='transfer'`, `titles`, `GROUPS.lain`, `menuIcon`, `transferDealerPage()`), gate role ASM/RGM/ADMIN/SUPER ADMIN di `tmMenuAllowed()`. Mekanisme clone DOM / FAB / modal (`roleBoot`, `addRoleFab`, `openRole`, `injectRoleMenu`) dihapus; diganti `openPage(containerId)`. Tab Approval tampil hanya jika backend `canApprove`. Backend tidak diubah.
- Bug #2 dan #3: sudah tertangani `portalSalesSearch()` + `addStyle()` di transfer_ui_hotfix.js (dipertahankan); akar masalah `.pb{overflow-x:auto}` memaksa overflow-y auto. Dikonfirmasi user.
- Bug #5 (8772ad1): di mobile (<=760px) tab kategori Admin diganti satu tombol + popup bottom-sheet. Desktop tidak berubah.
- Bug #4 (5429a76): panel Admin berperan sebagai baris daftar; isinya dipindah (bukan di-clone) ke satu area `.dsmDetailHost` di bawah daftar, satu panel aktif sekaligus. Percobaan awal 8772ad1/d0ee9ed (scroll, CSS order) digantikan.
- Cache loader: dealer_transfer_direct.js dan transfer_ui_hotfix.js ?v=20261019a; admin_revision.js/css ?v=20261019d.

Validation:
- Syntax: php -l, node --check.
- Bug #4/#5 diuji di Chromium memakai harness statis (CSS asli index.php + foldAdminFeatures + admin_revision.js, panel dummy) pada 1440px dan 390px.
- Dikonfirmasi manual oleh user di app lokal: Bug #1 (sisi Admin), #2, #3, #4, #5.

Pending:
- Bug #1 per role ASM/RGM/Sales belum dites sistematis.
- Request #10 (sembunyikan panel Transfer Dealer lama di Admin, termasuk tab Via Excel), #11 (satu tab APPROVAL), #12 (hapus NOTIFIKASI KHUSUS), serta Request #2-#5 belum dikerjakan.
- Catatan arsitektur: halaman Admin punya dua lapis kategori (foldAdminFeatures di index.php + admin_revision.js yang meng-override); jangan menambah lapisan ketiga.

---

## 2026-10-17 - Transfer Dealer mobile + ASM/RGM approval + Transfer Sales entry

AI:
ChatGPT

Scope:
Dealer ownership transfer UX, role workflow, approval, and standalone Sales transfer entry

Files:
- `lib/api_dealer_transfer_direct.php`
- `assets/dealer_transfer_direct.js`
- `assets/searchable.js`
- removed `assets/dealer_transfer_direct_hotfix.js`

Changes:
- Simplified Transfer Dealer so Sales tujuan is selected once at the top; dealer rows are checklist-only and no longer show duplicate per-row/bulk destination controls.
- Added searchable Sales sumber and Sales tujuan using the shared DSM searchable-combobox behavior.
- Added a dedicated mobile rendering: compact dealer rows, stacked source/destination fields, filter controls, and a sticky selected-count / Preview action.
- Removed the clipping behavior around the Transfer Dealer Admin panel and kept the dealer table as its own scroll area on desktop.
- Added ASM and RGM access. They can prepare and preview a transfer, but submission creates a PENDING request and does not change ownership.
- Added Admin approval/rejection inside Transfer Dealer. Approval revalidates current ownership and then executes through the existing canonical transfer engine; rejection requires a note.
- Added request statuses PENDING / APPROVED / REJECTED / FAILED with audit metadata in `_dealer_transfer_requests`.
- Added a standalone `Transfer Sales` entry under Pengguna & Akses before Admin grouping. It launches the existing Alihkan Portofolio engine for resign, mutation, stop-rangkap, or long leave, including target/actual handling.
- Removed the temporary dealer-transfer hotfix because its behavior is now integrated into the main transfer UI.

Validation:
- Changes were written only to branch `dev`.
- `main` and Amin's final repository were not touched.
- Transfer execution still routes through `transferRows_` + `apiCommitDealerTransfer`; ASM/RGM requests do not execute that commit until Admin approval.

Pending:
- Pull latest `dev`, hard refresh, then smoke-test: Admin direct transfer, ASM request, RGM request, Admin approval/rejection, mobile scroll/sticky action, and Transfer Sales menu entry.

---

## 2026-10-17 - Direct dealer transfer in Admin

AI:
ChatGPT

Scope:
Dealer Admin operational transfer workflow

Files:
- `api.php`
- `lib/api_dealer_transfer_direct.php`
- `assets/dealer_transfer_direct.js`
- `assets/searchable.js`

Changes:
- Added a direct in-app workflow inside the existing Transfer Dealer panel while preserving the existing Excel upload workflow in a separate tab.
- Added compact table selection for large dealer portfolios with search, area/brand filters, 25/50/100 row page size, select-all filtered results, pagination, per-row receiving Sales, and bulk receiving-Sales assignment.
- Direct transfer uses the existing `transferRows_` validation and `apiCommitDealerTransfer` commit engine, so permission checks, effective-dated ownership, dealer-brand assignment history, audit, checkpoint, and rollback remain one canonical path.
- Dealer-brand split ownership is preserved: only brands currently owned by the selected source Sales are transferred; `BRAND=ALL` is used only when the source owns every primary brand and the generic Master Customer owner.
- Current MTD actual is displayed as selection context only; original raw transactions are not rewritten.
- Transfer Dealer does not redistribute Sales targets. Resign, full mutation, stop-rangkap, or transitions that must move targets/actual/status together remain the responsibility of Alihkan Portofolio.

Validation:
- API whitelist and demo write protection were extended only for the new direct-transfer staging endpoint.
- Existing `apiIndukBulkTemplate` route was explicitly preserved after API wiring review.
- Changes were written only to branch `dev`; `main` and Amin's final repository were not touched.

Pending:
- Pull `dev` and smoke-test the direct Transfer Dealer tab in Laragon before using it on live operational data.

---

## 2026-10-17 - KPI Khusus period selector

AI:
ChatGPT

Scope:
KPI Khusus Admin period navigation

Files:
- `assets/kpikhusus_period.js`
- `assets/searchable.js`

Changes:
- Added an independent month selector to KPI Khusus, matching the behavior/range used by Atur KPI reguler.
- KPI Khusus no longer has to stay locked to the currently selected report period.
- Period changes reload KPI Khusus with fresh private state so editor/target drafts from the previous month cannot leak into another month.
- Daftar Orang, Editor KPI Khusus, Aturan Poin DOS, Target SO, preview, and save continue to use the loaded KPI Khusus period.

Validation:
- Changes were written only to branch `dev`.
- `main` and Amin's final repository were not touched.
- Local Laragon smoke test is required after pulling the latest `dev`.

Pending:
- Confirm period switching from the KPI Khusus screen in Laragon.

---

## 2026-10-17 - Admin focus, KPI compact, and portfolio transfer implementation

AI:
ChatGPT

Scope:
Admin UI / Edit User / KPI Khusus / portfolio ownership transfer

Files:
- `api.php`
- `assets/searchable.js`
- `assets/admin_revision.css`
- `assets/admin_revision.js`
- `assets/admin_portfolio_guard.js`
- `assets/portfolio_transfer.js`
- `lib/dealer_brand.php`
- `lib/portfolio_core.php`
- `lib/api_portfolio.php`

Changes:
- Added the approved Admin category structure with a dedicated Upload Harian group while retaining Sistem.
- Added Admin Focus Mode; inactive panels are dimmed and the active panel uses a soft version of its group color.
- Polished Edit User and made Region portofolio rangkap blank/disabled when rangkap Sales is off.
- Added the four-stage Alihkan Portofolio flow: Penerima, Bagi Dealer, Target & Aktual, and Preview.
- Supports multiple receiving Sales, per-dealer allocation, bulk assignment, and dealer-brand ownership preservation.
- Moves and merges active/future targets from Target_Input, Target_Periode, and manual KPI Khusus SO target storage.
- Current-period ST attribution is rebuilt from effective dealer-brand ownership without rewriting the original uploaded raw source.
- Added atomic rollback coverage around portfolio transfer data changes.
- Added Edit User guard so an active rangkap portfolio cannot be switched off directly without the portfolio transfer flow.
- Added compact KPI Khusus accordion/focus editing, weight progress treatment, and a visible fixed rule `Ada SO tapi stok 0 = 0` in the editor.

Validation:
- Changes were written only to branch `dev`.
- `main` and Amin's final repository were not touched.
- Repository compare confirms `dev` is ahead of the prior reconciliation baseline and the expected changed/new files are present.
- Local Laragon runtime validation is still required after pulling `dev`.

Pending:
- Run smoke tests in Laragon for Admin navigation, Edit User, KPI Khusus, and a non-production portfolio-transfer scenario before merging anywhere else.

---

## 2026-10-17 - Claude handoff reconciled with current repository

AI:
ChatGPT

Scope:
AI context synchronization / repository documentation

Files:
- `CLAUDE.md`
- `doc/ai/CURRENT_STATE.md`
- `doc/ai/CLAUDE_SYNC.md`
- `doc/ai/HANDOFF.md`
- `doc/ai/CHANGELOG_AI.md`

Changes:
- Reconciled Claude's previous final DSM handoff against the current `dev` branch and approved decisions.
- Declared `aryhidayattt/dsm` branch `dev` as the canonical current development state.
- Added `CURRENT_STATE.md` with verified repository state and known documentation/code drift.
- Added `CLAUDE_SYNC.md` explaining what Claude's previous session is behind on.
- Updated `CLAUDE.md` so Claude must read current repository context before coding.
- Removed the obsolete pending item about connecting ChatGPT to GitHub.
- Documented that the old numbered ZIP/package workflow is historical rather than canonical.
- Documented the newer secret model: tracked `config.php` loads ignored `config.local.php`.
- Documented current Telemarketing KPI and KPI Validation decisions that are newer than parts of the existing implementation.
- Documented known notification permission mismatch.
- Documented that the AI Assistant backend in the current repository is materially ahead of the older handoff description.

Validation:
- Compared Claude handoff against the current `dev` code and repository AI docs.
- Verified current KPI Khusus v2 code, PWA/push code, Telemarketing modules, Form Order implementation, config separation, and AI Assistant backend are present in the repository.
- No application source code was modified during this synchronization.

Pending:
- Future application changes should use `dev` plus current AI documentation as baseline.
- Known implementation gaps remain to be addressed only when explicitly requested.

---

## 2026-10-17 - Development repository initialized

AI:
ChatGPT

Scope:
Git / development workflow

Changes:

- Created private DSM development repository.
- Created separate `main` and `dev` branches.
- `main` defined as stable baseline.
- `dev` defined as active development branch.
- Local secret configuration separated from tracked configuration.
- `config.local.php` excluded from Git.
- `config.local.example.php` added as safe configuration template.
- Development repository kept separate from Amin's final DSM repository.

Validation:

- Git working tree clean.
- `dev` successfully pushed to `origin/dev`.
- `config.local.php` is ignored by Git.

---

### 2026-11-19 - Tooltip sel brand Daftar Dealer (penyebab sebenarnya)

- `assets/page_tidy.js` dealerCells(): sel brand disusun ulang dan elemen .v6pc (pemegang data-v6tip) dibuang, jadi tooltip hilang. Sekarang data-v6tip dipindah ke pembungkus baru .ptC.

### 2026-11-19 - Tooltip tabel hilang (bug) + filter Daftar Dealer satu baris

- `assets/dsm.js` v6Tip: simpanan tooltip tidak lagi dikosongkan total; kalau > 150.000 hanya yang paling lama dibuang (sisa 70.000 terbaru), jadi render terakhir selalu utuh. (Versi 80000+clear masih hilang karena tabel dirender beberapa kali saat dibuka.) Penyebab: daftar 3.831 dealer × brand membuat > 6000 tooltip, simpanan dikosongkan di tengah render sehingga baris atas kehilangan tooltip. Bukan dimatikan demi kecepatan.
- `assets/page_tidy.css`: filter Daftar Dealer desktop satu baris (cari, region, brand, order, FILTER LAIN, KOLOM, RESET, jumlah dealer), tinggi 32px, jarak dirapatkan. Mockup dsm-daftar-dealer-filter-rapat.html.

### 2026-11-19 - Daftar Dealer padat (opsi C)

- `assets/table_theme.css`: tabel Daftar Dealer (desktop) padding 3px 9px, huruf 11px, info kedua 9.5px; judul & TOTAL kolom non-brand abu muda #E6EBF1, kolom brand tetap warna brand. Mockup dsm-daftar-dealer-padat.html.

### 2026-11-19 - History: panel Ber-promotor senada Summary, dua panel bawaan tertutup

- Mockup disetujui: doc/mockup/2026-11-19/dsm-promotor-lipat.html.
- `assets/dsm.js`: panel Ber-promotor vs Non promotor pakai gaya panel Summary (ungu muda, garis kiri, bulatan panah); Summary History Dealer bawaan tertutup (buka/tutup diingat: dsm_hsum_open). Summary baru dimuat saat dibuka (lebih ringan).
- `assets/dsm.css`: tabel promotor judul & TOTAL abu kebiruan #DCE6F2, aksen ungu hanya di baris data.
- Filter History desktop: mockup dsm-history-filter-desktop.html (A–F) DITUNDA oleh user.

### 2026-11-19 - History: ringkasan Ber-promotor vs Non promotor bisa dilipat

- `assets/dsm.js` v6HistPromCompare: jadi <details>, bawaan tertutup; buka/tutup diingat per perangkat (localStorage dsm_hpc_open).
- `assets/dsm.css`: panah lipat di judul.

### 2026-11-19 - History Dealer per Brand + Summary: gaya "Gabungan 1+7+9"

- Mockup disetujui: doc/mockup/2026-11-19/dsm-tabel-gaya.html (pilihan ★ Gabungan 1 + 7 + 9).
- `assets/table_theme.css`: khusus #dealerHistoryRows & #historySummaryPanel — semua sel bergaris, padat (11px), angka monospace, judul identitas & TOTAL kiri abu muda (#E6EBF1) dengan garis tebal, TOTAL kolom brand ikut warna indikator. Warna brand & indikator tidak diubah.
- `assets/dsm.js` v7HistStatusBar(): garis status dealer di kiri baris History (status dari REPORT.customers = bulan berjalan) + keterangan warna di bawah tabel.
- Tabel halaman lain TIDAK diubah.

### 2026-11-19 - Tema tabel satu warna + tombol TUTUP popup dealer desktop

- `assets/table_theme.css` (baru, dimuat di index.php): tabel `tpT` di POPUP saja; semua halaman menunggu mockup History Dealer per Brand header petrol, isi putih, warna brand/indikator jadi kotak kecil di judul kolom, baris TOTAL petrol; histori bulanan popup: periode dipilih kuning lembut + garis amber, kolom TOTAL abu tipis. Mockup doc/mockup/2026-11-19/dsm-dealer-histori-tabel.html.
- `assets/dealer_detail.js/.css`: tombol TUTUP menempel di bawah popup dealer desktop.

### 2026-11-19 - Tab STATUS: pola 12 bulan lebih cepat, tabel lama tidak muncul saat memuat

- `lib/api_menu.php` apiDealerP12: jalur ringan (dealer di cakupan menurut master / penugasan TM) tanpa menghitung detail dealer lengkap; selain itu tetap cek lengkap via apiDealerDetail.
- `assets/dealer_status.js/.css`: selama memuat, tabel 3 bulan lama disembunyikan (hanya tulisan memuat).

### 2026-11-19 - Popup dealer: tab langsung tampil saat memuat + tabel desktop rapi

- `assets/dsm.js` detail(): dealerTabs/tmDealerActions/contactPanel dipanggil sebelum transaksi dimuat (sebelumnya menunggu transaksi selesai, jadi tampilan lama sempat muncul).
- `assets/dealer_detail.css`: di popup desktop kolom pertama tabel tidak menempel (bayangan/garis yang terlihat menabrak hilang), ukuran huruf seragam.

### 2026-11-19 - Popup dealer desktop v2 (mockup dsm-detail-dealer-desktop-v2.html)

- `assets/dealer_detail.js/.css`: tombol HUBUNGI (Telepon / WhatsApp / Lihat semua kontak) di samping CATAT ORDER; tab gaya segmen abu penuh; tab HISTORI disembunyikan di desktop (HP tetap); alamat keluar dari Ringkasan.
- `assets/dsm.js`: panel kontak menampilkan alamat + nomor juga di desktop (tab KONTAK).
- `assets/dealer_status.js/.css`: tab STATUS desktop pakai pola 12 bulan (baris grid), data diambil saat tab dibuka.

### 2026-11-19 - Popup dealer desktop: tab dipasang (sesuai mockup 2026-11-18)

- `assets/dsm.js` detail(): `dealerTabs()` sekarang dipanggil juga di desktop (sebelumnya hanya HP, jadi tab RINGKASAN/STATUS/HISTORI/STOK/TRANSAKSI/KONTAK tidak muncul di desktop). Gaya tab desktop sudah ada di dealer_detail.css (.modal.ddX .dealerTabs).

### 2026-11-19 - Alat ukur performa (PROBE) ke Admin Super Admin

- `assets/dsm.js`: panel "Alat ukur performa" di Admin › Sistem (hanya Super Admin), tombol NYALAKAN/MATIKAN per perangkat (localStorage dsm_probe) lalu muat ulang.
- `assets/perf_probe.js`: hanya teks petunjuk. Alat tetap mati bawaan; ?probe=1/0 masih jalan.

### 2026-11-19 - Tab STATUS dealer di HP: 12 bulan

- `lib/dealer_status.php`: `dsP12_()` pola 12 bulan per dealer (total + per brand, retur dihitung bersih, brand dimatikan tidak masuk total).
- `lib/api_menu.php`: apiDealer menambah `ds.p12`.
- `assets/dealer_status.js` + `.css`: tampilan kartu baris 12 bulan khusus ≤760px; desktop tetap.
- `tools/tests/dealer_status_test.php`: +5 tes (36 lolos).

### 2026-10-19 - Peringatan tabrakan (Alihkan Portofolio) + Riwayat Transfer & tombol Batalkan
AI:
Claude

Scope:
- Langkah 1 Alihkan Portofolio: bila ada perubahan pemilik dealer yang lebih baru dari tanggal efektif -> kotak peringatan + tombol "Pakai tanggal X" (backend: ptConflicts_ di preview).
- Admin > Riwayat Transfer: daftar perubahan terbaru (Transfer Dealer & Alihkan Portofolio) dengan tombol Batalkan. Undo = restore sheet "sebelum" (Master_Customer, Dealer_Assignment_History, Dealer_Brand_Assignment; + Target_Input/Target_Periode/Portfolio_Exit/_kk_target utk portofolio) HANYA bila hash kondisi "sesudah" masih sama (tidak ada perubahan lain sesudahnya) + publish ulang. Pelaku atau Super Admin; alasan >= 5 karakter; audit TRANSFER_UNDO.
- Tidak dapat dibatalkan: portofolio yang menonaktifkan akun (Resign), pembuatan akun VACANT tidak ikut dikembalikan, perangkat yang sudah dicabut tidak kembali.

Files:
- lib/transfer_undo.php (baru), lib/bulk.php (apiCommitDealerTransfer register), lib/api_portfolio.php, api.php (require + whitelist + write fn), index.php (panel Riwayat Transfer), assets/portfolio_transfer.js, assets/admin_revision.js, assets/searchable.js

Validation:
- php -l, node --check (+inline). Tes stub undo (register/list/undo/ditolak bila ada perubahan lain/dua kali). BELUM TERUJI di app nyata (khususnya undo portofolio + _kk_target + publish).

---

### 2026-10-19 - VACANT otomatis + audit #9 (alasan pengalihan) + whitelist API
AI:
Claude

Scope:
- Alihkan Portofolio: tombol "Alihkan semua ke VACANT <area>"; akun `VAC-<AREA>` dibuat otomatis (Master_Sales, POSISI SALES, tanpa login/PIN, atasan = atasan sumber / ASM sendiri bila rangkap) lewat apiPortfolioEnsureVacant; VACANT lama dipakai ulang (cocok per area, case-insensitive). Sumber VACANT -> penerima Sales baru (VACANT tidak jadi kandidat penerima sesama VACANT).
- Daftar user Admin menyembunyikan VACANT (chip "Tampilkan VACANT (n)"); NIK `VAC…` tidak bisa dibuat manual (apiSaveUser).
- #9: kategori alasan dikirim ke backend (PT_REASONS). Resign (Sales, bukan VACANT, bukan future) -> nonaktif akun; Cuti panjang -> tidak menonaktifkan & tidak mematikan flag Sales; sisa target di sumber hanya untuk periode efektif pada mode tanggal tertentu. Audit mencatat kategori + tanggal efektif.
- api.php: apiPortfolioAssets & apiPortfolioEnsureVacant didaftarkan ke DSM_ALLOWED/DSM_WRITE_FNS (tanpa ini cek "rangkap kosong" di Edit User akan gagal).

Files:
- lib/api_portfolio.php, lib/api_import.php, api.php, index.php (isVacUser, filter daftar user), assets/portfolio_transfer.js, assets/searchable.js

Validation:
- php -l, node --check (+ inline scripts), tes stub ptFindVacant_/ptVacantNik_. BELUM TERUJI di app nyata (pembuatan akun VACANT + publish, laporan ASM menjumlah VACANT).

---

### 2026-10-19 - Edit User: tampilan baru + berhenti rangkap Sales satu proses bila portofolio kosong
AI:
Claude

Scope:
- ASM/RGM dengan rangkap Sales yang tidak punya dealer, target, maupun aktual MTD boleh di-uncheck lalu Simpan (sekali proses). Jika masih ada aset -> tetap wajib Alihkan Portofolio.
- Edit User: hero (avatar/nama/NIK/role), kartu bergradasi, fokus input, wilayah tugas Admin jadi kartu chip (hanya tampil untuk ADMIN), tombol simpan gradient.

Files:
- lib/api_portfolio.php (ptAssets_, apiPortfolioAssets), lib/api_import.php (apiSaveUser: guard backend), assets/admin_portfolio_guard.js, assets/admin_revision.js/.css, assets/searchable.js

Validation:
- php -l, node --check. BELUM TERUJI di app nyata (guard backend baru menolak uncheck bila ada dealer/target/aktual dan belum "exited").

---

### 2026-10-19 - Alihkan Portofolio: split target dengan sisa di Sales lama (tanggal tertentu)
AI:
Claude

Scope:
Mode tanggal tertentu: kolom "Tetap di <Sales lama>" per target. Penerima + sisa wajib = target asal (total ASM tidak berubah). Target penerima di-merge (ditambah), sisa tetap di source (Target_Input, Target_Periode, KK SO).

Files:
- lib/api_portfolio.php (ptAlloc_ keep, ptMoveWide_/ptMoveLong_/ptMoveKk_), assets/portfolio_transfer.js, assets/searchable.js

Validation:
- php -l, node --check, tes logika ptAlloc_/ptMoveLong_ dengan stub (200 -> 130 sisa + 70 ke B; 125 ditolak). BELUM TERUJI di app nyata. Pemotongan aktual per tanggal (A sampai tgl-1, B mulai tgl) belum diverifikasi -> cek bersama Phase 3.

---

### 2026-10-19 - Alihkan Portofolio: pilih periode efektif mundur
AI:
Claude

Scope:
"Berlaku mulai" bisa memilih periode 1-6 bulan ke belakang (YYYY-MM), selain bulan berjalan / bulan depan.

Files:
- lib/api_portfolio.php (ptEffective_, ptPeriodOptions_, ptPeriods_, ptDealers_ multi-periode, publish ST parts semua periode sejak efektif), assets/portfolio_transfer.js, assets/searchable.js

Changes:
- Ownership efektif sejak tanggal 1 periode terpilih; target >= periode itu ikut dipindah (logika existing); aktual dihitung sejak periode itu; ST parts di-publish ulang untuk setiap periode dari efektif s/d sekarang.

Tambahan: opsi "Tanggal tertentu…" (mode `DATE:YYYY-MM-DD`, <= hari ini, >= awal 6 bulan lalu); ownership berlaku sejak tanggal itu, target tetap per bulan.

Validation:
- php -l, node --check. BELUM TERUJI di app nyata. RISIKO: menyentuh atribusi periode lampau (beririsan Phase 3) - uji di data salinan dulu; assignment masa depan/konflik tetap diblok existing guard.

---

### 2026-10-19 - Request #7 UI Alihkan Portofolio (Phase 2, awal)
AI:
Claude

Scope:
Tahap 2 "Bagi Dealer": dropdown per baris diganti checkbox dealer + kartu penerima (alokasikan terpilih), filter region, tag penerima berwarna (klik x untuk batal), progress x/y. Backend tidak diubah; daftar dealer sudah berbasis ownership (actual 0 tetap muncul) dan Lanjut diblok bila belum 100%.

Files:
- assets/portfolio_transfer.js, assets/searchable.js (cache v)

Validation:
- node --check. BELUM TERUJI di app nyata. Alokasi masih per dealer (belum per dealer-brand).

---

### 2026-10-19 - Request #2-#5 Transfer Dealer (Phase 1)
AI:
Claude

Scope:
Backend + UI Transfer Dealer: pilih brand per dealer, preview, sinkron Primary PIC saat konsolidasi, approval aman.

Files:
- lib/api_dealer_transfer_direct.php, assets/dealer_transfer_direct.js, assets/searchable.js (cache v)

Changes:
- Item transfer menerima `brands` (subset brand milik source; tanpa implicit ALL untuk sebagian brand).
- Approve: klaim atomik PENDING->PROCESSING (anti double-process), validasi ulang scope PEMOHON (source+tujuan), deteksi stale vs preview saat diajukan (mismatch -> FAILED tanpa mutasi).
- Konsolidasi: bila setelah transfer semua brand aktif dealer dipegang tujuan, kirim baris ALL sehingga Primary PIC (Master_Customer NIK SALES) ikut tersinkron; split dipertahankan.
- UI: chip brand per dealer bisa dicentang (desktop+mobile), MTD per brand terpilih, preview menampilkan brand/tujuan/MTD/alasan.

Validation:
- php -l, node --check. BELUM TERUJI di app nyata (khususnya baris ALL saat sebagian brand sudah milik tujuan, rollback commit, target tidak bergeser).

---

### 2026-10-19 - Request #10, #11, #12 (Phase 1)
AI:
Claude

Scope:
Admin: panel Transfer Dealer lama disembunyikan (flow Excel pindah ke menu Transfer Dealer, tab "Via Excel"); panel "Approval" terpusat (Kontak Dealer + Transfer Dealer, filter jenis/status, badge pending); NOTIFIKASI KHUSUS dihapus dari Admin (tetap di Perangkat Saya).

Files:
- index.php (bulkMaintenancePanels, transferExcelMount, approvalPanel, loadContactRequests, ADMIC, tabOf)
- assets/dealer_transfer_direct.js, assets/admin_revision.js, assets/admin_revision.css, assets/searchable.js (cache v)

Validation:
- php -l, node --check (termasuk inline script). BELUM TERUJI di app nyata.

---


## 2026-10-19 — Phase 3 langkah 3+4: menu Koreksi Transaksi

AI:
Claude

Scope:
Menu KOREKSI TRANSAKSI (Admin/Super Admin): antrean Perlu Ditinjau, Sudah Dikoreksi, cari transaksi; koreksi Sales efektif satu baris transaksi (alasan wajib), cabut koreksi, riwayat/audit, banner koreksi yatim, republish dengan guard total company (qty & omzet) dan rollback otomatis.

Files:
- lib/api_txcorr.php (baru), lib/tx_effective.php, lib/publish.php, api.php (whitelist + write list)
- assets/tx_correction.js (baru), assets/searchable.js (loader), assets/telemarketing/tm.js (gate role), index.php (halaman `koreksi`)

Validation:
- php -l, node --check (termasuk inline script). SQL API baru belum dijalankan di MySQL. BELUM TERUJI di app nyata.

---

## 2026-10-19 — Phase 3 langkah 5: reader mentah → resolver, stop rewrite ST, lineage export

AI:
Claude

Scope:
- `txEffRaw_()` (lib/tx_effective.php): baris ST mentah dikembalikan dalam bentuk asli tetapi NIK = Sales efektif (pemilik dealer-brand + koreksi). Dipakai di apiTransactions, apiTransactionGroups, export RAW ST, preview aktual (api_portfolio, api_dealer_transfer_direct), audit PIC (api_health), baseline dealer_brand.
- `ptPartsForPublish_` tidak lagi menulis ulang partisi ST (data mentah utuh; partisi yang sudah pernah ditulis ulang dibiarkan). Kill-switch TXEFF_OFF kini memakai portfolioResolveRows_ lama sebagai fallback.
- Export RAW ST: kolom NIK/NAMA SALES FILE ST, MARKER ATRIBUSI, ALASAN KOREKSI (alasan hanya terisi untuk ADMIN/SUPER ADMIN).
- Belum diubah: `PortalCore::sliceCmp` (override pemilik master untuk bulan pembanding) — perlu keputusan terpisah.

Validation:
- php -l; stub test txEffRaw_ (jumlah/urutan baris sama, NIK efektif benar). BELUM TERUJI di app nyata.

---

## 2026-10-19 — Target SO per dealer · Tahap A (data + upload + tinjau)

AI:
Claude

Scope:
Menu "Target SO" (grup Lainnya). Admin/Super Admin: template Excel (KODE CUSTOMER, BRAND, PERIODE, TARGET SO) → preview Baru/Update/Sama/Ditolak → commit dengan alasan (audit + log perubahan). Semua role: daftar target read-only sesuai kepemilikan dealer saat ini. Skor KPI BELUM memakai target ini (Tahap B).

Files:
- lib/api_dealertarget.php (baru: dsm_dealer_target, dsm_dealer_target_log), api.php (whitelist + write list)
- assets/dealer_target.js (baru), assets/searchable.js (loader), assets/telemarketing/tm.js (TELEMARKETING tidak melihat menu), index.php (halaman `targetso`)

Validation:
- php -l, node --check, stub test parser/plan. SQL belum dijalankan di MySQL. BELUM TERUJI di app nyata.

---

## 2026-10-19 — Target SO per dealer · Tahap B (skor KPI)

AI:
Claude

Scope:
Indikator SO di KPI Khusus memakai target per dealer bila subjek punya dealer bertarget (basis MTD): skor = Σ min(SO dealer, KK_CAP% × target) / Σ target, per segmen kepemilikan dealer-brand; target dibagi pro-rata hari bila dealer pindah Sales tengah bulan. `kkSoTarget_` menganggap target ada bila ada dealer bertarget (notif TARGET_SO tidak salah menandai). Tanpa dealer bertarget → skor lama.

Files:
- lib/api_dealertarget.php (dtgTargets_, dtgSegments_, dtgSubjectPlan_, dtgScoreCompute_), lib/api_kpikhusus.php (kkCompute_, kkSoTarget_)

Validation:
- php -l; stub test transfer tengah bulan (A 70%, B 35,3%, A+B 55,6%) cocok hitungan manual. BELUM TERUJI di app nyata.

---

## 2026-10-19 — QA #20 (awal): scope Admin regional di Koreksi Transaksi

AI:
Claude

Scope:
Audit statis otorisasi Phase 3: semua api Koreksi & Target SO terdaftar di whitelist, write-list, dan ber-guard. Ditemukan: daftar/pencarian/orphan Koreksi Transaksi belum dibatasi wilayah untuk ADMIN regional (tulis/cabut sudah). Diperbaiki dengan `txcScope_` (Super Admin = semua; Admin = Sales yang boleh dikelola).

Files:
- lib/api_txcorr.php

Validation:
- php -l. BELUM TERUJI di app nyata.

---

## 2026-10-19 — Fix Transfer Dealer ASM/RGM: sumber & tujuan = Sales di bawahnya

AI:
Claude

Scope:
`dtdPersonOk_` untuk ASM/RGM sebelumnya jatuh ke `canManageUser_` (khusus Admin) sehingga hanya dirinya yang muncul. Sekarang ASM/RGM melihat dirinya + seluruh Sales di bawahnya (pohon atasan, `PortalCore::scope`). Berlaku untuk daftar sumber, tujuan, dan validasi pengajuan/approval.

Files:
- lib/api_dealer_transfer_direct.php

Validation:
- php -l; stub (RGM→ASM→2 Sales: RGM melihat R,A,S1,S2; ASM melihat A,S1,S2; Sales lain tidak). BELUM TERUJI di app nyata.

---

## 2026-10-19 — Rapikan Transfer Dealer versi mobile (ASM/RGM)

AI:
Claude

Scope:
Tampilan HP: stepper 3 kolom ringkas, input/select 42px tanpa overflow (termasuk tanggal), filter 2 kolom, tombol penuh lebar, kartu dealer lebih besar (teks 12-14px, checkbox 24px, seluruh kartu bisa di-tap), brand chip lebih besar, preview berupa kartu tumpuk (tanpa scroll horizontal), sticky bar aksi dengan tinggi 44px, kartu approval 2 kolom. Logika tidak diubah.

Files:
- assets/dealer_transfer_direct.js, assets/searchable.js (cache v 20261019h)

Validation:
- node --check; screenshot Chromium 390px dengan data tiruan (halaman pilih dealer & preview) tanpa error konsol. BELUM TERUJI di app nyata.

---

## 2026-10-19 — Transfer Dealer: centang per brand hanya brand yang pernah ST + aturan brand baru

AI:
Claude

Scope:
- Daftar dealer: chip brand hanya brand yang pernah ada ST (qty>0 di cube terpublish mana pun). Dealer tanpa riwayat ST menampilkan "Belum ada ST · semua brand ikut" dan seluruh brand ikut pindah.
- Stage: bila semua brand ST yang dipegang Sales sumber dipilih DAN itu membuat dealer berpindah penuh, brand yang belum pernah ST ikut pindah → baris ALL (Primary PIC/Master Customer ikut) → brand baru kelak masuk Sales tujuan. Bila split (ada brand tidak ikut / dipegang Sales lain), hanya brand terpilih yang dipindah; brand baru kelak tetap ke pemilik awal (Master Customer).
- Preview menampilkan baris petunjuk "Brand baru yang kelak muncul → <Sales>".
- Usulan default untuk kasus split (brand baru → pemilik awal) menunggu konfirmasi user; belum dicatat di DECISIONS.md.

Files:
- lib/api_dealer_transfer_direct.php (dtdStEver_, list, dtdBuildStage_), assets/dealer_transfer_direct.js, assets/searchable.js (v 20261019i)

Validation:
- php -l, node --check; stub 4 skenario (semua ST pindah → ALL; sebagian → per-brand, master tetap; split dengan Sales lain; dealer tanpa ST). BELUM TERUJI di app nyata.

---

## 2026-10-19 — Target SO: filter region + keputusan TRANSFER-BRAND-001

AI:
Claude

Scope:
- Menu Target SO: filter Region (region dealer dari Master Customer; daftar region mengikuti target yang boleh dilihat user). Region juga tampil di bawah nama dealer.
- DECISIONS.md: TRANSFER-BRAND-001 (aturan brand per-ST dan brand baru saat transfer) disetujui user.

Files:
- lib/api_dealertarget.php (apiDealerTargetList param `$region`), assets/dealer_target.js, assets/searchable.js (v 20261019b), doc/ai/DECISIONS.md

Validation:
- php -l, node --check. BELUM TERUJI di app nyata.

---

## 2026-10-19 — Transfer Dealer UI redesign (approved mockup)
- `assets/dealer_transfer_direct.js` (v=20261019j): header gradient + step pills, kartu Dari→Ke, ringkasan sticky di kanan (desktop), kartu dealer + ceklis brand besar (mobile), preview berupa kartu + ringkasan. Logika/API/aturan transfer tidak berubah; alasan tetap diisi di langkah 1.
- Search dealer tidak lagi kehilangan fokus saat mengetik.
- Mockup disetujui user: Design artifact "Mockup Transfer Dealer Mobile".

## 2026-10-19 — Transfer Dealer: picker Sales sesuai mockup
- `assets/dealer_transfer_direct.js` (v=20261019k): Dari/Ke Sales jadi dua kartu berdampingan (nama + NIK di bawah), tap membuka sheet pencarian Sales; tanggal jadi baris "Berlaku mulai" dengan format "20 Okt 2026". Logika dan API tidak berubah.

## 2026-10-19 — Mobile kit compact (Admin, Koreksi, Target SO, Transfer Dealer)
- File baru `assets/mobile_kit.css` (v=20261019a), dimuat dari loader `assets/searchable.js`. Hanya berlaku di layar <=760px; desktop tidak berubah.
- Kulit compact di atas markup yang sudah ada (tidak ada perubahan handler/API/validasi/hak akses): pita judul panel Admin bergradient; Akun pengguna dan Cari dealer jadi kartu kecil (via `:has()`; browser lama tetap tabel biasa); Approval kartu padat; modal Tambah/Edit user dan Tambah dealer jadi bottom sheet padat; Koreksi transaksi/Target SO hero gradient + kartu padat; Transfer Dealer dipadatkan.
- Mockup disetujui user: Design artifact "Mockup Admin User Dealer Approval" (mobile: user, edit user, cari dealer, tambah dealer, approval; desktop: approval). Desktop user/dealer belum disetujui, tidak diubah.
- Validasi: fixture HTML 390px (tanpa horizontal scroll). BELUM TERUJI di app nyata per role.

## 2026-10-19 — Transfer Dealer desktop: toolbar filter lebih proporsional
- `assets/dealer_transfer_direct.js` (v=20261019l): di desktop, baris cari + Area/Brand/per halaman + tombol jadi kartu dua baris (cari penuh lebar, kontrol 46px). Mobile tidak berubah. Logika tidak berubah.

## 2026-10-19 — Navbar bawah HP: gaya B1 (mockup disetujui)
- `assets/mobile_kit.css` (v=20261019b): navbar bawah `#mBottom` jadi bar putih menempel (sudut atas 24px, shadow lembut); tab aktif = ikon dalam kotak gradient lembut + label indigo + garis gradient di atas. Hanya CSS, tab/markup/navigasi tidak berubah. Mockup: Design artifact "Mockup Background dan Navbar HP" (NavB1).
- Background HP tidak diubah (opsi belum ada yang cocok). Mockup tabel padat (4 HP + 4 desktop) dibuat, belum dipilih: artifact "Mockup Tabel Padat DSM".

## 2026-10-19 - Tabel padat desktop (Claude)
- Tambah `assets/table_dense.css` + loader `searchable.js` (`?v=20261019a`). Desktop saja: tabel default -> Desktop 1; Early Warning & Pencapaian Tim ASM dipadatkan; Perbandingan Tim meredupkan grup tertutup saat ada yang terbuka. Tabel berwarna & HP tidak disentuh. Hanya diuji di fixture.

## 2026-10-19 - Hero Beranda HP
- Tambah `assets/mobile_hero.js/.css` dan `assets/hero/*.webp`, dimuat via `assets/searchable.js`. Hero mengikuti jam dan pace Sell Thru (4 tingkat), kilat lembut, 5 hari kerja awal netral. Desktop dan `index.php` tidak diubah.

## 2026-10-19 - Paket Beranda HP, popup libur, Early Warning, tabel padat
- Beranda HP: tab tanpa tembus, Cakupan/Periode di Lainnya, topbar bersih, font Inter. Popup selamat berlibur (`assets/holiday_popup.js`, `apiV6Boot` +`holn`). Early Warning: `v6EWSub`. `table_dense.css`: Pencapaian per Indikator padat, Perbandingan Tim non-bold.

- 2026-10-19: beranda_style.css baru (tab gaya B HP+desktop, latar navy/biru pucat Beranda); mobile_hero.js flag dsmBerandaPage; versi aset dinaikkan.
- 2026-10-19: beranda_style.css desktop: latar semua halaman + tab navy.
- 2026-10-19: tab aktif navy dibedakan warnanya.
- 2026-10-19: fix table_dense.css: Daftar Dealer tidak ikut gaya header gradient.
- 2026-10-19: EW kolom Region lebih lega.
- 2026-10-19: strip pemisah sub-teks inline tabel padat.
- 2026-10-19: garis pemisah hitam grup terbuka di Perbandingan Tim.
- 2026-10-19: hapus kata 'Tim' di baris grup Perbandingan Tim.
- 2026-10-19: Rincian Mingguan per Type: buka-tutup per model.
- 2026-10-19: hapus teks varian; baris tanpa varian navy.
- 2026-10-19: padatkan Summary Pencapaian per Brand.
- 2026-10-19: padatkan tabel Transfer Dealer.
- 2026-10-19: summary_split.js: pisah Target & Aktual (desktop).
- 2026-10-19: fix growth sebaris desktop.
- 2026-10-19: Transfer Dealer kode di depan nama.
- 2026-10-19: Matriks dealer×brand: header warna kembali + kolom Unit/bln.
- 2026-10-19: kode dealer di Matriks.
- 2026-10-19: Dealer Baru per Sales format seperti Tim.
- 2026-10-19: header tabel rata tengah vertikal global.
- 2026-10-19: tabel Transaksi sebaris.
- 2026-10-19: header middle kuat + kode dealer depan di Transaksi.
- 2026-10-19: cell_inline.js: kode di depan & sub sebaris untuk semua tabel desktop.
- 2026-10-19: pisah kolom Sales/Wilayah di Dealer+TYPE (desktop).
- 2026-10-19: tm_steps.js/css: form Catat Order popup HP bertahap.
- 2026-10-19: kartu barang form order HP dipadatkan.
- 2026-10-19: Daftar Dealer dikecualikan dari cell_inline.
- 2026-10-19: tombol dealer tutup merah full width.
- 2026-10-19: Catat order full width.
- 2026-10-19: tombol tutup dealer dipindah di bawah Catat order.
- 2026-10-19: font tabel HP lebih kecil.
- 2026-10-20: splash baru assets/dsm_splash.js (logo SVG menggambar garis 3 dtk, latar lembut, putih melebar dari tengah lalu konten); logo app/login diganti PNG transparan (assets/dsm-logo.png, .svg); ?splash=1 paksa tampil.
- 2026-10-20: splash diperlambat x1,4 (~4,7 dtk) dan selalu memutar animasi walau reduced-motion.
- 2026-10-20: sidebar desktop + topbar HP (non-Beranda) gradien biru lembut (beranda_style.css v20261020a).
- 2026-10-20: tree sidebar desktop lebih tegas (color-mix); bar bawah + drawer HP biru lembut (beranda_style.css v20261020b).
- 2026-10-20: drawer HP 'Semua menu' kembali putih; ikon menu Brand diganti ikon HP (menuIcon).
- 2026-10-20: assets/scope_picker.js: pemilih Cakupan HP jadi bottom sheet berkelompok seperti desktop (select asli tetap sumber nilai).
- 2026-10-20: scope_picker.js juga menangani select Cakupan di kartu drawer HP (.hsSel dari mobile_hero.js).
- 2026-10-20: kolom cari di sheet Cakupan HP (filter nama/wilayah).
- 2026-10-20: Mode Eksekutif HP: chip Brand grid 4 kolom, chip Indikator segmen satu baris, semua kapital (beranda_style.css v20261020d).
- 2026-10-20: FIX halaman beku "This page isn't responding" saat buka DSM: assets/transfer_ui_hotfix.js addStyle() menulis ulang textContent <style> tiap dipanggil, memicu MutationObserver (documentElement, subtree) berulang tanpa henti bersama observer dealer_transfer_direct.js. Sekarang style hanya dipasang sekali. Splash tidak terkait (dua commit splash sempat di-revert di branch rollback-splash).
- 2026-10-20: naikan versi cache transfer_ui_hotfix.js (searchable.js ?v=20261020a) supaya HP/Chrome mengambil file hasil fix loop MutationObserver.
- 2026-10-20: PERFORMA menu Dealer HP (uji 7.000 dealer, Chromium headless, data cache asli): (1) tabel lengkap HP tidak lagi dibangun untuk SEMUA dealer tiap draw(); baru digambar saat panel "Versi Tabel lengkap & sorting" dibuka, bertahap 200 baris + tombol "Muat 200 lagi", baris Total tetap di bawah; (2) kolom cari Dealer di-debounce 300 ms; (3) pengawas DOM sortObserver dan observer nav/main digabung 1x per frame (requestAnimationFrame); (4) sortObjects menghitung nilai urut sekali per baris untuk daftar >200 dan compareValues memakai satu Intl.Collator (bukan localeCompare+opsi tiap perbandingan). Hasil: buka Dealer 79,5 dtk -> 2,2 dtk; freeze terpanjang 36 dtk -> 0,2 dtk; freeze saat mengetik di kolom cari 26 dtk -> ~0. Payload: gzip sudah aktif di api.php; ±1,4 KB/dealer (3.831 dealer = 5,2 MB JSON, 330 KB gzip). Tampilan tidak diubah selain tombol "Muat lagi".
- 2026-10-20: Heatmap Nasional HP (layar penuh): kotak sekarang bisa diketuk -> bottom sheet rincian (% capaian + bar, Proyeksi, Target, Kurang ke target, Aktual MTD, growth vs LMTD, tombol "Lihat dealer <brand> di <region>"); kotak terpilih diberi ring, kotak lain diredupkan. TAMPILAN heatmap tidak diubah. Hanya aktif saat `isMobile()`; desktop tetap perilaku lama (ketuk kotak = pilih brand). Perubahan di index.php: atribut data-h* pada `.hc` (v6XHeatCellM), CSS `.v7hs*`, fungsi `v7HeatOpen/v7HeatClose` + listener klik fase-capture.
- 2026-10-21: Toolbar heatmap: tulisan "INDIKATOR" dan "NILAI" dihapus (CSS ::before di index.php). Grup indikator rata kiri, grup nilai (PROYEKSI/AKTUAL) rata kanan lewat margin auto. Hanya CSS, tidak ada perubahan logika.
- 2026-10-27: P1 Kredit tetap ke penjual. Tabel baru `dsm_keepseller` (lib/keep_seller.php, dibuat otomatis; benih HOS dan BOD sejak bulan cutover). `portfolioResolveRows_` melewati baris yang NIK-nya masuk daftar pada periode transaksi, jadi tetap atas nama penjual. `effectiveRows_` menandai marker KREDIT_TETAP (bukan Perlu Ditinjau). API Super Admin: apiKeepSellerBoot/Save/Revoke (publish ulang dengan pengaman total company). Panel Admin "Kredit tetap ke penjual" (assets/keep_seller.js, dipasang dari index.php sebelum foldAdminFeatures). Setelan region (WILAYAH/PEMILIK/TERTENTU) sudah disimpan tetapi BELUM dipakai kartu Wilayah (P2). Belum diuji di app nyata.
- 2026-10-27: P2 kartu Wilayah. lib/api_exec.php: region kartu penjual kredit-tetap mengikuti aturan (WILAYAH = wilayah penjual seperti biasa; TERTENTU = `bigOf` dioverride ke region pilihan, termasuk target; PEMILIK = baris dihitung di region pemilik dealer-brand lewat `$rowKeys`/`$pemOwner`, kredit tetap NIK penjual); pembanding LMTD (`$ownerNow`) tidak lagi memindahkan baris penjual kredit-tetap ke pemilik master; data `ext` per node Big Region (penjual luar area + dealer, dari dsm_attr untuk non-exempt dan dari baris PEMILIK) hanya rincian dealer untuk TOP atau RGM di area sendiri. lib/regionbrand.php: aktivitas region menghormati TERTENTU. index.php `v6XHierCard`: chip oranye "termasuk X unit dijual sales luar area" (hanya SELL THRU) + popup rincian (assets/keep_seller.js). Region tanpa penjualan/target tetap disembunyikan oleh aturan Region_Brand yang sudah ada. Belum diuji di app nyata.
- 2026-10-27: P3 Koreksi: tab baru "Kredit Tetap ke Penjual" (status KEEP di apiTxCorrList, marker KREDIT_TETAP). Hanya pantauan; baris itu tidak masuk antrean Perlu Ditinjau dan tetap bisa dikoreksi per transaksi. assets/tx_correction.js, lib/api_txcorr.php. Belum diuji di app nyata.
- 2026-10-27: P4 Riwayat Pemilik. lib/owner_snapshot.php (baru): tabel dsm_owner_snap (+ _meta) berisi foto pemilik tiap dealer induk x brand perangkat (NIK, nama, jabatan, Big Region, region, atasan) saat periode DIKUNCI; dipanggil dari apiPeriodLock (lib/api_import.php) setelah kunci tersimpan, kegagalan foto tidak membatalkan kunci (tercatat di audit OWNER_SNAPSHOT / OWNER_SNAPSHOT_FAIL). API baca-saja apiOwnerHistoryBoot/apiOwnerHistory/apiOwnerHistoryExport (Admin dan Super Admin; Admin dibatasi txcScope_). Panel Admin "Riwayat pemilik dealer" (assets/owner_history.js, grup Dealer): cari dealer + periode + brand, label FOTO PERIODE DIKUNCI atau DATA TERKINI, unduh CSV per periode. Dashboard dan KPI TIDAK memakai foto ini. Belum diuji di app nyata.

## 2026-10-28 — % SO/ST (Paket 1: Brand + Dealer)
- index.php: helper `stsoPct/stsoPill/stsoTopHtml`; panel "Rincian Mingguan per Type" kini punya kartu MTD, grafik tren W1–W5 (batang ST/SO + garis %), grafik % per type, dan pita "% SO/ST" W1–W5 + total di tabel. Menu Dealer: kolom baru "% SO/ST" (opsional-sistem kolom tidak diubah). Batas warna usulan 50/80/100 (konstanta `STSO_T`). Frontend-only, tanpa perubahan backend/data. Belum diuji di app nyata.

## 2026-10-28 — Paket 2: Analisa → Perbandingan, indikator "ST vs SO"
- lib/api_analisa.php `apiCompare`: metric baru `STSO` (+ cmp `PREV` = bulan lalu penuh). Satu periode (MTD / W1–W5 / bulan lalu), sisi 0 = ST, sisi 1 = SO; SO via pemilik dealer (stockMoves_ seperti metric SO). Jika SO belum lengkap: `soMissing=true`, ST tetap dikirim (tidak fail). Metric lain tidak berubah.
- index.php `v6CmpDraw`: cabang STSO (3 kolom ST/SO/% per type, maks 7 type + Lainnya, TOTAL, grafik % per type & per sales, tanpa growth). Pilihan indikator "ST vs SO" hanya di Pertumbuhan per TYPE per Sales. Kartu KPI Brand dibuat strip kecil.
- Belum diuji dengan data nyata.

## 2026-10-28 — Tab AKSI di Beranda (A1: KPI + ST per brand)
- assets/aksi.js (baru, dimuat via searchable.js): tab "AKSI" (paling kanan di BTABS Beranda) berisi "Ringkasan Hari Ini": kartu KPI (ST, Dealer Aktif, NOO + skor KPI untuk Sales/ASM) dan pencapaian ST per brand yang bisa dibuka (Sales: dealer, ASM: sales, RGM: sub region, TOP: big region). Hanya membaca `V6X.data` (apiExec); tanpa perhitungan server baru.
- index.php: `BTABS` + aturan CSS tab 'a', `v7Beranda` memanggil `dsmAksiMount`, container `.v6xaksi` dikecualikan dari klasifikasi section.
- Belum diuji di app nyata (tes render dengan data contoh lolos). Berikutnya: A2 (outlet: NOO, repeat order), A3 (poin + saran langkah), A4 (kesehatan data Admin).

## 2026-10-28 — Ringkasan SELLTHRU pindah ke assets/aksi.js
- Panel lama "RINGKASAN SELLTHRU" (`v6XNatSummary`, hanya TOP) disembunyikan lewat class `aksiOldHide` (kode lama TIDAK dihapus; kalau render baru gagal, panel lama otomatis tampil lagi). Diganti blok baru `.v6xaksiMain` di tab RINGKASAN untuk semua role: kartu ST (target, proyeksi, gap, run rate, butuh/hari kerja, LMTD+growth, hari ini), Dealer Aktif (+Dealer unik untuk TOP), NOO (tanpa target, vs LMTD), SELL OUT (+% SO/ST), dan pencapaian ST per brand yang bisa dibuka. Angka dibulatkan; rata-rata unit/dealer di beberapa tooltip lama juga dibulatkan (`unitNum`).
- Tab AKSI sementara berisi placeholder; akan diisi A2 (outlet/NOO/repeat order), A3 (prioritas + saran langkah), A4 (kesehatan data Admin).

## Kartu OMZET + omzet per badan usaha (tab Ringkasan)
- `lib/api_exec.php`: output baru `co[node][badan_usaha]=[MTD,LMTD,hari ini]` dari `dsm_attr` (cube tidak menyimpan badan usaha); hanya node yang lolos `detailOK`, hanya NIK dalam cakupan.
- `assets/aksi.js`: kartu OMZET full width (total semua brand, LMTD+growth, selisih, run rate, hari ini; tanpa target) + daftar per badan usaha (total saja, % kontribusi, growth vs LMTD). Sisa yang tak terpetakan ditampilkan "Lainnya".
- Revisi: sumber per badan usaha diganti ke kolom BADAN USAHA transaksi ST langsung (`$db['raw']` via `txEffRaw_`), bukan `dsm_attr`; baris sisa dilabeli "Selisih (koreksi/atribusi)" dan hanya muncul bila > 0,5%.
- Layout: desktop ≥1000px kartu KPI 5 sejajar (ST, DA, NOO, SO, OMZET); omzet turun full width di <1000px/HP; daftar badan usaha menumpuk di dalam kartu.
- Omzet per badan usaha: hanya yang ada transaksi MTD bulan ini; tampil sebagai list (tanpa bar).

## A2–A4 tab AKSI
- `lib/api_exec.php`: output baru `rep[node]=[dealer order bulan lalu, sudah repeat]` (device qty>0, per node yang boleh dilihat) dan `admin` (hanya ADMIN/SUPER ADMIN: cutoff ST/SO, antrean review & terkoreksi di dsm_attr, status Period_Locks).
- `assets/aksi.js` tab AKSI: (A3) Prioritas tindakan berbasis aturan (proyeksi <85% merah/<100% kuning, brand <85%, %SO/ST <70%, belum repeat >30%, hari stok >45, bawahan <80% time gone) dengan "kenapa" + langkah; (A2) blok Dealer: NOO + growth, Repeat Order, daftar belum repeat & NOO baru (Sales/ASM), tabel repeat per Big Region/region (TOP/RGM); (A4) blok Kesehatan data & operasional untuk Admin.
- Ambang disetujui user 2026-10-28. Hari stok = stok / (ST MTD / hari kerja berjalan) — perkiraan.
- Revisi: prioritas per brand dihapus; satu poin total, brand tertinggal hanya disebut sebagai rincian di poin itu.

## Tahap 2 (1+2): komitmen mingguan + review minggu lalu
- Baru `lib/api_commit.php` (tabel `dsm_commit` dibuat otomatis): `apiCommitBoot/Save/Status/Delete`; terdaftar di `api.php` (ALLOWED + WRITE_FNS, jadi Demo read-only). Minggu = Senin–Minggu WIB.
- Aturan: tanpa persetujuan. Komitmen ditulis sendiri atau ditetapkan atasan (owner harus ada dalam `PortalCore::scope` penulis). Status (Selesai/Sebagian/Belum) boleh diubah owner atau atasannya. Hapus hanya oleh pembuat & hanya yang masih Berjalan. Maks 15/orang/minggu. TELEMARKETING tidak dilayani.
- `assets/aksi.js`: blok "Komitmen minggu ini" (tambah, status, hapus), "Review minggu lalu" (nilai + catatan + "Bawa ke minggu ini"), ringkasan tim untuk atasan. Sebagian dihitung 0,5.
- Komitmen: kolom "Untuk" jadi input ketik + saran (datalist), bukan dropdown; cocok nama persis/sebagian, ambigu ditolak.
- Demo: apiCommitBoot boleh dibaca saat mode Demo (melihat komitmen akun yang ditiru); tulis tetap diblokir.
- Komitmen: kolom Untuk = combobox (default 'Saya sendiri', klik tampil daftar, bisa diketik).
- Komitmen: komentar per komitmen (tabel `dsm_commit_cm`, `apiCommitComment`; oleh owner/atasan dalam cakupan, ikut terhapus bila komitmen dihapus). Komitmen tim tidak lagi tampil semua: blok "Komitmen tim" dengan combobox pilih anggota dulu, baru tampil komitmen minggu ini + review minggu lalu orang itu; tabel ringkasan tim dihapus.
- Komitmen: kolom Untuk & pilih anggota tim jadi combobox sungguhan (klik buka daftar, ketik menyaring, hanya menerima pilihan dari daftar; tanpa datalist). Diuji di Chromium.

## Tab AKSI versi HP (≤700px)
- Sub-menu satu bagian per layar: Prioritas · Komitmen · Dealer · (Data khusus Admin); badge jumlah poin Prioritas. Di desktop semua bagian tetap tampil berurutan (sub-menu disembunyikan).
- Mobile: poin Prioritas & kartu komitmen bisa dibuka-tutup (poin pertama terbuka); tombol status 44px; form komitmen baru lewat bottom sheet dengan tombol mengambang "+ Komitmen"; pilihan anggota tim sebagai daftar dari bawah; kartu Dealer 2 kolom; daftar belum repeat tampil 5 + "Lihat dealer lainnya"; ikon 📞 (tel:) bila dealer punya nomor HP; input 16px agar iOS tidak zoom.
- Diuji di Chromium (390px & 1300px) dengan data contoh, belum di aplikasi asli.
- HP: tombol melayang kedua "👥 Komitmen tim" (di atas + Komitmen) membuka daftar anggota dari bawah; kolom pilih inline disembunyikan di HP; chip nama di judul blok juga bisa diketuk untuk ganti anggota.
- Desktop: poin Prioritas (yang pertama terbuka) dan kartu komitmen/review kini juga bisa dibuka-tutup (aturan CSS collapse dipindah dari mobile-only ke global).
- Komitmen tim: tombol melayang ikon 🔍 membuka sheet "Cari komitmen tim" (dropdown ketik nama + tombol Cari); tombol melayang tambah komitmen jadi ikon ＋ saja. Pilih nama tidak langsung menampilkan, harus tekan Cari (desktop & HP sama).
- Komitmen untuk level atas: daftar orang kini mencakup HOS, COO, CCO, BOD (label singkat). HOS ke atas boleh memberi/menilai/berkomentar komitmen ke semua orang dengan level sama atau di bawahnya (BOD → COO/CCO/HOS dan seterusnya; COO & CCO saling bisa karena level sama; HOS tidak bisa ke COO/CCO/BOD). Super Admin ke semua. Batas daftar 1000 orang.
- Sub-menu AKSI (PRIORITAS/KOMITMEN/DEALER/DATA) ditulis kapital.

## Dibanding kemarin + notifikasi & pengingat komitmen
- Dibanding kemarin: TANPA tabel snapshot. `apiExec` menambah indeks ke-4 `[3]` pada st/om/noo/so per node = nilai pada hari data sebelumnya (`pd` = tanggal terbesar < cutoff yang punya transaksi). Blok "Dibanding kemarin" (ST, Omzet, NOO, SO) di sub-menu PRIORITAS tab AKSI: hari ini, kemarin, selisih, %. Catatan: DA belum (butuh hitung ulang MTD per hari).
- Notifikasi komitmen (aturan `KOMITMEN_NOTIF`, event): komitmen baru → penerima; komentar → pemilik, pemberi, & pengomentar lain (kecuali penulis); penilaian → pemilik (atau pemberi bila pemilik menilai sendiri). Dikirim lewat `ntAutoSend_` hanya bila push aktif (`DSM_PUSH_ON`) dan aturan menyala.
- Pengingat Senin (aturan `KOMITMEN_MINGGUAN`, WEEKLY 08:00 via notif_cli.php/cron): belum ada komitmen minggu ini (Sales/ASM/RGM); komitmen minggu lalu belum dinilai (pemilik & pemberi).
- Kedua aturan di-seed AKTIF bawaan (`INSERT IGNORE` di `ntSchema_`), bisa dimatikan Admin di menu Notifikasi. `api_notif.php` meng-require `api_commit.php`.

## Pemilih orang seragam (gaya "Pilih Sales") + Demo disederhanakan + fix chip brand di sheet FILTER
- Komponen baru `assets/person_picker.js` (dimuat paling awal di rantai `searchable.js`): `dsmPersonSheet` (sheet dari bawah di HP / kartu di desktop; avatar inisial, NAMA, ROLE · AREA · NIK, centang, kotak cari, mode multi, baris "Pakai NIK" opsional), `dsmPersonSelect` (ubah `<select>` orang; nilai & event `change` tetap), `dsmPersonInput` (ubah `<input>` teks orang; nilai diisi lewat format lama).
- Dipasang di: komitmen (Untuk siapa + Cari komitmen tim, `people` kini membawa `region`), Koreksi Transaksi (`#txcTo`, kandidat kini membawa `role`), Kredit Tetap Penjual (kolom Orang), Admin: Atasan di Edit user, Hak export, Transfer Sales (sumber), Gabung/Hapus akun (NIK bebas tetap boleh), Notifikasi sasaran "Orang tertentu" (pilih banyak). Region/portofolio tetap `dsmSearchable` (bukan orang).
- Mode Demo: modal kini hanya satu kolom cari (nama/NIK/role/region) + tombol Mulai Demo; filter Big Region/Region/Role dihapus.
- Bug HP: di sheet FILTER Dealer, chip brand (`.v6bpick`) putih di atas putih dan satu baris menyamping; kini chip dibungkus & berwarna biru.
- Tidak diubah: kolom cari yang menyaring tabel (Kelola akun, Aktivitas, Tim, Target, KPI Khusus, peringkat).
- Diuji di Chromium 390px & 1280px dengan harness (belum di aplikasi asli dengan data/role nyata).

## Kartu KPI Ringkasan: 2 kolom di HP
- `aksi.js`: di layar ≤700px grid `.aksiK3` jadi 2 kolom (sebelumnya `auto-fit minmax(210px)` jatuh ke 1 kolom di HP). Label di atas, nilai di bawah; kartu ganjil terakhir (NOO) melebar penuh. Desktop tidak berubah. Diuji di Chromium 390px dengan data contoh.

## Cache runtime tidak lagi di-track git
- Commit 7f03a74 ikut membawa ±183 file `storage/cache/*.json` (cache runtime, bikin `git pull` gagal "untracked files would be overwritten"). `storage/cache/` dan `*.zip` masuk `.gitignore`, file cache dilepas dari index (`git rm --cached`, file di disk tidak dihapus).

## Kartu KPI ≤700px: baris label kiri / nilai kanan
- Rule 2 kolom sebelumnya menumpuk label di atas nilai; dikembalikan ke baris label kiri, nilai kanan (font 10.5px, boleh turun baris bila panjang). Tetap 2 kolom.

## 2026-11-10 Agent API Paket 1
- Tambah agent_api.php + lib/agent.php + tools/agent_cli.php: BOT_KEY (hash), kode hubungkan 6 digit, sambungan Telegram 30 hari tetap, cek akun aktif & VERSI, rate limit, log, resource health/me/link/akan_habis.
- api.php: sesi internal agent (flag agent=1) ditolak di pintu browser.

## 2026-11-16 Agent API Paket 2
- Halaman Telegram Agent (menu akun desktop, drawer Lainnya di HP): buat kode 6 digit + hitung mundur, salin & buka bot, status sambungan, putuskan.
- Panel Admin Sambungan Telegram (Admin & Super Admin), BOT_KEY + username bot + Putuskan Semua (Super Admin).
- Teks API menunjuk lokasi baru; cakupan role pusat = Nasional.

## 2026-11-16 Agent API Paket 3
- 26 resource data baca-saja di agent_api.php memanggil fungsi DSM yang sama dengan web atas nama user sambungan; paging, pemangkasan, penyamaran nomor HP; konteks Telemarketing ikut.
- Dokumen IT v0.2.

## 2026-11-16 — Dokumen saja (tanpa perubahan kode)
- Tambah `doc/ai/BRIEF_2026-11-16_PAKET_REVISI.md` (brief paket 0–5).
- Tambah mockup disetujui di `doc/mockup/2026-11-16/`.
- Catat keputusan di `DECISIONS.md` dan `HANDOFF.md`.

## 2026-11-17 — Audit (dokumen saja, tanpa perubahan kode)
- Tambah `doc/ai/AUDIT_2026-11.md`: rahasia ter-commit, hak akses API (258 fungsi `api.php` + `klaim/api.php` + `agent_api.php`), data uji Klaim, peta status dealer vs KPI, bug logika KPI/DOS/transfer/kredit tetap, daftar CSS bertumpuk.
- `HANDOFF.md`: catatan hasil audit dan hal yang menunggu keputusan user.
- Tidak ada yang dijalankan di database/server; temuan dari membaca kode.

## 2026-11-17 — Tindak lanjut audit 1-4
- Keamanan: PEPPER keluar dari `config.php` (pakai `config.local.php`), cache runtime keluar dari git.
- Klaim: Mode Demo satu sakelar + data demo terpisah + menu rapi + tutup celah daftar (A-1, A-2, A-3).
- Kecepatan: CSS/JS utama keluar dari `index.php`; gzip + cache aset di `.htaccess`.

## 2026-11-17 — Paket 2: Aturan Status Dealer
- Satu fungsi sumber status (pola 6 bulan, dikunci bulanan, per brand + total), menggantikan 4 perhitungan lama.
- Halaman Dealer: ringkasan atas (kunci + MTD, SUDAH ORDER = DA KPI, 6 kartu status, Bangkit bulan ini), penanda opsi B per brand.
- Admin › Brand › Aturan Status Dealer: pola, coba pola, dampak sebelum simpan.
- Skrip cek `tools/cek_status_dealer.php` + uji `tools/tests/dealer_status_test.php`.

## 2026-11-17 — Status dealer desktop opsi A + tab detail dealer kapital
- Desktop: pola 6 bulan jadi pita warna tipis, nama bulan sekali di atas, keterangan satu baris di kanan, legenda warna.
- HP: tab detail dealer jadi 3×2, ikon kiri, label KAPITAL (HISTORI disingkat).
- File: `assets/dealer_status.js`, `assets/dealer_status.css`. Logika status tidak berubah.

## 2026-11-17 — Paket 3 tahap 1: Admin 8 tab + Beranda Admin + Background
- Admin dikelompokkan per objek (8 tab + seksi), pencarian membaca kata kunci tersembunyi, badge SUPER ADMIN, sematan panel & terakhir dibuka per akun.
- Halaman depan Admin = Bento B2 (warna solid).
- Latar belakang per akun (Abu Polos bawaan, 8 pilihan), blob HP dihapus.
- File: assets/admin_revision.js/.css, assets/searchable.js (versi), assets/ui_prefs.js/.css (baru), lib/api_ui.php (baru), api.php, lib/api_main.php, index.php.

## 2026-11-17 — Menu atas desktop + rapikan halaman desktop
- Menu atas opsi B (topnav) menggantikan sidebar di desktop; HP tidak berubah.
- Rapikan Dealer, Tim (atas), DOS, Transaksi, Peringkat; bar filter seragam di halaman lain.
- File: assets/topnav.js/.css, assets/page_tidy.js/.css (baru), index.php, doc/mockup/2026-11-17/*.

## 2026-11-17 — Header halaman desktop + peringatan ST di bar atas
- Banner biru solid per halaman, penanda peringatan ST di bar atas (Admin/Super Admin), jalur halaman saat scroll, bar Cakupan & Periode bisa dibuka/tutup, garis biru permanen, bayangan bar freeze.
- File: assets/page_header.js/.css (baru), assets/topnav.js/.css, index.php, mockup header di doc/mockup/2026-11-17/.

## 2026-11-17 — Admin 1b: penggabungan panel
- Pengaturan Brand (sub-tab), Upload Massal Dealer (1 pintu, 3 jenis), Download & Upload Master (1 dropdown, ada Master Dealer). Isi panel lama dipindah, proses backend tidak diubah.
- Region per brand pindah ke Pengaturan Brand › WILAYAH & TARGET; tab KPI & Target punya tautan pintas.
- File: assets/admin_revision.js/.css, assets/searchable.js (versi ?v=20261117b), doc/ai/HANDOFF.md.

- 2026-11-17 Agent API: masa sambungan 60 hari sejak dipakai + batas 180 hari (lib/agent.php, assets/telegram_agent.js teks), log alasan BAD_KEY, dokumen IT v0.3.
## 2026-11-17 — Alat ukur performa (diagnosa "page not responding")
- `assets/perf_probe.js` (dimuat paling awal di `index.php`), MATI bawaan. Nyalakan dengan membuka DSM + `?probe=1`, matikan `?probe=0`. Kotak kecil di kiri bawah menampilkan lama tiap panggilan server (fungsi, ms, KB) dan kerja browser per file skrip (pengamat DOM, rAF, setTimeout), plus jumlah long task.
- Tujuan: cari penyebab DSM sering "not responding" di Dealer dan DOS (belum terbukti penyebabnya; di halaman uji data tiruan tidak ada putaran tak berujung).

## 2026-11-20 — Analisa › Cross-sell Brand (paket mockup disetujui)
- Matriks dealer × brand: kolom dipisah KODE · DEALER · SUB REGION · SALES (1 baris/dealer); kolom BRAND jadi badge warna (≥5 hijau, 3–4 kuning, ≤2 merah). HP: KODE disembunyikan, kolom DEALER menempel kiri dengan nama penuh.
- Filter F1 (desktop, tab Cross-sell saja): 1 baris = cari nama/kode dealer + 5 dropdown + RESET + jumlah dealer. HP tetap filter lama. Tab Reaktivasi & Dealer Baru tidak diubah.
- Kartu atas Cross-sell gaya mint tanpa ikon; kartu 1 "Dealer bertransaksi", kartu 2 "Brand belum diambil" (nama default, belum dikonfirmasi user).
- Tombol ⓘ "BEDANYA DENGAN MENU DEALER?" (desktop) dengan penjelasan singkat.
- Backend: `lib/api_analisa.php` crossSell tiap dealer kini punya field `sub` (Sub Region, dari anaAreaOf_).
- Tidak diubah: batas 80 dealer di matriks, tab lain, halaman lain.
- File: assets/dsm.js (v6CrossHtml, v6FilterBarF1, v6AnaDraw/v6AnaBodyDraw, v6Kpis(items,cls), V8PAD), assets/analisa_cross.css (baru), index.php (link css), lib/api_analisa.php.

## 2026-11-20 — Rombak desain tabel (Claude)
- Commit dev: 896c060 (KPI semua grup + RGM), d837176 (Peringkat), 8dd3530 (Transaksi), 5b9ccc8 (kartu mint), 5ce08ed (Rincian KPI terbuka + Sales), fef93b5 (fix gradasi table_dense).
- File: assets/dsm.js, assets/kpi_tabel.css, assets/table_dense.css, index.php, lib/api_main.php (asm di apiRank), telemarketing/tm.js, tm_update.js.

## 2026-11-20 paket lanjutan desain
- assets/dsm.js: trxSyncCal, v6DowPanel (tabel `trxD dw`), v6GrChip + overview kartu `v6mint v6mintH`, ranks(): filter Region (`rankRegion`), RESET, kolom Σ SALES mode ASM.
- lib/api_main.php: `rankTeamSales_` + field `salesCount` pada apiRank (level ASM).
- assets/kpi_tabel.css, assets/analisa_cross.css: gaya baru. Tanpa perubahan skema DB.

## 2026-11-20 Menu TIM T1+T3
- assets/tim_v2.js, assets/tim_v2.css (baru), assets/dsm.js (hook di team()), assets/page_header.js (SKIP tim), index.php (link css + script). Tanpa perubahan API/DB.

## 2026-11-20 Menu TIM tren per hari/minggu
- assets/tim_v2.js, assets/tim_v2.css: toggle tren + tabel mingguan di rincian Sales (desktop & HP sheet).
- lib/api_analisa.php (`apiEarlyWarning`): field tambahan `mdays`, `weeks`, `prevPeriod`, `dm`, `wk`, `wkL`; try/catch agar Early Warning tidak rusak bila gagal. Tanpa perubahan skema DB.

## 2026-11-20 Menu TIM SEMUA BRAND + TOTAL klik
- assets/tim_v2.js, assets/tim_v2.css: opsi SEMUA BRAND (default), rincian TOTAL/area saya + tombol ← AREA SAYA.
- lib/api_menu.php: `teamTarget_` + `apiTeam` mendukung brand 'ALL'. Tanpa perubahan skema DB.

## 2026-11-24
- Analisa > Dealer Baru: panel funnel bulan lalu vs bulan ini dirapikan (label pendek seragam, bulan di judul kotak, tag "sebulan penuh"/"berjalan · N hari", angka + % digabung, tinggi baris seragam). Data & popup klik tidak berubah. File: assets/dsm.js, assets/dsm.css.

### 2026-11-24 - Analisa tampil lagi: rombak Reaktivasi + Dealer Baru
- Files: assets/dsm.js, assets/analisa_rombak.css (baru), index.php (link CSS), lib/api_analisa.php (field `df` di pairs NOO), doc/mockup/2026-11-24/*.
- Menu Analisa dibuka, tab Cross-sell tetap disembunyikan. Reaktivasi jadi papan per status; Dealer Baru dapat daftar dealer NOO bulan ini dan cohort baru.
- Tidak dites dengan data asli.

### 2026-11-24 - Analisa: hapus teks "Data s.d. ... sesuai cakupan" di samping tab (keterangan MTD/LMTD sudah ada di ujung)

### 2026-11-24 - Analisa Dealer Baru: klik baris "Order Lagi atau Nggak?" menyaring Daftar Dealer Baru (tanpa popup)
- assets/dsm.js (`v6NooSel`, `v6NooListData(n,key)`, `v6NooListDraw`, `v6NooListBind`), assets/analisa_rombak.css. `v6NooPopup` masih ada tapi tidak dipanggil. Tabel tetap 1 baris per dealer; angka chip = jumlah dealer sebenarnya. Mockup: doc/mockup/2026-11-24/dsm-analisa-klik-filter-tabel.html. Belum dites data asli.

### 2026-11-24 - Analisa HP: bottom sheet Reaktivasi + Dealer Baru (kartu kategori menyatu dengan daftar kartu)
- assets/dsm.js, assets/analisa_rombak.css. Belum dites di HP/data asli.

### 2026-11-24 - Dropdown desktop standar (biru #0B5CAD) di seluruh DSM kecuali DSM Klaim
- assets/dropdown_std.css (baru), assets/dropdown_std.js (baru), index.php (link), assets/analisa_rombak.css (blok dropdown hijau dihapus).

### 2026-11-24 - Reaktivasi: bar distribusi + judul kolom (desktop) dan bar % + kartu status (HP) menempel saat scroll
- assets/dsm.js (`v6StickBind`, `v6StickTick`, var `--arTop` diukur dari menu atas), assets/analisa_rombak.css. Di HP saat menempel kartu status mengecil (satu baris, tanpa tulisan "dealer"). Belum dites di app asli.

### 2026-11-24 - Reaktivasi desktop: judul kolom opsi F (pita warna status tipis, nama bold, mengecil saat menempel)
- assets/dsm.js (`v6StickTick` toggle kelas `stk` di .arBoard), assets/analisa_rombak.css. Mockup: doc/mockup/2026-11-24/dsm-analisa-reaktivasi-header-kolom-opsi.html (opsi F).

## 2026-11-24 — Brand: sembunyikan grafik growth per Type / Top-Bottom 3
- `assets/dsm.js`: flag `V6GT_HIDE_CHARTS=true` di atas `V6CMP`; blok `.v6gtcharts` di `v6CmpDraw` dilewati (kode tidak dihapus). Balikin: ubah flag jadi `false`.

## 2026-11-24 — Brand: halaman dibagi tab (gaya A, garis bawah)
- `assets/dsm.js`: marker `.brMk` di `brands()` + `v6BrandTabs(v)` (pindah node saja, handler utuh) → tab RINGKASAN / GROWTH / DETAIL BRAND / MINGGUAN / DEALER (DEALER hilang untuk role Top, GROWTH hilang saat tmIsMe). Tab terakhir diingat (`sp-brtab`); klik nama brand di Ringkasan membuka DETAIL BRAND. `v6BrTick` set `--arTop` supaya tab menempel.
- `assets/brand_tabs.css` baru + link di `index.php`.
- Panel "Tim per brand/Indikator" tidak dirender di halaman Brand saat ini, jadi tidak ada tab TIM & INDIKATOR. "Ambang Status Dealer" ada di Admin.
- Tes: Chromium dengan DOM tiruan + CSS asli; belum dites dengan data/app asli.

## 2026-11-24 · Brand RINGKASAN dirombak (mockup dsm-brand-ringkasan-full + tren gap A)
- Tab DETAIL BRAND dilebur ke RINGKASAN. Isi RINGKASAN: chip brand (SEMUA BRAND default, diingat `sp-brall`) → hero → Tren SELL THRU (garis growth + arsir gap ke target di bulan berjalan) + Proyeksi → TABEL LENGKAP PER BRAND.
- Desktop: tabel G2 (header biru muda bold, doughnut %, target | aktual, LMTD + selisih, Sell Out & Omzet + growth), terbuka otomatis. HP: kartu M3d gradasi per pencapaian, terlipat default (diingat `sp-brtbl`), ketuk kartu → bottom sheet (v6Sheet).
- Tab MINGGUAN & DEALER dapat chip brand sendiri (pengganti dropdown "Brand detail" yang dihapus).
- Backend: `StockCore::monthly()` dapat param opsional `$cutMax`; `api_main.php` mengisi `previous.sellout` total & per brand (LMTD, tanggal disejajarkan dengan cutoff SO).
- File: assets/dsm.js (v6Br*, qtyTrend, selectTrend, brands), assets/brand_tabs.css, lib/stock.php, lib/api_main.php.
- Dites di Chromium pakai data contoh + CSS asli (desktop 1440 & HP 390). BELUM dites dengan data asli / server.

## 2026-11-24 · Brand tab GROWTH dirombak (mockup dsm-brand-growth-opsi: Filter A, Ringkasan A, Tabel A; HP dsm-brand-growth-hp-full)
- `v6CmpDraw` cabang baru `if(isT){...}` (hanya GROWTH brand, bukan ST vs SO dan bukan Perbandingan Tim). Kode lama HP (v12gt) dan desktop dibiarkan, tidak terpakai untuk GT.
- Desktop: filter satu baris, ringkasan satu strip (MTD vs LMTD + growth, 3 insight), tabel warna type tipis (tabel kelas `v7gtT`, dikecualikan dari `v7TblStyle` di index.php, th pakai background inline supaya lolos table_head.css).
- HP: tombol FILTER oren → bottom sheet (Periode & Indikator, Organisasi, Urutan, RESET / LIHAT HASIL), chip filter aktif (urutan & organisasi bisa dilepas), toggle tampilan, kartu ringkasan, chip loncat per type + TOTAL, tabel satu type, ketuk sales → rincian semua type.
- File: assets/dsm.js, assets/brand_tabs.css, index.php (1 baris pengecualian v7TblStyle, 2 tempat).
- Dites Chromium dengan data contoh + CSS asli (desktop 1440, HP 390, sheet filter & rincian). BELUM dites data asli.
- 2026-11-24 (lanjutan): filter BRAND ditambah di GROWTH (desktop paling kiri, HP di sheet + chip). Ganti brand = set `brandChoice` lalu render() (ikut tab MINGGUAN/DEALER). Kotak filter desktop dirapatkan supaya muat satu baris di 1920 walau pilih "Minggu ke-X vs ke-Y".
- 2026-11-24 (lanjutan): GROWTH bisa diurutkan lewat klik judul kolom (mockup dsm-brand-growth-sort). Kolom angka per type & TOTAL (terbesar → terkecil → bawaan), SALES & REGION (A–Z → Z–A → bawaan). Grup ASM ikut diurutkan pakai subtotal, sales tetap di dalam grup. Dropdown URUTKAN dihapus dari GROWTH (desktop & sheet HP); bawaan = penurunan terbesar. State di `V6CMP.GT.st.sc/sd`.

## 2026-11-24 · Brand tab MINGGUAN dirombak (mockup dsm-brand-mingguan-opsi: tabel A + toggle PER TYPE/PER SALES + filter organisasi)
- Backend baru `apiWeeklySales($token,$period,$selection,$brand)` di lib/api_analisa.php (+ DSM_ALLOWED di api.php): ST & SO mingguan per sales × TYPE untuk 1 brand. SO dikreditkan ke sales pemilik dealer (beda dengan weeklyPair_ lama yang pakai canSee dealer, jadi total SO bisa sedikit beda).
- Frontend `V7WK` / `v7WkLoad` / `v7WkDraw` di assets/dsm.js menggantikan `weeklyPanels()` di halaman Brand (fungsi lama tetap disimpan). Isi: filter Region/Sub Region/RGM/ASM (HP: tombol FILTER + sheet), ringkasan strip, chart mingguan, tabel 3 blok (ST · SO · % SO/ST) gaya warna tipis, toggle PER TYPE / PER SALES (diingat `sp-wkview`), HP: toggle indikator + tombol › untuk rincian per minggu.
- Panel diberi `data-v2-skip-fold` supaya tidak dilipat otomatis oleh foldDesktopPanels.
- Dites Chromium dengan data contoh. BELUM dites data asli / server (terutama apiWeeklySales).
- 2026-11-24 (lanjutan MINGGUAN): chip SEMUA BRAND (default, diingat `sp-wkall`; `apiWeeklySales` brand 'ALL' = semua brand + `typeBrand`). Layout 3 panel (mockup dsm-brand-mingguan-chart-samping): Tren mingguan (batang lebih lebar, + TOTAL MTD) | Kontribusi ST per model (per brand saat SEMUA BRAND, maks 5 + Lainnya) | Sales naik/turun C3 (ST minggu berjalan vs minggu lalu pada jumlah hari yang sama, dari `rows[].wk` backend). HP: 3 panel ditumpuk.

## 2026-11-24 · Menu DOS dirombak (mockup dsm-dos-opsi: desktop tabel A, HP kartu per brand)
- Backend apiDOS: `statusCount` (jumlah pasangan dealer–TYPE per kondisi, sesuai filter) + urutan bawaan kondisi terparah dulu (HABIS → PERLU CEK DATA → MENIPIS → STOK TINGGI → BELUM BERGERAK → CUKUP → TIDAK AKTIF) bila tidak ada sort.
- Frontend `v7DosRender` + helper (V7DK, v7DosApply/Reset, v7DosSheetType). dosView memakai render baru; id filter lama (dosRegion..dosQuery, dosApply, dosReset, dosByType/Brand, data-dosb/n, data-dos-region, pager) tetap.
- Desktop: filter satu baris + TERAPKAN/RESET + basis SO segmen (BULAN BERJALAN/7/14/30/60), strip ringkasan + bar kondisi (chip kotak rounded, klik = filter), DOS per wilayah | per brand berdampingan, tabel rincian A (garis kiri = kondisi, chip DOS berwarna).
- HP: tombol FILTER → sheet, kartu hijau mint, bar kondisi geser, cari dealer dengan tombol CARI (tidak otomatis), kartu per dealer isi per brand → ketuk = sheet rincian per type + tombol buka detail dealer. HP selalu mode TYPE, tanpa pager (tampil info jumlah). Panel per wilayah/brand HP lama (v12) tetap di bawah.
- Dites Chromium dengan data contoh. BELUM dites data asli.
- 2026-11-24 (lanjutan DOS HP): 3 tab DEALER | WILAYAH | BRAND (diingat `sp-dostab`, SALES tanpa tab wilayah), mockup dsm-dos-hp-wilayah-brand. Tab DEALER: cari + tombol CARI, per halaman 10/25/50/Semua (`sp-dosper`), navigasi ‹ Sebelumnya · Hal x dari y · Berikutnya › (lanjut ke halaman server berikutnya bila data dimuat habis). Tab WILAYAH/BRAND: tabel 4 kolom gaya baru + pilihan urut; ketuk wilayah = sheet rincian + "Tampilkan dealer di …" (set filter, pindah tab DEALER). Panel v12 lama di HP tidak dipakai lagi.

## 2026-11-24 · Transaksi bagian atas dirombak (mockup dsm-transaksi-kalender-opsi, kalender B2)
- `v7TrxTop` menggantikan kartu + `v6Calendar` + `v6DowPanel` di halaman Transaksi (fungsi lama disimpan; popup tanggal `v6DayPopup` tetap).
- Filter BIG REGION / REGION / ASM / SALES / BRAND (berurutan; HP: tombol FILTER + sheet). Wilayah/ASM/Sales → backend baru `apiTrxDaily` (lib/api_main.php, + DSM_ALLOWED): report harian untuk sales yang lolos filter (cache per kombinasi). Brand dihitung di browser (`v6BrandReport`).
- Strip ringkasan (hari bertransaksi, ST, SO, omzet + hari tertinggi, rata-rata hari kerja vs target, hari capai target), kalender B2 (warna lembut tanpa bar, chip % target, label TERTINGGI, kolom TOTAL MINGGU; HP: kotak MG di bawah), pola hari batang solid + chip %, pola per brand chip indeks + kotak insight biru muda.
- Catatan: popup klik tanggal masih memakai data cakupan penuh (belum ikut filter).

## 2026-11-24 · DSM Klaim · layar Ajukan klaim (P03) di-retouch (mockup dsm-klaim-ajukan-opsi B2)
- klaim/assets/form.js `R.new`: kategori pakai ikon garis berwarna (bukan emoji), sisa budget, jenis klaim jadi kotak berikon 4 kolom (6 di layar lebar), kotak cari jenis. Ketuk = centang (bisa beberapa dalam satu kategori; Perdin hanya satu; pindah kategori = pilihan lama diganti + pesan), bar bawah menempel berisi pilihan + tombol LANJUT AJUKAN. 1 jenis → #/form/id, >1 → #/form/id?multi=… (alur multi lama). Tombol "Gabung" lama dihapus. Hero pakai versi kecil.
- klaim/assets/app.css: kelas baru berawalan kp* (hindari bentrok dengan .kc/.kv yang sudah ada).
- Dites Chromium dengan stub data. BELUM dites di app asli.
- 2026-11-24 (Klaim): fix "← Kembali" dari Ringkasan membuka form kosong. saveForm() kini mengganti entri riwayat form jadi `#/edit/{id}` (history.replaceState) begitu draft tersimpan, jadi Kembali/back HP membuka draft yang sama (sama seperti tombol KEMBALI MEMPERBAIKI).

## 2026-11-24 — DSM Klaim: form padat + validasi merah
- klaim/assets/form.js: form klaim dipadatkan (isian sejajar, foto jadi tombol kecil "+ foto"), strip judul berwarna per kartu, warna lembut per kategori (opsi E), judul jenis pada pengajuan sekaligus jadi bar warna solid per jenis + kotak ringkasan & total.
- LANJUT: draft disimpan lalu claim_check; bila ada error tetap di form, isian ditandai merah + banner berisi chip lompat per bagian. Error yang tidak bisa dipetakan tampil sebagai daftar di banner.
- klaim/assets/app.css: gaya .kf*, .kfban, .kerr.
- Mockup: doc/mockup/2026-11-24/dsm-klaim-validasi-opsi.html, dsm-klaim-form-padat-semua.html. Belum dites dengan data asli.

## 2026-11-24 — DSM Klaim: tampilan desktop non-sales (tahap 1)
- Baru: klaim/assets/desk.js + desk.css (dimuat di klaim/index.php). Tampilan HP tidak diubah.
- Aktif bila layar >= 1024px, peran bukan Pemohon, dan pilihan tampilan bukan HP (localStorage kl_view). Default desktop; tombol TAMPILAN HP di menu samping, tombol TAMPILAN DESKTOP mengambang saat mode HP di layar lebar.
- Menu bawah -> menu samping (pilih peran, badge), kartu angka gaya B, daftar klaim (.li) -> tabel. Bottom sheet filter jadi dialog tengah.
- Belum (tahap 2, lihat HANDOFF): detail klaim 2 kolom + Sebelumnya/Berikutnya, tabel Budget & Transfer gaya mockup, menu Balik nota (butuh API daftar).
- 2026-11-24 (lanjutan): desktop detail klaim gaya mockup (total + aksi di atas, foto terkumpul di panel kanan, PDF sebagai dokumen, BA dirapikan), Menu desktop (kartu profil + petak), Beranda SA (kartu angka + petak), Pengguna jadi tabel + cari + filter peran. Popup PDF di HP juga tampil sebagai dokumen.

## 2026-11-24 — DSM: AI Assistant dirombak (tahap 1)
- assets/dsm.js (aiView, aiRenderMessages, aiSubmit + helper aiH*), assets/ai_v7.css (baru, dimuat di index.php), assets/page_header.js (ai tidak lagi di SKIP → banner biru).
- Desktop opsi A: panel riwayat kiri (percakapan baru, kelompok hari ini/7 hari/lebih lama, hapus), bar konteks periode/cakupan, sapaan + kartu saran per kategori + terakhir ditanya, jawaban di kartu dengan Salin/Ulangi, kotak tanya besar.
- HP: chip konteks + tombol 🕘 riwayat (panel dari kiri) dan ＋ baru, kartu saran geser, kotak tanya menempel di atas menu bawah.
- Riwayat disimpan di perangkat (localStorage sp-aih-<nik>, maks 30). Tahap 2 (riwayat di server, export) belum.

## 2026-11-24 — DSM: Ajari AI (Super Admin)
- Baru: lib/api_ai_teach.php (tabel dsm_ai_rule, dsm_ai_know, dsm_ai_unk dibuat otomatis; API apiAITeachHome/Save/Mark/Delete/Test, khusus Super Admin), assets/ai_teach.js, gaya di assets/ai_v7.css. api.php: include + DSM_ALLOWED.
- lib/api_ai.php: arahan dicek sebelum Gemini (model "Arahan Super Admin"), pengetahuan aktif ikut di prompt (maks 2.000 karakter) dan dipakai di mode dasar, jawaban Gemini "belum bisa" dicatat UNSUPPORTED.
- Tombol 🎓 AJARI AI di panel samping AI Assistant (hanya Super Admin, bukan mode demo).

## 2026-11-28 — DSM: paket bug & fitur 28 Nov (mockup doc/mockup/2026-11-28/dsm-paket-28nov.html disetujui)
- #4 Ajukan dealer tutup dari Telemarketing: apiDealerTutupAjukan ditambah ke whitelist TM (lib/api_telemarketing.php) + cek pasangan TM di lib/api_tutup.php. Popup dirapikan: catatan ⓘ di atas, BATAL + KIRIM PENGAJUAN (merah) sejajar kanan (assets/dsm.js v6TutupFormHtml, dealer_detail.js/.css).
- #1 Tab STATUS di popup dealer Telemarketing: apiDealerP12 ditambah ke whitelist TM (sebelumnya jatuh ke 3 bulan). Brand dibatasi ke brand pasangan TM (lib/api_menu.php).
- #2 Tabel Barang Pesanan Form Order: header seragam teal; tabel dikecualikan dari enableTableSorting (kolom "Subtotal" sempat kena gaya totalGeneric).
- #3 Pratinjau Foto: DSMTMPdf.jpg() menggambar layout PDF ke canvas (JPG), modal dengan Bagikan (Web Share), Salin gambar, Download JPG. Tidak disimpan ke server.
- #6 Rekening per badan usaha: kolom _tm_business.banks (ALTER otomatis), hanya Super Admin bisa ubah (apiTMBusinessSave), editor badan usaha di tm.js, kotak "PEMBAYARAN KE" di PDF/foto (tetap tampil walau harga disembunyikan). Order lama memakai snapshot saat disimpan.
- #7 Tabel Prioritas Follow Up Telemarketing padat: kolom KODE | NAMA DEALER | BRAND | SALES | TERAKHIR FU | UMUR FU | JADWAL | STATUS | AKSI, header teal (tm.js, tm.css).
- Belum dites di server/Laragon dengan data asli; dicek: sintaks PHP/JS, render JPG + rekening lewat Playwright.
- 2026-11-28 #5: Telemarketing boleh ubah nama PIC di pengajuan kontak (lib/api_contact.php apiSubmitDealerContact); pesan error ikut menyebut Telemarketing.
- 2026-11-28 #2 lanjutan: header QTY form order masih biru muda karena v7TblStyle (index.php) mewarnai kolom berjudul indikator (Qty = ST). Tabel di #tmOrderForm dikecualikan.
- 2026-11-28 Wilayah tambahan tahap 1: tabel dsm_extra_region (lib/extra_region.php, API apiExtraRegionBoot/Save/End, Admin & Super Admin), panel Admin assets/extra_region.js (dimuat dari searchable.js, dipasang di dsm.js render admin). Chip kartu Big Region (lib/api_exec.php addExt/extOut, assets/dsm.js, assets/keep_seller.js): penjual dengan wilayah tambahan di region itu dipisah jadi chip biru "dari sales wilayah tambahan"; rincian popup diberi label WILAYAH TAMBAHAN / LUAR AREA. Angka kartu & KPI tidak berubah.
- 2026-11-28 #8 Credit Note lebih dari 1: o.credits=[{label,mode,value}] (maks 10, keterangan wajib, % dari subtotal). Form (tm_order_mockup.js/.css: tmCreditList, tmCnRows, override tmTotals/tmCollectOrder/tmValidateOrder), PDF/foto (pdf.js baris per CN), teks WA (tm_update.js), server apiTMOrderSave (lib/api_telemarketing.php; creditNote diisi total potongan nominal untuk kompatibilitas). Order lama dibaca sebagai 1 CN; kalau disimpan ulang, keterangan harus diisi.
- 2026-11-28 Wilayah tambahan tahap 2: apiTeam (lib/api_menu.php) level SALES untuk RGM/ASM menambah baris sales wilayah tambahan di region mereka (hanya transaksi ke dealer berlokasi di region itu, dalam masa berlaku), target null (tampil —), ikut Total. Helper xrPeopleFor_/xrRowsIn_ di lib/extra_region.php. Label WILAYAH TAMBAHAN di tabel Pencapaian Tim (dsm.js). BELUM: tabel berbasis apiEarlyWarning (tim_v2 / Early Warning).
- 2026-11-30 Tabel default clean: table_dense.css bagian 1 diganti gaya tvT (versi cache 20261130a di searchable.js), sub-teks jadi baris bawah, Total abu + garis atas. Prioritas FU: CSS .tmQ dihapus (ikut default). Riwayat FU: kolom KODE + NAMA DEALER (dari queue). Aturan UI global baru: assets/ui_rules.css (kapital tombol/tab) + assets/ui_rules.js (kapsul -> radius 8px), dimuat dari searchable.js.
- 2026-11-30 Header teal/petrol -> abu: table_head.css, table_theme.css, dealer_detail.css (#dealerTabExtra tpH, .ddK3t), trx_daily_hp.css (.v8dly), tm_order_mockup.css. Tetap biru/khusus: kolom hasil/skor (.res, kcA .sk, v6gttable, kpiCompare identity). Keterangan di atas tabel: aturan umum di ui_rules.css (11 tempat), Stok popup jadi label .dsmMeta (dsm.js).
- 2026-11-30 Popup Penjualan <tanggal> (v6DayPopup): tabel gaya Tim, sub region turun ke bawah, sel heat ringkas kotak, baris Total abu, kartu atas putih polos (ui_rules.css bagian 4).
- 2026-11-30 Aturan global (ui_rules.css 5-7): tabel dengan baris Total/tfoot -> wadah max 72vh, judul (1 baris) menempel atas, TOTAL menempel bawah, latar padat + z-index sudut; popup harian lebih padat; segmen & tombol toolbar tidak kapsul; deteksi kapsul ui_rules.js diperlonggar.
- 2026-11-30 Dropdown bisa diketik: ui_rules.js otomatis memasang dsmSearchable ke semua select >= 7 pilihan (#app/#mask), termasuk Form Order (Sub Region, Dealer, Brand bila >= 7). Nilai tetap dari daftar. Pengecualian kelas .dsmNoSearch. Label input disinkron ulang kalau nilai select diubah lewat kode.
- 2026-11-30 Overlap TOTAL: ui_rules.js melengkapi sel kosong (.uiPad) pada baris Total/tfoot yang kolomnya kurang dari header (contoh Akun Pengguna: kolom PIN & TINDAKAN tembus). p.hint panel diberi jarak & ukuran kecil (ui_rules.css 8).
- 2026-11-30 Daftar Dealer: filter REGION (bigRegion), SUB REGION, RGM, ASM, SALES di bar utama (dsm.js dfPeople/dfPeopleOk, page_tidy.js, ui_rules.css 9); api_main.php menambah c.rgm. Perbaikan istilah: label filter Region dealer sebelumnya diterjemahkan ganda oleh region_labels.js (Region->Sub Region) padahal isinya big region; sekarang data-nolabel dengan istilah baru. Telemarketing Aktivitas: filter Sales (client-side, tm.js).
- 2026-11-30 Invoice PDF/foto Form Order (pdf.js): baris barang padat (min 24pt, header 22pt), Catatan Pesanan di kiri sejajar kotak TOTAL, kotak TOTAL dirapatkan + garis di atas TOTAL, CN berwarna oranye tua, rekening "PEMBAYARAN VIA TRANSFER" (mint, 3 kolom, maks 3 bank) selalu paling bawah di atas footer, tanggal 30 Nov 2026, pemisah "FORM ORDER - CBD". Mockup doc/mockup Mockup_Invoice_Opsi2_Final (dikirim di chat).
- 2026-11-30 Fix dropdown ketik (dsmSearchable): daftar pilihan pakai posisi fixed mengikuti kotak input (sebelumnya terpotong di dalam tabel/wadah scroll, mis. Brand di Form Order), naik ke atas kalau ruang bawah sempit; panah dropdown ditambahkan (ui_rules.css 10).
- 2026-11-30 Diagnosa: pesan "SESI: Silakan masuk kembali." diberi kode alasan S1 token tidak valid, S2 sesi tidak ada, S3 akun tidak ada, S4 kedaluwarsa, S5 akun nonaktif, S6 versi akun berubah (reset PIN/update massal/import), S7 sesi internal bot (lib/auth.php authSession_, api.php). Klien tetap mendeteksi lewat kata SESI.
- 2026-11-30 Fix: auto dropdown-ketik (ui_rules.js) tidak lagi dipasang ke select yang sudah diubah komponen lain (pp-native person picker, opacity 0, <40px). Sebelumnya Transfer Sales muncul dobel (Pilih Sales kecil + PILIH SALES besar).
- 2026-11-30 Standar form Admin (ui_rules.css 12, mockup dsm-form-admin.html): label kecil kapital di atas kolom, semua input/dropdown/pemilih orang 34px radius 8px, grid sejajar dengan tombol di dasar kolom, intro Transfer Sales tanpa kotak, baris Status+tombol sejajar, jarak teks-tombol. Daftar dropdown-ketik huruf normal (11). person_picker.js melepas bungkus dropdown-ketik bila ada (Hak export dobel). Wilayah tambahan memakai pemilih orang. region_labels.js: di Admin hanya "Big Region" -> "Region" (panel import dikecualikan).
- 2026-11-30 Admin Brand & Klasifikasi (.v6brT) baris padat, nama tidak tebal, toggle 75%; semua .v6pill/.pill/.badge radius 6px (ui_rules.css 13-14).
- 2026-11-30 Semua dropdown (desktop, semua role) memakai dropdown-ketik bergaya dropdown standar DSM; HP hanya daftar >= 7 pilihan. Pengecualian: data-nodd, .dsmNoSearch, multiple, pemilih orang.
- 2026-11-30 Upload regional ST/SO (dsm.js admin(), ui_rules.css 17): 3 langkah bernomor, chip region/brand dengan centang kiri, PILIH SEMUA/KOSONGKAN + jumlah dipilih (urBind), tombol Download template pindah ke baris bawah, ringkasan pilihan, tombol file seragam. Nama field & alur upload tidak berubah.
- 2026-11-30 Pratinjau Foto: tombol SALIN NO. REKENING (teks bank, nomor, a.n.), teks rekening ikut sebagai caption saat Bagikan (Web Share) dan sebagai text/plain di Salin gambar.
- 2026-11-30 Daftar order (Form Order): kolom BRAND (brand unik dari barang) dan NOMINAL (total setelah CN + jumlah unit, tanda harga belum lengkap) — override tmOrdersTable di tm_order_mockup.js.
- 2026-12-01 DOS: tab baru DEALER × BRAND (format lebar) jadi tab pertama/default desktop. apiDOS view WIDE (lib/api_export2.php) per dealer × brand: ST & SO kumulatif sejak StockCore::BASE (StockCore::calculate kini membawa cumST/cumSO), Est. Stock, SO basis, DOS hari + status; baris TOTAL & DEALER AKTIF per brand; paging per dealer; ikut semua filter (Region, Sub Region, Brand, Type, Kondisi, Cari) & basis. Frontend v7DosWide (dsm.js), CSS ui_rules.css 18. HP tetap tab TYPE.
- 2026-12-01 DOS desktop: tab DEALER + TYPE & DEALER + BRAND disembunyikan (hidden, kode tetap), dosMode dipaksa WIDE di desktop sehingga server hanya menghitung view lebar. Baris TOTAL/DEALER AKTIF dipindah ke tbody (sticky top) karena di thead label terpotong.

## 2026-12-01 — DOS wide per TYPE saat filter 1 brand
- apiDOS WIDE: filter brand tunggal → kolom per TYPE (yang ada aktivitas) + grup "TOTAL <brand>"; field baru `wideBrand`.
- v7DosWide: judul "RINCIAN DEALER × TYPE <brand>", warna grup ikut brand, TOTAL brand lebih tebal. Mockup: doc/mockup/2026-12-01/dsm-dos-wide-per-type.html.

## 2026-12-01 — AI DSM: tool baru `dos_detail`
- Pakai apiDOS view WIDE (sama dengan tabel RINCIAN DEALER × BRAND/TYPE). Mode ringkas (per brand / per TYPE bila brand diisi, + jumlah dealer ada stok & STOK HABIS), dealer (rincian satu dealer), urut (DOS terendah/tertinggi, stok habis, stok terbesar). Basis 7/14/30/60 hari atau mtd. Ikut person/region.
- apiDOS WIDE menerima flag `all` (tanpa paging) untuk AI. Router cadangan + label teach + saran pertanyaan ditambah. Glossary DOS diperbarui (basis, Est. Stock, STOK HABIS).
- (lanjutan) Saran kategori "Stok & DOS" diperluas; glossary EST. STOCK & BASIS; router cadangan: "berapa dealer stok habis", "stok habis tapi SO jalan", "stok terbesar", "dihitung dari mana".
- 2026-12-01 DOS: brand yang disembunyikan di Beranda (BRAND_HIDE_HOME) tidak tampil & tidak dihitung di halaman DOS (StockCore filter hideHome, dipasang di apiDOS) dan hilang dari dropdown BRAND DOS. Export DOS ikut (dosExportBrands_).
- 2026-12-01 Fix overlap: baris TOTAL beku (tbody tr.totalRow:last-child / tfoot) z-index 7–9 supaya kolom kiri sticky (History Dealer hxk/hxn/hxb z4) tidak menembus TOTAL.
- 2026-12-01 Editor KPI/KPI RGM: Enter & ubah isian tidak loncat ke atas (bungkus v6KEditor simpan/pulihkan scroll + fokus; Enter = simpan isian).
- 2026-12-01 KPI RGM: kolom REGION DIHITUNG jadi chip + tombol + REGION LAIN (panel cari 2 kolom, SELESAI), chip region lain bisa dilepas ✕; KEMBALIKAN KE OTOMATIS jadi tombol kotak.
- 2026-12-01 Editor KPI RGM: isi TARGET tidak menggambar ulang tabel (update di tempat) → tidak geser; Enter pindah ke target baris berikutnya.
- 2026-12-01 Editor KPI: v6KSums dibungkus kunci posisi isian aktif (pratinjau RGM/ringkasan bobot berubah tinggi → halaman tidak geser; scroll samping tabel dipertahankan).
- 2026-12-01 Admin: panel Wilayah tambahan dipindah ke tab REGION › WILAYAH (sebelumnya jatuh ke SISTEM › LAINNYA).
- 2026-12-01 Kartu KPI RGM: nama indikator pakai LABEL dari setelan (fallback nama bawaan); type >2 diringkas 'DAQ · N type ⓘ' dengan pop daftar lengkap.
- 2026-12-01 Kartu KPI RGM: judul blok brand dengan >1 region diringkas 'N region ⓘ' (pop berisi daftar region + catatan dihitung dari semua penjualan region).
- 2026-12-01 KOREKSI REGION salah input (Super Admin, Cari & Edit Dealer › Region default): mode PINDAH REGION (lama) vs KOREKSI SALAH INPUT (boleh mundur s.d. 2025-12-01; baris ST/SO dealer bulan tidak dikunci dipindah ke partisi region baru lalu publish; bulan Period_Locks tidak diubah; pratinjau per bulan + centang paham + alasan). lib/region_fix.php (apiDealerRegionFixPreview/Save), audit DEALER_REGION_FIX. Dites unit dengan stub; belum dites dengan data asli.
- 2026-12-01 Video tutorial login pertama DSM + Google Authenticator (versi HP 9:16 & laptop 16:9) + sumber render di doc/panduan/video-authenticator/. Kode aplikasi tidak diubah.
- 2026-12-01 Video tutorial Authenticator: ditambah narasi suara perempuan (AI offline) versi HP & laptop.
- 2026-12-02 Fix Hak export: jenis export baru (tanpa baris) ikut aturan otomatis → Super Admin utama tidak terkunci dari panel Hak export. Kursor tombol nonaktif jadi not-allowed (bukan wait).
- 2026-12-02 Koreksi region (review AI Amien): validateConfigChange_ terima izin mapping mundur khusus koreksi (sebelumnya selalu gagal); riwayat Dealer_Region tidak dihapus; gagal baca Kunci periode → batal; koreksi dijalankan sebelum apiDealerSave; pratinjau menyebut semua toko di induk; Dealer_Region hanya dibalik bila snapshot belum berganti.
- 2026-12-02 Fix Alihkan Portofolio ke VACANT: akun VACANT area sumber selalu jadi kandidat penerima (sebelumnya tersaring beda penulisan wilayah → 'Assignment dealer tidak valid').
- 2026-12-02 Region dealer digabung (mockup v2): Super Admin boleh tanggal mundur untuk PINDAH REGION maupun KOREKSI SALAH INPUT (riwayat beda label); pratinjau dampak + centang muncul otomatis bila tanggal < data terpublikasi; Admin biasa tetap ke depan.
- 2026-12-02 Review AI Amien #2: rollback 3 keadaan (hanya dibalik bila TERBUKTI snapshot belum berganti); Period_Locks wajib ada + kolom PERIODE/TERKUNCI valid; region mundur wajib disimpan terpisah dari edit data dealer/induk (apiDealerSave tidak dipanggil); status queued diteruskan ke UI; VACANT kandidat dicocokkan via NIK (ptFindVacant_/ptVacantNik_), bukan teks wilayah.
- 2026-12-02 Review AI Amien #3: pratinjau wajib valid & terbaru (fixPreviewKey/seq; simpan ditolak bila pratinjau gagal/basi); VACANT kandidat juga cocok via area kanonis Region_Map (ptAreaKey_: REGION→WILAYAH_KPI), ptFindVacant_ ikut; audit setelah publish best-effort.
- 2026-12-02 Segmen PINDAH/KOREKSI dirapikan sesuai mockup (2 kartu berdampingan selebar form, judul tebal + keterangan biasa; lepas dari gaya tombol global).
- 2026-12-02 Penugasan Telemarketing: simpan dipercepat (memo pemilik dealer-brand, 1 query cek bentrok, insert batch 500, time limit 300s) — dugaan error 'Jawaban server tidak valid' karena kehabisan waktu untuk ribuan dealer.
- 2026-12-02 Anti-freeze: 3 observer di ui_rules.js (sudut tombol, dropdown bisa diketik, padding baris TOTAL) hanya memproses elemen yang baru ditambahkan, bukan seluruh halaman tiap ada perubahan DOM (dugaan penyebab Chrome 'not responding' di tabel besar).
- 2026-12-02 DOS PER BRAND: DOS dihitung seperti DOS per wilayah (stok & SO baris PERLU CEK DATA dikeluarkan), sebelumnya satu baris bermasalah bikin DOS brand '—'.
- 2026-12-02 Agent API (bot IT): resource baru dos_brand (DOS per brand / per TYPE bila brand diisi, basis 7/14/30/60/mtd) memakai apiDOS view WIDE; dokumen doc/agent-api/API_UNTUK_IT.md diperbarui.
- 2026-12-02 Agent API: resource baru dos_dealer (urut rendah/tinggi/habis/stok, cari, per type), kpi_rgm, dealer_status_12bln, wilayah_tambahan; agent_api.php memuat extra_region.php.
- 2026-12-02 Beranda/Eksekutif: total nasional per brand (target ST & DA) ikut target Big Region manual — selisih manual vs jumlah target sales ditambahkan ke node N, jadi total = jumlah kartu region.
- 2026-12-02 Koreksi region: simpan dijalankan di belakang layar (fastcgi_finish_request) karena publish penuh bisa > batas waktu nginx (504). Status via apiDealerRegionFixStatus (prop REGION_FIX_JOB), UI memantau tiap 5 detik; hanya 1 koreksi berjalan sekaligus.
- 2026-12-02 Heatmap region/big region: baris SALES LUAR AREA (SELL THRU) dari node.ext supaya rincian = TOTAL; klik → rincian penjual per brand (keep_seller.js open(key,brand)).
- 2026-12-02 ANALISA: tab baru REAKTIVASI DEALER (pertama) — perpindahan status bulan berjalan (anaMove_ di apiAnalisa: status cut off tgl 1 via dsLocked_ + ST periode → RECOVERY/REACTIVATION/ACTIVATION/RETENTION, BELUM), filter tambahan Brand/Status awal/Status bulan berjalan, 5 kartu, tabel per brand & daftar dealer (header & TOTAL freeze). Tab lama "Reaktivasi Dealer" → PRIORITAS HUBUNGI.
- 2026-12-02 DOWNLOAD STATUS DEALER: apiDealerStatusExport (hak export baru STATUS), periode cut off tgl 1, brand & status, Excel bentuk A/B/C + RINGKASAN (status, aktual ST bulan cut off, perpindahan).
- 2026-12-02 KPI: metrik baru RECOVERY / REACTIVATION / ACTIVATION / RETENTION (PortalCore::dealerMove: jumlah dealer ber-ST net>0 di periode dengan status brand cut off tgl 1 sesuai metrik), di KPI sales/ASM (policies) & KPI RGM (editor KPI sama), target lewat Edit target / Target_Input / Excel KPI (KPI_METRIC_COL, TARGET_INPUT_METRIC). KPI Khusus (model ST/DA sendiri) BELUM ikut.
- 2026-12-02 KPI: metrik MOD (istilah lain Dealer Aktif min 2 transaksi; dihitung sama dengan DA, target & label sendiri). Kartu 'Berhasil aktif lagi' di PRIORITAS HUBUNGI dihapus.

## 2026-12-02 · Validasi KPI indikator baru
- kpiValidationCompute_: MOD diperlakukan seperti DA; RECOVERY/REACTIVATION/ACTIVATION/RETENTION pakai status cut off (dsLocked_), kolom STATUS 1 <BULAN>, alasan "Status awal X → masuk Y".

## 2026-12-02 · Download Status: MATRIX + ASM
- Sheet MATRIX (satu tabel REGION | SUB REGION | ASM × status/perpindahan/ST per brand, TOTAL). Kolom ASM di sheet dealer. apiDealerStatusExport isi asm (rantai atasan, VACANT bila tidak ada).

## 2026-12-02 · Agent API DOS lengkap
- r=dos (dengan parameter) / r=dos_lengkap: brand, per dealer/type, basis mtd default, region/sub_region/kondisi/cari/urut, kolom region/sub/asm/sales, total, rentang sellout. r=dos tanpa parameter = format lama.

## 2026-12-02 · Fix xlsx Download Status + tombol filter Analisa
- xlsx: autoFilter sebelum mergeCells (urutan skema OOXML; Excel minta repair).
- Tombol RESET/DOWNLOAD STATUS selebar teks, kotak 6px, tinggi ikut dropdown (--v6fh).

## 2026-12-02 · Super Admin otomatis punya semua hak export
- exportAccessForUser_: SUPER ADMIN = semua jenis true. exportAccessCanManage_: cukup role SUPER ADMIN.

## 2026-12-02 · Reaktivasi Dealer: versi HP + STATUS BULAN INI
- anaMove_ isi `now` (rumus status sama, jendela P-2..P). Desktop: kolom STATUS BULAN INI + filter. HP: v6MoveMob (kartu mint, tombol kategori, kartu dealer, rincian popup). Warna ikut palet desktop.

## 2026-12-02 · Heatmap: transfer ke pemilik bukan luar area
- api_exec: penjualan yang credit-nya dialihkan ke pemilik dealer / sales efektif di region itu tidak lagi masuk ext (SALES LUAR AREA); sudah terhitung di baris sub region pemilik. Ext tinggal lokasi dealer beda region tanpa pemilik / kredit tetap.

## 2026-12-02 · Transfer Dealer: tanggal wajib + konfirmasi
- Tanggal berlaku kosong dari awal (PILIH TANGGAL), tombol cepat HARI INI / 1 BULAN INI / 1 BULAN LALU, Preview mati sampai dipilih, popup konfirmasi (merah bila mundur). Mockup dsm-transfer-dealer-tanggal.html.

## 2026-12-02 · DOS per brand desktop
- brandRows desktop pakai okStock/okSo (dulu masih !t.bad → DOS kosong bila ada 1 baris PERLU CEK DATA).

## 2026-12-02 · Panduan diperbarui
- 15 topik baru (BARU) + DOS & Kamus (DIPERBARUI), grup ANALISA, label tag, tab Cara Baca desktop ikut tampilkan Langkah/Status/Rumus/Contoh. Gaya kartu B (tabel istilah, tanpa warna-warni). Mockup dsm-panduan-update.html.

## 2026-12-02 · Filter Transaksi HP tidak terbuka (investigasi)
- v7TPeople/v7TrxFilter dibuat tahan data kosong (nama null, brand tanpa current). Klik FILTER dibungkus try/catch: kalau gagal muncul pesan error (untuk diagnosa). Penyebab pasti belum terkonfirmasi di server.

## 2026-12-02 · Halaman Informasi dirapikan + sub region
- dsm.js information(): satu baris cari, form dilipat 2 kolom, chip penerima (wilayah/sub region/role), ringkasan, daftar tabel. api_info: kolom SUB_LIST (migrasi otomatis), filter sub region untuk Sales/ASM/TM, RGM hanya ke Sales & ASM (server), subMap. Panduan topik m-info.

## 2026-12-02 · Tombol DOWNLOAD STATUS ikut hak export
- Disembunyikan bila canExport(STATUS) false (termasuk mode demo).

## 2026-12-03 · Heatmap: baris area/ASM/sales ikut aturan TOTAL
- orgHeat heatAdd: transaksi dialihkan ke pemilik (kredit-tetap PEMILIK) dihitung ke pemilik; terjual ke dealer berlokasi di region lain dilewati (masuk SALES LUAR AREA region itu). Sebelumnya TOTAL REGION 0 tapi baris berisi.

## 2026-12-03 · Koreksi: kolom REF_TRANSAKSI
- dsm_attr kolom ref_tx (ALTER otomatis), diisi saat publish; tabel Koreksi + pencarian ikut REF_TRANSAKSI.

## 2026-12-03 · Ikon aplikasi
- Ikon PWA (any + maskable), apple-touch-icon, favicon (png + ico) dari logo DSM; dipasang di index.php, manifest, klaim/index.php.

## 2026-12-03 · Koreksi: tab BEDA REGION + upload koreksi massal
- lib/region_diff.php (apiRegionDiffList/Stage/Commit), assets/region_diff.js, tab di tx_correction.js. Region dealer = RegionCore::route (sama Heatmap), lewati kredit-tetap. Download XLSX (kolom oranye REGION BENAR/BERLAKU MULAI/JENIS) → upload → pratinjau → simpan massal satu publish (job latar belakang REGION_FIX_JOB). Koreksi per baris pakai apiDealerRegionFixSave.

## 2026-12-03 · Koreksi region di antrean PUBLIKASIKAN
- apiRegionPending (job REGION_FIX_JOB + baris Dealer_Region nyangkut), apiRegionStuckDrop. publish_queue.js: item koreksi region berjalan + baris nyangkut (TERAPKAN = hapus lalu koreksi resmi / HAPUS), badge ikut hitung. Form dealer menolak koreksi region bila ada yang nyangkut/berjalan dengan pesan jelas.

## 2026-12-03 · Durasi per tahap publikasi
- publish_ mencatat durasi tiap tahap (prop PUBLISH_TIMING, 10 terakhir); apiPublishStatus ikut kirim timing; kartu DURASI PER TAHAP di Admin › Publikasi Data.

## 2026-12-03 · Koreksi region: batas 4 menit publish dilepas untuk proses latar belakang
- $GLOBALS[DSM_PUBLISH_BG] diset setelah fastcgi_finish_request di region_fix & region_diff; publish_ melewati guard 240 dtk bila flag aktif.

## 2026-12-03 · Publish via cron worker tanpa batas 4 menit
- Upload ST/SO & perubahan master sudah lewat antrean (pqWork_). Guard 240 dtk publish_ kini dilewati di PHP CLI (cron tools/publish_worker.php) dan proses latar koreksi region.

## 2026-12-03 · VACANT per sales resign
- apiPortfolioEnsureVacant(mode new|share,name): VACANT baru per sales (NIK VAC-AREA-2, -3, nama bisa diubah). Info vacant: daftar VACANT area + jumlah dealer. UI Alihkan Portofolio: 2 pilihan (bersama / baru khusus), chip VACANT ungu di Sales penerima.

## 2026-12-03 · Indikator publikasi langsung muncul
- publish_queue.js membungkus rpc: setelah panggilan simpan/upload, status antrean dimuat ulang (0,4 dtk & 4 dtk) — dulu menunggu polling 30 dtk sehingga publikasi cepat tak terlihat.

## 2026-12-03 · Upload ST/SO tidak batal karena publikasi lain
- publishRegionImport_ (jalur antrean): cek base snapshot & config hash dihapus; tetap cek pemilik pratinjau, umur ≤1 jam, periode terbuka. Pekerja sudah memasang di atas snapshot terbaru.

## 2026-12-03 · DSM Klaim: Daftar bank
- Super Admin: menu Daftar bank (#/sa/bank) tambah/hapus bank (claim_lookup kind=bank); bank yang dipakai rekening pengguna tidak bisa dihapus.

## 2026-12-03 · Beranda Sales/ASM: penempatan section per tab
- `index.php` `secTab()`: Status KPI dan Posisi di Tim masuk tab TIM & KPI; Dealer saya masuk RINGKASAN; Dealer perlu dikunjungi / Dealer prioritas disembunyikan dari tab lama (dipindah ke AKSI > DEALER). Sebelumnya section yang judulnya tak dikenal nebeng ke tab section sebelumnya, jadi KPI nyangkut di WILAYAH, dealer di TREN, TIM & KPI kosong.
- `assets/aksi.js` `dealerBlock()`: daftar Dealer perlu dikunjungi. Sales = 15 dealer miliknya, ASM = 2 dealer per sales.
- Belum dikerjakan: teks "target tercapai" saat periode selesai, "butuh/hari kerja" saat sisa hari 0, catatan "bulan ini masih berjalan", target Dealer Aktif 3 (1200%).
- WILAYAH disembunyikan di Beranda untuk role SALES (`index.php` v7Beranda).
- Target SO per dealer: Super Admin boleh unggah periode lalu (maks 12 bulan ke belakang, periode terkunci tetap ditolak); Admin biasa tetap hanya bulan berjalan dan ke depan (`lib/api_dealertarget.php`).
- Tabel KPI Khusus: kolom POIN DOS kini menampilkan poin langsung (+10/−5), bukan poin×bobot, sesuai skor backend; TOTAL TIM DOS pakai rata-rata hari (bukan jumlah) dan rata-rata poin (`assets/dsm.js`).

## 2026-12-03 · TIM › PUNISHMENT NO SALE
- `lib/api_nosale.php` (baru): `apiNoSaleList`, `apiNoSaleFreeSave`, `apiNoSaleFreeDelete`; tabel `dsm_nosale_free` (dibuat otomatis). Periode 23–22, ST semua brand device, 2 hari kerja berturut-turut 0 ST = Rp25.000 lalu hitungan mulai ulang. Minggu + Hari_Libur + hari bebas (CUTI/IZIN/SAKIT/KHUSUS) dilewati. VACANT otomatis bebas. Sales melihat sales se-RGM, jumlah jualan orang lain disembunyikan di server.
- `api.php`: require + DSM_ALLOWED + DSM_WRITE_FNS. `assets/nosale.js` (baru), `assets/tim_v2.js` tab ke-4, `assets/searchable.js` loader.
- Istilah UI: NO SALE (bukan "kejadian").

## 2026-12-04 · Sales nonaktif disembunyikan dari daftar
- `lib/auth.php`: `acctInactive_()` + `isInactiveSales_()` (kolom AKTIF di _Auth). Baris sales nonaktif tidak tampil di Perbandingan KPI/Tim KPI (`apiKpiTree`, `apiTeamKpi`), Early Warning (`api_analisa.php`), Pencapaian Tim (`apiTeam`), dan No Sale. Jualan sales nonaktif tetap dihitung di total ASM/RGM (scope tidak diubah).
- Belum: VACANT tampil hanya bila ada jualan (aturan lama dibiarkan), daftar lain (DOS, Brand, dll) belum dicek.

## 2026-12-04 · Mode Demo HP minimalis
- `assets/dsm.js` (banner demo): tambah chip `DEMO · NAMA…` + popup detail/tombol kembali. `assets/dsm.css`: di HP (≤760px) banner lama disembunyikan, chip tampil di pojok kanan atas sejajar baris DSM; desktop tidak berubah.

## 2026-12-05 · No Sale: dropdown seragam
- `assets/nosale.js`: filter Periode, Region, Sub Region memakai `dsmSearchable` (kotak dengan panah di ujung, tetap bisa diketik), sama dengan dropdown DSM lain. Opsi "Semua Region"/"Semua Sub Region".

## 2026-12-05 · Loading KPI & Validasi KPI + hitungan dipercepat (tahap 1)
- Loading (mockup doc/mockup/2026-12-05/dsm-kpi-loading.html): popup validasi langsung terbuka, juga saat ganti filter ASM/Sales; menu KPI satu kartu loading; ada COBA LAGI.
- `kpiValidationCompute_`: `dbaIndex_()` sekali; rekap IDDLE sekali per brand+periode. Uji tiruan lama vs baru sama 240/240.
- `apiKpiRgmPanel` di-cache; `apiKpiTree` + `apiKpiRgmPanel` ikut dipanaskan (setelah Beranda/DOS).
- Diuji: node/php lint, warm_test 13/13, tampilan dengan data tiruan 390px & 1440px. BELUM diuji di DSM asli / data asli; kecepatan belum diukur.

## 2026-12-05 · Generator Sell Thru masuk DSM (Admin › Data Harian)
- Baru: `lib/api_generator.php` (apiGenData, apiGenScope, apiGenSave; hanya Admin/Super Admin), `assets/generator/` (index.html, gen.js, gen.css, xlsx.lib.js). Logika screening diambil dari tool HTML asli, bukan ditulis ulang.
- Diubah: `api.php`, `lib/activity.php`, `assets/dsm.js`, `assets/admin_revision.js`, `assets/searchable.js`, `.gitignore`.
- Raw data hanya diproses di browser. Master dealer/produk/brand dari database (kontak dealer tidak dikirim). Setelan, preset filter, keputusan beda pemegang, SALES PERSON → NIK di file `storage/generator/setelan.json` (cek versi; tidak ikut zip backup DSM). Tanpa migrasi database.
- Aturan sales: tidak ada di daftar SALES PERSON → ditolak; NIK terdaftar di DSM → sales itu; ada di daftar tapi external / NIK kosong → pemegang dealer; kosong atau "-" di raw → pemegang.
- Tes lokal dengan data contoh 8.519 baris: file ST, Transfer_Dealer, Beda Pemegang, Ditolak sama persis dengan tool lama (beda hanya aturan baru dan nama kategori analisa "Sales external / tanpa NIK DSM"); KIRIM KE PRATINJAU ST → PERIKSA FILE di DSM total cocok; tampilan 390px dan 1440px; multi bulan. BELUM diuji dengan raw + master asli dan di server asli.
- Menu "Rapikan region dealer" tetap mengikuti batas wewenang upload dealer Admin (tidak diubah).

## 2026-12-05 · Panduan Generator Sell Thru + topik Admin di Panduan muncul lagi
- `panduan-content.js`: topik baru "Generator Sell Thru" (grup Admin, tag BARU).
- `panduan.js`: `okRole` membaca `window.BOOT`, padahal BOOT dideklarasikan `let`, jadi semua topik yang dibatasi role (termasuk semua topik Admin) tidak pernah tampil. Sekarang membaca `BOOT` langsung; pembatasan role tetap.
- Diuji lokal sebagai Admin, desktop dan 390px. Belum diuji sebagai role lain.

## 2026-12-05 · Wewenang Admin: region dealer & dealer baru semua wilayah + bug Edit Field Customer
- Keputusan Bro Ary: (1) Admin boleh mengubah REGION dan SUB REGION dealer di luar wewenangnya lewat Edit Field Customer; REGION harus ada di daftar resmi (SETELAN generator / bawaan), SUB REGION harus sudah dikenal; kolom lain tetap ditolak. (2) Admin boleh menambah dealer BARU untuk sales di wilayah mana pun. Edit field lain dan transfer tetap dibatasi.
- Bug lama diperbaiki (`lib/bulk.php`): Edit Field Customer mencocokkan per KODE CUSTOMER saja, sehingga induk dengan beberapa toko bisa saling menimpa. Sekarang per ID_DEALER; induk banyak toko tanpa ID_DEALER ditolak.
- Belum dicek: apakah data server sudah pernah terdampak bug ini. Pilihan sales di "Tambah satu dealer" (form) tidak diubah.
- Diuji lokal: aturan tolak/terima, commit hanya mengubah toko yang dituju, file dari generator lolos pratinjau. Belum diuji di server/data asli.

## 2026-12-05 · Form "Tambah satu dealer": pilihan Sales semua wilayah
- `lib/api_import.php` (apiAdmin): daftar baru `dealerSales` (nik, nama, role, wilayah saja). Daftar akun `users` tidak diperluas.
- `assets/dsm.js` (dealerEditor): dropdown memakai `dealerSales`.

## 2026-12-05 · Popup di dalam aplikasi pada Notifikasi Khusus
- Backend: lib/api_notif.php (popup, apiNotifPopups/PopupRead/Readers/PopupStop), api.php, lib/api_telemarketing.php.
- Frontend: assets/notif.js (form, popup bawah, daftar sudah baca), assets/dsm.js (cek saat dibuka, hapus saat keluar), panduan-content.js.
- Tes lokal (MariaDB): validasi tanggal/panjang, hak akses (bukan penerima, bukan pengirim), migrasi tabel lama, jadwal lewat cron, UI 390px dan 1440px. Belum di server asli.
- Revisi: desktop (lebar 861px ke atas) popup tampil di tengah; HP tetap dari bawah (assets/notif.js). Dicek 1440px dan 390px di server tes.

## 2026-12-05 · Region dealer baru ikut Sales + kolom NAMA SALES di hasil Generator
- Dealer BARU (upload Generator, upload manual, tambah satu): REGION = region Sales, SUB REGION = sub region Sales; isi file diabaikan. Kotak SUB REGION di form tambah dealer dihapus. Dealer lama tidak diubah.
- Generator: Master_Transaksi dan Template_Dealer punya kolom NAMA SALES (tidak dibaca saat upload); pratinjau dealer baru memakai region Sales.
- File: lib/bulk.php, lib/sheetio.php, lib/api_generator.php, assets/generator/gen.js, assets/dsm.js, panduan-content.js.
- Tes lokal: tambah satu dealer, upload file dealer (REGION/SUB REGION ngaco tertimpa), Pratinjau ST 8.306 baris dari file ber-NAMA SALES, hasil screening sama dengan generator lama, paket dealer baru. Belum di server asli.

## 2026-12-05 · Generator: tabel laporan (Ditolak / Perlu dilihat) tidak rapi
- Sebab: class `.det` dipakai dua hal (kotak tabel dan banner tugas), jadi tabel kena padding: baris muncul di atas judul kolom dan kanan terpotong. Banner diganti class `.detb`.
- File: assets/generator/gen.js, assets/generator/gen.css. Dicek di server tes 1100px dan 390px; banner tugas tidak muncul di data tes.

## 2026-12-05 · Transfer Dealer: pesan jelas bila yang diisi kode toko
- Bila KODE CUSTOMER di file berisi kode toko (ID_DEALER) atau kode induk lama, alasan tolak menyebut induk yang harus dipakai dan bahwa semua toko di induk ikut pindah. Tidak diganti otomatis; aturan transfer tidak berubah.
- File: lib/bulk.php. Dites di server tes (kode toko, kode tidak ada, kode induk). Kode induk lama belum dites.

## 2026-12-07 · Target Big Region: titik ribuan dibaca ribuan
- Simpan target di panel Region per brand & target Region memakai targetNumber_ (sama seperti upload target sales): `16.224` = 16224, bukan 16,224. Data lama yang sudah terlanjur salah tidak diubah; diketik ulang manual.
- File: lib/regionbrand.php. Dites parser saja; belum lewat layar panel.

## 2026-12-07 · Analisa › Reaktivasi Dealer: ringkasan per level + tab STATUS DEALER
- Mockup disetujui: doc/mockup/2026-12-07/dsm-reactivation-per-level-v2.html (desktop, opsi A) dan dsm-reactivation-per-level-hp-v2.html (HP).
- Desktop: panel PER BRAND dapat 2 tab (REAKTIVASI | STATUS DEALER) dan tombol level BRAND / SALES / ASM / RGM / SUB REGION / REGION; atasan ikut tampil. Klik baris mempersempit Daftar Dealer (tombol LEPAS FILTER), tabel ringkasan tidak ikut menyempit, tidak mengubah filter bar. Level selain BRAND membuat panel selebar halaman (Daftar Dealer di bawahnya).
- HP: kartu Perpindahan Status dapat pilihan PER KATEGORI (tampilan lama, default) | PER LEVEL | STATUS DEALER; kolom nama menempel, atasan kecil di bawah nama, ketuk baris = bottom sheet daftar dealer + TUTUP.
- STATUS DEALER = status yang dikunci tgl 1 (dsLocked_), per pemilik dealer; brand TOTAL = status gabungan per dealer, brand tertentu = per brand. Dealer tutup tidak dihitung. Sales nonaktif tidak jadi baris SALES (tetap masuk total atasan), ada catatan jumlahnya.
- Backend: anaMove_ (lib/api_analisa.php) menambah `st` (jumlah per pemilik, brand, status) dan `ia` (NIK sales nonaktif) hanya untuk apiAnalisa; export status tidak berubah.
- Frontend: assets/dsm.js, assets/ui_rules.css, panduan-content.js. Label di kode memakai istilah SUMBER (BIG REGION / REGION) karena region_labels.js menerjemahkan teks layar.
- Dites: backend anaMove_ dengan data buatan (dealer tutup tidak dihitung, PROSPECT terhitung); tampilan di server tes dengan data tiruan 1440px dan 390px (tanpa error, tanpa geser horizontal body). BELUM dites dengan data asli. Catatan: PROSPECT yang belum pernah order ikut di angka STATUS DEALER tapi tidak ada di Daftar Dealer (daftar memang hanya dealer yang punya status / ST).

## 2026-12-07 · Punishment No Sale: sumber data salah (BUG, diperbaiki)
- Gejala (laporan user): semua sales tampak tidak jualan (12 hari nol, 6 no sale, Rp150.000 sama untuk semua), padahal Transaksi menunjukkan ada jualan (mis. ABDURACHIM NR 1 s/d 5 Des).
- Sebab: apiNoSaleList membaca ST harian dari tabel `dsm_attr`, padahal tabel itu hanya berisi baris PENGECUALIAN atribusi (marker TRANSFER / KOREKSI / ST_BERBEDA / perlu ditinjau), bukan semua transaksi. Jualan biasa tidak terbaca.
- Perbaikan: ST harian semua brand device sekarang dihitung dari `$db['cubes']` (data yang sama dengan halaman Transaksi / Analisa, NIK efektif) lewat fungsi baru `nsAgg_` (cache per versi data). Neto per hari (retur mengurangi). Tanggal data terakhir dan transaksi pertama sales juga dari cubes. Aturan hitung (`nsCompute_`) tidak berubah.
- File: lib/api_nosale.php. Dites `nsAgg_` + `nsCompute_` dengan data buatan; BELUM dites dengan data asli (cek ABDURACHIM NR: 1, 2, 3, 4, 5 Des harus tidak lagi tercatat 0 ST).

## 2026-12-07 · Notifikasi Khusus: sasaran PER ROLE dan PER SUB REGION boleh lebih dari satu
- Mockup disetujui: doc/mockup/2026-12-07/dsm-notif-multi-role.html. Chip role / sub region bisa dinyalakan beberapa sekaligus (tanda ✓), ada tombol PILIH SEMUA dan KOSONGKAN, teks jumlah penerima menyebut pilihan (mis. ADMIN + RGM). Kosong ditolak dengan pesan "Pilih minimal satu ...".
- Target tersimpan sekarang `{type:'role', roles:[...]}` / `{type:'region', regions:[...]}`. Pesan lama yang hanya punya `role` / `region` tunggal tetap dibaca (ntList_ di lib/api_notif.php).
- File: assets/notif.js, lib/api_notif.php. Dites: ntResolve_ (banyak, satu nilai lama, kosong) dan tampilan di server tes (pilih ADMIN + RGM = 7 orang, pilih semua = 107, sub region 2 pilihan = 25), tanpa error console. Belum dites kirim sungguhan dan jadwal.
- Label di kode memakai istilah sumber ("region"), diterjemahkan layar menjadi SUB REGION oleh region_labels.js.

## 2026-12-07 · Perbaikan "Page Unresponsive" (Chrome/Edge) di tabel lebar, mis. Summary History Dealer
- Penyebab (diukur di Chromium dengan profil CPU, data contoh 10 brand x 3 indikator x 13 bulan): skrip "kolom pertama menempel + lebar kolom bisa ditarik" di index.php (blok `.table-scroll>table`) membaca `getComputedStyle(th)` lalu langsung menulis `th.style.position` untuk SETIAP kolom, selang-seling. Itu memaksa hitung ulang gaya per kolom. Tabel summary 30 baris (13.576 sel) memblokir halaman 50,7 detik; 8 baris 19 detik.
- Perbaikan: semua pembacaan dikerjakan dulu, baru penulisan. Perilaku sama. Setelah perbaikan tugas terpanjang 486 ms (30 baris) dan 200 ms (8 baris).
- File: index.php saja. Belum dites di data asli; Chrome/Edge user yang mengeluh perlu mencoba lagi. Sisa: tabel sangat besar (level SALES ratusan baris) tetap berat karena skrip lain; belum disentuh.

## 2026-12-07 · Panel PER LEVEL / STATUS DEALER (Analisa › Reaktivasi, desktop): rapikan kepala panel
- Pilihan BRAND di dalam panel STATUS DEALER dibuang (sudah ada di filter bar atas dan nyambung ke V6MV.b). Hanya desktop; HP tidak diubah.
- Keterangan ("jumlah dealer · ...") sekarang di bawah judul, bukan di sampingnya; chip "STATUS DIKUNCI" tetap di kanan. File: assets/dsm.js, assets/ui_rules.css (hanya .v6mvX).
- Permintaan "berlaku untuk semua panel" BELUM dikerjakan: ada ±30 kepala panel `.ph` dengan h3 + .hint sejajar di dsm.js dan file lain. Perlu mockup SEKARANG vs USULAN dulu.

## 2026-12-07 · Analisa › Reaktivasi Dealer: panel level dan DAFTAR DEALER selalu berdampingan (desktop)
- Permintaan Bro Ary: tabel jangan pindah ke bawah saat level diganti (SALES, ASM, RGM, SUB REGION, REGION).
- assets/ui_rules.css: `.v6mvG.one` (dipakai selain level BRAND) tidak lagi 1 kolom, tapi 2 kolom (1.15fr : 1.6fr); di layar ≤900px tetap menumpuk. Sel tabel panel level dipaksa `nowrap` supaya baris tidak jadi 2 baris. Kolom yang tidak muat di panel kiri digeser horizontal di dalam panel (header dan TOTAL tetap menempel).
- Dites di 1440 dan 1920 dengan data tiruan; belum dites dengan data asli.

## 2026-12-07 · Menu baru EXPORT DATA (satu halaman untuk semua download)
- Mockup disetujui: doc/mockup/2026-12-07/dsm-export-data-v2.html. Menu tampil untuk Admin/Super Admin atau siapa pun yang punya minimal satu hak export (grup KERJA di menu atas, LAINNYA di HP).
- assets/export_hub.js (baru): kartu DATA BISNIS sesuai hak export (RINGKASAN langsung unduh; BRAND, KPI, DOS, DAFTAR DEALER, DEALER PERFORM, STATUS DEALER membuka dialog export yang sudah ada, jadi filter dan isi file sama persis dengan tombol di halaman lama). KHUSUS ADMIN: RAW TRANSAKSI membuka dialog langsung; Data Master & Target, Daftar User & PIN, Riwayat Pemilik, Template Transfer (dan Kontak Dealer khusus Super Admin) membuka menu Admin lalu menggulir ke panelnya.
- Perubahan kecil: dsm.js (titles, cabang render, teks subjudul, ikon), telemarketing/tm.js (tmMenuAllowed), topnav.js, index.php (GROUPS), searchable.js (loader v20261207a).
- Tombol export di halaman lama TIDAK dihapus. Belum ada: ceklis beberapa kartu sekaligus dan filter di dalam kartu (v1 memakai dialog lama); File Backup tetap hanya di Admin.
- Dites dengan data tiruan di 1440 dan 390 (Admin dan ASM); belum dites dengan data asli, dan scroll ke panel Admin belum dicek di data asli.

## 2026-12-07 · Fix tombol tab Reaktivasi polos di Chrome (cache CSS)
- Penyebab: assets/searchable.js memuat ui_rules.css dengan versi statis `?v=20261202h`; file berubah beberapa kali tanggal 7 tanpa naik versi, sehingga Chrome memakai salinan lama (tanpa gaya tab PER KATEGORI / PER LEVEL / STATUS DEALER dan tanpa layout berdampingan). Firefox lolos karena revalidasi.
- Perbaikan: versi naik ke `20261207a`. Aturan: setiap ubah ui_rules.css, naikkan versinya di searchable.js.

## 2026-12-07 · Download Status Dealer: tanpa merge, sheet MATRIX jadi Summary ASM, plus Summary Sales / Sub Region / Region
- Permintaan Bro Ary (file contoh Status-Dealer-2026-12-2.xlsx). assets/dsm.js `v6StatusXlsx` ditulis ulang: tidak ada mergeCells sama sekali, judul blok pakai Center Across Selection (`centerContinuous`) di RINGKASAN, semua Summary, dan sheet DEALER.
- Sheet baru (semua bentuk file A/B/C): RINGKASAN, Summary ASM (dulu MATRIX), Summary Sales (REGION|SUB REGION|ASM|SALES), Summary Sub Region (REGION|SUB REGION), Summary Region (REGION). Format blok per brand sama dengan contoh: baris 3 judul center across, baris 4 nama brand di tiap kolom, baris 5 judul kolom, garis kiri/kanan per blok, baris TOTAL abu dengan garis bawah, header beku di baris 5. Tab Summary Sales/Sub Region/Region kuning seperti contoh.
- Sales nonaktif tampil dengan akhiran (NONAKTIF) di Summary Sales sehingga total sama dengan sheet lain. lib/api_analisa.php `apiDealerStatusExport` kini mengirim `ia` (nik sales nonaktif).
- Dites: file dibuat dari data tiruan di Chromium, dicek dengan openpyxl (0 merge, alignment centerContinuous, total semua Summary sama). Belum dibuka di Excel asli dan belum dites dengan data asli.

## 2026-12-07 · Keterangan panel selalu di bawah judul (semua panel)
- Mockup disetujui: doc/mockup/2026-12-07/dsm-subjudul-di-bawah-judul.html ("gas semua").
- assets/ui_rules.css: satu aturan global untuk kepala panel `.panel>.ph` dan panel lipat `summary.ph`: judul baris 1, keterangan (`.hint`/`.muted`/`small`) baris 2, tombol/chip aksi di kanan. Versi ui_rules.css di searchable.js naik ke 20261207b.
- Dites: panel contoh (dengan tombol, tanpa keterangan, panel lipat) di 1440 dan 390, keterangan selalu di bawah judul. Belum diaudit satu per satu di semua halaman dengan data asli; panel dengan kepala buatan sendiri (bukan `.ph`) tidak tersentuh.

## 2026-12-07 · Alihkan Portofolio: simpan dulu, publikasi lewat antrean
- Mockup disetujui: doc/mockup/2026-12-07/dsm-transfer-simpan-dulu.html ("gas semua").
- lib/api_portfolio.php `apiPortfolioTransferCommit`: bila payload `defer` aktif, parts tidak dikirim ke `publish_()` sehingga `publishQueueDeferOk_` bisa menunda; perpindahan tersimpan dulu, publikasi master dikerjakan antrean (cron / kick). Respons membawa `queued`.
- assets/portfolio_transfer.js: konfirmasi mengirim `defer:true`, tampil kotak status 2 langkah (simpan, publikasi di latar), tombol dikunci selama proses, setelah selesai tombol jadi TUTUP dan chip antrean di-refresh (`pqRefresh`). Versi aset di searchable.js jadi `20261207a`.
- Catatan jujur: logika defer dicek dari kode (php -l, node --check), DB tes tidak punya sales sehingga commit penuh belum dijalankan; belum dites dengan data asli. Rollback backend tidak lagi mencakup gagal publikasi (antrean coba ulang tiap 5 menit). Tombol COBA PUBLIKASI LAGI dari mockup belum dibuat.

## 2026-12-07 · Notifikasi: Riwayat rapi di HP, popup berlaku sampai default hari ini, font Inter
- Mockup disetujui: doc/mockup/2026-12-07/dsm-riwayat-notifikasi.html dan dsm-notif-berlaku-sampai.html.
- assets/notif.js: Riwayat di HP (<=700px) jadi kartu per notifikasi (waktu + badge, judul, isi 2 baris, kotak PENGIRIM/TERKIRIM/DIBUKA, tombol SUDAH BACA / BATALKAN); desktop tetap tabel dengan header abu #E6EBF1, kolom Judul lebar, waktu tidak patah. Badge jadi kotak 4px.
- "Popup berlaku sampai": default HARI INI (dulu 7 hari, dihitung dari tanggal kirim bila dijadwalkan) + tombol cepat HARI INI / BESOK / 3 HARI / 7 HARI. Batas server (maks 90 hari, tidak sebelum tanggal kirim) tidak diubah.
- Semua font di menu notifikasi diseragamkan ke Inter (dulu 9 tempat system-ui).
- Dites di Chromium dengan data tiruan (390 dan 1440, tanpa error console, tanpa scroll horizontal). Belum dites dengan data asli. Aset dimuat lewat index.php (filemtime), tidak perlu naik versi.

## 2026-12-07 · Atur KPI per LEVEL (Sales / ASM)
- Mockup disetujui ("gas"): doc/mockup/2026-12-07/dsm-atur-kpi-level.html. Latar: KPI 2027 beda indikator per jabatan (Sales: ST + MOD + Dealer Recovery, ASM: ST + Dealer Activation + Dealer Reactivation), bobot tiap level berdiri sendiri.
- lib/publish.php: KPI_CFG_HEADS + kolom LEVEL (kosong = SALES). lib/core.php `normalize`: baris LEVEL=ASM masuk `meta.asmPolicies`, `meta.policies` hanya Sales (semua pemakai lama tidak berubah); bobot dikunci 100 per level+kelompok. `PortalCore::kpi`: owner ASM (menilai timnya, bukan ASM acting) memakai set ASM region itu bila ada; kosong = ikut set Sales (bulan lama tidak berubah).
- lib/api_kpi.php: `apiKpiGet` mengirim `asmCfg`; `apiKpiSaveRegion(..., $reason, $level)` menyimpan/menghapus per level (KPI Big Region SALES tetap tidak boleh kosong, set ASM boleh kosong); Edit Target menambah kolom metrik indikator ASM untuk tiap sales (target ASM = jumlah sales). lib/api_export2.php: peringkat nasional level ASM memakai set ASM. lib/api_telemarketing.php: asmPolicies dikosongkan seperti policies.
- assets/dsm.js: editor Atur KPI region/sub region punya tombol LEVEL SALES / ASM (edit tertahan per level sampai simpan), SALIN DARI SALES, HAPUS SET ASM. assets/ui_rules.css + searchable.js versi `20261207d`.
- Dites: tools/tests/kpi_level_test.php (5 skenario skor), normalize (pisah Sales/ASM + bobot), UI di Chromium 1440 dan 390 dengan data tiruan (ganti level, salin, simpan mengirim level ASM, muat ulang). Belum dites dengan data dan tampilan asli di server; halaman lain yang menyusun daftar indikator tanpa melewati `kpi()` memakai set Sales.

## 2026-12-07 · Edit Target: brand nonaktif tidak jadi kolom kosong
- Laporan Bro Ary (screenshot): di Edit Target kolom brand yang sudah dinonaktifkan di menu Brand masih muncul (ST HONOR, MOTOPAD, dst).
- lib/api_kpi.php `apiTargetGet`: kolom bebas (brand × metrik) tidak lagi dibuat untuk brand NONAKTIF (`brandInactive_()`). Kolom yang dipakai indikator KPI bulan itu atau yang sudah ada isinya tetap tampil, supaya data lama tidak hilang dari layar. Export template ikut karena memakai daftar kolom yang sama.
- Belum dites dengan data asli (hanya php -l dan render panel dengan data tiruan). Dropdown brand di Atur KPI belum diubah.

## 2026-12-08 · Cek Region Dealer (Admin › Region)
- Permintaan Bro Ary: pengecekan dealer yang region master, region default, dan region sales-nya tidak sejalan (kasus SINAR JAYA 319.568: default Sulawesi Selatan karena sales maintain-nya pegang Sulawesi Selatan). Mockup v3 disetujui ("gas"): doc/mockup/2026-12-08/dsm-cek-region-dealer-v3.html.
- lib/region_check.php (baru, hanya membaca): `apiRegionCheckList`. Per KODE CUSTOMER induk, dealer tutup dilewati. Tanda: MASTER_BEDA (REGION master != region default hasil RegionCore::route), DEFAULT_LUAR_SALES (default tidak ada di wilayah utama + wilayah tambahan aktif sales), DUGAAN_KOTA (SUB REGION master beda dari mayoritas kota; kota minimal 4 dealer dan 80% sepakat). Saran perbaikan dihitung dari data. Admin dan Super Admin boleh melihat; `canFix` hanya Super Admin. Didaftarkan di api.php (DSM_ALLOWED, read-only).
- assets/region_check.js (baru): panel, kartu ringkasan, filter (cari, Region, Sub Region, chip masalah), tabel desktop, kartu HP, EXPORT (CSV di browser, ikut filter), layar PERBAIKI. Hanya satu perbaikan yang disimpan langsung dari sini: tambah wilayah tambahan (apiExtraRegionSave). Koreksi/pindah region dan ganti sales SENGAJA hanya membuka form dealer yang sudah ada (butuh pratinjau dampak, proses latar 1-5 menit, dan aturan Transfer per brand).
- Dipasang: assets/dsm.js (panggilan panel), assets/searchable.js (muat + versi aset), assets/admin_revision.js (grup REGION › WILAYAH).
- Tes: tools/tests/region_check_test.php (9 lulus, data buatan; menemukan dan memperbaiki bug kode induk jadi int karena kunci array). UI dites dengan rpc tiruan di Chromium desktop 1440 dan HP 390 (filter, layar PERBAIKI, simpan, export, tombol terkunci untuk Admin, buka form dealer). BELUM dites dengan data asli dan belum dilihat di dalam Admin sungguhan (tab/folding).
- panduan-content.js: topik Panduan "Cek Region Dealer" (Admin, tag BARU). Aturan Bro Ary: tiap fitur baru yang bermanfaat diberi Panduan.
- Catatan: panel lama "Validasi region dealer" (Super Admin) masih ada dan tidak diubah; panel baru adalah versi yang lebih lengkap.

## 2026-12-08 · Status dealer per brand: tidak ada lagi status lama "PASIF" di kartu
- Laporan Bro Ary (screenshot HP, Dealer › ITEL): muncul kartu "PASIF 1" di samping PASSIVE/IDLE/INACTIVE/PROSPECT. Rumus status baru (lib/dealer_status.php) tidak pernah menghasilkan PASIF; angka itu bocoran status LAMA (`$bs` di lib/core.php) untuk dealer-brand yang pernah order sebelum basis data (Jan 2026) tapi tidak ada jejak di jendela pola baru, sehingga `$ds['bs'][$b]` kosong dan jatuh ke nilai lama.
- lib/core.php: bila status baru tersedia, brand tanpa jejak = `DS_NEVER` (PROSPECT) sesuai aturan "belum pernah ambil brand ini sejak basis data". Status lama (PASIF/AKTIF/BULAN/IDLE) tidak lagi bocor ke kartu atau filter.
- Belum dites dengan data asli (cek: kartu PASIF hilang dan PROSPECT ITEL bertambah 1). Laporan harus dibangun ulang (publish/refresh) supaya angka berubah.

## 2026-12-08 · DOS Internal tahap 1 (halaman SCM + halaman Lihat + panel Admin)
- Keputusan Bro Ary: data DOS tidak di database; file di server (storage/dos, git-ignored), dihitung di browser (pola Generator ST). SCM tanpa login DSM, PIN pribadi 6 angka; divisi lain pakai PIN lihat. Halaman RGM ke atas di dalam DSM MENYUSUL (belum dibuat).
- Backend: lib/dos_internal.php (PIN HMAC+PEPPER, token bertanda tangan 30 menit geser, kunci 5 salah PIN = 15 menit PER IP (bukan per orang), riwayat 30 hari + PULIHKAN, master item/gudang/harga, setelan Product Group, filter Product Group di server untuk peran lihat, log), dos.php (endpoint mandiri POST), api.php (apiDosAdmin, apiDosAdminSave: Super Admin; fungsi tulis diblokir di Demo).
- Frontend assets/dos/: dos_core.js (baca xlsx/csv, alias header, validasi, hitung DOS = (stok+PO)/(ST30/30), merah bila DOS>60 atau ada stok tapi ST 0, model tabel -> HTML/canvas PNG/Excel/ZIP), dos_view.js (tabel PER TYPE, PER WARNA & GUDANG, RINGKASAN >60 HARI, SALIN FOTO, SIMPAN FOTO, EXPORT EXCEL), scm.html/scm.js (7 menu), lihat.html, dos.css. Panel Admin: assets/dos_admin.js (Admin > Data & Upload > DOS Internal), dipasang di dsm.js, searchable.js, admin_revision.js. Panduan: topik a-dos-internal.
- Beda dari mockup: kunci PIN per IP; kolom PERTAMA MUNCUL di PERLU DIISI diganti DITEMUKAN DI; gudang yang belum ada di master hanya terhitung di ALL.
- Tes: tools/tests/dos_internal_test.php (38 lulus); e2e Chromium dengan php -S + data tiruan (upload master & harian, validasi, tabel, foto PNG, ZIP, Excel, HP 390) tanpa error console. BELUM dites: data asli SCM, panel Admin di aplikasi DSM (hanya php + node --check), SALIN FOTO ke clipboard (browser headless), server produksi.
- Ditunda tahap 2: STOCK MOTOPAD per region (arti "-S" dan NEW/OLD belum jelas), STOCK DL/DOS DL, ST 14D, halaman RGM di DSM.

## 2026-12-08 · Alamat pendek DOS Internal
- dos-scm.php dan dos-lihat.php (root): redirect 302 ke assets/dos/scm.html dan lihat.html. Tanpa ubah .htaccess. Panel Admin dos_admin.js menampilkan alamat pendek.

## 2026-12-08 · DOS Internal: PIN ketikan sendiri + panel Admin dirapikan
- Permintaan Bro Ary: PIN bisa dibuat sendiri, bukan hanya generate; panel Admin jelek dan font tidak konsisten (mockup: doc/mockup/2026-12-08/dsm-dos-admin-panel.html, "gas").
- lib/dos_internal.php: `dosPinChoose_` (PIN kosong = otomatis; diketik = 6 angka, unik, ditolak bila mudah ditebak: angka sama, berurutan naik/turun, berulang 12 12 12 / 123 123), dipakai op add, reset, viewReset. Ganti PIN sendiri oleh SCM juga menolak PIN lemah. Balasan: `pin` hanya bila otomatis, `custom` bila diketik.
- assets/dos_admin.js ditulis ulang: kartu mint, alamat halaman dengan tombol SALIN, tabel gaya abu, pill status, kotak PIN BARU, popup PIN dengan SALIN PIN. Semua font Inter dipaksa; isi tabel 11px sama dengan header (CSS DSM menimpa ukuran, dilawan dengan selector #app #main #view). searchable.js: versi aset dos_admin naik ke 20261208b.
- Tes: tools/tests/dos_internal_test.php 51 lulus. Panel dirender dengan CSS asli DSM (index.php) di Chromium 1440 dan 390 dengan rpc tiruan: satu keluarga font, tanpa error console, tanpa scroll horizontal. Belum dites di aplikasi DSM sungguhan.

## 2026-12-08 · Riwayat Transfer: batalkan PER DEALER
- Permintaan Bro Ary: membatalkan satu entri lama (mis. urutan ke-10) tanpa ikut membatalkan entri yang lebih baru; pratinjau harus menampilkan dealer kembali ke siapa ("gas").
- lib/transfer_undo.php: `undoScan_` (dealer yang berubah vs foto `before` entri; OK = punya baris tulisan entri itu dan tidak ada yang lebih baru, KONFLIK = sudah diubah lagi), `undoApply_` (kembalikan baris DBA, Dealer_Assignment_History, dan NIK di Master_Customer hanya untuk dealer terpilih), `apiTransferUndoPreview`, `apiTransferUndoSelective` (checkpoint, publish ulang, audit TRANSFER_UNDO_DEALER, rollback bila gagal). Opsi aktifkan lagi akun Sales untuk entri Resign (NIK sumber dicari dari Portfolio_Exit yang ditulis entri itu). UNDO_KEEP 15 → 30. Daftar riwayat menambah flag `selective`.
- api.php: dua RPC baru terdaftar (Selective juga di DSM_WRITE_FNS, diblokir di Demo). assets/dsm.js: tombol BATALKAN PER DEALER dan layar pratinjau (openUndoDealer). panduan-content.js: topik "Riwayat Transfer: batalkan per dealer".
- Batasan: target (Target_Input/Target_Periode/_kk_target) TIDAK dikembalikan; dealer yang berubah tanpa jejak waktu (edit master manual) tidak disentuh; perubahan dari upload Excel atau PIC Dealer Brand tidak ada di riwayat.
- Tes: tools/tests/transfer_undo_selective_test.php (12 lulus, grid buatan). UI dirender di Chromium dengan rpc tiruan. BELUM dites dengan data asli dan server: coba satu entri dulu, baca pratinjau sebelum konfirmasi.


## 2026-12-08 · Riwayat pemilik dealer: bisa pilih 6 bulan lalu
- Laporan Bro Ary: dropdown PERIODE hanya menampilkan bulan berjalan (bulan lalu belum dikunci dan belum punya foto). lib/owner_snapshot.php `apiOwnerHistoryBoot` menambah 6 bulan terakhir yang belum dikunci; backend memang sudah menghitung periode belum dikunci dari penugasan berlaku-tanggal (posisi akhir bulan), jadi tidak ada perubahan hitungan.
- assets/owner_history.js: label "belum dikunci" dan keterangan "DIHITUNG ULANG DARI RIWAYAT PENUGASAN · POSISI AKHIR BULAN · JABATAN DAN REGION DATA TERKINI" untuk bulan lalu. Pemilik (NIK) sesuai penugasan berlaku-tanggal; nama jabatan dan region memakai data terkini.
- Belum dites dengan data asli (cek dealer 320.887 pada periode 2026-11).

## 2026-12-08 · Riwayat pemilik dealer: KEMBALIKAN KE PEMILIK PERIODE INI
- Permintaan Bro Ary (mockup doc/mockup/2026-12-08/dsm-owner-history-kembalikan.html, "gas"): assignment salah dari upload/PIC Dealer Brand tidak ada di Riwayat Transfer dan belum ada fitur hapus assignment; panel Riwayat pemilik dealer dapat tombol pengembalian ke posisi akhir bulan lalu.
- lib/owner_restore.php (baru): `orRestoreDealer_` murni (hapus penugasan dealer-brand ACTIVE dengan mulai > akhir periode, buka lagi baris yang berlaku saat itu dan dicap pelaku/waktu; bila pemilik periode itu hanya terbaca dari Dealer_Assignment_History/master, riwayat generik dealer dibereskan sama dan NIK master hanya diubah bila diisi oleh perubahan yang dihapus; hasil disimulasikan, yang tidak bisa dipulihkan dilewati), `apiOwnerRestorePreview`, `apiOwnerRestoreApply` (checkpoint, publish ulang, audit OWNER_RESTORE, rollback bila gagal, terdaftar di Riwayat Transfer sebagai TRANSFER sehingga bisa dibatalkan per dealer). Hanya periode yang sudah lewat; maksimal 400 dealer-brand; Admin biasa dibatasi kewenangan pemilik asal dan tujuan.
- lib/owner_snapshot.php: boot memuat 6 bulan lalu; ohRows_ menambah `past`, `nowNik`, `nowNama` untuk periode lalu. api.php: 2 RPC (Apply di DSM_WRITE_FNS, diblokir Demo).
- assets/owner_history.js: kolom PEMILIK PERIODE INI dan PEMILIK SEKARANG, kotak centang, tombol KEMBALIKAN KE PEMILIK PERIODE INI, layar pratinjau. Tombol kotak 32px sudut 6px (bukan kapsul), dropdown pakai dsmSearchable (gaya DSM). assets/dsm.js: tombol batalkan per dealer juga dikotakkan. panduan-content.js: topik baru. searchable.js: versi owner_history naik.
- Tes: tools/tests/owner_restore_test.php (12 lulus, data buatan, termasuk VAC lalu THEO, riwayat generik, master tidak ditimpa). UI dirender dengan CSS asli DSM di Chromium. BELUM dites dengan data asli dan server: cek satu dealer dulu (320.887 periode 2026-11) dan baca pratinjau.


## 2026-12-08 · Riwayat pemilik dealer: audit dsm-ui (label wilayah + HP 390)
- assets/owner_history.js: kolom "Big Region / Region" jadi "Region / Sub Region" (aturan istilah wilayah; mockup memang memakainya); grid `.ohWrap` diberi `minmax(0,1fr)` supaya tabel lebar tidak melebarkan filter di HP 390 (tabel menggeser horizontal di dalam kotaknya); filter satu kolom bila sempit. searchable.js: versi owner_history naik ke 20261208b.
- Dicek di Chromium 390x844 dan 1440x900 dengan dsm.css + table_head.css + ui_rules.css asli: tanpa scroll horizontal pada body, tanpa overlap, tombol 32px sudut 6px, tanpa error console. CSV export tidak diubah (header BIG REGION/REGION tetap, aturan: export tidak diubah).
- Catatan: panel Riwayat Transfer (tombol BATALKAN PER DEALER dan layar pratinjau) dibuat tanpa mockup HTML terpisah (disetujui lewat deskripsi teks + "gas"); perlu persetujuan visual Bro Ary setelah deploy.

## 2026-12-08 · Transfer Dealer: default dealer ikut pindah walau brand terbagi ke beberapa sales
- Masalah: dealer 320.420 sudah pindah ke HASANUDIN, tapi NIK SALES DEFAULT / FALLBACK dan kolom SALES tetap VACANT. Aturan lama (`canAll`) hanya memindahkan default bila SEMUA brand pindah ke satu orang.
- lib/api_dealer_transfer_direct.php: fungsi murni `dtdMoveDefault_` (default = sumber dan sesudah transfer sumber tidak memegang brand apa pun di dealer itu → true). Baris per-brand pertama diberi `MOVE_DEFAULT`. Brand milik sales lain tidak disentuh.
- lib/bulk.php: `transferRows_` membawa `moveDefault`; helper `transferDefaultHistory_` (murni) dan `transferMoveDefault_` (Master_Customer NIK SALES + Dealer_Assignment_History, SUMBER TRANSFER_DEFAULT); `apiCommitDealerTransfer` memanggilnya, publish dan undo `published` ikut aktif.
- Tes: tools/tests/transfer_move_default_test.php (8 pass, data sintetis). Belum dites dengan data asli.
- Dealer yang sudah telanjur kena (default masih VACANT) tidak diubah otomatis; perbaikan manual lewat Cari & Edit Dealer.

## 2026-12-08 · Istilah "Dealer Aktif" diganti "MOD" (Monthly Ordering Dealer) di tampilan
- Hanya teks tampilan: Beranda/Tim/Brand/Analisa, Early Warning, Perbandingan, Heatmap, Telemarketing, KPI Khusus, export Excel (nama sheet dan baris ringkasan), template upload (keterangan), jawaban dan chip AI, Panduan. Rumus, kode internal `DA`, database, dan nama kolom upload TIDAK berubah.
- index.php: pengenal warna indikator tabel (tInd/tTitleInd) mengenali header "MOD" (tetap warna tosca/DA).
- AI: router mengenali kata "mod" selain "dealer aktif"; glossary menjelaskan MOD = Monthly Ordering Dealer (dulu Dealer Aktif).
- Atur KPI: metrik DA tampil "MOD", metrik MOD lama tampil "MOD (ST min N)" (hitungan sama dengan DA min 2). Panduan diperbarui.
- Kata "dealer aktif" generik dalam kalimat (mis. "dealer aktif di brand lain") sengaja tidak diganti.

## 2026-12-08 · Atur KPI: pilihan MOD ganda dirapikan + ukur waktu simpan
- assets/dsm.js: dropdown metrik hanya menampilkan "MOD" (yang punya pilihan jenis DA Biasa / DAQ / DA IoT). Pilihan "MOD (ST min N)" lama disembunyikan kecuali baris itu sudah memakainya (data lama tetap jalan).
- lib/api_kpi.php + assets/dsm.js: simpan KPI mengembalikan waktu (ms) tahap simpan/validasi/publish; pesan sukses menampilkan "publish N dtk". Tujuannya mengukur penyebab simpan KPI terasa freeze (belum ada perbaikan kecepatan).

## 2026-12-08 · Edit Target: judul kolom "UNDEFINED" diperbaiki
- assets/dsm.js (v6TDraw): peta judul kolom hanya mengenal QTY/DA/NOO/IDDLE/OMZET, sehingga indikator MOD (ST min N), Dealer Recovery, Reactivation, Activation, Retention tampil "UNDEFINED <BRAND>". Peta dilengkapi dan disamakan dengan nama di Atur KPI (DA tampil MOD); ada cadangan nama metrik bila ada jenis baru. Pilihan metrik di keterangan "KPI belum diatur" ikut memakai nama yang sama.
- Hanya teks judul; kunci kolom, data, dan simpan target tidak berubah. Header file Excel template (DA/MOD) sengaja tidak diubah karena dipakai pencocokan saat import.

## 2026-12-08 · Transfer Dealer tidak ditolak-tolak lagi + Perbaiki default dealer
- FIX ASM/RGM: pengajuan Transfer Dealer selalu gagal "Sales tujuan tidak valid/di luar kewenangan" karena transferRows_ memakai aturan Admin (canManageUser_). Sekarang NIK yang sudah lolos scope ASM/RGM (dtdPersonOk_) dipercaya (dbaTrust_) di transferRows_/dbaSet_, termasuk saat Admin menyetujui pengajuan.
- Baris yang sales tujuannya sudah pemilik (pada tanggal efektif atau hari ini) = SUDAH SESUAI, dilewati (bukan ditolak). Assignment masa depan dealer-brand yang sama diganti (status REPLACED) oleh transfer terbaru.
- ST Generator: pemegang = pemilik PER BRAND (apiGenData.owners), bukan default dealer.
- Baru: lib/default_fix.php + panel Admin › Dealer › Perbaiki default dealer (Super Admin; preview, alasan, undo via Riwayat transfer).
- Tes: tools/tests/transfer_role_test.php (ASM/RGM/ADMIN/SUPER ADMIN), transfer_skip_test.php, default_fix_test.php.

## 2026-12-09 · Perbaiki default dealer (bug + tampilan) & Alihkan Portofolio tanpa peringatan "perubahan lebih baru"
- FIX default_fix: brand tanpa PIC ikut dihitung (jatuh ke default). Dealer yang default-nya masih memegang brand fallback TIDAK lagi diusulkan (contoh 028.128 hanya VILLAON ber-PIC).
- Panel Perbaiki default dealer disamakan dengan mockup (header abu #E6EBF1, kolom checkbox kecil, NIK kecil di bawah nama, "pegang N brand", BATAL + PERBAIKI, timer simpan).
- Alihkan Portofolio: dealer yang baru dipegang sumber sesudah tanggal efektif (mis. masuk VACANT 12-04) ikut pindah mulai tanggal itu; perubahan masa depan milik sumber/penerima diganti, milik orang lain dipertahankan (assignment baru dipotong sehari sebelumnya). Peringatan "Ada perubahan pemilik yang lebih baru" dihapus (ptConflicts_ → null). dbaSet_ $replaceFuture menerima array NIK.
- Tes: tools/tests/dba_set_future_test.php.

## 2026-12-09 · Sembunyikan brand NONAKTIF & region tanpa sales aktif dari daftar pilihan
- lib/api_brand.php: brandHidden_() = brand disembunyikan dari Beranda + brand NONAKTIF (Master_Brand AKTIF=FALSE). Dipakai di Beranda (api_exec), DOS export, stok (stock.php), analisa, export summary (api_export2) menggantikan brandHiddenHome_().
- regionLive_/regionKeepBig_/regionKeepSub_: region & sub region tanpa Sales aktif (selain VACANT dan akun nonaktif) disembunyikan di pilihan Export Brand dan Export DOS.
- Export Brand: brand nonaktif/tersembunyi tidak ditawarkan.
- Edit Target: kolom brand nonaktif disembunyikan walau sudah ada isi, kecuali dipakai indikator KPI periode itu. Atur KPI: pilihan brand tanpa brand nonaktif (kecuali sudah dipakai indikator).
- Data & total tidak berubah; hanya daftar pilihan.

## 2026-12-09 · Centang tidak bikin halaman loncat ke atas (semua halaman)
- assets/ui_rules.js: listener global change (checkbox/radio) mencatat posisi scroll jendela & kotak scroll lalu mengembalikannya setelah render ulang. Versi ui_rules.js naik di searchable.js.

## 2026-12-09 · Atur KPI & Edit Target dirapikan + simpan SALES+ASM sekaligus
- Mockup disetujui: doc/mockup/2026-12-09/dsm-edit-target-rapi-v2.html, dsm-atur-kpi-rapi-v2.html. Tabel Edit Target tidak diubah.
- Edit Target: satu baris kontrol (Bulan, Region, Sub Region, Cari, Muat) + Export/Import di kanan; checkbox TAMPILKAN KOLOM DI LUAR KPI menyatu di baris info; istilah Region/Sub Region.
- Atur KPI: bar atas satu baris (tab, Bulan, Muat, Salin di kanan); + INDIKATOR di baris Level; info IDDLE jadi lipatan; tombol SIMPAN SALES + ASM.
- apiKpiSaveRegion level BOTH: simpan set SALES dan ASM dalam satu commit/publish. Titik kuning = level punya perubahan belum disimpan; level lain dicek bobotnya sebelum simpan.
- CSS di akhir assets/dsm.css.

## 2026-12-09 · KPI: BATAS MINIMAL % (skor 0 di bawahnya) & BATAS SKOR jadi BATAS MAKSIMAL %
- Kolom baru BATAS_MIN di KPI_Config dan KPI_RGM (default 0 = tanpa batas). Skor = capai % dibatasi BATAS_SKOR (default 120); capai < BATAS_MIN → 0. Berlaku Sales, ASM, RGM (PortalCore::kpiScore).
- Atur KPI: kolom Batas minimal % + Batas maksimal % (label saja; kolom data tetap BATAS_SKOR). Validasi: minimal < maksimal.
- Tampilan KPI (Beranda, Validasi, RGM): keterangan merah "skor 0 · di bawah batas minimal N%". Agregasi JS ikut aturan.
- Template KPI_Config (sheetio) memuat BATAS_MIN.

## 2026-12-09 · KPI Khusus: indikator dealer + BATAS MINIMAL/MAKSIMAL
- Indikator baru: NOO, Dealer Activation/Reactivation/Recovery/Retention, Dealer IDDLE (rumus = PortalCore::metrics/dealerMove/dealerIddle, target dari Edit Target). DA tampil sebagai MOD.
- Per indikator non-DOS: min (default 0) & max (default 120). kkScore_: capai < min → 0; dibatasi max. Config lama = 0/120.
- Mockup: doc/mockup/2026-12-09/dsm-kpi-khusus-indikator.html.

## 2026-12-09 · Export: progres + DOS basis SO per brand + type tanpa penjualan dibuang
- dsmProg(): kotak progres (persen bila per langkah; selain itu garis berjalan + tahap + detik). Export DOS & Brand diproses per brand (persen beneran, gagal per brand kelihatan).
- rpc(): semua RPC export/template/download lain otomatis menampilkan kotak progres mengambang (v9ExpToast).
- Export DOS: basis SO 7/14/30/60 hari per brand + "Basis SO semua brand"; kolom Excel ikut (SO N HARI). Saldo stok dihitung sekali per request (dulu per brand → lambat/hang ASM-RGM).
- Export DOS: TYPE tanpa ST/SO/stok di cakupan tidak ikut sheet.

## 2026-12-09 · Pisahkan toko dari induk
- lib/dealer_split.php: apiDealerSplitPreview/Save (Super Admin). Toko keluar dari induk; bila kode toko = kode induk, sisa toko dapat kode induk baru (default kode toko pertamanya). Data berkunci induk (DBA, riwayat default, grade, promotor, tutup, Dealer_Region) disalin. Sales baru opsional mulai tanggal. Simpan dulu, publish lewat antrean (STANDAR: simpan dulu baru publikasi). Bisa dibatalkan (undo).
- Koreksi region ditahan selama antrean publikasi belum kosong (pengelompokan induk di snapshot bisa masih lama).
- UI: tombol PISAHKAN DARI INDUK di panel Toko di induk yang sama (Cari & Edit Dealer). Mockup dsm-pisah-toko.html; region dipindah ke langkah Koreksi Region setelah publikasi (bukan di popup).

## 2026-12-10 — Beranda: Pencapaian per brand SELL THRU + MOD
- assets/aksi.js: kartu brand desktop tampil SELL THRU + baris MOD, TARGET | AKTUAL, tanda growth ▲/▼ vs LMTD, arsiran proyeksi di bar. Kartu dibuka: strip RUN RATE / HARI + BUTUH / HARI (ST & MOD, total), tabel SELL THRU (UNIT) | MOD (DEALER) dengan TARGET | AKTUAL MTD | % CAPAI | % PROYEKSI | LMTD | % GROWTH + TOTAL, region urut per RGM, 3 proyeksi terendah ⚠, baris TANPA REGION bila ada selisih. HP: toggle SELL THRU / MOD (mockup dsm-brand-mod-v2). Mockup desktop dsm-brand-mod-v10.
- assets/searchable.js: versi aksi.js 20261210a.

## 2026-12-10 — Fix koreksi region ditolak palsu
- assets/dsm.js: cek "Region mundur harus disimpan terpisah" salah menganggap data dealer berubah bila ALAMAT di master berisi ganti baris (input HTML membuang ganti baris). Perbandingan sekarang mengabaikan ganti baris.

## 2026-12-10 — KPI per brand: sembunyikan orang tanpa angka
- assets/dsm.js kpiCompareTableA: baris orang yang di brand itu tidak punya target dan aktual (semua indikator kosong/0) disembunyikan; TOTAL TIM tetap semua orang dengan label "N dari M orang"; kosong semua -> satu baris keterangan. Judul kolom AREA -> SUB REGION di tabel ini.

## 2026-12-10 — KPI: RGM rangkap sales
- lib/core.php kpi(): KPI RGM (rgmPolicies) hanya dipakai bila yang dinilai tim RGM; baris sales RGM yang merangkap sales (ids = dirinya) memakai set Sales, sama seperti ASM. Test kpi_level_test.php ditambah.

## 2026-12-11 — Atur KPI tidak loncat ke atas
- assets/dsm.js: v6KEditor membungkus render ulang (v6KEditor0) dengan simpan/kembalikan posisi scroll.
- assets/ui_rules.js: penjaga scroll global sekarang juga untuk pilihan dropdown (select), bukan cuma checkbox/radio. Versi aset 20261211a.

## 2026-12-11 — Dealer bulk (tambah, edit massal, upload data dealer)
- Bug No. HP hilang: upload Tambah dealer mengubah judul jadi NO. HP sehingga kolom No. HP tidak terbaca. Sekarang semua upload dealer pakai satu kamus judul (lib/dealer.php dealerHeadsIn_): KODE_DEALER (kode toko) & KODE_DEALER_INDUK (kode induk); nama lama (KODE CUSTOMER, ID_DEALER, KODE_DEALER_UNIQ, KODE_INDUK_DEALER, KODE_UNIQ_CUSTOMER) tetap diterima; judul tidak peka spasi/titik/huruf besar.
- No. HP dinormalkan (0 depan yang hilang dikembalikan, strip dihapus).
- Template, export edit massal & download data dealer memakai judul KODE_DEALER / KODE_DEALER_INDUK; pesan tolak memakai istilah yang sama.
- Tambah satu dealer: KODE_DEALER wajib, KODE_DEALER_INDUK kosong = sama dengan KODE_DEALER.
- Test: tools/tests/dealer_bulk_test.php.

## 2026-12-11 — Tidak loncat ke atas di semua menu
- assets/ui_rules.js: selain checkbox/radio/dropdown, klik kartu/tombol yang merender ulang isi halaman tidak lagi melempar halaman ke atas (posisi dikembalikan bila halaman PAGE sama dan bukan klik navigasi; kotak scroll terdekat ikut dijaga). Versi 20261211b.

## 2026-12-11 — Menu PROGRAM (program dealer)
- Backend lib/api_program.php (tabel dsm_program, dsm_program_dealer): apiProgramList/Detail/Form/Save/Delete. Aktual per induk: ST & OMZET dari cube, SO dari data SO (tanggal upload terakhir). Peringkat = rata-rata % capai (maks 150% per target); TERCAPAI = semua target. Akses: program muncul bila ada peserta di wilayah user; ASM lihat peserta se-RGM, RGM ke atas semua; angka dealer wilayah lain disembunyikan di server.
- Frontend assets/program.js (desktop + HP sesuai mockup v3 / hp-v2), menu di PANTAU (desktop) & drawer HP; Sales/Telemarketing tidak melihat menu. Panduan: topik p-program.
- Test: tools/tests/program_test.php.

## 2026-12-11 — Edit massal dealer: kunci fleksibel & kontak
- validateCustomerBulk_: kunci cukup KODE_DEALER (1 toko) atau KODE_DEALER_INDUK (semua toko induk itu), kode yang tertukar kolom tetap dikenali; kolom tidak ada / sel kosong = tidak diubah; baris salah tidak membatalkan file (daftar ditolak di pratinjau); toko yang muncul berkali-kali digabung.
- NAMA PIC / No. HP / ALAMAT dari Edit massal & Upload dealer ikut memperbarui kontak yang tampil (override kontak); export memakai kontak yang tampil. Panel terpisah "Update kontak dealer massal" disembunyikan (flag DSM_SHOW_CONTACT_BULK).
- Upload dealer: file cukup KODE_DEALER atau KODE_DEALER_INDUK; baris induk saja berlaku ke semua toko induk itu.
- Test: tools/tests/dealer_bulk_db_test.php (butuh MariaDB lokal).
- Tab Master › Master Dealer memakai download & upload yang sama (judul KODE_DEALER / KODE_DEALER_INDUK). Sync master (syncRead_) juga mengenali judul baru; kunci cukup salah satu (dealerFillKeys_ di lib/dealer.php).
- Generator ST: baca export master dealer dengan judul baru (KODE_DEALER/KODE_DEALER_INDUK); sheet Template_Dealer paket Lengkapi Master memakai judul baru dan bisa langsung diupload di Upload dealer (bulkReadRows_ memilih sheet Master_Customer atau Template_Dealer).

## 2026-12-11 — Font tabel kegedean
- assets/dsm.css: aturan umum "#view table tbody td,.modal table tbody td" diturunkan 14,5px→11,5px (HP 13,5px→11px), sama dengan tabel standar (.table-scroll). Penyebab isi tabel modul (No Sale, Program, dll) tampil kegedean.

## 2026-12-11 — Data Dealer satu tempat
- Panel "Data Dealer · Download & Upload" (mockup dsm-data-dealer-satu.html) menggantikan Tambah dealer (template), Edit massal dealer, dan Upload dealer; mesin = apiDealerUploadStage/Commit (syncMaster_) + daftar per dealer (BARU/DIUBAH/DITOLAK). Panel lama disembunyikan (flag DSM_SHOW_OLD_DEALER_BULK). Tab Master › Master Dealer diarahkan ke Tab Dealer. Merge "Upload Massal Dealer" di admin_revision.js dilepas.

## 2026-12-11 (pagi) · Program multi periode, Approval dealer tutup, reset authenticator, pemilih bulan
- Program Dealer (lib/api_program.php, assets/program.js): beberapa periode (PER BULAN / BEBAS), target per periode per dealer, ATURAN LULUS semua/minimal N periode, tercapai per periode semua target / minimal 1 target. Detail: tab RINGKASAN PERIODE (LULUS / MENUNGGU / TIDAK LULUS) + tab per periode. Tabel desktop target ke samping (kelompok warna, lipat/buka −/+ diingat per perangkat), kolom ASM & SALES, label "cakupan Anda". DOWNLOAD EXCEL (apiProgramExport) hanya Admin/Super Admin, selalu semua area. Kolom baru dsm_program.periods/rule (ALTER otomatis). Tes: tools/tests/program_test.php (18), program_db_test.php (6, MySQL).
- Approval (assets/dsm.js, lib/api_tutup.php): chip SEMUA / DEALER TUTUP / KONTAK / TRANSFER, tabel pengajuan dealer tutup dengan ceklis + SETUJUI/TOLAK N TERPILIH (apiDealerTutupProsesMany, satu alasan tolak). Tab Pengajuan di panel Dealer Tutup diganti tautan BUKA APPROVAL untuk admin.
- Akun pengguna: tombol RESET AUTHENTICATOR (Super Admin, hanya akun yang authenticator-nya aktif; apiAdmin kirim 'tfa').
- assets/month_picker.js (baru, dimuat index.php): semua input month/date jadi pemilih DSM ("Desember 2026" / "9 Des 2026"), select bulan YYYY-MM diberi label. Upload regional: max bulan/tanggal + LENGKAP SAMPAI ikut BULAN. Atur KPI & Edit Target: opsi bulan berlabel.
- Beranda: judul SELL THRU/MOD tabel brand tidak putih lagi.
- 11 Des siang: History Dealer filter dirapikan + filter/label/export DEALER TUTUP; istilah AREA dihapus (region_labels.js + data-nolabel); dropdown ceklis & popover tidak terpotong (ui_rules.js); Program: brand target bisa lebih dari satu (targets[].brands), REWARD per dealer (kolom dsm_program.reward: type P/U/R/T, groups, map dealer→REWARD), EST. REWARD di detail/KPI/Excel. Tes program_test 22 lulus.

## 2026-12-11 · Program: aktual per brand + GAP (mockup dsm-program-aktual-per-brand)
- lib/api_program.php: prgActual_ menghitung aktual per brand untuk target ≥2 brand (dikirim hanya untuk dealer cakupan / full), total per brand; Excel menambah kolom tiap brand + GAP.
- assets/program.js: tombol + LIHAT DETAIL AKTUAL / − TUTUP DETAIL AKTUAL di judul target (diingat per perangkat), kolom brand krem, kolom GAP (merah/hijau) + TOTAL GAP; HP bottom sheet tampil GAP + rincian brand.
- Tes: program_test 25 lulus.

## 2026-12-12 · Riwayat notifikasi: filter REGION, SUB REGION, POSISI
- assets/notif.js: daftar pembaca dapat filter Region / Sub Region (menyempit ikut Region) / Posisi + RESET; kartu PENERIMA/SUDAH/BELUM BACA & TOTAL ikut filter; posisi tampil di bawah nama.

## 2026-12-15 · Export Brand & DOS: Sub Region dari beberapa Region induk
- assets/dsm.js: dsmSubScope/dsmSubPicks: REGION INDUK jadi centang (kalau user pegang >1 region), Sub Region dikelompokkan per region; kirim selection.subPicks.
- lib/api_export2.php: exportSubPicks_ (format lama parentBig tetap jalan), brandExportGroups_ & dosExportScope_ terima banyak region induk, cek hak akses per region.
- lib/api_export2.php: exportUserRegions_ = wilayah akun + wilayah semua orang di tim (PortalCore::scope); dipakai Export Brand (RGM/Sales/ASM), Export DOS, dan sheet detail Export KPI. Sebelumnya cuma wilayah akun (1 region).

## 2026-12-16 · Dealer cuma tampil di pemegangnya (rolling per periode)
- lib/dealer_brand.php: heldDealerTest_($db,$set,$period): dealer dipegang = master nik ATAU dealer-brand aktif pada akhir periode yang dilihat (periode berjalan = hari ini). Dealer belum di master tetap tampil.
- lib/core.php (Daftar Dealer/Beranda customers), lib/api_menu.php (History Dealer + export, Export Dealer Excel): dealer yang cuma pernah ditransaksikan tidak lagi masuk daftar sales itu. KPI tidak berubah.
- Batas: master customer (nik) tidak punya riwayat tanggal; rolling periode lama hanya akurat untuk perpindahan lewat dealer-brand/Transfer Dealer.

## 2026-12-16 · Export KPI: sales nonaktif disembunyikan
- lib/api_export2.php: baris sales nonaktif (isInactiveSales_) dibuang dari sheet detail region dan sheet ranking nasional; jualannya tetap dihitung di KPI tim ASM/RGM.

## 2026-12-17 · Transfer Dealer: pesan tanggal mundur lebih jelas
- lib/api_dealer_transfer_direct.php: kalau Sales sumber baru memegang dealer setelah tanggal berlaku, error menyebut tanggal mulai pegangnya (tanggal paling awal yang boleh dipakai).

## 2026-12-18 · Transfer Dealer bertahap: default dealer ikut pindah
- lib/api_dealer_transfer_direct.php: dtdMoveDefault_ mengecek brand lain dengan pemegang hari ini, bukan pada tanggal berlaku. Kasus LEON 317.691: ITEL/VILLAON/MOTOPAD pindah efektif 1 Des, sisanya efektif 1 Nov -> default (fallback brand tanpa PIC) tertinggal di THEO sehingga dealer masih tampil di THEO.
- lib/bulk.php: setelah transfer dealer disimpan, default dealer yang tertinggal (dfPlan_ status OK dan usulan = sales tujuan) otomatis dipindah sebelum publish. Panel PERBAIKI DEFAULT DEALER tetap ada untuk data lama.

## 2026-12-18 · Data Product · Download & Upload (mockup dsm-master-product-upload)
- lib/bulk.php: apiProductDownload (per brand), apiProductTemplate; apiStageMasterBulk PRODUCT: cukup KODE BARANG, sel/kolom kosong tidak diubah, validasi brand/field wajib/status, baris SAMA tidak disimpan, keterangan perubahan + jumlah transaksi ikut berubah.
- assets/dsm.js: panel 3 langkah di Master Product (v6ProductUpHtml/v6ProductUpBind). api.php: RPC baru. panduan-content.js: topik a-product-upload.

## 2026-12-19 · Generator ST: pemegang per brand barang & per tanggal transaksi
- assets/generator/gen.js: ownerRow mencari pemegang pakai brand barang dulu (mis. MOTOPAD), baru brand utama Master_Brand bila brand itu tidak punya pemegang sendiri (kasus Agres 317.811: MOTOPAD terbaca TECNO → GROSS NAS). Label panel Beda Pemegang & sheet Transfer_Dealer ikut. Pemegang dicocokkan pada tanggal transaksi. index.html: gen.js?g=6.
- lib/api_generator.php: genOwners_ kirim riwayat pemegang per brand [[from,to,nik]] (bukan pemegang hari ini). gen.js tetap menerima format lama.
- Dites logika di node (Agres → RIDHO; transfer 10 Des: 5 Des RIDHO, 12 Des X). Belum dites dengan data asli server.

## 2026-12-19 · Export KPI: KPI SAYA, VALIDASI KPI, VALIDASI TIM (mockup dsm-export-kpi-saya)
- lib/api_export2.php: apiKPIExportOptions kirim mine/team (ASM & RGM); apiKPIExportData terima selection mine/validation/team/teamNik. KPI SAYA = PortalCore::kpi milik user (sama dengan menu KPI); validasi = kpiValidationCompute_ per indikator (sama dengan menu Validasi KPI). VALIDASI TIM: ASM = Sales, RGM = Sales + ASM di cakupan, tanpa nonaktif/VACANT; tiap orang dengan KPI-nya sendiri.
- assets/dsm.js: pilihan ISI FILE di popup Export KPI (kxIsiFile/kxBind/kxPick), sheet tambahan kxSheets (style ditambahkan ke stylesheet lama, style lama tidak berubah).
- panduan-content.js: topik Export KPI saya & validasi, Download Punishment No Sale.
- Dites: workbook contoh dibuka openpyxl + LibreOffice; form dirender dengan CSS asli (1440 & 390). Belum dites dengan data asli server (waktu proses VALIDASI TIM belum terukur).

## 2026-12-19 · Export Punishment No Sale 2 tabel (mockup dsm-export-nosale)
- assets/nosale.js: xl() jadi 1 sheet: TABEL 1 aktual per tanggal (0 merah, libur abu, bebas kuning, – sebelum transaksi pertama, role SALES: · / ✕) + TABEL 2 punishment per tanggal (kena merah muda, 0 format accounting "-"), TOTAL, freeze kolom identitas. assets/searchable.js: nosale.js?v=20261219a.

## 2026-12-19 · Export KPI Admin: VALIDASI KPI per sub region (mockup dsm-export-kpi-admin-validasi)
- lib/api_export2.php: kpiExportAdminPeople_ (Sales/ASM/RGM aktif, non VACANT, region akses Admin; Super Admin semua), kpiExportAdminValPack_ (selection adminVal/adminSub/adminNik, satu sub region, audit ADMIN_VALIDASI_KPI_XLSX). Baris validasi kini membawa jabatan.
- assets/dsm.js: ISI FILE Admin (kxAdminIsi/kxAdminBind/kxAdminPick: REGION → SUB REGION → ORANG, dropdown bisa diketik, keterangan jumlah), sheet VALIDASI KPI dengan kolom PEMILIK KPI + JABATAN.
- panduan-content.js: topik Admin "Export KPI: validasi per sub region".
- Dites: form dirender CSS asli 1440 & 390, sheet contoh dibuka openpyxl. Belum dites data asli.

## 2026-12-19 · Insentif Sales & ASM (mockup dsm-insentif-v2)
- lib/api_insentif.php (BARU): sheet Insentif_Nominal (PERIODE, JABATAN, REGION, KELOMPOK, NOMINAL) dan Insentif_Skema (PERIODE, JABATAN, URUT, MULAI, CARA SKOR/PERSEN/RUPIAH/PENALTY, NILAI) lewat putTable_ (tanpa migrasi DB). apiInsentifGet, apiInsentifSave (Admin hanya region akses, audit INSENTIF_SAVE), insCair_.
- api.php: require + DSM_ALLOWED + DSM_WRITE_FNS.
- lib/api_export2.php: selection insentif (Admin/Super Admin) → kpiExportInsentif_ per sheet region: nominal, % cair, rupiah per kelompok, total, omzet ST per brand kelompok (cube MTD s.d. cutoff, ASM = tim).
- assets/dsm.js: panel Admin › Target & KPI › Insentif (v6InsentifPanel), pilihan INSENTIF di Export KPI Admin, blok (%) INSENTIF CAIR / INSENTIF CAIR / OMZET / OVERDUE (rumus SUM) di sheet detail; style tambahan lewat kxStyleExt.
- panduan-content.js: topik Insentif Sales & ASM.
- Dites: workbook contoh (LibreOffice/openpyxl), panel dirender CSS asli 1440 & 390. Belum dites data asli; omzet perlu dicocokkan dengan laporan.

## 2026-12-19 · Rapikan Admin & Generator ST (mockup dsm-admin-rapikan)
- assets/dsm.js: panel Publikasi Master (Master & kebijakan) disembunyikan lewat flag DSM_SHOW_PUBLISH_MASTER=false; kode & apiPublishConfig tetap ada.
- assets/ui_rules.css: semua label.confirm (Upload Regional dan konfirmasi sejenis) = centang di kiri kalimat, kotak kuning → hijau saat dicentang (kecuali .dsmPortfolioLine). Versi aset ui_rules 20261219a.
- assets/admin_revision.css: chip/tab Admin (apvTag, dsmRolePill, dsmPend, dsmTask, dsmCatBox, dsmMrgTab) kotak sudut membulat, bukan kapsul. Versi 20261219a.
- assets/generator: emoji diganti ikon garis (GI), langkah MASTER gaya kartu DSM (garis kiri status, chip BARIS/BELUM ADA), nomor tahap, tombol 32px KAPITAL, tanpa huruf miring, header tabel #E6EBF1. gen.css?g=3, gen.js?g=7.
- Dites render: Generator langkah MASTER desktop & HP; centang konfirmasi dengan CSS asli. Tab RAW DATA/FILTER/HASIL Generator dan panel Admin lain belum dilihat dengan data asli.

## 2026-12-19 · Fix Insentif: nominal tersimpan tidak tampil lagi
- lib/api_insentif.php: nama kelompok KPI di apiInsentifGet disamakan KAPITAL (nominal disimpan KAPITAL; kelompok di Atur KPI huruf campur → kolom tampil kosong setelah refresh).
- assets/dsm.js: setelah SIMPAN panel dibaca ulang dari server; gagal simpan tampil merah + alert (mis. Mode Demo hanya-baca).
- Dites: simulasi PHP simpan → baca ulang dengan nama kelompok huruf campur.

## 2026-12-19 · Akun Pengguna rapi (mockup dsm-akun-pengguna, opsi A)
- assets/dsm.js: tabel Akun pengguna NIK | NAMA | JABATAN | REGION | STATUS (chip AKTIF/NONAKTIF/VACANT + AUTH) | PIN | TINDAKAN; tombol EDIT, RESET PIN, PERANGKAT sebaris + menu ⋯ (RESET AUTHENTICATOR, NONAKTIFKAN/AKTIFKAN; data-attribute & handler lama tetap). Tombol pisah status SEMUA/AKTIF/NONAKTIF/AUTHENTICATOR AKTIF/VACANT (diingat per perangkat, menggantikan centang Tampilkan VACANT), kelompok per REGION, filter satu baris, jumlah akun, HAPUS AKUN merah.
- Dites render dengan CSS asli (desktop). HP belum dicek di aplikasi asli.

## 2026-12-19 · Antrean rapikan Admin (gas 16.13)
- assets/dos_admin.js: FIX Catatan Aktivitas kosong (log.json berupa array [waktu,pelaku,aksi,keterangan]); kartu kecil mint, link ringkas, tab AKUN SCM / PIN LIHAT / ALAMAT TERKUNCI / AKTIVITAS (diingat per perangkat). Versi 20261219a.
- assets/dsm.js: Insentif Enter turun/Tab kanan, ubah skema tanpa render ulang (urut saat simpan/tambah/hapus), tombol Upload sejajar; Status Sync disembunyikan (window.DSM_SHOW_STATUS_SYNC); Keamanan Akun (kartu ringkas, tombol pisah status, NIK kolom, chip kotak, gagal ≥3 merah); Hak Export opsi B (chip, pilih semua/kosongkan, tabel daftar hak + EDIT); Tambah user massal jadi tombol + popup 3 langkah di Akun pengguna.
- assets/admin_revision.js: Penugasan Telemarketing → Pengguna & Akses, Kredit tetap → KPI & Target, Catatan kualitas → Data Harian; gabung tab Region Dealer (Validasi + Big Region per dealer) dan Kelengkapan Data (Tabel + Peta) memakai mekanisme MERGES yang sudah ada. Versi 20261219b.
- Edit massal dealer & Download/Upload Master ternyata SUDAH tergabung di kode (panel lama di-flag 11 Des; MERGES master) → tidak ada perubahan.
- Dites render dengan CSS asli: DOS Internal, Insentif (Enter/Tab/skema), Keamanan Akun, Hak Export. Gabungan tab Region Dealer & Kelengkapan dan popup user massal belum bisa dirender di halaman uji (butuh halaman Admin lengkap).

## 2026-12-21 · Tombol dobel di popup form
- assets/form_kit.js: bila form punya tombol Batal/Tutup sendiri → disembunyikan (kaki modal sudah punya BATAL); wadah .dsmSaveBar yang kosong setelah tombol simpan dipindah ke kaki → disembunyikan. Kena: Edit user, Demo · Lihat sebagai pengguna, dan popup form lain sejenis.
- assets/admin_revision.js: polishUserForm tidak membuat bar simpan kedua bila tombol sudah di kaki modal. Versi 20261221a.
- Dites: halaman uji form_kit (1 BATAL, 1 tombol simpan, bar kosong tersembunyi).

## 2026-12-21 · Kolom SALES di master dealer tidak basi lagi
- lib/dealer.php: Cari & edit dealer → SALES = nama dari NIK Sales default, baca-saja (+ assets/dsm.js keterangan "Otomatis dari NIK Sales default").
- lib/bulk.php: Download Data Dealer kolom SALES diisi nama dari NIK SALES; Transfer Dealer (commit & pindah default) ikut menulis nama SALES.
- lib/api_portfolio.php: Alihkan Portofolio ikut menulis nama SALES.
- lib/default_fix.php: Perbaiki default dealer ikut menulis nama SALES; apiSalesNameDiff / apiSalesNameFix (Super Admin) + tombol PERBAIKI NAMA SALES di panel Perbaiki default dealer (hanya label, tanpa publish). api.php: daftar RPC.
- Belum dites dengan data asli.

## 2026-12-21 · Kelengkapan Data per Brand (mockup dsm-kelengkapan-per-brand)
- lib/api_export2.php: apiCoverageBrand (tanggal transaksi terakhir per brand × region induk, ST dari cubes, SO dari dsm_move/moves; plus cutoff upload). api.php: DSM_ALLOWED.
- assets/dsm.js: panel "Kelengkapan data per brand" (v6CovBrandInit): filter Region, klik brand buka per region, merah bila lebih lama dari upload.
- assets/admin_revision.js: tab Kelengkapan Data jadi PER REGION · PER BRAND · PETA (v=20261221b di searchable.js).
- Dites di halaman uji dengan CSS asli + data contoh; belum dengan data server.

## 2026-12-21 · Latar default Abu Polos
- assets/ui_prefs.js: default latar 'langit' -> 'abu'. Pilihan yang sudah disimpan user tidak berubah.

## 2026-12-21 · Transfer Dealer bisa mundur tanggal
- lib/bulk.php transferRows_: baris dilewati SUDAH SESUAI hanya bila sales tujuan sudah pemilik PADA TANGGAL EFEKTIF. Sales tujuan yang baru jadi pemilik setelah tanggal itu (master telat) sekarang diproses: assignment lamanya diganti (replaceFuture), mulai dari tanggal yang lebih awal.

## 2026-12-21 · Generator: rincian dealer hanya transaksi beda pemegang
- assets/generator/gen.js trxDetail: bawaan hanya transaksi beda pemegang (x.pk), tombol LIHAT SEMUA TRANSAKSI / HANYA YANG BERMASALAH, kolom KETERANGAN, sorot kuning; gen.css; index.html g=4/g=8.

## 2026-12-21 · Riwayat Akses Pengguna (mockup dsm-riwayat-akses-v6)
- lib/api_akses.php (BARU): tabel dsm_akses (nik,tgl,first_ms,last_ms,hits), aksesTouch_, apiAksesRiwayat (14 hari, ASM/RGM/atasan dari rantai NIK ATASAN, riwayat lama dari Audit_Log LOGIN). Admin & Super Admin; Admin/Super Admin & VACANT tidak ditampilkan.
- lib/auth.php: akses dicatat saat login dan saat sesi digeser (maks tiap 10 menit, + saat ganti hari); WARM/AGENT_TG tidak dihitung.
- api.php: require + DSM_ALLOWED.
- assets/dsm.js v6AksesPanel: kartu, filter Region/RGM/Jabatan, AKUN AKTIF/NONAKTIF/SEMUA, batas 3/7/14 hari, kelompok RGM (awal tertutup), kolom ATASAN, akses terakhir + jam, kotak 14 hari, SALIN GAMBAR (canvas → clipboard, cadangan unduh PNG), DOWNLOAD EXCEL.
- assets/admin_revision.js grup Pengguna (v=20261221c); panduan-content.js topik a-riwayat-akses.
- Dites halaman uji CSS asli dengan data contoh; belum dengan data server.

## 2026-12-21 · Fix Riwayat Akses tidak tercatat
- Penyebab: sebagian besar permintaan dilayani cache di api.php (fungsi & authSession_ tidak terpanggil), jadi akses hanya tercatat saat login.
- api.php: sebelum cache, catat akses dari sesi token (aksesHit_). lib/api_akses.php: aksesHit_ (baca last_ms hari ini, tulis bila > 10 menit).

## 2026-12-21 · Riwayat Akses: kotak ikut 3/7/14 hari, mulai 21 Des
- lib/api_akses.php: log LOGIN lama tidak dipakai; AKSES_START=2026-12-21; kirim start.
- assets/dsm.js v6AksesPanel: jumlah kotak & HARI AKSES ikut pilihan 3/7/14, hari sebelum 21 Des = kotak putih putus-putus (belum tercatat), status BELUM AKSES bila belum membuka sejak 21 Des & pencatatan belum sepanjang batas; chip TIDAK AKSES hanya yang benar-benar tidak akses; JARANG = akses < separuh hari tercatat. Gambar & Excel ikut. panduan-content.js.

## 2026-12-21 · Riwayat Akses v8: penggunaan menu (mockup dsm-riwayat-akses-v8)
- lib/api_akses.php: tabel dsm_pakai (nik,tgl,menu,tab,opens,sec,aksi; simpan 7 hari) & dsm_pakai_log (urutan hari ini); apiPakaiLog (kirim dari browser, demo/warm/agent diabaikan); aksesScope_ (RGM ke atas: tim lewat rantai ATASAN; Admin/Super Admin semua); apiAksesRincian; apiAksesRiwayat + sec/menu/aksi per hari, pakaiStart, menus, scope.
- api.php: DSM_ALLOWED + apiAksesRincian, apiPakaiLog.
- assets/dsm.js: pencatat penggunaan (durasi aktif = tampil + input < 60 dtk, aksi ulik = klik/ubah di #view, kirim tiap 60 dtk & saat disembunyikan); aksesMount (panel): kolom DURASI AKTIF, RATA-RATA AKSES / HARI, MENU PALING SERING, AKSI ULIK, status HANYA BUKA (< 10 mnt sebagian besar hari), kartu HANYA BUKA, rincian 1 orang (7 hari, urutan hari ini, ringkasan per menu), SALIN GAMBAR gabungan (tabel + durasi per menu), SALIN GAMBAR RINCIAN, Excel.
- assets/tim_v2.js: tab AKSES TIM (RGM, Head of Sales, COO, CCO, BOD, Admin, Super Admin).
- panduan-content.js diperbarui. Dites halaman uji CSS asli dengan data contoh; belum dengan data server.

## 2026-12-22 · Riwayat Akses: preview gambar + fix HANYA BUKA palsu
- assets/dsm.js: setelah SALIN GAMBAR / SALIN GAMBAR RINCIAN tampil PREVIEW GAMBAR (bisa digeser, TUTUP PREVIEW). Hari dinilai ungu/HANYA BUKA hanya bila orang itu punya data penggunaan menu di hari itu (akses dari versi lama/belum terkirim tidak dianggap < 10 mnt).
- lib/api_akses.php: pakaiStart null bila belum ada data.

## 2026-12-22 · Atur KPI: label ikut metrik + peringatan (mockup dsm-atur-kpi-label)
- assets/dsm.js: v6KAutoLbl, v6KLblBad, v6KLabelWarn (dipanggil di v6KEditor). Ganti METRIK/BRAND: label yang sama dengan label otomatis lama dikosongkan (jadi otomatis). Label yang menyebut metrik lain (Recovery/Reactivation/Activation/Retention/IDDLE): baris kuning + tombol PAKAI "label otomatis", banner di atas tabel + PAKAI LABEL OTOMATIS (N). Peringatan diperbarui saat label selesai diketik tanpa menggambar ulang tabel (Tab/panah & posisi scroll tetap). Simpan tidak diblokir.
- Logika dicek dengan uji node; tampilan editor belum dirender dengan data asli.

## 2026-12-22 · Fix KPI › Rincian KPI Tim: filter Big Region
- assets/dsm.js: filter Big Region dulu hanya menyaring akar pohon (RGM/ASM teratas) berdasarkan region si akar, sehingga ASM/Sales di region lain di bawah RGM yang sama hilang atau malah ikut tampil. Sekarang disaring per orang (ASM & Sales sesuai region masing-masing); daftar Big Region diambil dari semua orang di pohon.

## 2026-12-22 · Papan Peringkat: sembunyikan Sales nonaktif & VACANT
- lib/api_main.php apiRank: Sales berakun NONAKTIF (isInactiveSales_) dan VACANT dilewati (dulu VACANT tampil di bawah tanpa peringkat, nonaktif tetap tampil).

## 2026-12-22 · Riwayat Akses: status DURASI BELUM TERCATAT
- assets/dsm.js: orang yang akses tapi tidak punya data penggunaan menu di periode tampil (aplikasi versi lama/belum dibuka ulang) diberi status DURASI BELUM TERCATAT (bukan RUTIN), total durasi '−'. Rata-rata akses/hari dibagi hari yang punya data durasi saja (dulu dibagi semua hari akses).

## 2026-12-22 · Pertumbuhan per Type: 1 varian tetap bisa dibuka
- assets/dsm.js: type dengan 1 varian (nama varian beda dari model, mis. RAM/storage) sekarang juga bisa dibuka ▸ untuk melihat variannya. Type tanpa info varian tetap baris biasa.

## 2026-12-22 · DOS: KONDISI DEALER–TYPE selalu 0 di tampilan lebar
- lib/api_export2.php apiDos: tampilan WIDE (desktop, per brand/type lebar) kembali lebih awal tanpa statusCount, jadi kartu KONDISI DEALER–TYPE 0 semua. Sekarang statusCount dihitung dari pasangan dealer–type yang sama sebelum dirangkum.

## 2026-12-22 · Riwayat Akses: kolom ANALISA, PERINGKAT, LAINNYA
- lib/api_akses.php PAKAI_MENU + ANALISA, PERINGKAT; assets/dsm.js: menu lain (Panduan, AI, Export, dst.) digabung kolom LAINNYA di tabel/gambar/Excel (rincian per orang tetap nama aslinya); nama halaman lain dipetakan; kolom STATUS di gambar dilebarkan (chip DURASI BELUM TERCATAT tidak keluar kolom). Data ANALISA yang sudah tercatat langsung tampil.
- 22 Des: PROGRAM & PERINGKAT dikeluarkan dari kolom (masuk LAINNYA).

## 2026-12-22 · Riwayat Akses: diagnosis perangkat
- lib/api_akses.php: dsm_akses + kolom ua (user agent terakhir), pk_ms (kapan data menu terakhir diterima), pk_err (galat pencatat dari browser); apiPakaiLog menerima {err}; apiAksesRincian kirim diag.
- assets/dsm.js: pencatat lapor galat sekali bila error; rincian orang menampilkan Perangkat terakhir (browser · OS) dan kapan data menu terakhir diterima / belum pernah + galat.
- Pencatat dites terpisah di Chromium desktop: data terkirim normal (1 menit, 11 aksi).

## 2026-12-23 · Aplikasi baru kpidata/ (KPI Monitoring, pindahan dari Google Apps Script)
- Folder baru `kpidata/`: PHP + SQLite, terpisah dari DSM (tidak memakai lib, sesi, atau database DSM). Rincian: `kpidata/README.md`.
- Masuk: Admin/Atasan/Management lewat link khusus (maks. 2 perangkat), Tim/Divisi lain lewat satu link + PIN 4 angka, kunci cadangan Admin sekali pakai.
- KPI per bulan: indikator bebas maks. 5, kunci tanggal 5, aturan potongan, catat pelanggaran, project per bulan, tutup bulan walau belum selesai.
- Impor .xlsx Google Sheets dan zip lampiran Drive (`kpidata/impor.php`), aman diulang.
- `sw.js`: v15, `/kpidata/` tidak lagi disimpan di cache HP. `.gitignore`: `kpidata/data/`.
- Tes `tools/kpidata_test/`: penerimaan 48/48, aturan baru 18/18 (termasuk 400 keadaan acak rumus PHP = JS), masuk 19/19, impor 7/7, tampilan 5 peran 390 & 1440 bersih, alur layar 10/10. Belum dites: data asli, Laragon, server produksi, HP sungguhan.

## 2026-12-23 · kpidata: Admin masuk pakai PIN
- Admin pindah dari link khusus ke nama + PIN 4 angka (permintaan Bro Ary). Link khusus tinggal untuk Atasan dan Management. Kunci cadangan tetap ada.
- `cli/admin-baru.php` dan pemulihan mencetak PIN awal, wajib diganti saat masuk. Link Admin lama tidak berlaku; jalankan ulang perintah itu sekali.
- PIN Admin salah 10 kali: terkunci, buka dengan kunci cadangan. Perangkat Admin yang sudah masuk tetap jalan dan bisa RESET PIN sendiri.
- Tes: 48/48, 18/18, masuk 20/20, impor 7/7, tampilan bersih, alur 10/10.
