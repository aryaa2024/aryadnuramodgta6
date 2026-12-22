/* ===== AryaDnura GTA 6 Mod Menu — PS5 ORI ===== */
const CFG = window.AD_CONFIG || { waNumber: '628123456789', priceLabel: 'Rp 1.200.000' };

const CATS = {
  karakter: { name: 'Karakter', desc: 'pilihan karakter utama & pendukung GTA 6' },
  baju:     { name: 'Baju / Outfit', desc: 'katalog outfit Lucia & Jason (atas, bawah, sepatu, aksesoris)' },
  mobil:    { name: 'Mobil', desc: 'katalog kendaraan lengkap dengan tipe & brand' },
  senjata:  { name: 'Senjata', desc: 'katalog senjata & variant lengkap' }
};

const TEASERS = {
  karakter: ['characters/gta6/renders/lucia-caminos-v3.webp', 'characters/gta6/renders/jason-duval-v3.webp', 'characters/gta6/renders/brian-heder-v3.webp', 'characters/gta6/renders/raul-bautista-v3.webp'],
  baju:     ['gta6/gear/wardrobe-3d/lucia-top-cf44002d3f.webp', 'gta6/gear/wardrobe-3d/lucia-bracelet-d74c72a7ca.webp', 'gta6/gear/wardrobe-3d/lucia-bottom-d9aa861188.webp', 'gta6/gear/wardrobe-3d/lucia-feet-b915797a34.webp'],
  mobil:    ['gta6/vehicles/buffalo.webp', 'gta6/vehicles/hustler.webp', 'gta6/vehicles/hermes.webp', 'gta6/vehicles/slamvan.webp'],
  senjata:  ['gta6/weapons/pistol_service_default.webp', 'gta6/weapons/revolver_magnum_default.webp', 'gta6/weapons/pistol_fiftycal_default.webp', 'gta6/weapons/pistol_military_default.webp']
};

const CROWN_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 17 5 7l4.5 4L12 5l2.5 6L19 7l2 10H3Z" stroke-linejoin="round"/><path d="M4 20h16" stroke-linecap="round"/></svg>`;
const CHECK_SVG = `<svg viewBox="0 0 24 24" fill="none"><path d="m5 12 4.5 4.5L19 7" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const state = {
  user: null,
  catalog: null,
  byId: new Map(),
  activeCat: 'karakter',
  q: '',
  filter: '',
  selected: new Set(),
  limit: 48
};

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

async function api(url, opts = {}) {
  const res = await fetch(url, { credentials: 'same-origin', ...opts });
  let data = {};
  try { data = await res.json(); } catch {}
  if (!res.ok) throw new Error(data.error || 'Request gagal (' + res.status + ')');
  return data;
}

function toast(msg) {
  const el = $('toast');
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { el.hidden = true; }, 3000);
}

function waUrl(message) {
  const num = String(CFG.waNumber || '').replace(/[^0-9]/g, '');
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}

function payMessage() {
  return [
    'Halo AryaDnura, saya mau langganan MEMBER GTA 6 Mod Menu (PS5 ORI).',
    '',
    `Paket: Member AryaDnura — ${CFG.priceLabel}`,
    'Benefit: Free update',
    '',
    'Mohon info cara pembayaran & dibuatkan ID + password member ya. Terima kasih!'
  ].join('\n');
}

function orderMessage() {
  const picked = [...state.selected].map((id) => state.byId.get(id)).filter(Boolean);
  const lines = [
    'Halo AryaDnura, saya mau order mod GTA 6 (PS5 ORI).',
    '',
    `ID Member: ${state.user?.username || '-'} (${state.user?.displayName || '-'})`,
    `Paket: Member — ${CFG.priceLabel} (Free update)`,
    ''
  ];
  if (!picked.length) {
    lines.push('Pilihan mod: (belum ada yang dipilih, mau konsultasi dulu)');
  } else {
    lines.push(`Pilihan mod (${picked.length} item):`);
    Object.keys(CATS).forEach((cat) => {
      const list = picked.filter((i) => i.cat === cat);
      if (!list.length) return;
      lines.push(`- ${CATS[cat].name} (${list.length}):`);
      list.forEach((i) => lines.push(`  • ${i.name}`));
    });
  }
  lines.push('', 'Mohon diproses ya. Terima kasih!');
  return lines.join('\n');
}

/* ===== LEADERBOARD & MEMBER LIST ===== */
function renderMembers(data) {
  const fallback = [
    { name: 'Bos Kevin', crownRank: 1 },
    { name: 'Bos Dito', crownRank: 2 },
    { name: 'Bos Riko', crownRank: 3 }
  ];
  const top = (data && data.top && data.top.length) ? data.top : fallback;
  const others = (data && data.others) || [];
  const total = (data && typeof data.total === 'number') ? data.total : top.length + others.length;
  const titles = ['TOP MEMBER #1', 'TOP MEMBER #2', 'TOP MEMBER #3'];
  const medals = ['🥇', '🥈', '🥉'];

  $('topPodium').innerHTML = [1, 2, 3].map((rank) => {
    const m = top.find((x) => Number(x.crownRank) === rank);
    return `<article class="podium__card podium__card--${rank}">
      <span class="podium__medal" aria-hidden="true">${medals[rank - 1]}</span>
      <div class="podium__crown" style="color:var(--${rank === 1 ? 'gold' : rank === 2 ? 'silver' : 'bronze'})">${CROWN_SVG}</div>
      <div class="podium__rank">${titles[rank - 1]}</div>
      <h3 class="podium__name">${esc(m ? m.name : '—')}</h3>
      <div class="podium__sub">ARYADNURA MEMBER</div>
    </article>`;
  }).join('');

  $('memberTotal').textContent = String(total);
  $('memberChips').innerHTML = [
    ...top.map((m) => `<span class="member-chip member-chip--crown">👑 ${esc(m.name)}</span>`),
    ...others.map((m) => `<span class="member-chip">${esc(m.name)}</span>`)
  ].join('');
}

async function loadMembers() {
  try { renderMembers(await api('/api/members')); }
  catch { renderMembers(null); }
}

/* ===== AUTH UI ===== */
function updateAuthUI() {
  const isMember = !!state.user;
  const label = isMember ? `Login sebagai ${state.user.displayName}` : 'Belum login — detail khusus member';
  $('authStatusText').textContent = label;
  $('authStatus').classList.toggle('is-member', isMember);
  ['headerAuthBtn', 'heroAuthBtn', 'menuAuthBtn'].forEach((id) => {
    const b = $(id);
    if (b) b.textContent = isMember ? 'Logout' : (id === 'menuAuthBtn' ? 'Login / Daftar Member' : 'Login Member');
  });
  renderMenu();
}

function openLogin() { $('loginModal').hidden = false; $('loginError').hidden = true; $('loginUser').focus(); }
function closeLogin() { $('loginModal').hidden = true; }
function handleAuthClick() {
  if (state.user) {
    api('/api/logout', { method: 'POST' }).catch(() => {});
    state.user = null; state.catalog = null; state.byId.clear(); state.selected.clear();
    updateAuthUI();
    toast('Berhasil logout.');
  } else openLogin();
}

async function submitLogin(e) {
  e.preventDefault();
  const err = $('loginError');
  err.hidden = true;
  try {
    const res = await api('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: $('loginUser').value, password: $('loginPass').value })
    });
    state.user = res.user;
    $('loginForm').reset();
    closeLogin();
    updateAuthUI();
    await loadCatalog();
    toast(`Selamat datang, ${state.user.displayName}!`);
  } catch (ex) {
    err.textContent = ex.message;
    err.hidden = false;
  }
}

/* ===== CATALOG ===== */
async function loadCatalog() {
  try {
    const res = await api('/api/catalog');
    state.catalog = res.catalog;
    state.byId = new Map(res.catalog.items.map((i) => [i.id, i]));
    updateCounts();
    try {
      const picks = await api('/api/picks');
      state.selected = new Set((picks.items || []).filter((id) => state.byId.has(id)));
    } catch {}
    renderMenu();
  } catch (ex) {
    toast('Gagal memuat katalog: ' + ex.message);
  }
}

function updateCounts() {
  Object.keys(CATS).forEach((cat) => {
    const el = $('count-' + cat);
    if (!el) return;
    const total = state.catalog ? (state.catalog.counts[cat] || 0) : 0;
    el.textContent = total ? total.toLocaleString('id-ID') : $('count-' + cat).dataset.base || el.textContent;
  });
}

function selectCat(cat) {
  state.activeCat = cat;
  state.q = '';
  state.filter = '';
  state.limit = 48;
  $('searchInput').value = '';
  document.querySelectorAll('[data-cat]').forEach((b) => b.classList.toggle('is-active', b.dataset.cat === cat));
  renderMenu();
}

/* ===== LOCKED PREVIEW ===== */
function renderLocked() {
  const cat = state.activeCat;
  $('lockedTitle').textContent = `Detail list ${CATS[cat].name} khusus MEMBER`;
  $('lockedDesc').innerHTML = `Buka seluruh nama & gambar ${CATS[cat].desc}, pilih item favoritmu, lalu kirim order otomatis. Langganan <strong>${esc(CFG.priceLabel)}</strong> · <strong>Free Update</strong>.`;
  $('lockedTeaser').innerHTML = (TEASERS[cat] || []).map((p, i) => `
    <div class="teaser-card">
      <img src="assets/img/${esc(p)}" alt="" loading="lazy" />
      <div class="teaser-card__lock"><strong>🔒 ITEM #${i + 1}</strong><small>Member Only</small></div>
    </div>`).join('');
}

/* ===== FILTERS & GRID ===== */
function filterOptions(cat) {
  const list = state.catalog?.items.filter((i) => i.cat === cat) || [];
  const parts = new Map();
  list.forEach((i) => {
    String(i.meta || '').split('·').map((s) => s.trim()).filter(Boolean).forEach((seg) => {
      parts.set(seg, (parts.get(seg) || 0) + 1);
    });
  });
  return [...parts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 14).map((e) => e[0]);
}

function renderFilters() {
  const opts = filterOptions(state.activeCat);
  $('filterRow').innerHTML = ['', ...opts].map((v) =>
    `<button type="button" class="filter-chip ${state.filter === v ? 'is-active' : ''}" data-filter="${esc(v)}">${v ? esc(v) : 'Semua'}</button>`
  ).join('');
}

function visibleItems() {
  let list = (state.catalog?.items || []).filter((i) => i.cat === state.activeCat);
  if (state.filter) {
    list = list.filter((i) => String(i.meta || '').includes(state.filter));
  }
  const q = state.q.trim().toLowerCase();
  if (q) list = list.filter((i) => i.name.toLowerCase().includes(q) || String(i.meta || '').toLowerCase().includes(q) || String(i.desc || '').toLowerCase().includes(q));
  return list;
}

const CAT_ICON = { karakter: '🧑', baju: '👕', mobil: '🏎️', senjata: '🔫' };
function placeholderHtml(cat) {
  return `<div class="pick-card__placeholder"><span>${CAT_ICON[cat] || '🎮'}</span><small>Foto belum tersedia</small></div>`;
}
function mediaHtml(it) {
  if (!it.img) return placeholderHtml(it.cat);
  return `<img class="pick-card__img" src="${esc(it.img)}" alt="${esc(it.name)}" loading="lazy" />`;
}

function renderGrid() {
  if (!state.catalog) return;
  const list = visibleItems();
  $('resultCount').textContent = `${list.length.toLocaleString('id-ID')} item`;
  const slice = list.slice(0, state.limit);
  $('modGrid').innerHTML = slice.length ? slice.map((it) => {
    const on = state.selected.has(it.id);
    return `<button type="button" class="pick-card ${on ? 'is-on' : ''}" data-id="${esc(it.id)}" aria-pressed="${on}">
      <div class="pick-card__media">
        ${mediaHtml(it)}
        <span class="pick-card__check">${CHECK_SVG}</span>
      </div>
      <div class="pick-card__body">
        <span class="pick-card__meta">${esc(it.meta)}</span>
        <span class="pick-card__name">${esc(it.name)}</span>
        <span class="pick-card__desc">${esc(it.desc)}</span>
      </div>
    </button>`;
  }).join('') : `<div class="empty-state">Tidak ada item yang cocok dengan pencarian/filter ini.</div>`;

  $('loadMoreBtn').hidden = list.length <= state.limit;
  $('loadMoreBtn').textContent = `Muat lebih banyak (${Math.min(48, list.length - state.limit)} dari ${(list.length - state.limit).toLocaleString('id-ID')})`;
}

function renderSelectionBar() {
  const n = state.selected.size;
  $('selectionCount').textContent = String(n);
  const show = !!state.user && !!state.catalog;
  $('selectionBar').hidden = !show;
  document.body.classList.toggle('has-selection-bar', show);
  if (show) $('waOrderBtn').href = waUrl(orderMessage());
}

function renderMenu() {
  const unlocked = !!(state.user && state.catalog);
  $('lockedView').hidden = unlocked;
  $('memberView').hidden = !unlocked;
  if (unlocked) { renderFilters(); renderGrid(); }
  else renderLocked();
  renderSelectionBar();
}

function toggleItem(id) {
  if (state.selected.has(id)) state.selected.delete(id);
  else state.selected.add(id);
  const card = $('modGrid').querySelector(`[data-id="${CSS.escape(id)}"]`);
  if (card) {
    const on = state.selected.has(id);
    card.classList.toggle('is-on', on);
    card.setAttribute('aria-pressed', String(on));
  }
  renderSelectionBar();
}

/* ===== BIND ===== */
function bind() {
  document.querySelectorAll('[data-cat]').forEach((b) => b.addEventListener('click', () => selectCat(b.dataset.cat)));
  $('searchInput').addEventListener('input', (e) => { state.q = e.target.value; state.limit = 48; renderGrid(); });
  $('filterRow').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    state.filter = btn.dataset.filter;
    state.limit = 48;
    renderFilters(); renderGrid();
  });
  $('modGrid').addEventListener('click', (e) => {
    const card = e.target.closest('[data-id]');
    if (card) toggleItem(card.dataset.id);
  });
  $('loadMoreBtn').addEventListener('click', () => { state.limit += 48; renderGrid(); });

  ['headerAuthBtn', 'heroAuthBtn', 'menuAuthBtn', 'lockedLoginBtn'].forEach((id) => $(id)?.addEventListener('click', handleAuthClick));
  ['lockedPayBtn', 'modalPayBtn', 'bottomWaBtn'].forEach((id) => {
    $(id)?.addEventListener('click', (e) => { e.preventDefault(); window.open(waUrl(payMessage()), '_blank', 'noopener'); });
  });
  $('bottomWaBtn').href = waUrl(payMessage());

  $('loginClose').addEventListener('click', closeLogin);
  $('loginModal').addEventListener('click', (e) => { if (e.target === $('loginModal')) closeLogin(); });
  $('loginForm').addEventListener('submit', submitLogin);

  $('savePicksBtn').addEventListener('click', async () => {
    try {
      await api('/api/picks', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: [...state.selected] }) });
      toast(`Pilihan (${state.selected.size} item) tersimpan di akunmu.`);
    } catch (ex) { toast(ex.message); }
  });
  $('clearPicksBtn').addEventListener('click', () => { state.selected.clear(); renderGrid(); renderSelectionBar(); });

  const toggle = $('navToggle'), nav = $('mainNav');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
    nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false');
  }));

  // fallback kalau ada gambar yang gagal dimuat
  document.addEventListener('error', (e) => {
    const img = e.target;
    if (!img || !img.classList || !img.classList.contains('pick-card__img')) return;
    const card = img.closest('.pick-card');
    const it = card && state.byId.get(card.dataset.id);
    img.outerHTML = placeholderHtml(it ? it.cat : '');
  }, true);

  initMusic();
}

/* ===== MUSIC AUTOPLAY ===== */
function initMusic() {
  const audio = $('bgMusic');
  const btn = $('musicToggle');
  if (!audio || !btn) return;
  if (CFG.musicSrc) audio.src = CFG.musicSrc;
  let wantPlay = true;
  audio.volume = 0.55;
  const sync = () => {
    btn.textContent = wantPlay ? '🔊' : '🔇';
    btn.classList.toggle('is-muted', !wantPlay);
    btn.setAttribute('aria-label', wantPlay ? 'Matikan musik' : 'Nyalakan musik');
    btn.title = wantPlay ? 'Musik: aktif (klik untuk matikan)' : 'Musik: mati (klik untuk nyalakan)';
  };
  const tryPlay = () => { if (wantPlay) audio.play().catch(() => {}); };
  tryPlay();
  const unlock = () => {
    if (wantPlay && audio.paused) tryPlay();
    if (!audio.paused) {
      document.removeEventListener('pointerdown', unlock);
      document.removeEventListener('keydown', unlock);
    }
  };
  document.addEventListener('pointerdown', unlock);
  document.addEventListener('keydown', unlock);
  btn.addEventListener('click', (e) => {
    e.preventDefault(); e.stopPropagation();
    wantPlay = !wantPlay;
    if (wantPlay) tryPlay(); else audio.pause();
    sync();
  });
  sync();
}

async function init() {
  document.querySelectorAll('[id^="priceLabel"], [id="lockedPrice"], [id="stepPrice"]').forEach((el) => { el.textContent = CFG.priceLabel; });
  document.querySelectorAll('[id^="count-"]').forEach((el) => { el.dataset.base = el.textContent; });
  bind();
  updateAuthUI();
  loadMembers();
  try {
    const me = await api('/api/me');
    if (me.user) { state.user = me.user; updateAuthUI(); await loadCatalog(); }
  } catch {}
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
