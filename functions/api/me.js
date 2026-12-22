import { json, getSession } from '../_lib/auth.js';

export async function onRequestGet({ request, env }) {
  const user = await getSession(request, env);
  return json({ user });
}
