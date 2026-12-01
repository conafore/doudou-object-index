'use strict';

function createCataloguePoster() {
  const stage = document.querySelector('.poster-stage');
  const slots = [...stage.querySelectorAll('.poster-object')];
  const position = stage.querySelector('.poster-position');
  const announcement = stage.querySelector('.poster-announcement');
  const play = stage.querySelector('.poster-play');
  const next = stage.querySelector('.poster-next');
  const dialog = document.querySelector('#dialog');
  const narrow = matchMedia('(max-width: 650px)');
  const tablet = matchMedia('(max-width: 1000px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let items = [];
  let page = 0;
  let firstVisible = 0;
  let paused = false;
  let inView = false;
  let hovering = false;
  let timer;
  const pageSize = () => narrow.matches ? 3 : tablet.matches ? 4 : slots.length;
  const pageCount = () => Math.ceil(items.length / pageSize());

  function schedule() {
    clearTimeout(timer);
    if (pageCount() < 2 || paused || reduced.matches || !inView || hovering ||
        document.hidden || dialog.open || stage.contains(document.activeElement)) return;
    timer = setTimeout(() => advance(false), 5700);
  }

  function setPhoto(slot, product, index, animate) {
    slot.hidden = !product;
    if (!product) {
      slot.replaceChildren();
      delete slot.dataset.product;
      return;
    }
    const old = slot.lastElementChild;
    if (old && slot.dataset.product === product.id) return;
    slot.replaceChildren(...(old ? [old] : []));
    slot.dataset.product = product.id;
    slot.setAttribute('aria-label', '查看'+product.name+'的选品详情');
    const face = document.createElement('span');
    face.className = 'poster-face';
    const image = document.createElement('img');
    image.src = product.image;
    image.alt = '';
    image.decoding = 'async';
    const caption = document.createElement('span');
    caption.className = 'poster-caption';
    caption.textContent = product.name;
    face.append(image, caption);
    slot.append(face);
    if (!old) return;
    if (!animate || reduced.matches) { old.remove(); return; }
    const distance = index === 0 ? 10 : 6;
    const axis = index % 2 === 0 ? 'translateX' : 'translateY';
    const timing = {duration:440, delay:index*35, easing:'cubic-bezier(.22,.72,.22,1)', fill:'both'};
    old.animate([{transform:axis+'(0)',opacity:1},{transform:axis+'(-'+distance+'px)',opacity:0}],timing);
    const slide = face.animate([
      {opacity:0, transform:axis+'('+distance+'px)'},
      {opacity:1, transform:axis+'(0)'}
    ],timing);
    slide.finished.then(() => {old.remove();slide.cancel()}, () => old.remove());
  }

  function paint(animate) {
    const size = pageSize();
    firstVisible = page*size;
    const group = items.slice(firstVisible,firstVisible+size);
    stage.dataset.visibleProducts = String(group.length);
    slots.forEach((slot,i) => setPhoto(slot,group[i],i,animate));
    position.textContent = String(page+1).padStart(2,'0')+' / '+String(pageCount()).padStart(2,'0');
    next.hidden = pageCount() < 2;
    play.hidden = next.hidden || reduced.matches;
    play.dataset.paused = String(paused);
    play.title = paused ? '播放轮播' : '暂停轮播';
    play.setAttribute('aria-label', paused ? '播放选品轮播' : '暂停选品轮播');
    schedule();
  }

  function advance(manual) {
    if (pageCount() < 2) return;
    page = (page+1) % pageCount();
    paint(true);
    if (manual) announcement.textContent = items.slice(page*pageSize(),(page+1)*pageSize()).map(p=>p.name).join('、');
  }
  next.addEventListener('click', () => advance(true));
  play.addEventListener('click', () => { paused = !paused; paint(false); });
  stage.addEventListener('pointerenter', e => { hovering = e.pointerType === 'mouse'; schedule(); });
  stage.addEventListener('pointerleave', () => { hovering=false; schedule(); });
  stage.addEventListener('focusin',schedule);
  stage.addEventListener('focusout',() => queueMicrotask(schedule));
  document.addEventListener('visibilitychange',schedule);
  new MutationObserver(schedule).observe(dialog,{attributes:true,attributeFilter:['open']});
  new IntersectionObserver(([entry]) => { inView=entry.isIntersecting; schedule(); }).observe(stage);
  const resize = () => { page = Math.floor(firstVisible/pageSize()); paint(false); };
  narrow.addEventListener('change',resize);
  tablet.addEventListener('change',resize);
  reduced.addEventListener('change', () => paint(false));

  return function setItems(list) {
    items=list;
    page=0;
    paint(inView);
  };
}
