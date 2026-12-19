/*
 * Prerender بعد بناء Vite:
 *  - بيكتب صفحة HTML حقيقية لكل إعلان (/property/<id>) ولكل منطقة (/area/<slug>)
 *    فيها العنوان والوصف و Open Graph و schema.org، ومحتوى مقروء لمحركات البحث.
 *  - بيولّد sitemap.xml من الداتابيز بدل ملف ثابت فيه لينك واحد.
 * لو متغيرات Supabase مش موجودة وقت البناء، البناء بيكمل عادي وبيتخطى الصفحات الديناميكية.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const SITE = (process.env.VITE_SITE_URL || 'https://aqar-tenpo.vercel.app').replace(/\/+$/, '');
const SB_URL = (process.env.VITE_SUPABASE_URL || '').trim().replace(/\/+$/, '');
const SB_KEY = (process.env.VITE_SUPABASE_ANON_KEY || '').trim();

const templatePath = join(DIST, 'index.html');
if (!existsSync(templatePath)) {
  console.error('prerender: dist/index.html مش موجود، اتخطى.');
  process.exit(0);
}
const template = readFileSync(templatePath, 'utf8');

const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const trim = (s, n) => {
  const t = String(s ?? '').replace(/\s+/g, ' ').trim();
  return t.length > n ? t.slice(0, n - 1).trimEnd() + '…' : t;
};

function page({ title, description, canonical, image, jsonld, noscript }) {
  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
  html = html.replace(/<meta name="description" content="[^"]*"/, `<meta name="description" content="${esc(description)}"`);
  html = html.replace(/<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${esc(canonical)}"`);
  html = html.replace(/<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${esc(title)}"`);
  html = html.replace(/<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${esc(description)}"`);
  html = html.replace(/<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${esc(canonical)}"`);
  html = html.replace(/<meta property="og:image" content="[^"]*"/, `<meta property="og:image" content="${esc(image)}"`);
  html = html.replace(/<meta name="twitter:title" content="[^"]*"/, `<meta name="twitter:title" content="${esc(title)}"`);
  html = html.replace(/<meta name="twitter:description" content="[^"]*"/, `<meta name="twitter:description" content="${esc(description)}"`);
  html = html.replace(/<meta name="twitter:image" content="[^"]*"/, `<meta name="twitter:image" content="${esc(image)}"`);
  if (jsonld) html = html.replace('</head>', `  <script type="application/ld+json">${JSON.stringify(jsonld)}</script>\n  </head>`);
  if (noscript) html = html.replace('<div id="root"></div>', `<div id="root"><noscript>${noscript}</noscript></div>`);
  return html;
}

function writePage(routePath, html) {
  const dir = join(DIST, routePath.replace(/^\/|\/$/g, ''));
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), html, 'utf8');
}

async function fetchListings() {
  if (!SB_URL || !SB_KEY) {
    console.warn('prerender: متغيرات Supabase مش موجودة، الصفحات الديناميكية اتخطت.');
    return [];
  }
  try {
    const res = await fetch(`${SB_URL}/rest/v1/listings?select=id,data,status,expires_at&order=created_at.desc&limit=500`, {
      headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}` },
    });
    if (!res.ok) {
      console.warn('prerender: قراءة الإعلانات فشلت', res.status);
      return [];
    }
    const rows = await res.json();
    const now = Date.now();
    return rows
      .filter((r) => (!r.expires_at || new Date(r.expires_at).getTime() > now) && (!r.status || r.status === 'approved'))
      .map((r) => ({ id: r.id, ...(r.data || {}) }));
  } catch (error) {
    console.warn('prerender: قراءة الإعلانات فشلت', error?.message || error);
    return [];
  }
}

function readAreas() {
  try {
    const src = readFileSync('src/catalog.ts', 'utf8');
    const out = [];
    for (const m of src.matchAll(/slug:\s*'([^']+)',\s*nameAr:\s*'([^']+)',\s*nameEn:\s*'([^']+)'/g)) {
      out.push({ slug: m[1], nameAr: m[2], nameEn: m[3] });
    }
    return out;
  } catch {
    return [];
  }
}

const money = (n) => Number(n || 0).toLocaleString('en-US');

const listings = await fetchListings();
const areas = readAreas();
const urls = [];

/* ---------- صفحات الإعلانات ---------- */
for (const l of listings) {
  if (!l.id || !l.title) continue;
  const canonical = `${SITE}/property/${l.id}`;
  const place = l.locationArea || l.city || 'مصر';
  const priceText = `${money(l.price)} ${l.currency === 'USD' ? 'دولار' : 'ج.م'}`;
  const title = trim(`${l.title} — ${l.area ? l.area + ' م² · ' : ''}${priceText} | عقار تينبو`, 95);
  const rawDesc = String(l.desc || '').trim();
  const usableDesc = rawDesc.length >= 40 && !/^[-\u2014\u2013\s]+$/.test(rawDesc) ? rawDesc : '';
  const description = trim(
    usableDesc || `${l.title} في ${place}. المساحة ${l.area} م²، السعر ${priceText}. شوف التفاصيل والصور على عقار تينبو.`,
    300
  );
  const image = (Array.isArray(l.images) && l.images[0]) || `${SITE}/og-image.jpg`;
  const facts = [
    l.area ? `المساحة: ${l.area} م²` : '',
    l.beds ? `غرف: ${l.beds}` : '',
    l.baths ? `حمام: ${l.baths}` : '',
    `المكان: ${place}`,
    `السعر: ${priceText}`,
  ].filter(Boolean);

  const jsonld = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: l.title,
    description,
    url: canonical,
    image: [image],
    datePosted: l.createdAt || undefined,
    address: { '@type': 'PostalAddress', addressLocality: l.city || place, addressCountry: 'EG' },
    ...(l.area ? { floorSize: { '@type': 'QuantitativeValue', value: l.area, unitCode: 'MTK' } } : {}),
    ...(l.beds ? { numberOfRooms: l.beds } : {}),
    offers: { '@type': 'Offer', price: Number(l.price) || 0, priceCurrency: l.currency === 'USD' ? 'USD' : 'EGP', availability: 'https://schema.org/InStock', url: canonical },
  };

  const noscript = `<h1>${esc(l.title)}</h1><p>${esc(description)}</p><ul>${facts
    .map((f) => `<li>${esc(f)}</li>`)
    .join('')}</ul><p><a href="/browse">تصفح كل العقارات على عقار تينبو</a></p>`;

  writePage(`/property/${l.id}`, page({ title, description, canonical, image, jsonld, noscript }));
  urls.push({ loc: canonical, priority: '0.8' });
}

/* ---------- صفحات المناطق ---------- */
for (const a of areas) {
  const canonical = `${SITE}/area/${a.slug}`;
  const inArea = listings.filter((l) => {
    const hay = `${l.city || ''} ${l.locationArea || ''} ${l.locationAreaEn || ''}`;
    return a.slug === 'new-cairo'
      ? /التجمع|القاهرة الجديدة|مدينتي|الرحاب|new cairo|tagamoa/i.test(hay)
      : /أكتوبر|اكتوبر|زايد|october|zayed/i.test(hay);
  });
  const title = trim(`${a.nameAr} — عقارات للبيع والإيجار | عقار تينبو`, 90);
  const description = trim(
    `${a.nameAr}: ${inArea.length} إعلان متاح الآن على عقار تينبو. تصفح الأسعار والمساحات وقارن قبل المعاينة.`,
    300
  );
  const list = inArea
    .map((l) => `<li><a href="/property/${l.id}">${esc(l.title)}</a> — ${esc(money(l.price))} ج.م</li>`)
    .join('');
  const noscript = `<h1>${esc(a.nameAr)}</h1><p>${esc(description)}</p>${list ? `<ul>${list}</ul>` : ''}<p><a href="/browse">كل العقارات</a></p>`;
  writePage(`/area/${a.slug}`, page({ title, description, canonical, image: `${SITE}/og-image.jpg`, jsonld: null, noscript }));
  urls.push({ loc: canonical, priority: '0.7' });
}

/* ---------- sitemap ---------- */
for (const p of ['/', '/browse', '/assignments', '/areas', '/market', '/brokers']) urls.unshift({ loc: SITE + p, priority: p === '/' ? '1.0' : '0.6' });

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map((u) => `  <url><loc>${esc(u.loc)}</loc><lastmod>${today}</lastmod><priority>${u.priority}</priority></url>`)
  .join('\n')}
</urlset>
`;
writeFileSync(join(DIST, 'sitemap.xml'), sitemap, 'utf8');

console.log(`prerender: ${listings.length} إعلان، ${areas.length} منطقة، ${urls.length} لينك في sitemap`);
