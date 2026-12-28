import { useState } from 'react';
import Vision from './vision/Vision';
import { useContent } from './content';
import useScrollEffects from './useScrollEffects';
import Cursor from './components/Cursor';
import Feed from './components/Feed';
import Intro, { shouldPlayIntro } from './components/Intro';
import Round from './components/Round';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import Chat from './components/Chat';

export default function App() {
  const { projects } = useContent();
  const [intro] = useState(shouldPlayIntro);
  useScrollEffects();
  return (
    <div className={intro ? 'after-intro' : undefined}>
      <Vision projectCount={projects.length} wait={intro ? 1.15 : 0.1} />
      <Cursor />
      <Navbar />
      <Feed />
      <main>
        <Hero />
        <Round number={1} name="Experience" />
        <Experience />
        <Round number={2} name="Skills" />
        <Skills />
        <Round number={3} name="Projects" />
        <Projects />
        <Round number={4} name="Education" />
        <Education />
        <Round number={5} name="Contact" />
        <Contact />
      </main>
      <Chat />
      {intro && <Intro />}
    </div>
  );
}
