'use strict';

function mountCover(products) {
  const cover = document.querySelector('.cover');
  const runway = cover.parentElement;
  const field = cover.querySelector('.plates');
  const caption = cover.querySelector('.cover-caption');
  const play = cover.querySelector('.cover-play');
  const dialog = document.querySelector('#dialog');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const order = ['notes-map-art-stack-cups','festive-ink-persimmon-calendar','xhs-curated-ocean-window','print-crackle-vase','lir-calendar'];
  const tail = ['rshop-68f8d4b84a000000018df188','voice-card','magnet'];
  const arranged = [...order,...products.map(p=>p.id).filter(id=>!order.includes(id)&&!tail.includes(id)),...tail];
  const sequence = arranged.map(id=>products.find(p=>p.id===id)).filter(Boolean);
  const count = sequence.length;
  document.querySelector('#catalog-total').textContent = count;
  cover.querySelector('.browse-link span').textContent = '浏览 ' + count + ' 款选品';
  if (!count) return;

  const clamp = (v,min,max)=>Math.max(min,Math.min(max,v));
  const wrap = n=>((n%count)+count)%count;
  const lerp = (a,b,t)=>a+(b-a)*t;
  const cards = sequence.map((product,index)=>{
    const button = document.createElement('button');
    button.type='button';
    button.className = 'plate studio';
    button.dataset.coverId=product.id;
    button.dataset.coverPhoto='sample';
    button.setAttribute('aria-label','查看'+product.name+'的选品详情');
    button.hidden=true; button.tabIndex=-1;
    const img=new Image();
    img.alt='';img.draggable=false;
    const [width,height] = photoSizes[product.id];
    button.style.setProperty('--photo-ratio',String(width/height));
    img.width=width; img.height=height;
    button.append(img);field.append(button);
    return {button,img,src:product.image,index};
  });

  let width=0,height=0,lens=0,small=false,spacing=0,run=0,scrollStart=0;
  let phase=0, goal=0, velocity=0, gather=0, desiredGather=0;
  let active=-1, frame=0, previousFrame=null, idle=1.35, paused=false, auto=true;
  let hover=false, gesture=null, swallowUntil=0;

  // Art-directed projected key positions. The open field follows a smooth spatial spline.
  // Each point contains its screen centre, apparent size, roll and yaw.
  const desktop=[
    [.41,.07,.15,-5,39],[.445,.185,.25,8,32],[.087,.52,.40,-10,22],
    [.259,.681,.65,-11,14],[.518,.515,1.0,5,-7],[.737,.451,.57,10,-19],
    [.916,.686,.40,-9,-28],[.645,.848,.23,9,-36],[.575,.91,.15,-6,-28]
  ];
  const phone=[
    [.42,.13,.13,-7,27],[.35,.21,.17,8,28],[.25,.315,.28,-8,25],
    [.105,.684,.58,-10,14],[.508,.547,1.0,4,-5],[.88,.448,.56,8,-17],
    [.799,.79,.30,-7,-26],[.59,.86,.18,6,-30],[.49,.91,.13,-5,-24]
  ];
  function sampleField(distance) {
    const points=small?phone:desktop;
    const u=clamp(distance+4,0,7.99999), i=Math.floor(u), t=u-i;
    const a=points[Math.max(i-1,0)], b=points[i], c=points[i+1], d=points[Math.min(i+2,8)];
    const t2=t*t, t3=t2*t;
    return b.map((v,k)=>(2*v+(-a[k]+c[k])*t+(2*a[k]-5*v+4*c[k]-d[k])*t2+(-a[k]+3*v-3*c[k]+d[k])*t3)/2);
  }
  function draw(){
    const tilt=22*Math.PI/180, mix=gather*gather*(3-2*gather);
    for(const card of cards) {
      const d=wrap(card.index-phase+count/2)-count/2;
      const limit=lerp(small?2.56:3.44,small?3.42:4.8,mix);
      const shown=Math.abs(d)<limit;
      if(card.button.hidden===shown)card.button.hidden=!shown;
      if(!shown) continue;
      if(!card.img.hasAttribute('src'))card.img.src=card.src;
      const [sx,sy,scale,roll,yaw]=sampleField(d);
      const radius=Math.min(width*(small ? .47 : .40),height*.53);
      const angle=d*(small ? .85 : .60);
      const sin=Math.sin(angle),cos=Math.cos(angle);
      const ringZ=radius*(cos-.69)*Math.cos(tilt);
      const z=lerp(lens*(1-1/scale),ringZ,mix);
      const x=lerp((sx-.5)*width/scale,radius*sin,mix);
      const y=lerp((sy-.5)*height/scale,-height*.025+radius*cos*Math.sin(tilt)-radius*sin*.06,mix);
      const degreesY=lerp(yaw,-62*sin,mix), degreesZ=lerp(roll,8*sin-2,mix);
      card.button.style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,'+z.toFixed(2)+'px) translate(-50%,-50%) rotateZ('+degreesZ.toFixed(2)+'deg) rotateY('+degreesY.toFixed(2)+'deg) rotateX('+(-6*mix).toFixed(2)+'deg) scale('+(1-.20*mix).toFixed(3)+')';
      card.button.style.zIndex=String(Math.round(z+5000));
      const opacity=clamp((limit-Math.abs(d))/.42,0,1);
      card.button.style.opacity=String(opacity);
      card.button.style.pointerEvents=opacity<.22?'none':'';
    }
    const next=wrap(Math.round(phase));
    if(next!==active) {
      if(active>=0)cards[active].button.tabIndex=-1;
      active=next;
      cards[next].button.tabIndex=0;
      cover.querySelector('.cover-counter').textContent=String(next+1).padStart(2,'0')+' / '+count;
      cover.querySelector('.cover-name').textContent=sequence[next].name;
      caption.dataset.coverId=sequence[next].id;
      caption.dataset.coverPhoto=cards[next].button.dataset.coverPhoto;
      caption.setAttribute('aria-label','查看'+sequence[next].name+'的选品详情');
    }
  }
  function blocked(){
    return !width||!height||document.hidden||dialog.open||document.documentElement.classList.contains('photo-morph');
  }
  function tick(now){
    frame=0;
    if(blocked()){previousFrame=null;return;}
    const dt=previousFrame===null?0:Math.min((now-previousFrame)/1000,.05);
    previousFrame=now;
    const held=paused||hover||Boolean(field.querySelector(':focus-visible'));
    let moving=Math.abs(phase-goal)>.0006||Math.abs(velocity)>.005;
    let changed=false;
    if(!gesture){
      if(!moving && !held && !reduce.matches && count>1) {
        idle-=dt;
        if(idle<=0){ goal=Math.round(phase)+1;auto=true;moving=true; }
      }
      if(moving&&(!auto||!held)){
        changed=true;
        // Closed-form critically damped motion keeps velocity continuous across interruptions.
        const frequency=auto?6.8:9.4,delta=phase-goal, b=velocity+frequency*delta, decay=Math.exp(-frequency*dt);
        phase=goal+(delta+b*dt)*decay;
        velocity=(velocity-frequency*b*dt)*decay;
        if(Math.abs(phase-goal)<.0007 && Math.abs(velocity)<.006) {
          phase=goal;velocity=0;moving=false;auto=true;idle=2.65;
        }
      }
    }
    const gathering=Math.abs(desiredGather-gather)>.0005;
    if(gather!==desiredGather){
      gather=gathering?lerp(gather,desiredGather,1-Math.exp(-12*dt)):desiredGather;
      changed=true;
    }
    if(changed)draw();
    if(gathering||(!gesture&&(!held&&!reduce.matches||moving&&!auto)))schedule();
    else previousFrame=null;
  }
  function schedule(){if(!frame&&!blocked())frame=requestAnimationFrame(tick);}
  function wake(){previousFrame=null;schedule();}
  function readScroll(){
    desiredGather=reduce.matches?0:clamp((window.scrollY-scrollStart)/Math.max(1,run),0,1);
    schedule();
  }
  function measure(){
    width=field.clientWidth;height=field.clientHeight;
    if (!width || !height) return;
    small=width<=760;
    lens=clamp(width*.90,670,1560);
    field.style.setProperty('--lens',lens+'px');
    field.style.setProperty('--plate-width',Math.min(width*(small ? .42 : .207),height*(small ? .35 : .428),325)+'px');
    spacing=width*(small ? .391 : .24);
    const top=parseFloat(getComputedStyle(cover).top)||0;
    scrollStart=runway.getBoundingClientRect().top+window.scrollY-top;
    run=runway.offsetHeight-cover.offsetHeight;
    readScroll();draw();
  }
  function seek(target,carry=0) {
    goal=target;auto=false;idle=2.65;
    const distance=goal-phase;
    velocity=Math.sign(carry)===Math.sign(distance)?Math.sign(distance)*Math.min(Math.abs(carry),9*Math.abs(distance)):0;
    if(reduce.matches){phase=goal;velocity=0;draw();}else wake();
  }
  function step(dir) {
    seek(Math.round(auto?phase:goal)+dir,velocity);
    const n=wrap(goal);
    cover.querySelector('#cover-status').textContent=sequence[n].name+'，第 '+(n+1)+' 款';
  }
  cover.querySelectorAll('[data-cover-step]').forEach(b=>b.addEventListener('click',()=>step(Number(b.dataset.coverStep))));
  function setPlay(){
    play.dataset.paused=String(paused||reduce.matches);
    play.disabled=reduce.matches;
    play.title=reduce.matches?'已按系统设置减少动态效果':paused?'继续轮播':'暂停轮播';
    play.setAttribute('aria-label',play.title);
  }
  play.addEventListener('click',()=>{paused=!paused;hover=false;setPlay();wake();});
  field.addEventListener('keydown',e=>{
    if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
    e.preventDefault();step(e.key==='ArrowRight'?1:-1);
    const item=cards[wrap(goal)].button;
    if(!item.hidden)item.focus({preventScroll:true});
  });
  field.addEventListener('focusin',wake);
  field.addEventListener('focusout',()=>queueMicrotask(wake));
  field.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0)return;
    gesture={id:e.pointerId,x:e.clientX,y:e.clientY,start:phase,last:phase,at:e.timeStamp,speed:0,drag:false};
    wake();
  });
  field.addEventListener('pointermove',e=>{
    if(!gesture){
      if(e.pointerType==='mouse'){
        const next=Boolean(e.target.closest('.plate'));
        if(next!==hover){hover=next;wake();}
      }
      return;
    }
    if(e.pointerId!==gesture.id)return;
    const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
    if(!gesture.drag){
      if(Math.abs(dy)>7&&Math.abs(dy)>Math.abs(dx)){gesture=null;wake();return;}
      if(Math.abs(dx)<5)return;
      gesture.drag=true;hover=false;field.setPointerCapture(e.pointerId);
      field.classList.add('is-dragging');
    }
    phase=gesture.start-dx/spacing;goal=phase;velocity=0;
    const dt=Math.max(8,e.timeStamp-gesture.at);
    gesture.speed=lerp(gesture.speed,(phase-gesture.last)*1000/dt,1-Math.exp(-dt/48));
    gesture.at=e.timeStamp;gesture.last=phase;draw();
  });
  function release(e){
    if(!gesture||e.pointerId!==gesture.id)return;
    const g=gesture;gesture=null;field.classList.remove('is-dragging');
    if(field.hasPointerCapture(e.pointerId))field.releasePointerCapture(e.pointerId);
    if(g.drag){
      swallowUntil=performance.now()+300;
      const speed=e.type==='pointercancel'?0:g.speed*Math.exp(-Math.max(0,e.timeStamp-g.at)/100);
      seek(Math.round(phase+clamp(speed*.14,-1.4,1.4)),speed);
    }else wake();
  }
  window.addEventListener('pointerup',release);
  window.addEventListener('pointercancel',release);
  field.addEventListener('pointerleave',()=>{hover=false;wake();});
  field.addEventListener('click',e=>{if(e.detail&&performance.now()<swallowUntil){e.preventDefault();e.stopPropagation();}},true);
  reduce.addEventListener('change',()=>{phase=goal=Math.round(phase);velocity=0;gather=0;measure();setPlay();wake();});
  window.addEventListener('scroll',readScroll,{passive:true});
  document.addEventListener('visibilitychange',wake);
  const watch=new MutationObserver(wake);
  watch.observe(dialog,{attributes:true,attributeFilter:['open']});
  watch.observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  new ResizeObserver(measure).observe(cover);
  measure();setPlay();schedule();
}
