// Finds the facts that best match a question (BM25 keyword ranking). It needs no paid
// embedding service, and also answers on its own when the free AI limit is used up.
import { EMAIL, SKILLS } from './knowledge.mjs';

const STOP = new Set(('a an the and or of in on at to for with from by about is are was were be been am do does did has have had can could would will '
  + 'should what which who whom whose when where why how i me my we us our you your she her hers he his they it its this that these those there here '
  + 'harshita phulwani know known tell more give show please any some much many also so if then than as not no yes ok okay hi hello hey '
  + 'thing stuff something anything everything all good like want need use used using say explain describe detail u r ur').split(' '));

const SYNONYMS = {
  ml: 'machine learning', ai: 'llm agent', js: 'javascript', ts: 'typescript', gcp: 'google cloud', k8s: 'kubernetes', postgres: 'postgresql',
  cert: 'certification', certs: 'certification', cv: 'resume', study: 'education', studied: 'education', job: 'experience', worked: 'experience',
  company: 'experience', companies: 'experience', employer: 'experience', phone: 'contact', achievements: 'achievement', web: 'full stack',
  genai: 'llm generative', rag: 'retrieval augmented generation', tcs: 'tata consultancy', recruiter: 'hire available',
};

const clean = (text) => ` ${text.toLowerCase()
  .replace(/c\+\+/g, ' cpp ').replace(/c#|c sharp/g, ' csharp ').replace(/\.net\b|\bdotnet\b/g, ' dotnet ').replace(/ci\s*\/\s*cd/g, ' cicd ')
  .replace(/\breact(\.?js| js)\b/g, ' react ').replace(/[’']s\b/g, ' ')
  .replace(/[^\p{L}\p{N}]+/gu, ' ').trim()} `;

const stem = (word) => (word.length > 4 ? word.replace(/(ings?|ed|ies|es|s)$/, (end) => (end === 'ies' ? 'y' : '')) : word);
const words = (text) => clean(text).split(' ').filter(Boolean);
const terms = (text) => words(text).filter((w) => !STOP.has(w)).map(stem);
const queryTerms = (text) => words(text).filter((w) => !STOP.has(w)).flatMap((w) => [stem(w), ...(SYNONYMS[w] ? terms(SYNONYMS[w]) : [])]);

function index(chunks) {
  const docs = chunks.map((chunk) => {
    const counts = new Map();
    const add = (text, weight) => terms(text).forEach((t) => counts.set(t, (counts.get(t) || 0) + weight));
    add(chunk.title, 4); add(chunk.keywords, 2); add(chunk.text, 1);
    return { chunk, counts, length: [...counts.values()].reduce((a, b) => a + b, 0) };
  });
  const average = docs.reduce((sum, d) => sum + d.length, 0) / docs.length;
  const frequency = new Map();
  docs.forEach((d) => d.counts.forEach((_, t) => frequency.set(t, (frequency.get(t) || 0) + 1)));
  return { docs, average, frequency };
}

// history: earlier messages, so follow-ups such as "tell me more about it" work.
export function search(chunks, question, history = []) {
  const { docs, average, frequency } = index(chunks);
  const weights = new Map();
  const add = (list, weight) => new Set(list).forEach((t) => weights.set(t, Math.max(weights.get(t) || 0, weight)));
  add(queryTerms(question), 1);
  history.slice(-2).forEach((m) => add(queryTerms(m.text), 0.25));

  return docs.map(({ chunk, counts, length }) => {
    let score = 0;
    weights.forEach((weight, term) => {
      const count = counts.get(term);
      if (!count) return;
      const rarity = Math.log(1 + (docs.length - frequency.get(term) + 0.5) / (frequency.get(term) + 0.5));
      score += weight * rarity * (count * 2.2) / (count + 1.2 * (0.6 + 0.4 * length / average));
    });
    return { chunk, score };
  }).filter((r) => r.score > 0).sort((a, b) => b.score - a.score);
}

const PROJECT_WORDS = /^(project|built|build|made|make|creat\w*|portfolio|github|work|complet\w*|best|top|main|side|personal|list|show)$/;
const contains = (text, phrase) => clean(text).includes(clean(phrase));
const PRIVATE = /\b(phone|mobile number|contact number|whatsapp|home address|address|salary|ctc|age|how old|birthday|date of birth|married|husband|boyfriend|girlfriend|dating|relationship|religion|caste|family|parents)\b/i;
const joined = (list) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} and ${list.at(-1)}` : list[0]);

// Answers straight from the facts, without an AI service.
export function answerDirectly(chunks, question, history = []) {
  const get = (id) => chunks.find((c) => c.id === id);
  if (PRIVATE.test(question)) return `I don't share private details like that. You can ask Harshita directly at ${EMAIL}.`;
  if (/^\W*(hi|hello|hey|hii+|namaste|good (morning|afternoon|evening))\b\W*(there)?\W*$/i.test(question)) {
    return 'Hi! I can tell you about Harshita’s experience, skills, projects, certifications and education. What would you like to know?';
  }

  if (/^\W*(please |can you |could you )*(write|code|generate|translate|solve|calculate)\b/i.test(question)) {
    return 'I can only answer questions about Harshita and her work.';
  }

  const named = chunks.find((c) => c.project && contains(question, c.title));
  if (named) return named.text;

  const projects = chunks.filter((c) => c.project);
  const allSkills = [...new Set([...SKILLS, ...projects.flatMap((c) => c.project.tags || [])])];
  const asked = allSkills.filter((s) => contains(question, s)).sort((a, b) => b.length - a.length);
  const skills = asked.filter((s, i) => !asked.slice(0, i).some((longer) => contains(longer, s)));
  if (skills.length && /\b(know|knows|familiar|experience|experienced|skill|skills|skilled|worked|work|used|use|uses|good|can|proficient|expert|expertise)\b/i.test(question)
    && !/\b(certif\w*|company|tcs|mango)\b/i.test(question)) {
    const unknown = queryTerms(question).filter((t) => !/^(familiar|experi\w*|skill\w*|work\w*|proficient|expert\w*|develop\w*|language|project|framework)$/.test(t)
      && !skills.some((s) => terms(s).includes(t) || queryTerms(s).includes(t)) && !chunks.some((c) => terms(`${c.keywords} ${c.text}`).includes(t)));
    const uses = (c) => skills.some((s) => (c.project.tags || []).some((t) => contains(t, s)) || contains(c.project.description, s));
    const used = projects.filter(uses).map((c) => c.title).slice(0, 4);
    const mentions = (id) => skills.some((s) => contains(get(id).text, s));
    const jobs = [['TCS', ['tcs', 'tcs-tools', 'tcs-ai']], ['BlueMango Labs', ['bluemango']]].filter(([, ids]) => ids.some(mentions)).map(([name]) => name);
    const certs = (get('certifications').names || []).filter((name) => skills.some((s) => contains(name, s)));
    return `Yes, Harshita has experience with ${joined(skills.slice(0, 5))}.`
      + (jobs.length ? ` It was part of her work at ${joined(jobs)}.` : '')
      + (certs.length ? ` Certifications: ${joined(certs)}.` : '')
      + (used.length ? ` Related projects: ${joined(used)}.` : '')
      + (unknown.length ? " I don't have information about the rest of your question." : '');
  }

  const meaningful = queryTerms(question);
  if (!meaningful.length) return history.length ? (search(chunks, question, history)[0]?.chunk || get('about')).text : get('about').text;

  if (meaningful.every((t) => PROJECT_WORDS.test(t)) && meaningful.includes('project')) return get('projects').short;

  const [best, next] = search(chunks, question);
  if (!best || best.score < 2) {
    if (/\b(know|knows|familiar|experience|skilled|worked with|used)\b/i.test(question)) {
      return `I don't see that listed on Harshita's profile. You can ask her directly at ${EMAIL}.`;
    }
    return `I don't have information about that. I can answer questions about Harshita's work, skills, projects, certifications and education, or you can email her at ${EMAIL}.`;
  }
  const answer = best.chunk.short || best.chunk.text;
  const both = next && ['tcs', 'bluemango'].includes(best.chunk.id) && ['tcs', 'bluemango'].includes(next.chunk.id);
  return both ? `${get('tcs').text} ${get('bluemango').text}` : answer;
}

// Links shown under an answer: only for facts the answer really mentions.
export function sourcesFor(answer, chunks, found) {
  const text = answer.toLowerCase();
  const mentioned = chunks.filter((c) => c.mentions.some((m) => text.includes(m)));
  const top = found[0] && !/don.t (have|share|see)/i.test(answer) && answer.includes(found[0].chunk.text) ? [found[0].chunk] : [];
  const links = new Map();
  [...mentioned, ...top].forEach(({ source: [label, href] }) => { if (!links.has(label)) links.set(label, { label, href }); });
  return [...links.values()].slice(0, 4);
}
