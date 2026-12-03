/* 2026-12-02 Tambahan isi Panduan DSM (mockup dsm-panduan-update.html). Setelah disetujui digabung ke panduan-content.js. */
(function(){
const G=window.DSM_GUIDE;if(!G)return;
const addGroup=(g,after)=>{if(G.groups.some(x=>x.id===g.id))return;const i=G.groups.findIndex(x=>x.id===after);G.groups.splice(i<0?G.groups.length:i+1,0,g);};
addGroup({id:"analisa",title:"Analisa",page:"analisa",roles:["SALES","ASM","RGM","ADMIN","SUPER ADMIN"]},"brand");
if(!G.groups.some(x=>x.id==="pantau"))addGroup({id:"pantau",title:"Pantau",page:"dos"},"analisa");
const NEW="BARU";
G.glossary.push(
 ["Status Dealer","Status dealer per brand pada tanggal 1 (cut off), dari 3 bulan penuh sebelumnya: ACTIVE, PASSIVE, IDLE, INACTIVE, PROSPECT."],
 ["Cut off","Tanggal 1 setiap bulan. Status dealer dikunci di tanggal ini dan dipakai sebulan penuh."],
 ["Status bulan ini","Status dealer dengan rumus yang sama, tetapi jendela 3 bulannya sudah memasukkan transaksi bulan berjalan."],
 ["Perpindahan status","Ke mana dealer bergerak bulan ini: RECOVERY, REACTIVATION, ACTIVATION, RETENTION, atau BELUM ORDER."],
 ["MOD","Istilah lain untuk Dealer Aktif minimal 2 unit (rumus sama dengan DA min 2)."],
 ["Sales efektif","Sales yang menerima kredit transaksi setelah aturan pemilik dealer, transfer, dan koreksi diterapkan. Bisa beda dengan nama di file ST."],
 ["VACANT","Posisi sales kosong. Dealer milik sales yang resign dipindah ke VACANT sampai ada pengganti."],
 ["Sales luar area","Penjualan ke dealer di region ini yang tidak masuk baris sub region mana pun."]
);
const T=[
{id:"m-2fa",group:"mulai",title:"Login dengan Google Authenticator",roles:"all",tag:NEW,sub:"Kode 6 digit di HP",intro:"Setelah password, DSM meminta kode 6 digit dari aplikasi Google Authenticator. Kode berganti tiap 30 detik.",
 langkah:[["Pasang aplikasi","Unduh Google Authenticator di Play Store / App Store."],["Scan QR","Login pertama kali: DSM menampilkan QR. Di aplikasi, tekan + lalu Pindai kode QR."],["Isi kode","Ketik 6 digit yang tampil di aplikasi untuk akun DSM."],["Login berikutnya","Cukup password + 6 digit terbaru dari aplikasi."]],
 baca:[["Kode 6 digit","Berlaku 30 detik. Kalau hampir habis, tunggu kode berikutnya."],["Ganti HP","Minta Admin mereset Authenticator, lalu scan QR baru di HP baru."]],
 faq:[["Kode selalu salah?","Pastikan jam HP otomatis (Pengaturan → Tanggal & waktu → otomatis)."],["HP hilang?","Hubungi Admin untuk reset Authenticator."]],kasus:"Panduan lengkap bergambar: Panduan-Login-DSM-Google-Authenticator.pdf."},
{id:"m-ai",group:"mulai",title:"AI DSM (tanya data)",roles:"all",tag:NEW,sub:"Tanya pakai bahasa biasa",intro:"Ketik pertanyaan seperti ke rekan kerja. AI DSM membaca data sesuai hak akses kamu dan menjawab dengan tabel/grafik ringkas.",
 baca:[["Contoh pertanyaan","\"DOS ITEL per dealer yang menipis\", \"Dealer mana yang belum order bulan ini?\", \"Pencapaian tim saya per brand\"."],["Saran pertanyaan","Tombol saran di bawah kotak tanya bisa langsung diklik."],["Cakupan","AI hanya melihat data yang memang boleh kamu lihat."]],
 tip:"Sebut brand, periode, atau nama dealer supaya jawabannya lebih tepat.",faq:[["Jawaban beda dengan halaman?","Cek periode dan filter. AI memakai data publish terakhir yang sama."]]},
{id:"p-status",group:"pantau",title:"Status Dealer",roles:"all",tag:NEW,sub:"ACTIVE · PASSIVE · IDLE · INACTIVE · PROSPECT",intro:"Setiap dealer per brand diberi status pada tanggal 1 (cut off), dihitung dari 3 bulan penuh sebelumnya. Status ini dikunci dan dipakai sebulan penuh.",
 status:[["ACTIVE","Order di minimal 2 dari 3 bulan terakhir"],["PASSIVE","Order di 1 dari 3 bulan terakhir"],["IDLE","Tidak order 3 bulan terakhir, tapi pernah order kurang dari 6 bulan lalu"],["INACTIVE","Tidak order 6 bulan atau lebih"],["PROSPECT","Belum pernah order brand itu"]],
 rumus:"Jendela status 1 Desember = September, Oktober, November (bulan penuh).",contoh:"Dealer A brand ITEL: Sep order, Okt kosong, Nov order → 2 dari 3 bulan → ACTIVE.\nDealer B: Sep kosong, Okt kosong, Nov order → 1 dari 3 → PASSIVE.",
 warna:"Hijau ACTIVE, oranye PASSIVE, ungu IDLE, merah INACTIVE, biru PROSPECT.",
 aksi:[["Tab STATUS di popup dealer","12 kotak bulan per brand. 3 bulan jendela digaris bawah."],["Download","Analisa → REAKTIVASI DEALER → DOWNLOAD STATUS (perlu hak export STATUS)."]],
 faq:[["Kenapa status tidak berubah walau dealer sudah order?","Status dikunci di tanggal 1. Lihat kolom STATUS BULAN INI untuk kondisi terbaru."]]},
{id:"an-reaktivasi",group:"analisa",title:"Reaktivasi Dealer",roles:["SALES","ASM","RGM","ADMIN","SUPER ADMIN"],tag:NEW,sub:"Perpindahan status bulan berjalan",intro:"Melihat dealer bergerak ke mana bulan ini dibanding status cut off tanggal 1. Hanya dealer yang sudah ada ST bulan ini yang pindah kategori.",
 status:[["RECOVERY","Status 1 tgl PROSPECT / INACTIVE, bulan ini order"],["REACTIVATION","Status 1 tgl IDLE, bulan ini order"],["ACTIVATION","Status 1 tgl PASSIVE, bulan ini order"],["RETENTION","Status 1 tgl ACTIVE, bulan ini order"],["BELUM ORDER","Punya status (bukan PROSPECT) tapi belum ada ST bulan ini"]],
 baca:[["Kartu kategori","Jumlah dealer × brand per kategori dan persennya. Klik kartu = filter daftar."],["STATUS 1 [BULAN]","Status terkunci di tanggal 1."],["STATUS BULAN INI","Status dengan rumus sama, jendela sudah memasukkan bulan berjalan."],["Tabel per brand","Jumlah dealer per kategori untuk tiap brand."]],
 aksi:[["Filter","Brand, Status awal, Status bulan ini, Status bulan berjalan, Region s/d Sales."],["DOWNLOAD STATUS","File Excel: RINGKASAN, MATRIX (Region · Sub Region · ASM), DEALER."],["HP","Ketuk kartu dealer untuk rincian, WA, dan buka detail dealer."]],
 kasus:"Fokuskan kunjungan ke BELUM ORDER yang status awalnya ACTIVE: mereka paling mudah dijaga sebelum turun status.",
 faq:[["Dealer tutup ikut dihitung?","Tidak. Dealer yang ditandai tutup tidak masuk BELUM ORDER."],["Apa hubungannya dengan KPI?","Empat kategori bisa dipasang sebagai indikator KPI Dealer Recovery / Reactivation / Activation / Retention."]]},
{id:"an-prioritas",group:"analisa",title:"Prioritas Hubungi",roles:["SALES","ASM","RGM","ADMIN","SUPER ADMIN"],tag:NEW,sub:"Dealer yang paling perlu dihubungi",intro:"Daftar dealer berisiko (belum order, IDLE, PASSIVE, turun) diurutkan dari nilai terbesar, supaya waktu telepon/kunjungan dipakai untuk dealer paling berdampak.",
 baca:[["Urutan","Dealer dengan omzet historis terbesar yang belum order di atas."],["Status","Status dealer saat ini sebagai alasan masuk daftar."]],aksi:[["Klik dealer","Buka detail dealer: kontak, histori, catat order."]],kasus:"Mulai hari dengan 10 teratas yang belum order bulan ini."},
{id:"an-noo",group:"analisa",title:"Dealer Baru",roles:["SALES","ASM","RGM","ADMIN","SUPER ADMIN"],tag:NEW,sub:"Dealer baru & order lagi",intro:"Jumlah dealer baru per bulan dan berapa persen yang order lagi di bulan-bulan berikutnya.",
 baca:[["Tabel per bulan","Baris = bulan jadi dealer baru, kolom = bulan ke-1/2/3 setelahnya. Angka = % yang masih order."],["Kategori","Dealer baru · Order lagi · Sell Thru ≥2 · Ambil ≥2 brand."]],warna:"Hijau makin tua = makin banyak yang order lagi. Garis putus-putus = bulan berjalan (belum penuh).",
 aksi:[["Klik kategori","Daftar dealer di bawahnya langsung berubah."],["Ketuk kartu dealer","Rincian: tanggal NOO, unit per brand, sales."]]},
{id:"p-heatmap",group:"pantau",title:"Heatmap Pencapaian",roles:["ASM","RGM","ADMIN","SUPER ADMIN"],tag:NEW,sub:"Area × brand dalam satu layar",intro:"Pencapaian tiap sub region (atau ASM) per brand dalam bentuk warna, untuk melihat titik lemah dengan cepat.",
 baca:[["Toggle","SELL THRU / DEALER AKTIF / NOO, dan PROYEKSI / AKTUAL."],["LEVEL","AREA (per sub region) atau ASM."],["TOTAL REGION","Selalu sama dengan jumlah semua baris di bawahnya."],["SALES LUAR AREA","Penjualan ke dealer region ini yang tidak masuk baris sub region mana pun, tanpa target. Klik untuk melihat penjual & dealernya."]],
 warna:"<50% merah tua · 50–79% merah muda · 80–99% kuning · 100–109% hijau muda · ≥110% hijau.",
 faq:[["Penjualan yang sudah dialihkan ke sales region ini kok tidak di SALES LUAR AREA?","Benar, karena sudah masuk baris sub region sales penerima kredit."]]},
{id:"k-indikator",group:"kpi",title:"Indikator KPI baru",roles:"all",tag:NEW,sub:"MOD, Recovery, Reactivation, Activation, Retention",intro:"Indikator tambahan yang bisa dipasang Admin per brand. Target berupa jumlah dealer.",
 status:[["MOD","Dealer dengan ST minimal N unit (default 2) di brand itu. Sama dengan DA min 2."],["Dealer Recovery","Dealer PROSPECT/INACTIVE per tgl 1 yang order bulan ini"],["Dealer Reactivation","Dealer IDLE per tgl 1 yang order bulan ini"],["Dealer Activation","Dealer PASSIVE per tgl 1 yang order bulan ini"],["Dealer Retention","Dealer ACTIVE per tgl 1 yang order bulan ini"]],
 rumus:"Capaian = jumlah dealer terhitung ÷ target dealer.",contoh:"Target Dealer Retention ITEL 40. Dealer ACTIVE per 1 Des yang sudah order ITEL = 30 → capaian 75%.",
 faq:[["Dealer order 2 brand dihitung dua?","Untuk indikator per brand, dihitung di brand itu saja. Satu dealer = satu, walau ordernya banyak."]]},
{id:"k-validasi",group:"kpi",title:"Validasi KPI",roles:["SALES","ASM","RGM","ADMIN","SUPER ADMIN"],tag:NEW,sub:"Kenapa dealer terhitung / belum",intro:"Klik nama indikator di halaman KPI untuk melihat daftar dealer yang dihitung dan yang sudah order tapi belum memenuhi syarat.",
 baca:[["TERHITUNG","Dealer yang masuk angka aktual."],["BELUM MEMENUHI","Sudah order tapi tidak memenuhi syarat, dengan alasannya."],["Indikator perpindahan","Ada kolom STATUS 1 [BULAN] dan alasan, misal \"Status awal IDLE → masuk REACTIVATION\"."]],
 aksi:[["Filter ASM / Sales","Mempersempit daftar dan subtotal."],["Admin","Bisa kroscek KPI orang lain (mode baca) dan export daftar dealer indikator."]],
 kasus:"Sales protes dealernya tidak dihitung → buka Validasi, cari dealernya di BELUM MEMENUHI, baca alasannya."},
{id:"k-rgm",group:"kpi",title:"KPI RGM",roles:["RGM","ADMIN","SUPER ADMIN"],tag:NEW,sub:"Indikator per region",intro:"KPI RGM disusun per region dengan label sendiri. Satu indikator bisa memakai beberapa type dan beberapa region.",
 baca:[["Label","Nama indikator yang tampil di kartu sesuai pengaturan Admin."],["N type ⓘ / N region ⓘ","Ketuk ikon ⓘ untuk melihat daftar lengkap."],["Region","Dipilih lewat chip di editor (Admin)."]]},
{id:"a-transfer",group:"admin",title:"Transfer Dealer",roles:["ADMIN","SUPER ADMIN"],tag:NEW,sub:"Pindah dealer antar sales",intro:"Memindahkan dealer (per brand) dari satu sales ke sales lain mulai tanggal tertentu.",
 langkah:[["Pilih sales","DARI SALES dan KE SALES."],["Pilih tanggal","Berlaku mulai WAJIB dipilih: HARI INI, 1 BULAN INI, 1 BULAN LALU, atau tanggal lain."],["Centang dealer & brand","Bisa sebagian brand saja."],["Konfirmasi","Popup menampilkan tanggal besar. Tanggal mundur ditandai merah."],["Preview lalu simpan","Cek apa yang berubah sebelum konfirmasi."]],
 warna:"Kotak tanggal oren = belum dipilih. Merah = tanggal mundur (transaksi sejak tanggal itu ikut pindah).",
 faq:[["Transaksi lama berubah?","Data ST mentah tidak ditulis ulang. Kredit dihitung ulang mengikuti tanggal berlaku."]]},
{id:"a-vacant",group:"admin",title:"Sales resign → VACANT",roles:["ADMIN","SUPER ADMIN"],tag:NEW,sub:"Dealer tetap terpantau",intro:"Saat sales resign, pindahkan seluruh dealernya ke VACANT di area yang sama supaya dealer tidak hilang dari laporan.",
 langkah:[["Buka Portfolio / Transfer","Pilih sales yang resign sebagai sumber."],["Pilih VACANT","Kandidat VACANT di area yang sama muncul paling atas."],["Isi tanggal & alasan","Tanggal = hari terakhir sales bekerja + 1."]]},
{id:"a-koreksi",group:"admin",title:"Koreksi Sales Efektif",roles:["ADMIN","SUPER ADMIN"],tag:NEW,sub:"Ganti penerima kredit satu transaksi",intro:"Mengganti sales penerima kredit untuk transaksi yang dipilih saja. Data ST mentah, kepemilikan dealer, target, dan transaksi lain tidak berubah. Total company tetap sama.",
 baca:[["SALES DI FILE ST","Nama sales di file upload."],["SALES EFEKTIF","Sales yang menerima kredit sekarang."],["MARKER","Dialihkan melalui transfer · Sales ST berbeda · Koreksi khusus · Kredit tetap ke penjual."]],
 aksi:[["JADIKAN SALES TRANSAKSI","Kredit ke nama di file ST."],["JADIKAN SALES MAINTAIN","Kredit ke pemilik dealer-brand."],["Riwayat & cabut","Setiap koreksi tercatat dan bisa dicabut."]],
 faq:[["Muncul \"sudah sesuai\"?","Sales efektifnya memang sudah orang yang dipilih, jadi tidak ada yang diubah."]]},
{id:"a-region",group:"admin",title:"Koreksi Region Mundur",roles:["SUPER ADMIN"],tag:NEW,sub:"Perbaiki region dealer di bulan lalu",intro:"Memperbaiki region/sub region dealer untuk bulan yang sudah lewat. Hanya Super Admin dan hanya bulan yang belum dikunci.",
 langkah:[["Pilih dealer & bulan mulai","Bisa sejak bulan tertentu."],["Preview","Tampil per bulan: toko yang terdampak dan angka yang bergeser."],["Simpan","Berjalan di latar belakang. Status proses tampil sampai selesai."]],
 faq:[["Bulan terkunci?","Tidak bisa dikoreksi. Buka kunci periode dulu bila memang perlu."]]},
{id:"a-export",group:"admin",title:"Hak Export & Download Status",roles:["ADMIN","SUPER ADMIN"],tag:NEW,sub:"Siapa boleh download apa",intro:"Mengatur per pengguna jenis export yang boleh: RINGKASAN, BRAND, KPI, DOS, DEALER, STATUS DEALER.",
 baca:[["Super Admin","Otomatis punya semua hak export dan selalu bisa mengatur."],["Jenis baru","Akun yang belum diatur ikut aturan otomatis (Admin/Super Admin = boleh)."],["STATUS DEALER","Membuka tombol DOWNLOAD STATUS di Analisa."]]}
];
const IK={"m-2fa":"🔑","m-ai":"🤖","p-status":"🚦","an-reaktivasi":"🔄","an-prioritas":"📌","an-noo":"🆕","p-heatmap":"🟩","k-indikator":"🧮","k-validasi":"✅","k-rgm":"🧭","a-transfer":"🔀","a-vacant":"🪑","a-koreksi":"✏️","a-region":"🗺️","a-export":"⬇️"};
T.forEach(t=>{t.ik=t.ik||IK[t.id];if(Array.isArray(t.langkah))t.langkah={"Langkah":t.langkah.map(x=>x[0]+": "+x[1])};const i=G.topics.findIndex(x=>x.id===t.id);if(i>=0)G.topics[i]=t;else G.topics.push(t);});
/* update topik lama */
const dos=G.topics.find(t=>t.id==="p-dos");if(dos){dos.tag="DIPERBARUI";dos.intro="Perkiraan berapa hari stok dealer bertahan dengan kecepatan jual (Sell Out). Basis bisa bulan berjalan atau N hari terakhir. Brand yang disembunyikan di Beranda tidak ikut.";
 dos.status=[["STOK HABIS","Stok 0 tetapi masih ada Sell Out"]].concat((dos.status||[]).filter(s=>s[0]!=="HABIS"));
 dos.aksi=(dos.aksi||[]).concat([["Filter 1 brand","Kolom tabel per dealer jadi per TYPE + TOTAL brand, dengan garis pemisah antar type."],["Urut kolom","Baris TOTAL tetap di bawah."],["DOS per brand","Dealer PERLU CEK DATA dikeluarkan dari hitungan, brand tetap dapat angka."]]);}
const kam=G.topics.find(t=>t.id==="kamus");if(kam)kam.tag="DIPERBARUI";
})();
