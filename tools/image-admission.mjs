import sharp from 'sharp';

const white = '#ffffff';
const inputOptions = {limitInputPixels: 28_000_000, failOn: 'error'};
const sampleSize = 120;

async function silhouette(image) {
  const {data} = await sharp(image).removeAlpha().resize(sampleSize, sampleSize, {fit: 'fill'})
    .toColourspace('srgb').raw().toBuffer({resolveWithObject: true});
  const mask = new Uint8Array(sampleSize ** 2);
  let count = 0;
  let border = 0;
  let stainedBorder = 0;
  let left = sampleSize, top = sampleSize, right = -1, bottom = -1;
  for (let y = 0; y < sampleSize; y++) {
    for (let x = 0; x < sampleSize; x++) {
      const i = y * sampleSize + x;
      const foreground = Math.min(...data.subarray(i * 3, i * 3 + 3)) < 230;
      if (Math.min(x, y, sampleSize - 1 - x, sampleSize - 1 - y) < 4) {
        border++;
        if (foreground) stainedBorder++;
      }
      if (!foreground) continue;
      mask[i] = 1;
      count++;
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
    }
  }

  const components = [];
  for (let i = 0; i < mask.length; i++) {
    if (!mask[i]) continue;
    const queue = [i];
    mask[i] = 0;
    let x0 = sampleSize, y0 = sampleSize, x1 = -1, y1 = -1;
    for (let cursor = 0; cursor < queue.length; cursor++) {
      const current = queue[cursor];
      const x = current % sampleSize, y = Math.floor(current / sampleSize);
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      y0 = Math.min(y0, y);
      y1 = Math.max(y1, y);
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx, ny = y + dy;
          if (nx < 0 || nx >= sampleSize || ny < 0 || ny >= sampleSize) continue;
          const next = ny * sampleSize + nx;
          if (mask[next]) {
            mask[next] = 0;
            queue.push(next);
          }
        }
      }
    }
    components.push({area: queue.length, x0, y0, x1, y1});
  }
  components.sort((a, b) => b.area - a.area);
  const [primary, other] = components;
  const largest = primary?.area || 1;
  const detached = primary && components.slice(1).some(c => c.area >= 7 &&
    (c.x1 < primary.x0 - 4 || c.x0 > primary.x1 + 4 || c.y1 < primary.y0 - 4 || c.y0 > primary.y1 + 4));
  const clipped = left <= 1 || top <= 1 || right >= sampleSize - 2 || bottom >= sampleSize - 2;
  const width = right - left + 1, height = bottom - top + 1;
  return {fill: Math.max(width, height) / sampleSize, clipped, detached,
    area: count / mask.length, outside: (count - largest) / Math.max(1, count),
    secondary: (other?.area || 0) / largest, borderWhite: 1 - stainedBorder / border};
}

async function readSourcePhoto(input, standard) {
  const source = sharp(input, inputOptions);
  const meta = await source.metadata();
  if (!['jpeg', 'png', 'webp', 'avif', 'heif'].includes(meta.format) || (meta.pages ?? 1) !== 1) {
    throw new Error('unsupported-photo');
  }
  if (Math.min(meta.width ?? 0, meta.height ?? 0) < standard.minSourceDimension) {
    throw new Error('source-too-small');
  }

  return source.rotate().toColourspace('srgb');
}

export async function prepareScenePhoto(input, standard) {
  const source = await readSourcePhoto(input, standard);
  const image = await source.flatten({background: white}).png().toBuffer();
  const sample = await sharp(image).resize(480, 480, {fit: 'inside', withoutEnlargement: true})
    .greyscale().png().toBuffer();
  const {sharpness} = await sharp(sample).stats();
  if (sharpness < standard.minSharpness) throw new Error('soft-focus');
  return sharp(image).resize(1600, 1600, {fit: 'inside', withoutEnlargement: true})
    .webp({quality: 91, effort: 4}).toBuffer({resolveWithObject: true});
}

export async function preparePackshot(input, standard, {allowMatting = false} = {}) {
  const source = await readSourcePhoto(input, standard);
  const oriented = await source.png().toBuffer();
  let flat = await sharp(oriented).flatten({background: white}).png().toBuffer();
  let subject = await silhouette(flat);
  if (subject.borderWhite < standard.minOuterWhiteRatio || subject.fill > 0.95) {
    if (!allowMatting) throw new Error('unclean-background');
    const {removeBackground} = await import('@imgly/background-removal-node');
    const result = await removeBackground(new Blob([oriented], {type: 'image/png'}));
    flat = await sharp(Buffer.from(await result.arrayBuffer()), inputOptions)
      .flatten({background: white}).toColourspace('srgb').png().toBuffer();
    subject = await silhouette(flat);
  }
  if (subject.area < 0.012 || subject.area > 0.57 || subject.fill > 0.95 || subject.detached || subject.clipped ||
      subject.borderWhite < standard.minOuterWhiteRatio || subject.outside > 0.19 || subject.secondary > 0.14) {
    throw new Error('unclear-subject-or-cutout');
  }

  const trimmed = await sharp(flat).trim({background: white, threshold: 19}).png().toBuffer({resolveWithObject: true});
  const {width, height} = trimmed.info;
  if (Math.max(width, height) < standard.minSubjectDimension || Math.min(width, height) < 70) {
    throw new Error('insufficient-subject-detail');
  }
  const detail = await sharp(trimmed.data).resize({width: 480, height: 480, fit: 'inside', withoutEnlargement: true})
    .greyscale().png().toBuffer();
  const {sharpness} = await sharp(detail).stats();
  if (sharpness < standard.minSharpness) throw new Error('soft-focus');

  const [canvas] = standard.canvasSize;
  const fit = Math.round(canvas * 0.79);
  const resized = await sharp(trimmed.data).resize(fit, fit, {fit: 'inside', kernel: 'lanczos3'})
    .toBuffer({resolveWithObject: true});
  const hpad = canvas - resized.info.width;
  const vpad = canvas - resized.info.height;
  const result = await sharp(resized.data).extend({
    left: Math.floor(hpad / 2), right: Math.ceil(hpad / 2),
    top: Math.floor(vpad / 2), bottom: Math.ceil(vpad / 2), background: white
  }).webp({quality: 90, effort: 4}).toBuffer();
  const output = await silhouette(result);
  const [min, max] = standard.objectFillRatio;
  if (output.fill < min || output.fill > max || output.borderWhite < 0.99 || output.secondary > 0.14) {
    throw new Error('packshot-quality-check');
  }
  return result;
}

export async function imageSignature(buffer) {
  const small = await sharp(buffer).flatten({background: white})
    .trim({background: white, threshold: 19}).resize(9, 8, {fit: 'fill'})
    .toColourspace('srgb').raw().toBuffer();
  let bits = 0n;
  const color = [0, 0, 0];
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 9; x++) {
      const i = (y * 9 + x) * 3;
      for (let c = 0; c < 3; c++) color[c] += small[i + c] / 72;
      if (x === 8) continue;
      const gray = small[i] * 0.299 + small[i + 1] * 0.587 + small[i + 2] * 0.114;
      const next = small[i + 3] * 0.299 + small[i + 4] * 0.587 + small[i + 5] * 0.114;
      bits = (bits << 1n) | BigInt(gray > next);
    }
  }
  return {bits, color};
}

export function sameImage(a, b) {
  if (a.color.some((v, i) => Math.abs(v - b.color[i]) > 11)) return false;
  let diff = a.bits ^ b.bits;
  for (let count = 0; diff; count++) {
    if (count === 4) return false;
    diff &= diff - 1n;
  }
  return true;
}
