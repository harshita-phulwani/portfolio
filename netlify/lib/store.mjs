import { randomUUID } from 'node:crypto';
import { getStore } from '@netlify/blobs';

export const CERT_PREFIX = '/uploads/certificates/';
export const RESUME_KEY = 'resume.pdf';

const contentStore = () => getStore({ name: 'content', consistency: 'strong' });
export const fileStore = () => getStore({ name: 'files', consistency: 'strong' });

export const certKey = (url) => `certificates/${url.slice(CERT_PREFIX.length)}`;

// null values mean "nothing saved yet": the site then uses its built-in content.
// `version` changes on every save, so an outdated tab can't overwrite newer edits.
export async function readContent() {
  const [saved, resume] = await Promise.all([
    contentStore().get('content', { type: 'json' }),
    fileStore().getMetadata(RESUME_KEY),
  ]);
  return {
    projects: saved?.projects ?? null,
    certifications: saved?.certifications ?? null,
    version: saved?.version ?? null,
    resume: resume?.metadata ?? null,
  };
}

export const writeContent = (content) =>
  contentStore().setJSON('content', { ...content, version: randomUUID() });
