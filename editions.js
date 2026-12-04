'use strict';

function observationDate(product) {
  return product.observedAt || '2026-12-01';
}

const byCatalogId = new Map(products.map(p => [p.id, p]));
const keepExisting = ids => ids.filter(id => byCatalogId.has(id));

const holidayGroups = [
  {id: 'christmas', name: '圣诞', description: '节庆挂饰、拼装小礼与交换礼物'},
  {id: 'new-year', name: '元旦', description: '新年台历、设计挂历与跨年桌面物'},
  {id: 'lunar-new-year', name: '新春', description: '非遗器物、刺绣纹样与东方年礼'}
];

const holidayFromCatalogue = {
  'pine-mini-puzzle': 'christmas',
  'cooper-4292604592164': 'christmas',
  'cooper-4292767711268': 'christmas',
  'aircrop-sock-calendar': 'new-year',
  'dtr-highlight-calendar': 'new-year',
  'london-16176407347578': 'new-year',
  'london-16197890408826': 'new-year',
  'papercut-earring': 'lunar-new-year',
  'papercut-pendant': 'lunar-new-year',
  'heytea-cloisonne-bowl': 'lunar-new-year',
  'heytea-cloisonne-magnet': 'lunar-new-year',
  'shm-lock-bells': 'lunar-new-year',
  'notes-nmc-qinglian-bookmark': 'lunar-new-year',
  'notes-nmc-hall-light-magnet': 'lunar-new-year',
  'red-shop-695f2728bd92f500013f1983': 'lunar-new-year',
  'apec-brocade-scarf': 'lunar-new-year'
};

const catalogueTopics = [
  {
    id: 'artist-ip',
    name: '艺术家与潮流 IP',
    cover: 'popmart-skullpanda-monalisa',
    description: '当代艺术家联名、美术馆特展限定与头部潮流 IP 衍生设计'
  },
  {
    id: 'tea-brand',
    name: '茶饮与品牌周边',
    cover: 'heytea-kusama-bobo-cup',
    description: '喜茶联名企划、新茶饮器物、跨界随行杯与高辨识度品牌周边'
  },
  {
    id: 'festive',
    name: '节庆与礼赠',
    cover: 'cooper-4292604592164',
    description: '圣诞挂饰、跨年日历与东方非遗年礼选品'
  },
  {
    id: '3d-print',
    name: '先锋造物',
    cover: 'print-planter',
    description: '结构解构花器、冰裂纹器物与模块化桌面设计'
  }
];

const editorialNotes = {
  'heytea-kusama-bobo-cup': '将现制茶饮包材直接升级为波点雕塑感器物，兼顾高传播度与桌面留存率。',
  'heytea-emoji-ceramic-cup': '哑光素白瓷面配极简粗线表情，适合参考茶咖品牌日常长销周边的克制表达。',
  'heytea-fendi-joy-cup': '高识别度明黄杯身配黑色压纹护套，示范高频饮品耗材的时尚化破圈。',
  'popmart-skullpanda-monalisa': '古典肖像色调与潮玩角色材质结合，适合美术馆与潮流 IP 双向联名参考。',
  'popmart-molly-lamborghini': '透明电镀宇航面罩搭配超跑金属漆面，体现高客单联名潮玩的工艺水准。',
  'vam-bowie-ziggy-tote': '满幅人物肖像配正红撞色织带，无需多余文案即可形成极强背携辨识度。',
  'heytea-cloisonne-bowl': '带盖茶碗将非遗掐丝珐琅纹样落到现代茶席器物上，礼盒感完整。',
  'aircrop-sock-calendar': '袜子造型日历搭配迷你衣架悬挂，让翻页动作变成桌面互动体验。',
  'print-planter': '内盆、底座与撞色横框分件打印组装，方便小批量快速测试多组配色。',
  'dtr-highlight-calendar': '实木底座与插画月份卡分离，年份结束后仍可作为桌面画框留存。',
  'pine-mini-puzzle': '松树外轮廓本身即节日符号，兼顾拆礼仪式感与桌面拼装趣味。',
  'shm-lock-bells': '长命锁与微缩铃铛从书脊垂落，把传统吉庆寓意轻巧融入阅读场景。'
};

const artistIpPicks = products
  .filter(p => p.topic === 'artist-ip')
  .map(p => ({id: p.id, topic: 'artist-ip', note: editorialNotes[p.id]}));

const teaBrandPicks = products
  .filter(p => p.topic === 'tea-brand')
  .map(p => ({id: p.id, topic: 'tea-brand', note: editorialNotes[p.id]}));

const festivePicks = products.flatMap(p => {
  const holiday = p.holiday || holidayFromCatalogue[p.id];
  return holiday ? [{id: p.id, topic: 'festive', holiday, note: editorialNotes[p.id]}] : [];
});

const printPicks = products
  .filter(p => p.topic === '3d-print' || p.id.startsWith('print-'))
  .map(p => ({id: p.id, topic: '3d-print', note: editorialNotes[p.id]}));

const catalogueWeeks = [
  {
    start: '2026-11-30',
    end: '2026-12-06',
    edited: '2026-12-04',
    coverPicks: keepExisting([
      'popmart-hirono-between-places-cup',
      'popmart-nyota-shake-shack-weekly-charms',
      'popmart-monsters-snowy-night-countdown',
      'heytea-kusama-bobo-cup',
      'popmart-skullpanda-monalisa',
      'vam-bowie-ziggy-tote',
      'heytea-emoji-ceramic-cup',
      'whitney-9958461210914',
      'popmart-molly-lamborghini',
      'heytea-cloisonne-bowl',
      'heytea-fendi-joy-cup',
      'london-16044657934714',
      'vam-schiaparelli-tote',
      'vam-morris-bird-charm',
      'popmart-labubu-art-fridge',
      'whitney-10007090888994',
      'cooper-4292604592164',
      'vam-paolozzi-keyring',
      'vam-cherry-charm',
      'vam-morris-merton-mug',
      'london-16176404693370',
      'print-planter'
    ]),
    description: '本周新增潮玩 IP 的器物、织物、餐饮联名与节庆礼赠周边。',
    picks: [...artistIpPicks, ...teaBrandPicks, ...festivePicks, ...printPicks]
  },
  {
    start: '2026-11-23',
    end: '2026-11-29',
    edited: '2026-11-25',
    description: '首批通过准入核验的博物馆衍生品与独立设计白底单品档案',
    picks: products.filter(p => (p.cataloguedAt || '2026-11-25') === '2026-11-25').map(p => ({id: p.id}))
  }
];
