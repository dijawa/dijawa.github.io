"""Rebuild detailed district footprints from the local OpenFreeMap tile cache."""
import json
import math
import re
import sys
from functools import lru_cache
from pathlib import Path

import mercantile
from build_venues import buildings

# Approximate centres of the oriented bounding rectangles in scene metres.
CENTRES = {
    "unilever": (-20505, 13208),
    "bsdJunction": (-18799, 11468),
    "ekaMain": (-18307, 12994),
    "ekaTower": (-18365, 12951),
    "ekaLobby": (-18299, 12966),
    "bosgil": (-21425, 11679),
    "bandarMarket": (-20435, 6866),
    "bandarHall": (-20411, 6867),
    "breezeMarket": (-20109, 13386),
    "breezeFood": (-19915, 13306),
    "breezeEast": (-19939, 13256),
    "breezeWest": (-20110, 13323),
    "breezeCourt": (-19986, 13349),
    "breezeNorth": (-19991, 13242),
    "breezeShops": (-20066, 13342),
    "breezeJetty": (-20117, 13249),
    "breezeLounge": (-20127, 13228),
    "breezeCafe": (-20018, 13311),
    "breezeGarden": (-20046, 13304),
    "breezeBar": (-20098, 13283),
    "breezeBrew": (-20076, 13296),
    "breezeLake": (-20142, 13198),
    "breezeVilla": (-20082, 13187),
    "breezeSouth": (-20043, 13442),
    "breezeCinema": (-19934, 13421),
    "santikaIce": (-21998, 12995),
    "amaris": (-34131, 7017),
    "wiyata": (-583, 21925),
    "wiyata2": (-592, 21848),
    "resort2": (335, 46736),
    "resort3": (385, 46762),
    "resort4": (395, 46704),
    "gop": (-20505, 13336),
    "sml": (-20337, 13290),
    "monash": (-20247, 13385),
    "unpam": (-15867, 18218),
    "living": (-12772, 10750),
    "santika": (-12603, 10602),
    "ursula": (-16786, 13344),
    "sky1": (-21025, 13585),
    "sky2": (-20911, 13539),
    "sky3": (-20968, 13513),
    "uph": (-24730, 5183),
    "uph2": (-24758, 5216),
    "uph3": (-24856, 5301),
    "sph": (-25326, 6562),
    "sph2": (-25250, 6576),
    "siloam": (-26276, 4872),
    "medicine": (-26381, 4882),
    "citra": (-34712, 5350),
    "pakuwon": (17058, 8269),
    "tpa": (17079, 8310),
    "tpb": (17020, 8271),
    "revo": (17117, 8086),
    "metropolitan": (17243, 7449),
    "horison": (17135, 7483),
    "crystal": (-598, 20340),
    "rsui": (-618, 21131),
    "rsTower": (-631, 21110),
    "detos": (-358, 21146),
    "margonda": (-422, 21128),
    "savero": (-521, 22200),
    "ipb": (-12128, 41909),
    "ipbLibrary": (-12010, 41730),
    "ipbGym": (-12235, 41498),
    "ipbBaranang": (-3187, 46333),
    "resort": (333, 46670),
    "jungleGate": (6540, 43394),
    "tera": (-18551, 12648),
    "itc": (-18913, 11608),
    "plazaBsd": (-19065, 10835),
    "eastvara": (-24958, 12511),
    "ararasa": (-21886, 11178),
    "prasmul": (-21651, 13204),
    "atma": (-20471, 15218),
    "intermoda": (-21248, 15427),
    "trembesi": (-18473, 12516),
    "zuri": (-18579, 12352),
    "sapphire": (-20435, 11905),
    "alsut": (-20100, 4537),
    "carstensz": (-22671, 9812),
    "jpoMall": (-19427, 4301),
    "episode": (-23805, 8336),
    "jhl": (-23763, 8211),
    "tangcity": (-22260, 1417),
    "bentengHeritage": (-22743, -279),
    "broadway": (-20367, 6783),
    "sdc": (-24212, 8381),
    "centralPik": (-9829, -9936),
    "puri": (-10618, 748),
    "puriOne": (-10612, 967),
    "moi": (6298, -3344),
    "emporium": (-4889, -5923),
    "blokm": (-3822, 7007),
    "spark": (-3425, 3451),
    "macan": (-7468, 1104),
    "transport": (7045, 13672),
    "setu": (-1103, 17390),
    "glodok": (-2523, -4382),
    "royal": (10655, 55019),
    "zoologi": (-4232, 46689),
    "btm": (-4365, 46820),
    "boxies": (-902, 50055),
    "keboen": (-3277, 45794),
    "kotaWisata": (13741, 20782),
    "pesona": (1019, 22017),
    "sawangan": (-10035, 21577),
    "dmall": (-916, 22741),
    "bellevue": (-5834, 15059),
    "thohir": (6608, 27208),
    "gdc": (-730, 26383),
    "mega": (17497, 7569),
    "cyber": (17274, 7239),
    "lwGrand": (23429, 12359),
    "transPark": (20124, 7594),
    "lagoon": (15896, 7791),
    "lippoCik": (33409, 16889),
    "hollywood": (37133, 12322),
    "livingJab": (34833, 13037),
    "prasmulNorth": (-21631, 13111),
    "prasmulTower": (-21627, 13088),
    "atmaEast": (-20418, 15228),
    "tangWest": (-22328, 1432),
    "tangSouth": (-22395, 1466),
    "zuriWing": (-18559, 12352),
    "bySea": (-9438, -9769),
    "setuHall": (-1085, 17416),
    "eastWing0": (-25033, 12601),
    "eastWing1": (-24863, 12485),
    "eastWing2": (-24899, 12550),
    "eastWing3": (-25050, 12661),
    "eastWing4": (-24998, 12524),
    "eastWing5": (-24998, 12559),
    "eastWing6": (-24850, 12601),
    "eastWing7": (-24898, 12588),
    "eastWing8": (-24851, 12527),
    "eastWing9": (-24959, 12580),
    "eastWing10": (-25048, 12498),
    "eastWing11": (-25028, 12543),
    "eastWing12": (-24899, 12507),
    "eastWing13": (-24983, 12503),
    "eastWing14": (-24848, 12562),
    "eastWing15": (-24940, 12562),
    "eastWing16": (-25012, 12499),
    "eastWing17": (-24941, 12540),
    "eastWing18": (-25061, 12524),
    "carTower0": (-22676, 9756),
    "carTower1": (-22666, 9790),
    "carTower2": (-22647, 9851),
    "carTower3": (-22655, 9825),
    "tokyo0": (-15806, -15635),
    "tokyo1": (-15676, -15548),
    "tokyo2": (-15879, -15496),
    "tokyo3": (-15667, -15626),
    "tokyo4": (-15842, -15566),
    "tokyo5": (-15916, -15426),
    "meikEast0": (36783, 17518),
    "meikEast1": (36689, 17580),
    "meikEast2": (36785, 17581),
    "meikEast3": (36784, 17449),
    "navaTower0": (-20438, 12752),
    "navaTower1": (-20446, 12656),
    "navaTower2": (-20389, 12893),
    "navaTower3": (-20424, 12807),
    "navaTower4": (-20411, 12851),
    "navaTower5": (-20446, 12706),
    "navaHome0": (-20541, 12754),
    "navaHome1": (-20642, 12749),
    "navaHome2": (-20616, 12750),
    "navaHome3": (-20573, 12829),
    "navaHome4": (-20515, 12755),
    "navaHome5": (-20558, 12825),
    "navaHome6": (-20630, 12749),
    "navaHome7": (-20528, 12754),
    "navaHome8": (-20545, 12822),
    "navaHome9": (-20635, 12847),
    "navaHome10": (-20575, 12753),
    "gdcHome0": (-790, 26592),
    "gdcHome1": (-802, 26494),
    "gdcHome2": (-776, 26577),
    "gdcHome3": (-815, 26508),
    "gdcHome4": (-757, 26612),
    "gdcHome5": (-759, 26533),
    "gdcHome6": (-821, 26460),
    "gdcHome7": (-764, 26520),
    "seaShop0": (-9393, -9793),
    "seaShop1": (-9426, -9657),
    "seaShop2": (-9487, -9674),
    "seaShop3": (-9324, -9714),
    "seaShop4": (-9329, -9687),
    "seaShop5": (-9417, -9711),
    "seaShop6": (-9410, -9737),
    "resortWing0": (10705, 54967),
    "resortWing1": (10638, 55125),
    "resortWing2": (10551, 55085),
    "resortWing3": (10661, 54902),
    "president": (37111, 11607),
    "presidentNorth": (37125, 11469),
    "presidentEast": (37178, 11524),
    "presidentSouth": (37111, 11661),
    "javaPalace": (34762, 12825),
    "aeonSentul": (2516, 42642),
    "bellanova": (1030, 42621),
    "alanaSentul": (1461, 42925),
    "eastWing19": (-24986, 12542),
    "eastWing20": (-25046, 12525),
    "eastWing21": (-24944, 12509),
    "eastWing22": (-24984, 12581),
    "eastWing23": (-24976, 12480),
    "eastWing24": (-24947, 12484),
    "eastWing25": (-24925, 12508),
    "eastWing26": (-24933, 12586),
    "golfRow0": (-9734, -10069),
    "golfRow1": (-9802, -9990),
    "golfRow2": (-9617, -9977),
    "golfRow3": (-9631, -9946),
    "golfRow4": (-9743, -10050),
    "golfRow5": (-9771, -10029),
    "golfRow6": (-9779, -10015),
    "golfRow7": (-9575, -10093),
    "golfRow8": (-9707, -10108),
    "golfRow9": (-9692, -10123),
    "golfRow10": (-9584, -10062),
    "golfRow11": (-9650, -10159),
    "golfRow12": (-9660, -10142),
    "iceBsd": (-21965, 13202),
    "tmJambi": (6337, 13102),
    "tmDuniaAirTawar": (6731, 13514),
    "tmDKIJakarta": (6434, 13409),
    "tmLampung": (6517, 13404),
    "tmNanggroeAcehDarussalam": (6717, 13169),
    "tmKalimantanBarat": (6811, 13152),
    "tmKepulauanRiau": (6448, 13158),
    "tmSumateraSelatan": (6488, 13226),
    "tmSumateraUtara": (6685, 13141),
    "tmBengkulu": (6364, 13219),
    "tmJawaBarat": (6603, 13414),
    "tmJawaTengah": (6699, 13493),
    "tmJawaTimur": (6819, 13474),
    "tmYogyakarta": (6761, 13485),
    "tmKalimantanTengah": (7125, 13133),
    "tmSulawesiUtara": (7180, 13146),
    "tmMaluku": (7072, 13182),
    "tmSulawesiTengah": (7279, 13167),
    "tmSulawesiTenggara": (7187, 13470),
    "tmNusaTenggaraBarat": (6971, 13485),
    "tmKalimantanTimur": (6982, 13179),
    "tmSulawesiSelatan": (7124, 13497),
    "tmNusaTenggaraTimur": (7052, 13506),
    "tmKalimantanSelatan": (6908, 13159),
    "tmPenerangandanInformasi": (6413, 13072),
    "tmKeprajuritanIndonesia": (6826, 13755),
    "tmPusaka": (6720, 13712),
    "tmAsmat": (6504, 13771),
    "tmBatikIndonesia": (6726, 13769),
    "tmFaunaIndonesiaKomododanTamanReptil": (7290, 13583),
    "tmPerangko": (7338, 13594),
    "tmMinyakdanGasGrahaWidyaPatra": (7754, 13379),
    "tmListrikdanEnergiBaru": (7720, 13506),
    "tmPeragaanIlmuPengetahuandanTeknologi": (7496, 13390),
    "tmHakkaIndonesia": (7622, 13734),
    # Jakarta malls, offices, hospitals and cultural venues.
    "ciputraMall": (-5388, -1433),
    "citos": (-3899, 12189),
    "artha": (6302, -3909),
    "itcMangdu": (-1187, -5058),
    "wtcMangdu": (-524, -5258),
    "mangduSquare": (-396, -4702),
    "malMangdu": (-1246, -4869),
    "harcoMangdu": (-732, -4662),
    "pasarPagi": (-1405, -4994),
    "cempakaMas": (4672, -1839),
    "bassura": (4765, 4714),
    "gpSquare": (4333, 941, 202),
    "kalibataSquare": (1890, 8308),
    "kemangMall": (-2487, 8853),
    "baywalk": (-6203, -8079),
    "pgc": (3361, 8974),
    "tamini": (5161, 12137),
    "cijunction": (6529, 20826),
    "pluitVillage": (-5029, -7162),
    "tamanPalem": (-11445, -4603),
    "kramatJati": (3715, 9897),
    "arion": (6121, 1429),
    "lindeteves": (-2003, -3877),
    "pejatenPark": (-674, 10979),
    "mgk": (1540, -2938),
    "plazaKalibata": (2294, 8399),
    "sunterMall": (3956, -4756),
    "seasons": (-4294, -3034),
    "permataHijau": (-5686, 4390),
    "saidah": (2668, 6927),
    "centralCity": (-2228, -3737),
    "candraNaya": (-2216, -3740),
    "jiexpoTheatre": (1341, -3663),
    "jiexpoHallA": (1228, -3642),
    "jiexpoHallB": (1293, -3775),
    "jiexpoHallC": (1374, -3786),
    "jiexpoHallD": (1274, -3929),
    "timLong": (415, 908),
    "timDome": (444, 994),
    "timPark": (373, 1008),
    "timTheatre": (550, 963),
    "timGraha": (535, 880),
    "poi1": (-5806, 9029),
    "poi2": (-5882, 8951),
    "poi3": (-5898, 9039),
    "poi5": (-5848, 9093),
    "gandaria8": (-5721, 6816),
    "menaraIndomaret": (-10630, -7801),
    "asgTower": (-10558, -7821),
    "metroTower": (-5580, 12364),
    "southQ1": (-5523, 12549),
    "southQ2": (-5537, 12456),
    "southQ3": (-5623, 12458),
    "office18": (-399, 13051),
    "pheTower": (-230, 13153),
    "beltwayA": (-1918, 12106),
    "beltwayC": (-1931, 12167),
    "grahaSim1": (-581, 12780),
    "grahaSim2": (-558, 12743),
    "menaraMth": (2210, 6785),
    "hkTower": (4213, 7105),
    "tzuPodium": (-10616, -8293),
    "tzuWing": (-10670, -8313),
    "tzuTower": (-10612, -8301),
    "siloamSim": (-5608, 12276),
    "yarsi": (3777, -1233),
    "herminaKmy": (1164, -2968),
    "rsPluit": (-3947, -6129),
    "rsHusada": (-621, -3718),
    "rsudPM": (-1672, 12492),
    "primayaKG": (10451, -1885),
    "budhiAsih": (3087, 8253),
    # Malls, hospitals, hotels, campuses and landmarks outside Jakarta.
    "ciputraTgr": (-34341, 8850),
    "metropolis": (-21933, 1835),
    "balekota": (-21295, -166),
    "grandSerpong": (-22425, 4507),
    "borobudurCld": (-14048, 4901),
    "cbdCiledug": (-14041, 4722),
    "dadapCity": (-15808, -9827),
    "wtcSerpong": (-19870, 9402),
    "lotteBintaro": (-12316, 10326),
    "pamulangSq": (-12170, 17860),
    "dtcDepok": (-4698, 23668),
    "itcDepok": (-1331, 23365),
    "plazaDepok": (-1044, 23323),
    "transDepok": (-2043, 24236),
    "btwBogor": (-5451, 45835),
    "pgbBogor": (-5303, 45510),
    "dewiSartika": (-4743, 45188),
    "jembatanMerah": (-5319, 45844),
    "transYasmin": (-6593, 41437),
    "cibinongSq": (964, 32958),
    "itcCibinong": (3043, 33076),
    "cityPoint": (2020, 31755),
    "metmallCil": (15579, 24087),
    "lokasari": (-1956, 48689),
    "grandMallBks": (16442, 5165),
    "btcBekasi": (20627, 8557),
    "bluPlaza": (19126, 8280),
    "greenwalk": (20396, 8935),
    "primaOrchard": (19918, 4330),
    "pondokGede": (8451, 11440),
    "plazaCibubur": (8864, 21586),
    "timesSquare": (9373, 21840),
    "citywalkCik": (32363, 16258),
    "aeonDelta": (39896, 18794),
    "proyekTc": (18562, 6662),
    "borobudurBks": (19537, 7457),
    "nagaPekayon": (16808, 9214),
    "siloamCik": (33215, 16611),
    "emcCibitung": (27426, 11980),
    "mkGading": (-24903, 7566),
    "sariAsih": (-14434, 12239),
    "mkBintaro": (-10387, 9917),
    "bundaMargonda": (-74, 20350),
    "herminaGW": (23512, 10540),
    "medikaBsd": (-18544, 11392),
    "primayaTgr": (-22654, 3706),
    "emcAlsut": (-20361, 7055),
    "risHospital": (-16687, 12510),
    "herminaCpt": (-8374, 13878),
    "herminaGlx": (15165, 9686),
    "primayaTimur": (20515, 8722),
    "primayaBarat": (16452, 7342),
    "emcCikarang": (32358, 16029),
    "mkCikarang": (38453, 18936),
    "mkBekasi": (17423, 6611),
    "mkTimur": (19691, 8755),
    "premierBintaro": (-12296, 10498),
    "bmcMayapada": (-2677, 47174),
    "herminaDpk": (-1095, 24133),
    "mkDepok": (-1204, 23568),
    "herminaBgr": (-6779, 41604),
    "cibuburEka": (13228, 22526),
    "mkCibubur": (9221, 21486),
    "emcSentul": (2035, 42671),
    "herminaMek": (15677, 24851),
    "herminaBitung": (-30181, 4465),
    "rsudBekasi": (18320, 6755),
    "carolusSrp": (-21360, 7280),
    "tentrem": (-19785, 6839),
    "mercureAls": (-20272, 6995),
    "novotelBsd": (-21007, 13204, 40),
    "swissSerpong": (-16110, 14167),
    "ramadaSrp": (-19024, 13929),
    "atriaGs": (-22938, 6959),
    "fameGs": (-23593, 8179),
    "ibisGs": (-23083, 7377),
    "vegaGs": (-23214, 6897),
    "goldenTulip": (-21205, 352),
    "mercureTgr": (-22706, 3575),
    "aryadutaLv": (-25636, 5179),
    "hiltonPik": (-15621, -13858),
    "harrisBks": (18426, 4837),
    "astonBks": (17358, 7193),
    "amaroosaBks": (17385, 7661),
    "margoHotel": (-165, 21084),
    "santikaDpk": (-1010, 22692),
    "salakHeritage": (-4536, 45698),
    "ibisBogor": (-3316, 46048),
    "amaroosaBgr": (-3333, 46520),
    "zestBogor": (-3325, 45564),
    "lorinSentul": (2369, 38731),
    "harperCik": (36593, 18185),
    "ayolaCik": (35286, 17655),
    "nuanzaCik": (33522, 14512),
    "primebizCik": (33436, 14930),
    "artotelCbb": (13704, 20835, 64),
    "avenzelCbb": (9176, 21358),
    "ibisJati": (13019, 7862),
    "binusAlsut": (-20582, 4722),
    "upj": (-12133, 12290),
    "uinRektorat": (-8948, 13882),
    "uinPerpus": (-8999, 13830),
    "pradita": (-24006, 8791),
    "matana": (-23317, 7004),
    "binusBekasi": (18223, 4275),
    "stanBintaro": (-11387, 9489),
    "terbuka": (-8400, 17754),
    "pakuan": (-2816, 46167),
    "gunadarmaCik": (13744, 8593),
    "gunadarmaTgr": (-24242, 5613),
    "gunadarmaG": (932, 19140),
    "binaInsani": (17650, 8694),
    "paramadinaCik": (35417, 17094),
    "unpamPusat": (-10851, 18055),
    "umnEgg1": (-23951, 8456),
    "umnEgg2": (-23911, 8402),
    "umnBase": (-24004, 8347),
    "grhaTelkom": (-19152, 10668),
    "menaraBri": (-18728, 12775),
    "xlsmartBsd": (-18168, 12726),
    "dibaleka": (-1560, 23612),
    "dibaleka2": (-1572, 23645),
    "pemkotBekasi": (17600, 6094),
    "bupatiTgr": (-38823, 9801),
    "bupatiBogor": (-1145, 32847),
    "siccHall": (1432, 41770),
    "arenaRing": (-25559, 8562),
    "arenaMain": (-25624, 8564),
    "arenaEast": (-25487, 8561),
    "balaiKirti": (-4377, 46084),
    "museumPeta": (-4293, 44659),
    "katedralBgr": (-4642, 45954),
    "dhanagun": (-3972, 46644),
    "azharSmb": (18456, 4469),
}

# Faculty clusters use non-overlapping outlines selected in order of area.
CAMPUSES = [
    ('engineering', -1323, 19883, 173),
    ('feb', -1046, 19724, 156),
    ('fib', -629, 19897, 125),
    ('fisip', -551, 19968, 116),
    ('law', -342, 20296, 98),
    ('fkm', -669, 21033, 85),
    ('fmipa', -1039, 20855, 144),
    ('nurse', -906, 20994, 122),
    ('psychology', -437, 20089, 104),
    ('vokasi', -1493, 20442, 120),
    ('sport', -1481, 20534, 115),
    ('medical', -499, 20871, 120),
    ('dramaga', -12018, 41755, 410),
]

# High rises above or around a named podium. Heights select the towers only.
TOWERS = [
    ('gpTower', 4310, 941, 135, 90),
    ('basTower', 4790, 4710, 190, 70),
    ('kcTower', 1850, 8385, 300, 70),
    ('kmgTower', -2480, 8860, 120, 70),
    ('bayTower', -6200, -8030, 190, 100),
    ('phTower', -5660, 4378, 60, 80),
    ('ssnTower', -4265, -3028, 60, 100),
    ('gsTower', -22430, 4490, 75, 90),
    ('gwTower', 20400, 8960, 110, 90),
]


@lru_cache(None)
def tile_buildings(x, y):
    path = Path(f'raw/metro/{x}-{y}-14.pbf')
    if not path.exists():
        path = Path(f'raw/dki/{x}-{y}-14.pbf')
    return list(buildings(mercantile.Tile(x, y, 14), path.read_bytes()))


def scan(x, z, radius):
    found = {}
    lon, lat = 106.83514671, -6.18118404
    for t in mercantile.tiles(lon + (x-radius)/110672.83, lat - (z+radius)/110540,
                              lon + (x+radius)/110672.83, lat - (z-radius)/110540, 14):
        for polygon, height in tile_buildings(t.x, t.y):
            centre = polygon.centroid
            if math.hypot(centre.x-x, -centre.y-z) > radius:
                continue
            rect = polygon.minimum_rotated_rectangle
            a, north = rect.centroid.coords[0]
            p, q, r = list(rect.exterior.coords)[:3]
            w, d = math.dist(p, q), math.dist(q, r)
            yaw = math.atan2(q[1]-p[1], q[0]-p[0])
            if d > w:
                w, d = d, w
                yaw += math.pi/2
            yaw = (yaw + math.pi/2) % math.pi - math.pi/2
            found[round(a, 1), round(-north, 1)] = polygon, height, a, -north, w, d, yaw
    return sorted(found.values(), key=lambda row: -row[0].area)


def encode(row):
    polygon, height, x, z, w, d, yaw = row
    poly = polygon.simplify(.85)
    c, s = math.cos(yaw), math.sin(yaw)
    rings = []
    for path in [poly.exterior, *poly.interiors]:
        ring = []
        for east, north in list(path.coords)[:-1]:
            u, v = east-x, north+z
            ring.extend([round(u*c + v*s, 1), round(u*s - v*c, 1)])
        rings.append(ring)
    return [round(x, 1), round(z, 1), round(yaw, 4), round(w, 1), round(d, 1), height, rings]


def footprint(key):
    # An optional length separates a podium from a tower with the same centre.
    x, z, *size = CENTRES[key]
    return min(scan(x, z, 170), key=lambda r: math.hypot(r[2]-x, r[3]-z)+(abs(r[4]-size[0])/4 if size else 0))


def missing(plans):
    """Add new footprints without disturbing outlines from an earlier map release."""
    for key in CENTRES:
        if key in plans:
            continue
        x, z = CENTRES[key][:2]
        row = footprint(key)
        if math.hypot(row[2]-x, row[3]-z) > 4:
            raise ValueError(f'Check changed footprint for {key}')
        plans[key] = encode(row)
    for key, x, z, radius, height in TOWERS:
        if key+'0' in plans:
            continue
        rows = [r for r in scan(x, z, radius) if r[1] >= height and 960 < r[0].area < 3000 and r[5] > 20]
        for i, row in enumerate(sorted(rows, key=lambda r: (r[2], r[3]))):
            plans[f'{key}{i}'] = encode(row)
    return plans


def collect():
    plans, taken = {}, []
    for key, (x, z, *_) in CENTRES.items():
        row = footprint(key)
        if math.hypot(row[2]-x, row[3]-z) > 4:
            raise ValueError(f'Check changed footprint for {key}')
        plans[key] = encode(row)
        taken.append(row[0])

    towers = [r for r in scan(36618, 17372, 193) if r[1] >= 80 and 59 < r[4] < 65 and r[2] < 36700]
    if len(towers) != 10:
        raise ValueError('Check changed Meikarta tower layout')
    for i, row in enumerate(sorted(towers, key=lambda r: r[3])):
        plans[f'meik{i}'] = encode(row)

    for key, x, z, radius in CAMPUSES:
        count = 0
        for row in scan(x, z, radius):
            p, _, a, b, w, d, _ = row
            if p.area < 410 or d < 8 or w > 190:
                continue
            if any(p.intersection(q).area > .13*p.area for q in taken):
                continue
            # The mosque and Balairung have separately modelled tiered roofs.
            if math.hypot(a+445, b-20410) < 55 or math.hypot(a+397, b-20575) < 60:
                continue
            plans[f'{key}{count}'] = encode(row)
            taken.append(p)
            count += 1
        if not count:
            raise ValueError(f'No buildings found for {key}')
    return missing(plans)


if __name__ == '__main__':
    path = Path('src/models/district-plans.js')
    if '--missing' in sys.argv:
        rows = re.findall(r'^  (\w+):(.*),$', path.read_text(encoding='utf8'), re.M)
        data = missing({key: json.loads(row) for key, row in rows})
    else:
        data = collect()
    with path.open('w', encoding='utf8', newline='\n') as output:
        output.write('// OpenStreetMap via OpenFreeMap. Scene centre, yaw, width, depth, mapped height, local rings (metres).\n')
        output.write('export const footprints={\n')
        for key, row in data.items():
            output.write('  ' + key + ':' + json.dumps(row, separators=(',', ':')) + ',\n')
        output.write('};\n')
    print(f'{len(data)} footprints')
