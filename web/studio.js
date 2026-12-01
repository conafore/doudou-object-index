'use strict';

(() => {
  const studio = document.querySelector('#studio');
  const pool = document.querySelector('#selection-view');
  const find = selector => studio.querySelector(selector);
  const canvas = find('#studio-canvas');
  const ctx = canvas.getContext('2d');
  const size = canvas.width;
  const carrierSelect = find('#studio-carrier');
  const params = find('#studio-params');
  const pngButton = find('#studio-export');
  const centered = { x: 50, y: 50, scale: 23, rotate: 0 };
  const carriers = new Map([...studioTemplates, ...products].map(p => [p.id, p]));
  const finishes = {
    uv: ['UV 彩印', 'matte UV color printing'],
    silkscreen: ['极简丝印', 'single-color screen printing'],
    foil: ['金属烫金', 'metallic gold foil stamping'],
    embroidery: ['微标刺绣', 'satin-stitch embroidery'],
    oled: ['屏幕点亮', 'illuminated OLED graphic']
  };
  const axes = [
    ['scale', '缩放', 10, 62, '%'], ['rotate', '旋转', -45, 45, '°'],
    ['x', '水平', 0, 100, '%'], ['y', '垂直', 0, 100, '%']
  ];
  const brandArt = {id: 'doudou', name: '兜兜 IP', image: 'assets/studio-doudou.webp'};
  const patterns = new Map([brandArt, ...studioStamps].map(item => [item.id, item]));
  let carrier, baseImage, artwork, processed, stampId = brandArt.id, uploadName = '', finish = 'uv';
  let place = { ...centered }, baseRequest = 0, artRequest = 0, drawing = 0, drag;
  let initializing = true, loadingArt = false, baseError = false;

  function svgUrl(svg) { return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); }
  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('无法读取图片'));
      img.src = src;
    });
  }
  function makeGroup(label, items) {
    const group = document.createElement('optgroup');
    group.label = label;
    for (const item of items) group.append(new Option(item.name, item.id));
    carrierSelect.append(group);
  }
  function renderControls() {
    makeGroup('白底载体 · ' + studioTemplates.length, studioTemplates);
    makeGroup('选品池 · ' + products.length, products);
    for (const item of studioStamps) {
      const button = document.createElement('button'), image = new Image();
      button.type = 'button'; button.dataset.stamp = item.id;
      button.setAttribute('aria-label', item.name); button.title = item.name;
      image.src = svgUrl(item.svg); image.alt = ''; button.append(image);
      find('#studio-stamps').append(button);
    }
    for (const [id, [label]] of Object.entries(finishes)) {
      const button = document.createElement('button');
      button.type = 'button'; button.dataset.finish = id; button.textContent = label;
      find('#studio-finishes').append(button);
    }
    for (const [key, label, min, max] of axes) {
      const row = document.createElement('label'), value = document.createElement('output');
      const input = document.createElement('input');
      input.type = 'range'; input.min = min; input.max = max; input.id = 'studio-axis-' + key;
      input.setAttribute('aria-label', label); input.dataset.axis = key;
      value.htmlFor = input.id; value.id = 'studio-value-' + key;
      row.append(label, value, input); find('#studio-sliders').append(row);
    }
  }
  function payload() {
    return {
      endpoint_hook: '/api/v1/rd-demo/generate-concept',
      carrier_sku: carrier.id,
      carrier_name: carrier.name,
      craft_finish: finishes[finish][0],
      placement: { ...place },
      ip_asset: uploadName || 'preset:' + stampId,
      prompt_blueprint: 'Studio product photograph of ' + carrier.name +
        ' on a white background, applying the supplied artwork with ' + finishes[finish][1] +
        ', following the product surface and original lighting.'
    };
  }
  function showParams() {
    if (carrier && params.open) find('#studio-json').textContent = JSON.stringify(payload(), null, 2);
  }
  function syncPosition() {
    for (const [key,,,, unit] of axes) {
      find('#studio-axis-' + key).value = place[key];
      find('#studio-value-' + key).value = place[key] + unit;
    }
    showParams();
  }
  function syncControls() {
    for (const button of studio.querySelectorAll('[data-stamp]'))
      button.setAttribute('aria-pressed', String(button.dataset.stamp === stampId));
    for (const button of studio.querySelectorAll('[data-finish]'))
      button.setAttribute('aria-pressed', String(button.dataset.finish === finish));
    const name = uploadName || patterns.get(stampId)?.name || '';
    find('#studio-art-name').textContent = name + ' · 支持 PNG、SVG、JPG';
    showParams();
  }
  function ready() { return baseImage && artwork && !loadingArt && !baseError; }
  function updateStatus() {
    pngButton.disabled = !ready();
    const message = find('#studio-message');
    message.hidden = !!baseImage && (!!artwork || loadingArt);
    message.textContent = baseError ? '载体图片未能读取，请切换载体或重试' :
      (!artwork && !loadingArt ? '请选择图案' : '正在载入预览…');
  }
  function renderArt() {
    if (!artwork) return;
    // Preserve the original proportions, including tall and very wide artwork.
    const buffer = document.createElement('canvas');
    const ratio = Math.min(1, 840 / Math.max(artwork.width, artwork.height));
    buffer.width = Math.max(1, Math.round(artwork.width * ratio));
    buffer.height = Math.max(1, Math.round(artwork.height * ratio));
    const brush = buffer.getContext('2d');
    brush.drawImage(artwork, 0, 0, buffer.width, buffer.height);
    if (finish === 'foil' || finish === 'silkscreen') {
      const pixels = brush.getImageData(0, 0, buffer.width, buffer.height);
      for (let i = 0; i < pixels.data.length; i += 4) {
        if (!pixels.data[i + 3]) continue;
        const data = pixels.data;
        const gray = (data[i] * .299 + data[i+1] * .587 + data[i+2] * .114) / 255;
        if (finish === 'silkscreen') {
          data[i] = 27 + 216*gray; data[i+1] = 32 + 211*gray; data[i+2] = 39 + 204*gray;
        } else {
          const x = (i / 4 % buffer.width) / buffer.width, y = Math.floor(i / 4 / buffer.width) / buffer.height;
          const light = .5 + .5 * Math.cos((x * 2.1 + y) * Math.PI);
          data[i] = 135 + 92 * light + 26 * gray;
          data[i+1] = 91 + 83 * light + 56 * gray;
          data[i+2] = 37 + 65 * light + 83 * gray;
        }
      }
      brush.putImageData(pixels, 0, 0);
    } else if (finish === 'embroidery') {
      brush.globalCompositeOperation = 'source-atop';
      const step = Math.max(2, buffer.width / 70);
      for (let x = -buffer.height; x < buffer.width; x += step) {
        brush.strokeStyle = 'rgba(255,255,255,.4)'; brush.lineWidth = step * .34;
        brush.beginPath(); brush.moveTo(x, buffer.height); brush.lineTo(x + buffer.height, 0); brush.stroke();
      }
    }
    processed = buffer;
  }
  function paint() {
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, size, size);
    if (!baseImage) return;
    const ratio = size * .94 / Math.max(baseImage.width, baseImage.height);
    const w = baseImage.width * ratio, h = baseImage.height * ratio;
    ctx.drawImage(baseImage, (size-w)/2, (size-h)/2, w, h);
    if (!processed) return;
    const width = size * place.scale / 100, height = width * processed.height / processed.width;
    ctx.save();
    ctx.translate(size * place.x / 100, size * place.y / 100);
    ctx.rotate(place.rotate * Math.PI / 180);
    if (finish === 'uv' || finish === 'silkscreen') {
      ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = finish === 'uv' ? .95 : .88;
    } else if (finish === 'oled') {
      ctx.shadowColor = '#69c7e1'; ctx.shadowBlur = Math.max(7, width * .045);
    } else if (finish === 'embroidery') {
      ctx.shadowColor = 'rgba(40,35,32,.30)'; ctx.shadowBlur = 3; ctx.shadowOffsetY = 2;
    }
    ctx.drawImage(processed, -width/2, -height/2, width, height);
    ctx.restore();
  }
  function redraw() {
    if (drawing) return;
    drawing = requestAnimationFrame(() => { drawing = 0; paint(); });
  }
  async function setCarrier(id) {
    carrier = carriers.get(id) || studioTemplates[0];
    carrierSelect.value = carrier.id; place = { ...(carrier.zone || centered) };
    find('#studio-caption').textContent = (carrier.zone ? '白底载体' : '选品池') + ' / ' + carrier.name + (!carrier.zone && photoLabel(carrier).startsWith('AI') ? ' · ' + photoLabel(carrier) : '');
    const request = ++baseRequest;
    baseImage = null; baseError = false; updateStatus(); syncPosition(); redraw();
    try {
      const image = await loadImage(carrier.image);
      if (request !== baseRequest) return;
      baseImage = image;
    } catch {
      if (request !== baseRequest) return;
      baseError = true;
    }
    updateStatus(); redraw();
  }

  async function readArtwork(file) {
    if (!file.size || file.size > 25 * 1024 * 1024) throw new Error('请选择 25 MB 以内的非空图片');
    let image;
    if (file.type === 'image/svg+xml' || /\.svg$/i.test(file.name)) {
      // Decode SVG as a static image document, isolated from the page DOM.
      const source = await file.text(), doc = new DOMParser().parseFromString(source, 'image/svg+xml');
      if (doc.documentElement.localName !== 'svg' || doc.querySelector('parsererror,script,foreignObject'))
        throw new Error('请选择有效的静态 SVG 文件');
      image = await loadImage(svgUrl(source));
    } else {
      if (!['image/png','image/jpeg'].includes(file.type) && !/\.(jpe?g|png)$/i.test(file.name))
        throw new Error('请选择 PNG、SVG 或 JPG 图片');
      const url = URL.createObjectURL(file);
      try { image = await loadImage(url); } finally { URL.revokeObjectURL(url); }
    }
    // The same local bitmap serves preview and export, without storing uploaded files.
    const bitmap = document.createElement('canvas');
    const scale = Math.min(1, 1600 / Math.max(image.naturalWidth, image.naturalHeight));
    bitmap.width = Math.max(1, Math.round(image.naturalWidth * scale));
    bitmap.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const brush = bitmap.getContext('2d');
    brush.drawImage(image, 0, 0, bitmap.width, bitmap.height);
    brush.getImageData(0, 0, 1, 1);
    return bitmap;
  }
  async function setArt(preset, file) {
    const request = ++artRequest;
    loadingArt = true; updateStatus();
    try {
      const image = file ? await readArtwork(file) : await loadImage(preset.image || svgUrl(preset.svg));
      if (request !== artRequest) return;
      artwork = image; stampId = file ? '' : preset.id; uploadName = file ? file.name : '';
      renderArt(); syncControls(); redraw();
    } catch (err) {
      if (request === artRequest) notify(err instanceof Error && err.name === 'Error' ? err.message : '图案读取失败，请换一张本地图片');
    } finally {
      if (request === artRequest) { loadingArt = false; updateStatus(); }
    }
  }
  function currentFilename() { return carrier.name + '－' + finishes[finish][0]; }
  function download(blob, extension, filename = currentFilename()) {
    const link = document.createElement('a');
    link.download = filename + '.' + extension;
    link.href = URL.createObjectURL(blob);
    document.body.append(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 5000);
  }
  function replaceRoute(id) {
    const hash = '#studio/' + encodeURIComponent(id);
    if (location.hash !== hash) history.replaceState(history.state, '', hash);
  }
  function setPageNavigation(active, skipHref, skipLabel) {
    document.querySelectorAll('.head-inner nav a').forEach(link => {
      if (link.matches(active)) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    $('.skip').href = skipHref;
    $('.skip').textContent = skipLabel;
  }
  function enterStudio(id) {
    if ($('#dialog').open) {
      clearTimeout(dismissTimer); photoTransition?.skipTransition();
      $('#dialog').close(); $('#dialog').classList.remove('leaving');
      document.body.classList.remove('lock'); lastModal = null; state.modal = null;
    }
    const entering = studio.hidden;
    setTrendsVisible(false);
    setAwardVisible(false);
    pool.hidden = true; studio.hidden = false; $('footer.shell').hidden = true;
    setPageNavigation('.studio-link', '#studio-title', '跳到打样工坊');
    if (initializing) {
      initializing = false; renderControls(); syncControls(); setArt(brandArt);
    }
    if (!carrier || (id && id !== carrier.id) || baseError) setCarrier(id || carrier?.id || studioTemplates[0].id);
    if (entering) {
      window.scrollTo({top: 0, behavior: 'instant'}); find('#studio-title').focus({preventScroll:true});
    }
  }
  function route() {
    const match = location.hash.match(/^#studio(?:\/([\w-]+))?$/);
    if (match) { enterStudio(match[1]); return; }
    if (location.hash === '#studio-title' && !studio.hidden) return;
    if (location.hash === '#design360' || location.hash === '#design360-title') {
      const entering = $('#design360').hidden;
      setTrendsVisible(false);
      studio.hidden = true; pool.hidden = true; $('footer.shell').hidden = true;
      setAwardVisible(true);
      setPageNavigation('.topic-award-link', '#design360-title', '跳到文创设计特辑');
      if (entering) {
        window.scrollTo({top:0,behavior:'instant'});
        $('#design360-title').focus({preventScroll:true});
      }
      return;
    }
    if (location.hash === '#trends' || location.hash === '#trends-title') {
      const entering = $('#trends').hidden;
      setAwardVisible(false);
      studio.hidden = true; pool.hidden = true; $('footer.shell').hidden = true;
      setTrendsVisible(true);
      setPageNavigation('.trends-link', '#trends-title', '跳到趋势线索');
      if (entering) {
        window.scrollTo({top:0,behavior:'instant'});
        $('#trends-title').focus({preventScroll:true});
      }
      return;
    }
    const cover = $('#gallery'), catalog = $('#catalog');
    const galleryOpen = location.hash === '#gallery' || location.hash === '#cover-title' && !cover.hidden && !pool.hidden;
    const changingPage = !studio.hidden || !$('#trends').hidden || !$('#design360').hidden || galleryOpen === cover.hidden;
    setTrendsVisible(false);
    setAwardVisible(false);
    studio.hidden = true; pool.hidden = false; $('footer.shell').hidden = false;
    cover.hidden = !galleryOpen; catalog.hidden = galleryOpen;
    const galleryEditions = $('#gallery-editions');
    const editionStrip = $('.edition-strip');
    galleryEditions.hidden = !galleryOpen;
    if (galleryOpen && !galleryEditions.contains(editionStrip)) galleryEditions.append(editionStrip);
    if (!galleryOpen && !catalog.contains(editionStrip)) $('#collection-context').before(editionStrip);
    setPageNavigation(galleryOpen ? '.gallery-link' : '.catalog-link',
      galleryOpen ? '#cover-title' : '#catalog', galleryOpen ? '跳到动态画廊' : '跳到选品列表');
    if (changingPage) {
      window.scrollTo({top:0, behavior:'instant'});
      $(galleryOpen ? '#cover-title' : '#catalog-title').focus({preventScroll:true});
    }
  }
  window.addEventListener('hashchange', route);
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="#studio"]');
    if (!link || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    if (link.hash === location.hash) route(); // A saved item can reopen its current carrier.
    else if (link.hash === '#studio' && !studio.hidden) { e.preventDefault(); enterStudio(); }
  });
  carrierSelect.addEventListener('change', () => {
    replaceRoute(carrierSelect.value); setCarrier(carrierSelect.value);
  });
  studio.addEventListener('click', e => {
    const button = e.target.closest('button');
    if (!button) return;
    if (button.dataset.stamp) setArt(patterns.get(button.dataset.stamp));
    if (button.dataset.finish) { finish = button.dataset.finish; renderArt(); syncControls(); redraw(); }
    if (button.id === 'studio-reset') { place = { ...(carrier.zone || centered) }; syncPosition(); redraw(); }
  });
  find('#studio-file').addEventListener('change', e => {
    const file = e.target.files[0]; e.target.value = ''; if (file) setArt(null, file);
  });
  find('#studio-sliders').addEventListener('input', e => {
    if (!e.target.dataset.axis) return;
    place[e.target.dataset.axis] = Number(e.target.value); syncPosition(); redraw();
  });
  canvas.addEventListener('pointerdown', e => {
    if (!ready() || drag || e.button !== 0) return;
    const rect = canvas.getBoundingClientRect();
    drag = { id:e.pointerId, x:e.clientX, y:e.clientY, px:place.x, py:place.y, size:rect.width };
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', e => {
    if (drag?.id !== e.pointerId) return;
    const limit = v => Math.round(Math.max(0, Math.min(100, v)));
    place.x = limit(drag.px + (e.clientX-drag.x) * 100 / drag.size);
    place.y = limit(drag.py + (e.clientY-drag.y) * 100 / drag.size);
    syncPosition(); redraw();
  });
  canvas.addEventListener('lostpointercapture', () => { drag = null; });
  pngButton.addEventListener('click', () => {
    if (!ready()) return;
    paint();
    const filename = currentFilename();
    canvas.toBlob(blob => { if (blob) download(blob, 'png', filename); else notify('图片导出失败，请重试'); }, 'image/png');
  });
  params.addEventListener('toggle', showParams);
  find('#studio-download-json').addEventListener('click', () => {
    download(new Blob([JSON.stringify(payload(), null, 2)], {type:'application/json'}), 'json');
  });
  find('#studio-copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(JSON.stringify(payload(), null, 2)); notify('已复制渲染参数'); }
    catch {
      const range = document.createRange(); range.selectNodeContents(find('#studio-json'));
      const selection = window.getSelection(); selection.removeAllRanges(); selection.addRange(range);
      notify('参数已选中，可复制或导出 JSON');
    }
  });
  route();
})();
