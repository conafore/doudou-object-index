'use strict';

// The bevel and central dimple are lit once in a texture atlas. Reusing its tiles
// lets the pointer move a whole field without recalculating the material per frame.
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const header = document.querySelector('.catalog-head');
  const canvas = header.querySelector('.relief-field');
  const ctx = canvas.getContext('2d');
  const clamp = value => Math.min(1, Math.max(0, value));
  const mix = (a, b, k) => a + (b - a) * k;
  const frameSize = 56;
  const shades = 48;
  const colours = [[252,251,252],[240,236,239],[230,219,225],[247,153,185],[255,0,92],[201,0,73]];
  let atlas;

  function material() {
    const texture = document.createElement('canvas');
    texture.width = frameSize*shades; texture.height = frameSize;
    const paint = texture.getContext('2d');
    const strip = paint.createImageData(texture.width,texture.height);
    for (let y=0; y<frameSize; y++) {
      for (let x=0; x<frameSize; x++) {
        const u=(x+.5)/frameSize*2-1, v=(y+.5)/frameSize*2-1;
        const bx=Math.abs(u)-.8, by=Math.abs(v)-.8;
        const dist=Math.hypot(Math.max(0,bx),Math.max(0,by))+Math.min(Math.max(bx,by),0)-.18;
        const alpha=clamp(.5-dist*frameSize*.5);
        const bevel=clamp(1+dist/.18)**1.45;
        const dx=bx>0||by>0 ? Math.max(0,bx) : bx>by?1:0;
        const dy=bx>0||by>0 ? Math.max(0,by) : by>=bx?1:0;
        const length=Math.hypot(dx,dy)||1;
        const r=Math.hypot(u+.045,v+.035);
        const dimple=Math.exp(-((r-.28)**2)/.015);
        const nx=bevel*Math.sign(u)*dx/length - (u+.045)*dimple*1.3;
        const ny=bevel*Math.sign(v)*dy/length - (v+.035)*dimple*1.3;
        const light=-nx*.39-ny*.53;
        const grain=(((x*73+y*157+x*y*41)%67)/66-.5)*.035;
        const gloss=Math.max(0,light)*.45+Math.max(0,.055*(1-r))+grain;
        for(let tone=0;tone<shades;tone++){
          const t=tone/(shades-1)*(colours.length-1),i=Math.min(colours.length-2,Math.floor(t));
          const pixel=4*(y*texture.width+tone*frameSize+x);
          for(let c=0;c<3;c++){
            const base=mix(colours[i][c],colours[i+1][c],t-i);
            strip.data[pixel+c]=mix(base*(1+Math.min(0,light)*.8-bevel*.07),255,Math.max(0,gloss));
          }
          strip.data[pixel+3]=Math.round(alpha*255);
        }
      }
    }
    paint.putImageData(strip,0,0);
    return texture;
  }

  if (ctx) {
    let width=0,height=0,pitch=0,dpr=1,tiles=[],visible=false,frame=0,lastTime=0;
    let px=0,py=0,aimX=0,aimY=0,amount=0,target=0;
    let releaseTimer;
    function draw() {
      ctx.setTransform(dpr,0,0,dpr,0,0);
      ctx.clearRect(0,0,width,height);
      const radius=pitch*4.15;
      for(const tile of tiles){
        const dx=tile.x-px,dy=tile.y-py,dist=Math.hypot(dx,dy);
        const force=amount*(1-clamp(dist/radius))**1.7;
        const dirX=dist>.01?dx/dist:1,dirY=dist>.01?dy/dist:0;
        const slide=radius*.42*force, lift=pitch*.30*force;
        const x=tile.x+dirX*slide,y=tile.y+dirY*slide-lift*.44;
        const rx=-dirY*force*.54,ry=dirX*force*.68;
        const scale=1+force*.14,size=pitch*.998,half=size/2;
        ctx.setTransform(dpr*scale*Math.cos(ry),0,dpr*scale*Math.sin(rx)*Math.sin(ry),dpr*scale*Math.cos(rx),dpr*x,dpr*y);
        if(force>.025){
          ctx.fillStyle='rgba(53,9,28,'+(.06+force*.15)+')';
          ctx.beginPath();ctx.roundRect(-half+lift*.22,-half+lift*.60,size,size,Math.max(1,pitch*.085));ctx.fill();
          ctx.fillStyle='#987888';
          ctx.beginPath();ctx.roundRect(-half+lift*dirX*.13,-half+lift*.25,size,size,Math.max(1,pitch*.085));ctx.fill();
        }
        ctx.drawImage(atlas,tile.tone*frameSize,0,frameSize,frameSize,-half,-half,size,size);
      }
    }
    function animate(time) {
      frame=0;
      if (!visible || document.hidden) return;
      const dt=Math.min(50,time-(lastTime||time-16));lastTime=time;
      const k=1-Math.exp(-dt/(target?58:110));
      px=mix(px,aimX,k);py=mix(py,aimY,k);amount=mix(amount,target,k);
      const moving=Math.abs(amount-target)>.001 || (target && Math.hypot(px-aimX,py-aimY)>.08);
      if(!moving){amount=target;px=aimX;py=aimY;lastTime=0}
      draw();
      if(moving)frame=requestAnimationFrame(animate);
    }
    function request() {
      if(visible && !document.hidden && !frame)frame=requestAnimationFrame(animate);
    }
    function rebuild() {
      width=canvas.clientWidth;height=canvas.clientHeight;
      if(!width||!height)return;
      dpr=Math.min(window.devicePixelRatio||1,2);
      canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
      const cols=Math.max(20,Math.round(width/Math.min(29,Math.max(14,width/48))));
      pitch=width/cols;
      const stage=header.querySelector('.poster-stage');
      const split=stage.offsetLeft;
      const band=parseFloat(getComputedStyle(header).getPropertyValue('--field-height'));
      const rows=Math.ceil(height/pitch);
      tiles=[];
      for(let col=0;col<cols;col++){
        const right=(col+.5)*pitch>=split;
        const top=right ? 0 : height-band;
        const panelRows=right ? rows : Math.ceil(band/pitch);
        for(let row=0;row<panelRows;row++){
          const v=right ? row/Math.max(1,panelRows-1)*.40 : (row+.22)/(band/pitch);
          const wave=Math.sin(col*.24)*.075+Math.cos(col*.5+row*.5)*.022;
          tiles.push({x:(col+.5)*pitch,y:top+(row+.5)*pitch,tone:Math.round(clamp(v+wave)*(shades-1))});
        }
      }
      atlas ||= material();
      draw();
      canvas.classList.add('painted');
    }
    function aim(e) {
      if(reduced.matches)return;
      const bounds=canvas.getBoundingClientRect();
      aimX=e.clientX-bounds.left;aimY=e.clientY-bounds.top;
      if(!amount){px=aimX;py=aimY}
      target=1;request();
    }
    function release(){target=0;request()}
    header.addEventListener('pointermove',e=>{if(e.pointerType!=='touch')aim(e)});
    header.addEventListener('pointerdown',e=>{
      if(e.pointerType==='touch'){clearTimeout(releaseTimer);aim(e);releaseTimer=setTimeout(release,480)}
    });
    header.addEventListener('pointerleave',release);
    header.addEventListener('pointercancel',release);
    reduced.addEventListener('change',()=>{amount=target=0;request()});
    document.addEventListener('visibilitychange',()=>{amount=target=0;lastTime=0;request()});
    new ResizeObserver(rebuild).observe(canvas);
    new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting;
      if(!visible){target=amount=0;lastTime=0;cancelAnimationFrame(frame);frame=0}
      else request();
    }).observe(canvas);
    rebuild();
  }
})();

// Move an ordered two-ink halftone through the original letter shapes.
// Visible lines follow scroll independently; hovering a headline replays the ink pass.
(() => {
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const titles=[...document.querySelectorAll('[data-ink-title]')].map(element=>({
    element, lines:[...element.children], visible:false, entered:0
  }));
  let frame=0;
  const clamp=x=>Math.min(1,Math.max(0,x));
  function update(now) {
    frame=0;
    if(document.hidden || reduced.matches)return;
    let unfinished=false;
    for(const title of titles){
      if(!title.visible)continue;
      title.lines.forEach((line,index)=>{
        const bounds=line.getBoundingClientRect();
        const scroll=clamp((innerHeight*.97-bounds.top)/(innerHeight*.32));
        const elapsed=clamp((now-title.entered-index*95)/720);
        const progress=Math.min(scroll,1-(1-elapsed)**1.7);
        const position=-1076+progress*(bounds.width+136);
        if(progress<1)line.style.setProperty('--ink-x',position.toFixed(2)+'px');
        line.classList.toggle('ink-passing',progress<1);
        if(elapsed<1 && progress<scroll)unfinished=true;
      });
    }
    if(unfinished)frame=requestAnimationFrame(update);
  }
  function request(){if(!frame && !reduced.matches)frame=requestAnimationFrame(update)}
  function replay(title) { title.entered=performance.now();request() }
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      const title=titles.find(item=>item.element===entry.target);
      title.visible=entry.isIntersecting;
      if(title.visible)replay(title);
    }
  });
  for(const title of titles){
    observer.observe(title.element);
    title.element.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')replay(title)});
  }
  window.addEventListener('scroll',request,{passive:true});
  window.addEventListener('resize',request,{passive:true});
  document.addEventListener('visibilitychange',request);
  reduced.addEventListener('change',()=>{
    for(const title of titles){
      for(const line of title.lines)line.classList.remove('ink-passing');
      title.entered=performance.now();
    }
    request();
  });
})();
