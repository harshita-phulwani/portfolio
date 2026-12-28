// Everything the chatbot knows about Harshita. Projects and certifications come from the
// admin; the facts below come from the resume. Edit them here when the resume changes.
// Never add anything private: the chatbot can repeat whatever is in this file.
import defaultProjects from '../../src/content/projects.json' with { type: 'json' };
import defaultCertifications from '../../src/content/certifications.json' with { type: 'json' };

export const EMAIL = 'phulwaniharshi@gmail.com';

export const SKILLS = [
  'Python', 'Java', 'C#', '.NET', 'C++', 'JavaScript', 'TypeScript', 'SQL', 'NoSQL',
  'Spring Boot', 'Microservices', 'FastAPI', 'REST APIs', 'SOAP', 'OAuth2', 'React', 'Angular', 'Streamlit', 'LiveKit',
  'LLM', 'AI Agents', 'Tool Calling', 'Prompt Engineering', 'RAG', 'OpenAI GPT-4', 'Claude', 'Gemini', 'Ollama', 'Hugging Face',
  'Machine Learning', 'Deep Learning', 'Computer Vision', 'Azure', 'Azure Functions', 'AWS', 'SQL Server', 'MySQL', 'PostgreSQL', 'MongoDB',
  'SQLite', 'Firebase', 'Git', 'GitHub', 'GitHub Actions', 'GitHub Copilot', 'Azure DevOps', 'CI/CD', 'Docker', 'Fastlane', 'Playwright',
  'JIRA', 'Postman', 'Visual Studio', 'VS Code', 'Object-Oriented Programming', 'Data Structures & Algorithms',
];

const link = (section) => `#${section}`;

const FACTS = [
  {
    id: 'about', title: 'About Harshita', source: ['About', link('why-me')], mentions: [],
    keywords: 'who introduce introduction summary background overview profile bio strengths hire why',
    text: 'Harshita Phulwani is a software engineer based in Pune, India, focused on AI applications, backend and cloud. She has 2.5+ years of experience building enterprise backends, developer tools and AI workflows, including work for a banking client in Norway. She is also a published researcher and holds Microsoft and AWS certifications.',
  },
  {
    id: 'availability', title: 'Availability', source: ['Contact', link('contact')], mentions: [],
    keywords: 'available hire hiring join notice period opportunity job role open looking immediately relocate',
    text: `Harshita is open to new opportunities and available to join immediately. The best way to reach her is by email at ${EMAIL}.`,
  },
  {
    id: 'contact', title: 'Contact', source: ['Contact', link('contact')], mentions: ['linkedin', EMAIL],
    keywords: 'contact email mail reach message connect linkedin github resume cv download',
    text: `You can email Harshita at ${EMAIL}, find her on LinkedIn at linkedin.com/in/harshita-phulwani and on GitHub at github.com/harshita-phulwani. Her resume can be downloaded from the Contact section.`,
  },
  {
    id: 'skills', title: 'Skills', source: ['Skills', link('skills')], mentions: [],
    keywords: 'skill technology tech stack tool language framework programming database cloud',
    text: `Harshita's skills include: ${SKILLS.join(', ')}.`,
  },
  {
    id: 'tcs', title: 'Tata Consultancy Services (TCS)', source: ['Experience', link('experience')], mentions: ['tcs', 'tata', 'dnb'],
    keywords: 'work experience job company employer career current latest developer bank norway client',
    text: 'At Tata Consultancy Services (TCS), Harshita worked as a Cloud & AI Application Developer from April 2025 to November 2026 for DNB, Norway’s largest financial services group. She worked on developer tools, LLM workflows, Java microservices and a conversational AI platform.',
  },
  {
    id: 'tcs-tools', title: 'Developer tools and telemetry at TCS', source: ['Experience', link('experience')], mentions: ['telemetry', 'visual studio extension'],
    keywords: 'tcs extension ide copilot analytics telemetry dashboard c# streamlit azure functions excel',
    text: 'At TCS, Harshita built a Visual Studio extension from scratch in C# and .NET and improved the VS Code extension to measure GitHub Copilot adoption. She designed the telemetry pipeline behind it, from the extensions through Azure Functions and SQL Server to Streamlit dashboards, with 90-day retention. She also shipped a searchable dependency graph and a one-click bulk Excel-to-database import.',
  },
  {
    id: 'tcs-ai', title: 'AI and backend work at TCS', source: ['Experience', link('experience')], mentions: ['conversation orchestration', 'hypercare'],
    keywords: 'tcs llm agent workflow chatbot spring boot oauth2 api soap rest migration aws azure hypercare',
    text: 'At TCS, Harshita worked on an enterprise conversational AI platform on AWS and Azure, built Java and Spring Boot microservices for conversation orchestration and OAuth2 authentication, and created LLM workflows and agent tools with prompt engineering and tool calling. She led the SOAP-to-REST migration analysis and supported HyperCare during a live architecture migration.',
  },
  {
    id: 'bluemango', title: 'BlueMango Labs', source: ['Experience', link('experience')], mentions: ['bluemango', 'blue mango'],
    keywords: 'work experience job company employer career blue mango previous streaming video audio mobile ios android',
    text: 'At BlueMango Labs, Harshita was a Software Engineer from January 2024 to December 2024, working on live streaming and real-time media apps. She delivered a low-latency live-streaming pipeline on LiveKit, improved audio and video call reliability, integrated REST APIs and a message broker, and automated iOS and Android builds with Fastlane CI/CD.',
  },
  {
    id: 'education', title: 'Education', source: ['Education', link('education')], mentions: ['abes', 'b.tech', 'cbse', 'icse'],
    keywords: 'study college university degree graduate school btech cgpa grade marks qualification academic',
    text: 'Harshita holds a B.Tech in Computer Science from ABES Institute of Technology, Ghaziabad (AKTU), 2020–2024, with a CGPA of 7.54. She completed 12th grade (CBSE) at Mahatma Hansraj Modern School and 10th grade (ICSE) at St. Francis Convent Inter College, both in Jhansi.',
  },
  {
    id: 'leadership', title: 'Leadership and achievements', source: ['Education', link('education')], mentions: ['hackathon', 'garuda', 'fest'],
    keywords: 'leader leadership team lead achievement award hackathon volunteer organizer extracurricular fest event',
    text: 'Harshita was a Smart India Hackathon finalist with Project Garuda, a disaster response system, and a runner-up in a TCS hackathon. In college she was team lead of her final-year major project, head of the management team for an intercollege cultural fest, head organizer of the NAAC cultural event and a technical volunteer on the college council.',
  },
  {
    id: 'research', title: 'Published research', source: ['Projects', link('projects')], mentions: ['evergreen', 'kyushu'],
    keywords: 'research paper publication published journal researcher evergreen kyushu melanoma kidney accuracy',
    text: 'Harshita published an international research paper in Evergreen (Kyushu University) about detecting signs of disease from fingernail images with deep learning and computer vision. It reached 97.02% accuracy on clinical indicators for melanoma and kidney disorders. The related project is DiagNail.',
  },
  {
    id: 'cutline', title: 'Cutline Studio', source: ['Projects', link('projects')], mentions: ['cutline'],
    keywords: 'project team video editing rag whisper opencv ffmpeg contribution open source',
    text: 'Cutline Studio is a team project Harshita co-built: a local-first AI video editor in Python and FastAPI with OpenCV, Whisper and FFmpeg. She worked on its LLM planner with retrieval-augmented generation (RAG).',
  },
  {
    id: 'chatbot', title: 'This chatbot', source: ['Projects', link('projects')], mentions: [],
    keywords: 'chatbot chatbot bot robot assistant yourself real real person human',
    text: 'This chatbot is an AI assistant on Harshita’s portfolio, not Harshita herself. It uses retrieval-augmented generation (RAG): it looks up facts from her resume, projects and certifications, then answers from them.',
  },
];

const sentence = (text) => (/[.!?]$/.test(text) ? text : `${text}.`);

export function buildChunks(content) {
  const projects = content?.projects ?? defaultProjects;
  const certifications = content?.certifications ?? defaultCertifications;

  const certNames = certifications.map((c) => `${c.name} (${c.issuer}${c.status === 'Active' ? '' : `, ${c.status}`})`);
  const groups = {};
  projects.forEach((p) => (p.categories || []).forEach((c) => { (groups[c] ||= []).push(p.title); }));
  const highlights = projects.filter((p) => p.highlight).map((p) => p.title);

  return [
    ...FACTS,
    {
      id: 'certifications', names: certifications.map((c) => c.name), title: 'Certifications', source: ['Certifications', link('skills')], mentions: ['azure ai engineer', 'devops engineer expert'],
      keywords: 'certification certificate certified credential microsoft aws ibm azure cloud exam',
      text: `Harshita's certifications: ${certNames.join('; ')}. Her resume also lists these AWS certifications: Generative AI Developer, Machine Learning Engineer Associate and Cloud Practitioner.`,
    },
    {
      id: 'projects', title: 'Projects overview', source: ['Projects', link('projects')], mentions: [],
      keywords: 'project portfolio github highlight',
      text: `Harshita's portfolio lists ${projects.length} projects. Highlights: ${highlights.join(' and ')}. ${Object.entries(groups).map(([name, titles]) => `${name}: ${titles.join(', ')}`).join('. ')}.`,
      short: `Harshita's portfolio lists ${projects.length} projects. Her highlights are ${highlights.join(' and ')}. Others cover ${Object.keys(groups).join(', ')}. You can filter them in the Projects section, or ask me about one by name.`,
    },
    ...projects.map((p) => ({
      id: `project:${p.title}`, title: p.title, project: p,
      source: [p.title, p.link || p.paperLink || link('projects')], mentions: [p.title.toLowerCase()],
      keywords: [...(p.tags || []), ...(p.categories || []), p.subtitle, 'project'].join(' '),
      text: `${p.title} (${p.subtitle}): ${sentence(p.description)}${p.badge ? ` Recognition: ${p.badge}.` : ''}${p.highlight ? ' This is one of her highlighted projects.' : ''}${p.tags?.length ? ` Built with or about: ${p.tags.join(', ')}.` : ''}`,
    })),
  ];
}
