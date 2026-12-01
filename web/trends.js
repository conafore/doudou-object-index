'use strict';

const setTrendsVisible = (() => {
 const page = $('#trends');
 const weekSelect = $('#trend-week');
 const category = $('#trend-category');
 const search = $('#trend-search');
 const refresh = $('#trend-refresh');
 const cards = $('#trend-cards');
 const message = $('#trend-message');
 const count = $('#trend-count');
 const updated = $('#trend-updated');
 const platforms = [...page.querySelectorAll('[data-trend-channel]')];
 const labels = platforms.map(button=>button.dataset.trendChannel);
 const failedImages = new Set();
 const plus = (day, delta) => {
  const date = new Date(day+'T00:00:00Z');
  date.setUTCDate(date.getUTCDate()+delta);
  return date.toISOString().slice(0,10);
 };
 const today = () => new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai'}).format(new Date());
 const weekOf = day => plus(day, -((new Date(day+'T00:00:00Z').getUTCDay()+6)%7));
 const short = day => day.slice(5).replace('-','.');
 const weekRange = monday => short(monday)+' – '+short(plus(monday,6));
 const syncDate = new Intl.DateTimeFormat('zh-CN',{
  timeZone:'Asia/Shanghai',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false
 });
 let entries = [];
 let channel = '';
 let ready = false;
 let waiting = false;
 let fetchedAt = 0;

 function announce(value) {
  message.hidden = !value;
  message.textContent = value;
 }

 function renderCard(lead,index) {
  const product = byId.get(lead.productId);
  const title = escapeText(lead.title);
  const statusLabel = escapeText(lead.status);
  const dateLabel = '收录 ';
  const link = new URL(lead.url);
  const [width,height] = photoSizes[product.id];
  const photo = '<button class="trend-photo" type="button" data-product="'+product.id+'" aria-label="查看'+title+'的选品详情"><img src="'+product.image+'" width="'+width+'" height="'+height+'" alt="'+title+'" loading="'+(index<8?'eager':'lazy')+'" decoding="async"></button>';
  const details = lead.signal ? '<p class="trend-signal">'+escapeText(lead.signal.label)+' <strong>'+escapeText(lead.signal.value)+'</strong></p>' : '';
  const tags = lead.tags.slice(0,3).map(tag=>'<span>'+escapeText(tag)+'</span>').join('');
  const actions = '<button type="button" data-product="'+product.id+'" class="trend-card-button">选品详情</button>';
  return '<article class="trend-card">'+photo+'<div class="trend-card-body"><div class="trend-card-info">'+
    '<span>'+escapeText(lead.channel)+' · '+escapeText(lead.category)+'</span><span>'+statusLabel+'</span></div><h2>'+title+'</h2>'+
    (lead.summary?'<p class="trend-summary">'+escapeText(lead.summary)+'</p>':'')+
    details+(tags?'<div class="trend-tags">'+tags+'</div>':'')+
    '<p class="trend-card-date">'+dateLabel+'<time datetime="'+escapeText(lead.observedAt)+'">'+escapeText(short(lead.observedAt))+'</time>'+
    (lead.publishedAt?' · 原帖 '+escapeText(short(lead.publishedAt)):'')+(lead.author?' · '+escapeText(lead.author):'')+'</p>'+
    '<div class="trend-card-actions">'+actions+
    (link.protocol==='https:'?'<a href="'+escapeText(link.href)+'" target="_blank" rel="noopener noreferrer">查看来源</a>':'')+'</div></div></article>';
 }

 function render() {
  const weekRows = entries.filter(item=>!failedImages.has(item.productId) && (!weekSelect.value || item.week===weekSelect.value));
  const totals = new Map(labels.map(label=>[label,0]));
  totals.set('',weekRows.length);
  for(const lead of weekRows) totals.set(lead.channel,totals.get(lead.channel)+1);
  platforms.forEach(button=>{
   const name = button.dataset.trendChannel;
   const total = totals.get(name);
   button.setAttribute('aria-pressed',String(channel===name));
   button.textContent = (name||'全部')+' '+total;
  });
  const query = normalize(search.value);
  const visible = weekRows.filter(lead=>(!channel || lead.channel===channel)
   && (!category.value || lead.category===category.value)
   && (!query || lead.searchText.includes(query)));
  count.textContent = ready ? visible.length+' 条线索' : '';
  if (!visible.length) {
   cards.innerHTML = ready && !waiting ? '<div class="trend-empty"><strong>'+(
    entries.length ? '没有匹配的线索' : '这一期还没有同步线索')+'</strong><p>'+(
    entries.length ? '可以切换一周，或调整当前筛选条件' : '同步完成后，新线索会出现在这里')+'</p></div>' : '';
   return;
  }
  cards.innerHTML = visible.map(renderCard).join('');
  if (motion) cards.animate([{opacity:0,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:220,easing:'ease-out'});
 }

 function applySnapshot(data) {
  const before = weekSelect.value;
  const byProduct = new Map(data.leads.filter(lead=>lead.status==='已入库' && byId.has(lead.productId))
   .map(lead=>[lead.productId,lead]));
  entries = products.filter(product=>product.image && photoSizes[product.id]).map(product=>({
   ...byProduct.get(product.id), productId:product.id, status:'已入库', title:product.name, channel:product.channel,
   category:product.category, url:product.url, observedAt:product.cataloguedAt||observationDate(product),
   publishedAt:product.publishedAt||null, author:product.merchant||'', tags:product.tags,
   summary:product.idea||'', signal:product.metric&&product.value?{label:product.metric,value:product.value}:null
  })).map(lead=>({...lead,week:weekOf(lead.observedAt),
   searchText:normalize([lead.title,lead.category,lead.channel,lead.summary||'',lead.author||'',...lead.tags].join(' '))}))
   .sort((a,b)=>labels.indexOf(a.channel)-labels.indexOf(b.channel) ||
    b.observedAt.localeCompare(a.observedAt) || a.title.localeCompare(b.title,'zh-CN'));
  const thisWeek = weekOf(today());
  const weeks = [...new Set([thisWeek,...entries.map(lead=>lead.week)])].sort().reverse();
  weekSelect.replaceChildren(new Option('全部时间',''),...weeks.map(week=>new Option(
   (week===thisWeek?'本周 · ':'')+weekRange(week),week)));
  weekSelect.value = ready && (!before || weeks.includes(before)) ? before : thisWeek;
  const oldCategory = category.value;
  const categories = [...new Set(entries.map(lead=>lead.category))].sort((a,b)=>a.localeCompare(b,'zh-CN'));
  category.replaceChildren(new Option('全部类别',''),...categories.map(name=>new Option(name,name)));
  category.value = categories.includes(oldCategory) ? oldCategory : '';
  updated.textContent = data.updatedAt ? 'AIHOT · '+syncDate.format(new Date(data.updatedAt))+' 同步' : 'AIHOT · 等待同步';
  ready = true;
 }

 async function load(force=false) {
  if (waiting || !force && fetchedAt && Date.now()-fetchedAt<60000) return;
  if (location.protocol==='file:') {
   if (typeof offlineTrendSnapshot!=='undefined') {
    applySnapshot(offlineTrendSnapshot);
    updated.textContent = '离线快照 · '+syncDate.format(new Date(offlineTrendSnapshot.updatedAt));
    announce('');
    render();
   } else { applySnapshot({leads:[]}); render(); }
   return;
  }
  waiting = true;
  refresh.disabled = true;
  if (!ready) announce('正在读取周线索');
  try {
   const response = await fetch('/api/trends',{cache:'no-store',credentials:'same-origin',signal:AbortSignal.timeout(7000)});
   if (!response.ok) throw new Error('Trends HTTP '+response.status);
   const data = await response.json();
   if (data.schemaVersion!==1 || !Array.isArray(data.leads)) throw new Error('Invalid trend data');
   applySnapshot(data);
   fetchedAt = Date.now();
   announce('');
  } catch {
   if (!ready) applySnapshot({leads:[]});
   announce('暂时无法刷新，正在显示站内已核验选品');
  } finally {
   waiting = false;
   refresh.disabled = false;
   render();
  }
 }

 refresh.addEventListener('click',()=>void load(true));
 for(const control of [weekSelect,category]) control.addEventListener('change',render);
 cards.addEventListener('error',event=>{
  const product = event.target.closest?.('.trend-photo')?.dataset.product;
  if (!product || failedImages.has(product)) return;
  failedImages.add(product);
  render();
 },true);
 search.addEventListener('input',render);
 for(const button of platforms) button.addEventListener('click',()=>{channel=button.dataset.trendChannel;render();});
 return visible => {
  page.hidden = !visible;
  if (visible) void load();
 };
})();
