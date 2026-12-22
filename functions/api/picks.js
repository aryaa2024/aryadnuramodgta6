import { json, requireUser } from '../_lib/auth.js';

export async function onRequestGet({ request, env }) {
  const { user, response } = await requireUser(request, env, true);
  if (response) return response;
  const row = await env.DB.prepare('SELECT items_json, updated_at FROM picks WHERE username = ? COLLATE NOCASE')
    .bind(user.username).first();
  return json({ items: row ? JSON.parse(row.items_json) : [], updatedAt: row?.updated_at || null });
}

export async function onRequestPost({ request, env }) {
  const { user, response } = await requireUser(request, env, true);
  if (response) return response;
  let body;
  try { body = await request.json(); } catch { return json({ error: 'Format tidak valid.' }, 400); }
  const items = Array.isArray(body.items) ? body.items.slice(0, 1500).map(String) : [];
  await env.DB.prepare(
    'INSERT INTO picks (username, items_json, updated_at) VALUES (?, ?, datetime(\'now\')) ON CONFLICT(username) DO UPDATE SET items_json=excluded.items_json, updated_at=excluded.updated_at'
  ).bind(user.username, JSON.stringify(items)).run();
  return json({ ok: true, count: items.length });
}
