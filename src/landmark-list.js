// Places used by the hunt and the quiz. An id refers to a camera preset.
// Rows without a preset carry their own view: x, z, height, bearing, pitch, y.
export const cities={jakarta:'Jakarta',bogor:'Bogor',depok:'Depok',tangerang:'Tangerang',tangsel:'Tangerang Selatan',bekasi:'Bekasi',bandung:'Bandung',cirebon:'Cirebon'};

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
  ['kertajati','cirebon','Bandara Kertajati','Bandara di Majalengka dengan atap seperti ekor merak.']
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
