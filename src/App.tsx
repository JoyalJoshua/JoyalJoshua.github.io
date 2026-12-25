import { lazy, Suspense, useCallback, useEffect, useRef } from 'react';
import { ScrollTrigger } from './animations/gsap';
import {
  initSectionScrollReveals,
  initSmoothScroll,
  type SmoothScrollHandle,
} from './animations/scrollAnimations';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { useReducedMotion } from './hooks/useReducedMotion';
import { About } from './sections/About';
import { Certifications } from './sections/Certifications';
import { Contact } from './sections/Contact';
import { Education } from './sections/Education';
import { Exploring } from './sections/Exploring';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { Skills } from './sections/Skills';

// Dynamically load the heavy Three.js shader background so initial UI paints fast
const WebGLBackground = lazy(() =>
  import('./components/WebGLBackground').then((module) => ({
    default: module.WebGLBackground,
  })),
);

export function App() {
  const mainRef = useRef<HTMLElement>(null);
  const smoothScrollRef = useRef<SmoothScrollHandle | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const handle = initSmoothScroll(reducedMotion);
    smoothScrollRef.current = handle;

    const cleanupReveals = initSectionScrollReveals(mainRef.current, reducedMotion);

    // Refresh ScrollTrigger positions when web fonts finish loading or orientation changes
    let cancelled = false;
    const refresh = () => {
      if (!cancelled) ScrollTrigger.refresh();
    };
    if (document.fonts?.ready) {
      document.fonts.ready.then(refresh);
    }
    window.addEventListener('orientationchange', refresh, { passive: true });

    return () => {
      cancelled = true;
      window.removeEventListener('orientationchange', refresh);
      cleanupReveals();
      handle?.destroy();
      smoothScrollRef.current = null;
    };
  }, [reducedMotion]);

  const handleNavigate = useCallback(
    (href: string) => {
      const targetId = href.startsWith('#') ? href.slice(1) : href;
      const target = document.getElementById(targetId);
      if (!target) return;

      if (smoothScrollRef.current && !reducedMotion) {
        smoothScrollRef.current.lenis.scrollTo(target, { offset: -64 });
      } else {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion],
  );

  const handleMenuOpenChange = useCallback((open: boolean) => {
    if (!smoothScrollRef.current) return;
    if (open) {
      smoothScrollRef.current.lenis.stop();
    } else {
      smoothScrollRef.current.lenis.start();
    }
  }, []);

  return (
    <div className="relative min-h-[100svh] text-[#FFFFFF]">
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <Suspense
        fallback={
          <div
            className="webgl-fallback-bg pointer-events-none fixed inset-0 -z-10"
            aria-hidden="true"
          />
        }
      >
        <WebGLBackground />
      </Suspense>

      <CustomCursor />

      <Navbar onNavigate={handleNavigate} onMenuOpenChange={handleMenuOpenChange} />

      <main ref={mainRef}>
        <Hero onNavigate={handleNavigate} />
        <About onNavigate={handleNavigate} />
        <Skills />
        <Projects />
        <Certifications />
        <Education />
        <Exploring />
        <Contact />
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
