'use strict';
const photoSizes = {
  "select-puffer": [
    1400,
    1400
  ],
  "select-ufo-cat": [
    1100,
    1320
  ],
  "select-sprout": [
    1000,
    1000
  ],
  "select-rabbit": [
    1100,
    1320
  ],
  "select-twinkle": [
    1100,
    1320
  ],
  "select-dumpster": [
    1000,
    1000
  ],
  "select-dreams": [
    1200,
    1200
  ],
  "select-fuji-eraser": [
    890,
    600
  ],
  "select-ammonite": [
    1100,
    1320
  ],
  "xhs-auto-6916f4900000000007036f7d": [
    1080,
    1440
  ],
  "select-anteater": [
    1400,
    1400
  ],
  "select-bag": [
    1400,
    1400
  ],
  "select-manatea": [
    1000,
    1000
  ],
  "select-witch": [
    1200,
    1200
  ],
  "select-key": [
    1200,
    1200
  ],
  "select-puni-stand": [
    1000,
    1000
  ],
  "xhs-auto-6ad1e343000000000a020290": [
    1080,
    1440
  ],
  "xhs-auto-6af07492000000001402ae22": [
    1080,
    1440
  ],
  "popmart-dear-birds-egg-plush-display-case": [
    1200,
    1200
  ],
  "vam-butterfly-wings-enamel-pin-badge-171": [
    1432,
    1432
  ],
  "vam-schiaparelli-tote": [
    1498,
    1498
  ],
  "vam-morris-bird-charm": [
    1460,
    1460
  ],
  "shm-totem-bookmark": [
    1546,
    1546
  ],
  "pine-mini-puzzle": [
    1514,
    1514
  ],
  "aircrop-sock-calendar": [
    1516,
    1516
  ],
  "print-planter": [
    1502,
    1502
  ],
  "print-luminous-rose": [
    1464,
    1464
  ],
  "rshop-68d90b5f53446d0001ad4f29": [
    1406,
    1406
  ],
  "print-track": [
    1478,
    1478
  ],
  "cooper-4292634181668": [
    1434,
    1434
  ],
  "whitney-10057580904738": [
    1344,
    1344
  ],
  "mplus-69045b4329cf2f": [
    1312,
    1312
  ],
  "popmart-monsters-snowy-night-countdown": [
    1200,
    1200
  ],
  "jp-flock": [
    1200,
    1200
  ],
  "fun-peacock": [
    800,
    800
  ],
  "paper-kyoto": [
    1200,
    1200
  ],
  "cn-crown": [
    1600,
    900
  ],
  "jp-part-sea": [
    1400,
    1400
  ],
  "fun-log-squirrel-plant-pot": [
    800,
    800
  ],
  "paper-dunks": [
    750,
    750
  ],
  "cn-zaojing": [
    1600,
    1104
  ],
  "jp-baum": [
    1100,
    1320
  ],
  "fun-charlotte-cat-scissors": [
    1080,
    1080
  ],
  "paper-legs": [
    1600,
    1068
  ],
  "jp-five-years": [
    672,
    896
  ],
  "jp-shear": [
    1100,
    1320
  ],
  "fun-egguins": [
    1313,
    876
  ],
  "paper-pixel": [
    1600,
    1024
  ],
  "jp-wok": [
    1100,
    1320
  ],
  "fun-baitong-spice-jar-spoon-0-25-l": [
    1080,
    1080
  ],
  "paper-tree": [
    750,
    750
  ],
  "jp-tofu-socks": [
    1100,
    1320
  ],
  "fun-magneticats": [
    1000,
    1000
  ],
  "paper-tune": [
    750,
    750
  ],
  "jp-keepsake": [
    1400,
    1400
  ],
  "fun-malai-uba-aromatic-key-chain": [
    1080,
    1080
  ],
  "paper-sticker": [
    1600,
    1067
  ],
  "jp-prawn": [
    1400,
    1400
  ],
  "fun-ramen-doodles": [
    1000,
    1000
  ],
  "paper-bloom": [
    1200,
    1200
  ],
  "jp-clay": [
    1100,
    1320
  ],
  "fun-dustache": [
    1200,
    1200
  ],
  "paper-calendar": [
    1600,
    1068
  ],
  "jp-glass-bell": [
    1400,
    1400
  ],
  "fun-baitong-box-0-3l-0-6l": [
    1080,
    1080
  ],
  "paper-puppy": [
    750,
    750
  ],
  "jp-travel-fold": [
    1200,
    1200
  ],
  "fun-mini-sparrow-key-ring": [
    800,
    800
  ],
  "paper-beetle": [
    1600,
    1200
  ],
  "jp-bath-net": [
    1100,
    1320
  ],
  "fun-bloom": [
    1268,
    845
  ],
  "paper-hourglass": [
    1200,
    1200
  ],
  "jp-cling": [
    1400,
    1400
  ],
  "fun-trip-wires": [
    1200,
    1200
  ],
  "paper-snack": [
    1600,
    1200
  ],
  "jp-penguin": [
    1400,
    1400
  ],
  "fun-dock": [
    1600,
    1298
  ],
  "paper-rainbow": [
    1200,
    1200
  ],
  "jp-trophy": [
    1100,
    1320
  ],
  "fun-filing-saucer": [
    1200,
    1200
  ],
  "paper-catpaw": [
    750,
    750
  ],
  "jp-dive-pass": [
    1400,
    1400
  ],
  "fun-the-daily-mood": [
    1600,
    1600
  ],
  "paper-waiter": [
    1200,
    1200
  ],
  "jp-kelp": [
    1400,
    1400
  ],
  "fun-windmill": [
    800,
    800
  ],
  "paper-receipt": [
    1200,
    1200
  ],
  "jp-swing": [
    1100,
    1320
  ],
  "fun-acorn-toothpick-holder": [
    1080,
    1080
  ],
  "paper-spiral": [
    660,
    660
  ],
  "jp-cap-crab": [
    1200,
    1200
  ],
  "fun-save-turtle-soap-tray": [
    1000,
    1000
  ],
  "paper-orbit": [
    1200,
    1200
  ],
  "jp-split": [
    1400,
    1400
  ],
  "fun-banana-stand": [
    1200,
    1200
  ],
  "paper-torch": [
    660,
    660
  ],
  "jp-horn": [
    1100,
    1320
  ],
  "fun-cactus-doorstop": [
    800,
    800
  ],
  "paper-woodpecker": [
    1200,
    1200
  ],
  "jp-gelato": [
    1100,
    1320
  ],
  "tech-nio-g318": [
    1080,
    1440
  ],
  "tech-insta-mirror": [
    900,
    1200
  ],
  "tech-trip-lacquer": [
    1000,
    862
  ],
  "tech-dji-chest": [
    1000,
    674
  ],
  "tech-feishu-seal": [
    1000,
    666
  ],
  "tech-douyin-window": [
    800,
    800
  ],
  "tech-shokz-titanium": [
    1400,
    1015
  ],
  "tech-vivo-gourd": [
    1080,
    1280
  ],
  "tech-iflytek-sound": [
    1000,
    811
  ],
  "tech-tencent-moon": [
    1067,
    1600
  ],
  "tech-rednote-paper": [
    1400,
    788
  ],
  "tech-ant-gallop": [
    1000,
    1498
  ],
  "tech-huya-towers": [
    1000,
    749
  ],
  "tech-alibaba-garden": [
    1400,
    934
  ],
  "tech-mi-lantern": [
    1080,
    983
  ],
  "tech-baidu-mahjong": [
    923,
    757
  ],
  "s2design-grin": [
    652,
    674
  ],
  "s2design-mirumi": [
    1200,
    1200
  ],
  "s2design-softserve": [
    1280,
    1600
  ],
  "s2design-seoul": [
    1260,
    840
  ],
  "s2design-phone": [
    735,
    876
  ],
  "s2design-cube": [
    800,
    800
  ],
  "s2design-ocean": [
    1200,
    1200
  ],
  "s2design-cord": [
    800,
    1200
  ],
  "s2design-dogu": [
    1054,
    1058
  ],
  "s2design-noodles": [
    640,
    640
  ],
  "s2design-rice": [
    800,
    800
  ],
  "s2design-otter": [
    1200,
    1200
  ],
  "s2design-kotatsu": [
    1200,
    1200
  ],
  "s2design-wasabi": [
    900,
    900
  ],
  "s2design-leaf": [
    1196,
    622
  ],
  "s2design-clip": [
    1200,
    1200
  ],
  "s2design-cat": [
    1400,
    1400
  ],
  "s2eu-tree": [
    1200,
    1200
  ],
  "s2eu-orbit": [
    1600,
    1600
  ],
  "s2eu-hippo": [
    1600,
    1600
  ],
  "s2eu-dj": [
    1600,
    1600
  ],
  "s2eu-color": [
    1200,
    1200
  ],
  "s2eu-elephant": [
    1600,
    1600
  ],
  "s2eu-cuppa": [
    1600,
    1600
  ],
  "s2eu-puff": [
    1080,
    1080
  ],
  "s2eu-perch": [
    1000,
    1000
  ],
  "s2eu-butterfly": [
    1600,
    1374
  ],
  "s2eu-tape": [
    1600,
    1600
  ],
  "s2eu-roof": [
    1600,
    1600
  ],
  "s2eu-cork": [
    1200,
    800
  ],
  "s2eu-unzipped": [
    1200,
    1200
  ],
  "s2eu-forest": [
    1200,
    1580
  ],
  "s2eu-cup": [
    1194,
    1194
  ],
  "s2eu-rocket": [
    1600,
    1600
  ],
  "s2eu-origami": [
    1600,
    1600
  ],
  "s2eu-shrink": [
    1600,
    1600
  ],
  "s2eu-speaker": [
    1600,
    1600
  ],
  "s2eu-dinner": [
    1200,
    1200
  ],
  "s2eu-sun": [
    1600,
    1600
  ],
  "s2eu-supoon": [
    1194,
    1194
  ],
  "s2eu-dachs": [
    1215,
    1600
  ],
  "s2eu-mitt": [
    1200,
    1200
  ],
  "s2eu-ticket": [
    1600,
    1600
  ],
  "s2eu-beetle": [
    1200,
    1200
  ],
  "s2eu-flisk": [
    1194,
    1194
  ],
  "s2eu-flower": [
    1200,
    1200
  ],
  "s2eu-moon": [
    1600,
    1600
  ],
  "s2eu-incense": [
    1600,
    1600
  ],
  "s2eu-pinball": [
    1600,
    1600
  ],
  "s2eu-valet": [
    1200,
    1200
  ],
  "s2eu-laundry": [
    1600,
    1600
  ],
  "s2jp-wobble-glass": [
    1400,
    1400
  ],
  "s2jp-cat-canvas": [
    1200,
    1200
  ],
  "s2jp-quilt-panda": [
    1400,
    1400
  ],
  "s2jp-festival-fish": [
    1400,
    1400
  ],
  "s2jp-treasure-case": [
    1400,
    1400
  ],
  "s2jp-cat-warmers": [
    1400,
    1400
  ],
  "s2jp-pet-ride": [
    1400,
    1400
  ],
  "s2jp-foam-mug": [
    1400,
    1400
  ],
  "s2jp-sunfish-nap": [
    1400,
    1400
  ],
  "s2jp-palm-bunny": [
    1400,
    1400
  ],
  "s2jp-paper-stage": [
    1013,
    1350
  ],
  "s2jp-strawberry-tent": [
    1145,
    607
  ],
  "s2jp-sauce-shore": [
    1100,
    1320
  ],
  "s2jp-match-incense": [
    1400,
    1400
  ],
  "s2jp-flower-painting": [
    1100,
    1320
  ],
  "s2jp-edo-travel": [
    1400,
    1400
  ],
  "s2jp-pocket-gallery": [
    1100,
    1320
  ],
  "s2jp-comb-barrette": [
    1400,
    1400
  ],
  "s2jp-cedar-seasons": [
    1100,
    1320
  ],
  "s2jp-mask-pouch": [
    1400,
    1400
  ],
  "s2jp-sleepy-umbrella": [
    1400,
    1400
  ],
  "s2jp-polar-clip": [
    1400,
    1400
  ],
  "s2jp-milk-can": [
    1400,
    1400
  ],
  "s2jp-paper-parrot": [
    1100,
    1320
  ],
  "s2jp-whale-bag": [
    1200,
    1200
  ],
  "s2jp-cocoa-pillow": [
    1100,
    1320
  ],
  "s2jp-cookie-toys": [
    1100,
    1320
  ],
  "s2jp-dumpling-purse": [
    1100,
    1320
  ],
  "s2jp-glove-loop": [
    1400,
    1400
  ],
  "s2jp-starfish-cake": [
    1100,
    1320
  ],
  "s2jp-excavation": [
    1100,
    1320
  ],
  "s2jp-knit-pads": [
    1100,
    1320
  ],
  "s2jp-whisker-charm": [
    1100,
    1320
  ],
  "vam-auto-170808": [
    1200,
    1200
  ],
  "vam-auto-171803": [
    1200,
    1200
  ],
  "xhs-auto-6b177f44000000001b028167": [
    1080,
    1440
  ],
  "vam-auto-171815": [
    1200,
    1200
  ],
  "vam-auto-171683": [
    1200,
    1200
  ],
  "vam-auto-169326": [
    1200,
    1200
  ],
  "vam-auto-164098": [
    1200,
    1200
  ],
  "xhs-auto-6b23297e0000000004037800": [
    900,
    1600
  ],
  "vam-auto-162145": [
    1200,
    1200
  ],
  "xhs-auto-6b1b777a0000000012038b80": [
    1080,
    1440
  ],
  "xhs-auto-6b2483c3000000000902c989": [
    1080,
    1440
  ],
  "vam-auto-172980": [
    1200,
    1200
  ],
  "vam-auto-172123": [
    1200,
    1200
  ],
  "vam-auto-172982": [
    1200,
    1200
  ],
  "vam-auto-172981": [
    1200,
    1200
  ],
  "vam-auto-170912": [
    1200,
    1200
  ],
  "vam-auto-171799": [
    1200,
    1200
  ],
  "xhs-auto-6b288a07000000000401d675": [
    1080,
    1440
  ],
  "xhs-auto-6b2603c7000000000f0303aa": [
    1440,
    1080
  ],
  "xhs-auto-6b27d4f0000000000c00ecc9": [
    1200,
    1200
  ],
  "vam-auto-84384": [
    1200,
    1200
  ],
  "vam-auto-98926": [
    1200,
    1200
  ],
  "xhs-auto-6b28f02a0000000026011cfd": [
    1080,
    1481
  ],
  "xhs-auto-6b24ecfa0000000028023ee3": [
    1080,
    1440
  ],
  "vam-auto-149034": [
    1200,
    1200
  ],
  "vam-auto-146723": [
    1200,
    1200
  ],
  "xhs-auto-6b27468f000000001401a0b5": [
    1080,
    1350
  ],
  "xhs-auto-6b2781d1000000001201ccb9": [
    1080,
    1440
  ],
  "vam-auto-171804": [
    1200,
    1200
  ],
  "vam-auto-171303": [
    1200,
    1200
  ],
  "vam-auto-173598": [
    1200,
    1200
  ],
  "vam-auto-170913": [
    1200,
    1200
  ],
  "xhs-auto-6b2de63f000000001203e5ad": [
    1439,
    1080
  ],
  "vam-auto-120036": [
    1200,
    1200
  ],
  "vam-auto-162233": [
    1200,
    1200
  ],
  "xhs-auto-6b1e75900000000009014df0": [
    1080,
    1440
  ],
  "vam-auto-167510": [
    1200,
    1200
  ],
  "vam-auto-162234": [
    1200,
    1200
  ],
  "xhs-auto-6b3268c300000000140209aa": [
    1080,
    1440
  ],
  "xhs-auto-6b33a17e000000001201c9c7": [
    1080,
    1440
  ],
  "xhs-auto-6b33a13f0000000006027492": [
    1080,
    1080
  ],
  "vam-auto-171290": [
    1200,
    1200
  ],
  "vam-auto-170915": [
    1200,
    1200
  ],
  "xhs-auto-6b35bb82000000000f02abc8": [
    1080,
    1440
  ],
  "xhs-auto-6b34d9c9000000002501efca": [
    1080,
    1440
  ],
  "vam-auto-172928": [
    1200,
    1200
  ],
  "vam-auto-162235": [
    1200,
    1200
  ],
  "xhs-auto-6b35db01000000000901f0cf": [
    853,
    1041
  ],
  "xhs-auto-6b35e0c50000000009017dda": [
    1080,
    1440
  ],
  "xhs-auto-6b35d019000000000b03b2be": [
    1080,
    1440
  ],
  "vam-auto-170541": [
    1200,
    1200
  ],
  "vam-auto-162232": [
    1200,
    1200
  ],
  "xhs-auto-6b378d450000000014019e9d": [
    1080,
    1440
  ],
  "xhs-auto-6b37c680000000000b007f49": [
    1080,
    1440
  ],
  "xhs-auto-6b32146a000000001203d3d3": [
    1080,
    1440
  ],
  "vam-auto-167509": [
    1200,
    1200
  ],
  "vam-auto-171467": [
    1200,
    1200
  ]
};
