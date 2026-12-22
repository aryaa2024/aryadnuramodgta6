import { json, bootstrapAdmin } from '../_lib/auth.js';

export async function onRequestGet({ env }) {
  await bootstrapAdmin(env);
  const { results } = await env.DB.prepare(
    "SELECT display_name, crown_rank, created_at FROM members WHERE role='member' AND status='active' ORDER BY (crown_rank IS NULL), crown_rank ASC, id ASC"
  ).all();
  const list = (results || []).map((r) => ({ name: r.display_name, crownRank: r.crown_rank }));
  return json({
    top: list.filter((m) => m.crownRank && m.crownRank <= 3),
    others: list.filter((m) => !m.crownRank || m.crownRank > 3),
    total: list.length
  }, 200, { 'Cache-Control': 'no-store' });
}
