// Public: the content shown on the website.
import { withFolder } from '../lib/certificates.mjs';
import { readContent } from '../lib/store.mjs';

export default async () => {
  const { version, ...content } = await withFolder(await readContent());
  return Response.json(content, {
    headers: {
      'Cache-Control': 'public, max-age=0, must-revalidate',
      // Shared cache: visitors rarely run the function, and edits show within a minute.
      'Netlify-CDN-Cache-Control': 'public, s-maxage=60',
    },
  });
};

export const config = { path: '/api/content', method: 'GET' };
