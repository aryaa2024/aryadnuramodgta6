/**
 * AryaDnura GTA 6 Mod Menu — PS5 ORI
 * Menu-like selector (mirip gaya menu): pilih mod per kategori,
 * lalu arahkan ke langganan member (Rp 1.200.000, free update).
 */

const PRICE_MEMBER = 1200000;
const PRICE_MEMBER_LABEL = 'Rp 1.200.000';
const WA_DEFAULT = '628123456789';

const CATEGORIES = {
  karakter: {
    name: 'Karakter',
    desc: 'Atur karakter kamu biar lebih kuat, keren, dan siap action.',
    icon: 'user'
  },
  kendaraan: {
    name: 'Kendaraan',
    desc: 'Pilih mobil, motor, dan koleksi garasi yang mau dibuka.',
    icon: 'car'
  },
  senjata: {
    name: 'Senjata',
    desc: 'Lengkapin arsenal dari melee sampai heavy weapon.',
    icon: 'gun'
  },
  uang: {
    name: 'Uang & Progress',
    desc: 'Boost uang, unlock progress, dan buka konten lebih cepat.',
    icon: 'cash'
  },
  world: {
    name: 'World',
    desc: 'Atur suasana dunia: wanted, cuaca, waktu, dan lainnya.',
    icon: 'world'
  }
};

const MODS = [
  // Karakter
  { id: 'chr-health-armor',  cat: 'karakter', name: 'Max Health & Armor',        desc: 'Darah dan armor penuh biar lebih tahan banting.', value: 'MAX' },
  { id: 'chr-stats',         cat: 'karakter', name: 'All Stats Max',             desc: 'Stamina, strength, skill, dan stat utama jadi maksimal.', value: 'MAX' },
  { id: 'chr-outfit',        cat: 'karakter', name: 'Unlock Outfit / Clothes',   desc: 'Buka pilihan outfit/pakaian biar gaya makin bebas.', value: 'UNLOCK' },
  { id: 'chr-ability',       cat: 'karakter', name: 'Ability / Skill Boost',     desc: 'Boost kemampuan karakter biar gameplay lebih enak.', value: 'BOOST' },
  { id: 'chr-wanted-clean',  cat: 'karakter', name: 'Wanted Level Bersih',       desc: 'Mulai main dengan wanted level bersih/aman.', value: 'CLEAN' },
  { id: 'chr-custom',        cat: 'karakter', name: 'Request Karakter Custom',   desc: 'Request khusus untuk setup karakter sesuai maumu.', value: 'CUSTOM' },

  // Kendaraan
  { id: 'veh-sport',         cat: 'kendaraan', name: 'Unlock Mobil Sport',        desc: 'Akses mobil sport cepat buat keliling Vice City.', value: 'UNLOCK' },
  { id: 'veh-super',         cat: 'kendaraan', name: 'Unlock Mobil Super / Rare', desc: 'Mobil rare/super pilihan langsung tersedia.', value: 'RARE' },
  { id: 'veh-bike',          cat: 'kendaraan', name: 'Unlock Motor / Bike Pack',  desc: 'Paket motor & bike buat variasi kendaraan.', value: 'PACK' },
  { id: 'veh-garage',        cat: 'kendaraan', name: 'Garasi Full Kendaraan',     desc: 'Isi garasi dengan koleksi kendaraan pilihan.', value: 'FULL' },
  { id: 'veh-unlock-all',    cat: 'kendaraan', name: 'Unlock Semua Kendaraan',    desc: 'Buka semua jenis kendaraan yang tersedia.', value: 'ALL' },
  { id: 'veh-custom',        cat: 'kendaraan', name: 'Request Mobil Favorit',     desc: 'Minta mobil tertentu (sesuai ketersediaan/request).', value: 'CUSTOM' },

  // Senjata
  { id: 'wep-all',           cat: 'senjata', name: 'Unlock Semua Senjata',        desc: 'Semua kategori senjata kebuka dan siap pakai.', value: 'ALL' },
  { id: 'wep-ammo',          cat: 'senjata', name: 'Ammo Full / Max',             desc: 'Amunisi penuh untuk senjata pilihan.', value: 'MAX' },
  { id: 'wep-melee',         cat: 'senjata', name: 'Melee Weapon Pack',           desc: 'Koleksi senjata jarak dekat lengkap.', value: 'PACK' },
  { id: 'wep-heavy',         cat: 'senjata', name: 'Heavy Weapon Pack',           desc: 'Senjata berat untuk aksi besar.', value: 'PACK' },
  { id: 'wep-explosive',     cat: 'senjata', name: 'Explosive Pack',              desc: 'Granat/peledak siap pakai (paket).', value: 'PACK' },
  { id: 'wep-custom',        cat: 'senjata', name: 'Request Loadout Senjata',     desc: 'Atur loadout senjata sesuai gaya mainmu.', value: 'CUSTOM' },

  // Uang & progress
  { id: 'mon-money',         cat: 'uang', name: 'Uang Max',                     desc: 'Cash besar biar bebas beli kebutuhan di game.', value: '$$$' },
  { id: 'mon-story',         cat: 'uang', name: 'Story Progress 100%',          desc: 'Progress cerita tamat/tinggi sesuai request.', value: '100%' },
  { id: 'mon-map',           cat: 'uang', name: 'Unlock Semua Area / Map',      desc: 'Buka area map biar bebas explore dari awal.', value: 'UNLOCK' },
  { id: 'mon-collectible',   cat: 'uang', name: 'Unlock Collectible / Item',    desc: 'Bantu unlock item/collectible penting.', value: 'UNLOCK' },
  { id: 'mon-shop',          cat: 'uang', name: 'Unlock Shop / Property',       desc: 'Akses shop/property lebih terbuka.', value: 'UNLOCK' },
  { id: 'mon-rank',          cat: 'uang', name: 'Level / Rank Boost',           desc: 'Naikkan level/rank supaya lebih cepat progres.', value: 'BOOST' },

  // World
  { id: 'wld-weather',       cat: 'world', name: 'Set Cuaca Favorit',           desc: 'Atur cuaca (cerah, malam, hujan, dll) sesuai request.', value: 'SET' },
  { id: 'wld-time',          cat: 'world', name: 'Set Waktu / Jam',             desc: 'Atur waktu main (siang/malam/golden hour).', value: 'SET' },
  { id: 'wld-wanted',        cat: 'world', name: 'Wanted Level Setting',        desc: 'Atur wanted level (low/bersih/sesuai request).', value: 'SET' },
  { id: 'wld-lowheat',       cat: 'world', name: 'Mode Bebas Polisi (Low Heat)',desc: 'Main lebih santai dengan tekanan polisi rendah.', value: 'LOW' },
  { id: 'wld-spawn',         cat: 'world', name: 'Spawn / Inventory Pack',      desc: 'Paket item/inventory awal sesuai kebutuhan.', value: 'PACK' },
  { id: 'wld-custom',        cat: 'world', name: 'Request World Custom',        desc: 'Request setting world lain (bisa dibahas).', value: 'CUSTOM' }
];

const state = {
  activeCat: 'karakter',
  selected: new Set()
};

const els = {
  modList: document.getElementById('modList'),
  panelTitle: document.getElementById('panelTitle'),
  panelDesc: document.getElementById('panelDesc'),
  panelMeta: document.getElementById('panelMeta'),
  orderPicked: document.getElementById('orderPicked'),
  orderList: document.getElementById('orderList'),
  selectedCount: document.getElementById('selectedCount'),
  totalPicked: document.getElementById('totalPicked'),
  orderBarCount: document.getElementById('orderBarCount'),
  orderBar: document.getElementById('orderBar'),
  waBtn: document.getElementById('waBtn'),
  waNumber: document.getElementById('waNumber'),
  clearBtn: document.getElementById('clearSelection'),
  statMods: document.getElementById('statMods'),
  navToggle: document.getElementById('navToggle'),
  mainNav: document.getElementById('mainNav')
};

function getModsByCat(cat) {
  return MODS.filter(m => m.cat === cat);
}

function getSelectedMods() {
  return MODS.filter(m => state.selected.has(m.id));
}

function countSelectedInCat(cat) {
  let n = 0;
  for (const m of MODS) if (m.cat === cat && state.selected.has(m.id)) n++;
  return n;
}

function renderCategoryCounts() {
  Object.keys(CATEGORIES).forEach(cat => {
    const el = document.getElementById(`count-${cat}`);
    if (!el) return;
    const selected = countSelectedInCat(cat);
    const total = getModsByCat(cat).length;
    el.textContent = selected > 0 ? `${selected}/${total}` : String(total);
    el.classList.toggle('has-active', selected > 0);
  });
}

function renderPanel() {
  const cat = state.activeCat;
  const meta = CATEGORIES[cat];
  const mods = getModsByCat(cat);
  const selectedInCat = mods.filter(m => state.selected.has(m.id)).length;

  els.panelTitle.textContent = meta.name;
  els.panelDesc.textContent = meta.desc;
  els.panelMeta.textContent = `${selectedInCat} / ${mods.length} aktif`;

  els.modList.innerHTML = mods.map(mod => {
    const on = state.selected.has(mod.id);
    return `
      <button class="mod-row ${on ? 'is-on' : ''}" data-mod-id="${mod.id}" aria-pressed="${on}">
        <span class="mod-row__left">
          <span class="mod-row__check" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><path d="m5 12 4.5 4.5L19 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span>
          <span class="mod-row__text">
            <span class="mod-row__name">${mod.name}</span>
            <span class="mod-row__desc">${mod.desc}</span>
          </span>
        </span>
        <span class="mod-row__right">
          <span class="mod-row__value">${mod.value}</span>
          <span class="toggle ${on ? 'is-on' : ''}" aria-hidden="true"><span class="toggle__knob"></span></span>
        </span>
      </button>
    `;
  }).join('');
}

function renderSummary() {
  const selected = getSelectedMods();
  const count = selected.length;

  els.selectedCount.textContent = String(count);
  els.totalPicked.textContent = String(count);
  els.orderBarCount.textContent = String(count);
  els.orderBar.classList.toggle('is-visible', count > 0);
  if (els.statMods) els.statMods.textContent = String(MODS.length);

  // side panel list
  if (count === 0) {
    els.orderPicked.innerHTML = `<p class="order-picked__empty">Belum ada mod dipilih. Klik mod di menu untuk menambahkan.</p>`;
  } else {
    const grouped = {};
    selected.forEach(m => {
      if (!grouped[m.cat]) grouped[m.cat] = [];
      grouped[m.cat].push(m);
    });
    els.orderPicked.innerHTML = Object.keys(grouped).map(cat => `
      <div class="picked-group">
        <p class="picked-group__title">${CATEGORIES[cat].name}</p>
        <ul class="picked-group__list">
          ${grouped[cat].map(m => `
            <li class="picked-item">
              <span class="picked-item__name">${m.name}</span>
              <button class="picked-item__x" type="button" data-remove-id="${m.id}" aria-label="Hapus ${m.name}">×</button>
            </li>
          `).join('')}
        </ul>
      </div>
    `).join('');
  }

  // bottom order list
  if (count === 0) {
    els.orderList.innerHTML = `<p class="order-summary__empty">Belum ada mod dipilih. <a href="#menu">Pilih dari menu</a>.</p>`;
  } else {
    els.orderList.innerHTML = `
      <ul class="order-items">
        ${selected.map(m => `
          <li class="order-item">
            <span class="order-item__name"><span class="order-item__cat">${CATEGORIES[m.cat].name}:</span> ${m.name}</span>
            <button class="order-item__remove" type="button" data-remove-id="${m.id}" aria-label="Hapus ${m.name}">×</button>
          </li>
        `).join('')}
      </ul>
    `;
  }

  updateWaLink(selected);
}

function updateWaLink(selected) {
  const number = (els.waNumber.value || '').replace(/[^0-9]/g, '') || WA_DEFAULT;
  const lines = [
    'Halo AryaDnura, saya mau langganan MEMBER GTA 6 Mod Menu (PS5 ORI).',
    '',
    `Paket: Member AryaDnura`,
    `Harga: ${PRICE_MEMBER_LABEL}`,
    `Benefit: Free update`,
    ''
  ];

  if (selected.length === 0) {
    lines.push('Mod yang dipilih: (belum pilih, mau konsultasi dulu)');
  } else {
    lines.push(`Mod yang dipilih (${selected.length} item):`);
    const grouped = {};
    selected.forEach(m => {
      if (!grouped[m.cat]) grouped[m.cat] = [];
      grouped[m.cat].push(m);
    });
    Object.keys(grouped).forEach(cat => {
      lines.push(`- ${CATEGORIES[cat].name}:`);
      grouped[cat].forEach(m => lines.push(`  • ${m.name}`));
    });
  }

  lines.push('', 'Mohon info cara order & prosesnya ya. Terima kasih!');
  els.waBtn.href = `https://wa.me/${number}?text=${encodeURIComponent(lines.join('\n'))}`;
}

function toggleMod(id) {
  if (state.selected.has(id)) state.selected.delete(id);
  else state.selected.add(id);
  renderCategoryCounts();
  renderPanel();
  renderSummary();
}

function bindCategories() {
  document.querySelectorAll('[data-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeCat = btn.dataset.cat;
      document.querySelectorAll('[data-cat]').forEach(b => b.classList.toggle('is-active', b === btn));
      renderPanel();
    });
  });
}

function bindModList() {
  els.modList.addEventListener('click', (e) => {
    const row = e.target.closest('[data-mod-id]');
    if (!row) return;
    toggleMod(row.dataset.modId);
  });
}

function bindRemovals() {
  function handleRemove(e) {
    const btn = e.target.closest('[data-remove-id]');
    if (!btn) return;
    state.selected.delete(btn.dataset.removeId);
    renderCategoryCounts();
    renderPanel();
    renderSummary();
  }
  els.orderPicked.addEventListener('click', handleRemove);
  els.orderList.addEventListener('click', handleRemove);

  els.clearBtn.addEventListener('click', () => {
    state.selected.clear();
    renderCategoryCounts();
    renderPanel();
    renderSummary();
  });
}

function bindWaNumber() {
  els.waNumber.addEventListener('input', () => updateWaLink(getSelectedMods()));
}

function bindNav() {
  const toggle = els.navToggle;
  const nav = els.mainNav;
  if (!toggle || !nav) return;
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function setYear() {
  const y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());
}

function init() {
  setYear();
  renderCategoryCounts();
  renderPanel();
  renderSummary();
  bindCategories();
  bindModList();
  bindRemovals();
  bindWaNumber();
  bindNav();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
