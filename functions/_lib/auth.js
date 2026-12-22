// Helper auth untuk Cloudflare Pages Functions (D1 + Web Crypto)

export function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders
    }
  });
}

function toHex(buf) {
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
function fromHex(str) {
  const out = new Uint8Array(str.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(str.slice(i * 2, i * 2 + 2), 16);
  return out;
}
function b64urlEncode(bytes) {
  let s = '';
  for (const b of new Uint8Array(bytes)) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function b64urlDecode(str) {
  const s = str.replace(/-/g, '+').replace(/_/g, '/');
  const pad = s.length % 4 ? '='.repeat(4 - (s.length % 4)) : '';
  const bin = atob(s + pad);
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

export async function hashPassword(password, iterations = 100000) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
    key,
    256
  );
  return `pbkdf2$${iterations}$${toHex(salt)}$${toHex(bits)}`;
}

export async function verifyPassword(password, stored) {
  if (!stored || !stored.startsWith('pbkdf2$')) return false;
  const [, iterStr, saltHex, hashHex] = stored.split('$');
  const iterations = Number(iterStr);
  if (!iterations || !saltHex || !hashHex) return false;
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: fromHex(saltHex), iterations, hash: 'SHA-256' },
    key,
    256
  );
  return toHex(bits) === hashHex;
}

async function hmacKey(secret) {
  return crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}

export async function signSession(payload, secret) {
  const body = b64urlEncode(new TextEncoder().encode(JSON.stringify(payload)));
  const sig = await crypto.subtle.sign('HMAC', await hmacKey(secret), new TextEncoder().encode(body));
  return `${body}.${b64urlEncode(sig)}`;
}

export async function verifySession(token, secret) {
  if (!token || !secret) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [body, sig] = parts;
  let valid = false;
  try {
    valid = await crypto.subtle.verify('HMAC', await hmacKey(secret), b64urlDecode(sig), new TextEncoder().encode(body));
  } catch { return null; }
  if (!valid) return null;
  try {
    const payload = JSON.parse(new TextDecoder().decode(b64urlDecode(body)));
    if (!payload || typeof payload.exp !== 'number' || payload.exp < Date.now()) return null;
    return payload;
  } catch { return null; }
}

export function getCookie(request, name) {
  const header = request.headers.get('Cookie') || '';
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx < 0) continue;
    if (part.slice(0, idx).trim() === name) return decodeURIComponent(part.slice(idx + 1).trim());
  }
  return null;
}

export function sessionCookie(token, maxAge = 604800) {
  return `ad_session=${encodeURIComponent(token)}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${maxAge}`;
}
export function clearCookie() {
  return 'ad_session=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0';
}

// Auto-bootstrap admin dari secret saat pertama kali dipakai
export async function bootstrapAdmin(env) {
  const adminUser = (env.ADMIN_USERNAME || '').trim();
  const adminPass = (env.ADMIN_PASSWORD || '').trim();
  if (!adminUser || !adminPass) return;
  const found = await env.DB.prepare("SELECT id FROM members WHERE role='admin' LIMIT 1").first();
  if (found) return;
  const hash = await hashPassword(adminPass);
  await env.DB.prepare(
    "INSERT OR IGNORE INTO members (username, display_name, password_hash, role, status, note) VALUES (?, ?, ?, 'admin', 'active', 'Owner')"
  ).bind(adminUser, 'AryaDnura (Owner)', hash).run();
}

export async function getSession(request, env) {
  await bootstrapAdmin(env);
  const payload = await verifySession(getCookie(request, 'ad_session'), env.AUTH_SECRET);
  if (!payload || !payload.u) return null;
  const row = await env.DB.prepare('SELECT id, username, display_name, role, crown_rank, status FROM members WHERE username = ? COLLATE NOCASE')
    .bind(payload.u).first();
  if (!row || row.status !== 'active') return null;
  return {
    id: row.id,
    username: row.username,
    displayName: row.display_name,
    role: row.role,
    crownRank: row.crown_rank
  };
}

export async function requireUser(request, env, allowAdmin = true) {
  const user = await getSession(request, env);
  if (!user) return { user: null, response: json({ error: 'Silakan login sebagai member AryaDnura.' }, 401) };
  if (!allowAdmin && user.role !== 'member') return { user: null, response: json({ error: 'Akses khusus member.' }, 403) };
  return { user, response: null };
}

export async function requireAdmin(request, env) {
  const user = await getSession(request, env);
  if (!user || user.role !== 'admin') return { user: null, response: json({ error: 'Akses admin diperlukan.' }, 403) };
  return { user, response: null };
}
