# Diorama Jakarta — Versi Ringan

Diorama isometrik kota Jakarta dalam **satu file `index.html`** (~45 KB), tanpa library, tanpa build step.

Buka `index.html` langsung di browser, atau deploy folder ini ke Vercel/Netlify/GitHub Pages sebagai situs statis.

## Isi
- **Monas** & Medan Merdeka, **Masjid Istiqlal**, **Bundaran HI** (air mancur + Selamat Datang), koridor **Thamrin–Sudirman**, **GBK**
- **Sungai Ciliwung** dengan jembatan, kampung atap genteng, gedung perkantoran
- Lalu lintas: motor (ojol hijau), mobil, bajaj, angkot, **TransJakarta** di busway, **KRL** dua arah
- Siklus **siang–malam** (lampu jendela, lampu jalan, lampu kendaraan, lampu penanda di puncak gedung), **hujan** (jalan jadi lebih macet)
- Seret untuk geser, scroll/cubit untuk zoom, klik ganda untuk reset

## Kenapa ringan
- Canvas 2D biasa, bukan WebGL/three.js
- Setiap jenis gedung digambar **sekali** jadi sprite (versi siang & malam) lalu dipakai ulang; hanya ±50 varian
- Tanah, marka jalan, dan bayangan gedung dipanggang ke satu kanvas
- Hanya kendaraan yang digambar ulang per frame; objek di luar layar dilewati
- Resolusi dibatasi 1.5× DPR, ada mode **Hemat** (30 fps)
