import Vision from './vision/Vision';
import { useContent } from './content';
import Cursor from './components/Cursor';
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
  return (
    <>
      <Vision projectCount={projects.length} />
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Chat />
    </>
  );
}
