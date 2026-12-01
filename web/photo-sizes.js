'use strict';
const photoSizes = {
  "voice-card": [
    1158,
    1312
  ],
  "shm-totem-bookmark": [
    567,
    1437
  ],
  "dy-ca2e98c44e": [
    888,
    1369
  ],
  "shm-jewel-tote": [
    883,
    1373
  ],
  "dy-729edc7e20": [
    1075,
    1329
  ],
  "ink-orchid-magnet": [
    1248,
    1277
  ],
  "lir-calendar": [
    1086,
    1328
  ],
  "pine-mini-puzzle": [
    1305,
    1142
  ],
  "shm-lock-bells": [
    707,
    1412
  ],
  "dy-8aabd0f419": [
    1356,
    895
  ],
  "papercut-earring": [
    969,
    1347
  ],
  "shm-jewel-notebook": [
    1282,
    1262
  ],
  "papercut-pendant": [
    1035,
    1318
  ],
  "heytea-cloisonne-bowl": [
    1303,
    1130
  ],
  "dy-4a4d45e13e": [
    1200,
    1109
  ],
  "ink-orchid-embroidery": [
    1266,
    1266
  ],
  "apec-brocade-scarf": [
    1310,
    1142
  ],
  "heytea-cloisonne-magnet": [
    808,
    1338
  ],
  "dy-0b8826b32b": [
    735,
    1382
  ],
  "aircrop-sock-calendar": [
    1143,
    1314
  ],
  "bronze-relic": [
    1331,
    1058
  ],
  "shuhui-pattern-pad": [
    885,
    1200
  ],
  "heytea-cloisonne-clip": [
    824,
    1336
  ],
  "vellum-colour-calendar": [
    628,
    1240
  ],
  "red-shop-695f2728bd92f500013f1983": [
    844,
    1369
  ],
  "earth-sleepwalk-calendar": [
    1050,
    1327
  ],
  "red-shop-6a3295c48bca0400018662bf": [
    1291,
    1224
  ],
  "peach-postage-washi": [
    1512,
    748
  ],
  "peach-letter-stamps": [
    1237,
    1214
  ],
  "peach-photo-memo": [
    1200,
    781
  ],
  "watercolour-wall-calendar": [
    1200,
    935
  ],
  "red-shop-68afd15c0991b40001c3d5a1": [
    1209,
    1285
  ],
  "red-shop-69880d12880da20001980821": [
    1512,
    897
  ],
  "print-planter": [
    1155,
    1252
  ],
  "print-switch": [
    1355,
    1048
  ],
  "print-spinner": [
    1028,
    1306
  ],
  "dtr-highlight-calendar": [
    876,
    1476
  ],
  "print-catprint": [
    703,
    1362
  ],
  "xhs-palace-gourd-magnet": [
    925,
    1261
  ],
  "xhs-tearsthief-tn": [
    1200,
    1090
  ],
  "notes-hnm-sunbird-bookmark": [
    722,
    1200
  ],
  "notes-memex-tuck-card-tn": [
    1200,
    766
  ],
  "notes-enen-art-notebook": [
    932,
    1200
  ],
  "notes-oolinn-monthly-cards": [
    941,
    1200
  ],
  "notes-backsoon-onspring-magnet": [
    1058,
    1200
  ],
  "notes-nmc-qinglian-bookmark": [
    918,
    1200
  ],
  "notes-nmc-haiyan-bookmark": [
    941,
    1200
  ],
  "notes-ng-monet-van-gogh-bookmarks": [
    765,
    1200
  ],
  "notes-nmc-hall-light-magnet": [
    1200,
    1162
  ],
  "notes-kokuyo-campus-stripe-charm": [
    1200,
    773
  ],
  "notes-kokuyo-campus-storage-kit": [
    1200,
    959
  ],
  "notes-kokuyo-campus-sixth-notebook": [
    1200,
    770
  ],
  "notes-mocasu-foil-architecture-tote": [
    623,
    1200
  ],
  "notes-map-morandi-tote": [
    861,
    1200
  ],
  "notes-memex-colorfield-graphic-paper": [
    935,
    1200
  ],
  "notes-misaki-stationery-tape": [
    1074,
    1200
  ],
  "rshop-699c230606f9da00018bff8a": [
    904,
    1200
  ],
  "rshop-69f33ba7273c7d0001225455": [
    734,
    1200
  ],
  "rshop-6a71b0c69fb4c800017841de": [
    1174,
    1200
  ],
  "rshop-69df64e698fb9300010497c6": [
    722,
    1200
  ],
  "rshop-6b0863019e968a0001d1e1a9": [
    833,
    1200
  ],
  "rshop-6ac75a550f3f3e0001590506": [
    1200,
    1084
  ],
  "rshop-6ac75ac6bb8a9a0001395d1f": [
    1130,
    1200
  ],
  "rshop-69df300f85199a000119be72": [
    975,
    1200
  ],
  "rshop-6ac761e22c3f8b00010baf04": [
    1200,
    807
  ],
  "rshop-68b53c1a62c1ee00017d0eed": [
    1068,
    1200
  ],
  "rshop-673322db4c39cc0001416f16": [
    1200,
    865
  ],
  "rshop-68f8d2ddc8f8b800017946c8": [
    308,
    1200
  ],
  "rshop-68f8d60d04ab1900018a38d1": [
    881,
    1200
  ],
  "rshop-6ab77090fe9480000138f860": [
    1021,
    1200
  ],
  "rshop-69ef79206eeaf7000138c570": [
    1242,
    1272
  ],
  "rshop-69ec15f039916f00012f2cf1": [
    1080,
    1272
  ],
  "rshop-68da2ad07c1a0300011c9410": [
    854,
    1271
  ],
  "rshop-6adae662238c6b0001993b50": [
    834,
    1270
  ],
  "rshop-6a72b0584f10100015618c00": [
    1058,
    1367
  ],
  "rshop-6684f738f583bf0001d128c1": [
    1149,
    1200
  ],
  "rshop-689960f1bc668f0015f22259": [
    745,
    1200
  ],
  "rshop-690d9f90aed1a40015560983": [
    1200,
    1123
  ],
  "rshop-6a4b73a011535800154d1ae5": [
    713,
    1200
  ],
  "rshop-664c8306fa6f290001591ba8": [
    1179,
    1200
  ],
  "rshop-695206d7bfa5910001dfd7bf": [
    1163,
    1200
  ],
  "rshop-69296d07ce3eb50001440942": [
    1200,
    1104
  ],
  "print-bird-dispenser-top": [
    1200,
    1127
  ],
  "print-luminous-rose": [
    890,
    1200
  ],
  "rshop-68d90b5f53446d0001ad4f29": [
    1200,
    1006
  ],
  "rshop-6a7d3f45a52c1c00013b4d77": [
    1200,
    1199
  ],
  "rshop-6a82e2976e8d370001dd8a2f": [
    657,
    1200
  ],
  "rshop-68f8d4b84a000000018df188": [
    984,
    1200
  ],
  "rshop-6a842a152f88c60001018c18": [
    970,
    1200
  ],
  "xhs-curated-ocean-window": [
    1200,
    1019
  ],
  "festive-ladyfingers-sheep-calendar": [
    821,
    1200
  ],
  "festive-wandering-weekly-calendar": [
    1200,
    1135
  ],
  "festive-ink-persimmon-calendar": [
    762,
    1200
  ],
  "print-track": [
    1148,
    1200
  ],
  "print-crackle-vase": [
    1200,
    1184
  ],
  "print-incense": [
    1200,
    770
  ],
  "print-sunbed-phone": [
    1200,
    839
  ],
  "print-courtyard-lantern": [
    1200,
    857
  ],
  "print-shadow-pavilion": [
    773,
    1200
  ],
  "print-openwork-hare": [
    1193,
    1200
  ],
  "print-persimmon-lantern": [
    561,
    1200
  ],
  "print-cloud-color-lantern": [
    1164,
    1200
  ],
  "notes-memex-signboard-note-tape": [
    913,
    1200
  ],
  "notes-bieguan-rainy-day-memo": [
    1073,
    1200
  ],
  "notes-map-morandi-crossbody": [
    1200,
    827
  ],
  "rshop-6707bd7186426400017ff9a0": [
    1019,
    1200
  ],
  "week-xhs-6ad834060000000033028ec3": [
    902,
    1200
  ],
  "week-xhs-6ae043630000000016006ad2": [
    901,
    1200
  ],
  "week-xhs-6adb42e0000000002403ada3": [
    902,
    1200
  ],
  "week-xhs-6af49a9f000000002a03975c": [
    896,
    1200
  ],
  "week-xhs-6b0d2763000000002b0267a4": [
    914,
    1200
  ],
  "week-xhs-6aa8e9bf000000002803a225": [
    902,
    1200
  ],
  "week-xhs-6880e0ae000000001d00e60d": [
    914,
    1200
  ],
  "week-xhs-6b050bc60000000026013367": [
    904,
    1200
  ],
  "week-xhs-6b066f30000000002b03f28e": [
    900,
    1200
  ],
  "tb-xqqzrbbrcgtxajv": [
    1352,
    1352
  ],
  "tb-7eqrbz2u4t532zb": [
    1200,
    1200
  ],
  "tb-yyo8v9buptx4gby": [
    1200,
    1198
  ],
  "tb-krqdvx2h3tovkv0": [
    1200,
    1200
  ],
  "tb-rvbkokztztjj3nk": [
    1200,
    1200
  ],
  "tb-rpn8kogsotveypk": [
    1200,
    1199
  ],
  "tb-0v2273d0i7t8byx": [
    1200,
    988
  ],
  "tb-no00ozzpi5tg60r": [
    1351,
    1350
  ],
  "tb-dj22d9r9uzt3vjo": [
    1200,
    1200
  ],
  "tb-xqooabzxtgtxaer": [
    1350,
    1350
  ],
  "tb-gkrrmjznh8tyk6q": [
    1200,
    1200
  ],
  "tb-jonmymah0tj7reo": [
    1352,
    1351
  ],
  "tb-q6vep97fqtb0aa9": [
    1200,
    1199
  ],
  "tb-3wpjok6tatyewop": [
    1352,
    1351
  ],
  "tb-o5mxezyfzt6nm2x": [
    1200,
    1200
  ],
  "tb-bv0nb97s6t85p2n": [
    1200,
    1199
  ],
  "tb-kro6addsytayaew": [
    1199,
    1200
  ],
  "tb-oz2a2zwfzt6nm2x": [
    1350,
    1352
  ],
  "tb-jjppzbaf0tj7reo": [
    1350,
    1352
  ],
  "london-16216495915386": [
    911,
    1411
  ],
  "london-16216495784314": [
    1173,
    1200
  ],
  "london-16184463294842": [
    1291,
    1220
  ],
  "london-14807854973306": [
    1158,
    1512
  ],
  "london-14807859003770": [
    979,
    1200
  ],
  "london-16176407347578": [
    949,
    1351
  ],
  "london-16176407642490": [
    959,
    1342
  ],
  "london-16176407544186": [
    959,
    1341
  ],
  "london-15439439135098": [
    1351,
    1351
  ],
  "london-16197890408826": [
    851,
    1200
  ],
  "london-16197889098106": [
    921,
    1200
  ],
  "london-15439424651642": [
    790,
    1286
  ],
  "london-15439440806266": [
    1063,
    1321
  ],
  "london-16176404693370": [
    1512,
    863
  ],
  "london-16176404627834": [
    1471,
    1380
  ],
  "london-16133771690362": [
    1200,
    906
  ],
  "london-16126244815226": [
    1200,
    882
  ],
  "london-16044657934714": [
    671,
    1361
  ],
  "london-15439431532922": [
    1351,
    1351
  ],
  "cooper-15271730184555": [
    914,
    1214
  ],
  "cooper-7420647505956": [
    972,
    1514
  ],
  "cooper-4292096491556": [
    306,
    1200
  ],
  "cooper-4656342695972": [
    1070,
    1326
  ],
  "cooper-4540793323556": [
    1081,
    1330
  ],
  "cooper-14799677456747": [
    1200,
    375
  ],
  "cooper-4292599840804": [
    1200,
    1056
  ],
  "cooper-4292604592164": [
    1512,
    1321
  ],
  "cooper-4292584603684": [
    1151,
    1200
  ],
  "cooper-4292109041700": [
    1160,
    1200
  ],
  "cooper-4292109238308": [
    1200,
    964
  ],
  "cooper-7170157641764": [
    1200,
    974
  ],
  "cooper-4292767711268": [
    1200,
    958
  ],
  "cooper-7080575598628": [
    1033,
    1200
  ],
  "cooper-4292634181668": [
    1200,
    1142
  ],
  "cooper-4292423876644": [
    1200,
    210
  ],
  "cooper-4292129554468": [
    1004,
    1200
  ],
  "whitney-10103268049186": [
    1200,
    1200
  ],
  "whitney-15454569627938": [
    1200,
    1200
  ],
  "whitney-15440921100578": [
    1200,
    1200
  ],
  "whitney-10530713403682": [
    1200,
    1200
  ],
  "whitney-9965808582946": [
    1200,
    1200
  ],
  "whitney-15383520968994": [
    1200,
    1200
  ],
  "whitney-15383515758882": [
    1200,
    1200
  ],
  "whitney-15383486562594": [
    1200,
    1200
  ],
  "whitney-10530493661474": [
    1200,
    1200
  ],
  "whitney-9958461210914": [
    1200,
    1200
  ],
  "whitney-15326640374050": [
    1200,
    1200
  ],
  "whitney-15326639554850": [
    1200,
    1200
  ],
  "whitney-15326476435746": [
    1200,
    1200
  ],
  "whitney-15339439718690": [
    1200,
    1200
  ],
  "whitney-10530744303906": [
    1200,
    1200
  ],
  "whitney-8794279313698": [
    1350,
    1350
  ],
  "whitney-10057580904738": [
    1200,
    1200
  ],
  "whitney-9958463144226": [
    1200,
    1200
  ],
  "whitney-10007090888994": [
    1200,
    1200
  ],
  "whitney-10027734958370": [
    1200,
    1200
  ],
  "mplus-9a62fe23ef1532": [
    959,
    1200
  ],
  "mplus-69045b4329cf2f": [
    959,
    1200
  ],
  "mplus-c6544066867e43": [
    959,
    1200
  ],
  "mplus-da004b4e854b37": [
    1200,
    1079
  ],
  "mplus-5372e0f2ad05a9": [
    1200,
    1105
  ],
  "mplus-1bf482b1ecd0a5": [
    207,
    1200
  ],
  "mplus-f4f490a689d9d5": [
    959,
    1200
  ],
  "mplus-d891264c548c82": [
    1064,
    1200
  ],
  "mplus-c21aa034c6f0ae": [
    959,
    1200
  ],
  "mplus-850aabfe35c543": [
    959,
    1200
  ]
};
