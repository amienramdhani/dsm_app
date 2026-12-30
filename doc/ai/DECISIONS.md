# DSM APPROVED DECISIONS

This file records approved product and UI decisions.

AI must not reinterpret or override these decisions without explicit user approval.

---

## Telemarketing KPI

### TM-KPI-001
KPI Telemarketing settings use **one row per indicator**.

Do not replace the primary configuration UI with popup-based KPI editing.

### TM-KPI-002
KPI Telemarketing configuration must support:

- active / inactive indicator,
- Actual source,
- KPI parameters,
- weight,
- total weight progress,
- Copy / Salin ke TM lain.

Total KPI weight must equal 100%.

### TM-KPI-003
KPI identifiers/internal IDs must not become dominant UI elements.

The interface should use human-readable indicator information.

---

## KPI Validation

### TM-VAL-001
Telemarketing KPI validation uses two conceptual panels:

1. Rincian TM lain / subordinate TM view.
2. Validation of the current TM's own KPI.

### TM-VAL-002
Primary KPI information remains compact in one row.

Relevant information includes:

- Indicator
- Target
- Actual
- Achievement
- Score when applicable
- Rincian

### TM-VAL-003
Do not add a generic **Aksi** button merely to expose KPI details.

Use **Rincian** for drill-down.

### TM-VAL-004
Rincian may show:

- counted dealers,
- dealers not yet satisfying criteria,
- reason,
- Sales owner where relevant.

---

## Target Settings

### TARGET-001
Target configuration belongs in the **Target** area/menu.

Do not move Target configuration into **System** merely for implementation convenience.

---

## Mobile

### MOBILE-001
Large tables may scroll horizontally on mobile.

Do not force all columns into unreadably narrow widths.

### MOBILE-002
Mobile UI should remain compact but readable.

Do not use excessive vertical cards when a compact layout can communicate the same information.

---

## Order Form

### ORDER-001
TM / Sales Order is non-official order data.

### ORDER-002
Item entry is manual and supports:

- Brand
- Item Name
- Color
- Qty
- Price

### ORDER-003
Order summary includes:

- Subtotal
- Credit Note
- TOTAL

TOTAL should have the strongest visual emphasis.

### ORDER-004
PDF order design direction:

- corporate
- elegant
- clean
- not overly plain
- not overly busy
- avoid excessive boxes

---

## Heatmap

### HEATMAP-001
Heatmap / presentation supports:

- PROYEKSI
- AKTUAL

toggle near Full Screen.

### HEATMAP-002
Mobile fullscreen is not required to force landscape orientation.
## Transfer Dealer

### TRANSFER-BRAND-001
Approved by user 2026-10-19.

In Transfer Dealer, the per-brand checklist shows only brands that have had ST (qty > 0) since data was published. A dealer with no ST history shows "Belum ada ST" and all its brands move together.

- If all ST brands held by the source Sales are moved and the dealer ends up fully with the destination Sales, brands without ST history move too and the Master Customer owner follows. A brand that appears later goes to the destination Sales.
- If the transfer is a split (some brand stays with the source Sales or is held by another Sales), only the selected brands move. A brand that appears later goes to the original owner (Master Customer owner).
- Preview shows which Sales will receive future new brands for each dealer.

## Kredit Tetap ke Penjual

### KEEPSELLER-001
Approved by user 2026-10-27.

KPI, achievement, Validasi KPI, dan KPI Khusus mengikuti pemilik dealer-brand. Pengecualian "Kredit tetap ke penjual" dikelola HANYA oleh Super Admin, per bulan, alasan wajib, ada riwayat.

- Default: role HEAD OF SALES dan BOARD OF DIRECTOR. RGM TIDAK otomatis; boleh ditambahkan per orang.
- Penjualan orang/role di daftar tetap atas NIK penjual (bukan sebagian transaksi). Per transaksi tetap lewat Koreksi.
- Region kartu per aturan: ikut wilayah penjual, ikut pemilik dealer, atau region tertentu (dipakai di P2).
- DOS, stok, dan Daftar Dealer tetap ikut pemilik/lokasi dealer.

## Ringkasan Harian & Komitmen (desain, belum dikoding)

### DAILYSUM-001
Approved by user 2026-10-28 (mockup `dsm-ringkasan-harian.html` v4, di luar repo).

- Ringkasan harian untuk semua role: Sales (diri sendiri), ASM (diri + tim), RGM (nasional umum + area mendalam), Admin/HOS/BOD (nasional; blok kesehatan data hanya Admin).
- Isi Tahap 1: KPI sendiri + tim, ST per brand (bisa dibuka), outlet baru (NOO), repeat order (dealer order bulan lalu DAN bulan ini), prioritas + saran langkah. Berbasis aturan, bukan teks AI. Promo TIDAK dimasukkan.
- Tahap 2: komitmen mingguan tersimpan + review minggu lalu + "vs kemarin" (butuh foto harian).
- Komitmen: dibuat sendiri atau diberikan atasan; TIDAK perlu persetujuan penerima (langsung aktif, penerima boleh beri catatan). Terlihat oleh pemilik dan atasan di hierarki; Admin lihat semua.
- Kecepatan tindak lanjut peluang: ditunda (belum ada sumber data).

## Agent API & Telegram (2026-11-10, disetujui user)
- DSM membuka API baca-saja untuk bot Telegram tim IT (OpenClaw + GPT). Setup bot urusan IT; DSM hanya API.
- Identitas user lewat kode hubungkan 6 digit dari Profil DSM (5 menit, sekali pakai). PIN tidak pernah dikirim ke Telegram.
- Sambungan berlaku tetap 30 hari (tidak geser) + pengingat H-3. Tiap request dicek: akun aktif, role terkini, sambungan belum habis/dicabut.
- Data mengikuti role user DSM yang tersambung (filter sama dengan web). Tidak dibuka: manajemen user/PIN, panel Super Admin, semua aksi tulis, config.
- Ada halaman Admin "Sambungan Telegram" untuk lihat & memutus sambungan.
- Modul Klaim tidak dibuka ke agent.
- Semua role (termasuk Admin/Super Admin) sambungan Telegram 30 hari tetap.
- Nomor telepon dealer/kontak disamarkan di jawaban agent (contoh 0812****789).

## Revisi tampilan & aturan (2026-11-16, disetujui user, BELUM dikoding)
Rincian lengkap: `doc/ai/BRIEF_2026-11-16_PAKET_REVISI.md`. Mockup: `doc/mockup/2026-11-16/`.
- Warna DSM **solid**, tanpa gradient (gradient dinilai terlalu "anak muda" untuk aplikasi perusahaan).
- Admin DSM: **8 tab per objek** (Approval, Data Harian, Dealer, Brand, KPI & Target, Master Data, Pengguna & Akses, Sistem). **Menggantikan** aturan lama "Admin dibagi 5 tab". Halaman depan Admin = Bento B2 Personal (tugas hari ini, panel sematan per user, terakhir dibuka).
- Gabungan panel: Pengaturan Brand (sub-tab), Upload Massal Dealer (1 pintu, 3 jenis), Download & Upload Master (termasuk Master Dealer). Proses backend tetap yang lama.
- Status dealer: dasar **Sell Thru**, dihitung **per brand dan total**, pola **6 bulan yang sudah selesai**, **dikunci tiap tanggal 1**, aturan pola bisa diatur + status baru. Bulan berjalan hanya **penanda** (✓ sudah order / ⏳ belum) + "Bangkit bulan ini". **KPI/achievement/insentif sales tidak ikut berubah** (tetap aturan KPI sendiri). Penanda ✓ bulan berjalan = aturan DA KPI. Kartu dealer tetap desain sekarang; penanda = strip di bawah status tiap kotak brand (opsi B).
- Nama status: AKTIF, DI BAWAH MIN, BANGKIT, TURUN, IDLE, PASIF, NONAKTIF, LAINNYA. **DA BULAN LALU dihapus** (diganti penanda ⏳). Label status maks ±12 huruf, satu baris.
- Klaim: **satu sakelar Mode Demo** (mati = akun demo tersembunyi + data demo keluar dari semua laporan/budget/export, data disimpan; ada hapus permanen). Nav bawah maks 5 per peran, Kalender ke Menu. Warna Biru DSM.
- Background bawaan **Abu Polos #F4F6F9**; pilihan per user: Biru Langit, Sky, Tosca Muda, Biru DSM, Petrol, Navy, Biru Royal. Tema gelap: Navy Malam, Hitam Pekat.
- Tema warna (Corporate/Material/Sport) **ditunda**.
- Pengerjaan **per paket** (0 audit → 1 Admin → 2 Klaim → 3 Status Dealer → 4 Background → 5 Gelap), tiap paket dites user sebelum lanjut.

## STATUS-DEALER-001 — Aturan Status Dealer (disetujui user 2026-11-17, "gass paket 2")
- Isi brief Paket 3 lama (`doc/ai/BRIEF_2026-11-16_PAKET_REVISI.md`) berlaku.
- Status dihitung dari SELURUH transaksi dealer (bukan cakupan orang yang membuka) supaya satu dealer punya satu status terkunci.
- Kartu "SUDAH ORDER": mode PER BRAND = sama persis dengan DA KPI brand itu; mode TOTAL = jumlah dealer, dengan ⓘ "beda dengan DA KPI karena KPI per dealer-brand".
- Dealer tutup tidak dihitung di ringkasan status (tampil DEALER TUTUP).
- Status dikunci saat bulan sebelumnya sudah ditutup (data ST lengkap s.d. akhir bulan, atau periode dikunci); sebelum itu tampil "sementara".
- Periode lampau yang sudah dikunci tidak ikut berubah saat aturan diubah.

- 2026-11-17 (user, ubah keputusan 11-10): sambungan Telegram berlaku 60 hari sejak terakhir dipakai (geser otomatis tiap dipakai, ditulis hanya bila maju > 1 hari), batas maksimal 180 hari sejak dihubungkan, semua role sama (Admin/Super Admin juga). Alasan: IT dan atasan tidak mau user sering hubungkan ulang; batas 180 hari menutup risiko HP hilang. Pemutusan lain (PIN diganti, akun nonaktif, putuskan manual) tetap. Tanpa kedaluwarsa DITOLAK.

- 2026-11-21 (user, "oke cocok gas"): Klaim Perdin balik nota.
  - Perdin boleh diajukan di muka (tanggal masa depan); lampiran/foto nota saat pengajuan OPSIONAL. Pengajuan petty cash juga tanpa foto nota.
  - Foto nota WAJIB hanya di tahap pertanggungjawaban: balik nota Perdin dan lapor pemakaian petty cash.
  - Tenggat balik nota = tanggal pulang + masa tenggang (pc_grace_days, sama dengan petty cash).
  - Lewat tenggat = pengajuan klaim baru pemohon diblokir sampai nota dibawa balik (data Demo dan Produksi terpisah).
  - Sisa dana disetor pemohon lalu dikonfirmasi Finance Transfer; kelebihan pemakaian otomatis jadi klaim reimburse.

- 2026-11-28: Telemarketing boleh mengajukan perubahan nama PIC dealer (tetap lewat approval admin wilayah).

## Wilayah tambahan per orang (keputusan Bro Ary 2026-11-28)
- Satu Sales/ASM boleh memegang beberapa region lewat "wilayah tambahan"; wilayah utama dan atasan tidak berubah.
- Penjualan masuk region sesuai lokasi dealer (seperti sekarang); penjualan di wilayah tambahan tidak dihitung "luar area".
- KPI orang tsb = gabungan dealer miliknya di semua region; target SATU angka gabungan.
- ASM/RGM region tambahan boleh melihat data orang tsb (khusus dealer di region itu).
- Yang boleh mengatur: Admin dan Super Admin.

## Aturan UI global (keputusan Bro Ary 2026-11-30)
- Judul tab dan semua tombol KAPITAL.
- Tombol tidak boleh bentuk kapsul; kotak dengan ujung membulat (8px).
- Tabel "default" memakai gaya tabel Tim (tvT): header abu muda #E6EBF1 + garis bawah 2px #15303F, baris padat, sub-teks di bawah (bukan strip).

- 2026-11-30: header tabel standar (table_head.css) dan tema popup (table_theme.css) diganti abu muda gaya Tim; menggantikan keputusan header teal 18 Nov dan tema petrol popup 19 Nov. Warna khusus brand/indikator/skor tetap.
- Teks keterangan langsung di atas tabel: kecil, abu, berjarak.
- Semua tabel: TOTAL freeze di bawah, tidak boleh overlap (keputusan Bro Ary 2026-11-30).
- Dropdown panjang di DSM harus bisa diketik untuk mencari (nilai tetap dari daftar) (keputusan Bro Ary 2026-11-30).
- Form di menu Admin mengikuti standar mockup dsm-form-admin.html (keputusan Bro Ary 2026-11-30).
- Semua dropdown DSM: gaya dropdown standar (blok abu + panah) dan bisa diketik untuk mencari (keputusan Bro Ary 2026-11-30).

- 2026-12-01/02 Region dealer: Super Admin boleh tanggal mundur (sampai data pertama) untuk PINDAH REGION maupun KOREKSI SALAH INPUT; pratinjau dampak wajib; bulan yang dikunci tidak diubah; Admin biasa hanya ke depan. Mockup dsm-koreksi-region-mundur.html v2.

- 2026-12-02 Total target nasional per brand = jumlah target kartu region; region yang punya target manual (Region per brand & target region) memakai target manual.

- 2026-12-02 Perpindahan status (REAKTIVASI DEALER): hanya dealer ber-ST di bulan berjalan; kategori dari status cut off tanggal 1 — PROSPECT/INACTIVE→Recovery, IDLE→Reactivation, PASSIVE→Activation, ACTIVE→Retention (Retention wajib ada order). Download status ikut Hak export (jenis STATUS), bentuk A bawaan. Akan jadi indikator KPI per brand (target jumlah dealer, 4 indikator terpisah, ikut cara setelan KPI yang ada).

## 2026-12-03 · Dealer Recovery termasuk NOO
- Disetujui Bro Ary: PROSPECT (termasuk dealer baru terdaftar bulan berjalan) + INACTIVE yang order bulan ini = RECOVERY. NOO juga terhitung di indikator NOO (dobel disengaja).

## 2026-12-23 · KPI Monitoring (kpidata)
- (Perubahan 23 Des, 08.28) Admin masuk pakai nama + PIN 4 angka, bukan link khusus. Atasan dan Management tetap link khusus.
- Aplikasi terpisah di `kpidata/`, SQLite, tidak menyentuh database atau login DSM.
- Error Reporting memotong 10 poin KPI dari porsinya, lebih dari 3 error = 0. ADJUST atasan menang atas potongan skor; potongan total KPI tetap jalan.
- Project per bulan: bulan selalu bisa ditutup, skor sesuai progres, bulan baru mulai dari nol.
- Tidak ada batas waktu login; keluar hanya lewat LOGOUT atau dicabut Admin.

## BERANDA-LATAR-001 · 30 Des 2026
Latar biru tua (Biru DSM, Petrol, Navy, Biru Royal) dihapus dari pilihan; akun yang memakainya pindah ke Abu Polos. Grafik TREN BULANAN SELL THRU tetap gaya lama untuk semua jabatan.
