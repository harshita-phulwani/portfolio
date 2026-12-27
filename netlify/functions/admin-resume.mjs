// Replace (PUT) or remove (DELETE) the resume. There is only ever one stored resume.
import { adminOnly, json } from '../lib/auth.mjs';
import { fileStore, readContent, RESUME_KEY } from '../lib/store.mjs';
import { readUpload, uploadName } from '../lib/upload.mjs';

export default adminOnly(async (req) => {
  if (req.method === 'DELETE') {
    await fileStore().delete(RESUME_KEY);
  } else {
    const { bytes, error } = await readUpload(req, ['pdf']);
    if (error) return json({ error }, 400);
    const metadata = { name: uploadName(req), size: bytes.length, uploadedAt: new Date().toISOString() };
    await fileStore().set(RESUME_KEY, new Blob([bytes]), { metadata });
  }
  return json(await readContent());
});

export const config = { path: '/api/admin/resume', method: ['PUT', 'DELETE'] };
