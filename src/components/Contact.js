import { Reveal, SectionTitle } from './Reveal';
import { useContent } from '../content';

// Minimal SVG Icons as Components for a clean "Outline" look
const IconMail = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
);

const IconLinkedin = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);

const IconGithub = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
);

const IconDrive = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 17H2L12 2l10 15z"/><path d="m11 17-5.5-9.5"/><path d="m18.5 17-5.5-9.5"/></svg>
);

const links = [
  { label: 'Email', value: 'phulwani.harshita.hp@gmail.com', href: 'mailto:phulwani.harshita.hp@gmail.com', icon: <IconMail /> },
  { label: 'LinkedIn', value: 'linkedin.com/in/harshita-phulwani', href: 'https://www.linkedin.com/in/harshita-phulwani', icon: <IconLinkedin /> },
  { label: 'GitHub', value: 'github.com/harshita-phulwani', href: 'https://github.com/harshita-phulwani', icon: <IconGithub /> },
  { label: 'Resume', value: 'Download Resume', icon: <IconDrive /> },
];

export default function Contact() {
  const { resumeUrl } = useContent();

  return (
    <section id="contact" className="section contact">
      <div data-eye className="eye-spot" aria-hidden="true" />

      <div className="contact-body">
        <SectionTitle tag="you, about to reach out">Let's build something great</SectionTitle>
        <p className="contact-text clear">
          If it’s AI, systems, or cool tech — I’m in. You made it to the end, so one of us is already
          interested. Write to me before someone else does.
        </p>
        <a className="button-main big" href="mailto:phulwani.harshita.hp@gmail.com?subject=I%20saw%20your%20portfolio" data-dilate data-see="great choice">
          Email me first
        </a>

        <div className="contact-links">
          {links.map((l, i) => (
            <Reveal
              key={l.label}
              as="a"
              className="contact-link"
              delay={(i % 2) * 0.08}
              href={l.href || resumeUrl}
              target={l.href?.startsWith('mailto:') ? undefined : '_blank'}
              rel="noreferrer"
            >
              {l.icon}
              <span>
                <small>{l.label}</small>
                {l.value}
              </span>
            </Reveal>
          ))}
        </div>

        <footer>
          <span>Curious? Reach out.</span>
          <span>© 2026 Harshita Phulwani</span>
        </footer>
      </div>
    </section>
  );
}
