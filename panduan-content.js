/* Isi menu Panduan DSM. Ubah teks di sini; dipakai menu Panduan di aplikasi. roles: 'all' | ['SALES','ASM',...] (prefix match). */
window.DSM_GUIDE={
groups:[
 {id:'mulai',title:'Mulai'},
 {id:'beranda',title:'Beranda',page:'beranda'},
 {id:'customer',title:'Dealer',page:'customer'},
 {id:'brand',title:'Brand',page:'brand'},
 {id:'kpi',title:'KPI',page:'kpi'},
 {id:'admin',title:'Admin',page:'admin',roles:['ADMIN','SUPER ADMIN']}
],
glossary:[
 ['ST (Sell Thru)','Penjualan dari kita ke dealer. Ini indikator utama target sales.'],
 ['SO (Sell Out)','Penjualan dari dealer ke konsumen akhir.'],
 ['NOO','New Open Outlet: dealer baru yang mulai order pada periode berjalan.'],
 ['MOD','Monthly Ordering Dealer (dulu disebut Dealer Aktif): dealer yang punya order pada periode terpilih sesuai aturan brand. Hitungannya sama dengan Dealer Aktif sebelumnya.'],
 ['Dealer IDDLE','Dealer-brand yang kembali order ST (QTY net positif) setelah tepat 2 bulan penuh kosong. Contoh Oktober: Juli order, Agustus–September kosong, Oktober order = 1. Jeda 3 bulan atau lebih serta dealer baru tidak dihitung. ALL menjumlahkan pasangan dealer-brand.'],
 ['DOS','Days of Stock: perkiraan stok cukup untuk berapa hari penjualan, dihitung dari stok dibagi laju jual harian.'],
 ['Target','Angka yang harus dicapai pada periode terpilih.'],
 ['Aktual / MTD','Month To Date: total dari tanggal 1 sampai data terakhir yang dipublish.'],
 ['LMTD','Last Month To Date: periode yang sama (tanggal 1 sampai tanggal yang sama) pada bulan lalu.'],
 ['Growth','MTD dibanding LMTD. Rumus: MTD ÷ LMTD − 1.'],
 ['% Capai','Aktual ÷ Target.'],
 ['Estimasi / Proyeksi','Perkiraan akhir bulan dari laju harian berjalan dikali sisa hari kerja.'],
 ['Induk & Outlet','Satu dealer induk bisa punya beberapa kode outlet. Angka induk = gabungan outlet-outletnya.'],
 ['Cakupan','Wilayah/tim yang boleh dilihat akun ini. Berubah sesuai jabatan.'],
 ['Publish','Saat admin mengunggah data terbaru. Semua angka mengikuti publish terakhir, bukan real-time.']
],
topics:[
 {id:'login',group:'mulai',title:'Login & Navigasi',roles:'all',
  intro:'Cara masuk, berpindah menu, dan memahami batas data pada akun Anda.',
  baca:[['Login','Masuk dengan NIK dan PIN. PIN bisa diganti dari menu Akun (di HP: Lainnya › Ganti PIN).'],['Perangkat','Satu akun dibatasi maksimal 5 perangkat. Kelola di menu Perangkat Saya.'],['Periode','Pilihan periode di bagian atas menentukan bulan yang dianalisa pada hampir semua menu.'],['Cakupan','Pilihan cakupan menentukan wilayah/tim. Sales hanya melihat datanya sendiri.']],
  aksi:[['Desktop','Menu yang sering dipakai ada di bilah atas (ikon dan nama). Menu lain dibuka dari LAINNYA, terbagi PANTAU, KERJA, dan LAIN. Di layar kecil, PERINGKAT dan PROGRAM ikut pindah ke LAINNYA. Klik judul panel untuk membuka/menutup.'],['Cari menu','Klik ikon kaca pembesar di kanan atas atau tekan Ctrl + K, ketik nama menu, lalu Enter.'],['HP','Menu utama di bawah (Beranda, Dealer, Brand, Transaksi). Menu lain di Lainnya. Tombol PERIODE & CAKUPAN di atas mengganti bulan dan wilayah; tombol FILTER oranye menyaring isi halaman.']],
  kasus:'Pindah akun di perangkat yang sama? Keluar dulu, lalu login ulang. Data akun sebelumnya tidak dibawa.',
  faq:[['Angka tidak berubah padahal ada order baru?','Data mengikuti publish terakhir dari admin, bukan real-time.'],['Menu Tim/Analisa tidak ada?','Menu mengikuti jabatan. Sales tidak punya menu tersebut.']]},
 {id:'kamus',group:'mulai',title:'Kamus Istilah',roles:'all',glossary:true,intro:'Arti semua istilah yang muncul di DSM.'},

 {id:'b-ringkas',group:'beranda',title:'Ringkasan Pencapaian',roles:'all',
  intro:'Tab RINGKASAN: SELL THRU, indikator lain, pencapaian per brand, proyeksi, dan kontribusi brand untuk periode dan cakupan Anda.',
  baca:[['Batang SELL THRU','Bagian penuh = aktual, arsiran = proyeksi akhir bulan, garis hitam = time gone.'],['Kurang','Target dikurangi aktual.'],['Butuh / hari','Kurang dibagi sisa hari kerja. Bandingkan dengan rata-rata / hari.'],['Indikator lain','MOD punya target. NOO, SELL OUT, dan OMZET dibandingkan dengan bulan lalu di tanggal yang sama.'],['Aktual bertanggal','Contoh AKTUAL 26 DES: angka di tanggal data terakhir.'],['Kontribusi per brand','Batang = porsi brand dari total SELL THRU, garis hitam = porsi brand itu di target.']],
  warna:'ST biru, SO oranye, MOD hijau tosca, NOO ungu, Omzet cokelat. Growth hijau = naik, merah = turun dari bulan lalu.',
  aksi:[['Klik brand','Membuka rincian di bawah barisnya: rata-rata dan butuh per hari, lalu region, sub region, sales, atau dealer sesuai jabatan. Klik lagi untuk menutup.'],['Klik judul kolom','Mengurutkan tabel brand.'],['HP','Pilih SELL THRU atau MOD di atas tabel brand.']],
  kasus:'Batang aktual belum sampai garis time gone: buka tabel brand, lihat proyeksi paling rendah, lalu klik brandnya untuk mencari penyebab.',
  faq:[['Kenapa proyeksi berubah tiap publish?','Laju harian dihitung ulang dari data terbaru.'],['Kenapa tanggal SELL OUT berbeda?','SELL OUT mengikuti tanggal upload SO terakhir.']]},
 {id:'b-tren',group:'beranda',title:'Tren Harian',roles:'all',
  intro:'Grafik per hari pada periode berjalan, dibanding bulan lalu, untuk melihat ritme order.',
  baca:[['Batang','Nilai harian. Batang pudar adalah hari berjalan yang belum final.'],['Garis target','Target harian kumulatif.'],['LMTD','Pembanding bulan lalu pada tanggal yang sama.'],['Growth','MTD ÷ LMTD − 1.']],
  aksi:[['Desktop','Hover batang untuk angka harian.'],['HP','Tap batang; rincian muncul di bawah grafik. Putar ke landscape untuk layar penuh.']],
  kasus:'Bila batang minggu ini konsisten di bawah garis target, dorong order sebelum akhir bulan.',
  faq:[['Angka hari ini kecil?','Data mengikuti publish terakhir.']]},
 {id:'b-region',group:'beranda',title:'Kartu Wilayah & Tim',roles:'all',
  intro:'Perbandingan region/tim dengan persen proyeksi, aktual, dan metrik Target, Aktual, Today, LMTD, Growth.',
  baca:[['Persen proyeksi','Estimasi capaian akhir bulan wilayah tersebut.'],['Today','Aktual hari ini.'],['LMTD · Growth','Perbandingan dengan bulan lalu.']],
  warna:'Warna kartu mengikuti ambang capaian (hijau/kuning/merah). Di desktop kartu region tampil 3 per baris.',
  aksi:[['Desktop','Klik kartu untuk melihat rincian.'],['HP','Tap kartu; bagian rincian terbuka.']],
  kasus:'Cari kartu merah lebih dulu, lalu buka rinciannya untuk mencari ASM/sales yang tertinggal.',
  faq:[['Kenapa kartu hanya sedikit?','Daftar mengikuti cakupan akun.']]},

 {id:'c-daftar',group:'customer',title:'Daftar Dealer',roles:'all',
  intro:'Dealer dalam cakupan Anda beserta status order.',
  baca:[['Kode & Nama','Identitas dealer.'],['Status order','Menunjukkan dealer yang belum order pada periode.'],['Induk','Dealer induk menggabungkan outlet-outletnya.']],
  aksi:[['Desktop','Cari dengan nama/kode/wilayah, klik baris untuk detail.'],['HP','Ketik di kolom cari lalu tap kartu dealer.']],
  kasus:'Cari dealer yang belum order, lalu hubungi lewat kontak di detail dealer.',
  faq:[['Dealer tidak ketemu?','Dealer di luar cakupan akun tidak ditampilkan.']]},
 {id:'c-history',group:'customer',title:'History Dealer per Brand',roles:'all',
  intro:'Riwayat penjualan dealer per bulan dan per brand: Sell Thru, Sell Out, omzet.',
  baca:[['Band brand','Nama brand tetap di tengah area kolomnya saat tabel digeser ke kanan.'],['Kolom indikator','Setiap indikator punya warna header sendiri sebagai pembeda.']],
  aksi:[['Desktop','Geser tabel ke kanan; nama dealer tetap terlihat.'],['HP','Geser; kolom pertama menempel di kiri.']],
  kasus:'Bandingkan beberapa bulan terakhir untuk melihat apakah dealer menurun atau hanya musiman.',
  faq:[['Riwayat transaksi periode ini kosong padahal ada history?','Pada dealer induk, transaksi tercatat di kode outlet; bila kosong, laporkan ke admin.']]},

 {id:'br-capai',group:'brand',title:'Pencapaian per Brand',roles:'all',
  intro:'Target, aktual, dealer pembeli, dan kontribusi tiap brand.',
  baca:[['Kontribusi','Porsi brand terhadap total.'],['Dealer pembeli','Jumlah dealer yang membeli brand tersebut.']],
  aksi:[['Desktop','Pilih brand untuk rincian tipe dan dealer.'],['HP','Tap brand.']],
  kasus:'Pilih brand dengan capaian rendah, lalu lihat tipe mana yang menahan.',
  faq:[['Kenapa total brand beda dengan Beranda?','Cakupan atau periode yang dipilih berbeda.']]},
 {id:'br-proyeksi',group:'brand',title:'Proyeksi & Analisa Mingguan',roles:'all',
  intro:'Proyeksi Sell Thru dan perbandingan minggu ke minggu (WoW) serta bulan ke bulan (MoM).',
  baca:[['WoW','Perubahan dibanding minggu sebelumnya.'],['MoM','Perubahan dibanding bulan sebelumnya.'],['Minggu 5','Tampil “-” bila bulan tidak punya minggu ke-5.']],
  aksi:[['Desktop','Hover titik tren untuk detail.'],['HP','Tap titik.']],
  kasus:'Pakai WoW untuk menilai apakah dorongan minggu ini berhasil.',
  faq:[]},

 {id:'k-skor',group:'kpi',title:'Skor & Indikator KPI',roles:'all',
  intro:'Target, capaian, bobot indikator, dan skor akhir.',
  baca:[['Bobot','Kontribusi tiap indikator pada skor akhir.'],['Capaian','Aktual ÷ Target per indikator.'],['Dealer IDDLE','Hitungan per brand: Juli > 0, Agustus ≤ 0, September ≤ 0, Oktober > 0. Satu dealer-brand dihitung sekali. Histori ST belum lengkap ditandai menunggu; bukan nol.'],['Skor','Capaian dikalikan bobot, lalu dijumlahkan.']],
  warna:'Header tiap indikator punya warna berbeda (ST biru, SO oranye, MOD tosca, NOO ungu, Omzet cokelat).',
  aksi:[['Desktop','Buka node pohon KPI untuk rincian level di bawahnya.'],['HP','Tap baris untuk membuka.']],
  kasus:'Saat 1-on-1, bandingkan skor tiap anggota pada indikator yang sama.',
  faq:[['Cakupan KPI berbeda tiap akun?','Ya, mengikuti jabatan dan region.']]},

 {id:'a-target',group:'admin',title:'Target & Edit KPI',roles:['ADMIN','SUPER ADMIN'],
  intro:'Mengatur target bulanan per sales dan target khusus KPI.',
  baca:[['Target Bulanan per Sales','Admin › Sistem › Download & Upload Master. Template terisi; ubah PERIODE TARGET untuk menyalin ke bulan lain.'],['Target Khusus KPI','Target khusus untuk indikator KPI.'],['Clone ke region lain','Salin target/KPI seluruh region atau satu kelompok saja; tiap kelompok bisa dilewati atau ditimpa.']],
  aksi:[['Desktop','Gunakan tombol Clone di samping Simpan & publish.']],
  kasus:'Awal bulan: salin target bulan lalu ke bulan baru, lalu sesuaikan yang berubah.',
  faq:[['Apakah clone menimpa data?','Hanya bila Anda memilih Timpa; pilihan Lewati menjaga data lama.']]}
]};

// Telemarketing uses the same DSM guide renderer and role visibility.
DSM_GUIDE.groups.push({id:'telemarketing',title:'Telemarketing'});
DSM_GUIDE.glossary.push(['Penugasan dealer–brand','Pasangan dealer dan brand yang ditangani satu Telemarketing. Dealer sama dapat ditangani Telemarketing berbeda jika brand berbeda.'],['Admin PIC Telemarketing','Admin yang ditunjuk Super Admin untuk mengelola penugasan, target, dan aktual manual Telemarketing lintas region.'],['Umur FU','Hari sejak FU terakhir; jika belum pernah FU dihitung sejak mulai penugasan.'],['Refnote','Referensi atau catatan identitas order yang ikut dicetak dalam PDF.'],['Badan usaha','Nama perusahaan dan logo yang disimpan pada catatan order / PDF.'],['Target fallback','Target manual yang dipakai jika target Sales yang sesuai tidak tersedia.']);
DSM_GUIDE.topics.push(
{id:'tm-akses',group:'telemarketing',title:'Penugasan & menu Telemarketing',roles:'all',intro:'Telemarketing memiliki tim, KPI, dan peringkat terpisah dari Sales.',baca:[['Cakupan','Bisa melintasi Sales, ASM, RGM, dan region. Data operasional hanya dari dealer–brand yang ditugaskan.'],['Atasan utama','Satu RGM untuk struktur pelaporan; tidak membatasi penugasan lintas region.'],['Menu','Beranda, Dealer, Brand, Analisa, Transaksi, DOS, KPI, Peringkat, Follow Up, dan Catatan Order. Detail dealer memakai tampilan dan histori Sales yang sama.']],aksi:[['Kontak dealer','Alamat dan nomor HP dapat diajukan melalui alur perubahan kontak existing. PIC Sales dealer tidak diganti oleh Telemarketing.']],faq:[['Penugasan berubah kapan?','Akses dealer dan FU berubah langsung. Cakupan KPI mulai bulan berikutnya, kecuali penugasan pertama tanpa perpindahan dari cakupan bulan ini, atau koreksi bulan berjalan yang dinyatakan Admin. Pasangan bulan ini pada pemegang lama harus dilepas melalui koreksi sebelum dipindahkan efektif bulan ini. Histori bulan lalu tetap utuh.']]},
{id:'tm-kpi',group:'telemarketing',title:'KPI & peringkat Telemarketing',roles:'all',intro:'Aktual otomatis berasal dari transaksi resmi Sales pada dealer–brand penugasan.',baca:[['Target','Seluruh dealer Sales dapat mengikuti target Sales yang sesuai. Dealer pilihan atau campuran memakai target manual terpisah. Target Sales tidak tersedia: isi target manual / fallback.'],['Aktual manual','Indikator tertentu memakai target sekaligus aktual manual oleh Admin PIC. Nilai kosong belum final; 0 adalah nilai yang sah. Target 0 tidak diwajibkan.'],['Perhitungan','Capaian = aktual ÷ target × 100. Skor dibatasi cap; bobot indikator yang berlaku dinormalisasi di kelompok. KPI akhir = rata-rata skor kelompok yang berlaku.'],['Aturan','Indikator dapat dibatasi brand, TYPE, minimum unit per dealer–brand, serta beberapa aturan minimum yang digabung AND / OR.'],['Rincian','KPI sendiri memiliki sumber aktual dan dealer yang berkontribusi. Telemarketing lain hanya melihat indikator, bobot, capaian, dan skor bobot.']],aksi:[['Manager','Menu KPI dan Peringkat memakai tab Sales / Telemarketing. KPI pribadi Telemarketing terlihat utuh; rincian dealer tetap mengikuti kewenangan area. Aktivitas Telemarketing tersedia di menu tersendiri.']],faq:[['Order atau FU menambah aktual?','Tidak. Keduanya pegangan operasional; aktual otomatis hanya dari transaksi resmi Sales.']]},
{id:'tm-fu',group:'telemarketing',title:'Follow Up & daftar prioritas',roles:'all',intro:'Catat hasil komunikasi dan jadwal berikutnya pada setiap dealer–brand.',baca:[['Filter','Cari dealer / kode / Sales, brand, Big Region, region, dan status FU.'],['Prioritas','Belum pernah FU, lama tidak FU, jadwal lewat, FU hari ini, dan terpantau. Ambang lama tidak FU ditentukan Super Admin di profil Telemarketing.']],aksi:[['Catat FU','Isi tanggal, metode, hasil, catatan, dan tanggal FU berikutnya. Riwayat mengikuti periode yang dipilih.']],faq:[['Transaksi baru mereset umur FU?','Tidak. Umur FU dihitung dari komunikasi yang dicatat.']]},
{id:'tm-order',group:'telemarketing',title:'Catatan order & PDF',roles:'all',intro:'Order untuk pegangan Telemarketing, tanpa persetujuan Admin.',baca:[['Identitas','Pilih badan usaha, tanggal, region, refnote, dan sales person. Pembuat order ditampilkan terpisah.'],['Dealer','Cari nama / kode dari dealer penugasan, atau isi dealer baru secara manual.'],['Barang','Campurkan master dan barang baru dalam satu order; warna dapat diketik. Harga bersifat opsional.'],['PDF','Pratinjau dan unduhan memakai layout yang sama. Nama, logo, dealer, dan sales person disimpan pada snapshot order.']],aksi:[['Penjual','Default Sales PIC dealer; dapat diganti nama Telemarketing sendiri, Sales terdaftar, atau nama Sales baru yang diketik manual.'],['Simpan','Simpan draft atau order. Klik Pratinjau / PDF lalu Download PDF.']],faq:[['Badan usaha berubah, PDF lama ikut berubah?','Tidak. Order tersimpan menggunakan snapshot identitas saat disimpan.']]}
);

// Tambahan v12: ikon, ringkasan satu baris, rumus, dan contoh hitungan (dipakai tampilan Panduan di HP).
(function(){
 const D=window.DSM_GUIDE,T=id=>D.topics.find(t=>t.id===id);
 const meta={login:['🔑','Masuk, menu bawah, dan menu Lainnya'],kamus:['📖','LMTD, MTD, ST, SO, DOS, dan lainnya'],'b-ringkas':['📊','Angka utama dan cara bacanya'],'b-tren':['📈','Grafik penjualan per hari'],'b-region':['👥','Perbandingan wilayah dan tim'],'c-daftar':['🏪','Cari dan filter dealer'],'c-history':['🕘','Riwayat penjualan dealer per brand'],'br-capai':['🏷️','Target dan aktual tiap brand'],'br-proyeksi':['🔮','Perkiraan akhir bulan'],'k-skor':['🎯','Cara skor dihitung'],'a-target':['🛠️','Target dan pengaturan KPI'],'tm-akses':['📞','Penugasan dan menu Telemarketing'],'tm-kpi':['🏆','KPI dan peringkat Telemarketing'],'tm-fu':['📝','Follow up dan daftar prioritas'],'tm-order':['🧾','Catatan order dan PDF']};
 Object.keys(meta).forEach(id=>{const t=T(id);if(t){t.ik=meta[id][0];t.sub=meta[id][1];}});
 const kamusEx=[['MTD','Total dari tanggal 1 sampai hari ini. Contoh: sampai tanggal 14 total 1.200 unit.'],['LMTD','Periode yang sama bulan lalu. Contoh: tanggal 1 sampai 14 bulan lalu total 1.000 unit.'],['Growth','MTD ÷ LMTD − 1. Contoh: 1.200 ÷ 1.000 − 1 = +20%.']];
 D.glossary.forEach(g=>{const x=kamusEx.find(k=>k[0]===g[0].split(' ')[0].replace(/\W.*$/,'')||g[0].startsWith(k[0]));});
 const k=T('kamus');if(k){k.contoh='MTD 1.200 unit, LMTD 1.000 unit.\nGrowth = 1.200 ÷ 1.000 − 1 = +20%.';k.rumus='Growth = MTD ÷ LMTD − 1';}
 const set=(id,rumus,contoh,tip)=>{const t=T(id);if(!t)return;if(rumus)t.rumus=rumus;if(contoh)t.contoh=contoh;if(tip)t.tip=tip;};
 set('b-ringkas','% Capai = Aktual ÷ Target × 100%','Aktual 840 unit, target 1.000 unit, LMTD 700 unit.\n% Capai = 840 ÷ 1.000 = 84%.\nGrowth = 840 ÷ 700 − 1 = +20%.\nArtinya capaian 84% dari target dan 20% lebih tinggi dari LMTD.','Di awal bulan % Capai bisa kecil tapi Growth tinggi. Baca keduanya bersamaan.');
 set('b-region','Growth = Aktual ÷ LMTD − 1','Wilayah A: aktual Rp 480 jt, LMTD Rp 400 jt.\nGrowth = 480 ÷ 400 − 1 = +20%.','Wilayah kecil bisa punya Growth besar karena angka dasarnya kecil. Cek juga omzetnya.');
 set('br-capai','Sisa target = Target − Aktual','Brand X: target 500 unit, aktual 350 unit.\n% Capai = 350 ÷ 500 = 70%.\nSisa target = 500 − 350 = 150 unit.\nBila sisa 10 hari kerja, perlu 150 ÷ 10 = 15 unit per hari.','Lihat sisa target per hari kerja, bukan hanya persen.');
 set('br-proyeksi','Estimasi = Aktual ÷ hari berjalan × total hari periode','Hari ke-10 dari 30, aktual 300 unit, target 1.000 unit.\nEstimasi = 300 ÷ 10 × 30 = 900 unit (90% dari target).\nKurang 100 unit, perlu naik sekitar 5 unit per hari dari sekarang.','Estimasi hanya perkiraan. Akhir bulan biasanya lebih ramai.');
 set('k-skor','Skor = jumlah (Capaian × Bobot)','Indikator 1: capaian 90%, bobot 60% = 54.\nIndikator 2: capaian 100%, bobot 40% = 40.\nSkor akhir = 54 + 40 = 94.','Perhatikan indikator berbobot besar lebih dulu karena pengaruhnya paling kuat.');
 set('c-history',null,'Bulan ini ST 50 dan SO 30. Bulan lalu ST 40 dan SO 35.\nST naik 25% (50 ÷ 40 − 1). SO turun 14% (30 ÷ 35 − 1).\nST naik tapi SO turun: stok dealer bisa menumpuk.','ST jauh di atas SO beberapa bulan berturut-turut berarti stok dealer menumpuk.');
 D.groups.splice(D.groups.findIndex(g=>g.id==='kpi'),0,{id:'pantau',title:'Pantau',page:'dos'});
 D.topics.push(
 {id:'p-dos',group:'pantau',title:'DOS (Days of Stock)',roles:'all',ik:'📦',sub:'Stok cukup untuk berapa hari',intro:'Perkiraan berapa hari stok dealer bertahan dengan kecepatan jual (Sell Out) 30 hari terakhir.',baca:[['Estimasi stok','Stok dealer yang dihitung dari data Sell Thru dan Sell Out.'],['SO 30 hari','Sell Out 30 hari kalender terakhir.'],['Rata-rata per hari','SO 30 hari dibagi 30.'],['Kolom ST & SO','Di tabel RINCIAN DEALER × BRAND (desktop) pilih BULAN BERJALAN (tanggal 1 sampai data terakhir, judulnya mis. ST DES) atau DARI AWAL (sejak 1 Des 2025, judulnya ST TOTAL). Estimasi stok dan DOS tidak berubah, jadi ST dikurangi SO bulan berjalan memang tidak sama dengan estimasi stok. Pilihan yang sama ada di EXPORT EXCEL DOS.'],['Basis DOS','Pilih DOS Bulan Berjalan (SO tanggal 1 sampai data terakhir) atau DOS N Hari Terakhir (3–90 hari, default 30) lewat tombol di atas tabel. Pilihan tersimpan per akun di perangkat itu dan tidak mengubah poin KPI siapa pun.'],['Batas','Default: kurang dari 7 hari = menipis, lebih dari 45 hari = stok tinggi. Batas bisa berbeda per region sesuai aturan Admin.']],rumus:'DOS = Estimasi stok ÷ (SO 30 hari ÷ 30)',contoh:'Dealer A, type X: stok 24 unit, SO 30 hari = 60 unit.\nRata-rata per hari = 60 ÷ 30 = 2 unit.\nDOS = 24 ÷ 2 = 12 hari, status CUKUP.\nBila stok tinggal 10: DOS = 5 hari, status MENIPIS.',status:[['MENIPIS','DOS di bawah batas minimum'],['HABIS','Stok 0 tetapi masih ada Sell Out'],['STOK TINGGI','DOS di atas batas maksimum'],['CUKUP','DOS di antara batas minimum dan maksimum'],['BELUM BERGERAK','Ada stok, Sell Out 30 hari = 0'],['TIDAK AKTIF','Stok 0 dan Sell Out 0'],['PERLU CEK DATA','Data ST/SO belum lengkap, jadi tidak dihitung']],warna:'Merah: menipis atau habis. Oranye: stok tinggi. Hijau: cukup. Abu-abu: belum bergerak, tidak aktif, atau perlu cek data.',aksi:[['HP','Pindah antar kelompok kolom lewat chip di atas tabel. Tap baris untuk rincian.']],tip:'Bila banner "ST belum lengkap" muncul, angka DOS wilayah itu belum bisa dipercaya penuh.',kasus:'Cari baris MENIPIS lebih dulu, lalu hubungi dealer atau tim sebelum stok habis.'},
 {id:'c-histst',group:'customer',title:'Histori ST/SO Dealer',roles:'all',ik:'📉',sub:'Riwayat ST dan SO di detail dealer',intro:'Di detail dealer, tab Histori ST/SO membandingkan Sell Thru (masuk) dan Sell Out (keluar) tiap bulan.',baca:[['Brand','Hanya brand yang pernah order yang tampil, plus pilihan Semua.'],['Periode','Pilih 6, 12, atau 24 bulan.'],['Garis','Biru: Sell Thru. Oranye: Sell Out.'],['Panah','▲ naik dan ▼ turun dibanding bulan sebelumnya.']],contoh:'Bulan ini ST 50 dan SO 30. Bulan lalu ST 40 dan SO 35.\nST naik 25% (50 ÷ 40 − 1). SO turun 14% (30 ÷ 35 − 1).',tip:'ST di atas SO terus-menerus berarti stok dealer menumpuk.',aksi:[['HP','Tap baris bulan untuk rincian.']]},
 {id:'br-pola',group:'brand',title:'Pola Hari Penjualan',roles:'all',ik:'📅',sub:'Hari mana paling ramai',intro:'Rata-rata unit per hari kerja, dipisah per hari dalam seminggu.',baca:[['Warna','Makin pekat berarti makin ramai.'],['Unit per hari','Tampilan awal. Brand kecil lebih mudah dibaca dalam unit daripada persen.']],contoh:'Rata-rata semua hari kerja brand Motopad: 4 unit.\nRata-rata hari Senin: 6 unit.\nSelisih = 6 − 4 = +2 unit, jadi Senin lebih ramai 2 unit dari rata-rata.',aksi:[['HP','Tap sel untuk melihat unit hari itu, rata-rata semua hari kerja, dan selisihnya.']],tip:'Persen bisa menyesatkan untuk brand yang penjualannya sedikit.'},
 {id:'br-tumbuh',group:'brand',title:'Pertumbuhan per Type per Sales',roles:'all',ik:'📊',sub:'Type dan sales yang naik atau turun',intro:'Membandingkan penjualan MTD dengan LMTD per type atau per sales.',baca:[['Penggerak angka','3 type atau sales yang paling menaikkan dan paling menurunkan total, berdasarkan selisih unit.'],['Batang tipis','Panjang MTD dan LMTD tiap type.'],['Abu-abu','LMTD di bawah 20 unit dianggap volume kecil, persennya kurang bermakna.']],rumus:'Selisih unit = MTD − LMTD',contoh:'Type X: MTD 60 unit, LMTD 40 unit.\nSelisih = 60 − 40 = +20 unit.\nGrowth = 60 ÷ 40 − 1 = +50%.',aksi:[['HP','Tap type untuk melihat sales yang naik atau turun terbesar.']],tip:'Urutkan menurut selisih unit, bukan persen, supaya yang volumenya kecil tidak menyesatkan.'},
 {id:'m-pasang',group:'mulai',title:'Pasang DSM di HP',roles:'all',ik:'📲',sub:'Seperti aplikasi, tanpa Play Store',intro:'DSM bisa dipasang ke layar utama supaya dibuka seperti aplikasi.',langkah:{Android:['Buka DSM di Chrome.','Tap menu ⋮ di kanan atas.','Pilih Instal dan buat Pintasan atau Tambahkan ke layar utama.','Tap Pasang. Ikon DSM muncul di layar utama.'],iPhone:['Buka DSM di Safari, bukan Chrome.','Tap tombol Bagikan (kotak dengan panah ke atas).','Pilih Tambah ke Layar Utama, lalu Tambah.','Buka DSM dari ikon di layar utama.']},tip:'Di iPhone, pemasangan ke Layar Utama wajib bila ingin menerima notifikasi (iOS 16.4 ke atas).'},
 {id:'m-notif',group:'mulai',title:'Notifikasi',roles:'all',ik:'🔔',sub:'Data baru dan insight harian',intro:'DSM bisa mengirim notifikasi saat data baru masuk dan satu insight penting per hari. Fitur ini aktif setelah dinyalakan Admin.',langkah:{Android:['Buka Lainnya, kemudian pilih Kontrol Situs lalu di bagian Izin Notifikasi.','Tap Aktifkan, lalu pilih Izinkan.','Pilih jenis notifikasi dan jam tenang.'],iPhone:['Pasang DSM ke Layar Utama lebih dulu.','Buka DSM dari ikon di layar utama.','Buka Lainnya, lalu Pengaturan notifikasi, tap Aktifkan, lalu Izinkan.']},tip:'Notifikasi hanya berisi data sesuai wilayah dan akses akun Anda.'},
 {id:'k-khusus',group:'kpi',title:'KPI Khusus',roles:'all',ik:'⭐',sub:'Susunan KPI yang diatur khusus untuk Anda',intro:'Sebagian sales atau ASM punya susunan KPI sendiri. Indikatornya bisa ST, SO, MOD (DA), dan DOS. Bila Anda punya, kelompok bernama KPI KHUSUS muncul di halaman KPI dan kartu DOS Dealer · KPI Khusus muncul di menu DOS.',baca:[['Kelompok KPI KHUSUS','Menggantikan satu kelompok KPI regional, atau ditambahkan sebagai kelompok baru. Bila ditambahkan, KPI akhir adalah rata-rata semua kelompok.'],['ST, SO, DA','Skor = capaian ÷ target, maksimal 120 per indikator, dikali bobot.'],['DOS','Bobot DOS adalah jatah poin. Nilainya dari tabel "hari DOS → poin" dan langsung dijumlahkan, tidak dikali capaian.'],['Basis DOS/SO','Bulan berjalan, atau N hari terakhir (3–90). Diatur Admin per indikator.'],['Indikator tanpa target','Tidak dihitung, bobotnya dibagi ulang ke indikator lain.']],rumus:'Skor kelompok = (Σ capaian × bobot ST/SO/DA) × bagian non-DOS + Σ poin DOS (minimal 0)',contoh:'ST ITEL bobot 40% capaian 90%, SO ITEL bobot 40% capaian 120%, DOS bobot 10% dapat +10 poin.\nRata-rata tertimbang ST+SO = (90×40 + 120×40) ÷ 80 = 105.\nBagian non-DOS = 80% jadi 105 × 0,8 = 84.\nSkor = 84 + 10 = 94.',aksi:[['HP','Tap kartu DOS Dealer · KPI Khusus untuk melihat dealer per jenjang tim.'],['Desktop','Klik jumlah dealer untuk melihat daftar dealer yang masuk hitungan.']],tip:'DOS tinggi ribuan hari biasanya karena SO terlalu kecil. Tanda ⚠ SO terlalu kecil muncul di dealer itu.',faq:[['Poin DOS saya minus?','DOS masuk tier minus (misalnya di atas 90 hari) atau ada stok tanpa SO. Geser stok atau dorong SO.'],['Kenapa target SO kosong?','Target SO diisi Admin. Selama kosong, SO tidak dihitung dan bobotnya dibagi ulang.']]},
 {id:'a-kpikhusus',group:'admin',title:'KPI Khusus (Admin)',roles:['ADMIN','SUPER ADMIN'],ik:'🧩',sub:'Atur susunan KPI per orang',intro:'Admin › KPI & Target › Atur KPI › tab KHUSUS. Satu panel dengan empat tab, tanpa popup.',langkah:{'Daftar Orang':['Cari orang, filter jabatan, lalu klik Atur atau Ubah.','Kolom Jumlah Dealer bisa diklik untuk melihat daftar dealernya.','Salin dari Bulan Lalu untuk menyalin susunan bulan sebelumnya.'],'Editor KPI Khusus':['Centang Gantikan kelompok KPI regional bila ingin mengganti satu kelompok. Tanpa centang, kelompok ditambahkan.','Tambah indikator ST, SO, DA, atau DOS. Total bobot harus 100% dan minimal satu ST, SO, atau DA.','SO dan DOS bisa difilter grade dealer. ST dan DA tanpa filter grade.','DA punya aturan seperti KPI reguler: DA Biasa, DAQ (TYPE wajib), DA IOT (per promotor).','Pilih basis SO/DOS: Bulan berjalan atau N hari terakhir.','Klik Pratinjau, lalu Simpan. Setelah tersimpan bisa disalin ke sales atau ASM lain dengan jabatan sama.'],'Aturan Poin DOS':['Isi tabel Dari (hari) dan Poin. Sampai (hari) dihitung otomatis dari baris berikutnya.','Stok 0 dan Ada stok tanpa SO punya baris sendiri.','Tiap indikator DOS memakai aturan default atau Atur sendiri.'],'Target SO':['Hanya orang yang punya indikator SO.','Isi per baris atau centang beberapa baris lalu Terapkan.','Target ASM otomatis dari jumlah target sales di timnya.']},tip:'Target ST dan DA tetap diisi di Edit Target (kolom ST/DA reguler atau kolom KHUSUS untuk DA non-biasa). Hanya target SO yang diisi di tab Target SO.'},
 {id:'m-notif-kirim',group:'mulai',title:'Kirim Notifikasi ke Tim',roles:'all',ik:'📣',sub:'Pesan khusus ke tim Anda',intro:'Jabatan yang punya bawahan (ASM, RGM, Admin, dan lainnya) bisa mengirim notifikasi ke tim dalam cakupannya. Buka menu Lainnya › Perangkat, lalu panel Notifikasi Khusus. Sales tidak punya sasaran sehingga panelnya tidak muncul.',langkah:{'Kirim':['Pilih sasaran: Semua tim saya, Per role, Per region, atau Orang tertentu. Jumlah penerima tampil di bawahnya.','Isi judul (maks. 60 karakter) dan isi pesan (maks. 160 karakter).','Tambah gambar bila perlu. Gambar otomatis dikecilkan.','Pilih halaman yang dibuka saat notifikasi diketuk.','Pilih Sekarang atau Jadwalkan, lalu tekan Kirim. Gunakan Kirim tes ke saya untuk melihat hasilnya lebih dulu.'],'Riwayat':['Tab Riwayat menampilkan jumlah terkirim dan jumlah yang membuka. Pesan terjadwal bisa dibatalkan sebelum waktunya.']},baca:[['Penerima','Hanya orang yang sudah mengaktifkan notifikasi di perangkatnya yang menerima. Yang belum aktif ditandai tidak menerima.'],['Jam tenang','Pesan mengikuti jam tenang pengguna. Tanda Penting (khusus Admin dan RGM) menembus jam tenang.'],['Gambar','Tampil besar di Android/Chrome. iPhone hanya menampilkan judul dan isi.']],tip:'Kirim sedikit tapi jelas. Satu pesan per hari per tim sudah cukup supaya tidak diabaikan.'},
 {id:'a-notif',group:'admin',title:'Notifikasi Otomatis (Admin)',roles:['ADMIN','SUPER ADMIN'],ik:'🤖',sub:'Aturan otomatis dan pengatur jadwal',intro:'Admin › Master & KPI (dan halaman Perangkat) › Notifikasi Khusus › tab Aturan Otomatis.',baca:[['DOS menipis / habis','Tiap hari pada jam yang diatur. Ke Sales pemilik dealer dan ASM-nya.'],['Pengingat KPI mingguan','Tiap Senin. Ke semua Sales dan ASM.'],['Target SO belum diisi','Tanggal 3 tiap bulan. Ke ASM yang timnya punya indikator SO tanpa target.'],['Data baru masuk','Seketika setelah publikasi data selesai. Ke Admin.']],langkah:{'Syarat server':['Aktifkan DSM_PUSH_ON di config.php dan pasang library web-push (composer require minishlink/web-push).','Pasang cron tiap 5 menit: */5 * * * * php /path/ke/dsm/notif_cli.php','Tanpa cron, pesan terjadwal dan aturan otomatis (kecuali Data baru masuk) tidak berjalan. Tab Aturan Otomatis menampilkan status cron.']},tip:'Aturan baru mati secara default. Nyalakan satu per satu setelah mencoba Kirim tes.'}
 );
})();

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
 ["MOD (DA)","Monthly Ordering Dealer, dulu Dealer Aktif: dealer yang order minimal 2 unit di brand itu."],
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
 baca:[["Kartu kategori","Jumlah dealer × brand per kategori dan persennya. Klik kartu = filter daftar."],["STATUS 1 [BULAN]","Status terkunci di tanggal 1."],["STATUS BULAN INI","Status dengan rumus sama, jendela sudah memasukkan bulan berjalan."],["Tabel per brand","Jumlah dealer per kategori untuk tiap brand."],["Tombol level di atas tabel","Ganti tabel dari BRAND ke per Sales, ASM, RGM, atau wilayah. Atasan ikut tampil di sebelah nama. Klik satu baris: Daftar Dealer hanya menampilkan dealer orang itu (LEPAS FILTER untuk kembali)."],["Tab STATUS DEALER","Jumlah dealer per status (ACTIVE, PASSIVE, IDLE, INACTIVE, PROSPECT) yang dikunci tanggal 1, per level dan per brand. Angkanya tidak berubah selama bulan berjalan. Sales nonaktif tidak muncul sebagai baris, tetapi dealernya tetap masuk total atasannya."]],
 aksi:[["Filter","Brand, Status awal, Status bulan ini, Status bulan berjalan, Region s/d Sales."],["DOWNLOAD STATUS","File Excel: RINGKASAN, MATRIX (Region · Sub Region · ASM), DEALER."],["HP","Ketuk kartu dealer untuk rincian, WA, dan buka detail dealer. Di bawah 4 kartu angka ada pilihan PER KATEGORI / PER LEVEL / STATUS DEALER; ketuk baris di tabel level untuk melihat daftar dealernya."]],
 kasus:"Fokuskan kunjungan ke BELUM ORDER yang status awalnya ACTIVE: mereka paling mudah dijaga sebelum turun status.",
 faq:[["Dealer tutup ikut dihitung?","Tidak. Dealer yang ditandai tutup tidak masuk BELUM ORDER."],["Apa hubungannya dengan KPI?","Empat kategori bisa dipasang sebagai indikator KPI Dealer Recovery / Reactivation / Activation / Retention."]]},
{id:"an-prioritas",group:"analisa",title:"Prioritas Hubungi",roles:["SALES","ASM","RGM","ADMIN","SUPER ADMIN"],tag:NEW,sub:"Dealer yang paling perlu dihubungi",intro:"Daftar dealer berisiko (belum order, IDLE, PASSIVE, turun) diurutkan dari nilai terbesar, supaya waktu telepon/kunjungan dipakai untuk dealer paling berdampak.",
 baca:[["Urutan","Dealer dengan omzet historis terbesar yang belum order di atas."],["Status","Status dealer saat ini sebagai alasan masuk daftar."]],aksi:[["Klik dealer","Buka detail dealer: kontak, histori, catat order."]],kasus:"Mulai hari dengan 10 teratas yang belum order bulan ini."},
{id:"an-noo",group:"analisa",title:"Dealer Baru",roles:["SALES","ASM","RGM","ADMIN","SUPER ADMIN"],tag:NEW,sub:"Dealer baru & order lagi",intro:"Jumlah dealer baru per bulan dan berapa persen yang order lagi di bulan-bulan berikutnya.",
 baca:[["Tabel per bulan","Baris = bulan jadi dealer baru, kolom = bulan ke-1/2/3 setelahnya. Angka = % yang masih order."],["Kategori","Dealer baru · Order lagi · Sell Thru ≥2 · Ambil ≥2 brand."]],warna:"Hijau makin tua = makin banyak yang order lagi. Garis putus-putus = bulan berjalan (belum penuh).",
 aksi:[["Klik kategori","Daftar dealer di bawahnya langsung berubah."],["Ketuk kartu dealer","Rincian: tanggal NOO, unit per brand, sales."]]},
{id:"p-heatmap",group:"pantau",title:"Heatmap Pencapaian",roles:["ASM","RGM","ADMIN","SUPER ADMIN"],tag:NEW,sub:"Area × brand dalam satu layar",intro:"Pencapaian tiap sub region (atau ASM) per brand dalam bentuk warna, untuk melihat titik lemah dengan cepat.",
 baca:[["Toggle","SELL THRU / MOD / NOO, dan PROYEKSI / AKTUAL."],["LEVEL","AREA (per sub region) atau ASM."],["TOTAL REGION","Selalu sama dengan jumlah semua baris di bawahnya."],["SALES LUAR AREA","Penjualan ke dealer region ini yang tidak masuk baris sub region mana pun, tanpa target. Klik untuk melihat penjual & dealernya."]],
 warna:"<50% merah tua · 50–79% merah muda · 80–99% kuning · 100–109% hijau muda · ≥110% hijau.",
 faq:[["Penjualan yang sudah dialihkan ke sales region ini kok tidak di SALES LUAR AREA?","Benar, karena sudah masuk baris sub region sales penerima kredit."]]},
{id:"k-indikator",group:"kpi",title:"Indikator KPI baru",roles:"all",tag:NEW,sub:"MOD, Recovery, Reactivation, Activation, Retention",intro:"Indikator tambahan yang bisa dipasang Admin per brand. Target berupa jumlah dealer.",
 status:[["MOD (ST min N)","Pilihan metrik MOD di Atur KPI: dealer dengan ST minimal N unit (default 2) di brand itu. Hitungannya sama dengan MOD biasa (dulu Dealer Aktif) berbatas minimal 2 unit."],["Dealer Recovery","Dealer PROSPECT/INACTIVE per tgl 1 yang order bulan ini"],["Dealer Reactivation","Dealer IDLE per tgl 1 yang order bulan ini"],["Dealer Activation","Dealer PASSIVE per tgl 1 yang order bulan ini"],["Dealer Retention","Dealer ACTIVE per tgl 1 yang order bulan ini"]],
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
 baca:[["BADAN USAHA","Badan usaha di file ST. Bisa difilter lewat dropdown Semua badan usaha, digabung dengan Semua brand dan tanggal."],["SALES DI FILE ST","Nama sales di file upload."],["SALES MAINTAIN","Pemegang dealer untuk brand itu, di tanggal transaksi. Satu dealer bisa dipegang dua Sales bila brand-nya beda. Belum tercatat = tidak ada pemegang yang tersimpan untuk tanggal itu."],["SALES EFEKTIF","Sales yang menerima kredit sekarang. Label di bawah nama menunjukkan asalnya: IKUT FILE ST, IKUT MAINTAIN, SAMA SEMUA, atau HASIL KOREKSI."],["KETERANGAN","Dialihkan melalui transfer · Sales ST berbeda · Koreksi khusus · Kredit tetap ke penjual · MENUNGGU DIPROSES (koreksi tersimpan, angka di menu lain menyusul)."]],
 aksi:[["Kolom cari","Mencari di semua kolom: dokumen, no. referensi, badan usaha, dealer, sub region, brand, SKU, Sales, omzet (4600000 atau 4.600.000), tanggal (22 Des), unit (tulis 5 unit), dan keterangan."],["JADIKAN SALES DI FILE ST","Kredit ke nama di file ST. Tombol menyebut nama tujuan dan jumlah transaksi yang berubah."],["JADIKAN SALES MAINTAIN","Kredit ke pemegang dealer untuk brand itu. Tombol terkunci bila tidak ada yang berubah."],["Riwayat & cabut","Setiap koreksi tercatat dan bisa dicabut."],["Upload ulang ST","Koreksi terpasang lagi otomatis, juga bila ID_BARIS-nya berubah. Bila unit, omzet, tanggal, atau SKU barisnya berubah, koreksi lepas dan muncul di baris kuning di atas."],["KOREKSI LEPAS","Koreksi yang transaksinya tidak ditemukan lagi, jadi tidak diterapkan. LIHAT membuka daftarnya, CARI mencari dokumennya, CABUT TERPILIH mencabut banyak sekaligus (angka tidak berubah), SEMBUNYIKAN menutup barisnya di perangkat ini sampai ada koreksi lain yang lepas."]],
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

/* 2026-12-02 topik Informasi (halaman dirapikan + sub region penerima) */
(function(){const G=window.DSM_GUIDE;if(!G)return;const t={id:"m-info",group:"mulai",title:"Informasi & Dokumen",roles:"all",tag:"BARU",ik:"📢",sub:"Surat edaran, foto, dokumen",
 intro:"Menu Informasi berisi surat edaran, foto, dan dokumen untuk wilayah dan jabatan kamu. Yang tampil hanya informasi yang memang ditujukan ke kamu.",
 baca:[["Baris atas","Cari judul/isi, pilih wilayah, tekan CARI. Jumlah informasi ada di kanan."],["Daftar","Tabel TANGGAL · JUDUL · WILAYAH (+ sub region) · ROLE · LAMPIRAN · PENULIS."],["UNDUH","Unduh lampiran lewat aplikasi sesuai hak akses."]],
 langkah:{"Publikasikan (Super Admin & RGM)":["Tekan + PUBLIKASIKAN INFORMASI.","Isi Judul, Isi informasi, dan lampiran (opsional, maks 5 MB: PDF, JPG, PNG, Word, Excel).","Pilih wilayah penerima (RGM otomatis wilayahnya sendiri).","Pilih sub region bila perlu. Kosong = semua sub region.","Pilih role. Kosong = semua role (RGM: Sales & ASM).","Cek ringkasan \"Akan dikirim ke …\", lalu PUBLIKASIKAN."]},
 status:[["Sub region dipilih","Sales/ASM hanya menerima bila sub region-nya cocok. RGM wilayah itu dan jabatan di atasnya tetap menerima."],["RGM","Hanya bisa mengirim ke wilayahnya sendiri dan hanya ke Sales & ASM."],["ARSIPKAN","Informasi disembunyikan dari penerima, bisa diterbitkan kembali."]],
 faq:[["Informasi tidak muncul?","Cek wilayah, sub region, dan role tujuan. Ketiganya harus cocok dengan akun kamu."]]};
 const i=G.topics.findIndex(x=>x.id===t.id);if(i>=0)G.topics[i]=t;else G.topics.push(t);})();

/* 2026-12-03 Panduan: tab Beranda, Target SO per dealer, poin DOS di KPI Khusus */
(function(){const G=window.DSM_GUIDE;if(!G)return;
const put=t=>{const i=G.topics.findIndex(x=>x.id===t.id);if(i>=0)G.topics[i]=t;else{const j=G.topics.findIndex(x=>x.id==="b-region");if(j>=0&&t.group==="beranda")G.topics.splice(j+1,0,t);else G.topics.push(t);}};
put({id:"b-tab",group:"beranda",title:"Tab di Beranda",roles:"all",tag:"BARU",ik:"🗂️",sub:"Isi tiap tab: Ringkasan, Wilayah, Tren, Tim & KPI, Aksi",
 intro:"Beranda dibagi beberapa tab supaya tidak panjang. Tiap bagian punya tempat tetap. Tab WILAYAH hanya ada untuk ASM, RGM, dan Nasional (tidak untuk Sales).",
 baca:[["RINGKASAN","Angka utama bulan ini, kartu brand, Dealer saya (khusus Sales), dan Ringkasan analisa."],["WILAYAH","Perbandingan region dan sub region. Tidak tampil untuk Sales."],["TREN","Tren bulanan SELL THRU, rata-rata harian Sen–Sab, dan kalender transaksi."],["TIM & KPI","Status KPI (skor dan tiap indikator) dan posisi kamu di tim."],["AKSI","Prioritas tindakan, komitmen mingguan, dan tab DEALER."],["Dealer perlu dikunjungi","Ada di AKSI › DEALER. Sales melihat dealernya sendiri (maksimal 15). ASM melihat 2 dealer per sales."]],
 aksi:[["HP","Geser atau tap nama tab di bawah banner. Pilihan tab terakhir diingat."],["Desktop","Klik nama tab. Tab KOMITMEN muncul terpisah di desktop."]],
 kasus:"ASM mau menentukan kunjungan: buka AKSI › DEALER, lihat 2 dealer teratas tiap sales, lalu hubungi lewat tombol WhatsApp atau cek Riwayat order.",
 faq:[["Kenapa tab WILAYAH tidak ada?","Tab itu khusus ASM ke atas. Sales melihat dealer dan brand miliknya di RINGKASAN dan AKSI."],["Status KPI pindah ke mana?","Ke tab TIM & KPI."]]});
put({id:"a-targetso",group:"admin",title:"Target SO per Dealer (Admin)",roles:["ADMIN","SUPER ADMIN"],tag:"BARU",ik:"🎯",sub:"Unggah target sell out per dealer dan brand",
 intro:"Menu LAINNYA › TARGET SO. Target SO disimpan per dealer, brand, dan periode, lalu dipakai untuk skor SO di KPI Khusus.",
 langkah:{"Unggah target":["Tekan DOWNLOAD TEMPLATE lalu isi KODE CUSTOMER, BRAND, PERIODE (YYYY-MM), dan TARGET SO.","Pilih file di UNGGAH TARGET DARI EXCEL. Hasil tinjauan muncul: BARU, UPDATE, SAMA (DILEWATI), DITOLAK.","Baris ditolak bisa diunduh lewat DOWNLOAD DITOLAK beserta alasannya, perbaiki lalu unggah ulang.","Isi alasan perubahan lalu simpan."]},
 baca:[["Periode","Admin: bulan berjalan sampai 12 bulan ke depan. Super Admin: boleh juga sampai 12 bulan ke belakang."],["Periode dikunci","Selalu ditolak. Minta Super Admin membuka periodenya."],["Cakupan","Admin hanya bisa mengisi dealer di wilayahnya."],["Dampak","Skor KPI bulan lalu yang memakai target dealer ikut berubah setelah diunggah dan dipublikasikan."]],
 faq:[["Muncul 'Periode sudah lewat'?","Target bulan lalu hanya bisa diunggah Super Admin."],["Target tersimpan di mana?","Di bagian TARGET TERSIMPAN, filter dengan periode, brand, sub region, atau cari nama."]]});
const kk=G.topics.find(t=>t.id==="k-khusus");if(kk){kk.tag="DIPERBARUI";const d=(kk.baca||[]).find(x=>x[0]==="DOS");if(d)d[1]=d[1]+" Di tabel KPI Khusus kolom POIN DOS menampilkan poin itu apa adanya (mis. 10 atau −5), bukan dikali bobot. TOTAL TIM DOS memakai rata-rata hari dan rata-rata poin.";}
})();

/* 2026-12-05 Generator Sell Thru */
(function(){
const G=window.DSM_GUIDE;if(!G||G.topics.some(t=>t.id==='a-generator'))return;
G.topics.push({id:'a-generator',group:'admin',title:'Generator Sell Thru',roles:['ADMIN','SUPER ADMIN'],ik:'⚙️',sub:'Raw penjualan jadi file ST siap upload',tag:'BARU',
 intro:'Admin › Data Harian › Generator Sell Thru › BUKA GENERATOR. Raw data diproses di perangkat Anda; master dealer, produk, dan brand diambil dari database DSM.',
 langkah:{
  'Sekali di awal':['Ketuk Sales person → NIK, lalu UPLOAD file Excel berisi kolom SALES PERSON dan NIK SALES.','Periksa pratinjau, terutama daftar yang akan ikut pemegang (cek salah ketik NIK), lalu SIMPAN.','Punya setelan dari generator lama: SETELAN › IMPORT SETELAN LAMA.'],
  'Harian':['Raw Data: pilih satu atau beberapa file export penjualan (.xlsb / .xlsx).','Filter: cek daftar Dibuang. Tekan Simpan setelan hanya bila pilihan itu ingin jadi bawaan.','Jalankan screening.','Kerjakan daftar tugas: Lengkapi master, Rapikan wilayah dealer, Muat ulang master, Beda pemegang, Sales luar area, Transfer dealer.','Kirim ST: baca kotak YANG AKAN TERUPLOAD, lalu KIRIM KE PRATINJAU ST.','Di Upload Regional cek ceklisnya, tekan PERIKSA FILE, cocokkan total, baru publikasikan.']},
 baca:[
  ['Sales tidak ada di daftar','Barisnya ditolak. Tambahkan dulu di Sales person → NIK.'],
  ['Sales ada di daftar, NIK terdaftar di DSM','Penjualan masuk ke sales tersebut.'],
  ['Sales external atau NIK kosong','Penjualan masuk ke pemegang dealer.'],
  ['SALES PERSON di raw kosong atau "-"','Penjualan masuk ke pemegang dealer.'],
  ['Kolom NAMA SALES di file hasil','Hanya untuk dibaca di Excel. Tidak perlu dihapus; DSM tetap memakai NIK SALES.'],
  ['REGION & SUB REGION dealer baru','Otomatis mengikuti Sales pada NIK SALES, bukan dari raw atau isi file.'],
  ['LOLOS / PERLU DILIHAT / DITOLAK','Lolos masuk file. Perlu dilihat tetap masuk file tetapi janggal. Ditolak tidak masuk file.'],
  ['Tersimpan di server','Setelan, filter bawaan, pilihan Beda Pemegang, dan daftar Sales person dipakai bersama semua Admin. Centang tugas dan pembanding screening sebelumnya hanya di perangkat ini.']],
 faq:[
  ['Apakah data DSM langsung berubah saat KIRIM?','Tidak. File hanya diisikan ke form Upload Regional. Data berubah setelah Anda memeriksa dan memublikasikannya.'],
  ['Muncul "Setelan sudah diubah Admin lain"?','Tekan Muat ulang master, lalu ulangi perubahan Anda.'],
  ['Rapikan wilayah dealer ditolak?','Untuk dealer di luar wewenang Anda hanya REGION dan SUB REGION yang boleh berubah, dan nilainya harus resmi. Isi ID_DEALER bila satu kode induk punya beberapa toko.'],
  ['Bolehkah menambah dealer baru di wilayah lain?','Boleh. Semua Admin bisa menambah dealer baru di wilayah mana pun lewat Admin › Dealer › Data Dealer.']]});
})();

/* 2026-12-05 Popup di dalam aplikasi */
(function(){
const G=window.DSM_GUIDE;if(!G)return;const t=G.topics.find(x=>x.id==='m-notif-kirim');if(!t||(t.langkah||{}).Popup)return;
t.tag='DIPERBARUI';
t.langkah=Object.assign({'Popup':['Centang TAMPILKAN SEBAGAI POPUP (bawaan sudah tercentang). Isi pesan boleh sampai 500 karakter.','Isi tanggal berakhir popup (maksimal 90 hari).','Centang KIRIM NOTIFIKASI HP JUGA hanya bila notifikasi HP sudah aktif.','Di tab Riwayat, tekan SUDAH BACA untuk melihat siapa yang sudah dan belum membaca, atau HENTIKAN POPUP.']},t.langkah);
t.baca=[['Popup','Muncul saat penerima membuka DSM, di browser maupun aplikasi terpasang, tanpa izin notifikasi. Tetap muncul sampai diklik SUDAH BACA, tanggal berakhir lewat, atau dihentikan pengirim.'],['Sudah baca','Artinya tombol SUDAH BACA sudah ditekan.']].concat(t.baca||[]);
})();

/* 2026-12-08 Cek Region Dealer */
(function(){
const G=window.DSM_GUIDE;if(!G||G.topics.some(t=>t.id==='a-cek-region'))return;
G.topics.push({id:'a-cek-region',group:'admin',title:'Cek Region Dealer',roles:['ADMIN','SUPER ADMIN'],ik:'🧭',sub:'Temukan dealer yang region-nya tidak sejalan',tag:'BARU',
 intro:'Admin › Dealer › Region Dealer › PERLU DICEK. Menampilkan dealer yang region master, region default, atau region sales-nya tidak sejalan. Menu ini hanya menampilkan; data tidak berubah sampai Super Admin memperbaikinya.',
 langkah:{
  'Memeriksa':['Buka Admin › Dealer › Region Dealer › PERLU DICEK. Daftar langsung terisi.','Baris merah artinya hampir pasti perlu tindakan. Baris kuning hanya dugaan.','Persempit dengan kolom cari, filter Region, Sub Region, atau tombol jenis masalah.','EXPORT mengunduh daftar sesuai filter yang sedang dipakai.'],
  'Memperbaiki (Super Admin)':['Tekan PERBAIKI pada baris merah. Baca kotak Masalah dan pilihan yang diberi tanda DISARANKAN.','Pilihan Tambah wilayah tambahan: isi tanggal berlaku dan alasan (minimal 5 karakter), lalu SIMPAN. Baris hilang dari daftar bila sudah sejalan.','Pilihan lain (koreksi region, ubah REGION master, ganti sales) membuka form dealer. Simpan dari form itu; sistem menampilkan dampaknya dulu.','Untuk baris kuning tekan BUKA DEALER, cek dulu, dan jangan diubah kalau datanya memang benar.']},
 baca:[
  ['Region master','Kolom REGION pada master dealer.'],
  ['Region default','Region yang dipakai untuk menghitung dealer ini. Urutannya: koreksi region yang pernah disimpan, lalu routing dealer, lalu wilayah sales pemegangnya. Jadi region default ikut sales, bukan ikut lokasi dealer.'],
  ['Region sales','Wilayah utama sales ditambah wilayah tambahan yang sedang berlaku.'],
  ['Master ≠ default (merah)','REGION di master berbeda dari region default. Saran: samakan ke region yang dianggap benar (dari kota dan master).'],
  ['Default di luar region sales (merah)','Region default dealer tidak termasuk wilayah sales pemegangnya. Saran: tambah wilayah tambahan ke sales, atau ganti sales.'],
  ['Dugaan kota (kuning)','SUB REGION dealer berbeda dari mayoritas dealer lain di kota yang sama (kota minimal 4 dealer dan 80% sepakat). Ini tebakan dari data, bukan kepastian.'],
  ['Yang tidak ikut dicek','Dealer yang sudah ditandai tutup.']],
 kasus:'Dealer di Banjarmasin tercatat default Sulawesi Selatan karena sales pemegangnya memegang Sulawesi Selatan. Setelah region dealer dikoreksi ke Kalimantan, dealer ini muncul merah (default di luar region sales). Pilih Tambah wilayah tambahan Kalimantan bila sales yang sama tetap memegangnya, atau ganti sales.',
 faq:[
  ['Siapa yang bisa melihat dan memperbaiki?','Admin dan Super Admin bisa melihat semua dealer untuk saling mengecek. Tombol PERBAIKI hanya aktif untuk Super Admin.'],
  ['Apakah menu ini mengubah data sendiri?','Tidak. Hanya pilihan Tambah wilayah tambahan yang disimpan langsung dari sini, dan itu atas keputusan Super Admin. Pilihan lain dikerjakan di form dealer.'],
  ['Baris tidak hilang setelah diperbaiki?','Tekan MUAT ULANG. Koreksi region di form dealer diproses di server dan butuh beberapa menit.'],
  ['Apa bedanya dengan Validasi region dealer?','Validasi lama hanya membandingkan region default dengan wilayah sales. Menu ini juga memeriksa region master, wilayah tambahan, dan dugaan dari kota, serta memberi saran.']]});
})();

/* 2026-12-08 DOS Internal */
(function(){
const G=window.DSM_GUIDE;if(!G||G.topics.some(t=>t.id==='a-dos-internal'))return;
G.topics.push({id:'a-dos-internal',group:'admin',title:'DOS Internal (SCM)',roles:['SUPER ADMIN'],ik:'📦',sub:'Halaman DOS harian tim SCM dan PIN akses',tag:'BARU',
 intro:'Admin › Data Harian › DOS Internal. DOS Internal adalah halaman terpisah (tanpa login DSM) untuk tim SCM mengunggah stok, incoming PO, dan ST 30 hari tiap hari. Hasilnya dihitung di browser dan bisa dilihat divisi lain lewat PIN lihat. Data disimpan sebagai file di server, bukan di database.',
 langkah:{
  'Menyiapkan akses':['Buka panel DOS Internal. Tambahkan akun untuk tiap anggota SCM; PIN 6 angka tampil sekali, catat dan berikan ke orangnya.','Buat PIN lihat (satu PIN bersama) untuk divisi lain.','Berikan alamat halaman: dos-scm.php untuk SCM, dos-lihat.php untuk divisi lain (tampil di panel).','PIN lupa atau bocor: tekan PIN BARU. PIN lama langsung tidak berlaku.'],
  'Dipakai SCM sehari-hari':['Masuk dengan PIN pribadi. Unggah Master Item, Master Gudang (Company dan Devisi), dan Harga Modal di menu MASTER.','Tiap hari: UPDATE DATA, unggah Stok, Incoming PO, ST 30 hari, baca catatan validasi, lalu SIMPAN.','LIHAT HASIL menampilkan tabel per type dan per warna; SALIN FOTO, SIMPAN FOTO, dan EXPORT EXCEL tersedia.','Salah unggah? RIWAYAT › PULIHKAN (tersimpan 30 hari).']},
 baca:[
  ['DOS','(stok + incoming PO) ÷ (ST 30 hari ÷ 30), basis ST.'],
  ['Baris merah','DOS lebih dari 60 hari, atau ada stok tapi ST 30 hari 0 (DOS tampil "-").'],
  ['Kunci PIN','5 kali salah PIN mengunci alamat IP itu 15 menit (per IP, bukan per orang). Super Admin bisa BUKA KUNCI.'],
  ['Setelan tampilan','SCM memilih Product Group yang boleh dilihat. Group yang disembunyikan hilang dari tabel, foto, export, dan total.']],
 kasus:'Divisi Sales minta lihat DOS ITEL. Beri PIN lihat dan alamat dos-lihat.php. Mereka pilih brand, lalu SALIN FOTO dan tempel di WhatsApp tanpa menyimpan file.',
 faq:[['Apakah data DOS ada di database DSM?','Tidak. File disimpan di storage/dos pada server dan tidak ikut backup database.'],['Kenapa ada baris BELUM ADA DI MASTER?','Kode barang di file belum ada di Master Item. Unitnya tetap dihitung; lengkapi lewat menu PERLU DIISI.']],
 });
})();

/* 2026-12-08 Riwayat Transfer: batalkan per dealer */
(function(){
const G=window.DSM_GUIDE;if(!G||G.topics.some(t=>t.id==='a-batal-per-dealer'))return;
G.topics.push({id:'a-batal-per-dealer',group:'admin',title:'Riwayat Transfer: batalkan per dealer',roles:['ADMIN','SUPER ADMIN'],ik:'↩',sub:'Kembalikan dealer yang salah dipindah tanpa membatalkan perubahan lain',tag:'BARU',
 intro:'Admin › Dealer › Kepemilikan Dealer › RIWAYAT TRANSFER. Tombol BATALKAN PER DEALER mengembalikan dealer milik satu entri ke pemilik sebelumnya, tanpa menyentuh entri lain yang lebih baru. Tombol BATALKAN PERUBAHAN INI yang lama (membatalkan seluruh entri, hanya yang paling baru) tetap ada.',
 langkah:{
  'Mengembalikan dealer yang salah':['Buka Riwayat Transfer, cari entri yang salah (nama sales, jumlah dealer, tanggal efektif), lalu tekan BATALKAN PER DEALER.','Baca pratinjau: tiap dealer menampilkan PEMILIK SEKARANG dan KEMBALI KE.','Hilangkan centang dealer yang tidak ingin dikembalikan. Isi alasan (minimal 5 karakter), lalu tekan BATALKAN DEALER TERPILIH.','Tunggu sampai selesai; data dipublish ulang otomatis.']},
 baca:[
  ['Dikembalikan','Dealer belum diubah lagi sesudah entri itu. Baris kepemilikannya dikembalikan persis seperti sebelum entri.'],
  ['Dilewati','Dealer sudah dipindah lagi oleh perubahan yang lebih baru. Tidak disentuh supaya pengalihan yang benar tidak rusak; alasan dan pemilik terbarunya tertulis di pratinjau.'],
  ['Aktifkan lagi akun','Muncul untuk entri Resign yang menonaktifkan akun Sales. Bila dicentang, akun aktif lagi dan tanda resign dihapus. Perangkat yang sudah dicabut harus login ulang.'],
  ['Target','Target yang ikut dipindahkan entri itu TIDAK dikembalikan otomatis; atur lewat menu Target. Aktual MTD mengikuti pemilik dealer sehingga ikut kembali.']],
 kasus:[
  ['Hanya sebagian dealer yang kembali','Sisanya dilewati karena sudah dipindah lagi. Batalkan entri yang lebih baru untuk dealer itu dulu, atau pindahkan lewat Transfer Dealer.'],
  ['Perubahan tidak ada di Riwayat Transfer','Perubahan dari upload Excel atau PIC Dealer Brand tidak tercatat di riwayat ini dan tidak bisa dibatalkan dari sini.']],
 faq:[
  ['Berapa entri yang tersimpan?','30 entri terakhir. Pembatalan per dealer bisa dipakai untuk semuanya yang belum dibatalkan seluruhnya.'],
  ['Apakah ada jejaknya?','Ya. Ada backup sebelum jalan dan tercatat di log audit.']]});
})();

/* 2026-12-08 Riwayat pemilik dealer: kembalikan ke pemilik periode lalu */
(function(){
const G=window.DSM_GUIDE;if(!G||G.topics.some(t=>t.id==='a-kembalikan-pemilik'))return;
G.topics.push({id:'a-kembalikan-pemilik',group:'admin',title:'Riwayat pemilik dealer: kembalikan ke periode lalu',roles:['ADMIN','SUPER ADMIN'],ik:'↩',sub:'Balikkan pemilik dealer-brand ke posisi bulan sebelumnya',tag:'BARU',
 intro:'Admin › Dealer › Kepemilikan Dealer › RIWAYAT PEMILIK. Pilih dealer dan periode bulan lalu, lihat siapa pemiliknya saat itu dibanding sekarang, lalu kembalikan yang salah dengan satu tombol. Cocok untuk assignment yang salah dari upload atau PIC Dealer Brand, yang tidak ada di Riwayat Transfer.',
 langkah:{
  'Mengembalikan pemilik ke bulan lalu':['Ketik kode atau nama dealer, lalu pilih PERIODE bulan lalu (mis. 2026-11). Posisi yang tampil adalah akhir bulan itu.','Baris yang pemiliknya berbeda dari sekarang disorot dan sudah tercentang. Hilangkan centang pada yang tidak ingin dikembalikan.','Tekan KEMBALIKAN KE PEMILIK PERIODE INI dan baca pratinjau: PEMILIK SEKARANG, KEMBALI KE, dan PERUBAHAN YANG HILANG (siapa menginput, kapan, sumbernya).','Isi alasan (minimal 5 karakter), tekan KEMBALIKAN, lalu tunggu sampai data selesai dipublish ulang.']},
 baca:[
  ['Perubahan yang hilang','Semua penugasan dealer-brand sesudah akhir bulan itu dihapus, termasuk yang benar. Bila ada lebih dari satu, pratinjau memberi peringatan; cek dulu sebelum konfirmasi.'],
  ['Dilewati','Dealer-brand yang pemiliknya sudah sama, di luar kewenangan Admin, atau tidak bisa dipulihkan otomatis tidak diproses; alasannya tertulis di pratinjau.'],
  ['Aktual dan target','Aktual mengikuti pemilik yang dikembalikan. Target tidak ikut berpindah; atur lewat menu Target.']],
 kasus:[
  ['Hasilnya tercatat di mana?','Di Riwayat Transfer sebagai "Kembalikan Pemilik". Backup otomatis dibuat sebelum jalan dan ada di log audit.'],
  ['Mau dibatalkan lagi?','Pakai BATALKAN PER DEALER di Riwayat Transfer pada entri itu.']],
 faq:[
  ['Bisa untuk bulan berjalan?','Tidak. Hanya bulan yang sudah lewat. Untuk bulan berjalan pakai Transfer Dealer.'],
  ['Bulan lalu belum dikunci, apakah tetap bisa dipilih?','Ya, 6 bulan terakhir bisa dipilih. Pemilik dihitung ulang dari riwayat penugasan; jabatan dan region memakai data terkini.']]});
})();

/* 2026-12-08 Perbaiki default dealer + transfer yang sudah sesuai tidak ditolak */
(function(){
const G=window.DSM_GUIDE;if(!G||G.topics.some(t=>t.id==='a-perbaiki-default'))return;
G.topics.push({id:'a-perbaiki-default',group:'admin',title:'Perbaiki default dealer & aturan sales fallback',roles:['SUPER ADMIN'],ik:'🛠',sub:'Betulkan NIK SALES default yang masih orang lama',tag:'BARU',
 intro:'Admin › Dealer › Kepemilikan Dealer › DEFAULT DEALER. Default (NIK SALES di Master Customer) hanya cadangan untuk brand yang belum punya PIC per brand. KPI dan aktual tetap mengikuti pemilik per brand. Panel ini mencari dealer yang semua brand-nya sudah dipegang sales lain tetapi default-nya masih orang lama, lalu memindahkannya.',
 langkah:{
  'Memperbaiki default':['Tekan CEK DAFTAR. Muncul dealer yang default-nya basi, dengan usulan DEFAULT BARU = sales yang memegang brand terbanyak.','Baris kuning (seri) pilih sales-nya dulu. Hilangkan centang yang tidak ingin diubah.','Isi alasan, tekan PERBAIKI, tunggu sampai muncul tanda selesai.']},
 baca:[
  ['Yang berubah','Hanya default dealer dan riwayatnya. Pemilik per brand, target, dan KPI tidak berubah.'],
  ['Membatalkan','Lewat Riwayat transfer, sama seperti transfer lain.'],
  ['Transfer ke depan','Default otomatis ikut pindah bila sales lama sudah tidak memegang brand apa pun di dealer itu.'],
  ['Baris SUDAH SESUAI','Saat upload Transfer Dealer, baris yang sales tujuannya sudah pemilik brand itu tidak ditolak lagi, cukup dilewati. Assignment bertanggal ke depan untuk dealer-brand yang sama otomatis diganti oleh transfer terbaru.']],
 kasus:[]});
})();
(function(){
const G=window.DSM_GUIDE;if(!G||G.topics.some(t=>t.id==='p-program'))return;
if(!G.groups.some(g=>g.id==='program'))G.groups.push({id:'program',title:'Program',page:'program'});
G.topics.push({id:'p-program',group:'program',title:'Program Dealer',roles:['ASM','RGM','HEAD OF SALES','CHIEF OPERATING OFFICER','CHIEF COMMERCIAL OFFICER','BOARD OF DIRECTOR','ADMIN','SUPER ADMIN'],ik:'🏁',sub:'Pantau program dealer & peringkat',tag:'BARU',
 intro:'Menu PROGRAM. Program dealer punya peserta, target (ST unit, SO unit, OMZET Rp per brand, bisa type tertentu) dan periode sendiri, mis. 24 Nov – 5 Des. Aktual dihitung per dealer induk.',
 langkah:{
  'Melihat program (ASM ke atas)':['Buka menu PROGRAM. Yang muncul hanya program yang punya dealer peserta di wilayah Anda.','Klik kartu program. Tabel diurutkan dari peringkat tertinggi.','Dealer cakupan Anda tampil lengkap (biru muda). Dealer di luar cakupan hanya % dan status (angka ---), untuk perbandingan.','Tiap target tampil ke samping sebagai satu kelompok kolom. Klik −/+ di judul target untuk melipat/membuka kelompoknya.','Kolom GAP = AKTUAL − TARGET (minus merah = masih kurang, plus hijau = sudah lebih).','Target gabungan beberapa brand (mis. ITEL+TECNO): klik + PER BRAND di judul target untuk melihat aktual tiap brand selama periode program.','Program yang periodenya lebih dari satu bulan: klik + PER BULAN untuk melihat aktual tiap bulan. Tombol + di judul bulan membuka brand khusus bulan itu. Di HP, rincian bulan dan brand muncul saat baris dealer diketuk.','Program beberapa periode: buka tab RINGKASAN PERIODE untuk melihat hasil tiap periode dan STATUS AKHIR, atau tab P1, P2, … untuk rincian per periode.'],
  'Salin foto dan pilih kolom':['Atur dulu filternya: cari dealer, REGION, SUB REGION, atau status.','Tekan KOLOM untuk menyembunyikan REGION, SUB REGION, ASM, SALES, GAP, % PROYEKSI, atau BUTUH / HARI. Pilihannya diingat di perangkat itu. Di HP, KOLOM mengatur isi fotonya.','Tekan SALIN FOTO, lalu tempel di WhatsApp. Isinya sama dengan tabel, termasuk PER BULAN dan PER BRAND yang sedang dibuka, dan semua baris hasil filter. Bila browser tidak mengizinkan, fotonya otomatis diunduh.','Baris TOTAL menghitung dealer yang tampil saja.'],
  'Update peserta via Excel (Admin)':['Buka program, tekan UBAH, lalu UPDATE VIA EXCEL di bagian DEALER PESERTA.','Tekan DOWNLOAD PESERTA SEKARANG. Di Excel: tambah baris untuk peserta baru, hapus baris untuk mengeluarkan, atau ganti angka targetnya.','Pilih SAMAKAN DENGAN EXCEL (dealer yang tidak ada di file dikeluarkan) atau TAMBAH / UBAH SAJA, lalu PILIH FILE atau TEMPEL DARI EXCEL.','Cek pratinjau: BERTAMBAH, KELUAR, TARGET BERUBAH, TETAP, BERMASALAH. Kotaknya bisa diklik untuk menyaring. Baris bermasalah tidak mengubah apa pun.','Tekan TERAPKAN KE DAFTAR, lalu SIMPAN PROGRAM. Sebelum disimpan, program belum berubah.'],
  'Membuat program (Admin)':['Tekan + BUAT PROGRAM, isi nama, wilayah (NASIONAL atau beberapa REGION), tanggal mulai & selesai.','Tambah target: basis, brand, dan type bila perlu.','Pilih peserta: PILIH DEALER (centang, filter, PILIH SEMUA HASIL FILTER, UPDATE VIA EXCEL) atau SEMUA DEALER DI WILAYAH.','Program lebih dari satu periode: pilih BEBERAPA PERIODE, jumlah periode, lalu PER BULAN (pilih bulan mulai) atau BEBAS (isi tanggal tiap periode). Tentukan ATURAN LULUS: SEMUA PERIODE atau MINIMAL sekian periode.','Isi nilai target per periode (kolom P1, P2, …). Kotak "Isi yang kosong" hanya mengisi nilai yang masih kosong. Tekan SIMPAN PROGRAM.'],
  'Reward per dealer (Admin)':['Di form Program bagian REWARD pilih jenis: % DARI OMZET, RP PER UNIT, RP TETAP, atau HADIAH (TEKS).','Buat REWARD 1, REWARD 2, … dengan nilainya (mis. 1% dan 0,5%).','Di daftar peserta centang beberapa dealer lalu klik MASUKKAN KE: REWARD 1 / REWARD 2 / TANPA REWARD. Bisa juga lewat TEMPEL DARI EXCEL (kolom terakhir = nama REWARD).','Brand target bisa dicentang lebih dari satu (mis. ITEL + TECNO); aktualnya dijumlah.'],
  'Download Excel (Admin)':['Di detail program tekan DOWNLOAD EXCEL. Isinya semua area dengan angka lengkap; program beberapa periode berisi sheet RINGKASAN dan satu sheet per periode. Hanya Admin dan Super Admin.']},
 baca:[
  ['Peringkat','Rata-rata % capai semua target dealer (tiap target dihitung maksimal 150%).'],
  ['TERCAPAI','Dealer dihitung tercapai kalau semua targetnya tercapai (atau minimal 1 target, bila program diatur begitu).'],
  ['EST. REWARD','Nilai REWARD × OMZET aktual brand program (atau × unit ST / nilai tetap), hanya untuk dealer yang tercapai (beberapa periode: LULUS). Hanya terlihat untuk dealer cakupan Anda.'],
  ['STATUS AKHIR','Program beberapa periode: LULUS bila jumlah periode tercapai memenuhi aturan, MENUNGGU bila masih tergantung periode yang belum selesai, TIDAK LULUS bila sudah tidak mungkin terkejar.'],
  ['% PROYEKSI','Laju aktual sampai akhir periode program.'],
  ['BUTUH / HARI','Sisa target dibagi sisa hari program.'],
  ['POSISI SUB REGION','Peringkat rata-rata dealer per sub region (ASM) atau per region (RGM).'],
  ['SO','Aktual SO mengikuti tanggal upload SO terakhir, bisa telat beberapa hari dibanding ST.']],
 kasus:[]});
})();

/* 11 Des 2026: Video tutorial login */
(function(){const G=window.DSM_GUIDE;if(!G||G.topics.some(t=>t.id==='a-login-video'))return;
G.topics.push({id:'a-login-video',group:'admin',title:'Video tutorial login',roles:['SUPER ADMIN'],ik:'▶',sub:'Link video & kontak admin di halaman login',tag:'BARU',
 intro:'Di halaman login dan langkah Authenticator ada kartu VIDEO TUTORIAL LOGIN. Video YouTube diputar di popup DSM (versi HP & desktop), lengkap dengan keterangan dan kontak admin WhatsApp.',
 langkah:{'Mengatur (Super Admin)':['Buka Admin › Sistem › Video tutorial login.','Isi link YouTube versi HP dan versi desktop (video harus Publik atau Tidak publik, bukan Pribadi).','Isi keterangan dan kontak admin (label, nama, nomor WA), pilih AKTIF, lalu SIMPAN. Langsung tampil tanpa deploy.']},
 baca:[['Versi otomatis','Dibuka dari HP: video HP; dari laptop: video desktop. Bisa pindah lewat tab.'],['Kontak admin','Klik kartu WA untuk langsung chat WhatsApp.']],kasus:[]});G.topics.push({id:'a-product-upload',group:'admin',title:'Data Product: download & upload',roles:['SUPER ADMIN'],ik:'📦',sub:'Tambah & ubah banyak produk sekaligus',tag:'BARU',
 intro:'Di Admin › Brand & Produk › Master Product ada DATA PRODUCT · DOWNLOAD & UPLOAD: satu file untuk produk baru dan perubahan produk lama, tanpa pilih jenis master.',
 langkah:{'Cara pakai':['DOWNLOAD DATA PRODUCT (bisa pilih brand) untuk edit produk lama, atau TEMPLATE PRODUK BARU.','Edit di Excel. Kunci KODE BARANG; sel kosong tidak diubah. File Lengkapi Master dari Generator ST bisa langsung dipakai.','Upload, PERIKSA FILE, cek BARU / DIUBAH / DITOLAK, isi alasan lalu SIMPAN. Hitung ulang jalan di belakang.']},
 baca:[['DITOLAK','Alasan ada di kolom KETERANGAN (mis. BRAND belum ada di Brand & Klasifikasi). Download baris ditolak, perbaiki, upload lagi.'],['Transaksi ikut berubah','Ganti BRAND/TYPE/KATEGORI mengubah aktual semua transaksi produk itu.']],kasus:[]});
})();
/* 22 Des 2026: topik di bawah ini sempat tidak pernah termuat (memakai G di luar fungsi) */
(function(){const G=window.DSM_GUIDE;if(!G||G.topics.some(t=>t.id==='k-export-saya'))return;
G.topics.push({id:'k-export-saya',group:'kpi',title:'Export KPI: KPI saya & validasi',roles:['ASM','RGM'],ik:'⬇',sub:'Download KPI pribadi, validasi, dan validasi tim',tag:'BARU',
 intro:'ASM dan RGM bisa ikut mendownload KPI miliknya sendiri dan rincian validasinya di file Export KPI.',
 langkah:{'Download':['Buka menu Export, pilih KPI › PILIH & DOWNLOAD.','Pilih periode. Di ISI FILE centang KPI SAYA dan/atau VALIDASI KPI (bawaan tercentang).','Centang VALIDASI TIM bila perlu rincian tiap Sales (RGM: juga ASM) di bawah Anda; pilih satu orang atau semua.','Klik Export Excel KPI dan tunggu sampai file siap.']},
 baca:[['KPI SAYA','Bobot, target, aktual, % capai, skor, dan skor × bobot per indikator, sama dengan menu KPI.'],['VALIDASI KPI','Satu sheet semua indikator: dealer, unit/omzet brand indikator, HASIL (DIHITUNG / TIDAK DIHITUNG), STATUS AWAL (untuk Retention/Reactivation/Activation/Recovery), dan keterangan. Filter kolom INDIKATOR atau HASIL di Excel.'],['VALIDASI TIM','Kolom sama ditambah PEMILIK KPI; tiap orang dihitung dengan KPI-nya sendiri.']],
 faq:[['Kenapa VALIDASI TIM lama?','Validasi dihitung satu per satu per orang per indikator. Pilih satu orang bila hanya perlu satu.']],kasus:[]});
G.topics.push({id:'k-nosale-export',group:'kpi',title:'Download Punishment No Sale',roles:'all',ik:'⬇',sub:'File aktual per tanggal + punishment per tanggal',tag:'BARU',
 intro:'Tombol DOWNLOAD di tab NO SALE (menu Tim) menghasilkan satu sheet berisi dua tabel, mengikuti periode dan filter Region / Sub Region yang sedang dipakai.',
 baca:[['Tabel 1 · Aktual per tanggal','Unit ST semua brand per hari per sales. 0 merah = tidak jualan, abu = Minggu/hari libur, kuning = bebas (cuti/izin/sakit/khusus), – = sebelum transaksi pertama.'],['Tabel 2 · Punishment per tanggal','Rp25.000 di tanggal kena (sel merah muda). Hari tanpa punishment berisi 0 yang tampil sebagai tanda -.'],['Role Sales','Jumlah jualan harian sales lain tetap disembunyikan (· ada jualan, ✕ tidak jualan).']],kasus:[]});
G.topics.push({id:'a-export-validasi',group:'admin',title:'Export KPI: validasi per sub region',roles:['ADMIN','SUPER ADMIN'],ik:'⬇',sub:'Download Validasi KPI Sales, ASM, RGM',tag:'BARU',
 intro:'Admin dan Super Admin bisa ikut mendownload rincian Validasi KPI (sama dengan kroscek di layar) dalam file Export KPI.',
 langkah:{'Download':['Buka menu Export, pilih KPI › PILIH & DOWNLOAD.','Centang VALIDASI KPI, lalu pilih REGION, SUB REGION, dan ORANG (Semua atau satu orang).','Klik Export Excel KPI dan tunggu sampai file siap.'],'KPI semua orang':['Buka menu Export, di bagian KHUSUS ADMIN pilih KPI LENGKAP › DOWNLOAD EXCEL.','Isinya KPI Sales, ASM, Telemarketing, RGM, target, MOD, NOO, dan validasi dealer untuk periode yang dipilih. Bisa beberapa menit.','Tombol export di halaman KPI sudah dihapus, semua download ada di menu Export.']},
 baca:[['Sheet VALIDASI KPI','PEMILIK KPI, JABATAN, indikator, dealer, unit/omzet brand indikator, HASIL (DIHITUNG / TIDAK DIHITUNG), STATUS AWAL, dan keterangan. Tiap orang dihitung dengan KPI-nya sendiri.'],['Batas','Satu sub region per download, hanya region akses Admin. Sales nonaktif dan VACANT tidak ikut.']],kasus:[]});
G.topics.push({id:'a-insentif',group:'admin',title:'Insentif Sales & ASM',roles:['ADMIN','SUPER ADMIN'],ik:'💰',sub:'Nominal & skema per periode, hasil di Export KPI',tag:'BARU',
 intro:'Insentif dihitung per kelompok KPI dari skor kelompok di menu KPI. Nominal dan skema diatur per periode; hasilnya ada di Export KPI.',
 langkah:{'Mengatur':['Buka Admin › KPI & Target › Insentif, pilih PERIODE.','Pilih tab SALES atau ASM, isi nominal per REGION × kelompok KPI (kosong = tidak ada insentif). Bisa SALIN DARI PERIODE LALU atau DOWNLOAD TEMPLATE → isi → UPLOAD EXCEL.','Atur Skema Pencairan per jabatan: SKOR MULAI, CARA, NILAI. Klik SIMPAN (Sales & ASM tersimpan sekaligus).'],'Melihat hasil':['Buka Export › KPI, centang INSENTIF, lalu Export Excel KPI.','Di sheet tiap region muncul (%) INSENTIF CAIR, INSENTIF CAIR, OMZET, dan OVERDUE (kosong untuk diisi sendiri).']},
 baca:[['Cara pencairan','× SKOR = nominal × skor (dibatasi maks) · % NOMINAL = nominal × persen tetap · RUPIAH = cair sebesar rupiah itu · PENALTY = potongan per kelompok KPI (total boleh minus).'],['OMZET','Omzet Sell Thru (DPP+PPN) bulan berjalan s.d. tanggal data per brand kelompok, ikut pemilik dealer-brand seperti KPI.'],['Akses','Admin hanya mengubah nominal region aksesnya. Punishment No Sale tidak dipotong.']],kasus:[]});
G.topics.push({id:'a-asm-penilaian',group:'admin',title:'Cara Penilaian ASM',roles:['SUPER ADMIN'],ik:'🎯',sub:'ASM dinilai dengan KPI ASM atau KPI SALES',tag:'BARU',
 intro:'Menentukan per orang apakah seorang ASM dinilai dengan indikator KPI ASM atau KPI SALES. Jabatan dan nominal insentif tetap ASM.',
 langkah:{'Mengatur':['Admin › KPI & Target › Atur KPI › tab UMUM. Pilih bulan, klik MUAT KPI, lalu klik tab ASM di daftar kiri.','Pilih KPI ASM atau KPI SALES di baris orangnya, isi alasan, klik SIMPAN.','Berlaku mulai bulan yang dipilih sampai diubah. Bulan sebelumnya tidak berubah.'],'Mengisi target':['Kolom KETERANGAN TARGET menunjukkan indikator yang targetnya belum diisi. Isi di EDIT TARGET pada Sales di bawah ASM itu (atau ASM itu sendiri bila merangkap Sales).']},
 baca:[['Tanpa pilihan','ASM tanpa sales dan ASM di region yang belum punya KPI ASM otomatis memakai KPI SALES. Lainnya memakai KPI ASM.'],['Halaman KPI','Di Perbandingan KPI ASM, ASM yang memakai KPI SALES diberi tanda. Bila indikatornya berbeda dari tabel, barisnya turun ke bawah berwarna kuning dengan judul indikator sendiri.'],['TOTAL TIM','Tiap indikator hanya menjumlah orang yang memakainya; jumlah orangnya ditulis di bawah target. Indikator khusus KPI SALES hanya masuk skor orangnya.']],kasus:[]});
G.topics.push({id:'kpi-summary-region',group:'admin',title:'Summary KPI per Brand per Region',roles:['HEAD OF SALES','CHIEF OPERATING OFFICER','CHIEF COMMERCIAL OFFICER','BOARD OF DIRECTOR','ADMIN','SUPER ADMIN'],ik:'📊',sub:'Target, aktual, dan skor semua brand di tiap region',tag:'BARU',
 intro:'Panel di halaman KPI, di atas RINCIAN KPI TIM. Menampilkan semua indikator KPI Sales dan ASM per brand untuk tiap region. Admin hanya melihat region dalam aksesnya.',
 langkah:{'Membaca panel':['Pilih indikator di tombol atas: SELL THRU, MOD, dan seterusnya. Kolomnya adalah brand.','Klik baris region untuk membuka sub region, atau klik BUKA SUB REGION untuk semuanya.','Klik nama brand, atau pilih di dropdown, untuk melihat semua indikator brand itu beserta bobotnya. Klik KEMBALI KE SEMUA BRAND untuk kembali.','SKOR KPI SALES dan SKOR KPI ASM menampilkan skor semua brand sekaligus.']},
 baca:[['Daftar indikator','Mengikuti Atur KPI bulan yang dipilih. Indikator yang sama di Sales dan ASM cukup tampil satu kali.'],['Tanda —','Brand atau indikator itu tidak punya target di region tersebut.'],['Dua skor','Dipisah karena indikator dan bobot Sales dan ASM berbeda.'],['TOTAL','Penjumlahan region yang punya target. Skornya dihitung ulang dari total itu.']],kasus:[]});
G.topics.push({id:'a-riwayat-akses',group:'admin',title:'Riwayat Akses Pengguna',roles:['RGM','HEAD OF SALES','CHIEF OPERATING OFFICER','CHIEF COMMERCIAL OFFICER','BOARD OF DIRECTOR','ADMIN','SUPER ADMIN'],ik:'🕑',sub:'Siapa yang rutin membuka DSM, berapa lama, menu apa',tag:'BARU',
 intro:'Melihat siapa yang rutin membuka DSM dan siapa yang sudah lama tidak membuka, dikelompokkan per RGM. Akses = membuka DSM di hari itu (login baru atau sesi lanjut).',
 langkah:{'Melihat':['Admin: Admin › Pengguna & Akses › Riwayat akses pengguna. RGM ke atas: menu TIM › tab AKSES TIM (hanya tim sendiri).','Klik kartu (AKSES HARI INI, TIDAK AKSES, BELUM PERNAH AKSES) untuk menyaring. Pilih batas TIDAK AKSES ≥ 3/7/14 HARI.','Yang tidak tampil: VACANT, akun nonaktif, dan Sales yang tidak memegang dealer lagi.','Klik baris RGM untuk melihat orangnya, urut dari yang paling lama tidak akses.','Klik nama untuk rincian 7 hari: durasi per hari, menu & tab yang dibuka, dan (hari ini) urutan akses per jam. SALIN GAMBAR RINCIAN untuk dikirim.'],'Kirim ke WhatsApp':['Buka RGM yang ingin dikirim (boleh lebih dari satu), atau pilih filter RGM.','Klik SALIN GAMBAR, lalu tempel (Ctrl+V) di WhatsApp. Bila browser menolak salin, gambar terunduh sebagai PNG.','Tanpa RGM yang dibuka, gambar berisi ringkasan per RGM + daftar yang tidak akses.']},
 baca:[['Status','RUTIN = akses minimal separuh hari · JARANG = kurang dari separuh · TIDAK AKSES = tidak membuka selama batas hari yang dipilih · BELUM AKSES = belum membuka sejak pencatatan mulai (21 Des 2026) dan pencatatan belum sepanjang batas hari.'],['Durasi aktif','Dihitung hanya saat layar DSM tampil DAN ada scroll/klik/ketik dalam 1 menit terakhir. Aksi ulik = klik tombol/baris/filter/download di halaman. HANYA BUKA = sebagian besar hari aksesnya aktif < 10 menit. Data menu disimpan 7 hari.'],['Kotak','Jumlah kotak ikut pilihan 3/7/14 HARI. Hijau = membuka DSM, abu = tidak, putus-putus = Minggu, putih = belum tercatat.'],['Mulai hitung','Pencatatan akses mulai 21 Des 2026; log login sebelumnya tidak dipakai.']],kasus:[]});
/* 22 Des 2026: perapihan menu Admin + panduan panel penting */
G.topics.push({id:'a-menu-admin',group:'admin',title:'Susunan menu Admin',roles:['ADMIN','SUPER ADMIN'],ik:'🧭',sub:'9 kelompok & letak fitur yang pindah',tag:'BARU',
 intro:'Menu Admin dibagi per objek: APPROVAL, DATA HARIAN, DEALER, BRAND & PRODUK, WILAYAH, KPI & TARGET, PENGGUNA & AKSES, SISTEM, dan HATI-HATI. Fitur yang sejenis digabung jadi satu panel dengan beberapa tab.',
 langkah:{'Mencari fitur':['Ketik nama fitur di kolom cari Admin, atau buka kelompoknya.','Klik ☆ di panel yang sering dipakai supaya muncul di Beranda Admin.','Angka merah di kelompok = ada yang perlu dibereskan (approval, region belum lengkap, dealer perlu dicek, masalah master).']},
 baca:[['Kepemilikan Dealer','Berisi CEK KESESUAIAN, RIWAYAT TRANSFER, RIWAYAT PEMILIK, dan DEFAULT DEALER (Super Admin).'],['Region Dealer','PERLU DICEK dan SEMUA DEALER (Super Admin).'],['Atur KPI','UMUM (Super Admin), KHUSUS, dan TELEMARKETING. Di UMUM, daftar kiri dibagi REGION, RGM, dan ASM. KELOMPOK, BRAND, dan REGION diisi sekali di judul brand dan berlaku untuk semua indikator di bawahnya. Tombol ↺ di TARGET mengembalikan target RGM ke otomatis.'],['Cek Kesehatan','MASTER dan CATATAN DATA. Panel ini hanya untuk Super Admin.'],['Kelengkapan Data','Pindah ke DATA HARIAN.'],['HATI-HATI','Kunci periode, Pemulihan regional, Kembalikan checkpoint, Ganti kode induk & hapus dealer. Tombolnya baru aktif setelah kata konfirmasi diketik.']],kasus:[]});
G.topics.push({id:'a-cek-kesesuaian',group:'admin',title:'Cek kesesuaian dealer & sales',roles:['ADMIN','SUPER ADMIN'],ik:'🔍',sub:'Sales di faktur beda dengan pemegang di DSM',tag:'BARU',
 intro:'Admin › Dealer › Kepemilikan Dealer › CEK KESESUAIAN. Menampilkan dealer yang sales di file ST-nya berbeda dari pemegang di DSM pada bulan terpilih. Panel ini hanya membaca, tidak mengubah data.',
 langkah:{'Cara pakai':['Pilih bulan, lalu klik kartu masalahnya.','Baca kolom PEMEGANG DI DSM dan SALES DI FAKTUR, tentukan mana yang benar.','Sales di faktur yang benar: pindahkan lewat menu Transfer Dealer. Pemegang di DSM yang benar: betulkan nama sales di file raw.','BUKA DEALER mencari dealer itu di Cari & edit dealer. EXPORT mengunduh daftar sesuai filter.']},
 baca:[['SALES DI FAKTUR BEDA','Belum pernah ada transfer, tapi sales di faktur bukan pemegangnya.'],['PEMEGANG NONAKTIF','Dealer masih order, pemegangnya akun nonaktif atau tidak ada di master. VACANT tidak ikut.'],['FAKTUR MASIH SALES LAMA','Dealer sudah ditransfer; angka sudah masuk ke pemegang baru, faktur belum diganti.'],['Data terbaru','Mengikuti publikasi terakhir. Kredit tetap ke penjual dan koreksi khusus tidak ditampilkan.']],kasus:[]});
G.topics.push({id:'a-akun',group:'admin',title:'Akun pengguna: tambah & edit',roles:['ADMIN','SUPER ADMIN'],ik:'👤',sub:'Tambah, edit, PIN, status, dan pesan gagal simpan',tag:'BARU',
 intro:'Admin › Pengguna & Akses › Akun pengguna.',
 langkah:{'Edit user':['Cari nama, klik EDIT, ubah datanya, klik SIMPAN USER.','Tombol berubah jadi MENYIMPAN… sampai selesai, lalu muncul pesan berhasil dan panel terbuka lagi di posisi yang sama.','Bila ditolak, alasannya tampil di kotak merah di atas tombol SIMPAN USER.'],'Akun baru':['TAMBAH SALES / USER untuk satu orang, TAMBAH USER MASSAL untuk banyak orang.','PIN sementara tampil setelah disimpan. Sampaikan secara pribadi; wajib diganti saat login pertama.']},
 baca:[['Belum diisi: …','Kolom wajib yang masih kosong; SIMPAN USER baru aktif setelah lengkap.'],['REGION (sudah dihapus)','Region lama akun ini tidak ada lagi di Region Map. Pilih region yang baru sebelum menyimpan.'],['Berhenti rangkap Sales','Bila masih punya dealer atau target, pindahkan dulu lewat Alihkan Portofolio.'],['Nonaktifkan','Ada di tombol ⋯. Jualannya tetap dihitung di atasannya.']],kasus:[]});
G.topics.push({id:'a-upload-publikasi',group:'admin',title:'Upload regional & Publikasi Data',roles:['ADMIN','SUPER ADMIN'],ik:'📈',sub:'Dari file ST/SO sampai angka berubah',tag:'BARU',
 intro:'Admin › Data Harian. Upload mengganti data jenis, bulan, region, dan brand yang dipilih saja.',
 langkah:{'Upload':['Pilih DATA (SELL THRU / SELL OUT), MODE, BULAN, dan LENGKAP SAMPAI.','Pilih file dan centang REGION YANG DIGANTI. BRAND dikosongkan = semua brand.','Klik 1. PERIKSA FILE, bandingkan QTY lama dan baru, baru simpan.'],'Setelah upload':['Perubahan masuk antrean di Publikasi Data dan dihitung di belakang.','Bila gagal, data lama tetap aktif dan alasannya tampil di Publikasi Data serta di Tugas hari ini.']},
 baca:[['LENGKAP SAMPAI','File wajib berisi semua tanggal dari tanggal 1 sampai tanggal ini.'],['Bulan terkunci','Upload ditolak sampai Super Admin membuka Kunci periode.'],['Kelengkapan Data','PER REGION, PER BRAND, dan PETA untuk memastikan tidak ada yang tertinggal.']],kasus:[]});
G.topics.push({id:'a-hati-hati',group:'admin',title:'Hati-hati: kunci, pemulihan, checkpoint',roles:['SUPER ADMIN'],ik:'⚠️',sub:'Beda ketiganya & kapan dipakai',tag:'BARU',
 intro:'Kelompok HATI-HATI berisi fitur yang mengubah banyak data sekaligus. Setiap tindakan meminta kata konfirmasi.',
 langkah:{'Kunci periode':['Pilih bulan, KUNCI atau BUKA KUNCI, isi alasan, klik SIMPAN, lalu ketik KUNCI atau BUKA.'],'Pemulihan regional':['Pilih versi sumber, ST atau SO, bulan, region, dan alasan.','PERIKSA PEMULIHAN menampilkan QTY sekarang dan QTY yang dipulihkan. Bila benar, klik PULIHKAN BAGIAN INI dan ketik PULIHKAN.'],'Kembalikan checkpoint':['MUAT CHECKPOINT, pilih waktu sebelum perubahan yang salah.','Isi alasan, ketik KEMBALIKAN.']},
 baca:[['Kunci periode','Menolak upload dan perubahan pada bulan itu, sekaligus menyimpan foto pemilik dealer.'],['Pemulihan regional','Hanya data ST/SO untuk bulan dan region terpilih. Semua pengguna harus login ulang.'],['Kembalikan checkpoint','Semua master (Sales, Customer, target, KPI, Region Map) kembali; ST/SO tidak ikut. Kondisi sekarang disimpan dulu, jadi bisa dibatalkan.'],['Ganti kode induk & hapus dealer','Admin biasa juga bisa. Dealer yang masih punya transaksi tidak bisa dihapus.']],kasus:[]});
G.topics.push({id:'a-keamanan-backup',group:'admin',title:'Keamanan akun & Autobackup',roles:['ADMIN','SUPER ADMIN'],ik:'🔐',sub:'Akun terkunci, Authenticator, cadangan harian',tag:'BARU',
 intro:'Keamanan akun ada di Pengguna & Akses; Autobackup di Sistem (Super Admin).',
 baca:[['Akun terkunci','Terjadi setelah 5 kali salah PIN. Buka lewat Keamanan akun.'],['Reset authenticator','Hanya Super Admin, lewat tombol ⋯ di Akun pengguna. Orangnya mendaftar ulang saat login berikutnya.'],['Autobackup','Berjalan harian. Bila lebih dari 36 jam tidak ada backup, muncul di Tugas hari ini. MULAI BACKUP SEKARANG untuk manual.']],kasus:[]});
G.topics.push({id:'a-wilayah',group:'admin',title:'Region Map & Sub Region',roles:['ADMIN','SUPER ADMIN'],ik:'📍',sub:'Peta wilayah, ASM/RGM per sub region, wilayah tambahan',tag:'BARU',
 intro:'Admin › Wilayah. REGION = kelompok besar (JAWA TIMUR), SUB REGION = di bawahnya (JAWA TIMUR 1).',
 baca:[['Region Map (Super Admin)','Menambah atau memindahkan sub region ke region. Yang masih dipakai user tidak bisa dihapus.'],['Sub Region · ASM & RGM','Mengganti ASM atau RGM sub region dengan tanggal berlaku, atau menandai VACANT.'],['Wilayah tambahan (Super Admin)','Untuk sales atau ASM yang memegang lebih dari satu region.']],kasus:[]});
G.topics.push({id:'ai-tanya',group:'mulai',title:'AI Assistant',roles:['SALES','SUPERVISOR','ASM','RGM','HEAD','COO','CCO','BO','ADMIN','SUPER ADMIN'],ik:'✨',sub:'Tanya data, jawaban langsung',tag:'BARU',
 intro:'AI Assistant menjawab pertanyaan tentang data DSM sesuai periode dan cakupan akun Anda.',
 baca:[['Pertanyaan contoh','Tampil sesuai jabatan dan dijawab langsung dari data DSM. Tidak memotong jatah AI harian. Contoh lain ada di PERTANYAAN LAIN.'],['Pertanyaan bebas','Angka dan tabel tampil dulu, kesimpulan AI menyusul di bawahnya.'],['KONDISI, PENGARUH TERBESAR, LANGKAH','Keadaan sekarang, hal yang paling besar pengaruhnya, lalu tindakan yang disarankan.'],['Data s.d.','Tanggal data terakhir yang dipakai menjawab. Bukan data real-time.']],
 aksi:[['Klik baris dealer','Membuka detail dealer untuk menghubungi atau mencatat order.'],['LIHAT … di bawah tabel (HP)','Membuka kolom lain yang tidak muat di layar.'],['JAWABAN SALAH','Pilih alasannya lalu KIRIM. Laporan masuk ke menu Ajari AI milik Super Admin.']],kasus:'Jatah AI habis? Pertanyaan contoh tetap bisa dipakai. Jatah kembali penuh keesokan harinya.'});
G.topics.push({id:'a-ajari-ai',group:'admin',title:'Ajari AI & laporan jawaban salah',roles:['SUPER ADMIN'],ik:'🎓',sub:'Arahan, pengetahuan, laporan pengguna',tag:'BARU',
 intro:'AI Assistant › AJARI AI. Berisi pertanyaan yang belum terjawab dan jawaban yang dilaporkan salah.',
 baca:[['JAWABAN SALAH','Klik barisnya untuk melihat alasan, catatan, dan jawaban yang diterima pengguna.'],['Arahkan ke jawaban yang sudah ada','Pertanyaan berikutnya yang memuat kata kunci itu langsung memakai jawaban tujuan.'],['Tambah pengetahuan','Untuk istilah, aturan, atau kebijakan perusahaan.']],kasus:'Bila yang dilaporkan adalah angkanya, cek dulu data sumber dan targetnya. Arahan hanya mengubah jenis jawaban, bukan angka.'});
})();
/* 25 Des 2026: Tampilan Beranda & popup hari libur */
(function(){const G=window.DSM_GUIDE;if(!G||G.topics.some(t=>t.id==='a-tampilan-beranda'))return;
G.topics.push({id:'a-tampilan-beranda',group:'admin',title:'Tampilan Beranda & popup hari libur',roles:['ADMIN','SUPER ADMIN'],ik:'🖼',sub:'Foto, tulisan, efek, dan jadwalnya',tag:'BARU',
 intro:'Foto dan tulisan di Beranda HP serta popup hari libur bisa diatur sendiri dan dijadwalkan. Kalau tidak ada jadwal, DSM memakai tampilan bawaan.',
 langkah:{'Membuat jadwal':['Buka Admin › Sistem › Hari Libur & Tampilan Beranda, tab JADWAL TAMPILAN.','Klik BUAT di hari libur yang ditandai PAKAI BAWAAN, atau + BUAT JADWAL.','Pilih TAMPIL DI (popup, Beranda HP, atau keduanya), ULANGI, tanggal, dan jam.','Pasang foto, efek, dan tulisan. Centang FOTO DAN EFEK BERANDA BEDA DARI POPUP bila gambarnya berbeda.','Cek contoh layar, lalu SIMPAN JADWAL.'],'Mengubah tampilan bawaan':['Tab TAMPILAN BAWAAN: ganti foto, sapaan, tulisan, dan jam mulai untuk pagi, siang, sore, malam, hari Minggu, dan hari libur.','+ TAMBAH JAM untuk waktu khusus, misalnya PETANG 18:00 sampai 19:00.','Klik SIMPAN. Tanda ● di tab berarti ada perubahan yang belum disimpan.'],'Mengatur pencapaian':['Tab PENCAPAIAN: tentukan batas persen, tulisan kartu, foto, dan efek tiap tingkat. Geser COBA GESER PACE untuk melihat hasilnya.','Klik SIMPAN.']},
 baca:[['Urutan yang tampil','Jadwal, hari libur, hari Minggu, pencapaian, jam tambahan, lalu jam pokok. Kalau dua jadwal bentrok, yang rentangnya paling pendek yang tampil.'],['Tim lapangan dan management','Di tab TAMPILAN BAWAAN dan PENCAPAIAN, pilih UNTUK dulu. MANAGEMENT dipakai Head of Sales, COO, CCO, dan Board of Director, TIM LAPANGAN dipakai jabatan lain. Jadwal punya pilihan TAMPIL KE: SEMUA, LAPANGAN, atau MANAGEMENT.'],['Ukuran foto','Beranda 1280 × 800 px, popup 1200 × 600 px. GIF atau WEBP bergerak maksimal 3 MB. Contoh ukuran ada di tab KOLEKSI FOTO.'],['Popup','Muncul sekali per jadwal atau hari libur di tiap perangkat.'],['Kapan berubah','User melihat perubahan setelah DSM dibuka ulang atau dimuat ulang.'],['Tanggal libur','Tab TANGGAL LIBUR hanya untuk Super Admin karena memengaruhi hitungan hari kerja.']],kasus:[]});
})();
/* 26 Des 2026: Brand per Region di Beranda + warna region */
(function(){const G=window.DSM_GUIDE;if(!G)return;
if(!G.topics.some(t=>t.id==='beranda-brand-region'))G.topics.push({id:'beranda-brand-region',group:'beranda',title:'Brand per Region di Beranda',roles:['RGM','HEAD OF SALES','CHIEF OPERATING OFFICER','CHIEF COMMERCIAL OFFICER','BOARD OF DIRECTOR','ADMIN','SUPER ADMIN'],ik:'🗺',sub:'Tabel semua region per brand dan indikator',tag:'BARU',
 intro:'Beranda, tab WILAYAH. Satu baris satu region, warna baris menunjukkan kelompok pulau.',
 langkah:{'Membaca tabel':['Pilih BRAND dan INDIKATOR.','Klik judul kolom untuk mengurutkan.','Klik baris region untuk membuka detail. Di HP, ketuk baris untuk rincian singkat lalu BUKA DETAIL.']},
 baca:[['Batang','Warna penuh = aktual, arsiran = proyeksi akhir bulan, garis hitam = time gone. Hanya ada di SELL THRU dan MOD karena keduanya punya target.'],['AKTUAL bertanggal','Penjualan satu hari di tanggal data terakhir. SELL OUT memakai tanggal data SELL OUT sendiri.'],['VS BULAN LALU','Dibandingkan sampai tanggal yang sama di bulan lalu. NOO, SELL OUT, dan OMZET tidak punya target sehingga ukurannya bulan lalu.'],['BUTUH / HARI','Sisa kekurangan target dibagi sisa hari kerja.'],['DIJUAL SALES LUAR WILAYAH','Unit SELL THRU region ini yang dijual sales region lain. Klik untuk melihat sales dan dealernya. Unit ini sudah termasuk di AKTUAL.']],kasus:[]});
if(!G.topics.some(t=>t.id==='a-warna-region'))G.topics.push({id:'a-warna-region',group:'admin',title:'Warna & urutan region',roles:['ADMIN','SUPER ADMIN'],ik:'🎨',sub:'Warna kelompok pulau di Beranda',tag:'BARU',
 intro:'Admin › Sistem › Warna & Urutan Region. Tanpa diatur, DSM memberi warna otomatis dari nama region.',
 langkah:{'Mengubah warna':['Pilih kotak warna di kelompoknya, atau klik + TAMBAH KELOMPOK untuk kelompok baru.','Di bagian REGION, pilih kelompok untuk tiap region.','Klik SIMPAN.']},
 baca:[['URUTAN DI BERANDA','PER PULAU mengelompokkan region per warna. SEMUA REGION mengurutkan semua region sekaligus.'],['Region baru','Region yang namanya belum dikenal tampil tanpa warna sampai dipilihkan kelompoknya.'],['Kapan berubah','Akun lain melihat perubahan setelah DSM dimuat ulang.']],kasus:[]});
})();
(function(){const G=window.DSM_GUIDE;if(!G||G.topics.some(t=>t.id==='dealer-status-atas'))return;
G.topics.push({id:'dealer-status-atas',group:'customer',title:'Status dan order dealer bulan ini',roles:'all',ik:'🏪',sub:'STATUS DEALER dan BULAN INI di menu Dealer',tag:'BARU',
 intro:'Bagian atas menu Dealer menunjukkan berapa dealer yang sudah dan belum order bulan ini, dibagi per status.',
 baca:[['Tab brand','TOTAL menghitung semua brand. Pilih satu brand untuk melihat status dan order brand itu saja.'],['Batang warna','Warna tua = sudah order bulan ini, warna muda = belum order.'],['MOD','Di TOTAL dihitung per dealer-brand. Di satu brand, angkanya sama dengan MOD di KPI.'],['TUTUP','Dealer tutup bulan ini, tidak dihitung di total. Klik LIHAT untuk daftarnya.']],
 aksi:[['Klik status','Daftar Dealer di bawah hanya menampilkan dealer dengan status itu.'],['Klik SUDAH ORDER atau BELUM ORDER','Daftar menampilkan persis dealer yang dihitung di angka itu, dan EXPORT EXCEL ikut isinya.'],['Klik lagi','Melepas pilihan.']],
 kasus:'Cari dealer ACTIVE yang belum order: klik angka BELUM ORDER di baris ACTIVE, lalu hubungi dealer di daftar.'});})();
