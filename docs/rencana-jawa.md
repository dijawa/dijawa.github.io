# Checklist peta Jawa dan Madura

Satu branch dan satu PR per fase. Simpan petak serta ikhtisar final dalam satu commit data. Tandai fase selesai setelah pengujian dan penggabungan ke `main`.

- [x] 0. Fondasi teknis — [PR #48](https://github.com/dijawa/dijawa.github.io/pull/48)
- [ ] 1. Banten — implementasi dan uji lokal selesai di `feat/banten`, menunggu penggabungan
- [ ] 2. Gunung dan Sukabumi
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
