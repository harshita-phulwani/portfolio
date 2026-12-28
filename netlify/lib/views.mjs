// Counts visits. Only totals are stored: no IP addresses, no identifiers, nothing about a person.
import { getStore } from '@netlify/blobs';

const KEY = 'views';
const KEEP_DAYS = 400;
const ATTEMPTS = 8;
export const SOURCES = ['LinkedIn', 'GitHub', 'Google', 'Instagram', 'WhatsApp', 'Other website', 'Direct or QR code'];

const store = () => getStore({ name: 'views', consistency: 'strong' });
const day = (date) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(date); // 2026-12-28

export function sourceOf(referrer, ownHost) {
  let host;
  try { host = new URL(referrer).hostname.toLowerCase(); } catch { return 'Direct or QR code'; }
  const is = (...names) => names.some((name) => host === name || host.endsWith(`.${name}`));
  if (host === ownHost) return 'Direct or QR code';
  if (is('linkedin.com', 'lnkd.in', 'linkedin.android')) return 'LinkedIn';
  if (is('github.com')) return 'GitHub';
  if (/(^|\.)google\.[a-z.]+$/.test(host) || host === 'com.google.android.googlequicksearchbox') return 'Google';
  if (is('instagram.com')) return 'Instagram';
  if (is('whatsapp.com', 'wa.me')) return 'WhatsApp';
  return 'Other website';
}

export async function addVisit({ isNew, source, now = new Date() }) {
  for (let i = 0; i < ATTEMPTS; i += 1) {
    const saved = await store().getWithMetadata(KEY, { type: 'json' });
    const data = saved?.data ?? { since: day(now), visits: 0, people: 0, days: {}, sources: {} };
    const today = (data.days[day(now)] ??= { visits: 0, people: 0 });
    data.visits += 1; today.visits += 1;
    if (isNew) { data.people += 1; today.people += 1; }
    data.sources[source] = (data.sources[source] || 0) + 1;
    data.days = Object.fromEntries(Object.entries(data.days).sort().slice(-KEEP_DAYS));

    // Saved only if nobody else saved in between; otherwise count again on top of their result.
    const { modified } = await store().setJSON(KEY, data, saved ? { onlyIfMatch: saved.etag } : { onlyIfNew: true });
    if (modified) return true;
    await new Promise((done) => { setTimeout(done, Math.random() * 60 * (i + 1)); });
  }
  return false;
}

// Totals, the last 30 days (oldest first) and the sources (largest first)
export async function readViews(now = new Date()) {
  const data = await store().get(KEY, { type: 'json' });
  const days = Array.from({ length: 30 }, (_, i) => {
    const date = day(new Date(now.getTime() - (29 - i) * 864e5));
    return { date, visits: 0, people: 0, ...data?.days[date] };
  });
  return {
    since: data?.since ?? null,
    visits: data?.visits ?? 0,
    people: data?.people ?? 0,
    days,
    sources: Object.entries(data?.sources ?? {}).sort((a, b) => b[1] - a[1]).map(([name, visits]) => ({ name, visits })),
  };
}
