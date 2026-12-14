'use strict';

// Masonry owns layout. Preserve one observer as filters replace the visible cards.
function createSampleGallery(grid) {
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

  return function refreshGallery() {
    waterfall.reloadItems();
    layoutWaterfall();
  };
}
