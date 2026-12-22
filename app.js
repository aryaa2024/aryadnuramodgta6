/**
 * AryaDnura GTA 6 Mod — Catalog interactions
 * - renders mod cards
 * - filters by category
 * - tracks selected mods / package
 * - builds WhatsApp order message
 */

const MODS = [
  {
    id: 'money-max',
    name: 'Uang Maksimal',
    cat: 'uang',
    catLabel: 'Uang & Progress',
    desc: 'Cash melimpah buat bebas beli apa aja di Vice City.',
    tag: 'Paling populer',
    icon: 'cash'
  },
  {
    id: 'story-complete',
    name: 'Story 100%',
    cat: 'uang',
    catLabel: 'Uang & Progress',
    desc: 'Progress cerita tamat penuh, tinggal bebas explore.',
    tag: 'Tamat full',
    icon: 'star'
  },
  {
    id: 'unlock-map',
    name: 'Unlock Semua Area',
    cat: 'uang',
    catLabel: 'Uang & Progress',
    desc: 'Buka seluruh map dan lokasi dari awal.',
    tag: 'Explorer',
    icon: 'map'
  },
  {
    id: 'max-skill',
    name: 'Max Skill / Stat',
    cat: 'uang',
    catLabel: 'Uang & Progress',
    desc: 'Stat karakter naik maksimal. Lebih kuat, lebih lincah.',
    tag: 'Power up',
    icon: 'bolt'
  },
  {
    id: 'all-weapons',
    name: 'Semua Senjata',
    cat: 'senjata',
    catLabel: 'Senjata',
    desc: 'Arsenal lengkap terbuka, siap segala situasi.',
    tag: 'Full arsenal',
    icon: 'gun'
  },
  {
    id: 'ammo-max',
    name: 'Ammo Unlimited Pack',
    cat: 'senjata',
    catLabel: 'Senjata',
    desc: 'Stok amunisi melimpah untuk semua senjata pilihan.',
    tag: 'Anti habis',
    icon: 'ammo'
  },
  {
    id: 'rare-weapons',
    name: 'Senjata Rare / Spesial',
    cat: 'senjata',
    catLabel: 'Senjata',
    desc: 'Akses senjata langka yang bikin gameplay beda.',
    tag: 'Eksklusif',
    icon: 'skull'
  },
  {
    id: 'melee-pack',
    name: 'Melee Weapon Pack',
    cat: 'senjata',
    catLabel: 'Senjata',
    desc: 'Koleksi senjata jarak dekat lengkap dan unik.',
    tag: 'Close combat',
    icon: 'blade'
  },
  {
    id: 'unlock-cars',
    name: 'Unlock Kendaraan',
    cat: 'kendaraan',
    catLabel: 'Kendaraan',
    desc: 'Buka koleksi mobil keren buat dipakai kapan aja.',
    tag: 'Garage full',
    icon: 'car'
  },
  {
    id: 'rare-cars',
    name: 'Mobil Rare / Sport',
    cat: 'kendaraan',
    catLabel: 'Kendaraan',
    desc: 'Mobil langka dan sport favorit langsung tersedia.',
    tag: 'Limited',
    icon: 'sport'
  },
  {
    id: 'bike-pack',
    name: 'Motor & Bike Pack',
    cat: 'kendaraan',
    catLabel: 'Kendaraan',
    desc: 'Pilihan motor buat ngebut keliling Vice City.',
    tag: 'Two wheels',
    icon: 'bike'
  },
  {
    id: 'garage-collection',
    name: 'Koleksi Garasi Lengkap',
    cat: 'kendaraan',
    catLabel: 'Kendaraan',
    desc: 'Garasi berisi kendaraan pilihan, tinggal pakai.',
    tag: 'Collector',
    icon: 'garage'
  },
  {
    id: 'outfit-pack',
    name: 'Outfit / Skin Pack',
    cat: 'karakter',
    catLabel: 'Karakter',
    desc: 'Koleksi outfit keren buat gaya karakter kamu.',
    tag: 'Style',
    icon: 'shirt'
  },
  {
    id: 'godmode-lite',
    name: 'Health & Armor Max',
    cat: 'karakter',
    catLabel: 'Karakter',
    desc: 'Darah dan armor penuh biar lebih tahan banting.',
    tag: 'Tough',
    icon: 'shield'
  },
  {
    id: 'wanted-off',
    name: 'Wanted Level Control',
    cat: 'karakter',
    catLabel: 'Karakter',
    desc: 'Atur wanted level sesuai request (low/clean).',
    tag: 'Santai',
    icon: 'star2'
  },
  {
    id: 'custom-request',
    name: 'Request Karakter Khusus',
    cat: 'karakter',
    catLabel: 'Karakter',
    desc: 'Punya request spesifik? Kita sesuaikan semampunya.',
    tag: 'Custom',
    icon: 'wand'
  },
  {
    id: 'weather-pack',
    name: 'Weather / Time Set',
    cat: 'world',
    catLabel: 'World',
    desc: 'Set cuaca dan waktu favorit buat vibe main kamu.',
    tag: 'Vibes',
    icon: 'sun'
  },
  {
    id: 'no-cops',
    name: 'Bebas Polisi (Low Heat)',
    cat: 'world',
    catLabel: 'World',
    desc: 'Main lebih bebas dengan tekanan polisi minimal.',
    tag: 'Free roam',
    icon: 'badge'
  },
  {
    id: 'inventory-pack',
    name: 'Inventory / Item Pack',
    cat: 'world',
    catLabel: 'World',
    desc: 'Item penting siap pakai tanpa harus farming lama.',
    tag: 'Praktis',
    icon: 'box'
  },
  {
    id: 'custom-world',
    name: 'Request World Lainnya',
    cat: 'world',
    catLabel: 'World',
    desc: 'Request pengaturan world lain? Chat aja dulu.',
    tag: 'Custom',
    icon: 'globe'
  }
];

const ICONS = {
  cash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M7 9h.01M17 15h.01" stroke-linecap="round"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m12 3 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.8l6.5-.9L12 3Z" stroke-linejoin="round"/></svg>',
  map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 18 3 20V6l6-2 6 2 6-2v14l-6 2-6-2Z"/><path d="M9 4v14M15 6v14"/></svg>',
  bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M13 2 4 14h7l-1 8 10-12h-7l0 0Z" stroke-linejoin="round"/></svg>',
  gun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 10h13l2-2h3v4h-2l-1 2h-2v4h-3v-4H9l-1 3H5v-3H3v-4Z" stroke-linejoin="round"/></svg>',
  ammo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M7 7h3v13H7V7Zm7 0h3v13h-3V7ZM8.5 4v3m7-3v3M6 20h12" stroke-linecap="round"/></svg>',
  skull: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3a7 7 0 0 0-4 12.74V19h8v-3.26A7 7 0 0 0 12 3Z"/><path d="M9 10h.01M15 10h.01M10 16v3m4-3v3" stroke-linecap="round"/></svg>',
  blade: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m14 4 6 6-8 8-4 1 1-4 8-8-3-3Z"/><path d="m5 19 4-1" stroke-linecap="round"/></svg>',
  car: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 14 7 8h10l2 6M5 14h14M5 14v4h2m10-4v4h2M7.5 16h.01M16.5 16h.01" stroke-linecap="round"/></svg>',
  sport: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 14c1-4 3-6 7-6h3c3 0 5 1 8 4v2c0 1-.5 2-2 2h-1a2 2 0 1 1-4 0H9a2 2 0 1 1-4 0H4c-.6 0-1-.4-1-1v-1Z"/><path d="M7 8 9 5h4" stroke-linecap="round"/></svg>',
  bike: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="6" cy="15" r="3"/><circle cx="18" cy="15" r="3"/><path d="M6 15 9 8h3l2 4h4M12 8l2 4M9 15h5" stroke-linecap="round"/></svg>',
  garage: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 10 12 3l9 7v10H3V10Z"/><path d="M8 20v-6h8v6" /></svg>',
  shirt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 4 4 7l2 3 2-1v10h8V9l2 1 2-3-4-3-1 2h-6L8 4Z" stroke-linejoin="round"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3 20 6v5c0 5.25-3.4 8.74-8 10-4.6-1.26-8-4.75-8-10V6l8-3Z"/><path d="m9 12 2 2 4-5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  star2: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m12 3 2.5 5 5.5.8-4 3.9.9 5.6-4.9-2.6-4.9 2.6.9-5.6-4-3.9 5.5-.8L12 3Z"/><path d="M6 19h12" stroke-linecap="round"/></svg>',
  wand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m4 20 10-10M14 4v3M20 10h-3M17.5 6.5 16 8M7 7l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2Z" stroke-linecap="round"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2 12h2.5M19.5 12H22M4.2 19.8 6 18M18 6l1.8-1.8" stroke-linecap="round"/></svg>',
  badge: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3 8 5H5v4l-2 3 2 3v4h3l4 2 4-2h3v-4l2-3-2-3V5h-3l-4-2Z"/><path d="m9 12 2 2 4-5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 7.5 12 3l9 4.5-9 4.5-9-4.5Z"/><path d="M3 7.5V16l9 5 9-5V7.5M12 12v9" stroke-linejoin="round"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 4 5.5 4 9s-1.5 6.5-4 9c-2.5-2.5-4-5.5-4-9s1.5-6.5 4-9Z"/></svg>'
};

const state = {
  filter: 'all',
  selected: new Set(),
  pkg: null
};

const catalogEl = document.getElementById('catalog');
const filtersEl = document.getElementById('filters');
const modCountEl = document.getElementById('modCount');
const orderListEl = document.getElementById('orderList');
const orderEmptyEl = document.getElementById('orderEmpty');
const orderBarCountEl = document.getElementById('orderBarCount');
const orderBarEl = document.getElementById('orderBar');
const waBtnEl = document.getElementById('waBtn');
const waNumberEl = document.getElementById('waNumber');
const clearBtn = document.getElementById('clearSelection');
const orderPackageEl = document.getElementById('orderPackage');
const orderPackageNameEl = document.getElementById('orderPackageName');

function getFilteredMods() {
  if (state.filter === 'all') return MODS;
  return MODS.filter(m => m.cat === state.filter);
}

function renderCatalog() {
  const mods = getFilteredMods();
  catalogEl.innerHTML = mods.map(mod => {
    const selected = state.selected.has(mod.id);
    return `
      <article class="mod-card ${selected ? 'is-selected' : ''}" data-mod-id="${mod.id}" role="button" tabindex="0" aria-pressed="${selected}" aria-label="Pilih mod ${mod.name}">
        <div class="mod-card__top">
          <div class="mod-card__icon" aria-hidden="true">${ICONS[mod.icon] || ICONS.star}</div>
          <div class="mod-card__check" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><path d="m5 12 4.5 4.5L19 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </div>
        </div>
        <p class="mod-card__cat">${mod.catLabel}</p>
        <h3 class="mod-card__name">${mod.name}</h3>
        <p class="mod-card__desc">${mod.desc}</p>
        <span class="mod-card__tag">${selected ? '✓ Ditambahkan' : mod.tag}</span>
      </article>
    `;
  }).join('');
  modCountEl.textContent = String(MODS.length);
}

function toggleMod(id) {
  if (state.selected.has(id)) state.selected.delete(id);
  else state.selected.add(id);
  renderCatalog();
  renderOrder();
}

function renderOrder() {
  const selectedMods = MODS.filter(m => state.selected.has(m.id));
  const count = selectedMods.length;
  orderBarCountEl.textContent = String(count);
  orderBarEl.classList.toggle('is-visible', count > 0 || !!state.pkg);

  if (count === 0) {
    orderListEl.innerHTML = '<p class="order-summary__empty" id="orderEmpty">Belum ada mod dipilih. <a href="#katalog">Pilih dari katalog</a>.</p>';
  } else {
    orderListEl.innerHTML = `
      <ul class="order-items">
        ${selectedMods.map(m => `
          <li class="order-item">
            <span class="order-item__name">${m.name}</span>
            <button class="order-item__remove" type="button" data-remove-id="${m.id}" aria-label="Hapus ${m.name}">×</button>
          </li>
        `).join('')}
      </ul>
    `;
  }

  if (state.pkg) {
    orderPackageEl.hidden = false;
    orderPackageNameEl.textContent = state.pkg;
  } else {
    orderPackageEl.hidden = true;
    orderPackageNameEl.textContent = '';
  }

  updateWaLink(selectedMods);
}

function updateWaLink(selectedMods) {
  const number = (waNumberEl.value || '').replace(/[^0-9]/g, '');
  const lines = [
    'Halo AryaDnura, saya mau order GTA 6 Mod untuk PS5 ORI.',
    ''
  ];

  if (state.pkg) {
    lines.push(`Paket: ${state.pkg}`);
  }

  if (selectedMods.length > 0) {
    lines.push('Mod yang dipilih:');
    selectedMods.forEach((m, i) => lines.push(`${i + 1}. ${m.name} (${m.catLabel})`));
  } else if (!state.pkg) {
    lines.push('Saya mau tanya-tanya dulu daftar mod nya.');
  }

  lines.push('', 'Boleh info harga dan prosesnya ya. Terima kasih!');

  const text = encodeURIComponent(lines.join('\n'));
  const safeNumber = number || '628123456789';
  waBtnEl.href = `https://wa.me/${safeNumber}?text=${text}`;
}

function bindCatalog() {
  catalogEl.addEventListener('click', (e) => {
    const card = e.target.closest('[data-mod-id]');
    if (!card) return;
    toggleMod(card.dataset.modId);
  });
  catalogEl.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('[data-mod-id]');
    if (!card) return;
    e.preventDefault();
    toggleMod(card.dataset.modId);
  });
}

function bindFilters() {
  filtersEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    state.filter = btn.dataset.filter;
    filtersEl.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('is-active', b === btn));
    renderCatalog();
  });
}

function bindOrder() {
  orderListEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-remove-id]');
    if (!btn) return;
    state.selected.delete(btn.dataset.removeId);
    renderCatalog();
    renderOrder();
  });

  clearBtn.addEventListener('click', () => {
    state.selected.clear();
    state.pkg = null;
    renderCatalog();
    renderOrder();
  });

  waNumberEl.addEventListener('input', () => {
    renderOrder();
  });
}

function bindPackages() {
  document.querySelectorAll('[data-package]').forEach(link => {
    link.addEventListener('click', () => {
      state.pkg = link.dataset.package;
      renderOrder();
    });
  });
}

function bindNav() {
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('mainNav');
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

function animateStats() {
  const counters = document.querySelectorAll('[data-count]');
  if (!('IntersectionObserver' in window)) {
    counters.forEach(el => { el.textContent = el.dataset.count; });
    return;
  }
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.count);
      const duration = 1400;
      const start = performance.now();
      function tick(now) {
        const p = Math.min((now - start) / duration, 1);
        const ease = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(target * ease));
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = String(target);
      }
      requestAnimationFrame(tick);
      obs.unobserve(el);
    });
  }, { threshold: 0.4 });
  counters.forEach(el => obs.observe(el));
}

function setYear() {
  const y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());
}

function init() {
  setYear();
  renderCatalog();
  renderOrder();
  bindCatalog();
  bindFilters();
  bindOrder();
  bindPackages();
  bindNav();
  animateStats();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
