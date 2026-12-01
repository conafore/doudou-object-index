// Daily AIHOT collection, admission filter & auto white-background matting script.
// 1. Pulls live signals from AIHOT_ENDPOINT (updates signals on existing items, and
//    auto-mattes + admits any new upstream lead with a valid imageUrl).
// 2. Discovers new Artist IP / Museum Collaboration / Tea-cup packshots from official
//    museum shop feeds (e.g. V&A), auto-mattes to 1200x1200 Dewu pure-white standard,
//    and appends up to MAX_DAILY_ADDITIONS new items per run (old items are never removed).
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const require = createRequire(
  fs.existsSync('/Users/bytedance/.gemini/antigravity/brain/d789fac4-5cdd-4d39-900a-8ef92b5d4428/scratch/tools/package.json')
    ? '/Users/bytedance/.gemini/antigravity/brain/d789fac4-5cdd-4d39-900a-8ef92b5d4428/scratch/tools/package.json'
    : import.meta.url
);
const sharp = require('sharp');
const { removeBackground } = require('@imgly/background-removal-node');

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const webRoot = path.join(root, 'web');
const config = JSON.parse(fs.readFileSync(path.join(root, 'tools/aihot-curation-config.json'), 'utf8'));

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
const curatedById = new Map(products.map(p => [p.id, p]));
const existingUrls = new Set(products.map(p => p.url));

const AIHOT_ENDPOINT = process.env.AIHOT_ENDPOINT || 'https://doudou-object-index-nov26.grittycow1026.chatgpt.site/api/trends';
const MAX_DAILY_ADDITIONS = Number(process.env.MAX_DAILY_ADDITIONS || 3);
const TODAY = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' }).format(new Date());

function passesTextStandard(title = '', summary = '', tags = []) {
  const hay = [title, summary, ...tags].join(' ').toLowerCase();
  for (const bad of config.rejectKeywords) {
    if (hay.includes(bad.toLowerCase())) return false;
  }
  return true;
}

async function fetchJson(url) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'doudou-object-index-aihot-curator/1.0' },
    signal: AbortSignal.timeout(12000)
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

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

// Convert any downloaded product image into a 1200x1200 Dewu-grade pure white packshot.
async function matToDewuPackshot(imgBuffer, outPath) {
  const meta = await sharp(imgBuffer).metadata();
  if (Math.max(meta.width || 0, meta.height || 0) < 500) {
    throw new Error(`Image too small (${meta.width}x${meta.height})`);
  }
  let buf = await sharp(imgBuffer).png().toBuffer();
  const ratio = await outerWhiteRatio(buf);
  if (ratio < 0.78) {
    const outBlob = await removeBackground(new Blob([buf], { type: 'image/png' }));
    const raw = Buffer.from(await outBlob.arrayBuffer());
    const { data, info } = await sharp(raw).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 55) {
        data[i] = 255; data[i + 1] = 255; data[i + 2] = 255; data[i + 3] = 0;
      }
    }
    buf = await sharp(data, { raw: info }).flatten({ background: '#ffffff' }).png().toBuffer();
  } else {
    buf = await sharp(buf).flatten({ background: '#ffffff' }).linear([1.02, 1.02, 1.02], [0, 0, 0]).png().toBuffer();
  }
  let trimmed;
  try {
    trimmed = await sharp(buf).trim({ background: '#ffffff', threshold: 11 }).png().toBuffer({ resolveWithObject: true });
  } catch {
    trimmed = await sharp(buf).png().toBuffer({ resolveWithObject: true });
  }
  const pad = Math.round(Math.max(trimmed.info.width, trimmed.info.height) * 0.135);
  const out = await sharp(trimmed.data)
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: '#ffffff' })
    .resize(1200, 1200, { fit: 'contain', background: '#ffffff', kernel: 'lanczos3' })
    .sharpen({ sigma: 0.45, m1: 0.25, m2: 0.7 })
    .webp({ quality: 88, effort: 6, smartSubsample: true })
    .toBuffer();
  fs.writeFileSync(outPath, out);
}

async function discoverVamCandidates(limit) {
  const queries = ['william+morris', 'frida+kahlo', 'hokusai', 'enamel+pin', 'mug'];
  const dayIndex = Math.floor(Date.now() / 86400000) % queries.length;
  const q = queries[dayIndex];
  const added = [];
  try {
    const res = await fetch(`https://www.vam.ac.uk/shop/search?q=${q}`, {
      headers: { 'User-Agent': 'Mozilla/5.0' },
      signal: AbortSignal.timeout(10000)
    });
    if (!res.ok) return added;
    const html = await res.text();
    const links = [...new Set([...html.matchAll(/href="(\/shop\/[^"]+\.html)"/g)].map(m => m[1]))]
      .filter(p => !/delivery|faq|terms|contact|\/books\//.test(p));

    for (const p of links) {
      if (added.length >= limit) break;
      const fullUrl = 'https://www.vam.ac.uk' + p;
      if (existingUrls.has(fullUrl)) continue;
      try {
        const pdpRes = await fetch(fullUrl, { headers: { 'User-Agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(10000) });
        if (!pdpRes.ok) continue;
        const pdp = await pdpRes.text();
        const titleM = pdp.match(/<h1[^>]*>([^<]+)<\/h1>/);
        const imgM = pdp.match(/(https:\/\/www\.vam\.ac\.uk\/dw\/image\/v2\/bdfc_prd\/on\/demandware\.static\/-\/Sites-VAM_MasterShop\/default\/[^"?]+\.(?:jpg|png))/);
        if (!titleM || !imgM) continue;
        const title = titleM[1].replace(/&amp;/g, '&').replace(/&ndash;/g, '–').trim();
        if (!passesTextStandard(title)) continue;
        const slug = p.split('/').pop().replace('.html', '').replace(/[^a-z0-9-]/gi, '-').slice(0, 36);
        const id = `vam-${slug}`;
        if (curatedById.has(id)) continue;

        const imgRes = await fetch(imgM[1] + '?sw=1200&sh=1200&sm=fit', { headers: { 'User-Agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(12000) });
        if (!imgRes.ok) continue;
        const imgBuf = Buffer.from(await imgRes.arrayBuffer());
        const relPath = `assets/catalogue/${id}.webp`;
        await matToDewuPackshot(imgBuf, path.join(webRoot, relPath));

        const category = /mug|cup/i.test(title) ? '桌面生活'
          : /tote|bag/i.test(title) ? '布艺袋包'
          : /keyring|charm|cap|scarf/i.test(title) ? '随身配件'
          : /postcard|notebook|stationery/i.test(title) ? '纸品文具' : '文创纪念';
        const topic = /mug|cup/i.test(title) ? 'tea-brand' : 'artist-ip';

        const product = {
          id,
          name: `V&A · ${title}`,
          category,
          topic,
          premium: true,
          newThisWeek: true,
          tags: ['艺术家IP', '馆藏联名', '每日上新'],
          channel: '设计馆商店',
          kind: '馆藏联名',
          metric: '来源',
          value: 'V&A 官方商店',
          image: relPath,
          caption: '标准白底商品图',
          evidence: `${TODAY} AIHOT 每日自动采集自 V&A 官方商店并完成 1200×1200 纯白底准入处理。`,
          idea: '源自国际馆藏与艺术家联名档案，适合参考图案构图、材质工艺与礼盒陈列。',
          sample: '打样可参考官方实物比例与表面工艺处理，保持纯白底展示调性。',
          url: fullUrl,
          source: 'V&A Shop · 官方商品页',
          observedAt: TODAY,
          cataloguedAt: TODAY
        };
        added.push(product);
        existingUrls.add(fullUrl);
      } catch {}
    }
  } catch (err) {
    console.warn('V&A discovery skipped:', err.message);
  }
  return added;
}

async function main() {
  let upstream = { updatedAt: new Date().toISOString(), leads: [] };
  try {
    upstream = await fetchJson(AIHOT_ENDPOINT);
  } catch (err) {
    console.warn('Upstream AIHOT fetch skipped:', err.message);
  }

  const acceptedLeads = [];
  const seen = new Set();
  const newlyAdded = [];

  if (Array.isArray(upstream.leads)) {
    for (const lead of upstream.leads) {
      if (!lead?.productId) continue;
      if (!passesTextStandard(lead.title, lead.summary, lead.tags || [])) continue;

      if (curatedById.has(lead.productId)) {
        seen.add(lead.productId);
        const p = curatedById.get(lead.productId);
        acceptedLeads.push({
          id: lead.id || `lead-${lead.productId}`,
          productId: lead.productId,
          title: p.name,
          channel: lead.channel || p.channel,
          category: p.category,
          url: p.url,
          observedAt: lead.observedAt || TODAY,
          status: '已入库',
          signal: lead.signal || { label: p.metric, value: p.value }
        });
      } else if (newlyAdded.length < MAX_DAILY_ADDITIONS && lead.imageUrl && !existingUrls.has(lead.url)) {
        // Auto-matte & admit new upstream AIHOT lead that provides a clean imageUrl
        try {
          const imgRes = await fetch(lead.imageUrl, { signal: AbortSignal.timeout(12000) });
          if (!imgRes.ok) continue;
          const relPath = `assets/catalogue/${lead.productId}.webp`;
          await matToDewuPackshot(Buffer.from(await imgRes.arrayBuffer()), path.join(webRoot, relPath));
          const product = {
            id: lead.productId,
            name: lead.title,
            category: lead.category || '文创纪念',
            topic: /喜茶|茶|杯/.test(lead.title) ? 'tea-brand' : 'artist-ip',
            premium: true,
            newThisWeek: true,
            tags: (lead.tags && lead.tags.length ? lead.tags : ['每日上新', 'IP文创']).slice(0, 3),
            channel: lead.channel || '品牌联名',
            kind: '每日严选',
            metric: lead.signal?.label || '平台信号',
            value: lead.signal?.value || '已核验',
            image: relPath,
            caption: '标准白底商品图',
            evidence: `${TODAY} 由 AIHOT 每日自动采集并完成纯白底准入处理。`,
            idea: lead.summary || '符合选品池调性与白底准入标准的每日自动上新单品。',
            sample: '建议结合来源链接核对材质与细节工艺后打样。',
            url: lead.url,
            source: `${lead.channel || 'AIHOT'} · 自动采集`,
            observedAt: TODAY,
            cataloguedAt: TODAY
          };
          newlyAdded.push(product);
          existingUrls.add(lead.url);
        } catch {}
      }
    }
  }

  // Discover new Artist IP / Tea-cup items from official museum shop if daily quota remains
  if (newlyAdded.length < MAX_DAILY_ADDITIONS) {
    const discovered = await discoverVamCandidates(MAX_DAILY_ADDITIONS - newlyAdded.length);
    newlyAdded.push(...discovered);
  }

  if (newlyAdded.length) {
    for (const p of newlyAdded.slice().reverse()) {
      products.unshift(p);
      curatedById.set(p.id, p);
      sizes[p.id] = [1200, 1200];
      tones[p.id] = 'packshot';
    }
    fs.writeFileSync(
      path.join(webRoot, 'products.js'),
      "'use strict';\nconst marketUrl = 'https://fxg.jinritemai.com/ffa/bu/NewBusinessCenter/search';\nconst referenceImages = {};\nconst products = " + JSON.stringify(products, null, 2) + ";\n"
    );
    fs.writeFileSync(path.join(webRoot, 'photo-sizes.js'), "'use strict';\nconst photoSizes = " + JSON.stringify(sizes, null, 2) + ";\n");
    fs.writeFileSync(path.join(webRoot, 'photo-tones.js'), "'use strict';\nconst photoTones = " + JSON.stringify(tones, null, 1) + ";\n");
  }

  for (const p of products) {
    if (seen.has(p.id)) continue;
    if (p.topic === 'artist-ip' || p.topic === 'tea-brand' || p.premium) {
      acceptedLeads.push({
        id: `curated-${p.id}`,
        productId: p.id,
        title: p.name,
        channel: p.channel,
        category: p.category,
        url: p.url,
        observedAt: p.observedAt || TODAY,
        status: '已入库',
        topic: p.topic || 'museum-craft',
        signal: { label: p.metric, value: p.value }
      });
    }
  }

  const payload = {
    schemaVersion: 1,
    updatedAt: new Date().toISOString(),
    standardVersion: config.version,
    tracks: config.tracks.map(t => ({ id: t.id, name: t.name })),
    totalCuratedPool: products.length,
    newlyAddedToday: newlyAdded.map(p => p.id),
    leads: acceptedLeads
  };

  fs.writeFileSync(path.join(webRoot, 'aihot-daily.json'), JSON.stringify(payload, null, 2) + '\n');
  console.log(`Synced web/aihot-daily.json (${acceptedLeads.length} leads), pool=${products.length}, addedToday=${newlyAdded.length}`);
}

main();
