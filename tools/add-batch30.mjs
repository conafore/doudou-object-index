import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const require = createRequire('/Users/bytedance/.gemini/antigravity/brain/d789fac4-5cdd-4d39-900a-8ef92b5d4428/scratch/tools/package.json');
const sharp = require('sharp');
const { removeBackground } = require('@imgly/background-removal-node');

const root = '/Users/bytedance/.gemini/antigravity/scratch/doudou-object-index';
const webRoot = path.join(root, 'web');

const ctx = {};
vm.runInNewContext(
  fs.readFileSync(path.join(webRoot, 'products.js'), 'utf8') + ';' +
  fs.readFileSync(path.join(webRoot, 'photo-sizes.js'), 'utf8') + ';' +
  fs.readFileSync(path.join(webRoot, 'photo-tones.js'), 'utf8') + ';' +
  'this.products=products;this.sizes=photoSizes;this.tones=photoTones',
  ctx
);

const products = ctx.products;
const sizes = ctx.sizes;
const tones = ctx.tones;
const existingUrls = new Set(products.map(p => p.url));
const existingIds = new Set(products.map(p => p.id));
const TODAY = '2026-12-02';

async function outerWhiteRatio(buf) {
  const { data } = await sharp(buf).removeAlpha().resize(100, 100, { fit: 'fill' }).raw().toBuffer({ resolveWithObject: true });
  let white = 0, total = 0;
  for (let y = 0; y < 100; y++) for (let x = 0; x < 100; x++) {
    if (x >= 4 && y >= 4 && x < 96 && y < 96) continue;
    const i = (y * 100 + x) * 3;
    total++;
    if (data[i] > 245 && data[i + 1] > 245 && data[i + 2] > 245) white++;
  }
  return white / total;
}

async function matToDewuPackshot(imgBuffer, outPath) {
  const meta = await sharp(imgBuffer).metadata();
  if (Math.max(meta.width || 0, meta.height || 0) < 500) throw new Error('Too small');
  let buf = await sharp(imgBuffer).png().toBuffer();
  const ratio = await outerWhiteRatio(buf);
  if (ratio < 0.78) {
    const outBlob = await removeBackground(new Blob([buf], { type: 'image/png' }));
    const raw = Buffer.from(await outBlob.arrayBuffer());
    const { data, info } = await sharp(raw).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 55) { data[i] = 255; data[i + 1] = 255; data[i + 2] = 255; data[i + 3] = 0; }
    }
    buf = await sharp(data, { raw: info }).flatten({ background: '#ffffff' }).png().toBuffer();
  } else {
    buf = await sharp(buf).flatten({ background: '#ffffff' }).linear([1.02, 1.02, 1.02], [0, 0, 0]).png().toBuffer();
  }
  let trimmed;
  try { trimmed = await sharp(buf).trim({ background: '#ffffff', threshold: 11 }).png().toBuffer({ resolveWithObject: true }); }
  catch { trimmed = await sharp(buf).png().toBuffer({ resolveWithObject: true }); }
  const pad = Math.round(Math.max(trimmed.info.width, trimmed.info.height) * 0.135);
  const out = await sharp(trimmed.data)
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: '#ffffff' })
    .resize(1200, 1200, { fit: 'contain', background: '#ffffff', kernel: 'lanczos3' })
    .sharpen({ sigma: 0.45, m1: 0.25, m2: 0.7 })
    .webp({ quality: 88, effort: 6, smartSubsample: true })
    .toBuffer();
  fs.writeFileSync(outPath, out);
}

const queries = ['east', 'tote+bag', 'ceramic+mug', 'notebook', 'scarf', 'frida+kahlo', 'japanese', 'keyring', 'art+deco', 'pin'];
const seenPaths = new Set();
const added = [];

for (const q of queries) {
  if (added.length >= 30) break;
  try {
    const res = await fetch(`https://www.vam.ac.uk/shop/search?q=${q}`, { headers: { 'User-Agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(8000) });
    if (!res.ok) continue;
    const html = await res.text();
    const links = [...new Set([...html.matchAll(/href="(\/shop\/[^"]+\.html)"/g)].map(m => m[1]))]
      .filter(p => !/delivery|faq|terms|contact|\/books\/|gift-voucher|membership/.test(p));

    for (const p of links) {
      if (added.length >= 30) break;
      if (seenPaths.has(p)) continue;
      seenPaths.add(p);
      const fullUrl = 'https://www.vam.ac.uk' + p;
      if (existingUrls.has(fullUrl)) continue;
      const slug = p.split('/').pop().replace('.html', '').replace(/[^a-z0-9-]/gi, '-').toLowerCase().slice(0, 36);
      const id = `vam-${slug}`;
      if (existingIds.has(id)) continue;

      try {
        const pdpRes = await fetch(fullUrl, { headers: { 'User-Agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(8000) });
        if (!pdpRes.ok) continue;
        const pdp = await pdpRes.text();
        const titleM = pdp.match(/<h1[^>]*>([^<]+)<\/h1>/);
        const imgM = pdp.match(/(https:\/\/www\.vam\.ac\.uk\/dw\/image\/v2\/bdfc_prd\/on\/demandware\.static\/-\/Sites-VAM_MasterShop\/default\/[^"?]+\.(?:jpg|png))/);
        if (!titleM || !imgM) continue;
        const title = titleM[1].replace(/&amp;/g, '&').replace(/&ndash;/g, '–').replace(/&#39;/g, "'").trim();

        const imgRes = await fetch(imgM[1] + '?sw=1200&sh=1200&sm=fit', { headers: { 'User-Agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(10000) });
        if (!imgRes.ok) continue;
        const imgBuf = Buffer.from(await imgRes.arrayBuffer());
        const relPath = `assets/catalogue/${id}.webp`;
        await matToDewuPackshot(imgBuf, path.join(webRoot, relPath));

        const category = /mug|cup|teapot|coaster|plate|bowl/i.test(title) ? '桌面生活'
          : /tote|bag|pouch|purse/i.test(title) ? '布艺袋包'
          : /keyring|charm|cap|scarf|brooch|bracelet|necklace|earring/i.test(title) ? '随身配件'
          : /postcard|notebook|stationery|pen|pencil|journal|card/i.test(title) ? '纸品文具' : '文创纪念';
        const topic = /mug|cup|teapot/i.test(title) ? 'tea-brand' : 'artist-ip';

        const product = {
          id,
          name: `V&A · ${title}`,
          category,
          topic,
          premium: true,
          newThisWeek: true,
          tags: ['潮流文创', '馆藏联名', '设计周边'],
          channel: '设计馆商店',
          kind: '馆藏联名',
          metric: '来源',
          value: 'V&A 官方商店',
          image: relPath,
          caption: '标准白底商品图',
          evidence: `${TODAY} 严选潮流文创周边上新，并完成 1200×1200 得物级纯白底标准化处理。`,
          idea: '源自国际艺术设计馆官方联名与衍生系列，适合参考图形转译、材质工艺与礼赠定位。',
          sample: '打样可参考官方实物比例与表面工艺处理，保持纯白底展示调性。',
          url: fullUrl,
          source: 'V&A Shop · 官方商品页',
          observedAt: TODAY,
          cataloguedAt: TODAY
        };
        added.push(product);
        existingUrls.add(fullUrl);
        existingIds.add(id);
        console.log(`[${added.length}/30]`, id, '|', title);
      } catch {}
    }
  } catch {}
}

for (const p of added.slice().reverse()) {
  products.unshift(p);
  sizes[p.id] = [1200, 1200];
  tones[p.id] = 'packshot';
}

fs.writeFileSync(
  path.join(webRoot, 'products.js'),
  "'use strict';\nconst marketUrl = 'https://fxg.jinritemai.com/ffa/bu/NewBusinessCenter/search';\nconst referenceImages = {};\nconst products = " + JSON.stringify(products, null, 2) + ";\n"
);
fs.writeFileSync(path.join(webRoot, 'photo-sizes.js'), "'use strict';\nconst photoSizes = " + JSON.stringify(sizes, null, 2) + ";\n");
fs.writeFileSync(path.join(webRoot, 'photo-tones.js'), "'use strict';\nconst photoTones = " + JSON.stringify(tones, null, 1) + ";\n");
console.log('Done! Added:', added.length, 'Total pool:', products.length);
