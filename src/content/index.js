import { createContext, useContext, useEffect, useState } from 'react';
import projects from './projects.json';
import certifications from './certifications.json';
import resume from './resume.json';

export const RESUME_URL = '/harshita-phulwani-resume.pdf';

// Shown until something is saved in the admin page, or if live content can't load.
export const defaults = { projects, certifications };

const ContentContext = createContext(null);

export const useContent = () => useContext(ContentContext);

export function ContentProvider({ children }) {
  const [saved, setSaved] = useState(null);

  useEffect(() => {
    fetch('/api/content')
      .then((res) => (res.ok ? res.json() : null))
      .then(setSaved)
      .catch(() => {}); // keep the defaults
  }, []);

  const content = {
    projects: saved?.projects ?? defaults.projects,
    certifications: saved?.certifications ?? defaults.certifications,
    resumeUrl: saved?.resume ? RESUME_URL : resume.link,
  };

  return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>;
}
