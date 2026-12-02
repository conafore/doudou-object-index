import {readFile, writeFile, rename, access} from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import {imageSignature, preparePackshot, prepareScenePhoto, sameImage} from './image-admission.mjs';

const web = path.resolve(import.meta.dirname, '../web');
const config = await readJson(path.join(import.meta.dirname, 'aihot-curation-config.json'));
const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const batchIndex = args.indexOf('--batch');
const batchPath = batchIndex === -1 ? null : args[batchIndex + 1];
if ((batchIndex >= 0 && (!batchPath || batchPath.startsWith('--'))) ||
    args.some((arg, i) => !['--dry-run', '--batch'].includes(arg) && (batchIndex < 0 || i !== batchIndex + 1))) {
  throw new Error('Usage: node tools/aihot-daily-sync.mjs [--dry-run] [--batch path-to-local-reviewed.json]');
}

const today = new Intl.DateTimeFormat('sv-SE', {timeZone: 'Asia/Shanghai'}).format(new Date());
const rejected = new RegExp(config.rejectPattern, 'iu');
const allowedShop = url => url.hostname === 'www.vam.ac.uk';
const allowedVamImage = url => allowedShop(url) && url.pathname.startsWith('/dw/image/');
const allowedXhsImage = url => url.hostname.endsWith('.xhscdn.com') && !url.pathname.includes('/avatar');
const allowedDouyinImage = url => /(^|\.)douyinpic\.com$|(^|\.)bytedance\.com$|(^|\.)ecombdimg\.com$/i
  .test(url.hostname) && !url.pathname.includes('/avatar');
const clean = (value, max = 180) => typeof value === 'string'
  ? value.replace(/[<>\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max) : '';
const titleKey = value => clean(value, 500).normalize('NFKC').toLowerCase()
  .replace(/^v\s*&\s*a[\s·｜]*/i, '').replace(/[^\p{L}\p{N}]/gu, '');
const decode = value => value.replace(/&(amp|quot|apos|lt|gt|nbsp|ndash|mdash|#39);/g, (_, entity) => (
  {amp:'&', quot:'"', apos:"'", lt:'<', gt:'>', nbsp:' ', ndash:'–', mdash:'—', '#39':"'"}[entity]
));

async function readJson(file) {
  return JSON.parse(await readFile(file, 'utf8'));
}

function secureUrl(value) {
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.port || url.username || url.password) throw new Error('untrusted-url');
  return url;
}

function socialUrl(value, channel) {
  const url = secureUrl(value);
  if (channel === '小红书' && url.hostname === 'www.xiaohongshu.com') {
    const id = url.pathname.match(/^\/(?:explore|search_result|discovery\/item)\/([a-f0-9]{24})\/?$/i)?.[1];
    if (id) return 'https://www.xiaohongshu.com/explore/' + id.toLowerCase();
  }
  if (channel === '抖店' && url.hostname === 'item.douyin.com' && /^\/\d{10,25}\/?$/.test(url.pathname)) {
    return url.origin + url.pathname.replace(/\/$/, '');
  }
  throw new Error('no-direct-product-source');
}

function urlKey(value) {
  try {
    const url = secureUrl(value);
    return url.hostname === 'www.xiaohongshu.com' ? socialUrl(value, '小红书') :
      url.origin + url.pathname.replace(/\/$/, '') + (url.hostname === 'fxg.jinritemai.com' ? url.search : '');
  } catch {
    return value;
  }
}

async function download(value, allowed, maxBytes) {
  let url = secureUrl(value);
  for (let hop = 0; hop < 4; hop++) {
    if (!allowed(url)) throw new Error('untrusted-source');
    const response = await fetch(url, {redirect: 'manual', signal: AbortSignal.timeout(12000)});
    if ([301, 302, 303, 307, 308].includes(response.status)) {
      await response.body?.cancel();
      url = secureUrl(new URL(response.headers.get('location'), url));
      continue;
    }
    if (!response.ok) throw new Error('source-http-' + response.status);
    const chunks = [];
    let length = 0;
    for await (const chunk of response.body) {
      length += chunk.length;
      if (length > maxBytes) throw new Error('source-too-large');
      chunks.push(chunk);
    }
    return Buffer.concat(chunks);
  }
  throw new Error('source-redirect-limit');
}

const html = async url => (await download(url, allowedShop, 2_500_000)).toString('utf8');
const metadata = (markup, kind) => {
  for (const [, blob] of markup.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const parsed = JSON.parse(blob);
      const match = [parsed, ...(Array.isArray(parsed['@graph']) ? parsed['@graph'] : [])]
        .find(item => item?.['@type'] === kind);
      if (match) return match;
    } catch {
      continue;
    }
  }
};

function shopCategory(title) {
  if (/tote|bag|pouch|scarf/i.test(title)) return '随身配件';
  if (/calendar|notebook|stationery|postcard|bookmark|pencil/i.test(title)) return '纸品文具';
  if (/cup|mug|tray|desk|coaster/i.test(title)) return '桌面生活';
  return '文创纪念';
}

function socialCandidate(record) {
  if (record.triage?.decision !== 'pass') throw new Error('content-filter');
  const url = socialUrl(record.url, record.channel);
  const title = clean(record.title);
  const excerpt = clean(record.excerpt, 480);
  const evidence = record.imageEvidence;
  const photo = clean(evidence?.description, 280);
  if (!title || !excerpt || !photo || evidence.subjectComplete !== true || evidence.watermarkFree !== true ||
      evidence.matchingProduct !== true || socialUrl(evidence.sourceUrl, record.channel) !== url) {
    throw new Error('missing-matching-product-photo');
  }
  if (rejected.test([title, excerpt, photo].join(' '))) throw new Error('excluded-merchandise');
  const topics = {'3D 打印': '3d-print', '节庆新品': 'festive'};
  const categories = {'3D 打印': '3D 打印', '节庆新品': '节庆新品', '居家桌面': '桌面生活',
    '纸品文具': '纸品文具', '随身配件': '随身配件', '文创纪念': '文创纪念'};
  const category = categories[record.triage.category];
  if (!category) throw new Error('ambiguous-product-category');
  const id = url.split('/').at(-1);
  const signalLabel = clean(record.signal?.label, 48);
  const signalValue = clean(record.signal?.value, 60);
  return {
    product: {
      id: (record.channel === '小红书' ? 'xhs-auto-' : 'douyin-auto-') + id,
      name: title, category, topic: topics[record.triage.category] || 'museum-craft',
      channel: record.channel, kind: record.channel === '小红书' ? '来源笔记' : '商品实物',
      tags: [category], metric: signalLabel && signalValue ? signalLabel : '来源',
      value: signalLabel && signalValue ? signalValue : record.channel,
      publishedAt: /^\d{4}-\d{2}-\d{2}$/.test(record.publishedAt ?? '') ? record.publishedAt : null,
      evidence: excerpt, idea: photo, url, source: record.channel + ' · 原始商品来源',
      sourceLocator: clean(record.author, 70) ? '在' + record.channel + '搜索「' + title + '」，作者「' + clean(record.author, 70) + '」。' : undefined
    },
    imageUrl: record.imageUrl, imageHost: record.channel === '小红书' ? allowedXhsImage : allowedDouyinImage,
    allowScene: evidence.cleanScene === true
  };
}

async function* shopCandidates(existingUrls) {
  const day = Math.floor(new Date(today + 'T00:00:00Z').valueOf() / 86400000);
  const terms = config.museumQueries;
  const linkGroups = await Promise.all([0, 1, 2].map(async offset => {
    const query = terms[(day + offset) % terms.length];
    try {
      const source = await html('https://www.vam.ac.uk/shop/search?q=' + encodeURIComponent(query));
      const items = metadata(source, 'ItemList')?.itemListElement;
      return Array.isArray(items) ? items.map(item => item.url).filter(Boolean) : [];
    } catch {
      return [];
    }
  }));
  const links = [...new Set(linkGroups.flat())];
  if (!links.length) throw new Error('museum-search-empty-or-unavailable');
  for (const link of links) {
    const url = secureUrl(link);
    if (!allowedShop(url) || !/^\/shop\/.+-\d{5,10}\.html$/.test(url.pathname) || existingUrls.has(urlKey(link)) ||
        rejected.test(url.pathname) || /\/books\//.test(url.pathname) ||
        !new RegExp(config.museumProductPattern, 'i').test(decodeURIComponent(url.pathname).replaceAll('-', ' '))) continue;
    try {
      const document = await html(link);
      const entry = metadata(document, 'Product');
      if (!entry || !/^\d{5,10}$/.test(entry.sku ?? '') || !url.pathname.endsWith('-' + entry.sku + '.html')) continue;
      const title = clean(decode(entry.name || ''));
      if (!title || rejected.test([title, entry.description, entry.category].join(' ')) ||
          !new RegExp(config.museumProductPattern, 'i').test(title)) continue;
      const rawImage = [...document.matchAll(/<img\b[^>]*\bdata-zoom-src="([^"]+)"[^>]*>/gi)]
        .map(match => decode(match[1])).find(src => {
          const image = secureUrl(src);
          return allowedVamImage(image) && decodeURIComponent(image.pathname).includes('/' + entry.sku);
        });
      if (!rawImage) continue;
      const category = shopCategory(title);
      yield {
        product: {
          id: 'vam-auto-' + entry.sku, name: 'V&A · ' + title, category, topic: 'museum-craft',
          tags: ['馆藏文创', category], channel: '设计馆商店',
          kind: '馆藏实物', metric: '来源', value: 'V&A 官方商店',
          evidence: 'V&A 官方商品页与图集 · 商品编号 ' + entry.sku,
          idea: '馆藏衍生样品，可参考图形与工艺的结合方式。', url: link, source: 'V&A 官方商品页'
        },
        imageUrl: rawImage, imageHost: allowedVamImage, allowMatting: true
      };
    } catch (error) {
      console.log('Skip museum page', url.pathname.split('/').at(-1), error.message);
    }
  }
}

const cataloguePath = path.join(web, 'products.js');
const catalogueScript = await readFile(cataloguePath, 'utf8');
const products = vm.runInNewContext(catalogueScript + '\nproducts');
const sizesPath = path.join(web, 'photo-sizes.js');
const tonesPath = path.join(web, 'photo-tones.js');
const sizes = vm.runInNewContext((await readFile(sizesPath, 'utf8')) + '\nphotoSizes');
const tones = vm.runInNewContext((await readFile(tonesPath, 'utf8')) + '\nphotoTones');
const feedPath = path.join(web, 'aihot-daily.json');
const feed = await readJson(feedPath);
const existingUrls = new Set(products.map(product => urlKey(product.url)));
const existingTitles = new Set(products.map(product => titleKey(product.name)));
const byId = new Map(products.map(product => [product.id, product]));
const signatures = new Map();
const additions = [];
const counts = {};

function skip(reason) {
  counts[reason] = (counts[reason] || 0) + 1;
}
async function stagedWrite(file, body) {
  const staged = file + '.sync-' + process.pid;
  await writeFile(staged, body);
  await rename(staged, file);
}

async function admit({product, imageUrl, imageHost, allowMatting, allowScene}) {
  const key = urlKey(product.url);
  const nameKey = titleKey(product.name);
  if (byId.has(product.id) || existingUrls.has(key) || existingTitles.has(nameKey)) {
    return skip('duplicate-product');
  }
  if (!imageUrl) return skip('source-photo-missing');
  let image;
  let signature;
  let tone = 'packshot';
  let size = config.imageStandard.canvasSize;
  try {
    const source = await download(imageUrl, imageHost, 12_000_000);
    try {
      image = await preparePackshot(source, config.imageStandard, {allowMatting});
    } catch (error) {
      if (!allowScene || !['unclean-background', 'unclear-subject-or-cutout', 'packshot-quality-check'].includes(error.message)) throw error;
      const scene = await prepareScenePhoto(source, config.imageStandard);
      image = scene.data;
      size = [scene.info.width, scene.info.height];
      tone = 'scene';
    }
    signature = await imageSignature(image);
  } catch (error) {
    // Capture stable reasons without printing source/CDN URLs.
    return skip(/^[a-z0-9-]+$/.test(error.message) ? error.message : 'image-decode-or-processing');
  }
  const category = product.category;
  if (!signatures.has(category)) {
    const existing = products.filter(candidate => candidate.category === category);
    signatures.set(category, await Promise.all(existing.map(async item => {
      const bytes = await readFile(path.join(web, item.image.split('?')[0]));
      return imageSignature(bytes);
    })));
  }
  if (signatures.get(category).some(existing => sameImage(existing, signature))) {
    return skip('duplicate-photo');
  }

  Object.assign(product, {
    image: 'assets/catalogue/' + product.id + '.webp', caption: tone === 'scene' ? '来源原图 · 场景展示' : '标准白底商品图',
    sample: '以原始商品页的尺寸、材质和结构为准。', observedAt: today, cataloguedAt: today
  });
  if (tone === 'scene') product.photoLabel = product.caption;
  existingUrls.add(key);
  existingTitles.add(nameKey);
  byId.set(product.id, product);
  signatures.get(category).push(signature);
  additions.push({product, image, size, tone});
}

if (batchPath) {
  const batch = await readJson(batchPath);
  if (!Array.isArray(batch) || batch.length > 35) throw new Error('invalid-local-batch');
  const order = {'小红书': 0, '抖店': 1};
  for (const record of batch.sort((a, b) => (order[a.channel] ?? 2) - (order[b.channel] ?? 2))) {
    if (additions.length >= config.maxSocialAdditions) break;
    let candidate;
    try {
      candidate = socialCandidate(record);
    } catch (error) {
      skip(/^[a-z0-9-]+$/.test(error.message) ? error.message : 'invalid-source-evidence');
      continue;
    }
    await admit(candidate);
  }
} else {
  for await (const candidate of shopCandidates(existingUrls)) {
    await admit(candidate);
    if (additions.length >= config.maxMuseumAdditions) break;
  }
}

console.log(JSON.stringify({date: today, preview: dryRun, accepted: additions.map(({product}) =>
  ({id: product.id, name: product.name, channel: product.channel, url: product.url})), skipped: counts}));

if (additions.length && !dryRun) {
  for (const {product, image, size, tone} of additions) {
    await stagedWrite(path.join(web, product.image), image);
    sizes[product.id] = size;
    tones[product.id] = tone;
  }

  const nextProducts = [...additions.map(({product}) => product), ...products];
  const previousLeads = new Map(feed.leads.filter(lead => lead.status === '已入库' && byId.has(lead.productId))
    .map(lead => [lead.productId, lead]));
  for (const {product} of additions) {
    previousLeads.set(product.id, {
      id: 'curated-' + product.id, productId: product.id, title: product.name, channel: product.channel,
      category: product.category, url: product.url, observedAt: product.observedAt,
      status: '已入库', topic: product.topic, signal: {label: product.metric, value: product.value}
    });
  }
  for (const product of nextProducts) await access(path.join(web, product.image.split('?')[0]));
  const latest = additions.map(({product}) => product.id);
  const existingToday = feed.updatedAt && new Intl.DateTimeFormat('sv-SE', {timeZone: 'Asia/Shanghai'})
    .format(new Date(feed.updatedAt)) === today ? (feed.newlyAddedToday || []) : [];
  const payload = {
    ...feed, updatedAt: new Date().toISOString(), standardVersion: config.version,
    totalCuratedPool: nextProducts.length, newlyAddedToday: [...new Set([...latest, ...existingToday])],
    leads: [...previousLeads.values()]
  };
  const catalogueHeader = catalogueScript.slice(0, catalogueScript.indexOf('const products = '));
  await stagedWrite(cataloguePath, catalogueHeader + 'const products = ' + JSON.stringify(nextProducts, null, 2) + ';\n');
  await stagedWrite(sizesPath, "'use strict';\nconst photoSizes = " + JSON.stringify(sizes, null, 2) + ';\n');
  await stagedWrite(tonesPath, "'use strict';\nconst photoTones = " + JSON.stringify(tones, null, 1) + ';\n');
  await stagedWrite(feedPath, JSON.stringify(payload, null, 2) + '\n');
}
