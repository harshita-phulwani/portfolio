export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

async function request(path, options) {
  let res;
  try {
    res = await fetch(`/api/admin/${path}`, options);
  } catch {
    throw new ApiError('Could not reach the server. Check your connection and try again.', 0);
  }
  const body = await res.json().catch(() => null);
  if (res.ok && body) return body;
  if (res.status === 429) throw new ApiError('Too many attempts. Wait a minute and try again.', 429);
  throw new ApiError(body?.error || 'Something went wrong. Please try again.', res.status);
}

const send = (path, method, data) =>
  request(path, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024; // same limit as netlify/lib/upload.mjs

async function upload(path, method, file) {
  if (file.size > MAX_UPLOAD_BYTES) throw new ApiError('The file must be 4 MB or smaller.', 400);
  return request(`${path}?name=${encodeURIComponent(file.name)}`, {
    method,
    headers: { 'Content-Type': file.type || 'application/octet-stream' },
    body: file,
  });
}

export const signIn = (password) => send('session', 'POST', { password });
export const signOut = () => request('session', { method: 'DELETE' });
export const loadContent = () => request('content');
export const loadViews = () => request('views');
export const saveContent = (content) => send('content', 'PUT', content);
export const uploadCertificate = (file) => upload('files', 'POST', file);
export const replaceResume = (file) => upload('resume', 'PUT', file);
export const removeResume = () => request('resume', { method: 'DELETE' });
