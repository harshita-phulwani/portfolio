// Certificates added to the certificates/ folder on GitHub. A GitHub Action keeps its index.json
// up to date, so a new PDF shows on the website without a deploy.
import defaultCertifications from '../../src/content/certifications.json' with { type: 'json' };

const REPO = 'harshita-phulwani/portfolio';
const INDEX = `https://raw.githubusercontent.com/${REPO}/main/certificates/index.json`;
const FILE = /^[^/\\]{1,200}\.(pdf|png|jpe?g|webp)$/i;

const company = (issuer) => {
  const name = issuer.toLowerCase();
  return /aws|amazon/.test(name) ? 'aws' : name.split(/[^a-z0-9]/)[0];
};

// "Azure DevOps Engineer Expert" and "DevOps Engineer Expert" are the same Microsoft certificate.
const key = (c) => `${company(c.issuer)}:${c.name.toLowerCase().replace(/\b(microsoft|azure|aws|amazon|certified)\b|[^a-z0-9]/g, '')}`;

const text = (value) => (typeof value === 'string' ? value.trim().slice(0, 200) : '');

function toCertification(c) {
  const issuer = text(c.issuer);
  return {
    name: text(c.name),
    issuer,
    status: c.expires && new Date(c.expires) < new Date() ? 'Expired' : 'Active',
    link: `https://github.com/${REPO}/blob/main/certificates/${encodeURIComponent(c.file)}`,
    file: '',
    color: company(issuer) === 'microsoft' ? '#2DD4BF' : '#A78BFA',
  };
}

async function readFolder() {
  try {
    const res = await fetch(INDEX, { signal: AbortSignal.timeout(3000) });
    if (!res.ok) throw new Error(`status ${res.status}`);
    const items = await res.json();
    return items.slice(0, 100).filter((c) => text(c?.name) && FILE.test(c.file)).map(toCertification);
  } catch (error) {
    console.error(`Certificates folder: ${error.message}`);
    return [];
  }
}

// Adds the folder's certificates to the ones saved in the admin, which always win.
// The folder lists the newest first, so a renewed certificate is shown once.
export async function withFolder(content) {
  const list = [...(content.certifications ?? defaultCertifications)];
  const seen = new Set(list.map(key));
  (await readFolder()).forEach((c) => {
    if (seen.has(key(c))) return;
    seen.add(key(c));
    list.push(c);
  });
  return { ...content, certifications: list };
}
