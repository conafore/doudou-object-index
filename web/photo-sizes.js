'use strict';
const photoSizes = {
  "voice-card": [
    1228,
    1382
  ],
  "shm-totem-bookmark": [
    643,
    1513
  ],
  "dy-ca2e98c44e": [
    962,
    1443
  ],
  "shm-jewel-tote": [
    955,
    1445
  ],
  "dy-729edc7e20": [
    1147,
    1401
  ],
  "ink-orchid-magnet": [
    1318,
    1347
  ],
  "lir-calendar": [
    1158,
    1400
  ],
  "pine-mini-puzzle": [
    1375,
    1212
  ],
  "shm-lock-bells": [
    781,
    1485
  ],
  "dy-8aabd0f419": [
    1428,
    967
  ],
  "papercut-earring": [
    1041,
    1419
  ],
  "shm-jewel-notebook": [
    1350,
    1330
  ],
  "papercut-pendant": [
    1105,
    1388
  ],
  "heytea-cloisonne-bowl": [
    1373,
    1199
  ],
  "dy-4a4d45e13e": [
    1375,
    1287
  ],
  "ink-orchid-embroidery": [
    1334,
    1334
  ],
  "apec-brocade-scarf": [
    1380,
    1212
  ],
  "heytea-cloisonne-magnet": [
    878,
    1408
  ],
  "dy-0b8826b32b": [
    809,
    1455
  ],
  "aircrop-sock-calendar": [
    1215,
    1386
  ],
  "bronze-relic": [
    1403,
    1130
  ],
  "shuhui-pattern-pad": [
    1100,
    1414
  ],
  "heytea-cloisonne-clip": [
    894,
    1406
  ],
  "vellum-colour-calendar": [
    851,
    1463
  ],
  "red-shop-695f2728bd92f500013f1983": [
    918,
    1443
  ],
  "earth-sleepwalk-calendar": [
    1122,
    1399
  ],
  "red-shop-6a3295c48bca0400018662bf": [
    1361,
    1294
  ],
  "peach-postage-washi": [
    1594,
    830
  ],
  "peach-letter-stamps": [
    1303,
    1280
  ],
  "peach-photo-memo": [
    1407,
    989
  ],
  "watercolour-wall-calendar": [
    1398,
    1137
  ],
  "red-shop-68afd15c0991b40001c3d5a1": [
    1277,
    1353
  ],
  "red-shop-69880d12880da20001980821": [
    1594,
    979
  ],
  "print-planter": [
    1223,
    1320
  ],
  "print-switch": [
    1427,
    1120
  ],
  "print-spinner": [
    1098,
    1376
  ],
  "dtr-highlight-calendar": [
    956,
    1556
  ],
  "print-catprint": [
    775,
    1434
  ],
  "xhs-palace-gourd-magnet": [
    991,
    1327
  ],
  "xhs-tearsthief-tn": [
    1001,
    914
  ],
  "notes-hnm-sunbird-bookmark": [
    782,
    1258
  ],
  "notes-memex-tuck-card-tn": [
    1102,
    724
  ],
  "notes-enen-art-notebook": [
    907,
    1151
  ],
  "notes-oolinn-monthly-cards": [
    1002,
    1260
  ],
  "notes-backsoon-onspring-magnet": [
    803,
    905
  ],
  "notes-nmc-qinglian-bookmark": [
    782,
    1006
  ],
  "notes-nmc-haiyan-bookmark": [
    718,
    903
  ],
  "notes-ng-monet-van-gogh-bookmarks": [
    824,
    1258
  ],
  "notes-nmc-hall-light-magnet": [
    993,
    963
  ],
  "notes-kokuyo-campus-stripe-charm": [
    903,
    598
  ],
  "notes-kokuyo-campus-storage-kit": [
    901,
    728
  ],
  "notes-kokuyo-campus-sixth-notebook": [
    904,
    629
  ],
  "notes-mocasu-foil-architecture-tote": [
    684,
    1258
  ],
  "notes-map-morandi-tote": [
    652,
    891
  ],
  "notes-memex-colorfield-graphic-paper": [
    717,
    907
  ],
  "notes-misaki-stationery-tape": [
    812,
    904
  ],
  "rshop-699c230606f9da00018bff8a": [
    912,
    1191
  ],
  "rshop-69f33ba7273c7d0001225455": [
    774,
    1229
  ],
  "rshop-6a71b0c69fb4c800017841de": [
    795,
    812
  ],
  "rshop-69df64e698fb9300010497c6": [
    725,
    1165
  ],
  "rshop-6b0863019e968a0001d1e1a9": [
    593,
    835
  ],
  "rshop-6ac75a550f3f3e0001590506": [
    826,
    759
  ],
  "rshop-6ac75ac6bb8a9a0001395d1f": [
    937,
    992
  ],
  "rshop-69df300f85199a000119be72": [
    681,
    811
  ],
  "rshop-6ac761e22c3f8b00010baf04": [
    813,
    587
  ],
  "rshop-68b53c1a62c1ee00017d0eed": [
    729,
    814
  ],
  "rshop-673322db4c39cc0001416f16": [
    1071,
    788
  ],
  "rshop-68f8d2ddc8f8b800017946c8": [
    501,
    1355
  ],
  "rshop-68f8d60d04ab1900018a38d1": [
    609,
    814
  ],
  "rshop-6ab77090fe9480000138f860": [
    699,
    814
  ],
  "rshop-69ef79206eeaf7000138c570": [
    1310,
    1340
  ],
  "rshop-69ec15f039916f00012f2cf1": [
    1148,
    1338
  ],
  "rshop-68da2ad07c1a0300011c9410": [
    921,
    1338
  ],
  "rshop-6adae662238c6b0001993b50": [
    902,
    1338
  ],
  "rshop-6a72b0584f10100015618c00": [
    1132,
    1441
  ],
  "rshop-6684f738f583bf0001d128c1": [
    781,
    814
  ],
  "rshop-689960f1bc668f0015f22259": [
    687,
    1072
  ],
  "rshop-690d9f90aed1a40015560983": [
    839,
    788
  ],
  "rshop-6a4b73a011535800154d1ae5": [
    637,
    1036
  ],
  "rshop-664c8306fa6f290001591ba8": [
    1113,
    1132
  ],
  "rshop-695206d7bfa5910001dfd7bf": [
    1150,
    1185
  ],
  "rshop-69296d07ce3eb50001440942": [
    1258,
    1162
  ],
  "print-bird-dispenser-top": [
    1153,
    1086
  ],
  "print-luminous-rose": [
    870,
    1153
  ],
  "rshop-68d90b5f53446d0001ad4f29": [
    901,
    763
  ],
  "rshop-6a7d3f45a52c1c00013b4d77": [
    1197,
    1196
  ],
  "rshop-6a82e2976e8d370001dd8a2f": [
    686,
    1202
  ],
  "rshop-68f8d4b84a000000018df188": [
    988,
    1193
  ],
  "rshop-6a842a152f88c60001018c18": [
    737,
    902
  ],
  "xhs-curated-ocean-window": [
    902,
    773
  ],
  "festive-ladyfingers-sheep-calendar": [
    824,
    1123
  ],
  "festive-wandering-weekly-calendar": [
    928,
    882
  ],
  "festive-ink-persimmon-calendar": [
    850,
    1232
  ],
  "print-track": [
    1167,
    1217
  ],
  "print-crackle-vase": [
    1218,
    1203
  ],
  "print-incense": [
    1219,
    804
  ],
  "print-sunbed-phone": [
    1218,
    870
  ],
  "print-courtyard-lantern": [
    1218,
    888
  ],
  "print-shadow-pavilion": [
    808,
    1220
  ],
  "print-openwork-hare": [
    1211,
    1219
  ],
  "print-persimmon-lantern": [
    603,
    1221
  ],
  "print-cloud-color-lantern": [
    1185,
    1220
  ],
  "notes-memex-signboard-note-tape": [
    724,
    908
  ],
  "notes-bieguan-rainy-day-memo": [
    815,
    905
  ],
  "notes-map-morandi-crossbody": [
    886,
    625
  ],
  "rshop-6707bd7186426400017ff9a0": [
    695,
    811
  ],
  "week-xhs-6ad834060000000033028ec3": [
    734,
    947
  ],
  "week-xhs-6ae043630000000016006ad2": [
    734,
    947
  ],
  "week-xhs-6adb42e0000000002403ada3": [
    734,
    947
  ],
  "week-xhs-6af49a9f000000002a03975c": [
    734,
    951
  ],
  "week-xhs-6b0d2763000000002b0267a4": [
    734,
    947
  ],
  "week-xhs-6aa8e9bf000000002803a225": [
    734,
    947
  ],
  "week-xhs-6880e0ae000000001d00e60d": [
    734,
    947
  ],
  "week-xhs-6b050bc60000000026013367": [
    734,
    947
  ],
  "week-xhs-6b066f30000000002b03f28e": [
    734,
    947
  ],
  "tb-xqqzrbbrcgtxajv": [
    1498,
    1498
  ],
  "tb-7eqrbz2u4t532zb": [
    888,
    888
  ],
  "tb-yyo8v9buptx4gby": [
    1110,
    1110
  ],
  "tb-krqdvx2h3tovkv0": [
    888,
    888
  ],
  "tb-rvbkokztztjj3nk": [
    888,
    888
  ],
  "tb-rpn8kogsotveypk": [
    888,
    888
  ],
  "tb-0v2273d0i7t8byx": [
    888,
    888
  ],
  "tb-no00ozzpi5tg60r": [
    1498,
    1498
  ],
  "tb-dj22d9r9uzt3vjo": [
    888,
    888
  ],
  "tb-xqooabzxtgtxaer": [
    1498,
    1498
  ],
  "tb-gkrrmjznh8tyk6q": [
    888,
    888
  ],
  "tb-jonmymah0tj7reo": [
    1498,
    1498
  ],
  "tb-q6vep97fqtb0aa9": [
    888,
    888
  ],
  "tb-3wpjok6tatyewop": [
    1498,
    1498
  ],
  "tb-o5mxezyfzt6nm2x": [
    888,
    888
  ],
  "tb-bv0nb97s6t85p2n": [
    888,
    888
  ],
  "tb-kro6addsytayaew": [
    888,
    888
  ],
  "tb-oz2a2zwfzt6nm2x": [
    1498,
    1498
  ],
  "tb-jjppzbaf0tj7reo": [
    1496,
    1498
  ],
  "london-16216495915386": [
    985,
    1485
  ],
  "london-16216495784314": [
    1118,
    1142
  ],
  "london-16184463294842": [
    1361,
    1290
  ],
  "london-14807854973306": [
    1240,
    1594
  ],
  "london-14807859003770": [
    744,
    882
  ],
  "london-16176407347578": [
    1192,
    1594
  ],
  "london-16176407642490": [
    1200,
    1582
  ],
  "london-16176407544186": [
    1200,
    1582
  ],
  "london-15439439135098": [
    1498,
    1498
  ],
  "london-16197890408826": [
    670,
    890
  ],
  "london-16197889098106": [
    757,
    971
  ],
  "london-15439424651642": [
    858,
    1354
  ],
  "london-15439440806266": [
    1300,
    1558
  ],
  "london-16176404693370": [
    1594,
    945
  ],
  "london-16176404627834": [
    1498,
    1498
  ],
  "london-16133771690362": [
    892,
    708
  ],
  "london-16126244815226": [
    1105,
    828
  ],
  "london-16044657934714": [
    743,
    1433
  ],
  "london-15439431532922": [
    1498,
    1498
  ],
  "cooper-15271730184555": [
    980,
    1280
  ],
  "cooper-7420647505956": [
    1051,
    1594
  ],
  "cooper-4292096491556": [
    1594,
    1594
  ],
  "cooper-4656342695972": [
    1498,
    1498
  ],
  "cooper-4540793323556": [
    1498,
    1498
  ],
  "cooper-14799677456747": [
    1593,
    1594
  ],
  "cooper-4292599840804": [
    720,
    638
  ],
  "cooper-4292604592164": [
    1594,
    1403
  ],
  "cooper-4292584603684": [
    967,
    1006
  ],
  "cooper-4292109041700": [
    1054,
    1086
  ],
  "cooper-4292109238308": [
    948,
    791
  ],
  "cooper-7170157641764": [
    1405,
    1181
  ],
  "cooper-4292767711268": [
    1077,
    871
  ],
  "cooper-7080575598628": [
    970,
    1118
  ],
  "cooper-4292634181668": [
    1023,
    976
  ],
  "cooper-4292423876644": [
    1594,
    1594
  ],
  "cooper-4292129554468": [
    799,
    946
  ],
  "whitney-10103268049186": [
    1198,
    1198
  ],
  "whitney-15454569627938": [
    1110,
    1110
  ],
  "whitney-15440921100578": [
    1110,
    1110
  ],
  "whitney-10530713403682": [
    1198,
    1198
  ],
  "whitney-9965808582946": [
    1198,
    1198
  ],
  "whitney-15383520968994": [
    1110,
    1110
  ],
  "whitney-15383515758882": [
    1110,
    1110
  ],
  "whitney-15383486562594": [
    1110,
    1110
  ],
  "whitney-10530493661474": [
    1110,
    1110
  ],
  "whitney-9958461210914": [
    1198,
    1198
  ],
  "whitney-15326640374050": [
    1110,
    1110
  ],
  "whitney-15326639554850": [
    1110,
    1110
  ],
  "whitney-15326476435746": [
    1110,
    1110
  ],
  "whitney-15339439718690": [
    1110,
    1110
  ],
  "whitney-10530744303906": [
    1198,
    1198
  ],
  "whitney-8794279313698": [
    1498,
    1498
  ],
  "whitney-10057580904738": [
    1198,
    1198
  ],
  "whitney-9958463144226": [
    1198,
    1198
  ],
  "whitney-10007090888994": [
    1198,
    1198
  ],
  "whitney-10027734958370": [
    1198,
    1198
  ],
  "mplus-9a62fe23ef1532": [
    854,
    1042
  ],
  "mplus-69045b4329cf2f": [
    854,
    1042
  ],
  "mplus-c6544066867e43": [
    854,
    1042
  ],
  "mplus-da004b4e854b37": [
    854,
    1042
  ],
  "mplus-5372e0f2ad05a9": [
    854,
    1042
  ],
  "mplus-1bf482b1ecd0a5": [
    854,
    1042
  ],
  "mplus-f4f490a689d9d5": [
    854,
    1042
  ],
  "mplus-d891264c548c82": [
    854,
    1042
  ],
  "mplus-c21aa034c6f0ae": [
    854,
    1042
  ],
  "mplus-850aabfe35c543": [
    854,
    1042
  ]
};
