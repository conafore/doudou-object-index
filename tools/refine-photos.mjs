// Refine catalogue photos in place: trim loose outer canvases, classify packshot vs scene,
// normalise white backdrops, upscale small sources with Lanczos3 + gentle sharpen,
// and write updated photo-sizes.js + photo-tones.js.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', 'web');
const ctx = {};
vm.runInNewContext(fs.readFileSync(path.join(root, 'products.js'), 'utf8') + ';this.products=products', ctx);
const products = ctx.products;

const TARGET = 1200; // minimum long side for crisp retina display
const MAX = 1600;    // long side cap to keep bundle lean

async function outerWhiteRatio(buf) {
  const { data } = await sharp(buf).resize(120, 120, { fit: 'fill' }).raw().toBuffer({ resolveWithObject: true });
  let white = 0, total = 0;
  const ring = [];
  for (let y = 0; y < 120; y++) for (let x = 0; x < 120; x++) {
    if (x >= 4 && y >= 4 && x < 116 && y < 116) continue;
    const i = (y * 120 + x) * 3;
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const lum = r * .299 + g * .587 + b * .114;
    const chr = Math.max(r, g, b) - Math.min(r, g, b);
    total++;
    if (lum > 235 && chr < 14) {
      white++;
      ring.push([r, g, b]);
    }
  }
  const mean = ring.length
    ? [0, 1, 2].map(c => ring.reduce((s, p) => s + p[c], 0) / ring.length)
    : [255, 255, 255];
  return { ratio: white / total, mean };
}

const tones = {};
const sizes = {};
let n = 0;

for (const product of products) {
  const file = path.join(root, product.image);
  const raw = await sharp(file).removeAlpha().png().toBuffer();
  let inner = raw;
  try { inner = await sharp(raw).trim({ background: '#ffffff', threshold: 10 }).png().toBuffer(); } catch {}

  const { ratio, mean } = await outerWhiteRatio(inner);
  const packshot = ratio > 0.35;
  tones[product.id] = packshot ? 'packshot' : 'scene';

  let img;
  if (packshot) {
    // Lift slightly off-white paper to pure #ffffff so packshots melt into the card surface.
    const gain = mean.map(v => Math.min(1.06, 255 / Math.max(v, 1)));
    const lifted = await sharp(inner).linear(gain, [0, 0, 0]).png().toBuffer();
    let tb;
    try { tb = await sharp(lifted).trim({ background: '#ffffff', threshold: 12 }).png().toBuffer({ resolveWithObject: true }); }
    catch { tb = await sharp(lifted).png().toBuffer({ resolveWithObject: true }); }
    const { width: w, height: h } = tb.info;
    const pad = Math.round(Math.max(w, h) * .06);
    img = sharp(tb.data).extend({ top: pad, bottom: pad, left: pad, right: pad, background: '#ffffff' });
  } else {
    img = sharp(inner);
  }

  const buf = await img.png().toBuffer({ resolveWithObject: true });
  const { width, height } = buf.info;
  const long = Math.max(width, height);
  let pipeline = sharp(buf.data);
  if (long < TARGET) {
    pipeline = pipeline.resize({ ...(width > height ? { width: TARGET } : { height: TARGET }), kernel: 'lanczos3' })
      .sharpen({ sigma: .65, m1: .35, m2: 1.1 });
  } else if (long > MAX) {
    pipeline = pipeline.resize({ ...(width > height ? { width: MAX } : { height: MAX }), kernel: 'lanczos3' })
      .sharpen({ sigma: .45, m1: .25, m2: .75 });
  } else {
    pipeline = pipeline.sharpen({ sigma: .4, m1: .2, m2: .55 });
  }

  const out = await pipeline.webp({ quality: 86, effort: 6, smartSubsample: true }).toBuffer({ resolveWithObject: true });
  sizes[product.id] = [out.info.width, out.info.height];
  fs.writeFileSync(file, out.data);
  if (++n % 40 === 0) console.log(n, 'photos');
}

fs.writeFileSync(path.join(root, 'photo-sizes.js'), "'use strict';\nconst photoSizes = " + JSON.stringify(sizes, null, 2) + ';\n');
fs.writeFileSync(path.join(root, 'photo-tones.js'), "'use strict';\nconst photoTones = " + JSON.stringify(tones, null, 1) + ';\n');
const count = Object.values(tones).reduce((m, t) => (m[t] = (m[t] || 0) + 1, m), {});
console.log('done', n, count);
