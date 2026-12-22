import { json, requireAdmin, hashPassword } from '../../_lib/auth.js';

function publicRow(r) {
  return {
    id: r.id,
    username: r.username,
    displayName: r.display_name,
    role: r.role,
    crownRank: r.crown_rank,
    status: r.status,
    note: r.note,
    createdAt: r.created_at
  };
}

export async function onRequestGet({ request, env }) {
  const { response } = await requireAdmin(request, env);
  if (response) return response;
  const { results } = await env.DB.prepare('SELECT * FROM members ORDER BY (crown_rank IS NULL), crown_rank ASC, id ASC').all();
  return json({ members: (results || []).map(publicRow) });
}

export async function onRequestPost({ request, env }) {
  const { response } = await requireAdmin(request, env);
  if (response) return response;
  let body;
  try { body = await request.json(); } catch { return json({ error: 'Format tidak valid.' }, 400); }
  const username = String(body.username || '').trim().toLowerCase();
  const displayName = String(body.displayName || body.username || '').trim();
  const password = String(body.password || '');
  const role = body.role === 'admin' ? 'admin' : 'member';
  const crownRank = body.crownRank ? Number(body.crownRank) : null;
  const note = String(body.note || '').trim();

  if (!/^[a-z0-9._-]{3,32}$/.test(username)) return json({ error: 'ID harus 3–32 karakter (huruf kecil, angka, titik, _ atau -).' }, 400);
  if (password.length < 6) return json({ error: 'Password minimal 6 karakter.' }, 400);
  if (!displayName) return json({ error: 'Nama tampilan wajib diisi.' }, 400);
  if (crownRank !== null && ![1, 2, 3].includes(crownRank)) return json({ error: 'Mahkota hanya untuk peringkat 1, 2, atau 3.' }, 400);

  const exists = await env.DB.prepare('SELECT id FROM members WHERE username = ? COLLATE NOCASE').bind(username).first();
  if (exists) return json({ error: 'ID sudah terdaftar.' }, 409);

  const hash = await hashPassword(password);
  await env.DB.prepare(
    'INSERT INTO members (username, display_name, password_hash, role, crown_rank, status, note) VALUES (?, ?, ?, ?, ?, ?, ?)'
  ).bind(username, displayName, hash, role, crownRank, 'active', note).run();

  const row = await env.DB.prepare('SELECT * FROM members WHERE username = ? COLLATE NOCASE').bind(username).first();
  return json({ ok: true, credentials: { username, password, displayName }, member: publicRow(row) }, 201);
}
