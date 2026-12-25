// Themed tours over the places of the map, from west to east. Every stop has a
// story of its own in src/cerita. A link such as #tur=candi opens one of them.
export const themes=[
  {id:'jalan-pos',icon:'road',name:'Jalan Raya Pos',note:'Menyusuri jalan Daendels dari Anyer sampai Panarukan.',
    stops:['mercusuarAnyer','istanaBogor','istanaCipanas','merdeka','alunSumedang','kasepuhan','alunBrebes','marba','demakAgung','masjidTuban','jembatanMerahSby','alunSitubondo']},
  {id:'candi',icon:'layers',name:'Candi di Jawa',note:'Dari candi kecil di tengah situ sampai Borobudur dan Penataran.',
    stops:['cangkuang','arjunaDieng','gedongSongo','candiBorobudur','mendut','prambanan','sewu','candiSukuh','penataran','candiSingosari','candiJawi']},
  {id:'wali',icon:'mosque',name:'Jejak Wali Songo',note:'Masjid dan makam yang terkait para wali di pesisir utara.',
    stops:['masjidBanten','astanaGunungJati','ciptaRasa','demakAgung','menaraKudus','masjidTuban','ampel']},
  {id:'kereta',icon:'train',name:'Jejak Kereta Api',note:'Dari Whoosh kembali ke stasiun abad ke-19, lalu ke ujung timur.',
    stops:['whooshHalim','stasiunBdg','cirahong','stasiunCrb','tawang','lawangSewu','museumAmbarawa','yogyaKA','soloBalapan','madiunKA','gubeng','ketapangKA']},
  {id:'kota-tua',icon:'home',name:'Kota Tua',note:'Benteng, pelabuhan, dan gedung dagang dari zaman kolonial.',
    stops:['speelwijk','bentengHeritage','fatahillah','kelapa','bragaPermai','batCrb','blenduk','lawangOmbo','bentengVre','kotaLama','hosSby']},
  {id:'gunung-api',icon:'up',name:'Gunung Api',note:'Sepuluh gunung dari Gede sampai Ijen.',
    stops:['gunung-gedePangrango','gunung-papandayan','gunung-galunggung','gunung-ciremai','gunung-slamet','gunung-merapi','gunung-kelud','gunung-bromo','gunung-semeru','gunung-ijenMerapi']}
];
export const themeOf=id=>themes.find(t=>t.id===id);
// Seconds at every stop: enough to read a story of sixty words.
export const pause=17;
