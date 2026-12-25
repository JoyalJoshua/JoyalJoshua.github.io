import { useEffect, useMemo, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navItems } from '../data/navigation';
import { profile } from '../data/profile';
import { useActiveSection } from '../hooks/useActiveSection';

interface NavbarProps {
  onNavigate?: (href: string) => void;
  onMenuOpenChange?: (open: boolean) => void;
}

export function Navbar({ onNavigate, onMenuOpenChange }: NavbarProps) {
  const sectionIds = useMemo(() => navItems.map((item) => item.id), []);
  const activeId = useActiveSection(sectionIds);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock background scroll + pause smooth scroll while mobile drawer is open
  useEffect(() => {
    onMenuOpenChange?.(mobileOpen);
    document.documentElement.classList.toggle('mobile-drawer-open', mobileOpen);

    if (mobileOpen) {
      wasOpenRef.current = true;
      // Move focus to the drawer close button for keyboard users
      const timer = window.setTimeout(() => closeRef.current?.focus(), 60);
      return () => window.clearTimeout(timer);
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef.current?.focus();
    }
  }, [mobileOpen, onMenuOpenChange]);

  // Clean up scroll lock on unmount
  useEffect(() => {
    return () => {
      document.documentElement.classList.remove('mobile-drawer-open');
    };
  }, []);

  // Close drawer on Escape or when resizing to desktop breakpoint
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1024 && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const wasOpen = mobileOpen;
    setMobileOpen(false);
    if (onNavigate) {
      event.preventDefault();
      if (wasOpen) {
        // Release scroll lock before smooth-scrolling to target
        window.setTimeout(() => onNavigate(href), 40);
      } else {
        onNavigate(href);
      }
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 h-[64px] transition-colors duration-300 sm:h-[68px] ${
          scrolled ? 'border-b border-white/10 bg-[#070203]/70 backdrop-blur-xl' : 'bg-transparent'
        }`}
      >
        <div className="section-container flex h-full items-center justify-between gap-3">
          {/* FIVEFOLD-style wordmark + 5 looping amber dots */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="group inline-flex min-h-[44px] shrink-0 items-center gap-2.5 rounded-md py-1 sm:gap-3"
            aria-label={`${profile.name} — Back to top`}
          >
            <span className="font-display text-[19px] font-semibold tracking-[-0.02em] text-white sm:text-[20px]">
              Joyal
            </span>
            <span className="inline-flex items-center gap-1 sm:gap-1.5" aria-hidden="true">
              <span className="ff-dot" />
              <span className="ff-dot" />
              <span className="ff-dot" />
              <span className="ff-dot" />
              <span className="ff-dot" />
            </span>
          </a>

          {/* Center nav links (desktop 1024px+) */}
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-5 xl:gap-7">
              {navItems.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`relative inline-flex items-center py-1 text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
                        isActive ? 'text-white' : 'text-white/70 hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-[#FFB300] transition-transform duration-200 ${
                          isActive ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right: FIVEFOLD white pill CTA with red-hot sweep hover + mobile burger */}
          <div className="flex shrink-0 items-center gap-2.5">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="group relative hidden min-h-[42px] overflow-hidden rounded-full bg-white px-5 py-2.5 text-sm font-medium whitespace-nowrap text-[#070203] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.97] md:inline-flex md:items-center"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-left scale-x-0 rounded-full bg-[#FF2A12] transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
              <span className="relative z-10 transition-colors duration-200 group-hover:text-white">
                Get in touch
              </span>
            </a>

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[rgba(40,6,6,0.55)] text-white backdrop-blur-md transition-colors hover:border-[#FFB300]/50 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-in navigation drawer + backdrop (outside header so blur & stacking stay clean) */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${
          mobileOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        aria-hidden={!mobileOpen}
      >
        {/* Darkened blurred backdrop */}
        <div
          onClick={() => setMobileOpen(false)}
          className={`absolute inset-0 bg-[#070203]/72 backdrop-blur-sm transition-opacity duration-300 ${
            mobileOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Slide-in panel */}
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          inert={!mobileOpen}
          className={`absolute inset-y-0 right-0 flex w-[min(86vw,360px)] max-w-full flex-col overflow-y-auto overscroll-contain border-l border-white/14 bg-[#0D0304]/96 px-6 pt-5 pb-8 shadow-[-24px_0_80px_rgba(0,0,0,0.85)] backdrop-blur-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          style={{
            paddingTop: 'max(1.25rem, env(safe-area-inset-top))',
            paddingBottom: 'max(2rem, env(safe-area-inset-bottom))',
            paddingRight: 'max(1.5rem, env(safe-area-inset-right))',
          }}
        >
          {/* Drawer header with close button */}
          <div className="flex items-center justify-between border-b border-white/12 pb-4">
            <span className="inline-flex items-center gap-2.5 font-display text-lg font-semibold text-white">
              <span>{profile.name}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFB300]" aria-hidden="true" />
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/16 bg-white/[0.05] text-white transition-colors hover:border-[#FFB300]/55"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Touch-friendly nav links */}
          <nav aria-label="Mobile" className="mt-4 flex-1">
            <ul className="flex flex-col divide-y divide-white/10">
              {navItems.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`flex min-h-[54px] items-center justify-between py-3 font-display text-2xl font-semibold tracking-[-0.02em] transition-colors ${
                        isActive ? 'text-white' : 'text-white/75 hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-[#FFB300]">0{idx + 1}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Drawer footer CTA & student status */}
          <div className="mt-8 space-y-4 border-t border-white/12 pt-5">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="flex min-h-[48px] w-full items-center justify-center rounded-full bg-white px-5 py-3 font-display text-sm font-semibold text-[#070203] transition-colors active:bg-[#FF2A12] active:text-white"
            >
              Get in touch
            </a>
            <p className="text-center font-mono text-[10px] uppercase tracking-[0.16em] text-white/55">
              {profile.statusLabel}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
