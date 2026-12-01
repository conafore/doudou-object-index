'use strict';

function observationDate(product) {
  return product.observedAt || '2026-11-25';
}

const newXhsPicks = products.filter(product => product.premium);
const holidayGroups = [
  {id: 'christmas', name: '圣诞', description: '桌面装饰、贺卡与交换礼物'},
  {id: 'new-year', name: '元旦', description: '新年日历、周历和跨年小礼'},
  {id: 'lunar-new-year', name: '新春', description: '生肖年礼、福字、窗花与节庆摆件'}
];

const holidayFromCatalogue = {
  'wondermood-christmas-calendar': 'christmas',
  'pine-mini-puzzle': 'christmas',
  'voice-card': 'christmas',
  'magnet': 'christmas',
  'rshop-6ac761e22c3f8b00010baf04': 'christmas',
  'notes-map-morandi-fragrance-box': 'christmas',
  'aircrop-sock-calendar': 'new-year',
  'dtr-highlight-calendar': 'new-year',
  'shaanxi-tang-calendar': 'new-year',
  'vellum-colour-calendar': 'new-year',
  'earth-sleepwalk-calendar': 'new-year',
  'watercolour-wall-calendar': 'new-year',
  'notes-oolinn-monthly-cards': 'new-year',
  'xhs-norhor-fine-art': 'new-year',
  'rshop-65317567e7ebf70001802b30': 'new-year',
  'jintan-dragon-calendar': 'lunar-new-year',
  'rshop-6b0863019e968a0001d1e1a9': 'lunar-new-year',
  'rshop-69df300f85199a000119be72': 'lunar-new-year',
  'red-shop-68afd15c0991b40001c3d5a1': 'lunar-new-year',
  'papercut-earring': 'lunar-new-year',
  'heytea-cloisonne-bowl': 'lunar-new-year',
  'shm-lock-bells': 'lunar-new-year',
  'xhs-palace-gourd-magnet': 'lunar-new-year',
  'notes-nmc-qinglian-bookmark': 'lunar-new-year',
  'notes-nmc-hall-light-magnet': 'lunar-new-year'
};
const printFromCatalogue = new Set(['print-planter','print-switch','print-catprint','print-spinner']);
const editorialXhs = new Set([
  'notes-map-art-stack-cups','notes-map-morandi-round-vase',
  'rshop-690d9f90aed1a40015560983','rshop-6a0ebb57bf25fa00019c3dcc','rshop-6af4851ca5f6d5000124078e',
  'rshop-69ef79206eeaf7000138c570','rshop-695206d7bfa5910001dfd7bf','rshop-69f33ba7273c7d0001225455',
  'notes-hnm-sunbird-bookmark','notes-map-louvre-jewelry-pouch',
  'notes-memex-tuck-card-tn','notes-mocasu-foil-architecture-tote'
]);

const catalogueTopics = [
  {id: 'festive', name: '节庆特辑', cover: 'festive-ink-persimmon-calendar',
    description: '圣诞装饰、跨年小礼和新春年礼'},
  {id: '3d-print', name: '3D 打印好物', cover: 'print-planter',
    description: '从桌面灯具到花器和收纳，浏览有实物参考的打印设计'},
  {id: 'xhs-finds', name: '小红书精选', cover: 'xhs-curated-ocean-window',
    description: '独立设计、居家好物和博物馆文创，点开选品可查看小红书来源'}
];

const editorialNotes = {
  'aircrop-sock-calendar': '袜子形状的日历可以挂上衣架，换个月份就像换一件衣服。',
  'wondermood-christmas-calendar': '日期像彩球一样挂在树枝上。值得看的是，同一张纸怎样兼顾读日期和节日装饰。',
  'print-planter': '内盆、底座和橙色横框分开成型。打样时换一组框架颜色，就能比较两套桌面配色。',
  'dtr-highlight-calendar': '木托与月份卡分开，年后还能把喜欢的插画立在桌上。可参考台历翻完后的第二种用法。',
  'print-switch': '两枚开关像驾驶舱的按键。可以先用尺寸样检查装饰外框怎样给按压留出空间。',
  'print-catprint': '同一张宠物照可以用不同色阶打印。适合用毛色和胡须的细节，比较浮雕纪念物的辨识度。',
  'pine-mini-puzzle': '松树轮廓就是包装线索，拆开后还能一起拼完，适合作为交换礼物的参考。',
  'voice-card': '把一句祝福录进胶片贺卡，拆礼物时就能听到送礼人的声音。',
  'jintan-dragon-calendar': '丁未羊年的物候随龙鳞装书页逐层展开，适合研究生肖年礼的开合手感。',
  'red-shop-68afd15c0991b40001c3d5a1': '三晋礼物将这款书签列作过年伴手礼。11 月 30 日复核时，店铺商品卡显示已售 27 件，统计周期未标注。',
  'papercut-earring': '剪纸花鸟缩小成耳饰，拜年时也能戴。打样时可重点比较远看轮廓与近看细节。',
  'print-spinner': '按下顶部，足球纹样随球体转动。适合比较不同图案在静止和旋转时的识别度。',
  'heytea-cloisonne-bowl': '带盖茶碗可以直接放进团圆茶席，适合看传统纹样怎样落到一件常用器物上。',
  'shm-lock-bells': '小锁和铃铛从书脊垂下，适合参考如何把年礼的祝福藏进一件日用品。',
};

const festivePicks = products.flatMap(product => {
  const holiday = product.holiday || holidayFromCatalogue[product.id];
  return holiday ? [{id: product.id, topic: 'festive', holiday, note: editorialNotes[product.id]}] : [];
});
const printPicks = products
  .filter(product => product.topic==='3d-print' || printFromCatalogue.has(product.id))
  .map(product => ({id: product.id, topic: '3d-print', note: editorialNotes[product.id]}));
const xhsPicks = products
  .filter(product => product.channel==='小红书' && (product.premium || editorialXhs.has(product.id)))
  .map(product => ({id: product.id, topic: 'xhs-finds', note: editorialNotes[product.id]}));

const catalogueWeeks = [
  {
    start: '2026-11-30', end: '2026-12-06', edited: '2026-12-01',
    coverPicks: [
      'london-16176404693370','cooper-4292604592164','london-16176407347578',
      'week-xhs-6af49a9f000000002a03975c','whitney-9958461210914','festive-ink-persimmon-calendar',
      'xhs-curated-ocean-window','print-crackle-vase','dtr-highlight-calendar','print-bird-dispenser-top',
      ...products.filter(product=>product.newThisWeek).map(product=>product.id),
      ...newXhsPicks.map(product => product.id),'pine-mini-puzzle','print-spinner'
    ],
    description: '本周收录设计师周边、博物馆文创、节庆小礼和原创文具。详情保留来源采样与原帖日期。',
    picks: [...festivePicks, ...printPicks, ...xhsPicks]
  },
  {
    start: '2026-11-23', end: '2026-11-29', edited: '2026-11-25',
    description: '11 月 25 日收录的首批外部选品，涵盖纸品、配饰、潮玩和生活文创',
    picks: products.filter(p => (p.cataloguedAt || '2026-11-25') === '2026-11-25').map(p => ({id: p.id}))
  }
];
