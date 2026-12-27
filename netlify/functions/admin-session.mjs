// Sign in (POST) and sign out (DELETE).
import { clearedCookie, isConfigured, isCorrectPassword, isSameOrigin, json, sessionCookie } from '../lib/auth.mjs';

export default async (req) => {
  if (!isSameOrigin(req)) return json({ error: 'Request blocked.' }, 403);
  if (req.method === 'DELETE') return json({ ok: true }, 200, { 'Set-Cookie': clearedCookie() });
  if (!isConfigured()) {
    return json({ error: 'Set ADMIN_PASSWORD (at least 11 characters) in Netlify, then redeploy.' }, 503);
  }
  const { password } = await req.json().catch(() => ({}));
  if (!isCorrectPassword(password)) return json({ error: 'Wrong password.' }, 401);
  return json({ ok: true }, 200, { 'Set-Cookie': sessionCookie() });
};

export const config = {
  path: '/api/admin/session',
  method: ['POST', 'DELETE'],
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
