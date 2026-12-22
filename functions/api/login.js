import { json, verifyPassword, signSession, sessionCookie, bootstrapAdmin } from '../_lib/auth.js';

export async function onRequestPost({ request, env }) {
  await bootstrapAdmin(env);
  let body;
  try { body = await request.json(); } catch { return json({ error: 'Format request tidak valid.' }, 400); }
  const username = String(body.username || '').trim();
  const password = String(body.password || '');
  if (!username || !password) return json({ error: 'Isi ID dan password.' }, 400);

  const row = await env.DB.prepare(
    'SELECT id, username, display_name, password_hash, role, crown_rank, status FROM members WHERE username = ? COLLATE NOCASE'
  ).bind(username).first();
  if (!row || row.status !== 'active' || !(await verifyPassword(password, row.password_hash))) {
    return json({ error: 'ID atau password salah.' }, 401);
  }

  const token = await signSession({ u: row.username, r: row.role, exp: Date.now() + 7 * 86400000 }, env.AUTH_SECRET);
  return json({
    user: {
      username: row.username,
      displayName: row.display_name,
      role: row.role,
      crownRank: row.crown_rank
    }
  }, 200, { 'Set-Cookie': sessionCookie(token) });
}
