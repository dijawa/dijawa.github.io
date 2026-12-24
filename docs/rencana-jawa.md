# Rencana peta Jawa dan Madura dari Merak sampai Ketapang

## Lanjut dari sini

Fase 0–13 sudah masuk ke `main`, terakhir lewat [PR #59](https://github.com/dijawa/dijawa.github.io/pull/59). Fase 14, fase terakhir rencana ini, selesai diuji di branch `feat/ujung-timur`. Daratan Jawa kini terisi dari Merak sampai Ketapang. Pulau Sapudi, Raas, Kangean, Masalembu, Bawean dan Karimunjawa belum ada dan bisa menjadi Fase 15.

Centang di daftar ini menandai fase yang sudah selesai dan diuji. Lihat tautan PR untuk memeriksa status penggabungan ke `main`.

- [x] [0. Fondasi teknis](#fase-0-fondasi-teknis) — [PR #48](https://github.com/dijawa/dijawa.github.io/pull/48)
- [x] [1. Banten](#fase-1-banten) — [PR #49](https://github.com/dijawa/dijawa.github.io/pull/49)
- [x] [2. Gunung dan Sukabumi](#fase-2-gunung-dan-sukabumi) — [PR #50](https://github.com/dijawa/dijawa.github.io/pull/50)
- [x] [3. Kereta jarak jauh dan lokal](#fase-3-kereta-jarak-jauh-dan-lokal) — [PR #51](https://github.com/dijawa/dijawa.github.io/pull/51)
- [x] [4. Priangan timur](#fase-4-priangan-timur) — [PR #52](https://github.com/dijawa/dijawa.github.io/pull/52)
- [x] [5. Jawa Tengah barat](#fase-5-jawa-tengah-barat) — [PR #53](https://github.com/dijawa/dijawa.github.io/pull/53)
- [x] [6. Semarang dan Kedu](#fase-6-semarang-dan-kedu) — [PR #54](https://github.com/dijawa/dijawa.github.io/pull/54)
- [x] [7. Yogyakarta dan Solo](#fase-7-yogyakarta-dan-solo) — [PR #54](https://github.com/dijawa/dijawa.github.io/pull/54)
- [x] [8. Muria dan Blora](#fase-8-muria-dan-blora) — [PR #54](https://github.com/dijawa/dijawa.github.io/pull/54)
- [x] [9. Madiun dan Pacitan](#fase-9-madiun-dan-pacitan) — [PR #55](https://github.com/dijawa/dijawa.github.io/pull/55)
- [x] [10. Surabaya](#fase-10-surabaya) — [PR #56](https://github.com/dijawa/dijawa.github.io/pull/56)
- [x] [11. Madura dan Jembatan Suramadu](#fase-11-madura-dan-jembatan-suramadu) — [PR #57](https://github.com/dijawa/dijawa.github.io/pull/57)
- [x] [12. Malang dan Kediri](#fase-12-malang-dan-kediri) — [PR #58](https://github.com/dijawa/dijawa.github.io/pull/58)
- [x] [13. Bromo dan Jember](#fase-13-bromo-dan-jember) — [PR #59](https://github.com/dijawa/dijawa.github.io/pull/59)
- [x] [14. Ujung timur sampai Ketapang](#fase-14-ujung-timur-sampai-ketapang)

## Cara mengerjakan satu fase

Urutan bergerak dari barat ke timur supaya daratan, jalan dan rel selalu tersambung. Madura menyusul Surabaya agar kedua ujung Suramadu punya daratan. Fase 0 dan 3 tidak menambah wilayah.

1. Periksa status Git, PR sebelumnya dan perubahan lokal. Gunakan **satu branch dan satu PR per fase**. Jangan masukkan perubahan lain ke PR.
2. Untuk wilayah baru, ikuti [panduan menambah wilayah](../README.md#menambah-wilayah). Tambahkan entri di akhir [daftar wilayah](../src/regions.json). Cocokkan nama kota dan kabupaten dengan `raw/adm2.json`. Wilayah lama mempertahankan lahannya. Wilayah baru mengisi sisanya. Pusat kota yang namanya tidak diawali “Kota”, misalnya Purwokerto, Cilacap, Kudus dan Jember, perlu kotak `towns` agar semua denah mulai 14 m² ikut.
3. Buat petak dengan `python -u tools/build_wilayah.py <id>`. Periksa batas daratan, pulau, pilihan kamera, pencarian, label, peta kecil, jalan satu arah, jembatan dan sambungan rel. Simpan model di `src/models/wilayah/<id>.js`. Cocokkan denah dan bentuk dengan peta serta foto, lalu periksa hasil render dari dekat dan jauh.
4. Tambahkan relief dan perjalanan sesuai rincian fase. Perpanjang jalur lintas batas sampai tepi daratan yang baru. Jalankan ulang pembuat data yang berubah sebelum membuat aplikasi. Di Windows, gunakan Python lingkungan proyek `raw/venv/Scripts/python.exe` bila tersedia.
5. Jalankan pemeriksaan di bawah. Catat ukuran aktual, jumlah petak, jumlah bangunan, hasil uji, rujukan, perkiraan, dan bagian yang terlewat di bagian fase terkait.
6. Pisahkan commit kode dari **satu commit data final** untuk seluruh petak, ikhtisar, dan data hasil pembuatan fase itu. Jangan menyimpan keluaran sementara dari `raw/`. Buka PR ke `main`, lalu perbarui status di awal dokumen sesudah penggabungan.

### Pemeriksaan sebelum membuka PR

```bash
npm run build
npm run check:models
node --test tools/*.test.mjs
npm run ukur
git diff --check
```

- Semua uji harus lolos. Uji juga syarat khusus di setiap fase. Periksa sambungan tanpa celah pada layar HP dan komputer, termasuk saat kamera mengikuti kendaraan.
- Targetkan kurang dari 3.000 petak per wilayah. Batas skrip 3.000 petak dan kisi 4.096 × 4.096. Jika perlu, bagi wilayah atau perbesar `cell`. Jangan tambah isi direktori lama `assets/metro/`.
- Bandingkan unduhan pertama Monas dengan hasil fase sebelumnya pada profil yang sama. Beban awal tidak boleh naik. Periksa juga bahwa data wilayah jauh baru dimuat saat perlu dan dilepas saat menjauh. Pengukuran peramban memerlukan Playwright dan Chromium.
- Periksa landmark yang sudah ada agar tidak muncul dua kali. Jika denah tidak ditemukan, catat yang dilewati beserta alasannya. Periksa khusus Candi Cangkuang, Kampung Naga, Telaga Sarangan dan Pantai Klayar.

## Fase 0. Fondasi teknis

- [x] Gunakan titik asal terdekat di [origin.js](../src/origin.js) agar geometri tetap teliti hingga 860 km dari Monas.
- [x] Perluas laut dan jangkauan kamera untuk bentang Jawa dan Madura sekitar 1.050 km. Batas sebelumnya 300 km untuk laut dan 540 km untuk kamera.
- [x] Satukan peta kecil, label dan pilihan kamera dalam daftar wilayah.
- [x] Satukan pembuatan wilayah di [build_wilayah.py](../tools/build_wilayah.py). Muat model landmark per wilayah saat diperlukan.
- [x] Uji wilayah tiruan pada x = 860.000 m untuk memeriksa ketelitian di ujung timur. Jalankan `node tools/fake-region.mjs FOLDER` hanya pada salinan situs.

## Fase 1. Banten

- [x] Isi Kota Cilegon, Kota Serang, Kabupaten Serang, Pandeglang, Lebak, dan Pulau Panaitan.
- [x] Sambungkan tol Jakarta–Merak dan rel ke peta lama. Sertakan tol Serang–Panimbang sampai Cileles. Lihat perjalanan lokal di Fase 3.
- [x] Buat Pelabuhan Merak, feri, dan Stasiun Merak.
- [x] Buat Masjid Agung Banten beserta menaranya, Keraton Surosowan, dan Benteng Speelwijk.
- [x] Periksa Museum Multatuli di Rangkasbitung dan buat Bendungan Karian.
- [x] Uji sambungan peta di simulasi layar HP dan komputer, jumlah petak di bawah 3.000, beban awal Monas, dan seluruh pengujian.

Seluruh 401 uji lokal lolos. Simulasi Chromium mencatat unduhan awal Monas sebesar 7,8 MB di profil Pixel 7 dan 21,0 MB di layar 1440 × 900. Ikhtisar rinci, petak dan model Banten baru dimuat saat mendekati wilayah. Pengukuran melewati perintah gambar WebGL, sehingga kelancaran tampilan di HP fisik masih perlu diperiksa.

### Data dan acuan bentuk

Fase ini menambah sekitar 7.950 km² setelah dikurangi wilayah lama, termasuk koridor KRL Rangkasbitung. Dari 1.654.869 denah Overture, 943.085 bangunan masuk ke 1.548 petak setelah penyaringan luas dan ukuran sisi. Data Banten dan modelnya berukuran 13,1 MB. Jalankan `python tools/build_wilayah.py banten` untuk membuat ulang wilayahnya.

Denah landmark dan garis pantai Merak mengikuti [OpenStreetMap](https://www.openstreetmap.org/copyright). Tinggi, detail fasad, tata ruang dalam reruntuhan dan relief bendungan adalah perkiraan. Lintasan feri memperagakan manuver di sekitar dermaga. Foto menjadi acuan pemodelan dan tidak disertakan dalam situs.

- [Terminal Sosoro](https://www.aliendc.com/post/alien-design-consultant-raih-penghargaan-indobuildtech-architecture-prize-2024) dan [Stasiun Merak](https://travel.kompas.com/read/2023/11/16/103600427/cara-naik-kereta-api-lokal-ke-stasiun-merak-untuk-pemula)
- [Masjid Agung Banten](https://abouttng.com/mengenal-sisi-unik-masjid-tertua-di-banten-masjid-agung-banten/) dan [menaranya](https://satpolpp.bantenprov.go.id/beritas/Mengenal-Sejarah-Masjid-Agung-Banten)
- [Keraton Surosowan](https://www.djkn.kemenkeu.go.id/kanwil-banten/baca-artikel/17595/Keraton-Surosowan-Peninggalan-Masa-Kejayaan-Kesultanan-Banten.html) dan [Benteng Speelwijk](https://tempat.org/destinasti-objek-wisata-benteng/)
- [Museum Multatuli](https://travel.kompas.com/read/2023/05/29/111100227/kenapa-museum-multatuli-dibangun-di-rangkasbitung-ini-penjelasannya) dan [Bendungan Karian](https://finance.detik.com/foto-bisnis/d-7727019/potret-bendungan-karian-yang-pasok-air-jakarta-jawa-barat)

## Fase 2. Gunung dan Sukabumi

- [x] Isi Kabupaten dan Kota Sukabumi, termasuk pesisir Palabuhanratu, Ciletuh dan Ujung Genteng.
- [x] Buat Stasiun Sukabumi, Gedung Juang ’45, Jembatan Gantung Situ Gunung dan Masjid Agung Palabuhanratu.
- [x] Hubungkan rel dari Bogor sampai Stasiun Sukabumi serta Tol Bocimi hingga pintu keluar Sukabumi Barat. Lihat layanan Pangrango di Fase 3.
- [x] Bentuk lereng atas Ciremai, Gede–Pangrango, Salak, Halimun, Tampomas, Burangrang, Malabar, Patuha, Karang dan Pulosari.
- [x] Periksa pandangan Ciremai dari Cirebon dan pertemuan tepi relief dengan tanah.
- [x] Periksa batas daratan, sambungan petak pada dua ukuran layar, jumlah petak, unduhan awal di Monas dan seluruh pengujian.

Tambahan wilayah seluas sekitar 4.216 km² memuat 489.427 bangunan dalam 806 petak. Penyaringan denah mengikuti batas 14 m² di kota dan 80 m² di kabupaten serta pemeriksaan ukuran sisi. Data dan model Sukabumi berukuran 7,8 MB. Sebanyak 747 segmen batas daratan mengikuti persis tepi lama dari Banten hingga Jawa Barat.

Seluruh 409 uji lokal lolos. Simulasi Chromium mencatat unduhan awal Monas sebesar 7,8 MB pada profil Pixel 7 dan 21,0 MB pada layar 1440 × 900. Petak dan model Sukabumi serta data ketinggian belum diunduh saat itu. Ikhtisar Jawa memakai lebih sedikit tingkat warna untuk kepadatan dan jalur pada kisi 512 m. Kisi rinci setiap wilayah tetap sama. Pengukuran unduhan melewati perintah gambar WebGL. Kelancaran di HP fisik belum diuji.

### Data dan acuan bentuk

Sepuluh relief memakai [Copernicus DEM GLO-30](https://dataspace.copernicus.eu/explore-data/data-collections/copernicus-contributing-missions/collections-description/COP-DEM) dengan [lisensi dan atribusi](../assets/CREDITS.txt). Ketinggian disampel setiap 90 m dan dibulatkan ke kelipatan 8 m. Mulai dari batas yang memisahkan gunung di sekitarnya, skrip mencoba kontur setiap 50 m hingga paling banyak 150 bangunan berada di lereng. Ciremai naik 1.656 m dari kontur 1.400 m. Kaki relief melandai sampai sedikit di bawah permukaan peta. Bangunan dan jalan tetap datar sehingga sebagian dapat tertutup lereng.

Denah dan jalur mengikuti OpenStreetMap untuk [stasiun](https://www.openstreetmap.org/way/285843873), [Gedung Juang](https://www.openstreetmap.org/way/1123676979), [masjid](https://www.openstreetmap.org/way/777966162) dan [jembatan](https://www.openstreetmap.org/way/1361608393). Bentang utama mengikuti [panjang 243 m dari pengelola Situ Gunung](https://situgunungbridge.com/id/jelajah/jembatan-gantung/). Tinggi bangunan, detail fasad dan relief lembah merupakan perkiraan. Lembah dibuat lebih dangkal agar kedua ujung jembatan menyatu dengan tanah datar.

Ruas Bocimi Seksi 3 mengikuti [pembukaan fungsional Desember 2026](https://www.detik.com/jabar/berita/d-8811735/tol-bocimi-seksi-3-dibuka-fungsional-pagi-ini-antrean-kendaraan-mengular) dan [arah operasi menuju Sukabumi Barat](https://bpjt.pu.go.id/kementerian-pu-siapkan-pembukaan-fungsional-jalan-tol-bogor-ciawi-sukabumi-bocimi-seksi-3-untuk-libur-nataru-2026-2027/). Simulasi memakai satu arah tetap tanpa mengikuti perubahan jam buka atau rekayasa lalu lintas di lapangan.

Untuk membuat ulang data, jalankan dari akar repositori dengan dependensi pembuat wilayah serta Rasterio dan SciPy. Daftar ruas Bocimi dalam `tools/bocimi.json` menyimpan ID jalur OpenStreetMap, tingkat jembatan, penanda jalur penghubung dan koordinat dalam meter.

```bash
python3 tools/build_wilayah.py sukabumi
python3 tools/build_mountains.py
npm run build
node --test tools/*.test.mjs
```

## Fase 3. Kereta jarak jauh dan lokal

- [x] Hubungkan Rangkasbitung–Merak, Bogor Paledang–Sukabumi, Gambir–Bandung lewat Padalarang serta Gambir dan Pasar Senen–Cirebon.
- [x] Ganti perjalanan bolak-balik sintetis dan jadwal Bandung Februari 2025 dengan pilihan perjalanan dari Gapeka 1 Desember 2026. Sertakan kereta yang masih berjalan setelah tengah malam.
- [x] Teruskan kereta arah timur sampai batas peta lewat Losari atau Ciledug. Pertahankan tujuan akhir di panel Transit. Kereta dari timur muncul di batas yang sama.
- [x] Periksa posisi, arah, waktu berhenti, pelacakan kamera dan sambungan wilayah. Pastikan KRL dan Whoosh tetap berjalan.
- [x] Buat ulang jaringan lengkap dan periksa unduhan awal di Monas. Tidak ada petak baru.
- [x] Setelah PR digabung, perbarui daftar di awal dokumen dan lanjut ke Priangan timur.

### Perjalanan dan cara menguji

| Lintas | Perjalanan per hari |
| --- | ---: |
| Commuter Line Merak | 14 |
| Pangrango | 8 |
| Commuter Line Bandung Raya, termasuk KA 403 sampai Purwakarta | 38 |
| Parahyangan | 10 |
| Jakarta–Cirebon dan perjalanan yang berlanjut ke timur | 45 |
| **Jumlah** | **115** |

Untuk menguji sambungan, atur jam ke **08.01 WIB**, buka **Transit → Kereta api → KA · Gambir – Cirebon – Losari** dan tekan **Ikuti kereta** pada Anggrek 2. Majukan waktu ke **09.33**. Kereta melintasi sambungan sekitar 09.33.07 di Kab. Indramayu. Di sekitar Cirebon Prujakan, kereta ke Losari harus terus melaju tanpa berbalik ke peron cabang selatan.

Hasil lokal di `feat/kereta-jawa` mencakup 411 uji yang lolos dan pemeriksaan model. Kamera tetap mengikuti Anggrek 2 sebelum dan sesudah sambungan pada layar simulasi 390 × 844 dan 1440 × 900. Situs berukuran 184,1 MB. Unduhan awal Monas terukur **7,7 MB di profil Pixel 7 dan 21,0 MB di komputer**. Pengukuran unduhan melewati perintah gambar WebGL. Pengujian kamera memakai WebGL. HP fisik belum diuji.

### Data dan batas simulasi

[Jadwal pilihan](../tools/gapeka_2026.json) mengacu pada kompilasi 168Railway untuk [KA penumpang](https://www.168railway.com/gapeka-2026/ka), [Merak](https://www.168railway.com/gapeka-2026/krl/merak) dan [Bandung Raya](https://www.168railway.com/gapeka-2026/krl/bandung-raya). Setiap baris menyimpan nomor, nama, urutan stasiun dan waktu WIB, serta nama terminus bila berada di luar peta. Simulasi mengulang perjalanan pilihan setiap hari. Waktu bertanda `?` pada Pangrango diinterpolasi menurut jarak rel dengan waktu berhenti 30 detik. Waktu dari atau ke batas peta memakai perkiraan 90 km/jam beserta percepatan atau pengereman. Posisi tidak memakai GPS.

Jalankan `python tools/build_transit.py` untuk seluruh jaringan, termasuk Whoosh, atau `python tools/build_kereta.py` untuk memperbarui KA konvensional dari jaringan yang sudah ada. Geometri memakai OpenStreetMap dan sebagian lintas KRL. Saat memperpanjang jalur ke timur, perbarui batas di [build_kereta.py](../tools/build_kereta.py), urutan stasiun, jadwal, dan uji di [transit.test.mjs](../tools/transit.test.mjs). Pertahankan ID stasiun yang terhubung ke model khusus.

## Fase 4. Priangan timur

- [x] Isi Kabupaten Garut, Kabupaten dan Kota Tasikmalaya, Kabupaten Ciamis, Kota Banjar dan Kabupaten Pangandaran.
- [x] Buat Masjid Agung Garut, Stasiun Garut, Cibatu dan Tasikmalaya, Jembatan Cirahong, Pantai Barat Pangandaran, Bandara Nusawiru, Candi Cangkuang dan Kampung Naga.
- [x] Bentuk relief Papandayan, Cikuray, Guntur, Galunggung–Telagabodas dan Sawal.
- [x] Sambungkan kereta Bandung–Banjar dan cabang Cibatu–Garut. Tol Getaci belum dimasukkan karena [proyek masih ditinjau Kementerian PU](https://www.antaranews.com/berita/5922488/kementerian-pu-review-proyek-tol-getaci-akan-libatkan-kemenkeu).
- [x] Ikuti kereta dari Bandung sampai Banjar dan periksa sambungan wilayah, jumlah petak serta unduhan awal di Monas.

### Hasil dan cara menguji

Wilayah tambahan sekitar 8.844 km² memuat 1.273.063 bangunan dan 103.638 ruas jalan dalam 1.640 petak. Kisi rinci berukuran 3.208 × 2.032 sel dengan sisi 48 m. Data dan model Priangan Timur berukuran 17,7 MB, seluruh situs 201,8 MB. Pemeriksaan batas menemukan 441 segmen yang sama dengan peta barat dan 471 dengan Cirebon, tanpa celah daratan. Pembulatan ke meter menyisakan tumpang tindih sekitar 0,16 m² di satu titik dan selisih 1 m pada ujung garis rel dekat Nagreg.

Seluruh 418 uji lokal dan pemeriksaan model lolos. Unduhan awal Monas turun dari 7,730 menjadi **7,727 MB** di profil Pixel 7 dan dari 20,957 menjadi **20,954 MB** di komputer. Ikhtisar Jawa menyimpan selisih koordinat batas dalam meter. Jaringan versi 4 menyimpan selisih koordinat KA konvensional dan TransJakarta dalam desimeter. Setelah dibaca kembali, koordinat tetap sama. Petak, model dan relief baru tidak ikut diunduh di Monas. Pengukuran unduhan melewati perintah gambar WebGL. Pemeriksaan kamera memakai WebGL pada layar simulasi 390 × 844 dan 1440 × 900. HP fisik belum diuji.

Atur waktu ke **08.01 WIB**, buka **Transit → Kereta api → KA · Bandung – Tasikmalaya – Banjar**, lalu pilih **Ikuti kereta** untuk Argo Wilis 10. Kereta melintasi batas dekat Nagreg sekitar 08.40.32, melewati dek atas Cirahong sekitar 10.34.17 dan berhenti di Banjar pukul 11.02–11.05. Tujuan tetap Surabaya Gubeng. Di Fase 5, perpanjang ujung lintasan di timur Banjar ke arah Meluwung dan Kroya.

### Data dan acuan bentuk

- [Commuter Line Garut](https://www.168railway.com/gapeka-2026/krl/garut) menambah enam perjalanan, termasuk KA 412 yang berakhir dan KA 423 yang berangkat di Cibatu. KA 386 dari Purwakarta melewati Cibatu pukul 09.32 dan tiba di Garut pukul 10.08. Dua belas perjalanan [KA penumpang](https://www.168railway.com/gapeka-2026/ka) lewat Banjar mencakup Argo Wilis, Malabar, Lodaya dan Pasundan. Totalnya 133 perjalanan pilihan per hari dengan batas simulasi seperti di Fase 3.
- Denah dan arah bangunan mengikuti OpenStreetMap. Foto [Masjid Agung Garut](https://jamdigital.co.id/masjid-agung-garut/), stasiun [Garut](https://commons.wikimedia.org/wiki/File:Passengers_of_Garut_Regional_Train_in_Garut_Station.jpg), [Cibatu](https://www.99.co/id/jelajah/review-stasiun-cibatu), [Tasikmalaya](https://kabartasikmalaya.pikiran-rakyat.com/kuliner/pr-3258554410/rekomendasi-tempat-makan-dekat-dengan-stasiun-tasikmalaya-harga-murah-dan-punya-cita-rasa-khas) dan [Bandara Nusawiru](https://www.mypangandaran.com/potret/read/139/bandara-nusawiru-satu-satunya-bandara-terbesar-di-kab-pangandaran) menjadi acuan bentuk. Pesawat di apron statis. Tinggi dan detail fasad merupakan perkiraan.
- [Candi Cangkuang](https://jelajahcagarbudaya.id/node/149) memakai ukuran dasar 4,7 × 4,7 m. Di [Kampung Naga](https://www.openstreetmap.org/node/13860344032), 106 rumah mengikuti posisi, ukuran dan arah denah yang terpetakan. Jumlah ini hanya mencakup model dalam diorama.
- [Jembatan Cirahong](https://www.kai.id/heritage/non-stasiun/jembatan-cirahong-penghubung-tasikmalaya-dan-ciamis) memakai dua dek sepanjang 202 m. Tanjakan dan tinggi dek disesuaikan dengan peta datar. Pasir dan perahu mengikuti 400 m [garis Pantai Barat Pangandaran](https://www.openstreetmap.org/way/1182240277). Lima relief memakai metode dan data Copernicus di Fase 2.

Untuk membuat ulang dari data jaringan yang sudah ada, jalankan perintah berikut dari akar repositori. Pembuat kereta memerlukan batas daratan Priangan Timur.

```bash
python -u tools/build_wilayah.py priangan
python tools/build_mountains.py
python tools/build_kereta.py
npm run build
```

## Fase 5. Jawa Tengah barat

- [x] Isi wilayah Brebes, Tegal, Pemalang, Pekalongan, Purbalingga, Banyumas, Cilacap, dan Nusakambangan.
- [x] Buat model Stasiun Tegal, Gedung Birao, Museum Batik Pekalongan, Stasiun Purwokerto, Menara Pandang Teratai, Stasiun Cilacap.
- [x] Bentuk relief Slamet.
- [x] Sambungkan kereta pantura sampai Pekalongan, Cirebon–Purwokerto–Kroya, Banjar–Kroya, Tegal–Prupuk dan Cilacap–Kroya. Tol Kanci–Pejagan–Pemalang–Batang sampai tepi timur Kabupaten Pekalongan. Kabupaten Batang masuk Fase 6, jadi sisa ruasnya menyusul di sana.
- [x] **Uji akhir** · Lintas utara dan selatan sama-sama sampai di tepi timur wilayah.

### Hasil dan cara menguji

Wilayah tambahan sekitar 9.429 km² memuat 2.211.126 bangunan dan 236.942 ruas jalan dalam 1.747 petak. Kisi rinci berukuran 2.888 × 2.400 sel dengan sisi 48 m. Data dan model Jawa Tengah Barat berukuran 27,5 MB, seluruh situs 229,3 MB. Pemeriksaan batas menemukan 313 segmen yang sama dengan Cirebon dan 381 dengan Priangan Timur. Tol, jalan nasional dan rel bertemu di kedua batas. Pembulatan ke meter dan penyederhanaan garis menyisakan celah atau selisih 1–5 m pada ujung beberapa ruas, terlihat dari dekat pada rel di jembatan Citanduy dekat Banjar.

Seluruh 426 uji lokal dan pemeriksaan model lolos. Unduhan awal Monas turun dari 7,727 menjadi **7,719 MB** di profil Pixel 7 dan dari 20,954 menjadi **20,946 MB** di komputer. Ikhtisar Jawa bertambah 19 KB, lalu ditutup dengan dua cara tanpa mengubah isi data: jaringan versi 5 menyimpan rel yang dipakai beberapa rute sekali saja, dan [squeeze.py](../tools/squeeze.py) memadatkan berkas awal dengan Zopfli. Petak, model dan relief baru tidak ikut diunduh di Monas. Pengukuran unduhan melewati perintah gambar WebGL. Pemeriksaan kamera memakai WebGL pada layar simulasi 390 × 844 dan 1440 × 900. HP fisik belum diuji.

Totalnya kini 276 perjalanan pilihan per hari, bertambah 143:

| Lintas | Perjalanan per hari |
| --- | ---: |
| Gambir dan Pasar Senen lewat Tegal ke Pekalongan dan timur | 84 |
| Gambir dan Pasar Senen lewat Purwokerto ke Kroya dan timur | 72 |
| Bandung–Banjar–Kroya | 22 |
| Gambir dan Pasar Senen lewat Bandung ke Sidareja dan Kroya | 6 |
| Tegal–Slawi–Purwokerto–Kroya | 8 |
| Cilacap–Maos–Kroya | 8 |
| Lintas lain dari fase sebelumnya | 76 |

Dua baris pertama juga memuat perjalanan yang hanya sampai atau berangkat dari Cirebon, Tegal, Brebes dan Purwokerto.

- **Utara** · Atur waktu ke **11.57 WIB** dan ikuti Anggrek 2 di timur Stasiun Pekalongan. Kereta mencapai tepi peta pukul 11.58.01. Sambungan di Losari dilewati sekitar 10.55. Jadwal mencatat Losari pukul 10.56.
- **Selatan** · Atur waktu ke **12.22 WIB** dan ikuti Argo Wilis 10 di timur Tambak. Kereta mencapai tepi peta sekitar 12.23. Sambungan di timur Banjar dilewati sekitar 11.16.

### Data dan acuan bentuk

- Jadwal memakai [KA penumpang Gapeka 2026 dari 168Railway](https://www.168railway.com/gapeka-2026/ka). Kereta yang berganti nomor saat berbalik arah, misalnya di Kroya dan Tegal, tampil sebagai dua perjalanan. Kereta fakultatif tidak ikut. Waktu di tepi peta dihitung dari jam lewat Pekalongan dan Batang atau Tambak dan Ijo. Di luar itu, laju antarstasiun berhenti dibuat merata.
- Denah dan arah bangunan mengikuti OpenStreetMap. Foto [Stasiun Tegal](https://www.goodnewsfromindonesia.id/2024/12/27/wajah-baru-stasiun-tegal-taman-indah-dan-trotoar-berwarna-warni-sambut-pengunjung), [Gedung Birao](https://mojok.co/terminal/gedung-birao-tegal-kembaran-lawang-sewu-yang-bernasib-sial/), [Museum Batik Pekalongan](https://www.indonesia.travel/gb/en/destination/java/central-java/uptd-museum-batik-pekalongan), stasiun [Purwokerto](https://en.wikipedia.org/wiki/Purwokerto_railway_station) dan [Cilacap](https://en.wikipedia.org/wiki/Cilacap_railway_station), serta [Menara Teratai](https://www.goodnewsfromindonesia.id/2022/11/01/berkunjung-ke-menara-pandang-teratai-purwokerto-ikon-baru-kota-satria-yang-lagi-hits) menjadi acuan bentuk. Tinggi dan detail fasad merupakan perkiraan.
- Menara Teratai belum punya denah di OpenStreetMap. Letaknya memakai titik peta, ukuran dasarnya diperkirakan dari foto, dan tingginya 117 m. [Sumber provinsi](https://visitjawatengah.jatengprov.go.id/en/destinations/menara-teratai-lotus-tower) menyebut 114 m, sumber lain sekitar 117 m.
- Hall Timur dan jembatan penyeberangan Stasiun Purwokerto belum dibuat.
- Purwokerto, Cilacap, Brebes, Slawi, Pemalang dan Purbalingga bukan “Kota …”, jadi memakai kotak `towns` agar denah mulai 14 m² ikut.
- Relief Slamet mulai dari kontur 1.850 m dan naik 1.568 m, dengan metode dan data Copernicus di Fase 2.

Pembuat kereta memerlukan batas daratan Jawa Tengah Barat. Untuk membuat ulang, jalankan perintah berikut dari akar repositori.

```bash
python -u tools/build_wilayah.py jatengbarat
python tools/build_mountains.py
python tools/build_kereta.py
npm run build
```

## Fase 6. Semarang dan Kedu

- [x] Isi wilayah Batang, Kendal, Semarang, Salatiga, Temanggung, Wonosobo, Banjarnegara, Kebumen, Purworejo, Magelang.
- [x] Buat model Lawang Sewu, Tugu Muda, Gereja Blenduk, Stasiun Tawang, Sam Poo Kong, Masjid Agung Jawa Tengah, Tanjung Emas, Bandara Ahmad Yani, Borobudur, Mendut, Pawon, Candi Arjuna Dieng.
- [x] Bentuk relief Sindoro, Sumbing, Ungaran, Telomoyo, Prau. Dataran tinggi Dieng tetap datar.
- [x] Sambungkan kereta Pekalongan–Semarang dan Kroya–Kutoarjo. Kereta kini melewati ujung lama di antara Pekalongan dan Batang serta Tambak dan Ijo. Lanjutkan tol dari tepi timur Kabupaten Pekalongan lewat Batang, lalu Tol Batang–Semarang, Semarang–Solo, dan bagian Yogyakarta–Bawen yang sudah dibuka.
- [x] **Uji akhir** · Pastikan Kota Semarang memakai semua denah bangunannya.

### Hasil dan cara menguji

Wilayah tambahan sekitar 9.934 km² memuat 2.667.224 bangunan dan 348.877 ruas jalan dalam 1.847 petak. Kisi rinci berukuran 3.024 × 2.472 sel dengan sisi 48 m. Batasnya berbagi 818 segmen dengan Jawa Tengah Barat. Tol, jalan nasional dan rel bertemu di kedua sisi.

Data dan model berukuran 37,2 MB untuk Semarang dan Kedu, 41,4 MB untuk Yogyakarta dan Solo, serta 23,0 MB untuk Muria dan Blora. Seluruh situs kini 330,8 MB. Sebanyak 441 uji lokal dan pemeriksaan model lolos.

Unduhan awal Monas turun dari 7,719 menjadi **7,691 MB** di profil Pixel 7 dan dari 20,946 menjadi **20,918 MB** di komputer. Ikhtisar Jawa, relief dan jaringan kereta bertambah sekitar 121 KB untuk ketiga fase. Tambahan itu ditutup dengan memadatkan ulang tujuh berkas awal memakai [squeeze.py](../tools/squeeze.py) tanpa mengubah isinya, dan menyimpan ikhtisar Jawa per lapisan. Petak dan model baru tidak ikut diunduh di Monas. Pengukuran unduhan melewati perintah gambar WebGL. Tampilan diperiksa di peramban otomatis tanpa GPU. HP fisik belum diuji.

Jaringan kereta kini memuat **418 perjalanan pilihan per hari**, bertambah 142 dari Fase 5:

| Lintas | Perjalanan per hari |
| --- | ---: |
| Gambir dan Pasar Senen lewat Semarang ke Cepu | 60 |
| Gambir dan Pasar Senen lewat Semarang dan Gundih ke Solo | 10 |
| Gambir dan Pasar Senen lewat Purwokerto ke Yogyakarta dan Solo | 72 |
| Bandung–Banjar–Yogyakarta–Solo | 22 |
| Gambir dan Pasar Senen lewat Bandung ke Kroya | 6 |
| Tegal ke Semarang dan Cepu, serta lewat Gundih ke Solo | 29 |
| Tegal dan Cilacap lewat Kroya ke Solo | 16 |
| Kutoarjo dan Yogyakarta ke Solo dan Sragen | 22 |
| KRL Yogyakarta–Palur | 27 |
| Prameks Yogyakarta–Kutoarjo | 10 |
| KA Bandara YIA | 50 |
| KA Bandara Adi Soemarmo | 10 |
| Batara Kresna Purwosari–Wonogiri | 8 |
| Lintas lain di Jawa Barat dan Banten | 76 |

- **Utara** · Atur waktu ke **12.00 WIB** dan ikuti Anggrek 2. Kereta melewati batas lama di timur Pekalongan sekitar 12.01, berhenti di Semarang Tawang pukul 12.54, lalu keluar peta di timur Cepu pukul 14.29.45.
- **Selatan** · Atur waktu ke **12.22 WIB** dan ikuti Argo Wilis 10. Kereta melewati batas lama di timur Tambak sekitar 12.23, berhenti di Yogyakarta pukul 13.47 dan Solo Balapan pukul 14.30, lalu keluar peta di timur Kedungbanteng sekitar 15.01.

Sekitar titik tengah Kota Semarang, petak dalam jarak 5 km memuat lebih dari 150.000 bangunan. Semua denah mulai 14 m² ikut di dalam batas kota.

### Data dan acuan bentuk

- Jadwal memakai [KA penumpang Gapeka 2026 dari 168Railway](https://www.168railway.com/gapeka-2026/ka). Kereta fakultatif tidak ikut. Kereta Bandara Adi Soemarmo berbalik di Solo Balapan, jadi tampil sebagai dua perjalanan. Empat perjalanan Blorasura dilewati karena hanya memiliki satu stasiun di dalam peta. Waktu di tepi peta dihitung dari jam lewat Cepu dan Tobo atau Kedungbanteng dan Walikukun.
- Tol Yogyakarta–Bawen memuat seksi Bawen–Ambarawa, yang [dibuka untuk libur akhir tahun mulai 18 Desember 2026](https://koran-jakarta.com/2026-12-13/natal-tahun-baru-nikmati-tol-baru-bawen-yogyakarta). Seksi lain mengikuti isi OpenStreetMap saat data diambil.
- Relief mulai dari kontur 1.700 m untuk Sindoro dan Sumbing, 2.150 m untuk Prau, 1.200 m untuk Ungaran dan 1.350 m untuk Telomoyo, dengan metode dan data Copernicus di Fase 2.
- Denah dan arah landmark mengikuti OpenStreetMap, tinggi dan detail fasad diperkirakan dari foto. Lawang Sewu, Stasiun Tawang, Sam Poo Kong, Borobudur, Mendut dan Candi Arjuna mengikuti foto Wikimedia Commons. Gereja Blenduk dan Pawon mengikuti foto di Google Maps. [Tugu Muda](https://kebudayaan.kemdikbud.go.id/bpcbjateng/monumen-tugu-muda-penting-bagi-masyarakat-semarang/) setinggi 14 m. [Masjid Agung Jawa Tengah](https://travel.kompas.com/read/2023/04/05/184600327/mengenal-masjid-agung-jawa-tengah-sejarah-hingga-arsitektur-?page=all) memakai menara 62 m dan Menara Al Husna 99 m. Terminal [Bandara Ahmad Yani](https://ahmadyani-airport.id/id/publikasi/download/762/20180604_BOOKLET%20SRG%202018_FINAL.pdf) mengikuti buklet bandaranya.
- Borobudur memuat 72 stupa berlubang. Relief dindingnya tidak dibuat, dan jumlah relung hanya mendekati.
- Terminal penumpang Tanjung Emas paling lemah acuannya. Denah dan atapnya dari peta dan satelit, sedangkan muka, tinggi dan tulisannya merupakan dugaan.

## Fase 7. Yogyakarta dan Solo

- [x] Isi wilayah seluruh DIY, Klaten, Boyolali, Surakarta, Sukoharjo, Karanganyar, Sragen, Wonogiri.
- [x] Buat model Tugu, Malioboro, Keraton Yogyakarta, Taman Sari, Prambanan, Sewu, Ratu Boko, Bandara YIA, Solo Balapan, Keraton Surakarta, Mangkunegaran, Masjid Sheikh Zayed, Candi Sukuh dan Cetho.
- [x] Bentuk relief Merapi dan Merbabu.
- [x] Sambungkan KRL Yogyakarta–Palur, Prameks, KA bandara, Purwosari–Wonogiri. Tol Solo–Ngawi dan bagian Solo–Yogyakarta yang sudah dibuka.
- [x] **Uji akhir** · Pastikan Merapi terlihat dari Kota Yogyakarta dan KRL berjalan sampai Palur.

### Hasil dan cara menguji

Wilayah tambahan sekitar 9.246 km² memuat 3.152.931 bangunan dan 575.470 ruas jalan dalam 1.725 petak. Kisi rinci berukuran 3.120 × 2.496 sel dengan sisi 48 m. Batasnya berbagi 802 segmen dengan Semarang dan Kedu.

- **Merapi dari Yogyakarta** · Lihat ke utara dari atas kota dengan kamera rendah. Merapi, Merbabu dan Telomoyo tampak berurutan di belakang kota.
- **KRL sampai Palur** · Atur waktu ke **05.40 WIB**, buka **Transit → Kereta api → KA · KRL Yogyakarta – Palur**, lalu pilih **Ikuti kereta**. KRL 720 berangkat dari Yogyakarta pukul 04.55. Rangkaiannya memakai model KRL yang sama dengan di Jakarta.
- **Wonogiri** · Batara Kresna 527 berangkat pukul 07.30 dan tiba di Purwosari pukul 08.30 dengan tiga kereta.

### Data dan acuan bentuk

- Jadwal lokal memakai halaman 168Railway untuk [KRL Yogyakarta](https://www.168railway.com/gapeka-2026/krl/yogyakarta), [Prameks](https://www.168railway.com/gapeka-2026/krl/prameks) dan [KA Bandara YIA](https://www.168railway.com/gapeka-2026/krl/yia). Delapan perjalanan Batara Kresna cocok dengan [jadwal mulai 1 Desember 2026](https://www.goodnewsfromindonesia.id/network/content/jadwal-terbaru-ka-batara-kresna-mulai-1-desember-2026-8-kali-perjalanan-solowonogiri-setiap-hari-8jMMNO).
- Tol Solo–Yogyakarta berakhir di Prambanan. Ruas [Prambanan–Purwomartani](https://finance.detik.com/infrastruktur/d-8610250/tol-jogja-solo-dibuka-libur-nataru-2027-begini-progresnya) belum ada di data jalan yang dipakai, jadi dilewati. Periksa lagi saat data diperbarui.
- Relief mulai dari kontur 1.650 m untuk Merapi dan 1.800 m untuk Merbabu, dengan metode dan data Copernicus di Fase 2.
- Denah dan arah landmark mengikuti OpenStreetMap dan citra satelit, tinggi dan detail fasad diperkirakan dari foto. Acuannya mencakup [Tugu Yogyakarta](https://id.wikipedia.org/wiki/Tugu_Yogyakarta), [Pasar Beringharjo](https://id.wikipedia.org/wiki/Pasar_Beringharjo), [Taman Sari](https://id.wikipedia.org/wiki/Taman_Sari_Yogyakarta), stasiun [Yogyakarta](https://id.wikipedia.org/wiki/Stasiun_Yogyakarta) dan [Solo Balapan](https://id.wikipedia.org/wiki/Stasiun_Solo_Balapan), [Prambanan](https://en.wikipedia.org/wiki/Prambanan), [Sewu](https://en.wikipedia.org/wiki/Sewu), [Ratu Boko](https://en.wikipedia.org/wiki/Ratu_Boko), [Bandara YIA](https://regional.kompas.com/read/2019/04/26/15574601/berita-foto-kemegahan-bandara-interasional-yogyakarta), [Keraton Surakarta](https://id.wikipedia.org/wiki/Keraton_Surakarta_Hadiningrat), [Mangkunegaran](https://id.wikipedia.org/wiki/Pura_Mangkunegaran), [Masjid Sheikh Zayed](https://www.goodnewsfromindonesia.id/2025/11/12/masjid-raya-sheikh-zayed-solo-hadiah-dari-uea-yang-jadi-simbol-persahabatan-dengan-indonesia), [Candi Sukuh](https://en.wikipedia.org/wiki/Candi_Sukuh) dan [Cetho](https://en.wikipedia.org/wiki/Candi_Cetho). Keraton Yogyakarta dan Teras Malioboro mengikuti foto di Google Maps.
- Malioboro diwakili Teras Malioboro 1 dan Pasar Beringharjo. Papan jalan dan gapuranya dilewati karena letak pastinya tidak ditemukan.
- Puncak Candi Siwa 47 m. Letak candi perwara yang utuh dan yang runtuh di Prambanan dan Sewu hanya mendekati. Teras Ratu Boko, Sukuh dan Cetho dipangkas karena peta datar.
- Bandara YIA belum memiliki menara ATC. Terowongan Taman Sari serta Pagelaran dan Siti Hinggil Keraton Surakarta tidak dibuat.

## Fase 8. Muria dan Blora

- [x] Isi wilayah Demak, Jepara, Kudus, Pati, Rembang, Grobogan, Blora.
- [x] Buat model Masjid Agung Demak, Menara Kudus, Museum Kretek, Museum Kartini, Masjid Jami Lasem, Lawang Ombo, Bledug Kuwu, Stasiun Cepu.
- [x] Bentuk relief Muria dan Lasem.
- [x] Sambungkan kereta Semarang–Cepu dan Brumbung–Gundih–Solo. Tol Semarang–Demak hanya Sayung–Demak, karena seksi Kaligawe–Sayung [masih dibangun](https://economy.okezone.com/read/2026/10/24/320/3250004/tol-semarang-demak-capai-79-42-persen-rampung-akhir-2027).
- [x] **Uji akhir** · Pastikan desa tampak terisi. Di sini OSM baru memuat 16 persen dari bangunan yang ada di Overture.

### Hasil dan cara menguji

Wilayah tambahan sekitar 9.040 km² memuat 1.697.442 bangunan dan 233.766 ruas jalan dalam 1.674 petak. Kisi rinci berukuran 2.856 × 2.264 sel dengan sisi 48 m. Batasnya berbagi 318 segmen dengan Semarang dan Kedu serta 609 dengan Yogyakarta dan Solo. Lebih dari 85 persen petak memuat lebih dari 50 bangunan, sehingga desa di Blora dan Grobogan tampak terisi.

Batas kabupaten melompati bagian tengah Waduk Kedung Ombo. [build_wilayah.py](../tools/build_wilayah.py) kini mengisi lubang seperti itu, jadi waduknya tampil utuh dan bukan laut. Kepulauan Karimunjawa belum dimasukkan karena letaknya sekitar 80 km dari pantai.

### Data dan acuan bentuk

- Denah dan arah bangunan mengikuti OpenStreetMap, tinggi dan detail fasad diperkirakan dari foto. Acuan bentuknya mencakup [Museum R.A. Kartini Jepara](https://www.indonesia.travel/id-id/destination/java/central-java/museum-ra-kartini/) dan [Rembang](https://www.indonesia.travel/id-id/destination/java/central-java/museum-ra-kartini-rembang/), [Masjid Jami’ Lasem](https://www.indonesia.travel/de-en/muslim-friendly-travel/attraction/masjid-jami-lasem), [Lawang Ombo](https://batiktulisklasik.blogspot.com/2025/07/lawang-ombo-is-characteristic-18th-century-chinese-javanese-style-house-in-soditan.html), [Bledug Kuwu](https://www.goodnewsfromindonesia.id/2022/04/09/bledug-kuwu-fenomena-semburan-lumpur-dan-pengolahan-garam-di-jawa-tengah) dan [Stasiun Cepu](https://mojok.co/terminal/stasiun-cepu-blora-stasiun-kecil-di-jalur-pantura-timur-yang-nggak-bisa-disepelekan/). Masjid Agung Demak, Menara Kudus, Museum Kretek dan Tugu Kartini mengikuti foto di halaman tempat Google Maps.
- Letak gapura Museum Jepara, arah hadap Tugu Kartini dan muka Stasiun Cepu di sisi jalan merupakan dugaan. Masjid Lasem memakai wujud terbarunya, bukan kubah hijau di foto lama.
- Bledug Kuwu memuat dua kawah pada hamparan lumpur 240 × 120 m, lebih kecil dari aslinya. Kawah ketiga, museum di samping Masjid Agung Demak dan gerbang kuning Lawang Ombo dilewati.
- Relief mulai dari kontur 800 m untuk Muria dan 400 m untuk Lasem, dengan metode dan data Copernicus di Fase 2.

Untuk membuat ulang ketiga wilayah, jalankan perintah berikut dari akar repositori. Urutannya penting karena wilayah baru mengisi sisa lahan wilayah sebelumnya.

```bash
python -u tools/build_wilayah.py semarang
python -u tools/build_wilayah.py jogjasolo
python -u tools/build_wilayah.py muria
python tools/build_mountains.py
python tools/build_kereta.py
npm run build
```

## Fase 9. Madiun dan Pacitan

- [x] Isi wilayah Ngawi, Magetan, Madiun, Ponorogo, Pacitan, Trenggalek, Tulungagung, Nganjuk.
- [x] Buat model Benteng Van den Bosch, Stasiun Madiun, Pahlawan Street Center, Masjid Agung Ponorogo, Telaga Sarangan, Bendungan Tugu.
- [x] Bentuk relief Lawu, yang tapaknya melintasi batas Jawa Tengah.
- [x] Sambungkan kereta Solo–Madiun–Kertosono dan Tol Solo–Ngawi–Kertosono.
- [x] **Uji akhir** · Pastikan Ponorogo tampak terisi. OSM hanya memuat sekitar 1 persen bangunannya.

### Hasil dan cara menguji

Wilayah `madiun` mencakup delapan kabupaten dan Kota Madiun, sekitar 9.809 km². Ada 1.930.629 bangunan dan 197.654 potongan jalan dalam 1.850 petak. Kisi rinci berukuran 2.952 × 2.648 sel dengan sisi 48 m. Denah Overture 16 Desember 2026 mengisi Ponorogo hingga ke luar kota. Ada sekitar 267.575 bangunan di dalam batas Kabupaten Ponorogo pada peta, termasuk 46.898 dalam radius 3,5 km dari alun-alun.

Batas barat berbagi 736 segmen dengan Yogyakarta dan Solo serta 251 dengan Muria dan Blora. Pemeriksaan geometri tidak menemukan celah. Pembulatan menyisakan tumpang tindih sekitar 11 m². Titik rel di dekat Walikukun diselaraskan dengan ujung rel dari Sragen. Pembuat petak mempertahankan penghubung pendek 1–5 m di rel dan tol. Seluruh 517 potongan jalan tol utama dan 96 potongan akses di wilayah baru memiliki arah lalu lintas.

Untuk memeriksa sambungan, atur waktu ke 08.01 WIB dan pilih **Transit → Kereta api → Bandung – Yogyakarta – Solo – Madiun – Kertosono**. Ikuti **Argo Wilis 10** dan majukan waktu ke 14.59 WIB. Kamera melintasi batas Sragen–Ngawi sekitar 14.59.43. Kereta berhenti di Madiun pukul 15.35–15.40 dan Kertosono pukul 16.24–16.26. Uji kamera di Chrome memakai simulasi layar 390 × 844 dan 1.440 × 900, tanpa HP fisik.

Pembuatan aplikasi dan pemeriksaan model berhasil. Semua 446 tes lulus. Berkas wilayah baru berukuran 25,6 MB dan seluruh situs 356,1 MB. Pada pengukuran jaringan Chrome lokal dengan penggambaran WebGL dinonaktifkan, unduhan pertama Monas turun dari 7,69 menjadi 7,38 MB di profil Pixel 7 dan dari 20,92 menjadi 20,61 MB di komputer. Data Madiun dan relief gunung belum dimuat di Monas. Pemadatan ulang `data/metro.bin.gz` menghemat 345.741 byte dengan isi yang sama setelah diekstrak.

### Data dan acuan bentuk

- Denah mengikuti OpenStreetMap. Tinggi bangunan dan detail fasad diperkirakan dari foto [Benteng Van den Bosch](https://www.detik.com/jatim/wisata/d-8067377/benteng-van-den-bosch-jejak-sejarah-kemerdekaan-di-jawa-timur), [Stasiun Madiun](https://radartulungagung.jawapos.com/mataraman-raya/765964672/yuk-kenalan-dengan-4-stasiun-kereta-api-di-madiun-raya-nomor-2-dan-4-hanya-untuk-persilangan), [Pahlawan Street Center](https://travel.detik.com/cerita-perjalanan/d-7512301/dulunya-dihujat-ikon-ikon-dunia-di-madiun-tetap-ramai-hingga-kini) dan [Masjid Agung Ponorogo](https://www.idntimes.com/travel/destination/wisata-religi-ponorogo-yang-bersejarah-00-z5hk4-v3nz4z).
- [Telaga Sarangan](https://www.detik.com/jatim/budaya/d-6398326/legenda-telaga-sarangan-magetan-tempat-kiai-dan-nyai-pasir-moksa/amp) memakai [garis tepi](https://www.openstreetmap.org/way/113447139) dan [pulau](https://www.openstreetmap.org/way/113447122) OSM. Perahu diam. Sarangan hanya memiliki satu model. Pantai Klayar belum memiliki model tersendiri. Bentuk [Bendungan Tugu](https://sda.pu.go.id/balai/bbwsbrantas/detail_gallery_infrastructure/4a69e84a-0d2c-4d0d-9bbc-2b2855231e95) mengikuti [denah OSM](https://www.openstreetmap.org/relation/18360245) dengan tinggi dikurangi agar sesuai dengan tanah datar.
- Lereng atas Lawu memakai Copernicus DEM GLO-30 mulai kontur 1.800 m di kedua sisi perbatasan. Jalan dan bangunan tetap di bidang datar. Candi Sukuh dan Cetho tetap berada di kelompok Yogyakarta dan Solo.
- Dari 418 perjalanan pilihan, 70 diperpanjang mengikuti [Gapeka 2026](https://168railway.com/storage/gapeka-2026/pdf/jadwal-gapeka-2026-per-stasiun.pdf#page=68), termasuk [Argo Wilis 10](https://www.168railway.com/gapeka-2026/ka/10-argo-wilis). Sebanyak 12 perjalanan berawal atau berakhir di Madiun atau Caruban. Sisanya memakai ujung rel yang sama di batas peta dekat Brantas, sekitar 1 km di timur Kertosono. Posisi di antara stasiun dan waktu melintasi batas merupakan perkiraan dari jadwal. Pada Fase 10 dan 12, pisahkan perjalanan menuju Jombang dan Kediri sesuai tujuan masing-masing.

Untuk membuat ulang data Fase 9, jalankan perintah berikut. Jalankan `python tools/squeeze.py` hanya jika data dasar Jabodetabek dibuat ulang, sesudah perubahan terakhir pada data itu.

```bash
python -u tools/build_wilayah.py madiun
python tools/build_mountains.py
python tools/build_kereta.py
npm run build
```

## Fase 10. Surabaya

- [x] Isi Kabupaten Tuban, Bojonegoro, Lamongan, Gresik, Sidoarjo, Mojokerto dan Jombang, serta Kota Surabaya dan Kota Mojokerto.
- [x] Buat Tugu Pahlawan, Hotel Majapahit, Grahadi, Stasiun Gubeng dan Pasar Turi, Masjid Al-Akbar, Masjid Sunan Ampel, Jembatan Suroboyo, Tanjung Perak, Gelora Bung Tomo, Bandara Juanda dan Museum Majapahit.
- [x] Sambungkan kereta Cepu–Pasar Turi, Kertosono–Surabaya, Sidoarjo–Tarik dan Surabaya–Bangil serta tol Kertosono–Surabaya, Surabaya–Gempol, Surabaya–Gresik, Krian–Manyar dan Waru–Juanda.
- [x] Ikuti kereta Jakarta–Surabaya lewat jalur utara hingga Pasar Turi. Jembatan Suramadu tetap masuk Fase 11.

### Hasil dan cara menguji

Pilih **Merak sampai Surabaya** untuk melihat cakupan peta atau **Surabaya dan Sekitarnya** untuk membuka wilayah baru. Wilayah ini menambah sekitar 10.352 km², 2.711.391 bangunan dan 350.244 potongan jalan serta rel dalam 1.909 petak. Kisi rinci berukuran 3.384 × 2.432 sel dengan sisi 48 m. Batas bersama mencakup sedikitnya 523 segmen dengan Muria dan 394 dengan Madiun. Pemeriksaan poligon tidak menemukan celah. Tumpang tindih setelah pembulatan sekitar 640 m².

Sebagian Kabupaten Pasuruan masuk lebih awal agar tol sampai Gempol dan rel sampai Bangil. Batasnya ada di `districtClips` pada entri Surabaya. Saat membangun Fase 12, masukkan seluruh Kabupaten Pasuruan dan biarkan pembuat wilayah mengurangi lahan yang sudah terisi. Perjalanan ke Kediri, Blitar dan Malang masih berhenti di batas peta dekat Kertosono.

Atur jam ke 08.01 WIB dan pilih **Transit → Kereta api → Gambir – Semarang – Cepu – Surabaya Pasarturi**. Ikuti **Anggrek 2**, lalu majukan jam ke 14.29 WIB. Kereta melintasi batas dekat Cepu sekitar 14.29.06 dan tiba di Pasar Turi pukul 15.59. Di jalur selatan, **Argo Wilis 10** melanjutkan perjalanan dari Kertosono ke Gubeng. **Jenggala 496** melewati Tarik dan Sidoarjo, sedangkan **Jenggala 485** lewat Krian.

Seluruh 451 uji lokal, build dan pemeriksaan model berhasil. Kedua profil Chrome, 390 × 844 dan 1.440 × 900, mempertahankan kamera pada Anggrek 2 saat melintasi batas hingga mendekati peron. Kedua belas landmark diperiksa di aplikasi. Kelancaran pada HP fisik belum diukur.

Ukuran situs 389,3 MB, termasuk 33,6 MB untuk Surabaya. Chrome lokal dengan perintah gambar WebGL dinonaktifkan mengukur unduhan pertama Monas sebesar 7,03 MB di profil Pixel 7 dan 20,25 MB di komputer, turun dari 7,38 MB dan 20,61 MB. Surabaya belum diunduh saat itu. Perjalanan kamera langsung ke Pasar Turi mengunduh sekitar 14,3 MB lagi, termasuk ikhtisar wilayah di sepanjang lintasan. Pemisahan dua kanal kisi Jabodetabek sebelum pemadatan menghemat 400.540 byte. Setelah disusun kembali, seluruh nilai kisi sama dengan Fase 9.

### Sumber dan batas simulasi

- Denah mengikuti [OpenStreetMap](https://www.openstreetmap.org/copyright), termasuk [Grahadi](https://www.openstreetmap.org/way/185059885), [Stasiun Gubeng](https://www.openstreetmap.org/way/314689113) dan [terminal Juanda](https://www.openstreetmap.org/way/177630771). Acuan visual mencakup [Hotel Majapahit](https://commons.wikimedia.org/wiki/File:Gedung_Hotel_Majapahit_(tengah).jpg), [Pasar Turi](https://commons.wikimedia.org/wiki/File:Stasiun_Pasar_Turi.jpg), [Jembatan Suroboyo](https://commons.wikimedia.org/wiki/File:Jembatan_suroboyo_kenjeran.jpg) dan [Gelora Bung Tomo](https://commons.wikimedia.org/wiki/File:Stadion_Bung_Tomo_Surabaya.jpg). Tinggi, fasad, struktur atap dan detail peron merupakan perkiraan. Juanda menampilkan terminal, apron dan landasan. Tanjung Perak berfokus pada terminal penumpang Gapura Surya Nusantara.
- Acuan jadwal mengikuti Gapeka 1 Desember 2026, termasuk [Anggrek 2](https://www.168railway.com/gapeka-2026/ka/2-anggrek), [Jenggala](https://www.168railway.com/gapeka-2026/krl/jenggala) dan [Supas](https://www.168railway.com/gapeka-2026/krl/supas). Dari 418 perjalanan sebelumnya, 68 berubah. Sebelas perjalanan Jenggala lewat Gubeng dan delapan Supas menambah jumlah menjadi 437 perjalanan pilihan. Cabang Jenggala ke Indro dan Babat belum disimulasikan. Waktu antara stasiun dan di batas daratan adalah perkiraan.

Untuk membuat ulang data, jalankan perintah berikut. Jika data dasar Jabodetabek dibuat ulang, jalankan `python tools/squeeze.py` sesudah perubahan terakhir pada data dasar.

```bash
python -u tools/build_wilayah.py surabaya
python tools/build_kereta.py
npm run build
```

## Fase 11. Madura dan Jembatan Suramadu

- [x] Isi wilayah Bangkalan, Sampang, Pamekasan dan Sumenep, beserta Poteran, Giligenting, Giliraja, Gili Iyang dan Mandangin.
- [x] Buat sepuluh model, yaitu Jembatan Suramadu, Pelabuhan Kamal, Masjid Agung Bangkalan, Universitas Trunojoyo Madura, Alun-Alun Sampang dan Pamekasan, Stadion Gelora Ratu Pamelingan, Keraton Sumenep, Masjid Agung Sumenep dan Pelabuhan Kalianget.
- [x] Sambungkan jalan Suramadu utuh dari Surabaya ke Bangkalan tanpa menambahkan kereta.
- [x] Kecualikan Sapudi, Raas, Kangean dan Masalembu dengan batas jarak pulau 10 km.
- [x] Periksa sambungan di kedua ujung Suramadu, lalu lintas dua arah dan kepadatan bangunan desa.
- [x] Tambahkan Pelabuhan Ujung di Surabaya dan simulasi KMP Jokotole dua arah dengan pilihan jadwal, pemutaran 30× dan kamera pengikut di menu Transit.

### Hasil dan pengujian

Peta mencakup 4.564 km², 895 petak dan 856.685 bangunan. Kisi 3.520 × 1.064 memakai sel 48 meter. Empat kotak pusat kota memuat denah Overture mulai 14 m² dan daerah lainnya mulai 80 m². Pembuat wilayah mempertahankan selat di Kalianget dengan melewati langkah penyatuan batas darat untuk Madura. Enam daratan tetap terpisah.

Build, pemeriksaan model, seluruh 456 uji Node dan `git diff --check` lolos. Uji feri memeriksa 14 perjalanan, posisi tiap detik di kedua arah dan waktu sandar malam. Pengujian Chrome mencakup tombol Putar 30× dan Ikuti feri, termasuk saat jam diorama digeser.

[Uji Madura](../tools/madura.test.mjs) membaca petak asli, memeriksa isi pulau dan desa, lalu menguji perpindahan kendaraan di kedua ujung setiap lajur. Di Chrome lokal, kamera mengikuti kendaraan di sisi Surabaya, tengah jembatan dan sisi Bangkalan pada layar 900 × 550 dan 393 × 852. Jalan, marka dan kendaraan menggunakan profil ketinggian yang sama. Dua lajur mobil dan satu lajur motor per arah memakai simpul masing-masing.

Ukuran situs 401,6 MB, termasuk 12,3 MB untuk Madura. Pengukuran tanpa perintah gambar WebGL di Chrome lokal mencatat unduhan pertama Monas sekitar 7,02 MB di profil Pixel 7 dan 20,24 MB di komputer. Keduanya turun dari Fase 10. Pemadatan ulang berkas cakupan landmark menghemat 28.333 byte dengan isi identik sesudah dekompresi. Peramban baru meminta petak dan model Madura saat mendekati wilayahnya.

### Sumber dan batas simulasi

Jalur mengikuti [Suramadu arah Madura](https://www.openstreetmap.org/way/34156658) dan [arah Surabaya](https://www.openstreetmap.org/way/34156659). Bentang utama 434 meter dan tinggi menara 146 meter mengacu pada [Konstruksi Indonesia 2011](https://binakonstruksi.pu.go.id/storage/Buku-Konstruksi-Indonesia-2011.pdf#page=112). Kemiringan jalan, jarak pilar dan kabel disederhanakan. Panjang di koordinat peta sekitar 5,45 km.

Denah merujuk pada OpenStreetMap, termasuk [stadion](https://www.openstreetmap.org/way/622294636), [keraton](https://www.openstreetmap.org/way/615033890) dan [masjid di Sumenep](https://www.openstreetmap.org/way/436679558). Acuan visual meliputi [Rektorat UTM](https://spiritmahasiswa.trunojoyo.ac.id/2019/03/kebijakan-baru-penerimaan-calon.html) dan [Monumen Arek Lancor](https://commons.wikimedia.org/wiki/File:Monumen_Arek_Lancor_Pamekasan.jpg). Alun-Alun Sampang mengikuti [lokasi Trunojoyo di Jalan Wijaya Kusuma](https://sisparnas.kemenpar.go.id/p/72508). Tinggi, fasad dan tata taman merupakan perkiraan. Kampus menampilkan gedung rektorat. Pelabuhan Kalianget menampilkan feri yang bersandar.

### Feri Kamal–Ujung

Jadwal dasar mengikuti [pola jam genap dari Kamal dan jam ganjil dari Ujung](https://id.scribd.com/document/1070671772/Perubahan-Jadwal-Agustus-2026-1). Simulasi memakai satu KMP Jokotole, berangkat dari Kamal pukul 06.00 hingga 18.00 dan dari Ujung pukul 07.00 hingga 19.00 WIB, masing-masing dua jam sekali. Untuk keberangkatan terakhir, model mengikuti [laporan 26 September 2026 dari Ujung](https://mediaindonesia.com/nusantara/937972/suramadu-mengubah-ujung-kamal-pt-asdp-menjaga-kapal-ferry-tetap-berlayar) yang lebih baru daripada pemberitahuan Agustus. Waktu lintas sekitar 30 menit mengacu pada [BPTD Jawa Timur](https://hubdat.kemenhub.go.id/id/bptd/jatim/satpel/pelabuhan-penyeberangan-kamal/). Jam simulasi mengatur posisi kapal, termasuk saat dijeda atau digeser. Pembatalan, perubahan karena air surut dan posisi GPS tidak tersedia.

Lintasan dan ramp mengikuti data OpenStreetMap di [Kamal](https://www.openstreetmap.org/#map=18/-7.1755/112.7217) dan [Ujung](https://www.openstreetmap.org/#map=18/-7.1986/112.7351). Bentuk kapal dan gerbang dermaga merujuk pada [foto penyeberangan](https://surabayapagi.com/news-213396-masuk-wilayah-aglomerasi-asdp-surabaya-tetap-layani-penumpang-kapal). Letak loket, lajur antre, penumpang dan bangunan pendukung merupakan perkiraan. Di Ujung, permukaan air tambahan menghubungkan kolam pelabuhan dengan garis pantai yang disederhanakan.

Untuk membuat ulang wilayah, jalankan `python -u tools/build_wilayah.py madura`. Jika membuat ulang berkas cakupan landmark, jalankan `python tools/squeeze.py` sebelum membangun aplikasi.

## Fase 12. Malang dan Kediri

- [x] Isi wilayah Kediri, Blitar, Malang, Batu, Pasuruan, dan Pulau Sempu.
- [x] Buat model Alun-alun Tugu Malang, Gereja Kayutangan, Candi Singosari, Museum Angkut, Simpang Lima Gumul, Bandara Dhoho, Makam Soekarno, Candi Penataran, Bendungan Sutami.
- [x] Bentuk relief Kelud, Arjuno–Welirang, Kawi–Butak, Wilis–Liman, Penanggungan.
- [x] Sambungkan kereta Bangil–Malang–Blitar–Kediri–Kertosono. Tol Gempol–Pandaan–Malang dan Gempol–Pasuruan.
- [x] **Uji akhir** · Pastikan lintas melingkar Surabaya–Malang–Kediri tersambung.

### Hasil dan pengujian

Wilayah Malang dan Kediri mengisi 8.647 km² dalam 1.615 petak dengan 2.179.953 bangunan. Kisi 3.032 × 2.128 memakai sel 48 meter. Kelima kota serta kotak pusat Singosari, Lawang, Kepanjen, Pare, Wlingi dan Pandaan memuat denah mulai 14 m². Di luar itu batasnya 80 m². Gempol dan Bangil tetap memakai petak Surabaya. Potongan garis pantai [Pulau Sempu](https://www.openstreetmap.org/#map=15/-8.445/112.695) dari lapisan laut OpenFreeMap z14 disimpan di [sempu.json](../tools/sempu.json) agar teluk kecil dan selat di Sendang Biru tetap terbuka.

[Sembilan model](../src/models/wilayah/malang.js) mengikuti ukuran dan arah denah OpenStreetMap. Di Bandara Dhoho, terminal, apron, menara, jalur penghubung dan landasan 14/32 memakai kerangka koordinat yang sama. Bentuk atap, warna, tinggi, ornamen, susunan bangunan di halaman candi dan profil lereng bendungan merupakan perkiraan. Relief memakai Copernicus DEM GLO-30, dengan dasar Kelud 900 m, Arjuno–Welirang 1.800 m, Kawi–Butak 1.550 m, Wilis–Liman 1.350 m dan Penanggungan 700 m. Puncak Wilis–Liman berada di peta kecil Madiun.

Acuan foto meliputi [Tugu Malang](https://malang.disway.id/topeng-malang/read/1828/rekomendasi-sembilan-spot-foto-gratis-di-malang-dan-batu-yang-wajib-buat-selfie), [Gereja Kayutangan](https://wikimapia.org/1627685/Gereja-Hati-Kudus-Yesus-Kayutangan), [Candi Singosari](https://travel.kompas.com/read/2022/06/24/142007527/mengenal-candi-singosari-salah-satu-ikon-kabupaten-malang), [Museum Angkut](https://netpacker.blogspot.com/2016/05/mengintip-epic-nya-koleksi-museum-angkut.html), [Simpang Lima Gumul](https://travelingyuk.com/wisata-kediri/8324/), [Bandara Dhoho](https://katadata.co.id/berita/industri/6572e45438a22/penampakan-bandara-dhoho-dibangun-gudang-garam-rp-13-t), [Makam Bung Karno](https://dakobinews.com/news/tourism/makam-bung-karno-blitar-makam-pendiri-bangsa-yang-tak-pernah-sepi-peziarah), [Candi Penataran](https://www.tripadvisor.com/Attractions-g673462-Activities-Blitar_East_Java_Java.html) dan [Bendungan Sutami](https://www.antarafoto.com/id/view/2340358/optimalisasi-waduk-karangkates-untuk-pengembangan-plts-terapung).

### Kereta dan jalan tol

- Tambahan 26 perjalanan [Dhoho](https://www.168railway.com/gapeka-2026/krl/dhoho) dan [Penataran](https://www.168railway.com/gapeka-2026/krl/penataran) membawa jumlah perjalanan KA pilihan menjadi 463. Sebanyak 24 perjalanan jarak jauh kini mencapai Malang atau Blitar, termasuk [Gajayana 49](https://www.168railway.com/gapeka-2026/ka/49-gajayana).
- [Uji lintas Jawa Timur](../tools/jatengtimur.test.mjs) memeriksa putaran Surabaya Kota–Malang–Blitar–Kediri–Kertosono–Jombang–Surabaya Kota dengan Penataran 453 dan 454, serta arah sebaliknya dengan Dhoho 435 dan 436. Di Kertosono pilih nomor berikutnya untuk melanjutkan perjalanan. Uji membaca rel dan tol dari petak nyata, termasuk kedua cabang tol dari Gempol ke Malang dan Pasuruan.
- Delapan perjalanan [Supas](https://www.168railway.com/gapeka-2026/krl/supas) mencapai Pasuruan. Empat perjalanan dari atau ke Probolinggo masih terpotong di timur Grati. Waktu melintasi batas dihitung berdasarkan perbandingan jarak rel ke Pasuruan dan Bayeman atau Probolinggo. Keempat perjalanan itu sudah diperpanjang pada Fase 13.

### Ukuran dan verifikasi

Build, pemeriksaan model, 461 uji Node dan `git diff --check` lolos. Di Chrome lokal, kamera mengikuti Dhoho 448 melintasi batas dekat Bangil pada layar 390 × 844 dan 1.440 × 900. Sembilan landmark diperiksa dari dekat, termasuk perbaikan sudut kamera agar pintu gereja dan bukaan monumen terlihat. Uji model juga memeriksa geometri jarak jauh.

Ukuran situs 429,7 MB, termasuk 28,3 MB untuk Malang dan Kediri. Format jalan layang menyimpan selisih dalam sentimeter. Perbandingan dengan Fase 11 memastikan semua nilai koordinat dan profil pada 3.687 jalan layang tetap sama, dengan penghematan 315.286 byte.

Pengukuran unduhan memakai Chrome lokal melalui Playwright Core, dengan perintah gambar WebGL dinonaktifkan seperti Fase 11. Saat Monas dibuka, unduhan pertama menjadi 6,74 MB pada profil Pixel 7 dan 19,97 MB pada komputer. Petak, model Malang dan relief belum diminta. Peramban baru meminta data wilayah saat menuju Bandara Dhoho, lalu memuat relief saat menuju Tugu Malang.

Pembuatan ulang dari akar repositori menggunakan perintah berikut.

```bash
python -u tools/build_wilayah.py malang
python tools/build_mountains.py
python tools/build_kereta.py
npm run build
```

## Fase 13. Bromo dan Jember

- [x] Isi wilayah Probolinggo, Lumajang, Jember, dan Nusa Barung.
- [x] Buat model Stasiun Probolinggo, Stasiun Jember, Universitas Jember, Pura Luhur Poten, PLTU Paiton, Tanjung Papuma.
- [x] Bentuk relief Semeru, Lemongan, dan kaldera Tengger dengan Bromo dan Batok, yang dibuat khusus.
- [x] Sambungkan kereta Pasuruan–Jember–Kalisat, Tol Probolinggo–Banyuwangi sampai Paiton.
- [x] **Uji akhir** · Pastikan Bromo dan Semeru terlihat dalam satu pandangan.

### Wilayah dan model

Kota dan Kabupaten Probolinggo, Lumajang, Jember serta Nusa Barung mencakup 6.929 km². Sebanyak 1.321 petak memuat 1.152.396 bangunan pada kisi 2.664 × 2.008 dengan sel 48 m. Batas bersama Malang dan Jember memiliki 326 segmen yang sama. Garis pantai [Tanjung Papuma](../tools/papuma.json) mengikuti lapisan laut OpenFreeMap z14 supaya gugusan karang terpisah dari tanjung.

[Enam model](../src/models/wilayah/jember.js) memakai posisi dan arah denah OpenStreetMap. Acuan bentuk meliputi [Stasiun Probolinggo](https://digilib.ptdisttd.ac.id/2346/1/SKRIPSI%20-%20BAYU%20DWI%20SASONGKO.pdf#page=27), [Stasiun Jember](https://media.neliti.com/media/publications/114821-ID-karakter-visual-bangunan-stasiun-kereta.pdf), [Rektorat UNEJ](https://abdidaya.unej.ac.id/images/Buku-Saku-Abdidaya-211123.pdf#page=25), [Pura Luhur Poten](https://commons.wikimedia.org/wiki/File:Pura_Luhur_Poten_in_Bromo.jpg), [PLTU Paiton](https://uisi-repository.sgp1.cdn.digitaloceanspaces.com/223189-Rlgb/Laporan%20kerja%20Praktik%20PT%20PJB%20Up%20Paiton.pdf#page=12) dan [Papuma](https://www.perhutani.co.id/product/tanjung-papuma/). Tinggi, bahan, susunan pelinggih dan profil karang merupakan perkiraan. Kampus diwakili rektorat dan PLTU diwakili satu kelompok bangunan pembangkit.

Relief Copernicus GLO-30 memakai dasar 2.300 m untuk Semeru dan 650 m untuk Lemongan. Kaldera Tengger memakai kisi 45 m dari kontur 2.150 m. Dataran pasir di sekitar pura diratakan dan lereng di dekat Cemoro Lawang diturunkan agar jalan tetap terlihat. Pilihan **Gunung Bromo dan Batok · Kaldera Tengger** menghadap ke selatan dengan Semeru di belakang kedua gunung.

### Kereta dan jalan tol

- Empat perjalanan [Supas](https://www.168railway.com/gapeka-2026/krl/supas) kini sampai Probolinggo, termasuk pemberhentian KA 476 di Bayeman. Empat lainnya tetap berujung di Pasuruan.
- Tambahan 26 perjalanan reguler dari [jadwal Jember](https://www.168railway.com/gapeka-2026/stasiun/jember) membawa jumlah KA pilihan menjadi 489. Enam perjalanan berawal atau berakhir di Jember, termasuk [Pandalungan 43](https://www.168railway.com/gapeka-2026/ka/43-pandalungan). Dua puluh perjalanan lintas Ketapang mengikuti rel hingga batas setelah Mrawan. Waktu melewati batas diinterpolasi dari jarak rel dan jadwal kedua stasiun pengapit. Jarak Kalibaru–Kalisetail untuk Sangkuriang diperkirakan 16,2 km. Nomor yang berganti di Surabaya atau Bangil dipilih terpisah. Perjalanan fakultatif tidak disertakan.
- Tol tersambung dari Pasuruan sampai simpang susun Paiton. [BPJT](https://bpjt.pu.go.id/kementerian-pu-optimalkan-layanan-jalan-tol-jawa-timur-paiton-besuki-difungsionalkan-saat-nataru-2026-2027/) mencatat pembukaan fungsional Paiton–Besuki pada 18 Desember 2026 sampai 5 Januari 2027. Untuk Fase 14, periksa lagi status ruas dan pulihkan bagian di sisi Jember yang dikecualikan oleh `tile()` di [build_wilayah.py](../tools/build_wilayah.py).

### Ukuran dan verifikasi

Build, pemeriksaan model, 467 uji Node dan `git diff --check` lolos. Pembuatan ulang relief dan jaringan kereta dari cache menghasilkan berkas identik.

Situs berukuran 444,7 MB, termasuk 15,1 MB untuk Bromo dan Jember. Indeks ruas jalan Jabodetabek disimpan sebagai selisih, dengan jarak dan tinggi dalam sentimeter. Perbandingan seluruh profil sebelum dan sesudah pemadatan menunjukkan nilai yang sama, dengan penghematan 64.835 byte.

Di Chrome lokal, pengukuran Playwright Core dengan perintah gambar WebGL dinonaktifkan menghasilkan unduhan awal Monas 6,71 MB pada profil Pixel 7 dan 19,93 MB pada komputer. Data Jember dan relief belum diminta. Pemeriksaan visual terpisah memakai WebGL pada layar 390 × 844 dan 1.440 × 900 untuk memastikan kawah Bromo, Batok dan Semeru terlihat bersama dan kamera mengikuti Supas 481 melintasi batas wilayah. Kelancaran di HP fisik belum diukur.

Pembuatan ulang memakai perintah berikut dari akar repositori. Untuk membuat ulang profil jalan Jabodetabek, jalankan juga `python tools/build_grades.py` dengan cache dasar lengkap.

```bash
python -u tools/build_wilayah.py jember
python tools/build_mountains.py
python tools/build_kereta.py
npm run build
```

## Fase 14. Ujung timur sampai Ketapang

- [x] Isi wilayah Bondowoso, Situbondo, Banyuwangi sampai Alas Purwo.
- [x] Buat model Pelabuhan Ketapang, Patung Gandrung, Bandara Banyuwangi, Pantai Boom, Alun-Alun Situbondo.
- [x] Bentuk relief Raung, Ijen–Merapi dengan danau kawahnya, Argopuro, Baluran.
- [x] Sambungkan kereta Kalisat–Ketapang dan feri di Ketapang.
- [x] **Uji akhir** · Pastikan peta bisa digeser dari Merak ke Ketapang tanpa celah, dan kereta Jakarta–Ketapang berjalan utuh.

### Wilayah dan model

- Wilayah `ujungtimur` berisi Bondowoso, Situbondo dan Banyuwangi: 6.845 km², 1.317 petak dan 792.885 bangunan. Perkiraan awal 1,6 juta bangunan tidak tercapai karena denah desa di bawah 80 m² tetap dilewati, seperti di wilayah lain.
- Batas dengan Jember memiliki 575 ruas tepi yang sama tanpa lubang. Garis pantai umum memotong sudut Ketapang dan Boom, jadi pantai di sana diambil dari lapisan laut z14 dan disimpan di [banyuwangi.json](../tools/banyuwangi.json).
- Denah dan letak lima landmark memakai OpenStreetMap, foto udara dan foto umum. Tinggi semua model merupakan perkiraan. Tinggi Patung Gandrung berbeda antarsumber, sekitar [5 m](https://www.detik.com/jatim/budaya/d-6100580/banyuwangi-punya-tiga-ikon-patung-penari-gandrung-di-mana-saja) atau [10 m](https://beritajatim.com/?p=680455). Model memakai sekitar 8 m, dan arah hadapnya ke jalan juga perkiraan.
- Stasiun Ketapang memakai bangunan peta biasa karena foto acuannya belum ditemukan. Menara bandara, plaza bundar dan dua dermaga batu di Pantai Boom belum dibuat khusus.
- Raung, Ijen–Merapi, Argopuro dan Baluran menambah relief menjadi 38 gunung. Ijen–Merapi memakai kisi 45 m supaya danau kawahnya terlihat.
- Lereng semua gunung kini memakai gambar tanah yang sama dengan kaki gunungnya. Sebelumnya lereng berwarna hijau tua dan tampak terpisah dari peta.

### Kereta, feri dan jalan tol

- Dua puluh perjalanan lintas Ketapang kini berjalan sampai Stasiun Ketapang. Tidak ada lagi kereta yang berhenti di batas peta. Jumlah KA pilihan tetap 489.
- KA yang berganti nomor di Surabaya ditautkan, 16 pasang. Kamera yang mengikuti Blambangan 146 dari Pasar Senen pukul 12.10 meneruskan ke KA 147 sampai Ketapang pukul 04.44. Jadwal berasal dari [168Railway](https://www.168railway.com/gapeka-2026/ka).
- Empat kapal melayani Ketapang–Gilimanuk 24 jam. Waktu lintas 45 menit berasal dari OpenStreetMap. Jadwal resmi per kapal tidak ditemukan, jadi jarak 30 menit, jumlah kapal di lintasan dan namanya merupakan perkiraan. [Detik](https://www.detik.com/jatim/berita/d-7983531/28-kapal-beroperasi-layani-penyeberangan-ketapang-gilimanuk) mencatat 28 kapal beroperasi. Bali berada di luar peta.
- Tol Paiton–Besuki ditambahkan karena [dibuka fungsional](https://bpjt.pu.go.id/kementerian-pu-optimalkan-layanan-jalan-tol-jawa-timur-paiton-besuki-difungsionalkan-saat-nataru-2026-2027/) mulai 18 Desember 2026 sampai awal Januari 2027, dua arah. Periksa lagi statusnya sesudah itu.

### Ukuran dan verifikasi

Build, pemeriksaan model, 473 uji Node dan `git diff --check` lolos. Uji baru memeriksa daratan yang menyambung di sepanjang rel Merak–Ketapang dan mengikuti perjalanan Jakarta–Ketapang sampai selesai.

Situs berukuran 456,2 MB, naik 11,5 MB dari Fase 13. Wilayah baru memakai 11,4 MB.

`npm run ukur` pada `main` dan branch ini mencatat unduhan awal Monas yang sama, 6,7 MB pada profil HP. Pada komputer, satu pengukuran `main` mencatat 16,3 MB dan dua pengukuran branch mencatat 20,0 dan 16,3 MB. Angka komputer bergantung pada jumlah petak yang sempat dimuat. Penambahan daftar wilayah sekitar 25 KB ditutup dengan memadatkan ulang `jakpus.bin.gz` dan lima berkas petak Monas, yang menghemat 42,7 KB tanpa mengubah isinya.

Pemeriksaan visual memakai WebGL perangkat lunak di Chromium otomatis dengan layar HP dan komputer. Kelancaran di HP fisik belum diukur. Pembuatan ulang memakai perintah berikut dari akar repositori:

```bash
python -u tools/build_wilayah.py jember
python -u tools/build_wilayah.py ujungtimur
python tools/build_mountains.py
python tools/build_kereta.py
npm run build
```

## Cakupan dan perkiraan awal

Rencana Moh Ali tanggal 24 Desember 2026 memakai keadaan `main` sesudah PR #46, sebelum perluasan di atas. Waktu itu peta mencakup 26.055 km², sekitar 20% Jawa dan Madura. Masih ada 105.849 km² di 91 kabupaten dan kota. Angka berikut adalah **patokan perencanaan**. Hasil pengukuran terbaru ada di setiap bagian fase.

| Provinsi | Terisi (km²) | Kosong (km²) | Kabupaten dan kota yang kosong |
| --- | --- | --- | --- |
| Jakarta | 664 | 0 | 0 |
| Banten | 1.374 | 7.988 | 5 |
| Jawa Barat | 24.017 | 13.061 | 8 |
| Jawa Tengah | 0 | 34.424 | 35 |
| DI Yogyakarta | 0 | 3.180 | 5 |
| Jawa Timur tanpa Madura | 0 | 42.635 | 34 |
| Madura | 0 | 4.561 | 4 |
| **Jumlah** | **26.055** | **105.849** | **91** |

Perhitungan membandingkan poligon daratan di `metro.bin.gz` dan `metro-cirebon.bin.gz` dengan batas kabupaten pada rilis Overture Maps 16 Desember 2026. Di titik awal, Banten barat, Sukabumi dan Garut sampai Pangandaran masih tampak sebagai laut. Luas Madura mencakup pulau utama dan lima pulau dalam jarak 10 km.

### Perkiraan ukuran per fase

| Fase | Isi | Luas (km²) | Bangunan (juta) | Petak | Data baru (MB) | Total situs (MB) |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | Fondasi teknis | 0 | 0 | 0 | 0 | 163 |
| 1 | Banten | 7.990 | 1,7 | 1.490 | 11 | 175 |
| 2 | Gunung, lalu Sukabumi | 4.210 | 1,0 | 790 | 6 | 182 |
| 3 | Kereta jarak jauh dan lokal | 0 | 0 | 0 | di bawah 1 | 183 |
| 4 | Priangan timur | 8.850 | 2,6 | 1.650 | 15 | 199 |
| 5 | Jawa Tengah barat | 9.400 | 3,9 | 1.760 | 21 | 221 |
| 6 | Semarang dan Kedu | 9.910 | 4,3 | 1.850 | 27 | 249 |
| 7 | Yogyakarta dan Solo | 9.240 | 5,1 | 1.730 | 30 | 279 |
| 8 | Muria dan Blora | 9.010 | 3,1 | 1.690 | 17 | 297 |
| 9 | Madiun dan Pacitan | 9.770 | 3,5 | 1.830 | 19 | 317 |
| 10 | Surabaya | 10.290 | 5,2 | 1.960 | 34 | 352 |
| 11 | Madura | 4.560 | 2,1 | 850 | 11 | 363 |
| 12 | Malang dan Kediri | 8.680 | 4,1 | 1.620 | 24 | 388 |
| 13 | Bromo dan Jember | 6.900 | 2,1 | 1.290 | 11 | 400 |
| 14 | Ujung timur | 6.810 | 1,6 | 1.270 | 8 | 409 |

Perkiraan dimulai dari 163 MB di `feat/penyimpanan-peta` setelah `dki.bin.gz` keluar dari situs. Perhitungan awal memakai data denah dan panjang jalan per kabupaten, sekitar 8,8 byte per bangunan dan 130 byte per km jalan. Model tersebut menjelaskan sekitar 97–99% perbedaan ukuran antarpetak yang diperiksa. Total memperhitungkan sekitar 0,9 MB ikhtisar tiap wilayah. Cirebon menjadi pembanding untuk beban kerja satu PR dengan 7.277 km², 1.360 petak dan delapan landmark. Fase terbesar sekitar 1,4 kali luasnya.

## Pilihan kerja dan batas cakupan

Gunakan pilihan awal ini selama belum ada perubahan keputusan. Periksa ulang kondisi lapangan saat mengerjakan tiap fase.

| Topik | Pilihan awal | Alternatif atau batasan |
| --- | --- | --- |
| Pulau | Madura dan lima pulau dekatnya ikut Fase 11. | Tunda Sapudi, Raas, Kangean, Masalembu, Bawean dan Karimunjawa. Bisa menjadi Fase 15. Periksa parameter `islands` karena bawaan skrip mencakup pulau ≥1 km² dalam jarak 25 km. |
| Bangunan desa | Pertahankan denah ≥80 m² dan pemeriksaan ukuran sisi. | Semua denah desa diperkirakan menaikkan ukuran total dari 409 ke sekitar 600 MB. |
| Kota besar | Gunakan denah kota mulai 14 m², termasuk kotak `towns`, dan prioritaskan 12–20 landmark di pusat besar. | Detail setingkat Jakarta Pusat membutuhkan sekitar 36 MB per 30 km². Dengan seluruh bangunan desa dan empat pusat rinci, perkiraan menjadi 740 MB. |
| Gunung | Naikkan lereng atas saja. | Relief penuh memerlukan perubahan jalan, rel, sungai, bangunan, kendaraan dan label. Itu di luar rencana ini. |
| Warna atap | Gunakan palet tetap menurut ukuran bangunan. | Tunda pengambilan warna dari Esri World Imagery seperti di Bandung dan Cirebon sampai syarat ekspor ubin dan pemakaian luring diperiksa. |
| Tol | Sertakan ruas yang pernah dibuka untuk umum, termasuk pembukaan fungsional. | Kecualikan ruas yang baru direncanakan atau masih dibangun dan belum pernah dibuka. Catat arah jika terbatas. |

### Cara membuat relief

Tunggu sampai semua kabupaten pada tapak gunung selesai. Itu sebabnya Lawu masuk Fase 9, Wilis Fase 12 dan Argopuro Fase 14. Pisahkan punggungan yang bertumpang tindih. Cari kontur terendah yang menyisakan paling banyak 150 bangunan di lereng. Tanah, bangunan dan jalan di kaki gunung tetap datar. Periksa pertemuan tepi relief dengan peta dari dekat.

Percobaan awal 37 gunung memakai Copernicus DEM GLO-30 pada kisi 90 m dan diperkirakan memerlukan sekitar 0,4 MB. Gunung terlihat lebih rendah dari elevasi puncaknya. Contohnya, perkiraan Merapi naik 1.200 m dari kontur 1.700 m. Lihat hasil Ciremai di [Fase 2](#fase-2-gunung-dan-sukabumi) dan [skrip relief](../tools/build_mountains.py).

## Sumber data dan pemeriksaan lanjutan

| Data | Sumber dan catatan |
| --- | --- |
| Jalan, air, rel dan nama tempat | OpenStreetMap melalui OpenFreeMap dan Overpass. Cantumkan kontributor OpenStreetMap dan ODbL. |
| Denah | Overture Maps dengan sumber OSM, Google dan Microsoft. Catatan rencana awal menyebut ODbL dan Google CC BY 4.0. Periksa atribusi setiap rilis yang digunakan. |
| Batas kabupaten | geoBoundaries untuk pembuatan wilayah dan Overture untuk estimasi. Ikuti atribusi versi data yang dipakai di [CREDITS.txt](../assets/CREDITS.txt). |
| Ketinggian | Copernicus DEM GLO-30. Pertahankan lisensi dan atribusi di berkas kredit. |
| Jadwal KA | Gapeka 1 Desember 2026. Sumber pilihan perjalanan ada di [Fase 3](#fase-3-kereta-jarak-jauh-dan-lokal). Cakupan jadwal lanjutan dan izin penggunaan ulang masih perlu diperiksa. |
| Atap dan foto acuan | Gunakan palet tetap. Catat sumber foto untuk pemodelan dan pisahkan dari aset yang diterbitkan. |

### Catatan verifikasi dari rencana awal

- Jumlah denah, panjang jalan, lokasi landmark, bandara dan rel diperiksa terhadap Overture Maps rilis 16 Desember 2026. Periksa lagi denah yang belum ditemukan dan status penerbangan tiap bandara kecil.
- Catatan tol per Desember 2026 menyebut pembukaan fungsional Rangkasbitung–Cileles, Cibadak–Sukabumi Barat, Paiton–Besuki serta sebagian Solo–Yogyakarta dan Yogyakarta–Bawen (CNBC Indonesia, 16 Desember 2026 dan Radar Banyuwangi). Cileles–Panimbang ditargetkan 2027 (Bisnis.com). Gending–Paiton disebut beroperasi sejak 30 September 2026 (Kompas TV). Cek kembali batas operasi, terutama Paiton–Besuki yang melampaui sasaran Fase 13.
- Catatan awal merujuk IDN Times untuk perubahan jadwal 1 Desember. Lengkapi layanan per lintas saat daratan bertambah. Jangan menganggap semua layanan KAI sudah dimuat.
- Dokumen ini memuat langkah bersama dan rincian tiap fase agar sesi baru dapat bekerja tanpa 15 pesan terpisah dari rencana awal (`00-fondasi.txt` sampai `14-ujung-timur.txt`).

## Risiko yang perlu dipantau

- **Ukuran situs dan riwayat Git.** Rencana awal memperkirakan riwayat tumbuh dari 196 MB ke sekitar 440 MB bila data tiap wilayah disimpan sekali. Rilis memperingatkan pada 700 MB dan gagal pada 900 MB. Evaluasi pemindahan data dari repo jika situs melewati 700 MB, riwayat Git mendekati 1 GB atau lalu lintas mendekati 70 GB per bulan. Lihat [panduan penyimpanan](../README.md) dan [alamat dasar data](../src/data-base.js).
- **Memori HP.** Ikhtisar rinci dimuat dekat wilayah dan dilepas saat menjauh. Periksa penggunaan memori sesudah berpindah antarwilayah. Petak desa padat boleh menambah unduhan saat menjelajah. Jaga unduhan awal Monas. Uji kelancaran pada HP fisik masih diperlukan.
- **Celah daratan.** Wilayah kosong terlihat sebagai laut, seperti di selatan Cirebon sebelum Kuningan ditambahkan. Bandingkan garis daratan lama dan baru untuk membedakan area yang memang belum dikerjakan dari celah akibat penyederhanaan batas.
