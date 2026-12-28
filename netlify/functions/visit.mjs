// Public: counts one visit. The browser says whether it has been here before.
import { json } from '../lib/auth.mjs';
import { addVisit, sourceOf } from '../lib/views.mjs';

const BOTS = /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit|monitor|curl|python|axios/i;

export default async (req) => {
  const { origin, host } = new URL(req.url);
  if (req.headers.get('origin') !== origin) return json({ error: 'Request blocked.' }, 403);
  const agent = req.headers.get('user-agent') || '';
  if (!agent || BOTS.test(agent)) return json({ counted: false });

  const body = await req.json().catch(() => null);
  const referrer = typeof body?.referrer === 'string' ? body.referrer.slice(0, 500) : '';
  return json({ counted: await addVisit({ isNew: body?.isNew === true, source: sourceOf(referrer, host) }) });
};

export const config = {
  path: '/api/visit',
  method: 'POST',
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
