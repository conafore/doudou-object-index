'use strict';

function createSampleGallery({open, sync}) {
  const stage = document.querySelector('#gallery-stage');
  const showcase = document.querySelector('#showcase');
  const grid = document.querySelector('#cards');
  const indexSection = document.querySelector('#sample-index');
  const track = document.querySelector('#index-track');
  const count = document.querySelector('#gallery-count');
  const details = document.querySelector('#exhibit-details');
  const save = document.querySelector('#exhibit-save');
  const viewButtons = [...document.querySelectorAll('[data-view]')];
  const stepButtons = [...showcase.querySelectorAll('[data-step]')];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let mode = 'grid';

  let items = [];
  let cardNodes = [];
  let indexNodes = [];
  let phase = 0;
  let focusIndex = -1;
  let frame = 0;
  let arrival = 0;
  let firstDisplay = true;
  let drag = null;
  let lastDragEnd = -Infinity;
  let dimensions = {width:0,height:0};
  let switchVersion = 0;
  let viewTransition = null;
  const modulo = (n,m) => ((n % m) + m) % m;
  const clamp = (n,lo,hi) => Math.max(lo,Math.min(hi,n));

  const waterfall = new Masonry(grid, {
    itemSelector: '.card', percentPosition: true,
    initLayout: false, resize: false, transitionDuration: 0
  });
  let measuredWidth = 0;
  function layoutWaterfall() {
    const width = grid.clientWidth;
    if (grid.hidden || !width) { measuredWidth = 0; return; }
    measuredWidth = width;
    if (!grid.querySelector('.card')) { grid.style.height = ''; return; }
    // A wide photograph may be first after filtering. Measure one track independently.
    const style = getComputedStyle(grid);
    const gutter = parseFloat(style.columnGap);
    const columns = Number(style.getPropertyValue('--columns'));
    waterfall.options.gutter = gutter;
    waterfall.options.columnWidth = (grid.getBoundingClientRect().width + gutter) / columns - gutter;
    waterfall.layout();
  }
  new ResizeObserver(() => {
    if (measuredWidth !== grid.clientWidth) layoutWaterfall();
  }).observe(grid);
  document.fonts?.ready.then(layoutWaterfall);

  function makeCard(product,index) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'exhibit-card';
    const [w,h] = photoSizes[product.id];
    button.style.setProperty('--exhibit-ratio', String(w/h));
    button.dataset.exhibit = String(index);
    button.tabIndex = -1;
    button.setAttribute('aria-label', '查看'+product.name);
    const img = document.createElement('img');
    img.decoding = 'async';
    img.alt = '';
    img.draggable = false;
    const face = document.createElement('span');
    face.className = 'exhibit-face';
    face.append(img);
    const title = document.createElement('span');
    title.className = 'exhibit-card-title';
    title.textContent = product.name;
    button.append(face,title);
    return button;
  }

  function syncFocus() {
    if (!items.length) return;
    const index = modulo(Math.round(phase),items.length);
    if (index === focusIndex) return;
    focusIndex = index;
    const product = items[index];
    document.querySelector('#exhibit-type').textContent = [product.category,product.channel,product.status].filter(Boolean).join('  /  ');
    document.querySelector('#exhibit-name').textContent = product.name;
    document.querySelector('#exhibit-metric').textContent = product.metric;
    document.querySelector('#exhibit-value').textContent = product.value;
    count.textContent = String(index+1).padStart(2,'0')+' / '+String(items.length).padStart(2,'0');
    details.dataset.product = product.id;
    save.dataset.save = product.id;
    indexNodes.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    const thumbnail=indexNodes[index];
    if (thumbnail && track.clientWidth) {
      const left=thumbnail.offsetLeft, right=left+thumbnail.offsetWidth;
      if(left<track.scrollLeft || right>track.scrollLeft+track.clientWidth) {
        track.scrollLeft=left-(track.clientWidth-thumbnail.offsetWidth)/2;
      }
    }
    sync();
  }

  function paint() {
    if (!items.length || mode==='grid' || !dimensions.width) return;
    const {width,height} = dimensions;
    const n = items.length;
    const slots = Math.min(n,width<480?9:13);
    const cardWidth = Math.min(width<480?116:176,width*.28,height*.48);
    stage.style.setProperty('--card-width',cardWidth+'px');
    const radiusX = n===1?0:Math.min(width*.385,(width-cardWidth*.74)/2-12);
    const radiusY = n<=2?0:Math.min(height*.20,width*.12);
    cardNodes.forEach((node,i) => {
      const offset = modulo(i-phase+n/2,n)-n/2;
      const distance = Math.abs(offset);
      const outside = mode==='ring' ? n>slots && distance>slots/2+.15 : distance>3.6;
      if (outside) {
        if (!node.hidden) { node.hidden=true; node.style.viewTransitionName='none'; node.setAttribute('aria-hidden','true'); }
        return;
      }
      node.hidden=false;
      const image = node.querySelector('img');
      if (!image.hasAttribute('src')) image.src=items[i].image;
      let x,y,scale,yaw,roll,depth,opacity;
      if (mode==='ring') {
        const angle = offset*2*Math.PI/slots;
        const sin = Math.sin(angle), cos = Math.cos(angle);
        depth = (cos+1)/2;
        // With two items both fronts must remain reachable.
        x = n===2 ? Math.sin(offset*Math.PI/2)*radiusX*.72 : sin*radiusX;
        y = radiusY*cos + x*.085;
        scale = n===1 ? 1.12 : .69+.31*depth;
        yaw = -sin*64;
        roll = sin*9-4;
        opacity = slots===n ? 1 : clamp((slots/2+.15-distance)*2,0,1);
      } else {
        const fanned = clamp(offset,-3.45,3.45);
        const spread = Math.min(cardWidth*.54,width*.102);
        x = fanned*spread;
        y = Math.abs(fanned)*6-2;
        scale = 1.13-Math.abs(fanned)*.085;
        yaw = -fanned*7;
        roll = fanned*10-3;
        depth = 1-Math.abs(fanned)/4;
        opacity = clamp(3.6-distance,0,1);
      }
      const visible = opacity>.04;
      node.style.transform = 'translate(-50%,-50%) translate('+x.toFixed(2)+'px,'+y.toFixed(2)+'px) perspective(680px) rotateZ('+roll.toFixed(2)+'deg) rotateY('+yaw.toFixed(2)+'deg) scale('+scale.toFixed(3)+')';
      node.style.zIndex = String(Math.round(depth*1000));
      node.style.opacity = opacity.toFixed(3);
      node.style.pointerEvents = visible ? '' : 'none';
      node.style.viewTransitionName = visible ? 'sample-'+items[i].id : 'none';
      node.setAttribute('aria-hidden',String(!visible));
    });
    syncFocus();
  }

  function measure() {
    if (showcase.hidden) return;
    dimensions = {width:stage.clientWidth,height:stage.clientHeight};
    paint();
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    arrival = phase;
    stage.classList.remove('morphing');
    cardNodes.forEach(node=>node.getAnimations().forEach(animation=>animation.cancel()));
  }

  function moveTo(target,duration=360) {
    stop();
    if (!items.length || mode==='grid') return;
    const from = phase;
    arrival = target;
    if (reduced.matches || Math.abs(target-from)<.001) {
      phase = target;
      paint();
      return;
    }
    const start = performance.now();
    const tick = time => {
      const t = Math.min(1,(time-start)/duration);
      phase = from+(target-from)*(1-Math.pow(1-t,3));
      paint();
      if (t<1) frame=requestAnimationFrame(tick);
      else frame=0;
    };
    frame=requestAnimationFrame(tick);
  }

  function next(direction) {
    if (items.length<2) return;
    const base=frame ? arrival : phase;
    const target=direction>0 ? Math.floor(base+.025)+1 : Math.ceil(base-.025)-1;
    moveTo(target);
  }

  function display() {
    const spatial = mode!=='grid' && items.length>0;
    showcase.hidden = !spatial;
    grid.hidden = spatial;
    if (!spatial) layoutWaterfall();
    indexSection.hidden = !spatial || items.length<2;
    viewButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===mode)));
    stage.dataset.mode = mode;
    stage.setAttribute('aria-label',(mode==='stack'?'叠放':'环形')+'商品卡片，左右方向键切换，回车查看详情');
    stepButtons.forEach(b=>b.disabled=items.length<2);
    showcase.querySelector('.gallery-hint').hidden = items.length<2;
    measure();
  }

  function setItems(list) {
    const oldId = items[focusIndex]?.id;
    stop();
    if (drag && stage.hasPointerCapture(drag.id)) stage.releasePointerCapture(drag.id);
    drag=null;
    stage.classList.remove('dragging');
    items=list;
    waterfall.reloadItems();
    phase=Math.max(0,list.findIndex(p=>p.id===oldId));
    focusIndex=-1;
    cardNodes=list.map(makeCard);
    stage.replaceChildren(...cardNodes);
    indexNodes=list.map((product,i)=>{
      const b=document.createElement('button');
      b.type='button';
      b.dataset.index=String(i);
      b.className='index-item';
      b.setAttribute('aria-label','定位到'+product.name);
      const image=document.createElement('img');
      image.loading='lazy';
      image.decoding='async';
      image.src=product.image;
      image.alt='';
      const label=document.createElement('span');
      label.textContent=product.name;
      b.append(image,label);
      return b;
    });
    track.replaceChildren(...indexNodes);
    document.querySelector('#index-count').textContent=list.length+' 款';
    display();
    if(firstDisplay && mode==='ring' && items.length>1 && !reduced.matches) {
      // Unfold the visible cards once. Input can interrupt the entrance immediately.
      for(const node of cardNodes) {
        if(node.getAttribute('aria-hidden')==='true')continue;
        const end=node.style.transform;
        node.animate([
          {transform:'translate(-50%,-50%) rotate(-7deg) scale(.72)',opacity:.25},
          {transform:end,opacity:node.style.opacity}
        ],{duration:610,easing:'cubic-bezier(.18,.78,.18,1)'});
      }
    }
    firstDisplay=false;
  }

  function setMode(newMode) {
    if (newMode===mode) return;
    const oldMode=mode;
    stop();
    phase=Math.round(phase);
    const version=++switchVersion;
    const apply=()=>{
      if (version!==switchVersion) return;
      mode=newMode;
      display();
    };
    viewTransition?.skipTransition();
    if (!reduced.matches && items.length && (oldMode==='grid'||newMode==='grid') && document.startViewTransition) {
      const transition=document.startViewTransition(apply);
      viewTransition=transition;
      transition.finished.finally(()=>{if(viewTransition===transition)viewTransition=null});
    } else {
      if (!reduced.matches && oldMode!=='grid' && newMode!=='grid') stage.classList.add('morphing');
      apply();
    }
  }

  viewButtons.forEach(b=>b.addEventListener('click',()=>setMode(b.dataset.view)));
  stepButtons.forEach(b=>b.addEventListener('click',()=>next(Number(b.dataset.step))));
  stage.addEventListener('keydown',e=>{
    if (e.key==='ArrowLeft'||e.key==='ArrowRight') {
      e.preventDefault();
      next(e.key==='ArrowRight'?1:-1);
    } else if ((e.key==='Enter'||e.key===' ') && items[focusIndex]) {
      e.preventDefault();
      open(items[focusIndex].id,stage);
    }
  });

  stage.addEventListener('pointerdown',e=>{
    if (!e.isPrimary || e.button!==0 || items.length<2) return;
    stop();
    drag = {id:e.pointerId,startX:e.clientX,startY:e.clientY,startPhase:phase,previousX:e.clientX,time:e.timeStamp,velocity:0,moved:false};
  });
  stage.addEventListener('pointermove',e=>{
    if (!drag || e.pointerId!==drag.id) return;
    const dx=e.clientX-drag.startX, dy=e.clientY-drag.startY;
    if (!drag.moved) {
      if (Math.abs(dx)<6) return;
      if (Math.abs(dy)>Math.abs(dx)*1.35) {drag=null;return}
      stage.setPointerCapture(e.pointerId);
      stage.classList.add('dragging');
      drag.moved=true;
    }
    const stepWidth=Math.max(44,Math.min(110,dimensions.width*.12));
    phase=drag.startPhase-dx/stepWidth;
    const elapsed=e.timeStamp-drag.time;
    if (elapsed>0) drag.velocity=clamp((drag.previousX-e.clientX)/stepWidth/elapsed,-.03,.03);
    drag.previousX=e.clientX;drag.time=e.timeStamp;
    paint();
  });
  function finishDrag(e) {
    if (!drag || e.pointerId!==drag.id) return;
    const ended=drag;
    drag=null;
    if (stage.hasPointerCapture(e.pointerId)) stage.releasePointerCapture(e.pointerId);
    stage.classList.remove('dragging');
    if (!ended.moved) return;
    lastDragEnd=performance.now();
    const carried=e.type==='pointerup' && e.timeStamp-ended.time<90 ? clamp(ended.velocity*88,-1.8,1.8):0;
    moveTo(Math.round(phase+carried),320);
  }
  stage.addEventListener('pointerup',finishDrag);
  stage.addEventListener('pointercancel',finishDrag);
  stage.addEventListener('lostpointercapture',e=>{if(e.target===stage)finishDrag(e)});
  stage.addEventListener('pointerleave',()=>{if(drag && !drag.moved)drag=null});
  stage.addEventListener('click',e=>{
    if (performance.now()-lastDragEnd<200) return;
    const button=e.target.closest('[data-exhibit]');
    if (!button) return;
    const index=Number(button.dataset.exhibit);
    if (index===focusIndex) {open(items[index].id,stage);return}
    const delta=modulo(index-phase+items.length/2,items.length)-items.length/2;
    moveTo(phase+delta);
  });
  track.addEventListener('click',e=>{
    const b=e.target.closest('[data-index]');
    if(!b)return;
    const delta=modulo(Number(b.dataset.index)-phase+items.length/2,items.length)-items.length/2;
    moveTo(phase+delta,420);
  });
  new ResizeObserver(measure).observe(stage);
  return {setItems};
}
