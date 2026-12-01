// Curate the catalogue against the Cultural & IP Merch Admission Standard,
// add verified Artist IP / Tea-Brand Collaboration items, and standardize every
// single product image into a uniform 1200x1200 Dewu-style clean white packshot.
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const require = createRequire('/Users/bytedance/.gemini/antigravity/brain/d789fac4-5cdd-4d39-900a-8ef92b5d4428/scratch/tools/package.json');
const sharp = require('sharp');
const { removeBackground } = require('@imgly/background-removal-node');

const repoRoot = '/Users/bytedance/.gemini/antigravity/scratch/doudou-object-index';
const webRoot = path.join(repoRoot, 'web');
const catDir = path.join(webRoot, 'assets/catalogue');

const ctx = {};
vm.runInNewContext(fs.readFileSync(path.join(webRoot, 'products.js'), 'utf8') + ';this.products=products', ctx);
const oldProducts = ctx.products;

// Strict whitelist of existing products that meet BOTH our Design Aesthetic Standard
// and Clean Studio Object Standard (no promo banners, no watermarks, no messy snapshots, no memes).
const KEEP_IDS = new Set([
  // Heytea x Intangible Cultural Heritage Cloisonné
  'heytea-cloisonne-bowl', 'heytea-cloisonne-magnet', 'heytea-cloisonne-clip',
  // Whitney Museum Artist Collaborations (Warhol, Basquiat, Lichtenstein, Hopper, Indiana)
  'whitney-9958461210914', 'whitney-9958463144226', 'whitney-10007090888994',
  'whitney-10027734958370', 'whitney-10103268049186', 'whitney-15383520968994',
  'whitney-15383515758882', 'whitney-15383486562594', 'whitney-15326640374050',
  'whitney-15326639554850', 'whitney-15339439718690', 'whitney-15440921100578',
  'whitney-15454569627938', 'whitney-10530493661474', 'whitney-8794279313698',
  'whitney-9965808582946', 'whitney-10057580904738',
  // London Design Museum Collaborations (Kenzo x NIGO, Wes Anderson, Yinka Ilori, Seletti, Feben)
  'london-16044657934714', 'london-15439431532922', 'london-16126244815226',
  'london-16133771690362', 'london-16216495915386', 'london-16216495784314',
  'london-16184463294842', 'london-16176404693370', 'london-16176404627834',
  'london-16176407347578', 'london-16176407642490', 'london-16176407544186',
  'london-16197890408826', 'london-16197889098106', 'london-14807859003770',
  // Cooper Hewitt Design Museum
  'cooper-4292604592164', 'cooper-4292096491556', 'cooper-4292599840804',
  'cooper-4292584603684', 'cooper-7420647505956', 'cooper-7170157641764',
  'cooper-7080575598628', 'cooper-4292109041700', 'cooper-4292109238308',
  'cooper-4292767711268', 'cooper-4292634181668', 'cooper-14799677456747',
  'cooper-4292423876644', 'cooper-4292129554468',
  // M+ Museum Visual Culture
  'mplus-9a62fe23ef1532', 'mplus-69045b4329cf2f', 'mplus-5372e0f2ad05a9',
  'mplus-1bf482b1ecd0a5', 'mplus-da004b4e854b37',
  // Clean Museum & Independent Design Packshots
  'shm-jewel-tote', 'shm-jewel-notebook', 'shm-totem-bookmark', 'shm-lock-bells',
  'notes-nmc-qinglian-bookmark', 'notes-nmc-hall-light-magnet',
  'notes-kokuyo-campus-stripe-charm', 'notes-kokuyo-campus-storage-kit',
  'notes-mocasu-foil-architecture-tote',
  'aircrop-sock-calendar', 'dtr-highlight-calendar', 'pine-mini-puzzle',
  'bronze-relic', 'ink-orchid-magnet', 'ink-orchid-embroidery', 'apec-brocade-scarf',
  'papercut-earring', 'papercut-pendant',
  'red-shop-695f2728bd92f500013f1983', 'rshop-69f33ba7273c7d0001225455',
  'rshop-69df64e698fb9300010497c6', 'rshop-68b53c1a62c1ee00017d0eed',
  'rshop-68da2ad07c1a0300011c9410', 'rshop-6a72b0584f10100015618c00',
  'rshop-689960f1bc668f0015f22259', 'rshop-68d90b5f53446d0001ad4f29',
  'rshop-6a842a152f88c60001018c18', 'rshop-6707bd7186426400017ff9a0',
  // Architectural / Sculptural 3D Print Objects
  'print-planter', 'print-crackle-vase', 'print-luminous-rose', 'print-track'
]);

// New curated items: Tea-Brand Peripherals, Artist Collaborations & Trendy IP Merch
const NEW_ITEMS = [
  {
    rawSrc: '/tmp/mat_test/heytea_kusama_cup.png',
    alreadyMatted: true,
    product: {
      id: 'heytea-kusama-bobo-cup',
      name: '喜茶 × 草间弥生「给世界加点波波」限定波波杯',
      category: '桌面生活',
      topic: 'tea-brand',
      premium: true,
      newThisWeek: true,
      tags: ['喜茶联名', '草间弥生', '波点艺术'],
      channel: '品牌联名',
      kind: '联名周边',
      metric: '联名企划',
      value: '草间弥生中国新茶饮首联',
      image: 'assets/catalogue/heytea-kusama-bobo-cup.webp',
      caption: '标准白底商品图',
      evidence: '喜茶携手当代艺术巨匠草间弥生推出「给世界加点波波」艺术联名，将经典喜茶侧脸重构为草间弥生波点造型，同步推出限定波波杯、马克杯与金属挂件。',
      idea: '明黄高识别度杯身结合波点符号与圆顶造型，把现制茶饮包材直接升级为桌面收藏器物。',
      sample: '打样可重点测试高饱和黄色釉面/PP材质色差，以及丝印黑色波点在曲面上的边缘锐度。',
      url: 'https://socialbeta.com/campaign/23050',
      source: 'SocialBeta · 品牌联名档案',
      observedAt: '2026-12-01',
      cataloguedAt: '2026-12-01'
    }
  },
  {
    rawSrc: '/tmp/mat_test/heytea_emoji_cup.png',
    alreadyMatted: true,
    product: {
      id: 'heytea-emoji-ceramic-cup',
      name: '喜茶 × 智力有限「灵感小表情」随行陶瓷杯',
      category: '桌面生活',
      topic: 'tea-brand',
      premium: true,
      newThisWeek: true,
      tags: ['喜茶周边', '独立插画', '随行陶瓷杯'],
      channel: '品牌联名',
      kind: '联名周边',
      metric: '联名企划',
      value: '独立插画工作室共创',
      image: 'assets/catalogue/heytea-emoji-ceramic-cup.webp',
      caption: '标准白底商品图',
      evidence: '喜茶联合独立设计团队「智力有限」推出灵感小表情周边企划，涵盖随行陶瓷杯、造型充棉包与磁吸冰箱贴。',
      idea: '米白哑光杯身搭配极简粗线条手绘表情与黑盖撞色，克制耐看且带有轻松的日常情绪互动。',
      sample: '建议采用素烧哑光白瓷配硅胶防烫杯盖，贴花烤制时控制黑线油墨厚度做出微浮雕手感。',
      url: 'https://socialbeta.com/campaign/29131',
      source: 'SocialBeta · 品牌联名档案',
      observedAt: '2026-12-01',
      cataloguedAt: '2026-12-01'
    }
  },
  {
    rawSrc: '/tmp/mat_test/heytea_fendi_cup.png',
    alreadyMatted: true,
    product: {
      id: 'heytea-fendi-joy-cup',
      name: '喜茶 × FENDI「喜悦黄」限定杯与皮革纹杯套',
      category: '随身配件',
      topic: 'tea-brand',
      premium: true,
      newThisWeek: true,
      tags: ['喜茶联名', '奢牌跨界', '限定杯套'],
      channel: '品牌联名',
      kind: '联名周边',
      metric: '现象级跨界',
      value: '新茶饮首个奢牌联动',
      image: 'assets/catalogue/heytea-fendi-joy-cup.webp',
      caption: '标准白底商品图',
      evidence: '喜茶围绕 FENDI hand in hand 匠心艺术展推出「FENDI 喜悦黄」限定饮品、杯套及徽章茶垫周边。',
      idea: '用标志性明黄杯身搭配黑色压纹护套，将饮品耗材转化为可二次收纳改造的潮流符号单品。',
      sample: '杯套可选用再生皮或特种充皮纸做凹凸压纹，兼顾挺括度与单杯握持防滑感。',
      url: 'https://www.cbndata.com/information/242676',
      source: 'CBNData · 商业案例档案',
      observedAt: '2026-12-01',
      cataloguedAt: '2026-12-01'
    }
  },
  {
    rawSrc: '/tmp/mat_test/popmart_molly_lambo.png',
    alreadyMatted: true,
    product: {
      id: 'popmart-molly-lamborghini',
      name: '泡泡玛特 × 兰博基尼 MEGA SPACE MOLLY 联名手办',
      category: '文创纪念',
      topic: 'artist-ip',
      premium: true,
      newThisWeek: true,
      tags: ['潮流IP', '泡泡玛特', '跨界潮玩'],
      channel: '品牌联名',
      kind: '潮流IP',
      metric: '限定规格',
      value: '1000% / 400% 珍藏款',
      image: 'assets/catalogue/popmart-molly-lamborghini.webp',
      caption: '标准白底商品图',
      evidence: '泡泡玛特携手超跑品牌兰博基尼共创 MEGA SPACE MOLLY 赛车手定制形象，融合宇航面罩与超跑经典涂装。',
      idea: '高光金属漆面与半透明茶色宇航面罩形成强烈工业质感，展现头部潮玩 IP 跨界硬核工业设计的完成度。',
      sample: '参考透明 PC 面罩内侧电镀渐变与胸前微缩盾牌移印工艺，控制关节分件缝隙。',
      url: 'https://socialbeta.com/campaign/21552',
      source: 'SocialBeta · 潮流IP档案',
      observedAt: '2026-12-01',
      cataloguedAt: '2026-12-01'
    }
  },
  {
    rawSrc: '/tmp/cand_raw/sp_map_0.jpg',
    crop: m => ({ left: 0, top: Math.round(m.height * 0.06), width: m.width, height: Math.round(m.height * 0.68) }),
    mat: true,
    product: {
      id: 'popmart-skullpanda-monalisa',
      name: 'SKULLPANDA × 浦东美术馆《蒙娜丽莎》艺术手办',
      category: '文创纪念',
      topic: 'artist-ip',
      premium: true,
      newThisWeek: true,
      tags: ['SKULLPANDA', '美术馆联名', '名画重构'],
      channel: '品牌联名',
      kind: '潮流IP',
      metric: '艺术跨界',
      value: '馆藏名画联名限定',
      image: 'assets/catalogue/popmart-skullpanda-monalisa.webp',
      caption: '标准白底商品图',
      evidence: '泡泡玛特人气 IP SKULLPANDA 携手浦东美术馆，以达·芬奇经典《蒙娜丽莎》为灵感推出艺术联名手办与快闪周边。',
      idea: '保留古典肖像的暗调红棕配色与坐姿构图，同时植入球形耳饰与哑光植绒质感，是潮玩与古典艺术结合的范本。',
      sample: '打样时可借鉴哑光肤质喷涂与局部微植绒拼接，拉出古典油画般的柔和明暗过渡。',
      url: 'https://socialbeta.com/campaign/21414',
      source: 'SocialBeta · 艺术联名档案',
      observedAt: '2026-12-01',
      cataloguedAt: '2026-12-01'
    }
  },
  {
    rawSrc: '/tmp/cand_raw/popmart_labubu_1.jpg',
    crop: m => ({ left: Math.round(m.width * 0.26), top: Math.round(m.height * 0.22), width: Math.round(m.width * 0.44), height: Math.round(m.height * 0.65) }),
    mat: true,
    product: {
      id: 'popmart-labubu-art-fridge',
      name: '泡泡玛特 LABUBU 龙家升手绘涂鸦桌面冰箱',
      category: '桌面生活',
      topic: 'artist-ip',
      premium: true,
      newThisWeek: true,
      tags: ['LABUBU', '艺术家IP', '潮流家电'],
      channel: '品牌联名',
      kind: '潮流IP',
      metric: '品类破圈',
      value: '艺术家手稿满印涂鸦',
      image: 'assets/catalogue/popmart-labubu-art-fridge.webp',
      caption: '标准白底商品图',
      evidence: '泡泡玛特围绕艺术家龙家升创作的 THE MONSTERS（LABUBU）推出满印黑白涂鸦外观的生活方式家电周边。',
      idea: '奶白圆角壳体铺满高密度黑白手绘线稿，让功能电器直接变成书桌与工作室里的潮流艺术装置。',
      sample: '曲面外壳转印需注意圆角处线条防拉伸变形，表面建议覆耐刮高光清漆。',
      url: 'https://socialbeta.com/campaign/27434',
      source: 'SocialBeta · 潮流IP档案',
      observedAt: '2026-12-01',
      cataloguedAt: '2026-12-01'
    }
  },
  {
    rawSrc: '/tmp/sb_check2/vam_bowie.jpg',
    product: {
      id: 'vam-bowie-ziggy-tote',
      name: 'V&A × David Bowie《Ziggy Stardust》肖像托特包',
      category: '布艺袋包',
      topic: 'artist-ip',
      premium: true,
      newThisWeek: true,
      tags: ['大卫·鲍伊', '音乐传奇IP', '美术馆联名'],
      channel: '设计馆商店',
      kind: '馆藏联名',
      metric: '来源',
      value: 'V&A 官方商店',
      image: 'assets/catalogue/vam-bowie-ziggy-tote.webp',
      caption: '标准白底商品图',
      evidence: '伦敦维多利亚与艾尔伯特博物馆（V&A）围绕 David Bowie 档案特展推出的官方馆藏纪念重磅帆布包。',
      idea: '酒红底色满幅肖像配高饱和正红肩带，不加多余标语，仅靠人物张力与撞色织带完成视觉识别。',
      sample: '适合采用 12–14 安重磅纯棉帆布数码直喷，提手选用加密红色棉织带加固车线。',
      url: 'https://www.vam.ac.uk/shop/david-bowie/david-bowie-ziggy-stardust-portrait-tote-bag-170172.html',
      source: 'V&A Shop · 官方商品页',
      observedAt: '2026-12-01',
      cataloguedAt: '2026-12-01'
    }
  },
  {
    rawSrc: '/tmp/cand_raw/vam_bowie_cap.jpg',
    mat: true,
    product: {
      id: 'vam-bowie-cap',
      name: 'V&A × David Bowie 极简字标刺绣棒球帽',
      category: '随身配件',
      topic: 'artist-ip',
      premium: true,
      newThisWeek: true,
      tags: ['大卫·鲍伊', '极简刺绣', '穿戴周边'],
      channel: '设计馆商店',
      kind: '馆藏联名',
      metric: '来源',
      value: 'V&A 官方商店',
      image: 'assets/catalogue/vam-bowie-cap.webp',
      caption: '标准白底商品图',
      evidence: 'V&A 官方商店出品的《The Man Who Sold the World》展览衍生纯黑斜纹棉刺绣弯檐帽。',
      idea: '全黑水洗斜纹棉帽身仅在正面做小字号紧凑白线刺绣，完美契合当下 Quiet Merch（低调周边）趋势。',
      sample: '打样重点控制小字高密平绣的笔画清晰度，帽冠采用软顶六片式更贴合日常穿搭。',
      url: 'https://www.vam.ac.uk/shop/david-bowie/david-bowie-man-who-sold-the-world-cap-170175.html',
      source: 'V&A Shop · 官方商品页',
      observedAt: '2026-12-01',
      cataloguedAt: '2026-12-01'
    }
  },
  {
    rawSrc: '/tmp/mat_test/vam_schiaparelli.jpg',
    product: {
      id: 'vam-schiaparelli-tote',
      name: 'Schiaparelli × V&A 错视蝴蝶结艺术托特包',
      category: '布艺袋包',
      topic: 'artist-ip',
      premium: true,
      newThisWeek: true,
      tags: ['Schiaparelli', '超现实主义', '错视图形'],
      channel: '设计馆商店',
      kind: '馆藏联名',
      metric: '来源',
      value: 'V&A 展览特辑',
      image: 'assets/catalogue/vam-schiaparelli-tote.webp',
      caption: '标准白底商品图',
      evidence: 'V&A「Schiaparelli: Fashion Becomes Art」大展官方限定托特包，致敬 Elsa Schiaparelli 1927 年经典错视针织蝴蝶结毛衣。',
      idea: '将时装史经典错视针织纹样直接转译到黑底袋口位置，背上身时自带领口装饰的幽默互动感。',
      sample: '黑帆布上印白色图形需做双遍白墨打底丝印，保留手绘针织肌理的颗粒层次。',
      url: 'https://www.vam.ac.uk/shop/exhibition-ranges/schiaparelli-fashion-becomes-art/schiaparelli-fashion-becomes-art-tote-bag-171299.html',
      source: 'V&A Shop · 官方商品页',
      observedAt: '2026-12-01',
      cataloguedAt: '2026-12-01'
    }
  },
  {
    rawSrc: '/tmp/cand_raw/vam_paolozzi.jpg',
    product: {
      id: 'vam-paolozzi-keyring',
      name: 'Eduardo Paolozzi 波普几何提花织带钥匙扣',
      category: '随身配件',
      topic: 'artist-ip',
      premium: true,
      newThisWeek: true,
      tags: ['波普艺术', '艺术家联名', '机能包挂'],
      channel: '设计馆商店',
      kind: '馆藏联名',
      metric: '来源',
      value: 'V&A East 限定',
      image: 'assets/catalogue/vam-paolozzi-keyring.webp',
      caption: '标准白底商品图',
      evidence: 'V&A East 以波普艺术先驱 Eduardo Paolozzi 馆藏拼贴图案开发的重工提花织带配哑光黑登山扣挂件。',
      idea: '高饱和橙蓝波普纹样织带配哑光黑五金快挂，把馆藏平面作品做成年轻客群喜爱的户外机能风包挂。',
      sample: '采用高密色织提花而非热转印，边缘锁边处理，搭配定制哑光黑锌合金弹簧扣。',
      url: 'https://www.vam.ac.uk/shop/east/east-fashion/eduardo-paolozzi-keyring-171628.html',
      source: 'V&A Shop · 官方商品页',
      observedAt: '2026-12-01',
      cataloguedAt: '2026-12-01'
    }
  },
  {
    rawSrc: '/tmp/vam_more/gromit-enamel-pin-badge-171700.jpg',
    product: {
      id: 'vam-gromit-pin',
      name: '阿德曼动画 × V&A「掌门狗阿高」硬珐琅徽章',
      category: '文创纪念',
      topic: 'artist-ip',
      premium: true,
      newThisWeek: true,
      tags: ['掌门狗IP', '动画联名', '硬珐琅吧唧'],
      channel: '设计馆商店',
      kind: '馆藏联名',
      metric: '来源',
      value: 'V&A × Aardman',
      image: 'assets/catalogue/vam-gromit-pin.webp',
      caption: '标准白底商品图',
      evidence: 'V&A 与定格动画传奇工作室 Aardman 联合推出的《超级无敌掌门狗》阿高（Gromit）造型珐琅胸针。',
      idea: '极简异形金属刀模精准还原角色立耳与眼神神态，镀黑镍线条让浅米色珐琅面更显干净高级。',
      sample: '建议使用真珐琅/仿珐琅齐平抛光工艺配黑镍电镀边线，背面配双刺蝴蝶扣防旋转。',
      url: 'https://www.vam.ac.uk/shop/exhibition-ranges/inside-aardman-wallace-gromit-and-friends/gromit-enamel-pin-badge-171700.html',
      source: 'V&A Shop · 官方商品页',
      observedAt: '2026-12-01',
      cataloguedAt: '2026-12-01'
    }
  },
  {
    rawSrc: '/tmp/vam_more/morph-enamel-pin-badge-171698.jpg',
    product: {
      id: 'vam-morph-pin',
      name: '阿德曼动画 × V&A「黏土人 Morph」珐琅徽章',
      category: '文创纪念',
      topic: 'artist-ip',
      premium: true,
      newThisWeek: true,
      tags: ['定格动画IP', '角色周边', '珐琅胸针'],
      channel: '设计馆商店',
      kind: '馆藏联名',
      metric: '来源',
      value: 'V&A × Aardman',
      image: 'assets/catalogue/vam-morph-pin.webp',
      caption: '标准白底商品图',
      evidence: 'V&A × Aardman 特展限定周边，还原经典定格黏土角色 Morph 挥手动态轮廓。',
      idea: '赤陶棕单色块面搭配高光釉感，在帆布包与衣领上极具辨识度与复古趣味。',
      sample: '打样时注意陶土棕潘通色号校准，边缘留出均匀金属包边增强立体感。',
      url: 'https://www.vam.ac.uk/shop/exhibition-ranges/inside-aardman-wallace-gromit-and-friends/morph-enamel-pin-badge-171698.html',
      source: 'V&A Shop · 官方商品页',
      observedAt: '2026-12-01',
      cataloguedAt: '2026-12-01'
    }
  },
  {
    rawSrc: '/tmp/vam_more/queen-enamel-pin-badge-159189.jpg',
    product: {
      id: 'vam-queen-pin',
      name: 'V&A 波普皇冠剪影镀金珐琅徽章',
      category: '文创纪念',
      topic: 'artist-ip',
      premium: true,
      newThisWeek: true,
      tags: ['英伦波普', '金属徽章', '镀金点漆'],
      channel: '设计馆商店',
      kind: '馆藏联名',
      metric: '来源',
      value: 'V&A 官方商店',
      image: 'assets/catalogue/vam-queen-pin.webp',
      caption: '标准白底商品图',
      evidence: 'V&A 博物馆围绕英伦波普流行文化开发的侧面剪影镀金珐琅胸针。',
      idea: '细腻的金色金属分色线勾勒皇冠细节，小尺寸高密度精工适合作为礼盒加购单品。',
      sample: '建议采用铜质冲压镀真金配软珐琅点漆，确保细微纹饰不溢色。',
      url: 'https://www.vam.ac.uk/shop/fashion/pins-badges-buttons/queen-enamel-pin-badge-159189.html',
      source: 'V&A Shop · 官方商品页',
      observedAt: '2026-12-01',
      cataloguedAt: '2026-12-01'
    }
  },
  {
    rawSrc: '/tmp/cand_raw/vam_morris_charm.jpg',
    product: {
      id: 'vam-morris-bird-charm',
      name: 'William Morris「草莓小偷」皮革贴布包挂',
      category: '随身配件',
      topic: 'artist-ip',
      premium: true,
      newThisWeek: true,
      tags: ['威廉·莫里斯', '大师纹样', '皮革包挂'],
      channel: '设计馆商店',
      kind: '馆藏联名',
      metric: '来源',
      value: 'V&A 馆藏大师系列',
      image: 'assets/catalogue/vam-morris-bird-charm.webp',
      caption: '标准白底商品图',
      evidence: '提取工艺美术运动大师 William Morris 1883 年经典《Strawberry Thief》飞鸟衔莓元素的立体皮革包挂。',
      idea: '从满版纹样中单独拆解出最具灵气的一只小鸟做成异形皮革挂件，比传统满印帆布包更轻巧时髦。',
      sample: '双面超纤皮多层贴布车线加微填充，搭配定制黄铜龙虾扣与品牌小圆牌。',
      url: 'https://www.vam.ac.uk/shop/fashion/keyrings/william-morris-strawberry-thief-bag-charm-173206.html',
      source: 'V&A Shop · 官方商品页',
      observedAt: '2026-12-01',
      cataloguedAt: '2026-12-01'
    }
  },
  {
    rawSrc: '/tmp/cand_raw/vam_cherry_charm.jpg',
    product: {
      id: 'vam-cherry-charm',
      name: 'V&A East 立体亮釉红樱桃黄铜包挂',
      category: '随身配件',
      topic: 'artist-ip',
      premium: true,
      newThisWeek: true,
      tags: ['水果包挂', '潮流配饰', '金属滴胶'],
      channel: '设计馆商店',
      kind: '馆藏联名',
      metric: '来源',
      value: 'V&A East 限定',
      image: 'assets/catalogue/vam-cherry-charm.webp',
      caption: '标准白底商品图',
      evidence: 'V&A East 青年潮流支线推出的立体酒红透明釉面樱桃造型黄铜钥匙扣/包挂。',
      idea: '饱满球体透明红釉与复古拉丝黄铜叶片结合，挂在极简纯色托特包或咖啡袋上极具点睛效果。',
      sample: '球体可采用树脂内嵌金属芯或低温烤漆工艺，控制重量避免拉扯包袋变形。',
      url: 'https://www.vam.ac.uk/shop/east/east-fashion/cherry-bag-charm-171832.html',
      source: 'V&A Shop · 官方商品页',
      observedAt: '2026-12-01',
      cataloguedAt: '2026-12-01'
    }
  },
  {
    rawSrc: '/tmp/vam_more/william-morris-merton-mug-169342.jpg',
    product: {
      id: 'vam-morris-merton-mug',
      name: 'William Morris 莫顿青花骨瓷茶饮马克杯',
      category: '桌面生活',
      topic: 'tea-brand',
      premium: true,
      newThisWeek: true,
      tags: ['茶咖器物', '威廉·莫里斯', '骨瓷马克杯'],
      channel: '设计馆商店',
      kind: '馆藏联名',
      metric: '来源',
      value: 'V&A 馆藏骨瓷',
      image: 'assets/catalogue/vam-morris-merton-mug.webp',
      caption: '标准白底商品图',
      evidence: 'V&A 依据馆藏莫里斯纹样开发的直筒骨瓷茶咖杯，兼顾东方青花色调与英式植物藤蔓构图。',
      idea: '清透钴蓝单色纹样满铺直筒杯身，留白杯口与素白手柄形成呼吸感，非常适合新中式茶饮品牌联名参考。',
      sample: '骨瓷高温釉中彩贴花可保证洗碗机耐磨度，手柄弧度按三指握持舒适度开模。',
      url: 'https://www.vam.ac.uk/shop/homeware/mugs-and-cups/william-morris-merton-mug-169342.html',
      source: 'V&A Shop · 官方商品页',
      observedAt: '2026-12-01',
      cataloguedAt: '2026-12-01'
    }
  },
  {
    rawSrc: '/tmp/cand_raw/vam_hokusai_box.jpg',
    product: {
      id: 'vam-hokusai-postcards',
      name: '葛饰北斋与日本浮世绘典藏百张明信片礼盒',
      category: '纸品文具',
      topic: 'artist-ip',
      premium: true,
      newThisWeek: true,
      tags: ['葛饰北斋', '浮世绘IP', '典藏纸品盒'],
      channel: '设计馆商店',
      kind: '馆藏联名',
      metric: '来源',
      value: 'V&A 出版典藏',
      image: 'assets/catalogue/vam-hokusai-postcards.webp',
      caption: '标准白底商品图',
      evidence: '收录 V&A 馆藏葛饰北斋、歌川广重等浮世绘大师木版画代表作的精装天地盖百张明信片盒。',
      idea: '布纹精装盒体搭配烫金书脊与分主题索引卡，把低单价明信片升级为高客单收藏级桌面礼盒。',
      sample: '内页推荐 350g 特种象牙卡四色加专色印制，外盒采用装帧布裱灰板提升开盒阻尼感。',
      url: 'https://www.vam.ac.uk/shop/homeware/stationery/japanese-woodblock-prints-100-postcards-144079.html',
      source: 'V&A Shop · 官方商品页',
      observedAt: '2026-12-01',
      cataloguedAt: '2026-12-01'
    }
  },
  {
    rawSrc: '/tmp/cand_raw/vam_hyacinth_tote.jpg',
    product: {
      id: 'vam-dearle-hyacinth-tote',
      name: 'V&A × John Henry Dearle 风信子轻量化折叠包',
      category: '布艺袋包',
      topic: 'artist-ip',
      premium: true,
      newThisWeek: true,
      tags: ['艺术纹样', '折叠环保袋', '茶咖随行'],
      channel: '设计馆商店',
      kind: '馆藏联名',
      metric: '来源',
      value: 'V&A 官方商店',
      image: 'assets/catalogue/vam-dearle-hyacinth-tote.webp',
      caption: '标准白底商品图',
      evidence: '采用工艺美术运动设计师 John Henry Dearle 经典对称花卉纹样开发的再生聚酯轻便折叠购物袋。',
      idea: '温润粉绿低饱和对称花纹配宽肩带一体剪裁，可折叠成掌心大小，是茶饮与烘焙品牌联名加购袋的理想袋型。',
      sample: '选用防泼水高密春亚纺或再生 RPET 面料，内缝一体收纳小袋方便随身携带。',
      url: 'https://www.vam.ac.uk/shop/fashion/bags-totes/dearle-hyacinth-foldable-tote-bag-171467.html',
      source: 'V&A Shop · 官方商品页',
      observedAt: '2026-12-01',
      cataloguedAt: '2026-12-01'
    }
  }
];

async function borderCheck(buf) {
  const { data } = await sharp(buf).removeAlpha().resize(100, 100, { fit: 'fill' }).raw().toBuffer({ resolveWithObject: true });
  let pureWhite = 0, total = 0;
  for (let y = 0; y < 100; y++) for (let x = 0; x < 100; x++) {
    if (x >= 4 && y >= 4 && x < 96 && y < 96) continue;
    const i = (y * 100 + x) * 3;
    const r = data[i], g = data[i+1], b = data[i+2];
    total++;
    if (r > 246 && g > 246 && b > 246) pureWhite++;
  }
  return pureWhite / total;
}

// Convert any kept or new product image into a spotless 1200x1200 Dewu-style pure white packshot.
async function toDewuPackshot(srcPath, outPath, opts = {}) {
  let pipeline = sharp(srcPath);
  if (opts.crop) {
    const meta = await pipeline.metadata();
    pipeline = pipeline.extract(opts.crop(meta));
  }
  let buf = await pipeline.png().toBuffer();

  if (!opts.alreadyMatted) {
    const whiteRatio = await borderCheck(buf);
    const needsMatting = opts.mat || whiteRatio < 0.78;
    if (needsMatting) {
      const outBlob = await removeBackground(new Blob([buf], { type: 'image/png' }));
      const raw = Buffer.from(await outBlob.arrayBuffer());
      const { data, info } = await sharp(raw).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
      for (let i = 0; i < data.length; i += 4) {
        if (data[i + 3] < 55) {
          data[i] = 255; data[i + 1] = 255; data[i + 2] = 255; data[i + 3] = 0;
        }
      }
      buf = await sharp(data, { raw: info }).flatten({ background: '#ffffff' }).png().toBuffer();
    } else {
      buf = await sharp(buf).flatten({ background: '#ffffff' }).linear([1.02, 1.02, 1.02], [0, 0, 0]).png().toBuffer();
    }
  }

  let trimmed;
  try {
    trimmed = await sharp(buf).trim({ background: '#ffffff', threshold: 11 }).png().toBuffer({ resolveWithObject: true });
  } catch {
    trimmed = await sharp(buf).png().toBuffer({ resolveWithObject: true });
  }

  const long = Math.max(trimmed.info.width, trimmed.info.height);
  const pad = Math.round(long * 0.135); // ~78% object fill on 1:1 Dewu studio canvas
  const square = await sharp(trimmed.data)
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: '#ffffff' })
    .resize(1200, 1200, { fit: 'contain', background: '#ffffff', kernel: 'lanczos3' })
    .sharpen({ sigma: 0.45, m1: 0.25, m2: 0.7 })
    .webp({ quality: 88, effort: 6, smartSubsample: true })
    .toBuffer();

  fs.writeFileSync(outPath, square);
}

// Tag existing kept items with topics ('tea-brand' or 'artist-ip') where appropriate
const ARTIST_IP_EXISTING = new Set([
  'whitney-9958461210914', 'whitney-9958463144226', 'whitney-10007090888994',
  'whitney-10027734958370', 'whitney-10103268049186', 'whitney-15383520968994',
  'whitney-15383515758882', 'whitney-15383486562594', 'whitney-15326640374050',
  'whitney-15326639554850', 'whitney-15339439718690', 'whitney-15440921100578',
  'london-16044657934714', 'london-15439431532922', 'london-16126244815226',
  'london-16133771690362', 'london-16216495915386', 'london-16216495784314'
]);
const TEA_EXISTING = new Set([
  'heytea-cloisonne-bowl', 'heytea-cloisonne-magnet', 'heytea-cloisonne-clip'
]);

const keptProducts = oldProducts.filter(p => KEEP_IDS.has(p.id)).map(p => {
  const copy = { ...p, caption: '标准白底商品图' };
  delete copy.photoLabel;
  if (TEA_EXISTING.has(p.id)) copy.topic = 'tea-brand';
  else if (ARTIST_IP_EXISTING.has(p.id)) copy.topic = 'artist-ip';
  return copy;
});

const finalProducts = [...NEW_ITEMS.map(x => x.product), ...keptProducts];
const finalSet = new Set(finalProducts.map(p => p.id));

// Process all images into 1200x1200 Dewu white packshots
let done = 0;
for (const item of NEW_ITEMS) {
  const out = path.join(webRoot, item.product.image);
  await toDewuPackshot(item.rawSrc, out, { crop: item.crop, mat: item.mat, alreadyMatted: item.alreadyMatted });
  if (++done % 15 === 0) console.log('Processed', done, '/', finalProducts.length);
}
for (const p of keptProducts) {
  const file = path.join(webRoot, p.image);
  const isGreyStudio = p.id.startsWith('whitney-') || p.id.startsWith('mplus-');
  await toDewuPackshot(file, file, { mat: isGreyStudio });
  if (++done % 15 === 0) console.log('Processed', done, '/', finalProducts.length);
}

// Remove retired product images from web/assets/catalogue so repo stays lean and clean
for (const f of fs.readdirSync(catDir)) {
  if (!f.endsWith('.webp')) continue;
  const id = f.slice(0, -5);
  if (!finalSet.has(id)) fs.unlinkSync(path.join(catDir, f));
}

// Write updated products.js, photo-sizes.js, and photo-tones.js (all 1200x1200 packshots!)
const sizes = {};
const tones = {};
for (const p of finalProducts) {
  sizes[p.id] = [1200, 1200];
  tones[p.id] = 'packshot';
}

fs.writeFileSync(
  path.join(webRoot, 'products.js'),
  "'use strict';\nconst marketUrl = 'https://fxg.jinritemai.com/ffa/bu/NewBusinessCenter/search';\nconst referenceImages = {};\nconst products = " + JSON.stringify(finalProducts, null, 2) + ";\n"
);
fs.writeFileSync(path.join(webRoot, 'photo-sizes.js'), "'use strict';\nconst photoSizes = " + JSON.stringify(sizes, null, 2) + ";\n");
fs.writeFileSync(path.join(webRoot, 'photo-tones.js'), "'use strict';\nconst photoTones = " + JSON.stringify(tones, null, 1) + ";\n");

console.log('Done! Total curated Dewu-standard products:', finalProducts.length);
