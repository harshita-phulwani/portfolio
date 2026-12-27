// Read (GET) and save (PUT) projects and certifications.
import { adminOnly, json } from '../lib/auth.mjs';
import { certKey, fileStore, readContent, writeContent } from '../lib/store.mjs';
import { cleanContent, InvalidContent } from '../lib/validate.mjs';

export default adminOnly(async (req) => {
  if (req.method === 'GET') return json(await readContent());

  const body = await req.json().catch(() => null);
  let next;
  try {
    next = cleanContent(body);
  } catch (error) {
    if (error instanceof InvalidContent) return json({ error: error.message }, 400);
    throw error;
  }

  const before = await readContent();
  if (before.version !== (body.version ?? null)) {
    return json({ error: 'The content was changed in another tab or device. Reload the page and try again.' }, 409);
  }
  await writeContent(next);

  // Remove files of certificates that were deleted or got a new file.
  const inUse = new Set(next.certifications.map((c) => c.file));
  const unused = (before.certifications || []).map((c) => c.file).filter((file) => file && !inUse.has(file));
  await Promise.all(unused.map((file) => fileStore().delete(certKey(file))));

  return json(await readContent());
});

export const config = { path: '/api/admin/content', method: ['GET', 'PUT'] };
