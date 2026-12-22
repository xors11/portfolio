import { useCallback, useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLenis } from './hooks/useLenis';
import { useActiveSection } from './hooks/useActiveSection';
import { IntroLoader } from './components/IntroLoader';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Work } from './components/Work';
import { Milestones } from './components/Milestones';
import { Experience } from './components/Experience';
import { Toolkit } from './components/Toolkit';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const SECTIONS = ['hero', 'about', 'work', 'milestones', 'experience', 'toolkit', 'contact'];

export default function App() {
  const { scrollTo } = useLenis();
  const [introDone, setIntroDone] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeRaw = useActiveSection(SECTIONS);
  const activeSection = activeRaw === 'hero' ? '' : activeRaw === 'toolkit' ? 'experience' : activeRaw;

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, []);

  // Prevent mobile URL-bar show/hide from resetting scroll triggers, and refresh once fonts/assets settle
  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready?.then(refresh).catch(() => {});

    return () => {
      window.removeEventListener('load', refresh);
    };
  }, []);

  const handleNavigate = useCallback(
    (id) => {
      if (id === 'hero') {
        scrollTo(0);
      } else {
        scrollTo(`#${id}`);
      }
    },
    [scrollTo]
  );

  return (
    <div className="relative min-h-screen bg-bg pb-[calc(56px+env(safe-area-inset-bottom))] text-ink md:pb-0">
      {/* Faint 4% SVG film grain */}
      <div aria-hidden="true" className="film-grain" />

      {/* 2px orange scroll progress bar */}
      <ScrollProgress />

      {/* 1.8s intro counter 000 -> 100 wipe */}
      <IntroLoader onComplete={handleIntroComplete} />

      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onMenuOpenChange={setMenuOpen}
      />

      <main>
        <Hero ready={introDone} onExploreWork={() => handleNavigate('work')} />
        <About />
        <Work />
        <Milestones />
        <Experience />
        <Toolkit />
        <Contact />
      </main>

      <Footer onTop={() => scrollTo(0)} />

      {/* Mobile-only fixed bottom section navigation (<= 767px) */}
      <MobileBottomNav menuOpen={menuOpen} />
    </div>
  );
}
