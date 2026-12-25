import { useEffect, useRef, useState } from 'react';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function CustomCursor() {
  const isFinePointer = useMediaQuery('(pointer: fine) and (hover: hover)');
  const reducedMotion = useReducedMotion();
  const enabled = isFinePointer && !reducedMotion;

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hoverState, setHoverState] = useState<'default' | 'interactive' | 'pressed'>('default');

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('has-custom-cursor');
      return;
    }

    document.documentElement.classList.add('has-custom-cursor');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;
    let hasMoved = false;

    const update = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(update);
    };

    const interactiveSelector =
      'a, button, [role="button"], [role="tab"], input, textarea, select, [data-cursor="hover"]';

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      mouseX = event.clientX;
      mouseY = event.clientY;
      if (!hasMoved) {
        ringX = mouseX;
        ringY = mouseY;
        hasMoved = true;
        setVisible(true);
      }
      const target = event.target as HTMLElement | null;
      if (target?.closest('input, textarea')) {
        setHoverState('default');
        setVisible(false);
      } else {
        setVisible(true);
        setHoverState(target?.closest(interactiveSelector) ? 'interactive' : 'default');
      }
    };

    const onPointerDown = () => setHoverState('pressed');
    const onPointerUp = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      setHoverState(target?.closest(interactiveSelector) ? 'interactive' : 'default');
    };
    const onMouseLeave = () => setVisible(false);
    const onMouseEnter = () => {
      if (hasMoved) setVisible(true);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    rafId = requestAnimationFrame(update);

    return () => {
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  const ringSize =
    hoverState === 'interactive'
      ? 'h-11 w-11 border-[#FFB300] bg-[#FFB300]/12'
      : hoverState === 'pressed'
        ? 'h-6 w-6 border-[#FF7A00] bg-[#FFB300]/18'
        : 'h-7 w-7 border-[#FFB300]/80';

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 rounded-full border-[1.5px] transition-[width,height,border-color,background-color,opacity] duration-200 ease-out ${ringSize} ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#FFB300] shadow-[0_0_12px_rgba(255,179,0,0.9)] transition-opacity duration-150 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
