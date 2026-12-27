import { createHmac, scryptSync, timingSafeEqual } from 'node:crypto';

const COOKIE = 'portfolio_admin';
const SESSION_SECONDS = 7 * 24 * 60 * 60;
const MIN_PASSWORD_LENGTH = 12;

const derive = (password) => scryptSync(password, 'portfolio-admin', 32);

// Derived from the password, so changing ADMIN_PASSWORD signs everyone out.
let cached;
function sessionKey() {
  const password = process.env.ADMIN_PASSWORD || '';
  if (password.length < MIN_PASSWORD_LENGTH) return null;
  if (cached?.password !== password) cached = { password, key: derive(password) };
  return cached.key;
}

const sign = (value, key) => createHmac('sha256', key).update(value).digest();

export const json = (body, status = 200, headers = {}) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } });

export const isConfigured = () => sessionKey() !== null;

export function isCorrectPassword(input) {
  const key = sessionKey();
  if (!key || typeof input !== 'string' || input.length > 200) return false;
  return timingSafeEqual(derive(input), key);
}

const cookie = (value, maxAge) =>
  `${COOKIE}=${value}; Path=/api/admin; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Strict`;

export function sessionCookie() {
  const expires = String(Date.now() + SESSION_SECONDS * 1000);
  return cookie(`${expires}.${sign(expires, sessionKey()).toString('hex')}`, SESSION_SECONDS);
}

export const clearedCookie = () => cookie('', 0);

export function isSignedIn(req) {
  const key = sessionKey();
  const match = (req.headers.get('cookie') || '').match(/(?:^|;\s*)portfolio_admin=(\d+)\.([0-9a-f]{64})(?:;|$)/);
  if (!key || !match) return false;
  return timingSafeEqual(Buffer.from(match[2], 'hex'), sign(match[1], key)) && Number(match[1]) > Date.now();
}

// Browsers send Origin with every write; reject writes started by other sites.
export function isSameOrigin(req) {
  const origin = req.headers.get('origin');
  return !origin || origin === new URL(req.url).origin;
}

// Wraps every admin endpoint so none can forget the checks.
export const adminOnly = (handler) => async (req, context) => {
  if (!isSameOrigin(req)) return json({ error: 'Request blocked.' }, 403);
  if (!isSignedIn(req)) return json({ error: 'Please sign in.' }, 401);
  return handler(req, context);
};
