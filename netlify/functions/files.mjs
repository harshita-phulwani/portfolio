// Public: the uploaded resume and certificates.
import { fileStore, RESUME_KEY } from '../lib/store.mjs';

const TYPES = { pdf: 'application/pdf', png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp' };

export default async (req, context) => {
  const { name } = context.params;
  const key = name ? `certificates/${name}` : RESUME_KEY;
  const type = TYPES[key.split('.').pop()];
  const file = type && (await fileStore().get(key, { type: 'stream' }));
  if (!file) return new Response('File not found', { status: 404 });
  return new Response(file, {
    headers: {
      'Content-Type': type,
      'Content-Disposition': `inline; filename="${name || 'Harshita_Phulwani_Resume.pdf'}"`,
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'public, max-age=0, must-revalidate',
      'Netlify-CDN-Cache-Control': 'public, s-maxage=60',
    },
  });
};

export const config = {
  // Netlify matches function paths in lowercase only.
  path: ['/harshita-phulwani-resume.pdf', '/uploads/certificates/:name'],
  method: 'GET',
};
