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
  ]
};
