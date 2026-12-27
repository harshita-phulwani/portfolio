import { CERT_PREFIX } from './store.mjs';

const COLORS = ['#2DD4BF', '#A78BFA'];
const STATUSES = ['Active', 'In Progress', 'Expired'];
const CERT_FILE = /^[a-z0-9-]+\.(pdf|png|jpg|webp)$/;

export class InvalidContent extends Error {}

function text(value, label, { max = 200, required = false } = {}) {
  const result = typeof value === 'string' ? value.trim() : '';
  if (required && !result) throw new InvalidContent(`${label} is required.`);
  if (result.length > max) throw new InvalidContent(`${label} must be ${max} characters or fewer.`);
  return result;
}

function link(value, label) {
  const result = text(value, label, { max: 1000 });
  if (!result) return '';
  let url;
  try { url = new URL(result); } catch { /* reported below */ }
  if (!url || !['http:', 'https:'].includes(url.protocol)) {
    throw new InvalidContent(`${label} must be a full link starting with https://`);
  }
  return result;
}

const oneOf = (value, allowed) => (allowed.includes(value) ? value : allowed[0]);

function list(value, label) {
  if (!Array.isArray(value) || value.length > 100) throw new InvalidContent(`${label} list is not valid.`);
  return value.map((item) => item || {});
}

const project = (p) => ({
  title: text(p.title, 'Title', { required: true }),
  subtitle: text(p.subtitle, 'Subtitle', { required: true }),
  description: text(p.description, 'Description', { required: true, max: 2000 }),
  tags: (Array.isArray(p.tags) ? p.tags : []).slice(0, 30).map((t) => text(t, 'Tag', { max: 60 })).filter(Boolean),
  link: link(p.link, 'GitHub link'),
  paperLink: link(p.paperLink, 'Research paper link'),
  badge: text(p.badge, 'Badge', { max: 60 }),
  highlight: p.highlight === true,
  color: oneOf(p.color, COLORS),
});

function certification(c) {
  const file = text(c.file, 'Certificate file');
  if (file && !(file.startsWith(CERT_PREFIX) && CERT_FILE.test(file.slice(CERT_PREFIX.length)))) {
    throw new InvalidContent('Certificate file is not valid.');
  }
  return {
    name: text(c.name, 'Certification name', { required: true }),
    issuer: text(c.issuer, 'Issuer', { required: true }),
    status: oneOf(c.status, STATUSES),
    link: link(c.link, 'Certificate link'),
    file,
    color: oneOf(c.color, COLORS),
  };
}

export const cleanContent = (body) => ({
  projects: list(body?.projects, 'Projects').map(project),
  certifications: list(body?.certifications, 'Certifications').map(certification),
});
