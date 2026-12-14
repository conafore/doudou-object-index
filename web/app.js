'use strict';
const $ = (selector) => document.querySelector(selector);
const icon = (name) => '<svg class="ic" aria-hidden="true"><use href="#i-'+name+'"/></svg>';
const escapeText = (v) => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
const dbKey = 'doudou.object-lab.selections.v1';
const state = {category:'全部品类',channel:'全部',kind:'全部',period:'全部',query:'',modal:null};
const byId = new Map(products.map(p => [p.id,p]));
function shuffle(items) {
 const order = items.slice();
 for(let end=order.length-1;end>0;end--){
  const index = Math.floor(Math.random()*(end+1));
  [order[end],order[index]] = [order[index],order[end]];
 }
 return order;
}
const featuredIds = new Set(products.filter(p=>p.premium).map(p=>p.id));
function alternateProducts(items) {
 const priority = items.filter(p => featuredIds.has(p.id));
 const rest = items.filter(p => !featuredIds.has(p.id));
 const remaining = shuffle(rest).map(product => ({product, family: product.family || product.category}));
 const mixed = priority.map(product => ({product, family:product.family || product.category}));
 while (remaining.length) {
  const recent = mixed.slice(-5);
  const windowLen = Math.min(remaining.length, 18);
  const score = entry => recent.reduce((penalty, previous, index) => penalty + (previous.family===entry.family ? index+3 : 0)
     + (previous.product.category===entry.product.category ? 1 : 0)
     + (entry.product.merchant && previous.product.merchant===entry.product.merchant ? index+3 : 0), 0);
  let best = 0;
  for (let i=1; i<windowLen; i++) if (score(remaining[i]) < score(remaining[best])) best=i;
  mixed.push(remaining.splice(best,1)[0]);
 }
 return mixed.map(entry=>entry.product);
}
const catalogOrder = alternateProducts(products);
const categories = ['全部品类',...new Set(products.map(p => p.category))];
const editionMap = new Map(catalogueWeeks.map(week => [week.start, week]));
const latestEdition = catalogueWeeks[0];
const coverIds = new Set(latestEdition.coverPicks);
const editionIds = new Set(latestEdition.picks.map(pick=>pick.id));
const posterPicks = [...Array.from(coverIds, id=>byId.get(id)).filter(Boolean),
 ...catalogOrder.filter(product=>editionIds.has(product.id) && !coverIds.has(product.id))];
const setPosterItems = createCataloguePoster();
const topicMap = new Map(catalogueTopics.map(topic => [topic.id, {...topic, picks: new Map()}]));
const holidayMap = new Map(holidayGroups.map(holiday => [holiday.id, holiday]));
const oldCollectionRoutes = new Map([
 ['trends','topic/growth'], ['trends-title','topic/growth'],
 ['topic/christmas','topic/festive/christmas'],
 ['topic/spring-festival','topic/festive/lunar-new-year']
]);
for (const week of catalogueWeeks) {
 for (const pick of week.picks) {
  const topic = topicMap.get(pick.topic);
  if (topic && !topic.picks.has(pick.id)) topic.picks.set(pick.id, pick);
 }
}
let collection = {key: 'catalog', items: catalogOrder};
const shortDate = date => date.slice(5).replace('-', '.');
const weekRange = week => shortDate(week.start)+' – '+shortDate(week.end);
function editionIndex() {
 $('#all-link').innerHTML='全库<small>'+products.length+' 款</small>';
 $('#topic-links').innerHTML = [...topicMap.values()].map(topic => {
 const cover = byId.get(topic.cover) || byId.get(topic.picks.keys().next().value);
  return '<a class="topic-link" href="#topic/'+topic.id+'">'+(cover?'<img src="'+cover.image+'" width="56" height="56" alt="">':'')+
   '<span>'+topic.name+'<small>'+topic.picks.size+' 款</small></span></a>';
 }).join('')+'<a class="topic-link topic-award-link" href="#design360"><img src="'+awardWorks[0].image+'" width="56" height="56" alt=""><span>Design 360°<small>文创设计特辑</small></span></a>';
 const socialPicks = [...topicMap.get('social').picks.values()];
 $('#social-links').innerHTML = ['全部','Instagram','X','YouTube','Vimeo','Behance'].map(name => {
  const scope=name==='全部'?'':name.toLowerCase();
  const n=socialPicks.filter(p=>!scope || p.scope===scope).length;
  return n ? '<a href="#topic/social'+(scope?'/'+scope:'')+'">'+name+'<small>'+n+'</small></a>' : '';
 }).join('');
 const growth = [...topicMap.get('growth').picks.values()];
 $('#growth-links').innerHTML = [['','全部'],['series','累计披露'],['category','品类同比']].map(([scope,label]) => {
  const n = growth.filter(p=>!scope || p.scope===scope).length;
  return n ? '<a href="#topic/growth'+(scope?'/'+scope:'')+'">'+label+'<small>'+n+'</small></a>' : '';
 }).join('');
 const time = $('#edition-updated');
 time.dateTime = latestEdition.edited;
 time.textContent = latestEdition.edited.replaceAll('-', '.');
 const festive = topicMap.get('festive');
 const holidayCounts = new Map(holidayGroups.map(holiday => [holiday.id, 0]));
 for (const pick of festive.picks.values()) holidayCounts.set(pick.holiday, (holidayCounts.get(pick.holiday) || 0) + 1);
 $('#holiday-links').innerHTML = [
  ['全部节庆', '#topic/festive', festive.picks.size],
  ...holidayGroups.filter(holiday=>holidayCounts.get(holiday.id)>0).map(holiday => [holiday.name, '#topic/festive/'+holiday.id, holidayCounts.get(holiday.id)])
 ].map(([label,href,count]) => '<a href="'+href+'">'+label+'<small>'+count+'</small></a>').join('');
}
function syncEditionIndex() {
 const today = new Intl.DateTimeFormat('sv-SE', {timeZone:'Asia/Shanghai'}).format(new Date());
 const label = latestEdition.start<=today && today<=latestEdition.end ? '本周新增' : '最新一期';
 const link = $('#week-link');
 link.href = '#week/'+latestEdition.start;
 link.textContent = label;
 $('#edition-label').textContent = weekRange(latestEdition);
 for (const anchor of document.querySelectorAll('.edition-strip a')) {
  if (anchor.hash.slice(1)===(collection.topicKey || collection.key)) anchor.setAttribute('aria-current','true');
  else anchor.removeAttribute('aria-current');
 }
 const context = $('#collection-context');
 context.hidden = collection.key==='catalog';
 const viewingGrowth = collection.topicKey==='topic/growth';
 const growthLink=$('#growth-link');
 growthLink.href = viewingGrowth ? '#catalog' : '#topic/growth';
 if (viewingGrowth) growthLink.setAttribute('aria-current','true');
 else growthLink.removeAttribute('aria-current');
 growthLink.title = viewingGrowth ? '返回全库' : '查看趋势增长';
 growthLink.setAttribute('aria-label', viewingGrowth ? '退出趋势增长，查看全库' : '查看趋势增长');
 const socialLinks=$('#social-links');
 socialLinks.hidden=collection.topicKey!=='topic/social';
 for (const link of socialLinks.children) {
  if(link.hash.slice(1)===collection.key) link.setAttribute('aria-current','true');
  else link.removeAttribute('aria-current');
 }
 $('#growth-links').hidden=!viewingGrowth;
 for (const link of $('#growth-links').children) {
  if(link.hash.slice(1)===collection.key) link.setAttribute('aria-current','true');
  else link.removeAttribute('aria-current');
 }
 const holidayLinks = $('#holiday-links');
 holidayLinks.hidden = collection.topicKey!=='topic/festive';
 for (const anchor of holidayLinks.querySelectorAll('a')) {
  if (anchor.hash.slice(1)===collection.key) anchor.setAttribute('aria-current','true');
  else anchor.removeAttribute('aria-current');
 }
 if (!context.hidden) {
  $('#collection-title').textContent = collection.title+' · '+collection.items.length+' 款';
  $('#collection-description').textContent = collection.description;
 }
}
let collectionTransition;
let navigationSerial = 0;
function applyCollectionRoute(animate = false) {
 const requestedKey = location.hash.slice(1) || 'catalog';
 const key = oldCollectionRoutes.get(requestedKey) || requestedKey;
 if (key!==requestedKey) history.replaceState(history.state,'','#'+key);
 if (key.startsWith('studio') || ['gallery','cover-title','trends','trends-title','design360','design360-title'].includes(key)) return;
 const [kind, identifier, subcategory] = key.split('/');
 const week = kind==='week' && editionMap.get(identifier);
 const topic = kind==='topic' && topicMap.get(identifier);
 const topicKey = topic ? 'topic/'+topic.id : null;
 const holiday = topic?.id==='festive' && [...topic.picks.values()].some(p=>p.holiday===subcategory) ? holidayMap.get(subcategory) : null;
 const growthScope = topic?.id==='growth' && ['series','category'].includes(subcategory) && [...topic.picks.values()].some(pick=>pick.scope===subcategory) ? subcategory : '';
 const socialScope = topic?.id==='social' && subcategory && [...topic.picks.values()].some(pick=>pick.scope===subcategory) ? subcategory : '';
 const scope = socialScope || growthScope;
 const targetKey = scope ? topicKey+'/'+scope : week ? 'week/'+week.start : holiday ? topicKey+'/'+holiday.id : topicKey || 'catalog';
 if (targetKey===collection.key && targetKey!=='catalog') return;
 const target = week || topic;
 const picks = topic && [...topic.picks.values()].filter(pick=>(!holiday || pick.holiday===holiday.id) && (!scope || pick.scope===scope));
 const pickIds = picks ? new Set(picks.map(pick=>pick.id)) : null;
 const next = target ? {
  key:targetKey, topicKey, items:catalogOrder.filter(product=>{
   const date=product.cataloguedAt || observationDate(product);
   return week ? date>=week.start && date<=week.end : pickIds.has(product.id);
  }),
  title:week ? weekRange(week)+' 周选' : holiday?.name || topic.name,
  description:holiday?.description || target.description
 } : {key:'catalog', items:catalogOrder};
 if(topic?.id==='growth') {
  next.items.sort((a,b) => {
   const x=a.growth,y=b.growth;
   if(x.scope!==y.scope) return x.scope==='series' ? -1 : 1;
   return y.period.localeCompare(x.period, 'zh', {numeric:true}) || (x.scope==='category' ? parseFloat(y.value)-parseFloat(x.value) : 0);
  });
  if(growthScope==='series') next.description='按披露时间列出单款或系列的累计销量与出货量。各次披露为已跨过的数量门槛。';
  if(growthScope==='category') next.description='Nint 对日本主要电商平台细分品类销售额的同比估算。每款是该品类的设计参考，单款销量未披露。';
 }
 const list = $('#cards');
 const serial = ++navigationSerial;
 collectionTransition?.cancel();
 if (targetKey!==collection.key) setPosterItems(target ? next.items : posterPicks);
 collection=next;
 fullReset();
 syncEditionIndex();
 const draw = () => {
  if (serial!==navigationSerial) return;
  render();
  if ((topic?.id==='growth' || topic?.id==='social') && animate && $('#collection-context').getBoundingClientRect().top<56)
    $('#collection-context').scrollIntoView({behavior:motion?'smooth':'instant',block:'start'});
  if (animate && motion && !list.hidden) {
   collectionTransition = list.animate([{opacity:.1},{opacity:1}], {duration:160,easing:'ease-out'});
  }
 };
 if (animate && motion && !list.hidden) {
  collectionTransition = list.animate([{opacity:1},{opacity:.1}], {duration:85,easing:'ease-in',fill:'forwards'});
  collectionTransition.onfinish = () => { collectionTransition.cancel(); draw() };
 } else draw();
}
let saved = {}, focusBack = null, toastTimer, dismissTimer, filterTimer, searchTimer, lastModal = null;
function readSaved(){
 try {const o=JSON.parse(localStorage.getItem(dbKey)||'{}');if(!o||typeof o!=='object'||Array.isArray(o))return {};
  return Object.fromEntries(Object.entries(o).filter(([id,note])=>byId.has(id)&&typeof note==='string'));
 }catch{return {}}
}
saved=readSaved();
function notify(text){const toast=$('#toast');toast.textContent=text;toast.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('visible'),1550)}
function persist(){
 try {
  const prior=JSON.parse(localStorage.getItem(dbKey)||'{}');
  // Hiding a retired item from this edition must not erase someone's earlier notes on it.
  const retired=Object.entries(prior||{}).filter(([id,note])=>!byId.has(id)&&typeof note==='string');
  localStorage.setItem(dbKey,JSON.stringify({...Object.fromEntries(retired),...saved}));
  return true;
 }catch{notify('浏览器暂时无法保存，选品仅在本次打开期间保留');return false}
}

const isSaved = id => Object.hasOwn(saved,id);
function toggleSave(id){
 const exists=isSaved(id);if(exists)delete saved[id];else saved[id]='';
 const stored=persist();updateSavedControls();
 if(state.modal==='folder')fillFolder();else if(state.modal===id)fillProduct(id);
 if(stored)notify(exists?'已移出选品夹':'已加入选品夹');
}
function updateSavedControls(){
 $('#folder-count').textContent=Object.keys(saved).length;
 document.querySelectorAll('[data-save]').forEach(b=>{const id=b.dataset.save, on=isSaved(id);b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',(on?'移出选品夹 · ':'加入选品夹 · ')+byId.get(id).name);b.title=b.getAttribute('aria-label')});
}
const normalize = value => value.toLowerCase().replace(/\s+/g,'');
const searchTerms = new Map(products.map(product=>[
 product.id, normalize([product.name,product.growth?.label||'',product.growth?.scope==='series'?'累计披露':product.growth?'品类同比':'',product.keywords||'',product.idea,product.merchant||'',product.category,product.channel,product.kind,...product.tags,
  ...[...topicMap.values()].filter(topic=>topic.picks.has(product.id)).map(topic=>topic.name),
  holidayMap.get(topicMap.get('festive').picks.get(product.id)?.holiday)?.name || ''].join(' '))
]));
function filteredProducts() {
 const query=normalize(state.query);
 const period=editionMap.get(state.period);
 return collection.items.filter(product=>{
  const added=product.cataloguedAt||observationDate(product);
  return (!period || (added>=period.start && added<=period.end)) &&
   (state.channel==='全部' || product.channel===state.channel) &&
   (state.kind==='全部' || product.kind===state.kind) &&
   (!query || searchTerms.get(product.id).includes(query));
 });
}

const sidebar = $('#category-sidebar');
const categoryToggle = $('#category-toggle');
const compactSidebar = matchMedia('(max-width: 800px)');
const sidebarStorage = 'doudou.object-lab.sidebar';
let sidebarPreference;
try { sidebarPreference=localStorage.getItem(sidebarStorage) } catch {}
function updateSidebar(open) {
 sidebar.hidden=!open;
 $('#catalog-layout').classList.toggle('with-sidebar',open);
 categoryToggle.setAttribute('aria-expanded',String(open));
 categoryToggle.title=open?'收起产品类别':'展开产品类别';
}
function toggleSidebar(open) {
 sidebarPreference=open?'open':'closed';
 try { localStorage.setItem(sidebarStorage,sidebarPreference) } catch {}
 updateSidebar(open);
}
const restoreSidebar = () => updateSidebar(sidebarPreference ? sidebarPreference==='open' : !compactSidebar.matches);
compactSidebar.addEventListener('change',restoreSidebar);
categoryToggle.addEventListener('click',()=>toggleSidebar(sidebar.hidden));
$('#category-hide').addEventListener('click',()=>{toggleSidebar(false);categoryToggle.focus()});
restoreSidebar();

const photoLabels = {
 'wondermood-christmas-calendar':'笔记封面原图',
 'dy-4a4d45e13e':'AI 修整白底图',
 'muji-m5-organizer':'AI 修整白底图',
 'shuhui-pattern-pad':'AI 修整白底图',
 'jintan-dragon-calendar':'AI 装帧示意',
 'shaanxi-tang-calendar':'封面局部'
};
function photoLabel(p) { return p.photoLabel || photoLabels[p.id] || (p.caption.includes('AI') ? 'AI 研发概念图' : '商品白底图'); }
function card(product) {
 const {id,image} = product;
 const [name,channel,category,metric,value] = ['name','channel','category','metric','value'].map(key=>escapeText(product[key]));
 const label = escapeText(photoLabel(product));
 const [width,height] = photoSizes[id];
 const aspectRatio = width / height;
 const frameRatio = Math.max(.72,Math.min(2.08,aspectRatio));
 const wide = aspectRatio >= 1.55 && !product.singleColumn;
 const tone = typeof photoTones !== 'undefined' && photoTones[id] === 'scene' ? ' is-scene' : ' is-packshot';
 return `<article class="card${wide?' card-wide':''}" data-id="${id}">
   <button class="card-main" data-product="${id}" aria-label="查看${name}的选品详情">
     <span class="picture${tone}" style="--photo-frame:${frameRatio.toFixed(3)}"><img class="packshot" width="${width}" height="${height}" src="${image}" alt="${name}" loading="lazy" decoding="async"></span>
     <span class="card-text">
       <span class="card-name">${name}</span>
       <span class="card-type">${category}<span aria-hidden="true">·</span>${product.growth && collection.topicKey==='topic/growth' ? escapeText(product.growth.period.replace(/ 年 /, '.').split(' 月')[0]) : channel}</span>
       ${product.growth ? '<span class="metric growth-metric">'+escapeText(product.growth.caption)+' <strong>'+escapeText(product.growth.value)+'</strong></span>' : '<span class="metric">'+metric+' <strong>'+value+'</strong></span>'}
     </span>
   </button>
   <button class="save-icon" data-save="${id}" type="button">${icon('bookmark')}</button>
 </article>`;
}
function render(){
 const matches=filteredProducts();
 const allCategories=state.category==='全部品类';
 const list=allCategories ? matches : matches.filter(product=>product.category===state.category);
 const counts=new Map();
 for(const product of matches) counts.set(product.category,(counts.get(product.category)||0)+1);
 $('#categories').innerHTML=categories.map(name => {
   const all=name==='全部品类';
   const count=all?matches.length:(counts.get(name)||0);
   return '<button class="chip" type="button" data-category="'+escapeText(name)+'" aria-pressed="'+(name===state.category)+'">'+
    '<span>'+escapeText(all?'全部类别':name)+'</span><span class="category-count">'+count+'</span></button>';
 }).join('');
 const period=editionMap.get(state.period);
 $('#result-count').textContent=(collection.key==='catalog' && list.length===products.length ? '全库 ' : '')+list.length+' 款'+(period?' · '+weekRange(period):'')+
  (!allCategories ? ' · '+state.category : '');
 $('#cards').innerHTML=list.length?list.map(card).join(''):'<div class="empty"><div><strong>没有匹配的选品</strong><p>换个关键词，或清空筛选再试试</p><button data-action="reset">清空筛选</button></div></div>';
 refreshGallery();
 $('.filter-on').hidden=state.channel==='全部'&&state.kind==='全部'&&state.period==='全部';
 updateSavedControls();
}
function changeList(update,focusSelector){
 update();
 render();
 if(focusSelector)document.querySelector(focusSelector)?.focus({preventScroll:true});
}
function filterContent(){
 const group=(key,label,opts)=>'<fieldset><legend>'+label+'</legend><div class="options">'+opts.map(option=>{
   const value=typeof option==='string'?option:option.value;
   const caption=typeof option==='string'?option:option.label;
   return '<button type="button" data-filter="'+key+'" data-value="'+escapeText(value)+'" aria-pressed="'+(state[key]===value)+'">'+escapeText(caption)+'</button>';
 }).join('')+'</div></fieldset>';
 const periods=[{value:'全部',label:'全部时间'},...catalogueWeeks.map(week=>({value:week.start,label:weekRange(week)}))];
 $('#filter-panel').innerHTML=group('period','收录时间',periods)+group('channel','平台来源',['全部',...new Set(products.map(p=>p.channel))])+
  group('kind','信号类型',['全部',...new Set(products.map(p=>p.kind))])+
  '<button type="button" class="clear" data-action="filter-reset">重置筛选</button>';
}
function openFilter(){
 clearTimeout(filterTimer);const el=$('#filter-panel');el.classList.remove('out');el.hidden=false;filterContent();$('#filter-button').setAttribute('aria-expanded','true');el.querySelector('button')?.focus({preventScroll:true});
}
function closeFilter(focus=false){
 const el=$('#filter-panel');if(el.hidden)return;clearTimeout(filterTimer);$('#filter-button').setAttribute('aria-expanded','false');el.classList.add('out');filterTimer=setTimeout(()=>{el.hidden=true;el.classList.remove('out')},motion?100:0);if(focus)$('#filter-button').focus();
}
function head(title,productHeader=false){
 const label=productHeader ? '<span>'+escapeText(title)+'</span>' : '<h2 id="dialog-title">'+escapeText(title)+'</h2>';
 return '<div class="dialog-head">'+label+'<button class="close-icon" data-action="close" type="button" aria-label="关闭">'+icon('x')+'</button></div>';
}
function growthDetail(g) {
 if(!g) return '';
 const sources=g.sources.map(([name,url])=>'<a target="_blank" rel="noopener noreferrer" href="'+escapeText(url)+'">'+escapeText(name)+' ↗</a>').join('');
 return '<section class="growth-proof"><h3>'+escapeText(g.label)+'</h3>'+
  '<div class="growth-values"><b>'+escapeText(g.value)+'</b><span>'+escapeText(g.period)+'</span></div>'+
  '<p>'+escapeText(g.explain)+'</p><div class="growth-references">'+sources+'</div></section>';
}
function socialDetail(s) {
 if(!s) return '';
 const link=(url,label)=>'<a target="_blank" rel="noopener noreferrer" href="'+escapeText(url)+'">'+escapeText(label)+' ↗</a>';
 const action=['YouTube','Vimeo'].includes(s.network)?'观看视频':s.network==='Behance'?'查看项目':'查看帖子';
 return '<section class="social-source"><h3>'+escapeText(s.network)+'</h3><p>'+escapeText(s.note)+'</p><div>'+
  link(s.url,action)+(s.proof?link(s.proof,'核对引用页'):'')+'</div></section>';
}
function fillProduct(id){
 const p=byId.get(id),on=isSaved(id);const ref=p.originalImage || referenceImages[id];
 const issue = catalogueWeeks.find(week => week.picks.some(pick => pick.id===id && pick.note));
 const pick = issue?.picks.find(pick => pick.id===id && pick.note);
 const editorialNote = p.reviewedAt ? '' : pick ? '<dt>'+shortDate(issue.edited)+' 选编 · '+(topicMap.get(pick.topic)?.name || '本周新增')+'</dt><dd>'+escapeText(pick.note)+'</dd>' : '';
 const name=escapeText(p.name), label=escapeText(photoLabel(p));
 const proof=p.proofUrl?'<a class="source-link" href="'+escapeText(p.proofUrl)+'" target="_blank" rel="noopener noreferrer">核对品牌公告</a>':'';
 const thinking=p.reviewedAt ? '<dt>选品理由</dt><dd>'+escapeText(p.selectionReason)+'</dd><dt>兜兜打样提案</dt><dd>'+escapeText(p.adaptation)+'</dd>' : '<dt>选品理由</dt><dd>'+escapeText(p.idea)+'</dd>';
 const photos='<span class="photo-caption">'+label+'</span>'+(ref?'<a class="original-download" href="'+ref+'" download="'+name+'－来源原图.webp">下载来源原图</a>':'');
 $('#dialog-content').innerHTML=head([p.channel,p.kind,p.status].filter(Boolean).join(' · '),true)+'<div class="detail-grid"><div class="detail-media"><img src="'+p.image+'" alt="'+name+'，'+label+'">'+photos+'</div><div class="detail-copy"><h2 id="dialog-title">'+name+'</h2><div class="p-tags">'+p.tags.map(tag=>'<span>'+escapeText(tag)+'</span>').join('')+'</div>'+growthDetail(p.growth)+'<div class="evidence"><span class="e-label">'+escapeText(p.metric)+'</span><strong>'+escapeText(p.value)+'</strong><p>'+escapeText(p.evidence)+'</p><small>来源采样 · '+observationDate(p)+'</small>'+proof+'</div>'+socialDetail(p.social)+'<dl>'+editorialNote+thinking+'<dt>第一版怎么试</dt><dd>'+escapeText(p.sample)+'</dd></dl>'+
 (p.sourceLocator?'<details class="source-guide"><summary>平台复核路径</summary><p>'+escapeText(p.sourceLocator)+'</p>'+(p.corroborationUrl?'<a class="source-link" href="'+escapeText(p.corroborationUrl)+'" target="_blank" rel="noopener noreferrer">查看作者作品页</a>':'')+'</details>':'')+
 (on?'<label class="note-label">我的打样笔记<textarea id="sample-note" placeholder="记录材质、尺寸或下次要试的做法" maxlength="2000">'+escapeText(saved[id])+'</textarea></label>':'')+
 '<div class="detail-actions"><button class="dark-btn" data-save="'+id+'" aria-pressed="'+on+'">'+icon(on?'check':'bookmark')+(on?'已加入选品夹':'加入选品夹')+'</button><a class="studio-detail-link" href="#studio/'+id+'">去工坊试样</a><a class="source-link" href="'+escapeText(p.url)+'" target="_blank" rel="noopener noreferrer" title="'+escapeText(p.source)+'">查看原始来源</a></div></div></div>';
 updateSavedControls();
}
function fillFolder(){
 const ids=Object.keys(saved);$('#dialog-content').innerHTML=head('我的选品夹')+'<div class="panel-pad">'+(ids.length?'<p class="folder-intro">已选 '+ids.length+' 款 · 选品和打样笔记保存在当前浏览器</p>'+ids.map(id=>{const p=byId.get(id);return '<div class="saved-row"><button class="saved-open" data-product="'+id+'"><img src="'+p.image+'" alt=""><span><span class="saved-name">'+p.name+'</span><span class="saved-meta">'+p.category+' · '+(saved[id]?'已有打样笔记':p.tags[0])+'</span></span></button><a class="studio-folder-link" href="#studio/'+id+'" aria-label="用'+p.name+'试样">试样</a><button class="close-icon" data-save="'+id+'" aria-label="移出选品夹 · '+p.name+'">'+icon('x')+'</button></div>'}).join('')+'<div class="folder-footer"><button class="dark-btn" data-action="export">'+icon('download')+'导出选品清单</button></div>':'<div class="empty folder-empty"><div>'+icon('bookmark')+'<p><strong>选品夹还是空的</strong></p><p>点商品图右上角的书签，把想打样的品留在这里</p><button data-action="browse">去选品</button></div></div>')+'</div>';
}
function fillSources(){
 $('#dialog-content').innerHTML=head('采集与溯源说明')+'<div class="panel-pad"><section class="source-block"><h3>实物与信号</h3><p>点开商品可查看原帖或品牌详情。趋势增长标注了系列累计里程碑或品类同比估算，分开列出披露时间与统计范围。历史商品沿用原采样日，新一轮复审保留原始口径。</p></section><section class="source-block"><h3>怎样读热度</h3><p>整帖点赞、平台收藏、认证评价、品牌畅销标识和系列出货量各有统计范围，不能当作单品实际销量。标明已售的商品卡也可能包含多个款式。</p></section><section class="source-block"><h3>从案例到打样</h3><p>参考图展示原作。「兜兜打样提案」和「第一版怎么试」是设计建议，仍需制作样品验证。</p></section></div>';
}
function fillStandards(){
 $('#dialog-content').innerHTML=head('选品准入标准')+'<div class="panel-pad"><section class="source-block"><h3>01 · 先看使用动作</h3><p>抽纸像喷水、合上书长出叶子。造型要能解释用法，或让一个熟悉的动作变得出人意料。普通贴图、同款换色和相似结构从严取舍。</p></section><section class="source-block"><h3>02 · 能做出自己的版本</h3><p>每件优品都要能说出兜兜怎样参与使用，第一版用什么做、先测哪一步。只借鉴结构和交互，图形与故事重新设计。</p></section><section class="source-block"><h3>03 · 看得清，查得到</h3><p>核对同一原帖或商品页的实物、原图与出处。优先清晰白底图，展示动作时保留干净的原场景。纯动画概念、模糊截图或来源不匹配的款式暂缓入选。</p></section><section class="source-block"><h3>04 · 分清市场信号</h3><p>分别标记商品销售、品牌披露、收藏和整帖互动。有独特玩法但缺少销量依据的产品，只按结构参考判断。</p></section></div>';
}
function showModal(target,origin){
 const el=$('#dialog');const wasOpen=el.open;
 clearTimeout(dismissTimer);el.classList.remove('leaving');if(!wasOpen){focusBack=origin||document.activeElement;lastModal=null}else if(state.modal==='folder'&&byId.has(target)){lastModal='folder'}
 state.modal=target;el.classList.toggle('compact',!byId.has(target));
 if(target==='folder')fillFolder();else if(target==='sources')fillSources();else if(target==='standards')fillStandards();else fillProduct(target);
 if(!wasOpen){el.showModal();document.body.classList.add('lock')}el.scrollTop=0;
 const close=el.querySelector('[data-action=close]');close?.focus({preventScroll:true});

}
let photoTransition = null;
function movePhoto(from, change, findDestination) {
 if (!from || !document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches || photoTransition) {
  change();
  return;
 }
 const root = document.documentElement;
 root.classList.add('photo-morph');
 from.style.viewTransitionName = 'detail-photo';
 let destination;
 const transition = document.startViewTransition(() => {
  from.style.removeProperty('view-transition-name');
  change();
  destination = findDestination();
  if (destination) destination.style.viewTransitionName = 'detail-photo';
 });
 photoTransition = transition;
 transition.finished.finally(() => {
  destination?.style.removeProperty('view-transition-name');
  from.style.removeProperty('view-transition-name');
  root.classList.remove('photo-morph');
  photoTransition = null;
 });
}
function dismiss(force=false){
 const el=$('#dialog');if(!el.open||el.classList.contains('leaving'))return;
 if(lastModal==='folder'&&!force){lastModal=null;showModal('folder');return}
 function finish(){
  el.close();state.modal=null;lastModal=null;el.classList.remove('leaving');document.body.classList.remove('lock');
  if(focusBack?.isConnected)focusBack.focus({preventScroll:true});else $('#folder-open').focus({preventScroll:true});
 }
 if(focusBack?.matches('[data-cover-id],.card-main,.poster-object,.trend-photo') && $('.detail-media img')?.src === focusBack.querySelector('img')?.src){
  movePhoto($('.detail-media img'), finish, () => focusBack.querySelector('img'));
 }else{
  el.classList.add('leaving');dismissTimer=setTimeout(finish,motion?110:0);
 }
}
function exportList(){
 const rows=[['品名','品类','来源','观察日期','指标','数值','统计口径','打样建议','我的笔记','来源链接'],...Object.keys(saved).map(id=>{const p=byId.get(id);return [p.name,p.category,p.source,observationDate(p),p.metric,p.value,p.evidence,p.sample,saved[id],p.url]})];
 const safeCell=v=>'"'+(/^[=+@\-\t\r]/.test(String(v))?"'":'')+String(v).replace(/"/g,'""')+'"';
 const blob=new Blob(['\ufeff'+rows.map(r=>r.map(safeCell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8;'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='兜兜选品清单.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)
}
function fullReset(){state.category='全部品类';state.channel=state.kind=state.period='全部';state.query='';$('#search').value=''}
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');if(!e.target.closest('.filter-wrap')&&!$('#filter-panel').hidden)closeFilter();
 if(!b){if(e.target===$('#dialog')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss(true)}return}
 if(b.matches('a[href="#catalog"],a[href="#top"],.poster-browse') && b.hash===location.hash && !e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
  applyCollectionRoute(true);
 }
 if(b.dataset.save){const id=b.dataset.save;toggleSave(id);if(state.modal===id)$('#dialog [data-save]')?.focus({preventScroll:true});return}
 if(b.dataset.coverId){movePhoto(b.querySelector('img'),()=>showModal(b.dataset.coverId,b),()=>$('.detail-media img'));return}
 if(b.dataset.product){
  const id=b.dataset.product;
  const photo=b.matches('.card-main,.poster-object,.trend-photo') ? b.querySelector('.packshot,.poster-face:last-child img,.trend-photo img') : null;
  movePhoto(photo,()=>showModal(id,b),()=>$('.detail-media img'));
  return;
 }
 if(b.dataset.category){const c=b.dataset.category;if(state.category!==c)changeList(()=>{state.category=c},e.detail===0?'[data-category="'+c+'"]':null);return}
 if(b.dataset.filter){const k=b.dataset.filter,v=b.dataset.value;state[k]=v;filterContent();changeList(()=>{});$('#filter-panel [data-filter="'+k+'"][data-value="'+v+'"]')?.focus();return}
 if(b.classList.contains('source-open')){showModal('sources',b);return}
 if(b.classList.contains('standard-open')){showModal('standards',b);return}
 if(b.id==='aihot-refresh'){void syncAihot(true);return}
 if(b.id==='folder-open'){showModal('folder',b);return}
 if(b.id==='filter-button'){if(b.getAttribute('aria-expanded')==='true')closeFilter(true);else openFilter();return}
 switch(b.dataset.action){case 'filter-reset':state.channel=state.kind=state.period='全部';closeFilter(true);changeList(()=>{});break;case 'reset':changeList(fullReset);break;case 'close':dismiss();break;case 'browse':dismiss(true);if($('#selection-view').hidden||$('#catalog').hidden)location.hash='catalog';else $('#catalog').scrollIntoView();break;case 'export':exportList();break;}
});
$('#search').addEventListener('input',e=>{state.query=e.target.value;clearTimeout(searchTimer);searchTimer=setTimeout(()=>changeList(()=>{}),85)});
$('#dialog').addEventListener('input',e=>{if(e.target.id==='sample-note'&&isSaved(state.modal)){saved[state.modal]=e.target.value;persist()}});
$('#dialog').addEventListener('cancel',e=>{e.preventDefault();dismiss()});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!$('#filter-panel').hidden&&!$('#dialog').open){closeFilter(true);return}
 if(e.key==='/'&&!$('#catalog').hidden&&!$('#selection-view').hidden&&!$('#dialog').open&&!e.ctrlKey&&!e.metaKey&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)){e.preventDefault();$('#search').focus()}
});
const refreshGallery = createSampleGallery($('#cards'));
window.addEventListener('storage',e=>{if(e.key!==dbKey)return;saved=readSaved();updateSavedControls();if(state.modal==='folder')fillFolder();else if(byId.has(state.modal)&&document.activeElement.id!=='sample-note')fillProduct(state.modal)});
$('#catalog-total').textContent = products.length;
mountCover(products);
setPosterItems(posterPicks);
editionIndex();
mountEditionCarousel();
syncEditionIndex();
if (/^#(?:(?:topic|week)\/|trends(?:-title)?$)/.test(location.hash)) applyCollectionRoute();
if (!$('#cards').children.length) render();
window.addEventListener('hashchange',()=>applyCollectionRoute(true));

const aihotDateFmt = new Intl.DateTimeFormat('zh-CN',{timeZone:'Asia/Shanghai',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false});
let aihotBusy = false;
async function syncAihot(manual = false) {
 const pill = $('#aihot-refresh');
 if (!pill || aihotBusy) return;
 aihotBusy = true;
 pill.disabled = true;
 if (manual) pill.textContent = 'AIHOT 同步中…';
 try {
  const [dailyRes, apiRes] = await Promise.allSettled([
   fetch('aihot-daily.json', {cache:'no-store', signal:AbortSignal.timeout(5000)}),
   fetch('/api/trends', {cache:'no-store', credentials:'same-origin', signal:AbortSignal.timeout(6000)})
  ]);
  let latestStamp = '';
  let updatedSignals = 0;
  for (const res of [apiRes, dailyRes]) {
   if (res.status !== 'fulfilled' || !res.value.ok) continue;
   const data = await res.value.json().catch(() => null);
   if (data?.updatedAt && data.updatedAt > latestStamp) latestStamp = data.updatedAt;
   if (Array.isArray(data?.leads)) {
    for (const lead of data.leads) {
     // Strict Admission Gate: only enrich items that passed curated white-packshot admission.
     const item = lead?.status === '已入库' && byId.get(lead.productId);
     if (item && lead.signal?.label && lead.signal?.value) {
      item.metric = lead.signal.label;
      item.value = lead.signal.value;
      updatedSignals++;
     }
    }
   }
  }
  if (latestStamp) {
   pill.textContent = 'AIHOT · ' + aihotDateFmt.format(new Date(latestStamp)) + ' 同步';
   if (updatedSignals) render();
   if (manual) notify('已同步 AIHOT 最新准入信号');
  } else {
   pill.textContent = 'AIHOT · 每日自动更新';
   if (manual) notify('当前已是最新严选数据');
  }
 } catch {
  pill.textContent = 'AIHOT · 每日自动更新';
 } finally {
  aihotBusy = false;
  pill.disabled = false;
 }
}
void syncAihot(false);
