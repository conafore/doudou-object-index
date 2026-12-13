'use strict';
const photoSizes = {
  "heytea-kusama-bobo-cup": [
    1200,
    1200
  ],
  "heytea-emoji-ceramic-cup": [
    1200,
    1200
  ],
  "heytea-fendi-joy-cup": [
    1200,
    1200
  ],
  "popmart-molly-lamborghini": [
    1200,
    1200
  ],
  "popmart-skullpanda-monalisa": [
    1200,
    1200
  ],
  "popmart-labubu-art-fridge": [
    1200,
    1200
  ],
  "vam-bowie-ziggy-tote": [
    1200,
    1200
  ],
  "vam-bowie-cap": [
    1200,
    1200
  ],
  "vam-schiaparelli-tote": [
    1200,
    1200
  ],
  "vam-paolozzi-keyring": [
    1200,
    1200
  ],
  "vam-queen-pin": [
    1200,
    1200
  ],
  "vam-morris-bird-charm": [
    1200,
    1200
  ],
  "vam-cherry-charm": [
    1200,
    1200
  ],
  "vam-morris-merton-mug": [
    1200,
    1200
  ],
  "vam-hokusai-postcards": [
    1200,
    1200
  ],
  "vam-dearle-hyacinth-tote": [
    1200,
    1200
  ],
  "shm-totem-bookmark": [
    1200,
    1200
  ],
  "shm-jewel-tote": [
    1200,
    1200
  ],
  "ink-orchid-magnet": [
    1200,
    1200
  ],
  "pine-mini-puzzle": [
    1200,
    1200
  ],
  "shm-lock-bells": [
    1200,
    1200
  ],
  "papercut-earring": [
    1200,
    1200
  ],
  "shm-jewel-notebook": [
    1200,
    1200
  ],
  "papercut-pendant": [
    1200,
    1200
  ],
  "heytea-cloisonne-bowl": [
    1200,
    1200
  ],
  "ink-orchid-embroidery": [
    1200,
    1200
  ],
  "apec-brocade-scarf": [
    1200,
    1200
  ],
  "heytea-cloisonne-magnet": [
    1200,
    1200
  ],
  "aircrop-sock-calendar": [
    1200,
    1200
  ],
  "bronze-relic": [
    1200,
    1200
  ],
  "heytea-cloisonne-clip": [
    1200,
    1200
  ],
  "red-shop-695f2728bd92f500013f1983": [
    1200,
    1200
  ],
  "print-planter": [
    1200,
    1200
  ],
  "dtr-highlight-calendar": [
    1200,
    1200
  ],
  "notes-nmc-hall-light-magnet": [
    1200,
    1200
  ],
  "notes-kokuyo-campus-stripe-charm": [
    1200,
    1200
  ],
  "notes-kokuyo-campus-storage-kit": [
    1200,
    1200
  ],
  "notes-mocasu-foil-architecture-tote": [
    1200,
    1200
  ],
  "rshop-69f33ba7273c7d0001225455": [
    1200,
    1200
  ],
  "rshop-69df64e698fb9300010497c6": [
    1200,
    1200
  ],
  "rshop-68b53c1a62c1ee00017d0eed": [
    1200,
    1200
  ],
  "rshop-68da2ad07c1a0300011c9410": [
    1200,
    1200
  ],
  "rshop-6a72b0584f10100015618c00": [
    1200,
    1200
  ],
  "rshop-689960f1bc668f0015f22259": [
    1200,
    1200
  ],
  "print-luminous-rose": [
    1200,
    1200
  ],
  "rshop-68d90b5f53446d0001ad4f29": [
    1200,
    1200
  ],
  "rshop-6a842a152f88c60001018c18": [
    1200,
    1200
  ],
  "print-track": [
    1200,
    1200
  ],
  "print-crackle-vase": [
    1200,
    1200
  ],
  "rshop-6707bd7186426400017ff9a0": [
    1200,
    1200
  ],
  "london-16216495915386": [
    1200,
    1200
  ],
  "london-16216495784314": [
    1200,
    1200
  ],
  "london-16184463294842": [
    1200,
    1200
  ],
  "london-16176407347578": [
    1200,
    1200
  ],
  "london-16176407642490": [
    1200,
    1200
  ],
  "london-16176407544186": [
    1200,
    1200
  ],
  "london-16197890408826": [
    1200,
    1200
  ],
  "london-16197889098106": [
    1200,
    1200
  ],
  "london-16176404693370": [
    1200,
    1200
  ],
  "london-16176404627834": [
    1200,
    1200
  ],
  "london-16133771690362": [
    1200,
    1200
  ],
  "london-16126244815226": [
    1200,
    1200
  ],
  "london-16044657934714": [
    1200,
    1200
  ],
  "london-15439431532922": [
    1200,
    1200
  ],
  "cooper-7420647505956": [
    1200,
    1200
  ],
  "cooper-4292096491556": [
    1200,
    1200
  ],
  "cooper-14799677456747": [
    1200,
    1200
  ],
  "cooper-4292599840804": [
    1200,
    1200
  ],
  "cooper-4292604592164": [
    1200,
    1200
  ],
  "cooper-4292584603684": [
    1200,
    1200
  ],
  "cooper-4292109041700": [
    1200,
    1200
  ],
  "cooper-4292109238308": [
    1200,
    1200
  ],
  "cooper-7170157641764": [
    1200,
    1200
  ],
  "cooper-4292767711268": [
    1200,
    1200
  ],
  "cooper-7080575598628": [
    1200,
    1200
  ],
  "cooper-4292634181668": [
    1200,
    1200
  ],
  "cooper-4292423876644": [
    1200,
    1200
  ],
  "cooper-4292129554468": [
    1200,
    1200
  ],
  "whitney-10103268049186": [
    1200,
    1200
  ],
  "whitney-15440921100578": [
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
  "whitney-15339439718690": [
    1200,
    1200
  ],
  "whitney-8794279313698": [
    1200,
    1200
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
    1200,
    1200
  ],
  "mplus-69045b4329cf2f": [
    1200,
    1200
  ],
  "mplus-da004b4e854b37": [
    1200,
    1200
  ],
  "mplus-5372e0f2ad05a9": [
    1200,
    1200
  ],
  "mplus-1bf482b1ecd0a5": [
    1200,
    1200
  ],
  "vam-tower-bridge-enamel-pin-badge-159183": [
    1200,
    1200
  ],
  "vam-big-ben-enamel-pin-badge-159185": [
    1200,
    1200
  ],
  "vam-bicycle-enamel-pin-badge-171876": [
    1200,
    1200
  ],
  "vam-vintage-record-player-enamel-pin-171": [
    1200,
    1200
  ],
  "vam-vintage-stereo-receiver-enamel-pin-1": [
    1200,
    1200
  ],
  "vam-green-spray-can-enamel-pin-badge-171": [
    1200,
    1200
  ],
  "vam-butterfly-wings-enamel-pin-badge-171": [
    1200,
    1200
  ],
  "vam-butterfly-dome-enamel-pin-badge-1715": [
    1200,
    1200
  ],
  "vam-london-telephone-booth-enamel-pin-ba": [
    1200,
    1200
  ],
  "vam-bauhaus-chair-enamel-pin-badge-17187": [
    1200,
    1200
  ],
  "vam-magnifying-glass-enamel-pin-badge-17": [
    1200,
    1200
  ],
  "vam-london-bus-enamel-pin-badge-159187": [
    1200,
    1200
  ],
  "vam-three-graces-enamel-pin-badge-167530": [
    1200,
    1200
  ],
  "vam-auto-170774": [
    1200,
    1200
  ],
  "vam-auto-170808": [
    1200,
    1200
  ],
  "popmart-hirono-between-places-cup": [
    1200,
    1600
  ],
  "popmart-hirono-between-places-tapestry": [
    1200,
    1600
  ],
  "popmart-nyota-shake-shack-weekly-charms": [
    1200,
    840
  ],
  "popmart-labubu-made-to-shine-flowers": [
    1200,
    1600
  ],
  "popmart-molly-beyond-beauty-flowers": [
    1200,
    1600
  ],
  "popmart-monsters-snowy-night-countdown": [
    1200,
    1200
  ],
  "popmart-hirono-pleated-breathing-candle": [
    1200,
    1200
  ],
  "popmart-twinkle-wishes-wrapping-paper": [
    1200,
    1200
  ],
  "vam-gromit-pin": [
    1200,
    1200
  ],
  "vam-morph-pin": [
    1200,
    1200
  ],
  "vam-eduardo-paolozzi-sweatshirt-171612p": [
    1200,
    1200
  ],
  "vam-moonstrips-empire-news-by-eduardo-pa": [
    1200,
    1200
  ],
  "vam-claude-cahun-aveux-non-avenus-no--3-": [
    1200,
    1200
  ],
  "vam-garthwaite-one-of-a-kind-t-shirt-by-": [
    1200,
    1200
  ],
  "vam-the-music-is-black-a-british-story-e": [
    1200,
    1200
  ],
  "vam-david-bowie-is-extended-paperback-ed": [
    1200,
    1200
  ],
  "vam-triple-o-pink-candleholder-172031": [
    1200,
    1200
  ],
  "vam-living-objects-green-mug-by-gavin-co": [
    1200,
    1200
  ],
  "vam-comedy-history-and-tragedy-charm-bra": [
    1200,
    1200
  ],
  "vam-ayo-wax-print-cotton-mini-pouch-1718": [
    1200,
    1200
  ],
  "vam-red-leaves-serving-tray-172026": [
    1200,
    1200
  ],
  "vam-flowers-coffee-mug-172207": [
    1200,
    1200
  ],
  "vam-blue-check-coffee-mug-172208": [
    1200,
    1200
  ],
  "vam-ayo-wax-print-cotton-scrunchie-17186": [
    1200,
    1200
  ],
  "vam-living-objects-jar-pin-badge-by-gavi": [
    1200,
    1200
  ],
  "vam-living-objects-cotton-cap-by-gavin-c": [
    1200,
    1200
  ],
  "vam-a-place-beyond-by-thomas-j-price-lim": [
    1200,
    1200
  ],
  "vam-save-our-planet-save-our-cities-tote": [
    1200,
    1200
  ],
  "vam-ankara-wax-print-crossbody-bag-17184": [
    1200,
    1200
  ],
  "vam-ewa-wax-print-cotton-pouch-171852": [
    1200,
    1200
  ],
  "vam-ewa-wax-print-cotton-scrunchie-17186": [
    1200,
    1200
  ],
  "vam-lilac-candleholder-172029": [
    1200,
    1200
  ],
  "vam-blue-crochet-crossbody-bag-by-loopd-": [
    1200,
    1200
  ],
  "vam-nasooka-rave-culture-theory-vase-by-": [
    1200,
    1200
  ],
  "vam-lilac-moss-beaded-bracelet-by-hattie": [
    1200,
    1200
  ],
  "vam-candy-beaded-drop-earrings-by-hattie": [
    1200,
    1200
  ],
  "vam-sundae-beaded-necklace-by-hattie-buz": [
    1200,
    1200
  ],
  "vam-neon-peonies-risograph---10-x-12-pri": [
    1200,
    1200
  ],
  "vam-blush-charcoal-concrete-plant-pot-17": [
    1200,
    1200
  ],
  "vam-living-objects-mugs-set-set0111": [
    1200,
    1200
  ],
  "vam-edmund-de-waal-mug-for-maggies-17376": [
    1200,
    1200
  ],
  "vam-john-henry-dearle-oak-tree-mug-16934": [
    1200,
    1200
  ],
  "vam-william-morris-larkspur-mug-169340": [
    1200,
    1200
  ],
  "vam-auto-164098": [
    1200,
    1200
  ],
  "vam-auto-98926": [
    1200,
    1200
  ],
  "xhs-auto-6b0584560000000026013001": [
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
  "xhs-auto-6ad1e343000000000a020290": [
    1080,
    1440
  ],
  "popmart-dimoo-flying-fantasia-earphone-case": [
    1200,
    1200
  ],
  "xhs-auto-6af07492000000001402ae22": [
    1080,
    1440
  ],
  "popmart-peach-riot-sugar-mode-modular-bracelet": [
    1200,
    1200
  ],
  "xhs-auto-697735780000000028023b82": [
    1080,
    1440
  ],
  "popmart-dear-birds-egg-plush-display-case": [
    1200,
    1200
  ],
  "popmart-meowgical-charge-plush-display-bag": [
    1200,
    1200
  ],
  "popmart-hirono-after-dark-reed-diffuser": [
    1200,
    1200
  ],
  "vam-auto-169326": [
    1200,
    1200
  ],
  "vam-auto-149034": [
    1200,
    1200
  ],
  "vam-auto-171803": [
    1200,
    1200
  ],
  "vam-auto-172980": [
    1200,
    1200
  ],
  "vam-auto-171291": [
    1200,
    1200
  ],
  "vam-auto-172920": [
    1200,
    1200
  ],
  "xhs-auto-6b16a5990000000004025c5c": [
    1080,
    1440
  ],
  "vam-auto-172982": [
    1200,
    1200
  ],
  "vam-auto-172123": [
    1200,
    1200
  ],
  "vam-auto-84384": [
    1200,
    1200
  ],
  "vam-auto-162233": [
    1200,
    1200
  ],
  "vam-auto-162145": [
    1200,
    1200
  ],
  "vam-auto-171799": [
    1200,
    1200
  ],
  "vam-auto-173598": [
    1200,
    1200
  ],
  "vam-auto-172981": [
    1200,
    1200
  ],
  "vam-auto-170914": [
    1200,
    1200
  ],
  "vam-auto-171776": [
    1200,
    1200
  ]
};
