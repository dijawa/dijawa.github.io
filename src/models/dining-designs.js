const white=0xf8f3e8,cream=0xefe2c6;

// key: [sign, sign background, lettering, walls, accent, shape of a free-standing outlet]
// Brands use their colours and typical outlet shape with plain lettering, no logos.
export const brands={
  starbucks:['STARBUCKS COFFEE','#17553f','#ffffff',0x3c3a35,0x17553f,'coffee'],
  kfc:['KFC','#c4161c','#ffffff',white,0xc4161c,'stripes'],
  mcd:["McDonald's",'#3a3a38','#ffc629',0x58534c,0xffc629,'drive'],
  pizzahut:['Pizza Hut','#c8202b','#ffffff',cream,0xc8202b,'hat'],
  burgerking:['BURGER KING','#d4261d','#ffdf9e',0x6b4630,0xe88126,'drive'],
  hokben:['HokBen','#e9b51c','#c21f26',white,0xd4282a,'japan'],
  solaria:['SOLARIA','#f3efe2','#d3322a',white,0xd3322a,'drive'],
  mixue:['MIXUE','#e0202b','#ffffff',white,0xe0202b,'drive'],
  dunkin:["DUNKIN'",'#ffffff','#e2147c',white,0xf58220,'drive'],
  richeese:['RICHEESE FACTORY','#e0322a','#ffd23c',0xf4c430,0xe0322a,'drive'],
  aw:['A&W','#d9551e','#ffffff',0x7a4426,0xe8742a,'drive'],
  dominos:["Domino's Pizza",'#1b5f9e','#ffffff',0xe9ecee,0xd42b3a,'drive'],
  gacoan:['MIE GACOAN','#1d1d22','#ffffff',0x37b0c4,0xe5398d,'steel'],
  jco:['J.CO DONUTS','#ef7f1a','#3a1d10',0x4a2c1c,0xef7f1a,'coffee'],
  yoshinoya:['YOSHINOYA','#ea6a12','#ffffff',white,0xea6a12,'japan'],
  cfc:['CFC','#d5252b','#fff2b8',white,0x2857a3,'stripes'],
  dbesto:["D'BESTO",'#e2231a','#ffe04a',0xf5cf38,0xe2231a,'drive'],
  wendys:["Wendy's",'#d3222f','#ffffff',cream,0xd3222f,'drive'],
  texas:['TEXAS CHICKEN','#d4582a','#ffffff',white,0xd4582a,'drive'],
  popeyes:['POPEYES','#f1702a','#ffffff',0xe3f0ea,0xf1702a,'drive'],
  subway:['SUBWAY','#1b7a3f','#ffd32c',white,0x1b7a3f,'drive'],
  marugame:['MARUGAME UDON','#1f1d1b','#ffffff',0xd9c19a,0x1f1d1b,'japan'],
  wingstop:['WINGSTOP','#0f4b34','#ffffff',0x2e4a3f,0x0f4b34,'steel'],
  sushitei:['SUSHI TEI','#201c1b','#ffffff',0x47382d,0xb3272d,'japan'],
  holland:['HOLLAND BAKERY','#e4681e','#ffffff',white,0xe4681e,'windmill'],
  breadtalk:['BreadTalk','#f2f0ea','#db4c1f',white,0xdb4c1f,'coffee'],
  roti:["ROTI'O",'#f0c419','#56301a',0xf0c419,0x56301a,'drive'],
  kenangan:['KOPI KENANGAN','#a8202b','#ffffff',white,0xa8202b,'coffee'],
  janjijiwa:['KOPI JANJI JIWA','#1c1c1c','#ffffff',0xe7e4de,0x1c1c1c,'coffee'],
  tuku:['TOKO KOPI TUKU','#f2efe6','#1f1f1f',white,0x5a4030,'coffee'],
  tomoro:['TOMORO COFFEE','#f07a1a','#ffffff',white,0xf07a1a,'coffee'],
  fore:['FORE COFFEE','#17604a','#ffffff',white,0x17604a,'coffee'],
  nako:['KOPI NAKO','#24211f','#ffffff',0xc9c4ba,0x3f5a48,'steel'],
  pointcoffee:['POINT COFFEE','#1d4f91','#ffffff',white,0xf3b42b,'coffee'],
  excelso:['EXCELSO','#6b1f2a','#f7e6c4',cream,0x6b1f2a,'coffee'],
  maxx:['MAXX COFFEE','#2a2320','#f3c84b',0x5a4636,0xf3c84b,'coffee'],
  chatime:['Chatime','#6b2f8a','#ffffff',white,0x6b2f8a,'coffee'],
  beanspot:['BEAN SPOT','#c4161c','#ffffff',white,0x1d1d1f,'coffee'],
  bakmigm:['BAKMI GM','#c8242c','#ffe08a',white,0xc8242c,'chinese'],
  senayan:['SATE KHAS SENAYAN','#5b2c1c','#f7dba0',cream,0x7a3e26,'joglo'],
  kaleyo:['BEBEK KALEYO','#e6a51c','#5b1f14',cream,0xb4341f,'joglo'],
  abuba:['STEAK ABUBA','#a51f24','#ffffff',cream,0xa51f24,'joglo'],
  dcost:["D'COST SEAFOOD",'#1a66ad','#ffe14a',white,0x1a66ad,'drive'],
  sederhana:['RESTORAN SEDERHANA','#b8202a','#ffe98a',white,0xb8202a,'gonjong'],
  simpangraya:['RM SIMPANG RAYA','#1f7a45','#ffeaa0',cream,0x1f7a45,'gonjong'],
  pagisore:['RM PAGI SORE','#8e1f24','#ffe3a0',cream,0x8e1f24,'gonjong'],
  kharisma:['WARTEG KHARISMA BAHARI','#1c8a4a','#ffe43c',0x8fd0a0,0x1c8a4a,'warung']
};

// Unbranded places carry their mapped name on a design for their kitchen.
const local={
  warteg:['Warteg','#1c7f58','#ffffff',0x9ccfb0,0x1c7f58,'warung'],
  padang:['Rumah Makan Padang','#b5302a','#ffe9a6',cream,0xb5302a,'gonjong'],
  lele:['Pecel Lele','#f0e9d4','#b5301f',cream,0x2f6fae,'tent'],
  angkringan:['Angkringan','#6e4527','#ffe6b0',cream,0xd98a2b,'tent'],
  warkop:['Warkop','#284c77','#ffffff',0xcfd9dd,0x284c77,'warung'],
  kopi:['Kedai Kopi','#4d3527','#f8ead2',0xe4dccd,0x684937,'coffee']
};
// The same kitchens as they look in one region, see dining-daerah.js.
const regional={
  hik:['Angkringan','#f3e6cb','#7a2f1c',cream,0xe0872c,'hik'],
  wartegal:['Warung Tegal','#1c7f58','#ffe95c',0xbfe0c4,0x1c7f58,'wartegal'],
  limasan:['Masakan Jawa','#4a3020','#f6dca0',cream,0x5c3a22,'limasan'],
  pendopo:['Masakan Jawa Timur','#7d2a20','#ffe3a0',cream,0x8d3526,'pendopo'],
  saung:['Masakan Sunda','#4f6b2e','#fff0c0',cream,0x5d7a35,'saung'],
  madura:['Sate Madura','#f3e6cb','#b8232a',cream,0xc9302c,'madura']
};
const cuisines={
  sushi:['Restoran Jepang','#27211f','#ffffff',0xcdb48c,0x7a2a28,'japan'],
  korea:['Restoran Korea','#1f3f6d','#ffffff',0xe6dfd0,0xb8323a,'chinese'],
  chinese:['Bakmi dan bakso','#b42a26','#ffe38c',cream,0xb42a26,'chinese'],
  sate:['Sate dan soto','#7b3420','#ffe7b0',cream,0x8e3f27,'warung'],
  seafood:['Seafood','#175f8c','#ffffff',0xdfe9ea,0x175f8c,'saung'],
  pizza:['Restoran Italia','#2d6b43','#ffffff',cream,0xb5392f,'coffee'],
  steak:['Steak dan grill','#2b2624','#ffb765',0x6b4a38,0xb5442a,'steel'],
  ayam:['Ayam dan bebek','#c4481d','#fff0c0',cream,0xc4481d,'joglo'],
  sunda:['Masakan Nusantara','#5b3d24','#f8e2b0',cream,0x7d5432,'joglo'],
  teh:['Teh dan es krim','#d0567f','#ffffff',white,0xd0567f,'coffee'],
  bakery:['Toko roti','#a8622c','#fff4dc',cream,0xa8622c,'coffee'],
  bar:['Bar','#1d1b26','#ff9ad0',0x34323c,0x8a4fc4,'steel'],
  foodcourt:['Pujasera','#d1662a','#ffffff',cream,0x2f8257,'saung'],
  cepatsaji:['Cepat saji','#c73a28','#fff2b8',white,0xc73a28,'drive'],
  resto:['Restoran','#3b5560','#ffffff',cream,0x6c5a48,'house']
};
export const designs={...brands,...local,...regional,...cuisines};
export const presets=Object.fromEntries(['warteg','padang','lele','angkringan','warkop','kopi','sederhana','kharisma',
  'kfc','mcd','pizzahut','burgerking','hokben','richeese','aw','gacoan','solaria','mixue','bakmigm','kaleyo',
  'starbucks','kenangan','tuku','holland','sushi','seafood'].map(key=>[key,designs[key]]));
