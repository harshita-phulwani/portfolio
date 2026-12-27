// Netlify functions accept about 4.5 MB of binary data per request.
const MAX_BYTES = 4 * 1024 * 1024;

const SIGNATURES = [
  ['pdf', (b) => b.toString('latin1', 0, 5) === '%PDF-'],
  ['png', (b) => b.toString('latin1', 1, 4) === 'PNG' && b[0] === 0x89],
  ['jpg', (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff],
  ['webp', (b) => b.toString('latin1', 0, 4) === 'RIFF' && b.toString('latin1', 8, 12) === 'WEBP'],
];

// Checks the file's actual bytes, not its name. Returns { bytes, ext } or { error }.
export async function readUpload(req, allowed) {
  const bytes = Buffer.from(await req.arrayBuffer());
  if (bytes.length > MAX_BYTES) return { error: 'The file must be 4 MB or smaller.' };
  const ext = SIGNATURES.find(([, matches]) => matches(bytes))?.[0];
  if (!allowed.includes(ext)) return { error: `Please choose a ${allowed.join(', ').toUpperCase()} file.` };
  return { bytes, ext };
}

export const uploadName = (req) => (new URL(req.url).searchParams.get('name') || 'file').slice(0, 150);
