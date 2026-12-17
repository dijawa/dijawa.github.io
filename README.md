# Diorama Jakarta Pusat — Versi Ringan

Diorama 3D **Jakarta Pusat** yang bentuk dan isinya diambil dari **data peta asli**: batas wilayah, 68 ribu gedung (dengan tinggi asli untuk gedung pencakar langit seperti Menara BCA, Autograph Tower, Wisma 46), 15 ribu ruas jalan, rel KRL, Ciliwung dan kanal, taman, serta pohon.

Data peta © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) (ODbL), melalui [Overture Maps Foundation](https://overturemaps.org).

## Menjalankan
Butuh server statis (karena `fetch` data), misalnya:
```bash
python3 -m http.server 8080   # lalu buka http://localhost:8080
```
Deploy: unggah folder ini apa adanya ke Vercel/Netlify/GitHub Pages (`app.js` sudah dibuild).

## Fitur
- Alas diorama mengikuti **bentuk batas Jakarta Pusat**, dengan lapisan tanah
- Landmark khusus: **Monas** (lidah api emas), **Masjid Istiqlal** (kubah & menara), **Bundaran HI** (kolam, air mancur, patung), **Stadion Utama GBK**
- Lalu lintas di graf jalan asli: mobil, motor/ojol, bajaj, angkot, bus TransJakarta, dan **KRL** di rel asli, lewat lajur kiri
- Siklus **siang–malam**: posisi matahari, jendela menyala, lampu jalan, lampu kendaraan; **hujan** (lalu lintas melambat)
- Skala tinggi gedung 1–3×, label landmark yang bisa diklik untuk terbang ke lokasi, mode **Hemat**

## Kenapa ringan
| | |
|---|---|
| Data peta | 1 file biner `data/jakpus.bin.gz` **~820 KB** (varint + delta, dibuka dengan `DecompressionStream`) |
| Kode | `app.js` ~165 KB gzip (Three.js ter-tree-shake) |
| Gedung | **1 draw call** untuk 68 ribu gedung; jendela digambar prosedural di shader (tanpa tekstur/UV) |
| Kendaraan & pohon | `InstancedMesh`, beberapa draw call saja |
| Bayangan | peta bayangan hanya dirender ulang saat kamera/matahari berubah |
| Gedung < 70 m² | dibuang (atur di `tools/build_data.py`) |

## Struktur
- `index.html` — halaman & UI
- `src/main.js` — kode sumber (build: `npm install && npm run build` → `app.js`)
- `data/jakpus.bin.gz` — data peta hasil olahan
- `tools/fetch_overture.py` — mengunduh potongan data Overture (S3, publik) untuk area Jakarta Pusat
- `tools/build_data.py` — memproyeksikan, memotong ke batas Jakarta Pusat, menyederhanakan, dan mengemas data
- `v1-canvas.html` — versi pertama (kanvas 2D isometrik, peta fiktif)

Membuat ulang data:
```bash
pip install pyarrow shapely requests numpy
python3 tools/fetch_overture.py divisions division_area raw/div.parquet geometry,subtype,class,names
python3 tools/fetch_overture.py buildings building raw/bld.parquet geometry,height,num_floors,class,names
python3 tools/fetch_overture.py transportation segment raw/seg.parquet geometry,subtype,class,names,subclass
python3 tools/fetch_overture.py base water raw/water.parquet geometry,subtype,class,names
python3 tools/fetch_overture.py base land_use raw/landuse.parquet geometry,subtype,class,names
python3 tools/fetch_overture.py base land raw/land.parquet geometry,subtype,class,names
python3 tools/build_data.py raw data/jakpus.bin.gz 70
```
