import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let registered = false;

export function ensureGsapPlugins(): void {
  if (!registered && typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
}

export const MOTION_EASE = 'power3.out';
export const MOTION_EASE_SNAP = 'expo.out';

export { gsap, ScrollTrigger };
