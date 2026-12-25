import regional from './models/wilayah.json' with { type: 'json' };
import { mountains, mountainView } from './regions.js';
import register from './places.json' with { type: 'json' };

// Places used by the collection, the hunt and the quiz. An id refers to a camera preset.
// Rows without a preset carry their own view: x, z, height, bearing, pitch, y.
export const cities={jakarta:'Jakarta',bogor:'Bogor',depok:'Depok',tangerang:'Tangerang',tangsel:'Tangerang Selatan',bekasi:'Bekasi',
  bandung:'Bandung',cirebon:'Cirebon',banten:'Banten',sukabumi:'Sukabumi',priangan:'Priangan Timur',
  jatengbarat:'Tegal dan Banyumas',semarang:'Semarang dan Kedu',jogjasolo:'Yogyakarta dan Solo',muria:'Muria dan Blora',karimunjawa:'Karimunjawa',
  madiun:'Madiun dan Pacitan',surabaya:'Surabaya dan Sekitarnya',madura:'Madura',malang:'Malang dan Kediri',jember:'Bromo dan Jember',ujungtimur:'Banyuwangi dan Ijen',
  bawean:'Bawean',kangean:'Raas dan Kangean',masalembu:'Masalembu',gunung:'Gunung'};
// The four parts of the island that the quiz and the daily place can keep to.
export const areas={
  jabodetabek:{name:'Jabodetabek',cities:['jakarta','bogor','depok','tangerang','tangsel','bekasi']},
  barat:{name:'Jawa Barat dan Banten',cities:['bandung','cirebon','banten','sukabumi','priangan']},
  tengah:{name:'Jawa Tengah dan DIY',cities:['jatengbarat','semarang','jogjasolo','muria','karimunjawa']},
  timur:{name:'Jawa Timur dan Madura',cities:['madiun','surabaya','madura','malang','jember','ujungtimur','bawean','kangean','masalembu']}
};
export const islands=['karimunjawa','bawean','kangean','masalembu'];
export const areaName=id=>areas[id]?.name??'Seluruh Jawa';
export const inArea=(places,id)=>areas[id]?places.filter(p=>areas[id].cities.includes(p.city)):places;

export const hunt=[
  ['monas','jakarta','Monas','Tugu dengan puncak berbentuk api emas di tengah lapangan luas.',[-884,-640,340,48,25,62]],
  ['istiqlal','jakarta','Masjid Istiqlal','Masjid nasional berkubah putih besar, berseberangan dengan sebuah katedral.',[-467,-1260,360,30,36,20]],
  ['hi','jakarta','Bundaran HI','Kolam air mancur bundar dengan patung sepasang orang yang melambai.',[-1322,1522,300,45,36,10]],
  ['gbk','jakarta','Stadion Gelora Bung Karno','Stadion besar di Senayan yang dibangun untuk Asian Games 1962.',[-3601,4134,515,27,38,12]],
  ['jis','jakarta','Jakarta International Stadium','Stadion besar di Jakarta Utara. Atapnya bisa dibuka dan ditutup.'],
  ['fatahillah','jakarta','Museum Fatahillah','Bekas balai kota Batavia di depan alun-alun Kota Tua.'],
  ['keong','jakarta','Teater Keong Emas','Teater berbentuk siput raksasa di Taman Mini.'],
  ['istanaBogor','bogor','Istana Bogor','Istana putih di sebelah kebun raya, terkenal dengan rusa di halamannya.'],
  ['iknKujang','bogor','Tugu Kujang','Tugu dengan senjata khas Sunda di puncaknya.'],
  ['lawang','bogor','Lawang Salapan','Gerbang putih bertiang banyak. Namanya berarti sembilan pintu.'],
  ['pakansari','bogor','Stadion Pakansari','Stadion besar di Cibinong.'],
  ['jungle','bogor','JungleLand','Taman bermain penuh wahana di kawasan Sentul.'],
  ['kubahEmas','depok','Masjid Kubah Emas','Masjid di Depok yang namanya diambil dari warna kubahnya.'],
  ['crystal','depok','Perpustakaan UI','Perpustakaan kampus di tepi danau dengan atap berumput.'],
  ['margoCity','depok','Margo City','Mal di Jalan Margonda, tidak jauh dari kampus UI.'],
  ['iknGong','depok','Tugu Gong Sibolong','Tugu di Tanah Baru yang mengabadikan gong tua berlubang.'],
  ['azhom',"tangerang","Masjid Raya Al-A'zhom",'Masjid raya dengan kubah-kubah biru besar di pusat Kota Tangerang.'],
  ['pintuAir','tangerang','Pintu Air Sepuluh','Bendung tua dengan sepuluh pintu di Sungai Cisadane.'],
  ['bentengHeritage','tangerang','Museum Benteng Heritage','Rumah tua Tionghoa di Pasar Lama yang kini menjadi museum.'],
  ['terminal3','tangerang','Terminal 3 Soekarno-Hatta','Terminal bandara bernomor paling besar di Soekarno-Hatta.'],
  ['iceBsd','tangsel','ICE BSD','Gedung pameran dan konvensi raksasa di BSD.'],
  ['ocean','tangsel','Ocean Park BSD','Taman air di BSD.'],
  ['iknPamulang','tangsel','Tugu Pamulang','Tugu di tengah jalan yang menjadi penanda Pamulang.'],
  ['iknLengkong','tangsel','Monumen Palagan Lengkong','Monumen pertempuran bulan Januari 1946 di Serpong.'],
  ['pyramid','bekasi','Piramida Terbalik','Bangunan dengan puncak menghadap ke bawah, di Summarecon Bekasi.'],
  ['patriot','bekasi','Stadion Patriot Candrabhaga','Stadion di pusat Kota Bekasi.'],
  ['barkah','bekasi','Masjid Agung Al-Barkah','Masjid agung di samping alun-alun Kota Bekasi.'],
  ['grandWisata','bekasi','Jembatan Grand Wisata','Jembatan megah yang melintas di atas jalan tol di Tambun.'],
  ['gedungSate','bandung','Gedung Sate','Kantor gubernur dengan enam bulatan seperti tusukan sate di puncaknya.'],
  ['jabbar','bandung','Masjid Raya Al Jabbar','Masjid di tengah danau. Dindingnya bersusun seperti sisik ikan.'],
  ['merdeka','bandung','Gedung Merdeka','Tempat Konferensi Asia-Afrika tahun 1955.'],
  ['monju','bandung','Monumen Perjuangan Rakyat Jawa Barat','Monumen berbentuk bambu runcing, lurus di utara Gedung Sate.'],
  ['kasepuhan','cirebon','Keraton Kasepuhan','Keraton dengan teras berpagar bata merah dan pendopo beratap sirap.'],
  ['sunyaragi','cirebon','Gua Sunyaragi','Taman sari yang dibangun menyerupai gua karang.'],
  ['balaiCrb','cirebon','Balai Kota Cirebon','Gedung putih tahun 1927 dengan hiasan udang di menaranya.'],
  ['kertajati','cirebon','Bandara Kertajati','Bandara di Majalengka dengan atap seperti ekor merak.'],
  ['pelabuhanMerak','banten','Pelabuhan Merak','Ujung barat Pulau Jawa. Dari sini feri menyeberang ke Sumatra.'],
  ['masjidBanten','banten','Masjid Agung Banten','Masjid kesultanan dengan atap tumpuk lima dan menara putih mirip mercusuar.'],
  ['speelwijk','banten','Benteng Speelwijk','Reruntuhan benteng VOC dekat muara, tidak jauh dari keraton kesultanan.'],
  ['situGunung','sukabumi','Jembatan Gantung Situ Gunung','Jembatan gantung panjang untuk pejalan kaki di atas hutan kaki Gunung Gede Pangrango.'],
  ['agungRatu','sukabumi','Masjid Agung Palabuhanratu','Masjid besar di kota pantai yang lekat dengan legenda Ratu Kidul.'],
  ['juangSmi','sukabumi','Gedung Juang ’45 Sukabumi','Gedung perjuangan di kota kecil di selatan Gunung Gede.'],
  ['naga','priangan','Kampung Naga','Perkampungan adat di lembah sungai. Semua rumahnya beratap ijuk dan menghadap arah yang sama.'],
  ['cangkuang','priangan','Candi Cangkuang','Bangunan batu kecil dari zaman Hindu di sebuah pulau di tengah situ, di Garut.'],
  ['cirahong','priangan','Jembatan Cirahong','Jembatan baja tinggi: kereta lewat di atas, kendaraan lewat di bawah relnya.'],
  ['birao','jatengbarat','Gedung Birao Tegal','Bekas kantor perusahaan kereta Belanda di kota warteg.'],
  ['museumBatik','jatengbarat','Museum Batik Pekalongan','Gedung tua yang menyimpan ratusan kain bermotif, di kota pesisir utara.'],
  ['teratai','jatengbarat','Menara Teratai Purwokerto','Menara pandang berpuncak bunga, di selatan Gunung Slamet.'],
  ['lawangSewu','semarang','Lawang Sewu','Bekas kantor kereta api yang namanya berarti seribu pintu.'],
  ['candiBorobudur','semarang','Candi Borobudur','Bangunan Buddha terbesar di dunia, bersusun dengan puluhan stupa berlubang.'],
  ['gerejaAyam','semarang','Gereja Ayam','Rumah doa di atas bukit dekat Borobudur. Bentuknya merpati bermahkota, tetapi orang mengira ayam.'],
  ['samPooKong','semarang','Sam Poo Kong','Kelenteng merah besar yang mengenang Laksamana Cheng Ho.'],
  ['prambanan','jogjasolo','Candi Prambanan','Tiga menara batu utama untuk Brahma, Siwa, dan Wisnu, tempat cerita Roro Jonggrang.'],
  ['tuguJogja','jogjasolo','Tugu Yogyakarta','Tiang putih berujung emas di tengah perempatan, segaris dengan keraton dan Merapi.'],
  ['zayedSolo','jogjasolo','Masjid Raya Sheikh Zayed','Masjid putih berkubah banyak, hadiah dari Uni Emirat Arab.'],
  ['menaraKudus','muria','Menara Kudus','Menara masjid dari bata merah yang bentuknya seperti candi Hindu.'],
  ['demakAgung','muria','Masjid Agung Demak','Masjid Wali Songo beratap tumpuk tiga dengan tiang dari serpihan kayu.'],
  ['bledugKuwu','muria','Bledug Kuwu','Lumpur asin yang meletup-letup di dataran Grobogan, jauh dari laut.'],
  ['bukitLove','karimunjawa','Bukit Love','Bukit di kepulauan utara Jepara dengan tulisan kasih sayang menghadap laut.'],
  ['dewadaru','karimunjawa','Bandara Dewadaru','Landasan pendek di Pulau Kemujan, bernama seperti kayu keramat setempat.'],
  ['pelabuhanKarimunjawa','karimunjawa','Pelabuhan Karimunjawa','Dermaga kapal dari Jepara di sebuah taman nasional laut.'],
  ['pendemNgawi','madiun','Benteng Van den Bosch','Benteng Belanda di pertemuan Bengawan Solo dan Bengawan Madiun, dikelilingi tanggul.'],
  ['sarangan','madiun','Telaga Sarangan','Danau di lereng Gunung Lawu dengan pulau kecil di tengahnya.'],
  ['agungPonorogo','madiun','Masjid Agung Ponorogo','Masjid di sebelah alun-alun kota reog.'],
  ['tuguPahlawan','surabaya','Tugu Pahlawan','Monumen berbentuk paku terbalik untuk pertempuran 10 November.'],
  ['suroboyo','surabaya','Jembatan Suroboyo','Jembatan melengkung di tepi pantai Kenjeran dengan air mancur.'],
  ['akbarSby','surabaya','Masjid Nasional Al-Akbar','Masjid besar berkubah biru kehijauan di tepi jalan tol kota.'],
  ['suramadu','madura','Jembatan Suramadu','Jembatan laut terpanjang di Indonesia, bertali dari dua menara.'],
  ['keratonSumenep','madura','Keraton Sumenep','Istana di ujung timur pulau garam, dengan gerbang Labang Mesem.'],
  ['kalianget','madura','Pelabuhan Kalianget','Dermaga ujung timur Madura, dekat bekas pabrik garam tua.'],
  ['gumul','malang','Simpang Lima Gumul','Bangunan mirip Arc de Triomphe di tengah bundaran, di Kediri.'],
  ['makamSoekarno','malang','Makam Soekarno','Tempat peristirahatan proklamator di Blitar.'],
  ['candiSingosari','malang','Candi Singosari','Peninggalan kerajaan Ken Arok di utara Malang.'],
  ['poten','jember','Pura Luhur Poten','Tempat ibadah umat Hindu Tengger di tengah lautan pasir.'],
  ['papuma','jember','Tanjung Papuma','Tanjung berpasir putih dengan batu karang tinggi di pantai selatan.'],
  ['pltuPaiton','jember','PLTU Paiton','Pembangkit listrik besar bercerobong tinggi di tepi jalan pantura.'],
  ['pelabuhanKetapang','ujungtimur','Pelabuhan Ketapang','Ujung timur Pulau Jawa. Dari sini feri menyeberang ke Bali.'],
  ['gandrung','ujungtimur','Patung Gandrung','Penari raksasa di tepi pantai Selat Bali.'],
  ['pantaiBoom','ujungtimur','Pantai Boom','Pantai bekas pelabuhan lama yang kini punya marina, di kota Banyuwangi.'],
  ['pelabuhanBawean','bawean','Pelabuhan Bawean','Dermaga Sangkapura di pulau rusa, di utara Gresik.'],
  ['harunThohir','bawean','Bandara Harun Thohir','Bandara kecil di pulau di tengah Laut Jawa, bernama seorang pahlawan KKO.'],
  ['masjidSangkapura','bawean',"Masjid Jami' Sangkapura",'Masjid di depan alun-alun pulau kecil yang banyak perantaunya di Singapura.'],
  ['batuGuluk','kangean','Pelabuhan Batu Guluk','Dermaga di pulau jauh di timur Madura, terkenal dengan ayam bekisar.'],
  ['kilangPagerungan','kangean','Kilang Gas dan Bandara Pagerungan','Pulau kecil penghasil gas alam di timur jauh Madura.'],
  ['mercusuarAnyer','banten','Mercusuar Cikoneng Anyer','Menara besi putih dari 1885 ini memandu kapal di Selat Sunda, dekat titik nol Jalan Raya Pos.'],
  ['masjidPandeglang','banten','Masjid Agung Ar-Rahman Pandeglang','Dua menara persegi bertopi hijau mengapit gerbangnya, dengan kubah emas di belakang.'],
  ['alunPandeglang','banten','Alun-Alun Pandeglang','Lapangan bola, pendopo panjang, dan patung badak bercula satu di kota kaki Gunung Karang.'],
  ['stasiunCimahi','bandung','Stasiun Cimahi','Sejak 1884 kereta singgah di kota tentara ini, tepat di barat Bandung.'],
  ['jatiluhur','bandung','Bendungan Jatiluhur','Di danau buatan ini ada corong bundar raksasa yang menelan air berlebih.'],
  ['istanaCipanas','bandung','Istana Cipanas','Rumah kayu putih kepresidenan di hawa sejuk kaki Gunung Gede.'],
  ['gunungPadang','bandung','Situs Gunung Padang','Lima teras penuh balok andesit berjajar di punggung bukit, peninggalan zaman megalitik.'],
  ['pelabuhanPatimban','cirebon','Pelabuhan Patimban','Pulau buatan di pantai utara Subang, tempat ribuan mobil baru menunggu kapal.'],
  ['jatigede','cirebon','Bendungan Jatigede','Timbunan batu yang membendung Cimanuk. Empat pintu airnya beratap merah.'],
  ['alunSumedang','cirebon','Alun-Alun Sumedang','Di tengah tamannya ada tugu batu berkubah, kenangan bagi seorang pangeran bupati.'],
  ['geusanUlun','cirebon','Museum Prabu Geusan Ulun','Mahkota emas Kerajaan Sumedang Larang tersimpan di gedung tua beratap genteng ini.'],
  ['astanaGunungJati','cirebon','Makam Sunan Gunung Jati','Peziarah melewati gerbang putih terbelah dan dinding berhias piring keramik, di kaki bukit seorang wali.'],
  ['kilangBalongan','cirebon','Kilang Balongan','Tangki bundar berjajar di pesisir Indramayu, dan api kecil menyala di pucuk cerobongnya.'],
  ['linggarjati','cirebon','Gedung Perundingan Linggarjati','Di rumah putih kaki Ciremai ini, Indonesia dan Belanda berunding pada November 1946.'],
  ['alunCiamis','priangan','Alun-Alun Ciamis','Air mancur di tengah taman; di seberang jalan, kubah hijau emas diapit dua menara kembar.'],
  ['banjarKA','priangan','Stasiun Banjar','Namanya mirip kota di Kalimantan, tetapi keretanya berhenti di tepi timur Jawa Barat.'],
  ['alunBrebes','jatengbarat','Alun-Alun Brebes','Di lapangan ini bawang merah dan telur asin dijadikan tugu, dekat masjid berkubah kembar.'],
  ['guciForest','jatengbarat','Guci Forest','Berendam air panas di antara pinus, di kaki Gunung Slamet.'],
  ['alunPemalang','jatengbarat','Alun-Alun Pemalang','Tugu nanas berdiri di dekat air mancur segi delapan, di seberang masjid putih bermenara.'],
  ['alunKajen','jatengbarat','Alun-Alun Kajen','Kitab terbuka di dalam cincin emas, di tengah lapangan ibu kota Kabupaten Pekalongan.'],
  ['soedirman','jatengbarat','Patung Jenderal Soedirman','Panglima bermantel panjang berdiri di bundaran, di kabupaten tempat ia lahir pada 24 Januari 1916.'],
  ['wijck','jatengbarat','Benteng Van der Wijck','Benteng merah bersisi delapan, dengan kereta mini berjalan di atapnya.'],
  ['alunPati','muria','Alun-Alun Pati','Lapangan berhuruf besar di timur Gunung Muria, di seberangnya masjid berkubah hijau dengan satu menara tinggi.'],
  ['pltuBatang','semarang','PLTU Batang','Di tepi Laut Jawa, cerobong belang merah putih menjulang di belakang dua boiler raksasa.'],
  ['alunKendal','semarang','Alun-Alun Kendal','Kubah emas dan menara hijau pucat berdiri di tepi jalan pantura, di utara lapangan kota.'],
  ['gedongSongo','semarang','Candi Gedong Songo','Namanya menyebut sembilan, tetapi candinya tersebar dalam beberapa kelompok di lereng Ungaran.'],
  ['museumAmbarawa','semarang','Museum Kereta Api Ambarawa','Stasiun tua yang dibuka pada 21 Mei 1873 ini kini menjadi rumah lokomotif uap.'],
  ['lapPancasila','semarang','Lapangan Pancasila Salatiga','Tiga pahlawan berdiri bersama di tepi lapangan kota sejuk ini: Adisutjipto, Yos Sudarso, dan Sudiarto.'],
  ['menaraAir','semarang','Menara Air Magelang','Tiga puluh dua kaki menyangga tubuh bundarnya di tepi alun-alun. Sejak 1920 ia menyimpan air untuk kota.'],
  ['alunTemanggung','semarang','Alun-Alun Temanggung','Lapangan berpagar pohon rindang di kota tembakau, ditemani masjid agung bermenara kembar.'],
  ['telagaWarna','semarang','Telaga Warna Dieng','Belerang membuat airnya hijau dan toska, sementara telaga kembarannya di sebelah tetap gelap seperti cermin.'],
  ['kutoarjoKA','semarang','Stasiun Kutoarjo','Dibuka pada 20 Juli 1887, inilah stasiun besar di barat Purworejo.'],
  ['adiSoemarmo','jogjasolo','Bandara Adi Soemarmo','Atapnya joglo berderet, tamunya datang dari langit, dan kereta menjemput di sampingnya.'],
  ['tuguKartasura','jogjasolo','Tugu Kartasura','Garuda bertengger di puncaknya, di pertemuan jalan Solo, Yogya, dan Semarang.'],
  ['museumSangiran','jogjasolo','Museum Sangiran','Di bawah kerucut emas tersimpan tulang penghuni Jawa dari ratusan ribu tahun lalu.'],
  ['gajahMungkur','jogjasolo','Waduk Gajah Mungkur','Empat pintu biru menahan Bengawan Solo hingga menjadi danau luas di selatan.'],
  ['pantaiParangtritis','jogjasolo','Pantai Parangtritis','Pasirnya kelabu, andong lalu-lalang di tepi ombak, dan orang mengaitkannya dengan Ratu Kidul.'],
  ['makamImogiri','jogjasolo','Makam Imogiri','Naiki ratusan anak tangga ke bukit tempat raja-raja Mataram beristirahat.'],
  ['pantaiBaron','jogjasolo','Pantai Baron','Sungai bawah tanah bermuara di teluk kecil ini, dan menara putih mengawasi dari tebing timur.'],
  ['alunMejayan','madiun','Alun-Alun Mejayan','Lapangan di Caruban dengan pendopo beratap gelap dan nama Reksogati berhuruf jingga.'],
  ['alunNganjuk','madiun','Alun-Alun Nganjuk','Di Kota Angin, seorang kapten berdiri menghadap plaza melengkung, tak jauh dari prajurit emas di air mancur.'],
  ['wonorejo','madiun','Waduk Wonorejo','Timbunan batu setinggi sekitar 100 meter di Tulungagung, menahan danau di antara bukit.'],
  ['klayar','madiun','Pantai Klayar','Di pantai Pacitan ini ombak meniup celah karang sampai bersiul seperti alat musik.'],
  ['jembatanLama','malang','Jembatan Lama Kediri','Sejak 1869 kaki-kaki besinya berdiri di Brantas, di kota tahu.'],
  ['candiJawi','malang','Candi Jawi','Ramping, dikelilingi parit teratai, memadukan Siwa dan Buddha, dan terkait Raja Kertanegara.'],
  ['safariPrigen','malang','Taman Safari Prigen','Dua gading raksasa bersilang di tepi jalan raya; ikuti jalannya untuk bertemu satwa di kaki Arjuno.'],
  ['alunPasuruan','malang','Alun-Alun Kota Pasuruan','Dua belas payung raksasa mekar di antara masjid dan lapangan berjalur delapan.'],
  ['tumpakSewu','jember','Air Terjun Tumpak Sewu','Airnya turun seperti tirai setengah lingkaran di selatan Semeru.'],
  ['masjidTuban','surabaya','Masjid Agung Tuban','Kubah biru berjaring kuning dijaga enam menara, di kota pesisir utara.'],
  ['kwanSingBio','surabaya','Klenteng Kwan Sing Bio','Menghadap laut, dan di atas gerbangnya bertengger kepiting raksasa, bukan naga.'],
  ['alunBojonegoro','surabaya','Alun-Alun Bojonegoro','Hutan kecil di tengah kota dengan air mancur segi delapan, di seberang masjid berkubah hijau putih.'],
  ['baharilamongan','surabaya','Wisata Bahari Lamongan','Dulu pantai bernama Tanjung Kodok; kini seekor kepiting jingga menyambut tamu di pintunya.'],
  ['ringinContong','surabaya','Ringin Contong','Menara air dari zaman Belanda dan pohon beringin berbagi satu pulau di tengah simpang.'],
  ['museumTebuireng','surabaya','Museum Islam Indonesia di Tebuireng','Piramida terbelah, separuh putih dan separuh gelap berjaring, di dekat pesantren besar Jombang.'],
  ['alunMojokerto','surabaya','Alun-Alun Kota Mojokerto','Pilar emas berpilin 45 meter berdiri di atas kaki bata.'],
  ['gerbongMaut','jember','Monumen Gerbong Maut','Gerbong hitam di atas sekelompok pejuang, mengenang 46 tahanan yang gugur pada November 1947.'],
  ['ketapangKA','ujungtimur','Stasiun Ketapang','Dulu bernama Banyuwangi Baru; dari sini penumpang kereta tinggal selangkah ke kapal menuju Bali.'],
  ['pelabuhanMasalembu','masalembu','Pelabuhan Masalembu','Dermaga panjang berujung huruf T di pulau kecil Laut Jawa, jauh di utara Madura.'],
  ['monkasel','surabaya','Monumen Kapal Selam','Dulu menyelam di laut, kini tubuh hijau-hitamnya beristirahat di tepi Kalimas.'],
  ['tunjungan','surabaya','Tunjungan Plaza','Mal besar yang tumbuh bertahap dengan nomor satu sampai enam, dikelilingi menara kaca di pusat kota.'],
  ['suraBaya','surabaya','Patung Sura dan Baya','Dua hewan air bergulat di depan kebun binatang; nama keduanya menjadi nama kota.'],
  ['balaiSby','surabaya','Balai Kota Surabaya','Atap cokelatnya sangat panjang, dan wali kota berkantor di sini.'],
  ['kotaLama','surabaya','Kota Lama Surabaya','Gedung putih berderet tiang bertetangga dengan menara berujung merah yang mirip cerutu.'],
  ['jembatanMerahSby','surabaya','Jembatan Merah','Kalimas mengalir di bawahnya, dan sebuah lagu perjuangan memakai namanya.'],
  ['hosSby','surabaya','House of Sampoerna','Empat tiang putih menjaga pabrik tua yang kini menjadi museum kretek.'],
  ['chengHoo','surabaya','Masjid Cheng Hoo','Atapnya bersusun segi delapan seperti pagoda, tetapi dari sini terdengar azan.'],
  ['pakuwonMall','surabaya','Pakuwon Mall','Mal di barat kota dengan dinding putih bergelombang dan menara tinggi di atasnya.'],
  ['simpangLimaSmg','semarang','Simpang Lima Semarang','Lapangan hijau yang dikepung pohon, tempat lima jalan besar bertemu.'],
  ['marba','semarang','Gedung Marba dan Kota Lama Semarang','Bata merah bergaris putih di sudut jalan, dekat gereja berkubah.'],
  ['tayKakSie','semarang','Klenteng Tay Kak Sie','Naga merayap di atap hijau, dan seorang laksamana berdiri di halamannya.'],
  ['poncol','semarang','Stasiun Semarang Poncol','Bangunan putih panjang dengan satu atap merah tua, tempat kereta singgah di kota pelabuhan.'],
  ['ranggawarsita','semarang','Museum Ranggawarsita','Atap joglo merah menjaga benda lama, memakai nama seorang pujangga.'],
  ['jatidiri','semarang','Stadion Jatidiri','Cincin atap pucat di perbukitan selatan kota, riuh saat bola bergulir.'],
  ['bentengVre','jogjasolo','Benteng Vredeburg','Museum di balik tembok pertahanan, berhadapan dengan istana kepresidenan di ujung Malioboro.'],
  ['gedungAgung','jogjasolo','Gedung Agung','Istana kepresidenan dengan halaman luas di seberang Benteng Vredeburg.'],
  ['titikNolYk','jogjasolo','Titik Nol Kilometer Yogyakarta','Kantor pos dan gedung bank tua mengapit simpang di utara alun-alun keraton.'],
  ['alunKidul','jogjasolo','Alun-Alun Kidul','Coba berjalan dengan mata tertutup melewati dua beringin di selatan Keraton Yogyakarta.'],
  ['monjali','jogjasolo','Monumen Jogja Kembali','Museum berbentuk kerucut di tepi jalan lingkar utara Yogyakarta.'],
  ['balairungUgm','jogjasolo','Balairung UGM','Gedung pusat kampus di Bulaksumur menghadap lapangan Grha Sabha Pramana.'],
  ['papanMalioboro','jogjasolo','Papan Nama Jalan Malioboro','Papan hijau yang sering jadi latar swafoto di dekat Stasiun Tugu.'],
  ['menaraYia','jogjasolo','Menara Pengawas YIA','Dari atas menara ini petugas memantau landasan di pesisir Kulon Progo.'],
  ['vastenburg','jogjasolo','Benteng Vastenburg','Benteng di dekat Balai Kota Solo dengan gerbang putih dan sudut pertahanan menonjol.'],
  ['pasarGede','jogjasolo','Pasar Gede Solo','Pasar dua lantai di dekat Kali Pepe, terkenal dengan es dawet telasih.'],
  ['manahan','jogjasolo','Stadion Manahan','Atap berbentuk cincin menaungi tribun tempat Persis Solo berlaga.'],
  ['tjolomadoe','jogjasolo','De Tjolomadoe','Cerobong tinggi berdiri di bekas pabrik gula di Karanganyar.'],
  ['pagelaranSolo','jogjasolo','Pagelaran dan Siti Hinggil Surakarta','Bangsal terbuka beratap lebar di antara Alun-Alun Utara dan Keraton Surakarta.'],
  ['malangKA','malang','Stasiun Malang','Dua pintu masuk di sisi berbeda rel, salah satunya menghadap Jalan Kertanegara.'],
  ['merdekaMl','malang','Alun-Alun Merdeka Malang','Taman kota berair mancur di depan Masjid Jami Malang.'],
  ['ijenMl','malang','Jalan Ijen · Katedral Malang','Menara kembar sebuah katedral di tepi bulevar rindang di Malang.'],
  ['jodipan','malang','Kampung Warna-Warni Jodipan','Jembatan kaca menghubungkan deretan rumah warna-warni di dua sisi Brantas.'],
  ['rektoratUb','malang','Rektorat Universitas Brawijaya','Gedung pusat kampus beratap limasan di kawasan Ketawanggede.'],
  ['jatimPark','malang','Jawa Timur Park 1','Taman rekreasi dan belajar di Jalan Kartika, Kota Batu.'],
  ['alunBatu','malang','Alun-Alun Batu','Bianglala dan patung apel menghiasi taman di tengah kota wisata pegunungan.']
];

// The quiz also uses places with a recognisable shape or setting.
export const extras=[
  ['parliament','jakarta','Gedung DPR/MPR'],['istanaMerdeka','jakarta','Istana Merdeka'],['kpk','jakarta','Gedung Merah Putih KPK'],
  ['mk','jakarta','Mahkamah Konstitusi'],['bank','jakarta','Museum Bank Indonesia'],['pagoda','jakarta','Pagoda Pantjoran PIK'],
  ['tuguApi','jakarta','Tugu Api Pancasila'],['museumIndonesia','jakarta','Museum Indonesia TMII'],['dufan','jakarta','Dunia Fantasi'],
  ['kelapa','jakarta','Pelabuhan Sunda Kelapa'],['priok','jakarta','Pelabuhan Tanjung Priok'],['halim','jakarta','Bandara Halim'],
  ['marinaAncol','jakarta','Marina Ancol'],['candraNaya','jakarta','Candra Naya'],['marzuki','jakarta','Taman Ismail Marzuki'],
  ['southQDome','jakarta','South Quarter Dome'],['schmutzer','jakarta','Pusat Primata Schmutzer'],
  ['devoyage','bogor','Devoyage Bogor'],['sentul','bogor','Sirkuit Sentul'],['siccHall','bogor','SICC Sentul'],['puncak','bogor','Kebun Teh Puncak'],
  ['safari','bogor','Taman Safari Cisarua'],['iknPancakarsa','bogor','Tugu Pancakarsa'],['ipb','bogor','Rektorat IPB Dramaga'],
  ['rector','depok','Rektorat UI'],['balairung','depok','Balairung UI'],['uiii','depok','Kampus UIII'],
  ['umnEgg1','tangerang','Universitas Multimedia Nusantara'],['supermal','tangerang','Supermall Karawaci'],['arenaRing','tangerang','Indomilk Arena'],
  ['aeonBsd','tangsel','AEON Mall BSD'],['breeze','tangsel','The Breeze BSD'],['dreamland','tangsel','Paradise Dreamland'],['monash','tangsel','Monash University Indonesia'],
  ['wibawa','bekasi','Stadion Wibawa Mukti'],['goWet','bekasi','Go! Wet Waterpark'],['president','bekasi','President University'],['smb','bekasi','Summarecon Mall Bekasi'],
  ['gbla','bandung','Stadion GBLA'],['bosscha','bandung','Observatorium Bosscha'],['isola','bandung','Villa Isola'],
  ['sabuga','bandung','Sabuga ITB'],['ciwalk','bandung','Cihampelas Walk'],['katedralBdg','bandung','Katedral Santo Petrus Bandung'],
  ['siliwangi','bandung','Stadion Siliwangi'],['gasibu','bandung','Lapangan Gasibu'],['tult','bandung','Telkom University Landmark Tower'],
  ['pasupati','bandung','Jembatan Pasupati'],['rayaBdg','bandung','Masjid Raya Bandung'],['whooshTegalluar','bandung','Stasiun Whoosh Tegalluar'],
  ['stasiunCrb','cirebon','Stasiun Cirebon'],['taqwa','cirebon','Masjid Raya At-Taqwa Cirebon'],['ciptaRasa','cirebon','Masjid Agung Sang Cipta Rasa'],['batCrb','cirebon','Gedung BAT Cirebon']
];

// Every other landmark of the regions joins by itself, and so do the mountains.
const named=new Set([...hunt,...extras].map(([id])=>id)), elsewhere={whooshHalim:'jakarta',ujung:'surabaya'};
export const others=regional.flatMap(({id:region,landmarks})=>landmarks.filter(l=>!named.has(l.id))
  .map(l=>[l.id,elsewhere[l.id]??region,l.name.split(' · ')[0]]));
export const peaks=mountains.map(m=>{
  const view=mountainView(m.id);
  return {id:'gunung-'+m.id,city:'gunung',name:'Gunung '+m.name.split(' · ')[0],view,x:m.x,z:-m.n,reach:1600};
});

// places.json only ever grows at its end: [id, first day of the daily place].
// So a link that says how many places there were still has the same questions,
// and a place that is added today cannot change the daily place of today.
export const first=90, launch=5;
export const registered=()=>[...hunt,...extras,...others];
export function ordered(places) {
  const at=new Map(places.map(p=>[p.id,p]));
  return register.flatMap(([id,since])=>at.has(id)?[{...at.get(id),since}]:[]);
}

// Join the lists with the model catalogue. A preset that no longer exists is left out.
export function resolveLandmarks(rows,{jumps,sites},...views){
  return rows.flatMap(([id,city,name,clue,own])=>{
    const view=own??views.map(v=>v[id]?.view??v[id]).find(Array.isArray)??jumps.get(id)?.view;
    if(!view)return [];
    const site=sites.find(s=>s.id===id);
    const size=site?.w>5?Math.hypot(site.w,site.d):0;
    return [{id,city,name,clue,view,x:site?.x??view[0],z:site?.z??view[1],
      reach:Math.min(230,Math.max(id==='gbk'||id==='jis'?170:85,size*1.1))}];
  });
}
