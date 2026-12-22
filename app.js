/**
 * AryaDnura GTA 6 Mod Menu — PS5 ORI
 * Menu picker dengan gambar (mobil & senjata pakai gambar dari SaveGarage demo).
 * Pilih item -> lanjut langganan member Rp 1.200.000 (free update).
 */

const PRICE_MEMBER_LABEL = 'Rp 1.200.000';
const WA_DEFAULT = '628123456789';
const SG_DEMO = 'https://savegarage.dev/demo';

const CATEGORIES = {
  karakter: { name: 'Karakter', desc: 'Pilih karakter utama dan mod karakter yang mau dipasang.', kind: 'card' },
  outfit:   { name: 'Outfit / Baju', desc: 'Pilih style/outfit yang mau di-unlock. (Bisa request detail baju spesifik via chat.)', kind: 'card' },
  mobil:    { name: 'Mobil', desc: 'Pilih mobil/kendaraan favorit dari daftar (ada gambarnya).', kind: 'thumb' },
  senjata:  { name: 'Senjata', desc: 'Pilih senjata favorit dari daftar (ada gambarnya).', kind: 'thumb' },
  uang:     { name: 'Uang & Progress', desc: 'Uang, unlock, dan progress biar main lebih bebas.', kind: 'card' },
  world:    { name: 'World / Lainnya', desc: 'Setting world dan request tambahan.', kind: 'card' }
};

function item(cat, id, name, desc, meta, img, imgBase) {
  return { id: `${cat}-${id}`, cat, name, desc, meta: meta || '', img: img || '', imgBase: imgBase || '' };
}

const ICON = {
  jason: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"/><path d="M4 20c0-4 3.5-6 8-6s8 2 8 6" stroke-linecap="round"/></svg>`,
  lucia: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"/><path d="M4 20c0-4 3.5-6 8-6s8 2 8 6" stroke-linecap="round"/><path d="M9 7c.5-2 5.5-2 6 0" stroke-linecap="round"/></svg>`,
  shirt: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 4 4 7l2 3 2-1v10h8V9l2 1 2-3-4-3-1 2h-6L8 4Z" stroke-linejoin="round"/></svg>`,
  cash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/></svg>`,
  star: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m12 3 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.8l6.5-.9L12 3Z" stroke-linejoin="round"/></svg>`,
  bolt: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M13 2 4 14h7l-1 8 10-12h-7Z" stroke-linejoin="round"/></svg>`,
  world: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 4 5.5 4 9s-1.5 6.5-4 9c-2.5-2.5-4-5.5-4-9s1.5-6.5 4-9Z"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3 20 6v5c0 5.25-3.4 8.74-8 10-4.6-1.26-8-4.75-8-10V6l8-3Z"/><path d="m9 12 2 2 4-5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  wand: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m4 20 10-10M14 4v3M20 10h-3M17.5 6.5 16 8M7 7l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2Z" stroke-linecap="round"/></svg>`
};

function buildItems() {
  const items = [];

  // Karakter
  items.push(
    item('karakter','jason','Jason','Pilih mod/fokus untuk karakter Jason.','KARAKTER','',''),
    item('karakter','lucia','Lucia','Pilih mod/fokus untuk karakter Lucia.','KARAKTER','',''),
    item('karakter','max-stats','Max Stats (Karakter)','Stat karakter naik maksimal.','UPGRADE','',''),
    item('karakter','max-health','Max Health & Armor','Darah & armor penuh.','UPGRADE','',''),
    item('karakter','unlock-skill','Unlock Skill / Ability','Buka/boost skill sesuai request.','UPGRADE','',''),
    item('karakter','clean-wanted','Wanted Level Bersih','Mulai dengan wanted level aman/bersih.','SETTING','',''),
    item('karakter','custom-char','Request Karakter Custom','Request khusus karakter (detail via chat).','CUSTOM','','')
  );

  // Outfit / baju (tanpa gambar item spesifik karena sumber gambar outfit tidak publik di demo)
  const outfits = [
    ['outfit-casual','Casual Streetwear','Set baju santai harian.','OUTFIT'],
    ['outfit-formal','Formal / Rapi','Set baju rapi/formal.','OUTFIT'],
    ['outfit-sport','Sporty','Style sporty/aktif.','OUTFIT'],
    ['outfit-luxury','Luxury / Sultan','Tampilan mewah/glamor.','OUTFIT'],
    ['outfit-gang','Gang / Street','Style street/keras.','OUTFIT'],
    ['outfit-beach','Beach / Summer','Vibes pantai Vice City.','OUTFIT'],
    ['outfit-heist','Heist / Misi','Set siap aksi/misi.','OUTFIT'],
    ['outfit-all','Unlock Banyak Outfit','Buka banyak pilihan outfit/baju.','UNLOCK'],
    ['outfit-custom','Request Baju Spesifik','Sebutkan baju/topi/sepatu yang kamu mau di chat.','CUSTOM']
  ];
  outfits.forEach(o => items.push(item('outfit', o[0].replace('outfit-',''), o[1], o[2], o[3], '', '')));

  // Uang & progress
  items.push(
    item('uang','money-max','Uang Max','Cash besar biar bebas beli apa aja.','MONEY','',''),
    item('uang','story-100','Story Progress Tinggi / 100%','Progress cerita sesuai request.','PROGRESS','',''),
    item('uang','unlock-map','Unlock Semua Area Map','Buka area map lebih cepat.','UNLOCK','',''),
    item('uang','unlock-shop','Unlock Shop / Property','Akses shop/property lebih terbuka.','UNLOCK','',''),
    item('uang','rank-boost','Rank / Level Boost','Naikkan level/rank lebih cepat.','BOOST','',''),
    item('uang','custom-progress','Request Progress Custom','Request progress/uang khusus.','CUSTOM','','')
  );

  // World
  items.push(
    item('world','wanted-low','Wanted Level Rendah','Main lebih santai.','WORLD','',''),
    item('world','weather','Set Cuaca Favorit','Cerah, malam, hujan, dll (request).','WORLD','',''),
    item('world','time','Set Waktu / Jam','Siang/malam/golden hour.','WORLD','',''),
    item('world','spawn-pack','Item / Inventory Pack','Paket item/inventory awal.','PACK','',''),
    item('world','custom-world','Request World Lainnya','Request setting world lain.','CUSTOM','','')
  );

  // Mobil & senjata dari data SaveGarage demo (ada gambar)
  const sg = window.SG_DATA || { vehicles: [], weapons: [] };
  sg.vehicles.forEach(v => {
    items.push(item('mobil', v.id, v.name, 'Klik untuk pilih mobil ini.', 'MOBIL', v.img, 'art/vehicles/'));
  });
  sg.weapons.forEach(w => {
    items.push(item('senjata', w.id, w.name, 'Klik untuk pilih senjata ini.', 'SENJATA', w.img, 'art/weapons/'));
  });

  return items;
}

const ITEMS = buildItems();
const state = { activeCat: 'karakter', selected: new Set(), q: '' };

const els = {
  grid: document.getElementById('modGrid'),
  panelTitle: document.getElementById('panelTitle'),
  panelDesc: document.getElementById('panelDesc'),
  panelMeta: document.getElementById('panelMeta'),
  panelHint: document.getElementById('panelHint'),
  search: document.getElementById('searchInput'),
  orderPicked: document.getElementById('orderPicked'),
  orderList: document.getElementById('orderList'),
  selectedCount: document.getElementById('selectedCount'),
  totalPicked: document.getElementById('totalPicked'),
  orderBarCount: document.getElementById('orderBarCount'),
  orderBar: document.getElementById('orderBar'),
  waBtn: document.getElementById('waBtn'),
  waNumber: document.getElementById('waNumber'),
  clearBtn: document.getElementById('clearSelection'),
  statItems: document.getElementById('statItems'),
  navToggle: document.getElementById('navToggle'),
  mainNav: document.getElementById('mainNav')
};

function getByCat(cat) { return ITEMS.filter(i => i.cat === cat); }
function getSelected() { return ITEMS.filter(i => state.selected.has(i.id)); }
function countSelected(cat) { let n=0; for (const i of ITEMS) if (i.cat===cat && state.selected.has(i.id)) n++; return n; }

function avatarFor(it){
  if (it.cat==='karakter' && it.id==='karakter-lucia') return SG_DEMO + '/art/lucia-avatar-256.webp';
  if (it.cat==='karakter' && it.id==='karakter-jason') return SG_DEMO + '/art/jason-avatar-256.webp';
  return '';
}
function iconFor(it) {
  if (it.cat === 'karakter') return it.id.includes('lucia') ? ICON.lucia : ICON.jason;
  if (it.cat === 'outfit') return ICON.shirt;
  if (it.cat === 'uang') return it.id.includes('story') ? ICON.star : (it.id.includes('rank') ? ICON.bolt : ICON.cash);
  if (it.cat === 'world') return it.id.includes('spawn') ? ICON.shield : (it.id.includes('custom') ? ICON.wand : ICON.world);
  return ICON.star;
}

function renderCounts() {
  Object.keys(CATEGORIES).forEach(cat => {
    const el = document.getElementById(`count-${cat}`);
    if (!el) return;
    const sel = countSelected(cat);
    const total = getByCat(cat).length;
    el.textContent = sel > 0 ? `${sel}/${total}` : String(total);
    el.classList.toggle('has-active', sel > 0);
  });
}

function renderPanel() {
  const cat = state.activeCat;
  const meta = CATEGORIES[cat];
  const q = state.q.trim().toLowerCase();
  let list = getByCat(cat);
  if (q) list = list.filter(i => i.name.toLowerCase().includes(q) || (i.desc||'').toLowerCase().includes(q));
  const selectedInCat = countSelected(cat);

  els.panelTitle.textContent = meta.name;
  els.panelDesc.textContent = meta.desc;
  els.panelMeta.textContent = `${selectedInCat} / ${getByCat(cat).length} dipilih`;
  els.panelHint.textContent = q ? `Hasil pencarian: ${list.length} item` : 'Klik item untuk memilih';

  if (list.length === 0) {
    els.grid.innerHTML = `<div class="empty-state">Tidak ada hasil untuk "<strong>${escapeHtml(state.q)}</strong>".</div>`;
    return;
  }

  // thumb layout for mobil/senjata, card for others
  const thumb = meta.kind === 'thumb';
  els.grid.className = thumb ? 'mod-grid mod-grid--thumbs' : 'mod-grid mod-grid--cards';

  els.grid.innerHTML = list.map(it => {
    const on = state.selected.has(it.id);
    if (thumb) {
      const imgSrc = it.img ? `${SG_DEMO}/${it.imgBase}${it.img}` : '';
      return `
        <button class="pick-card ${on ? 'is-on' : ''}" data-id="${it.id}" aria-pressed="${on}">
          <div class="pick-card__media">
            ${imgSrc ? `<img class="pick-card__img" src="${imgSrc}" alt="${escapeHtml(it.name)}" loading="lazy" />` : `<div class="pick-card__imgph"></div>`}
            <span class="pick-card__check" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="m5 12 4.5 4.5L19 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
          </div>
          <div class="pick-card__body">
            <span class="pick-card__meta">${escapeHtml(it.meta)}</span>
            <span class="pick-card__name">${escapeHtml(it.name)}</span>
          </div>
        </button>`;
    }
    const avatar = avatarFor(it);
    return `
      <button class="pick-row ${on ? 'is-on' : ''}" data-id="${it.id}" aria-pressed="${on}">
        <span class="pick-row__icon ${avatar ? 'pick-row__icon--avatar' : ''}" aria-hidden="true">${avatar ? `<img src="${avatar}" alt="" loading="lazy" />` : iconFor(it)}</span>
        <span class="pick-row__text">
          <span class="pick-row__top">
            <span class="pick-row__name">${escapeHtml(it.name)}</span>
            <span class="pick-row__meta">${escapeHtml(it.meta)}</span>
          </span>
          <span class="pick-row__desc">${escapeHtml(it.desc)}</span>
        </span>
        <span class="pick-row__check" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="m5 12 4.5 4.5L19 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      </button>`;
  }).join('');
}

function escapeHtml(s) {
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

function renderSummary() {
  const selected = getSelected();
  const count = selected.length;
  els.selectedCount.textContent = String(count);
  els.totalPicked.textContent = String(count);
  els.orderBarCount.textContent = String(count);
  els.orderBar.classList.toggle('is-visible', count > 0);
  if (els.statItems) els.statItems.textContent = String(ITEMS.length);

  if (count === 0) {
    els.orderPicked.innerHTML = `<p class="order-picked__empty">Belum ada yang dipilih. Klik item di menu untuk menambahkan.</p>`;
    els.orderList.innerHTML = `<p class="order-summary__empty">Belum ada yang dipilih. <a href="#menu">Pilih dari menu</a>.</p>`;
  } else {
    const grouped = groupByCat(selected);
    els.orderPicked.innerHTML = Object.keys(grouped).map(cat => `
      <div class="picked-group">
        <p class="picked-group__title">${CATEGORIES[cat].name}</p>
        <ul class="picked-group__list">
          ${grouped[cat].map(m => `
            <li class="picked-item">
              <span class="picked-item__name">${escapeHtml(m.name)}</span>
              <button class="picked-item__x" type="button" data-remove-id="${m.id}" aria-label="Hapus ${escapeHtml(m.name)}">×</button>
            </li>`).join('')}
        </ul>
      </div>`).join('');

    els.orderList.innerHTML = `<ul class="order-items">${selected.map(m => `
      <li class="order-item">
        <span class="order-item__name"><span class="order-item__cat">${CATEGORIES[m.cat].name}:</span> ${escapeHtml(m.name)}</span>
        <button class="order-item__remove" type="button" data-remove-id="${m.id}" aria-label="Hapus ${escapeHtml(m.name)}">×</button>
      </li>`).join('')}</ul>`;
  }

  updateWaLink(selected);
}

function groupByCat(list) {
  const g = {};
  list.forEach(m => { (g[m.cat] ||= []).push(m); });
  return g;
}

function updateWaLink(selected) {
  const number = (els.waNumber.value || '').replace(/[^0-9]/g, '') || WA_DEFAULT;
  const lines = [
    'Halo AryaDnura, saya mau langganan MEMBER GTA 6 Mod Menu (PS5 ORI).',
    '',
    'Paket: Member AryaDnura',
    `Harga: ${PRICE_MEMBER_LABEL}`,
    'Benefit: Free update',
    ''
  ];
  if (selected.length === 0) {
    lines.push('Pilihan mod: (belum pilih, mau konsultasi dulu)');
  } else {
    lines.push(`Pilihan mod (${selected.length} item):`);
    const grouped = groupByCat(selected);
    Object.keys(grouped).forEach(cat => {
      lines.push(`- ${CATEGORIES[cat].name}:`);
      grouped[cat].forEach(m => lines.push(`  • ${m.name}`));
    });
  }
  lines.push('', 'Mohon info cara order & prosesnya ya. Terima kasih!');
  els.waBtn.href = `https://wa.me/${number}?text=${encodeURIComponent(lines.join('\n'))}`;
}

function toggleItem(id) {
  if (state.selected.has(id)) state.selected.delete(id);
  else state.selected.add(id);
  renderCounts(); renderPanel(); renderSummary();
}

function bind() {
  document.querySelectorAll('[data-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeCat = btn.dataset.cat;
      state.q = '';
      els.search.value = '';
      document.querySelectorAll('[data-cat]').forEach(b => b.classList.toggle('is-active', b === btn));
      renderPanel();
      // on mobile scroll to panel
      if (window.innerWidth < 980) document.querySelector('.menu-panel').scrollIntoView({behavior:'smooth', block:'start'});
    });
  });

  els.grid.addEventListener('click', (e) => {
    const el = e.target.closest('[data-id]');
    if (!el) return;
    toggleItem(el.dataset.id);
  });

  function handleRemove(e) {
    const btn = e.target.closest('[data-remove-id]');
    if (!btn) return;
    state.selected.delete(btn.dataset.removeId);
    renderCounts(); renderPanel(); renderSummary();
  }
  els.orderPicked.addEventListener('click', handleRemove);
  els.orderList.addEventListener('click', handleRemove);

  els.clearBtn.addEventListener('click', () => {
    state.selected.clear();
    renderCounts(); renderPanel(); renderSummary();
  });

  els.search.addEventListener('input', (e) => { state.q = e.target.value; renderPanel(); });
  els.waNumber.addEventListener('input', () => updateWaLink(getSelected()));

  const toggle = els.navToggle; const nav = els.mainNav;
  if (toggle && nav) {
    toggle.addEventListener('click', () => { const open = nav.classList.toggle('is-open'); toggle.classList.toggle('is-open', open); toggle.setAttribute('aria-expanded', String(open)); });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('is-open'); toggle.classList.remove('is-open'); toggle.setAttribute('aria-expanded','false'); }));
  }
}

function init() {
  const y = document.getElementById('year'); if (y) y.textContent = String(new Date().getFullYear());
  if (els.statItems) els.statItems.textContent = String(ITEMS.length);
  renderCounts(); renderPanel(); renderSummary(); bind();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
