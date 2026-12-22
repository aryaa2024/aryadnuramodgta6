/**
 * Build katalog lengkap dari dataset thegtamap.com + unduh semua gambar ke public/assets/img.
 * Jalankan: node scripts/build-catalog.js
 * Source JSON bisa diubah lewat env SRC_DIR (default: C:/Users/Axioo/AppData/Local/Temp/opencode)
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SRC = process.env.SRC_DIR || 'C:/Users/Axioo/AppData/Local/Temp/opencode';
const IMG_ROOT = path.join(ROOT, 'public', 'assets', 'img');
const PRIVATE_DIR = path.join(ROOT, 'private');

const readJson = (name) =>
  JSON.parse(fs.readFileSync(path.join(SRC, name), 'utf8').replace(/^\uFEFF/, ''));

const clean = (s) => String(s == null ? '' : s).trim();
const localImg = (url) => {
  if (!url) return '';
  const p = clean(url).split('?')[0];
  if (p.startsWith('/images/')) return 'assets/img/' + p.slice('/images/'.length);
  return 'assets/img/' + p.replace(/^\//, '');
};
const remoteImg = (url) => {
  const p = clean(url).split('?')[0];
  if (p.startsWith('/images/gta6/')) return 'https://assets.thegtamap.com' + p;
  return 'https://thegtamap.com' + p;
};

const chars = readJson('gtamap-characters.json');
const vehicles = readJson('gtamap-vehicles.json').pages[0].tables[0].rows;
const weapons = readJson('gtamap-weapons.json').pages[0].tables[0].rows;
const wardrobe = readJson('gtamap-player-wardrobe.json').items;

const items = [];

chars.forEach((c) => {
  items.push({
    id: 'karakter-' + c.id,
    cat: 'karakter',
    name: clean(c.name),
    meta: clean(c.role || 'Karakter'),
    desc: clean(c.role || 'Karakter GTA 6') + ' — pilih karakter ini untuk mod/upgrade.',
    img: localImg(c.portrait),
    imgUrl: remoteImg(c.portrait)
  });
});

vehicles.forEach((v, idx) => {
  const brand = clean(v.Brand);
  const model = clean(v.Vehicle);
  const name = brand ? `${brand} ${model}` : model;
  const stats = [v.Speed && `Speed ${v.Speed}`, v.Acceleration && `Aksel ${v.Acceleration}`, v.AsphaltHandling && `Handling ${v.AsphaltHandling}`].filter(Boolean).join(' · ');
  const desc = [clean(v.Description), stats].filter(Boolean).join(' — ');
  items.push({
    id: 'mobil-' + (clean(v.InternalId) || 'v' + idx),
    cat: 'mobil',
    name,
    meta: [clean(v.Type), brand].filter(Boolean).join(' · '),
    desc,
    img: localImg(v.Image),
    imgUrl: remoteImg(v.Image)
  });
});

weapons.forEach((w, idx) => {
  const name = clean(w['Weapon Name']);
  const brand = clean(w.Brand);
  const klass = clean(w.Class || w.Type);
  const desc = [clean(w.Description), w.GameDamage && `Damage ${w.GameDamage}`, w['Mag Size'] && `Mag ${w['Mag Size']}`].filter(Boolean).join(' — ');
  items.push({
    id: 'senjata-' + (clean(w.InternalId) || 'w' + idx),
    cat: 'senjata',
    name,
    meta: [klass, brand].filter(Boolean).join(' · '),
    desc,
    img: localImg(w.Image),
    imgUrl: remoteImg(w.Image)
  });
});

wardrobe.forEach((o) => {
  const who = clean(o.character);
  const slot = clean(o.slot);
  const meta = [who, slot].filter(Boolean).join(' · ');
  const extra = [o.colourTag && `Warna: ${o.colourTag}`, o.price != null && `Harga in-game: $${o.price}`].filter(Boolean).join(' · ');
  items.push({
    id: 'baju-' + clean(o.id),
    cat: 'baju',
    name: clean(o.name),
    meta,
    desc: [slot + ' untuk ' + who, extra].filter(Boolean).join(' — '),
    img: localImg(o.image),
    imgUrl: remoteImg(o.image)
  });
});

const counts = {};
items.forEach((i) => { counts[i.cat] = (counts[i.cat] || 0) + 1; });

// Unique image map
const imageMap = new Map();
items.forEach((i) => {
  if (i.img && i.imgUrl && !imageMap.has(i.img)) imageMap.set(i.img, i.imgUrl);
});

async function downloadImage(destRel, url, attempt = 1) {
  const outPath = path.join(IMG_ROOT, destRel.replace(/^assets\/img\//, ''));
  if (fs.existsSync(outPath) && fs.statSync(outPath).size > 100) return 'cached';
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
        'Referer': 'https://thegtamap.com/'
      }
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 100) throw new Error('too small');
    fs.writeFileSync(outPath, buf);
    return 'ok';
  } catch (e) {
    if (attempt < 3) {
      await new Promise((r) => setTimeout(r, 400 * attempt));
      return downloadImage(destRel, url, attempt + 1);
    }
    return 'FAIL ' + e.message + ' ' + url;
  }
}

async function main() {
  fs.mkdirSync(PRIVATE_DIR, { recursive: true });
  const cleanItems = items.map(({ imgUrl, ...rest }) => rest);
  fs.writeFileSync(path.join(PRIVATE_DIR, 'catalog.json'), JSON.stringify({
    version: 1,
    source: 'thegtamap.com',
    counts,
    items: cleanItems
  }));
  console.log('Catalog:', counts, 'total', items.length, 'unique images', imageMap.size);

  const entries = [...imageMap.entries()];
  let done = 0, ok = 0, fails = [];
  const CONCURRENCY = 16;
  let cursor = 0;
  async function worker() {
    while (cursor < entries.length) {
      const [dest, url] = entries[cursor++];
      const r = await downloadImage(dest, url);
      done++;
      if (r.startsWith('FAIL')) fails.push(r); else ok++;
      if (done % 200 === 0 || done === entries.length) console.log(`images ${done}/${entries.length} ok=${ok} fails=${fails.length}`);
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  if (fails.length) {
    fs.writeFileSync(path.join(PRIVATE_DIR, 'image-fails.txt'), fails.join('\n'));
    console.log('FAILURES:', fails.length, 'saved to private/image-fails.txt');
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
