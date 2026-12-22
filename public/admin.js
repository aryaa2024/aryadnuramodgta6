/* ===== Panel Owner AryaDnura ===== */
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

let me = null;
let editingId = null;

async function api(url, opts = {}) {
  const res = await fetch(url, { credentials: 'same-origin', ...opts });
  let data = {};
  try { data = await res.json(); } catch {}
  if (!res.ok) throw new Error(data.error || 'Gagal (' + res.status + ')');
  return data;
}
function toast(msg) {
  const el = $('toast'); el.textContent = msg; el.hidden = false;
  clearTimeout(toast._t); toast._t = setTimeout(() => { el.hidden = true; }, 3200);
}

function showDash(user) {
  me = user;
  $('adminLoginBox').hidden = true;
  $('adminDash').hidden = false;
  $('adminWelcome').textContent = `Masuk sebagai ${user.displayName} (${user.username})`;
  loadMembers();
}

async function init() {
  try {
    const res = await api('/api/me');
    if (res.user && res.user.role === 'admin') showDash(res.user);
  } catch {}

  $('adminLoginForm').addEventListener('submit', async (e) => {
    e.preventDefault(); $('adminLoginError').hidden = true;
    try {
      const res = await api('/api/login', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: $('adminUser').value, password: $('adminPass').value })
      });
      if (res.user.role !== 'admin') {
        $('adminLoginError').textContent = 'Akun ini bukan akun owner.';
        $('adminLoginError').hidden = false;
        return;
      }
      $('adminLoginForm').reset();
      showDash(res.user);
    } catch (ex) {
      $('adminLoginError').textContent = ex.message;
      $('adminLoginError').hidden = false;
    }
  });

  $('adminLogoutBtn').addEventListener('click', async () => {
    await api('/api/logout', { method: 'POST' }).catch(() => {});
    me = null; $('adminDash').hidden = true; $('adminLoginBox').hidden = false;
  });

  $('createForm').addEventListener('submit', async (e) => {
    e.preventDefault(); $('createError').hidden = true; $('credsBox').hidden = true;
    try {
      const body = {
        username: $('newUsername').value.trim().toLowerCase(),
        displayName: $('newDisplayName').value.trim(),
        password: $('newPassword').value,
        crownRank: $('newCrown').value ? Number($('newCrown').value) : null,
        note: $('newNote').value.trim()
      };
      const res = await api('/api/admin/members', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
      });
      $('credsBox').innerHTML = `<strong>✅ Akun member berhasil dibuat!</strong> Kirim kredensial ini ke customer:<br/>
        <code>ID: ${esc(res.credentials.username)}</code><code>Password: ${esc(res.credentials.password)}</code>
        <button class="btn btn--small btn--ghost" style="margin-top:10px;" type="button" id="copyCreds">Salin Teks</button>`;
      $('credsBox').hidden = false;
      $('copyCreds').addEventListener('click', () => {
        const txt = `Halo! Akun member AryaDnura kamu sudah aktif.\nID: ${res.credentials.username}\nPassword: ${res.credentials.password}\nLogin di https://aryadnuramodgta6.pages.dev untuk membuka detail katalog mod. Free update!`;
        navigator.clipboard.writeText(txt).then(() => toast('Teks akun disalin.')).catch(() => toast('Salin manual ya.'));
      });
      $('createForm').reset();
      loadMembers();
      toast('Member baru dibuat.');
    } catch (ex) {
      $('createError').textContent = ex.message; $('createError').hidden = false;
    }
  });

  $('refreshBtn').addEventListener('click', loadMembers);
  $('memberRows').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    const id = Number(btn.dataset.id);
    if (btn.dataset.act === 'edit') openEdit(id);
    if (btn.dataset.act === 'del') delMember(id, btn.dataset.name);
  });

  $('editClose').addEventListener('click', () => { $('editModal').hidden = true; });
  $('editModal').addEventListener('click', (e) => { if (e.target === $('editModal')) $('editModal').hidden = true; });
  $('editForm').addEventListener('submit', async (e) => {
    e.preventDefault(); $('editError').hidden = true;
    try {
      const body = {
        displayName: $('editName').value.trim(),
        crownRank: $('editCrown').value ? Number($('editCrown').value) : null,
        status: $('editStatus').value,
        note: $('editNote').value.trim()
      };
      if ($('editPass').value) body.password = $('editPass').value;
      await api('/api/admin/members/' + editingId, {
        method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
      });
      $('editModal').hidden = true;
      loadMembers();
      toast('Perubahan tersimpan.');
    } catch (ex) {
      $('editError').textContent = ex.message; $('editError').hidden = false;
    }
  });
}

async function loadMembers() {
  try {
    const res = await api('/api/admin/members');
    const list = res.members || [];
    $('accountCount').textContent = `${list.length} akun terdaftar`;
    $('memberRows').innerHTML = list.map((m) => `
      <tr>
        <td><strong>${esc(m.displayName)}</strong><small>@${esc(m.username)} · ${esc(m.note || '')}</small></td>
        <td>${m.role === 'admin' ? '<span class="tag tag--admin">OWNER</span>' : '<span class="tag">MEMBER</span>'}</td>
        <td>${m.crownRank ? `<span class="tag tag--gold">👑 #${m.crownRank}</span>` : '—'}</td>
        <td><span class="tag ${m.status === 'active' ? 'tag--active' : 'tag--off'}">${m.status === 'active' ? 'Aktif' : 'Nonaktif'}</span></td>
        <td><div class="row-actions">
          <button type="button" data-act="edit" data-id="${m.id}">Edit / Reset Pass</button>
          ${m.role !== 'admin' ? `<button type="button" class="danger" data-act="del" data-id="${m.id}" data-name="${esc(m.displayName)}">Hapus</button>` : ''}
        </div></td>
      </tr>`).join('');
  } catch (ex) { toast(ex.message); }
}

function openEdit(id) {
  const row = [...($('memberRows').querySelectorAll('tr'))].find((r) => r.querySelector(`[data-id="${id}"]`));
  // ambil data dari API agar selalu akurat
  api('/api/admin/members').then((res) => {
    const m = (res.members || []).find((x) => x.id === id);
    if (!m) return;
    editingId = id;
    $('editTitle').textContent = `Edit ${m.displayName}`;
    $('editName').value = m.displayName;
    $('editPass').value = '';
    $('editCrown').value = m.crownRank ? String(m.crownRank) : '';
    $('editStatus').value = m.status;
    $('editNote').value = m.note || '';
    $('editError').hidden = true;
    $('editModal').hidden = false;
  }).catch((ex) => toast(ex.message));
}

async function delMember(id, name) {
  if (!confirm(`Hapus akun "${name}"?`)) return;
  try {
    await api('/api/admin/members/' + id, { method: 'DELETE' });
    loadMembers();
    toast('Akun dihapus.');
  } catch (ex) { toast(ex.message); }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
