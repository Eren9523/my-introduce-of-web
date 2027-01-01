import { Navbar } from './Navbar';
import Hero from './Hero';
import About from './About';
import Projects from './Projects';
import Experience from './Experience';
import CampusAwards from './CampusAwards';
import HonorWall from './HonorWall';
import Footer from './Footer';
import LifeStyle from './LifeStyle';
import { SupportModule } from './SupportModule';
import { lazy, Suspense, useRef } from 'react';
import { useInView } from 'motion/react';

const PersonalNotebook = lazy(() => import('./PersonalNotebook'));

function NotebookPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: '800px 0px' });
  return (
    <div id="notebook" ref={ref} className="min-h-screen">
      {near && <Suspense fallback={<div role="status" className="p-20 text-center">正在打开笔记本…</div>}>
        <PersonalNotebook preview />
      </Suspense>}
    </div>
  );
}

export default function PortfolioHome() {
  return (
    <>
      <Navbar />
      <main className="portfolio">
        <Hero />
        <Projects />
        <About />
        <Experience />
        <HonorWall />
        <CampusAwards />
        <LifeStyle />
        <NotebookPreview />
        <SupportModule />
      </main>
      <Footer />
    </>
  );
}
