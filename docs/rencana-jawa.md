# Checklist peta Jawa dan Madura

Satu branch dan satu PR per fase. Simpan petak serta ikhtisar final dalam satu commit data. Tandai fase selesai setelah pengujian dan penggabungan ke `main`.

- [x] 0. Fondasi teknis — [PR #48](https://github.com/dijawa/dijawa.github.io/pull/48)
- [x] 1. Banten — [PR #49](https://github.com/dijawa/dijawa.github.io/pull/49)
- [ ] 2. Gunung dan Sukabumi — implementasi dan uji lokal selesai di `feat/gunung-sukabumi`, menunggu penggabungan
- [ ] 3. Kereta jarak jauh dan lokal
- [ ] 4. Priangan timur
- [ ] 5. Jawa Tengah barat
- [ ] 6. Semarang dan Kedu
- [ ] 7. Yogyakarta dan Solo
- [ ] 8. Muria dan Blora
- [ ] 9. Madiun dan Pacitan
- [ ] 10. Surabaya
- [ ] 11. Madura dan Jembatan Suramadu
- [ ] 12. Malang dan Kediri
- [ ] 13. Bromo dan Jember
- [ ] 14. Ujung timur sampai Ketapang

## Fase 1 · Banten

- [x] Isi Kota Cilegon, Kota Serang, Kabupaten Serang, Pandeglang, Lebak, dan Pulau Panaitan.
- [x] Sambungkan tol Jakarta–Merak dan rel ke peta lama. Sertakan tol Serang–Panimbang sampai Cileles. Perjalanan kereta lokal masuk Fase 3.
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

## Fase 2 · Gunung dan Sukabumi

- [x] Isi Kabupaten dan Kota Sukabumi, termasuk pesisir Palabuhanratu, Ciletuh dan Ujung Genteng.
- [x] Buat Stasiun Sukabumi, Gedung Juang ’45, Jembatan Gantung Situ Gunung dan Masjid Agung Palabuhanratu.
- [x] Hubungkan rel dari Bogor sampai Stasiun Sukabumi serta Tol Bocimi hingga pintu keluar Sukabumi Barat. Perjalanan kereta masuk Fase 3.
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
