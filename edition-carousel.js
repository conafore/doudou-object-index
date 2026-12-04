'use strict';

function mountEditionCarousel() {
  const strip = document.querySelector('.edition-strip');
  const viewport = strip.querySelector('.edition-window');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const slider = EmblaCarousel(viewport, {loop: true, align: 'start', duration: 30});
  const toggle = strip.querySelector('.edition-play');
  const dialog = document.querySelector('#dialog');
  let paused = motion.matches;
  let visible = false;
  let hovering = false;
  let dragging = false;
  let timer;

  function schedule() {
    clearTimeout(timer);
    toggle.textContent = paused ? '▶' : 'Ⅱ';
    toggle.setAttribute('aria-label', paused ? '播放专题轮播' : '暂停专题轮播');
    const focus = document.activeElement;
    const usingStrip = focus !== toggle && (hovering || strip.contains(focus));
    if (paused || !visible || usingStrip || dragging || document.hidden || dialog.open) return;
    timer = setTimeout(() => slider.scrollNext(motion.matches), 4800);
  }

  strip.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => {
      if (button.dataset.step === '1') slider.scrollNext(motion.matches);
      else slider.scrollPrev(motion.matches);
    });
  });
  toggle.addEventListener('click', () => { paused = !paused; schedule(); });
  slider.on('pointerDown', () => { dragging = true; schedule(); });
  slider.on('pointerUp', () => { dragging = false; schedule(); });
  slider.on('select', schedule).on('reInit', schedule);
  strip.addEventListener('pointerenter', event => { hovering = event.pointerType === 'mouse'; schedule(); });
  strip.addEventListener('pointerleave', () => { hovering = false; schedule(); });
  strip.addEventListener('focusin', schedule);
  strip.addEventListener('focusout', () => queueMicrotask(schedule));
  motion.addEventListener('change', () => { paused = motion.matches; schedule(); });
  document.addEventListener('visibilitychange', schedule);
  new MutationObserver(schedule).observe(dialog, {attributes:true, attributeFilter:['open']});
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule(); }).observe(viewport);
  schedule();
}
