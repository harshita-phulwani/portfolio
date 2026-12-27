// Upload a certificate file (POST). It appears once a certification using it is saved.
import { randomUUID } from 'node:crypto';
import { adminOnly, json } from '../lib/auth.mjs';
import { CERT_PREFIX, certKey, fileStore } from '../lib/store.mjs';
import { readUpload, uploadName } from '../lib/upload.mjs';

export default adminOnly(async (req) => {
  const { bytes, ext, error } = await readUpload(req, ['pdf', 'png', 'jpg', 'webp']);
  if (error) return json({ error }, 400);
  const slug = uploadName(req).replace(/\.[^.]*$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const url = `${CERT_PREFIX}${slug.slice(0, 60) || 'certificate'}-${randomUUID().slice(0, 8)}.${ext}`;
  await fileStore().set(certKey(url), new Blob([bytes]));
  return json({ url });
});

export const config = { path: '/api/admin/files', method: 'POST' };
