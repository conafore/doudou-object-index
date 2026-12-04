'use strict';

const setAwardVisible = (() => {
 const page = $('#design360');
 const controls = $('#award-years');
 const grid = $('#award-grid');
 const hero = $('#award-hero-images');
 const years = [...new Set(awardWorks.map(work => work.year))];
 let selected = '';
 let initialized = false;

 function render() {
  const works = selected ? awardWorks.filter(work => String(work.year)===selected) : awardWorks;
  for (const button of controls.querySelectorAll('button')) {
   button.setAttribute('aria-pressed', String(button.value===selected));
  }
  $('#award-count').textContent = works.length+' 件作品';
  grid.innerHTML = works.map((work,index) => {
   const name = escapeText(work.name);
   return '<article class="award-work"><a href="'+escapeText(work.url)+'" target="_blank" rel="noopener noreferrer">'+
     '<img src="'+work.image+'" width="'+work.width+'" height="'+work.height+'" alt="'+name+'" decoding="async" loading="'+(index<6?'eager':'lazy')+'">'+
     '<div class="award-work-copy"><p>'+work.year+' · '+escapeText(work.award)+'</p><h2>'+name+'</h2>'+
     '<p>'+escapeText(work.creator)+'</p><span>查看获奖档案</span></div></a></article>';
  }).join('');
  if (motion) grid.animate([{opacity:.55,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],{duration:240,easing:'ease-out'});
 }

 function initialize() {
  controls.innerHTML = ['全部年份',...years].map((label,index) => '<button type="button" value="'+(index?label:'')+'" aria-pressed="'+(index===0)+'">'+label+'</button>').join('');
  hero.innerHTML = [2025,2024,2022].map(year=>{
   const work = awardWorks.find(item=>item.year===year);
   return '<img src="'+work.image+'" width="'+work.width+'" height="'+work.height+'" alt="">';
  }).join('');
  controls.addEventListener('click',event=>{
   const button=event.target.closest('button');
   if (button && button.value!==selected) { selected=button.value; render(); }
  });
  render();
 }
 return visible => {
  page.hidden=!visible;
  if (visible && !initialized) { initialized=true; initialize(); }
 };
})();
