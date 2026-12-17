# Diorama DKI Jakarta

Diorama 3D interaktif lima kota administrasi Jakarta dan Kepulauan Seribu. Klik nama kawasan di kiri atas untuk berpindah lokasi, termasuk Monas, Bundaran HI, Blok M, Jatinegara, Ancol, Tanjung Duren dan beberapa pulau. Pilih **DKI Jakarta & Kepulauan Seribu** untuk melihat seluruh wilayah pada skala geografisnya.

Peta memakai data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) (ODbL), lewat [Overture](https://overturemaps.org/), [OpenFreeMap](https://openfreemap.org/) dan [geoBoundaries](https://www.geoboundaries.org/) (gbOpen IDN ADM1, sumber OpenStreetMap/Wambacher). Tekstur tanah memakai ambientCG, lihat [kredit aset](assets/CREDITS.txt).

## Menjalankan
Jalankan `npm start` dan buka [http://127.0.0.1:8080/](http://127.0.0.1:8080/). Server lokal ini menyajikan halaman, bundel, data, dan gambar di dalam `assets/`, termasuk ilustrasi Monas, latar peta, dan logo PGN. Setelah mengubah JavaScript di `src/`, jalankan `npm run build` untuk memperbarui bundel.

Deploy: unggah folder ini apa adanya ke Vercel/Netlify/GitHub Pages (`app.js` sudah dibuild).

## Kontrol

- Seret kiri untuk menggeser kamera, seret kanan untuk memutar, gulir untuk zoom. Klik dua kali untuk kembali ke Gambir.
- Aplikasi dimulai pada pukul 07.41. Tombol putar menjalankan jam simulasi. LIVE mengikuti jam Jakarta. Auto memakai jadwal cuaca simulasi, termasuk hujan sore.
- Kerja, Jumat dan CFD mengatur kepadatan kendaraan simulasi. CFD mengosongkan sebagian koridor Thamrin–Sudirman. Kondisi lalu lintas dan cuaca tidak diambil dari layanan langsung.
- Ortho memakai kamera ortografis. Realism memperlebar perspektif dan mematikan tilt-shift. Tombol lapisan membuka pengaturan tinggi gedung, lalu lintas, kecepatan jam, bayangan dan mode Hemat.
- Ikon tag mengatur label lokasi. Ikon penunjuk menampilkan koordinat kursor. Ikon angin mengatur gerak pohon dan arah hujan. Suara latar sintetis mulai setelah interaksi pengguna.

## Model dan material

Pilih nama kawasan di kiri atas untuk menuju GBK, Senayan, SCBD, Dukuh Atas, Grogol, atau Lapangan Banteng. Perbesar peta untuk melihat halte, perabot jalan, serta detail fasad. Mode Hemat memakai bangunan dasar.

- `assets/landmarks/tiles.json` mencatat 117 petak berukuran 768 m. Awalan `m` menandai model khusus, `b` menandai bangunan dari tapak, dan `d` menandai detail jarak dekat. Geometri terkompresi Meshoptimizer dan gzip berukuran total sekitar 84 MB. Aplikasi hanya mengambil petak di sekitar kamera.
- `src/details.js` memuat petak dan menggunakan `coverage.bin.gz` untuk menyembunyikan tapak yang tergantikan. Kawasan di luar cakupan model rinci tetap memakai data dasar DKI. Bentuk, ketinggian, dan detail tiap wilayah bisa berbeda dari kondisi sebenarnya.
- `src/models/` memuat pembuat geometri kendaraan, kereta, pejalan kaki, dan pesawat. Simulasi menggunakan sebagian kendaraan dan kereta. Model udara dan pejalan kaki tersedia sebagai modul terpisah.
- `src/materials/` memuat pembuat 16 jenis pohon, bahan fasad dan atap, serta shader air dan tanah. Tekstur rumput dan tanah ada di `assets/terrain/`.
- Jalankan `npm run check:models` setelah `npm ci` untuk mendekode semua petak dan memeriksa geometri. Lihat [kredit sumber](assets/CREDITS.txt) dan [lisensi komponen](THIRD_PARTY_NOTICES.txt).

## Memori dan viewport

Kamera menentukan petak yang dimuat melalui `src/viewport.js`. Geometri bangunan, jalan, taman, dan vegetasi dibuat ketika petak memasuki bidang pandang. Aplikasi membatalkan unduhan detail yang keluar layar dan melepas buffer yang tidak terpakai. Data peta dasar, graf transportasi, dan material bersama tetap tersedia agar perpindahan kawasan dan simulasi berjalan lancar.

Setiap lapisan model rinci memiliki batas tiga dimensi di `assets/landmarks/tiles.json`. Di dalam petak, indeks segitiga dikelompokkan dalam blok 192 m. Blok yang memotong tepi layar tetap digambar untuk menjaga bangunan utuh. Tampilan jauh memakai geometri yang lebih sederhana.

Jalankan `node --test tools/viewport.test.mjs` untuk menguji kamera dan pelepasan buffer. Setelah mengubah berkas model, jalankan `npm run check:models -- --bounds` untuk menghitung ulang batas lapisan.

## Shader & tekstur
- **Bentuk gedung** (dibuat otomatis dari denah): atap perisai/pelana genteng untuk rumah & bangunan rendah, dak beton berparapet, kotak mesin/tangga di atap, podium + menara untuk gedung tinggi berdenah kotak
- **Atap**: genteng tanah liat, genteng beton/keramik modern, seng/spandek berkarat, genteng tua berlumut (tekstur genteng PBR prosedural), dak beton berpanel 4,2 m dengan noda
- **Tanah**: peta permukaan 6 m (jalan, kepadatan gedung, tajuk pohon, rel) menentukan campuran aspal, beton, rumput, tanah, dan kerikil; tekstur CC0 ambientCG dipakai sebagai rasio detail
- **Fasad gedung**: 4 gaya — jendela kotak (rumah/ruko), jendela berderet, curtain wall kaca, rangka beton — dengan garis lantai, parapet, etalase di lantai dasar, AO di kaki gedung, dan anti-aliasing pola jendela dari jauh
- **Kaca** memantulkan warna langit (fresnel) dan kilau matahari; malam hari jendela/lantai kantor menyala acak
- **Air** beriak dengan pantulan langit; **jalan** bertekstur aspal dengan marka (garis tengah kuning, lajur putus-putus, garis tepi); **rel** dengan bantalan & batang besi
- **Tanah & rumput** bernoise; **atap** beton/genteng bertekstur
- **Langit**: kubah gradasi dengan matahari dan bintang; tone mapping AgX; bloom hanya saat malam (mati di mode Hemat)

## Cakupan dan struktur

- `index.html` dan `src/hud.js` mengatur panel, pilihan kawasan, koordinat, kompas, skala dan peta navigasi.
- `src/main.js`, `src/shaders.js` dan `src/details.js` mengatur dunia 3D, material, simulasi dan model khusus. Jalankan `npm ci` lalu `npm run build` untuk memperbarui `app.js`.
- `data/jakpus.bin.gz` memuat 68.268 tapak di Jakarta Pusat dari Overture, termasuk detail bentuk atap dan podium.
- `data/dki.bin.gz` menambah 725.596 model bangunan dalam 219 petak. `src/dki.js` memakai instancing dan membatasi detail jauh. Tapak di luar pusat disederhanakan ke persegi panjang berorientasi dan tinggi yang kosong diestimasi. Poligon pulau berasal dari garis pantai yang disaring berdasarkan lokasi dan luas. Hasilnya untuk visualisasi dan bisa berbeda dari batas administrasi resmi.
- `v1-canvas.html` menyimpan versi isometrik awal.

## Membuat ulang data

Berkas peta dasar dan petak model tersedia di repositori. Perintah di bawah hanya memperbarui peta dasar. Agar browser dapat membacanya, sajikan berkas .gz sebagai data biner tanpa header HTTP Content-Encoding tambahan.

Untuk memperbarui wilayah luar pusat saja, gunakan Python 3.12 dari direktori proyek. Skrip mengambil petak OpenFreeMap, menyimpan cache di `raw/dki/`, lalu memotong wilayah Jakarta Pusat berdasarkan `data/jakpus.bin.gz` yang sudah ada. Untuk rilis peta baru gunakan cache kosong.

```bash
pip install numpy shapely mercantile mapbox-vector-tile requests
python tools/build_dki.py
```

Untuk membangun ulang Jakarta Pusat dari Overture, jalankan perintah berikut dahulu, lalu buat ulang lapisan DKI.
```bash
mkdir -p raw
pip install pyarrow shapely requests numpy
python3 tools/fetch_overture.py divisions division_area raw/div.parquet geometry,subtype,class,names
python3 tools/fetch_overture.py buildings building raw/bld.parquet geometry,height,num_floors,class,names
python3 tools/fetch_overture.py transportation segment raw/seg.parquet geometry,subtype,class,names,subclass
python3 tools/fetch_overture.py base water raw/water.parquet geometry,subtype,class,names
python3 tools/fetch_overture.py base land_use raw/landuse.parquet geometry,subtype,class,names
python3 tools/fetch_overture.py base land raw/land.parquet geometry,subtype,class,names
python3 tools/build_data.py raw data/jakpus.bin.gz 70
```
