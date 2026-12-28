// Tells the server about this visit, once per tab. The browser only remembers that it has been
// here before; it gets no identifier. Browsers that opened the admin page are never counted.
const read = (storage, key) => { try { return storage.getItem(key); } catch { return null; } };
const write = (storage, key) => { try { storage.setItem(key, 'yes'); } catch { /* private browsing */ } };

export const ignoreThisBrowser = () => write(localStorage, 'not-a-visitor');

export default function countVisit() {
  if (navigator.webdriver || read(localStorage, 'not-a-visitor') || read(sessionStorage, 'counted')) return;
  const isNew = !read(localStorage, 'visited');
  write(sessionStorage, 'counted');
  fetch('/api/visit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ isNew, referrer: document.referrer }),
    keepalive: true,
  }).then((res) => { if (res.ok) write(localStorage, 'visited'); }).catch(() => {});
}
