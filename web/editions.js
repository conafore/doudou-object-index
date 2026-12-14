'use strict';

function observationDate(product) {
  return product.observedAt || '2026-12-01';
}

// Keep an archived source out of this edition if a later import gives it an automatic ID.
// A fresh editorial review can explicitly readmit it. This does not change the collector.
const retiredImports = new Set([
  'vam-auto-144079', 'vam-auto-149034', 'vam-auto-159183', 'vam-auto-159185',
  'vam-auto-159187', 'vam-auto-159188', 'vam-auto-159189', 'vam-auto-162145',
  'vam-auto-162233', 'vam-auto-164098', 'vam-auto-167530', 'vam-auto-169326',
  'vam-auto-169340', 'vam-auto-169341', 'vam-auto-169342', 'vam-auto-170172',
  'vam-auto-170175', 'vam-auto-170774', 'vam-auto-170808', 'vam-auto-170914',
  'vam-auto-170953', 'vam-auto-171291', 'vam-auto-171467', 'vam-auto-171531',
  'vam-auto-171532', 'vam-auto-171628', 'vam-auto-171683', 'vam-auto-171698',
  'vam-auto-171700', 'vam-auto-171763', 'vam-auto-171764', 'vam-auto-171765',
  'vam-auto-171776', 'vam-auto-171799', 'vam-auto-171803', 'vam-auto-171815',
  'vam-auto-171832', 'vam-auto-171837', 'vam-auto-171840', 'vam-auto-171842',
  'vam-auto-171844', 'vam-auto-171847', 'vam-auto-171848', 'vam-auto-171849',
  'vam-auto-171850', 'vam-auto-171852', 'vam-auto-171864', 'vam-auto-171865',
  'vam-auto-171875', 'vam-auto-171876', 'vam-auto-171877', 'vam-auto-171878',
  'vam-auto-171900', 'vam-auto-172010', 'vam-auto-172023', 'vam-auto-172026',
  'vam-auto-172029', 'vam-auto-172031', 'vam-auto-172074', 'vam-auto-172112',
  'vam-auto-172123', 'vam-auto-172151', 'vam-auto-172207', 'vam-auto-172208',
  'vam-auto-172920', 'vam-auto-172980', 'vam-auto-172981', 'vam-auto-172982',
  'vam-auto-173598', 'vam-auto-173767', 'vam-auto-84384', 'vam-auto-98926',
  'xhs-auto-697735780000000028023b82', 'xhs-auto-6a8d081d000000002800347c', 'xhs-auto-6ad8511b000000002c0141c6', 'xhs-auto-6aeb3153000000000602d9ee',
  'xhs-auto-6aec8f5b0000000003022e8e', 'xhs-auto-6afd07fa000000002203a459', 'xhs-auto-6affd4060000000018038e80', 'xhs-auto-6b0020d3000000002903ec2b',
  'xhs-auto-6b0584560000000026013001', 'xhs-auto-6b0652040000000026012235', 'xhs-auto-6b16a5990000000004025c5c'
]);
for (let i = products.length - 1; i >= 0; i--) {
  const item = products[i];
  if (retiredImports.has(item.id) && !item.reviewedAt) products.splice(i, 1);
}
const holidayGroups = [
  {id:'christmas', name:'圣诞', description:'松树拼装与逐格打开的倒数礼物'},
  {id:'new-year', name:'元旦', description:'挂起一排月份卡，或给文件夹换一页新日历'},
  {id:'lunar-new-year', name:'新春', description:'打开年礼，看看结构里藏了什么'}
];
const catalogueTopics = [
  {id:'new100', name:'本次上新', cover:'s2design-grin', description:'16 套大厂礼盒和 84 款趣味文创。点开看设计细节、兜兜改编思路和第一版怎么试。'},
  {id:'gifts', name:'大厂礼盒', cover:'tech-nio-g318', description:'从蔚来的山形内托、携程的螺钿画框到大疆的金属箱。看材料怎么选、开盒顺序怎么排、拆完还能留下什么。'},
  {id:'social', name:'海外社媒', cover:'s2jp-festival-fish', description:'从品牌、创作者和用户的帖子里找灵感。详情页列出单品、系列或创作过程的出处，历史互动数据保留原统计日期。'},
  {id:'growth', name:'趋势增长', cover:'cn-crown', description:'按单品或系列查看累计销量与出货量，按品类查看日本电商销售额同比。点开商品可核对时间和原始报告。'},
  {id:'prototype',name:'优先打样',cover:'select-puffer',description:'抽一张纸、拉一下钥匙、合上一本书。先用现成零件试这三个动作。'},
  {id:'museum',name:'文博巧思',cover:'cn-zaojing',description:'从凤冠和藻井到博物馆周边，看看设计师怎么把馆藏细节变成日常用品。'},
  {id:'travel',name:'收纳与出行',cover:'jp-baum',description:'行李分隔、颈枕收纳、车票抽拉，让出行少一点手忙脚乱。'},
  {id:'maker',name:'手作与光影',cover:'paper-tune',description:'给纸带打孔、让阳光在房间里转动，亲手试一次才知道怎么玩。'},
  {id:'daily-play',name:'居家妙用',cover:'select-rabbit',description:'擦手、洗碗、回家挂钥匙，日常用品也有角色动作。'},
  {id:'paper-play',name:'纸品与桌面',cover:'select-sprout',description:'夹书、翻月和撕便签，让用过的痕迹成为设计的一部分。'},
  {id:'transform',name:'拆合与变形',cover:'select-ammonite',description:'折叠、拆开、翻转、重新拼合，一件小物有两种样子。'},
  {id:'artist-ip',name:'角色与周边',cover:'select-ufo-cat',description:'把角色放在拉链头、提手和开口，让使用动作补全故事。'},
  {id:'tea-brand',name:'餐饮灵感',cover:'select-manatea',description:'杯沿、勺柄和糖纸，都是可以利用的结构。'},
  {id:'festive',name:'节庆与礼赠',cover:'aircrop-sock-calendar',description:'用拼装、翻页和逐日拆礼，留下参与节庆的乐趣。'},
  {id:'3d-print',name:'先锋造物',cover:'print-track',description:'从储水内盆到滚珠轨道，观察小批量试制能验证什么。'}
];
const weeksByStart = new Map();
for (const p of products) {
  const added = p.cataloguedAt || observationDate(p);
  const monday = new Date(added+'T00:00:00Z');
  monday.setUTCDate(monday.getUTCDate() - (monday.getUTCDay()+6)%7);
  const start = monday.toISOString().slice(0,10);
  monday.setUTCDate(monday.getUTCDate()+6);
  if (!weeksByStart.has(start)) weeksByStart.set(start,{
    start, end:monday.toISOString().slice(0,10), edited:added, coverPicks:[], picks:[],
    description:start==='2026-12-14' ? '杯底留下水印笑脸，月饼内托变成山景展台。点开商品看兜兜怎么改、首样怎么试。' : '按首次收录日期查看本期保留的选品'
  });
  const week=weeksByStart.get(start);
  if (added>week.edited) week.edited=added;
  week.coverPicks.push(p.id);
  week.picks.push({id:p.id, topic:p.topic});
  if (p.topic!=='museum' && ['shm-totem-bookmark','mplus-69045b4329cf2f','vam-butterfly-wings-enamel-pin-badge-171','vam-schiaparelli-tote','vam-morris-bird-charm'].includes(p.id)) week.picks.push({id:p.id,topic:'museum'});
  if (p.batch==='studio-100') week.picks.push({id:p.id,topic:'new100'});
  if (p.social) week.picks.push({id:p.id,topic:'social',scope:p.social.network.toLowerCase()});
  if (p.growth) week.picks.push({id:p.id,topic:'growth',scope:p.growth.scope});
  if (p.tags.includes('优先打样')) week.picks.push({id:p.id,topic:'prototype'});
  if (p.holiday) week.picks.push({id:p.id,topic:'festive',holiday:p.holiday});
}
const catalogueWeeks = [...weeksByStart.values()].sort((a,b)=>b.start.localeCompare(a.start));
