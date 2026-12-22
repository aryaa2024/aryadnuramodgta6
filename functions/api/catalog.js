import catalog from '../../private/catalog.json';
import { json, requireUser } from '../_lib/auth.js';

// Detail katalog HANYA dikirim ke member yang sudah login
export async function onRequestGet({ request, env }) {
  const { user, response } = await requireUser(request, env, true);
  if (response) return response;
  return json({ user, catalog }, 200, { 'Cache-Control': 'private, no-store' });
}
