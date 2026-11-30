'use strict';

// The first catalogue was collected on one date. Later records carry their own date.
function observationDate(product) {
  return product.observedAt || '2026-11-25';
}

const newXhsPicks = products.filter(product => product.premium);

const catalogueTopics = [
  {id: 'christmas', name: '圣诞特辑', cover: 'wondermood-christmas-calendar',
    description: '从交换礼物出发，看看哪些小物值得一起拆、一起玩'},
  {id: 'spring-festival', name: '春节特辑', cover: 'rossin-fu-sticker',
    description: '把年味带进日常，从剪纸、生肖和团圆茶席挑年礼'},
  {id: '3d-print', name: '3D 打印好物', cover: 'print-planter',
    description: '看看创作者怎样用打印成型，把一个想法变成手边的小物'},
  {id: 'xhs-finds', name: '小红书精选',
    cover: newXhsPicks[0]?.id || 'aircrop-sock-calendar',
    description: '关注设计品牌、颜值和居家用途，收录可查来源的上新与高互动好物'}
];

const catalogueWeeks = [
  {
    start: '2026-11-30', end: '2026-12-06', edited: '2026-11-30',
    coverPicks: ['notes-map-art-stack-cups','xhs-shangbo-glazed-vase','rshop-690d9f90aed1a40015560983','notes-map-morandi-round-vase', ...newXhsPicks.slice(0,2).map(product=>product.id), 'pine-mini-puzzle','print-spinner'],
    description: '这一期挑了小红书设计好物、圣诞交换礼物、春节年礼和 3D 打印物件',
    picks: [
      ...newXhsPicks.map(product => ({id:product.id, topic:'xhs-finds', note:product.idea})),
      ...products.filter(product=>product.topic==='3d-print').map(product=>({id:product.id,topic:'3d-print',note:product.idea})),
      {id:'aircrop-sock-calendar', topic:'xhs-finds', note:'袜子形状的日历可以挂上衣架，换个月份就像换一件衣服。'},
      {id:'felt-cornucopia-calendar', topic:'xhs-finds', note:'毛毡的触感让台历更像一件桌面摆件，适合看软材料怎样支撑翻页。'},
      {id:'red-note-6adc79ea000000002c0240ae', topic:'xhs-finds', note:'把断桥雪景缩进迷你画框，能放在书桌上，也适合做城市伴手礼。'},
      {id: 'wondermood-christmas-calendar', topic: 'christmas', note: '日期像彩球一样挂在树枝上。值得看的是，同一张纸怎样兼顾读日期和节日装饰。'},
      {id: 'rossin-fu-sticker', topic: 'spring-festival', note: '把四个字放在门贴四角，进门时能一眼读出祝福。适合作为异形年画的版式参考。'},
      {id: 'print-planter', topic: '3d-print', note: '内盆、底座和橙色横框分开成型。打样时换一组框架颜色，就能比较两套桌面配色。'},
      {id: 'dtr-highlight-calendar', topic: 'spring-festival', note: '木托与月份卡分开，年后还能把喜欢的插画立在桌上。可参考台历翻完后的第二种用法。'},
      {id: 'print-switch', topic: '3d-print', note: '两枚开关像驾驶舱的按键。可以先用尺寸样检查装饰外框怎样给按压留出空间。'},
      {id: 'print-catprint', topic: '3d-print', note: '同一张宠物照可以用不同色阶打印。适合用毛色和胡须的细节，比较浮雕纪念物的辨识度。'},
      {id: 'pine-mini-puzzle', topic: 'christmas', note: '松树轮廓就是包装线索，拆开后还能一起拼完，适合作为交换礼物的参考。'},
      {id: 'voice-card', topic: 'christmas', note: '把一句祝福录进胶片贺卡，拆礼物时就能听到送礼人的声音。'},
      {id: 'snoopy-fairisle-magnet', topic: 'christmas', note: '费尔岛针织纹样有冬日质感，磁吸和挂扣也给小礼物多留了一种用法。'},
      {id: 'tapi-snow-magnet', topic: 'christmas', note: '雪未来的透明小画框适合作为冬季交换礼物。11 月 30 日复核，小红书整篇新品合集获 1,084 赞、158 收藏，互动由合集中的多款商品共享。'},
      {id: 'magnet', topic: 'christmas', note: '摇一摇，雪片就会从天坛前落下，值得参考它怎样让人参与冬景。'},
      {id: 'jintan-dragon-calendar', topic: 'spring-festival', note: '丁未羊年的物候随龙鳞装书页逐层展开，适合研究生肖年礼的开合手感。'},
      {id: 'red-shop-68afd15c0991b40001c3d5a1', topic: 'spring-festival', note: '三晋礼物将这款书签列作过年伴手礼。11 月 30 日复核时，店铺商品卡显示已售 27 件，统计周期未标注。'},
      {id: 'papercut-earring', topic: 'spring-festival', note: '剪纸花鸟缩小成耳饰，拜年时也能戴。打样时可重点比较远看轮廓与近看细节。'},
      {id: 'print-spinner', topic: '3d-print', note: '按下顶部，足球纹样随球体转动。适合比较不同图案在静止和旋转时的识别度。'},
      {id: 'print-groot', topic: '3d-print', note: '花材从树人头顶长出，种植口也成了造型的一部分。可用不同高度的枝叶试搭桌面比例。'},
      {id: 'heytea-cloisonne-bowl', topic: 'spring-festival', note: '带盖茶碗可以直接放进团圆茶席，适合看传统纹样怎样落到一件常用器物上。'},
      {id: 'shm-lock-bells', topic: 'spring-festival', note: '小锁和铃铛从书脊垂下，适合参考如何把年礼的祝福藏进一件日用品。'}
    ]
  },
  {
    start: '2026-11-23', end: '2026-11-29', edited: '2026-11-25',
    description: '11 月 25 日收录的首批外部选品，涵盖纸品、配饰、潮玩和生活文创',
    picks: products.filter(p => (p.cataloguedAt || '2026-11-25') === '2026-11-25').map(p => ({id: p.id}))
  }
];
