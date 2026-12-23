# Tugas audit: isi layar yang ganda, percuma, atau tidak konsisten (semua role)
Diminta Bro Ary 23 Des 2026 11.43, dijalankan nanti dengan mode berpikir high. **Laporan dulu, JANGAN koding sebelum user bilang gas.** Perubahan tampilan perlu mockup.

## Pemicu
Menu TIM: FILTER LAIN berisi Sub Region, padahal Sub Region sudah ada di depan. Penyebab: kode lama punya tiga tingkat wilayah (Big Region, Region, Sub Region). `assets/region_labels.js` menerjemahkan jadi REGION dan SUB REGION, sehingga dua kolom terbaca sama dan isinya memang sama (`portfolio || region`). Sudah diperbaiki di `assets/tim_v2.js`.

## Role dan layar
SALES, ASM, RGM, HEAD OF SALES (COO/CCO/BOD sama), TELEMARKETING, ADMIN, SUPER ADMIN × desktop 1366 dan HP 390 × semua menu, semua tab, semua popup dan panel FILTER / FILTER LAIN dalam keadaan terbuka.

## Yang dicari
1. Filter, tombol, atau tab yang isinya sama muncul dua kali (termasuk di balik FILTER LAIN dan di bar cakupan atas).
2. FILTER LAIN yang isinya hanya satu atau kosong.
3. Dropdown dengan satu pilihan nyata untuk role itu (mis. TINGKAT = SALES saja; Region/Sub Region milik Sales hanya satu).
4. Pilihan yang tidak mengubah apa pun saat dipilih.
5. Kolom, kartu, atau angka yang sama ditampilkan dua kali di satu halaman.
6. Dropdown gaya lama bawaan browser yang bercampur dengan gaya DSM, dan isi pilihan yang terpotong.
7. Istilah: Big Region, AREA, DA, outlet, singkatan judul kolom.
8. Tombol atau menu yang tampil tetapi ditolak server untuk role itu.

## Titik awal (belum diperiksa satu per satu)
- `assets/dsm.js` baris ±2653 dan ±3391: masih menulis Big Region + Region + Sub Region.
- `assets/page_tidy.js` baris ±95, ±173, ±178, ±287: pembuat tombol FILTER LAIN di halaman lain.
- `assets/dsm.js` ±3644: FILTER LAIN di History Dealer.
- HP, TIM › FILTER: Tingkat, Brand, Region masih dropdown bawaan browser ("SEMUA REG…" terpotong), sedangkan Sub Region sudah gaya DSM.
- SALES, TIM: Tingkat hanya SALES. Region/Sub Region mengikuti cakupannya.

## Cara
Lab data buatan: `bash /tmp/lab/up.sh`, kelas `W(role,w,h,mobile)` di `/tmp/lab/w.py`; satu sesi per akun pada satu waktu. HOS lewat apiStartDemo dari Super Admin. Bila lab sudah hilang, bangun ulang dengan data buatan. Untuk tiap halaman dan role, kumpulkan otomatis semua label + isi pilihan yang terlihat, lalu bandingkan yang kembar, sebelum melihat screenshot.

## Hasil
Daftar bernomor: HALAMAN | ROLE | LAYAR | MASALAH | USULAN | TINGKAT (mengganggu / rapi-rapi), plus screenshot bertanda.

## Hasil audit (selesai 23 Des 2026, kode 6d0fa9f, BELUM ADA YANG DIKODING, tunggu "gas")
Laporan dengan screenshot bertanda: `doc/audit/2026-12-23/dsm-audit-isi-layar-ganda.pdf`.

| NO | HALAMAN | ROLE | LAYAR | MASALAH | USULAN | TINGKAT |
|---|---|---|---|---|---|---|
| 1 | ADMIN › KPI & TARGET › EDIT TARGET | Admin, Super Admin | Desktop | Temuan lu. Habis isi satu kotak lalu Tab atau klik kotak lain, kursor hilang dan geseran tabel balik ke kolom paling kiri. Tab berikutnya malah masuk ke kotak alasan. Penyebab: tiap satu angka berubah, seluruh tabel digambar ulang, lalu skrip tabel umum memindahkan tabel itu sehingga kursornya lepas. | Tabel tidak digambar ulang. Yang diperbarui cuma kotak itu, baris ASM, TOTAL, dan jumlah perubahan. Kursor pindah ke kotak sebelahnya. | MENGGANGGU |
| 2 | EDIT TARGET | Admin, Super Admin | Desktop | Saat tabel digeser ke kanan, tulisan TOTAL ikut hilang dan angka kolom lain (1.350, 382, 2.444) muncul di bawah kolom NAMA. Kolom di sebelah NAMA juga kepotong. Kelihatan di gambar kiri nomor 1. | Tulisan TOTAL menempel di kiri seperti kolom NAMA. | MENGGANGGU |
| 3 | EDIT TARGET | Admin, Super Admin | Desktop | Jumlah "sel wajib belum diisi" kebanyakan. ASM yang dinilai pakai KPI SALES (contoh ARHMAN) tetap ditagih target REACTIVATION dan ACTIVATION punya ASM. Nomor urut juga loncat (4 ke 7) karena VACANT ikut dihitung. | Yang ditagih hanya target sesuai cara penilaian orangnya. Nomor urut hanya untuk baris yang tampil. | MENGGANGGU |
| 4 | TIM › TINGKAT | ASM, RGM, HOS ke atas, Admin, Super Admin | Desktop & HP | Pilih REGION yang keluar data SUB REGION. Pilih SUB REGION malah balik ke SALES. Data tingkat REGION tidak pernah bisa dibuka. | Isi pilihan dibetulkan supaya REGION dan SUB REGION membuka data yang benar. | MENGGANGGU |
| 5 | KOREKSI › BEDA SUB REGION; ADMIN › BRAND & KLASIFIKASI, WILAYAH TAMBAHAN, KELENGKAPAN DATA (PER BRAND dan PETA) | Admin | Desktop & HP | Panel dan tab muncul di akun Admin, tapi waktu dibuka tertulis "Akses admin diperlukan." karena server hanya mengizinkan Super Admin. Panel "Perlu perhatian" di Beranda Admin juga tidak pernah muncul untuk Admin. | Buka untuk Admin: KELENGKAPAN DATA, BEDA SUB REGION, dan "Perlu perhatian" karena itu kerjaan harian Admin. Sembunyikan dari Admin: BRAND & KLASIFIKASI dan WILAYAH TAMBAHAN. Ini perlu keputusan lu. | MENGGANGGU |
| 6 | BRAND › MINGGUAN dan TELEGRAM | Telemarketing | Desktop & HP | Tab dan menu tampil, tapi isinya "Menu ini tidak tersedia untuk Telemarketing." | Sembunyikan keduanya untuk Telemarketing. | MENGGANGGU |
| 7 | FORM ORDER › popup PDF & TEKS | Semua yang punya menu ini | Desktop | Bar tombol turun menutupi "Format teks untuk grup WhatsApp", dan di atasnya ada ruang kosong. Penyebab: jarak menempel untuk menu atas ikut terpakai di dalam popup. | Bar tombol menempel di atas popup, teks WhatsApp terlihat. | MENGGANGGU |
| 8 | DOS › DOS PER WILAYAH | Semua role | Desktop 1366 | Kolom DOS, angka utamanya, kepotong di kanan. Harus digeser dulu. | Rapatkan kolom supaya DOS langsung kelihatan. | MENGGANGGU |
| 9 | BERANDA, BRAND, DEALER | Semua role | Desktop & HP | Nama angkanya sama, isinya beda. SELL OUT Beranda 46, tapi Brand, Transaksi, dan Dealer 30: Beranda menghitung sampai 21 Des, yang lain sampai 20 Des. SELL THRU Beranda 64, tapi TOTAL Daftar Dealer 62; MOD 14 dan 13. Selisihnya satu dealer (BINTANG TIMUR SELULER, 2 unit TECNO) yang dijual Sales ini tapi masuk cakupan Sales lain. | SELL OUT: samakan tanggalnya di semua halaman dan tulis "s.d." di kartu Beranda. SELL THRU dan MOD: angkanya dibiarkan, tambah keterangan "+2 unit di dealer luar cakupan" di TOTAL Dealer. | MENGGANGGU |
| 10 | DOS | Semua role | Desktop | KONDISI bisa disaring dari dua tempat yang hasilnya sama: dropdown dan kotak HABIS, MENIPIS, dst. Halaman ini juga masih butuh TERAPKAN, padahal halaman lain langsung berubah begitu dipilih. | Buang dropdown KONDISI, sisakan kotak berwarna. Dropdown langsung berlaku tanpa TERAPKAN. | RAPI-RAPI |
| 11 | TIM, DOS, DEALER, ANALISA, BRAND, TRANSAKSI, PERINGKAT, TARGET SO | Sales, ASM, Telemarketing. RGM: hanya filter RGM | Desktop & HP | Banyak dropdown yang pilihannya cuma satu. Sales melihat REGION, SUB REGION, RGM, ASM di mana-mana, dan TINGKAT di TIM isinya hanya SALES. Di tabel Dealer punya Sales, kolom REGION dan SUB REGION juga isinya sama semua. | Aturan umum: dropdown yang pilihannya cuma satu disembunyikan sendiri di semua halaman. Kalau Sales pegang dua Sub Region, dropdown-nya tetap muncul. | RAPI-RAPI |
| 12 | BERANDA › RINGKASAN | Sales paling terasa | Desktop & HP | Target, aktual, gap, run rate, dan butuh per hari tampil di kartu lingkaran, lalu diulang di kartu SELL THRU. "Butuh 27 unit/hari" muncul 4 kali. MOD dan NOO diulang di DEALER SAYA. | Kartu lingkaran cukup persen, estimasi, dan batangnya; rincian hanya di RINGKASAN SELL THRU. Buang MOD dan NOO dari DEALER SAYA, dan buang "Butuh…" dari RINGKASAN ANALISA. | RAPI-RAPI |
| 13 | DEALER › DAFTAR DEALER | Semua role | HP | "1–15 dari 15" dan "Menampilkan 15 kartu · 20 per halaman" isinya sama. Tanggal MTD juga tampil dua kali di atas, dan NOO muncul dua kali (NOO DES dan NOO PER BRAND). | Sisakan satu untuk masing-masing. | RAPI-RAPI |
| 14 | TIM, KOREKSI, TRANSFER DEALER, TARGET SO, FORM ORDER, INFORMASI, jumlah per halaman di DEALER | Semua role | HP | Dropdown masih gaya bawaan HP, belum gaya DSM, dan tidak bisa diketik. Di desktop sudah aman semua. | Samakan ke gaya DSM. | RAPI-RAPI |
| 15 | TRANSFER DEALER, KPI & TARGET, KPI TELEMARKETING, FORM ORDER, KOREKSI, KELENGKAPAN DATA | Semua yang membuka | Desktop & HP | Istilah lama masih ada: "Semua Area" dan kolom AREA, "DA" (Target sales · DA, DA TECNO), QTY, REGION INDUK, serta bulan mentah "2026-12". | AREA jadi SUB REGION atau REGION sesuai isinya, DA jadi MOD, REGION INDUK jadi REGION, 2026-12 jadi Desember 2026. QTY diganti UNIT, kecuali di PDF order. | RAPI-RAPI |
| 16 | ADMIN › KPI & TARGET | Super Admin | Desktop & HP | Tiap panel punya pilihan BULAN sendiri (REGION PER BRAND, ATUR KPI, INSENTIF, EDIT TARGET). Bisa salah bulan karena lupa ganti salah satunya. | Satu pilihan BULAN di atas untuk semua panel. | RAPI-RAPI |
| 17 | BERANDA dan TELEMARKETING | Telemarketing | Desktop | Tombol CATAT FU dan STATUS pecah jadi 2–3 baris sehingga tabel jadi tinggi. Kartu PERLU FU HARI INI dan BELUM PERNAH FU sama-sama 84 karena yang pertama sudah memuat yang kedua. | Tombol dan status satu baris. PERLU FU HARI INI hanya menghitung jadwal hari ini, BELUM PERNAH FU tetap sendiri. | RAPI-RAPI |

### Letak kode
- 1: `v6TDraw()` di `assets/dsm.js` (±2295) mengganti seluruh `#v6tBox`; lalu `v7Tables()` di `index.php` (±218) memindahkan `.table-scroll` ke pembungkus `.v7tw`, sehingga input yang sedang fokus lepas.
- 3: `need` di `apiTargetGet` (`lib/api_kpi.php` ±305) menggabungkan `targetPolicyFor_` + `targetAsmPolicyFor_` tanpa melihat KPI_ASM_Set.
- 4: `<option>` tanpa `value` (`assets/tim_v2.js` ±103, `assets/dsm.js` ±2653 dan ±3167) teksnya diganti `region_labels.js`, nilainya ikut berubah.
- 5: `guard_($token, true)` (`lib/auth.php` ±386) hanya meloloskan SUPER ADMIN: `apiRegionDiffList`, `apiBrandAdmin`, `apiExtraRegionBoot`, `apiCoverageMatrix`, `apiCoverageBrand`, `apiAdminBanner`, `apiRegionPending`.
- 7: `assets/topnav.css` baris 14 dan 16: `.tm-sticky-actions{top:74px}` ikut kena di dalam `.modal`.
- 6: `apiWeeklySales`, `apiTgState` menolak Telemarketing.
