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
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let items = [];
  let page = 0;
  let paused = false;
  let inView = false;
  let hovering = false;
  let timer;
  const pageSize = () => narrow.matches ? 1 : slots.length;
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
    const timing = {duration:490, delay:index*65, easing:'cubic-bezier(.22,.72,.22,1)', fill:'both'};
    old.animate([{transform:'translateX(0)',opacity:1},{transform:'translateX(-16%)',opacity:0}],timing);
    const slide = face.animate([
      {opacity:0, transform:'translateX(22%)'},
      {opacity:1, transform:'translateX(0)'}
    ],timing);
    slide.finished.then(() => {old.remove();slide.cancel()}, () => old.remove());
  }

  function paint(animate) {
    const size = pageSize();
    const group = items.slice(page*size, (page+1)*size);
    slots.forEach((slot,i) => setPhoto(slot,group[i],i,animate));
    position.textContent = String(page+1).padStart(2,'0')+' / '+String(pageCount()).padStart(2,'0');
    next.hidden = pageCount() < 2;
    play.hidden = next.hidden || reduced.matches;
    play.dataset.paused = String(paused);
    play.title = paused ? '播放轮播' : '暂停轮播';
    play.setAttribute('aria-label', paused ? '播放周选轮播' : '暂停周选轮播');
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
  narrow.addEventListener('change', () => { page=0; paint(false); });
  reduced.addEventListener('change', () => paint(false));

  return function setItems(list) {
    items=list;
    page=0;
    paint(inView);
  };
}
