import { json, requireAdmin, hashPassword } from '../../../_lib/auth.js';

export async function onRequestPatch({ request, env, params }) {
  const { response } = await requireAdmin(request, env);
  if (response) return response;
  const id = Number(params.id);
  if (!id) return json({ error: 'ID tidak valid.' }, 400);
  const row = await env.DB.prepare('SELECT * FROM members WHERE id = ?').bind(id).first();
  if (!row) return json({ error: 'Member tidak ditemukan.' }, 404);

  let body;
  try { body = await request.json(); } catch { return json({ error: 'Format tidak valid.' }, 400); }

  const displayName = body.displayName !== undefined ? String(body.displayName).trim() : row.display_name;
  const status = body.status !== undefined ? (body.status === 'disabled' ? 'disabled' : 'active') : row.status;
  const note = body.note !== undefined ? String(body.note).trim() : row.note;
  let crownRank = row.crown_rank;
  if (body.crownRank !== undefined) {
    if (body.crownRank === null || body.crownRank === '' || body.crownRank === 0) crownRank = null;
    else if ([1, 2, 3].includes(Number(body.crownRank))) crownRank = Number(body.crownRank);
    else return json({ error: 'Mahkota hanya 1, 2, atau 3.' }, 400);
  }
  let hash = row.password_hash;
  if (body.password) {
    if (String(body.password).length < 6) return json({ error: 'Password minimal 6 karakter.' }, 400);
    hash = await hashPassword(String(body.password));
  }
  if (!displayName) return json({ error: 'Nama tampilan tidak boleh kosong.' }, 400);

  await env.DB.prepare(
    'UPDATE members SET display_name=?, status=?, note=?, crown_rank=?, password_hash=? WHERE id=?'
  ).bind(displayName, status, note, crownRank, hash, id).run();

  return json({ ok: true });
}

export async function onRequestDelete({ request, env, params }) {
  const { user, response } = await requireAdmin(request, env);
  if (response) return response;
  const id = Number(params.id);
  if (!id) return json({ error: 'ID tidak valid.' }, 400);
  const row = await env.DB.prepare('SELECT id, username, role FROM members WHERE id = ?').bind(id).first();
  if (!row) return json({ error: 'Member tidak ditemukan.' }, 404);
  if (row.username.toLowerCase() === user.username.toLowerCase()) return json({ error: 'Tidak bisa menghapus akun admin yang sedang dipakai.' }, 400);
  await env.DB.prepare('DELETE FROM picks WHERE username = ? COLLATE NOCASE').bind(row.username).run();
  await env.DB.prepare('DELETE FROM members WHERE id = ?').bind(id).run();
  return json({ ok: true });
}
