import Lenis from 'lenis';
import { ensureGsapPlugins, gsap, MOTION_EASE, ScrollTrigger } from './gsap';

export interface SmoothScrollHandle {
  lenis: Lenis;
  destroy: () => void;
}

export function initSmoothScroll(reducedMotion: boolean): SmoothScrollHandle | null {
  if (typeof window === 'undefined' || reducedMotion) {
    return null;
  }

  ensureGsapPlugins();

  const lenis = new Lenis({
    duration: 1.05,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.2,
  });

  lenis.on('scroll', ScrollTrigger.update);

  const onTick = (time: number) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(onTick);
  gsap.ticker.lagSmoothing(0);

  return {
    lenis,
    destroy: () => {
      gsap.ticker.remove(onTick);
      lenis.off('scroll', ScrollTrigger.update);
      lenis.destroy();
    },
  };
}

export function initSectionScrollReveals(
  root: HTMLElement | null,
  reducedMotion: boolean,
): () => void {
  if (!root || typeof window === 'undefined') {
    return () => {};
  }

  ensureGsapPlugins();

  const ctx = gsap.context(() => {
    const revealItems = gsap.utils.toArray<HTMLElement>('[data-reveal]');

    if (reducedMotion) {
      gsap.set(revealItems, { opacity: 1, y: 0, clearProps: 'transform' });
      return;
    }

    revealItems.forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.68,
          ease: MOTION_EASE,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
          },
        },
      );
    });

    const staggerGroups = gsap.utils.toArray<HTMLElement>('[data-stagger-group]');
    staggerGroups.forEach((group) => {
      const items = group.querySelectorAll<HTMLElement>('[data-stagger-item]');
      if (items.length === 0) return;

      gsap.fromTo(
        items,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.62,
          stagger: 0.06,
          ease: MOTION_EASE,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: group,
            start: 'top 92%',
            once: true,
          },
        },
      );
    });
  }, root);

  return () => {
    ctx.revert();
  };
}
