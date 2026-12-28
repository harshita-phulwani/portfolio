// How many people visited the website (GET).
import { adminOnly, json } from '../lib/auth.mjs';
import { readViews } from '../lib/views.mjs';

export default adminOnly(async () => json(await readViews()));

export const config = { path: '/api/admin/views', method: 'GET' };
