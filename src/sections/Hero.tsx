import { useEffect, useRef } from 'react';
import { ArrowDownRight, ArrowRight, Linkedin, Mail } from 'lucide-react';
import { ensureGsapPlugins, gsap, MOTION_EASE, MOTION_EASE_SNAP } from '../animations/gsap';
import { GitHubLinkButton } from '../components/GitHubLinkButton';
import { profile } from '../data/profile';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface HeroProps {
  onNavigate?: (href: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(
          [
            '.hero-intro',
            '.hero-char',
            '.hero-role',
            '.hero-tagline',
            '.hero-summary',
            '.hero-cta',
            '.hero-portrait',
            '.hero-social',
            '.hero-scroll-cue',
          ],
          { opacity: 1, y: 0, scale: 1, clearProps: 'transform,textShadow' },
        );
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: MOTION_EASE_SNAP } });

      tl.fromTo('.hero-intro', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6 })
        .fromTo(
          '.hero-char',
          {
            opacity: 0,
            yPercent: 110,
            rotate: 6,
            transformOrigin: '0% 100%',
            textShadow: '0 0 18px rgba(255, 179, 0, 0.9)',
          },
          {
            opacity: 1,
            yPercent: 0,
            rotate: 0,
            textShadow: '0 0 0px rgba(255, 179, 0, 0)',
            duration: 0.72,
            stagger: { amount: 0.28 },
            ease: MOTION_EASE_SNAP,
            clearProps: 'transform,textShadow',
          },
          '-=0.35',
        )
        .fromTo(
          '.hero-portrait',
          { opacity: 0, y: 28, scale: 0.95, rotate: -1.5 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotate: 0,
            duration: 0.9,
            ease: MOTION_EASE_SNAP,
            clearProps: 'transform',
          },
          '-=0.62',
        )
        .fromTo(
          '.hero-role',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.6, ease: MOTION_EASE },
          '-=0.55',
        )
        .fromTo(
          '.hero-tagline',
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6, ease: MOTION_EASE },
          '-=0.45',
        )
        .fromTo(
          '.hero-summary',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.6, ease: MOTION_EASE },
          '-=0.42',
        )
        .fromTo(
          '.hero-cta',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.55, stagger: 0.08, ease: MOTION_EASE },
          '-=0.35',
        )
        .fromTo(
          '.hero-social',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.5, ease: MOTION_EASE },
          '-=0.35',
        )
        .fromTo(
          '.hero-scroll-cue',
          { opacity: 0 },
          { opacity: 1, duration: 0.6, ease: MOTION_EASE },
          '-=0.25',
        );

      if (contentRef.current) {
        gsap.to(contentRef.current, {
          y: -44,
          opacity: 0.3,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleLink = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-x-clip pt-20 pb-10 sm:pt-24 sm:pb-14 lg:pt-24 lg:pb-12 xl:pt-28"
    >
      <div ref={contentRef} className="section-container relative z-10 flex flex-col">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left: Monumental FIVEFOLD-style typography + CTAs */}
          <div className="flex min-w-0 flex-col items-start lg:col-span-7">
            <div className="hero-intro mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/14 bg-[rgba(40,6,6,0.42)] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/80 backdrop-blur-md sm:mb-6 sm:gap-3 sm:px-4 sm:text-[11px] sm:tracking-[0.2em]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#FFB300] shadow-[0_0_8px_#FFB300]"
                aria-hidden="true"
              />
              <span>{profile.heroIntro}</span>
            </div>

            <h1
              id="main-content"
              tabIndex={-1}
              aria-label={profile.name}
              className="w-full font-display text-[clamp(2.85rem,10vw,7.8rem)] font-semibold leading-[0.94] tracking-[-0.03em] text-white outline-none"
            >
              <span aria-hidden="true" className="block overflow-hidden py-1">
                {Array.from('Joyal').map((char, idx) => (
                  <span key={`f-${idx}`} className="hero-char inline-block will-change-transform">
                    {char}
                  </span>
                ))}
              </span>
              <span aria-hidden="true" className="hero-flow-mask block overflow-hidden py-1">
                {Array.from('Joshua').map((char, idx) => (
                  <span key={`l-${idx}`} className="hero-char inline-block will-change-transform">
                    {char}
                  </span>
                ))}
              </span>
            </h1>

            <div className="mt-5 flex flex-col gap-2 sm:mt-7">
              <p className="hero-role font-display text-[clamp(1.1rem,2.4vw,1.5rem)] font-medium tracking-[-0.015em] text-white/95">
                {profile.role}
              </p>
              <p className="hero-tagline font-mono text-[11px] uppercase tracking-[0.14em] text-[#FFB300] sm:text-[13px] sm:tracking-[0.16em]">
                {profile.heroTagline}
              </p>
            </div>

            <p className="hero-summary mt-4 max-w-xl text-[clamp(0.95rem,1.2vw,1.0625rem)] leading-[1.65] text-white/82 sm:mt-5">
              {profile.heroSummary}
            </p>

            {/* Primary white-to-red-hot sweep button + secondary CornerMarkers amber button */}
            <div className="mt-7 flex w-full flex-col items-stretch gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href="#projects"
                onClick={(e) => handleLink(e, '#projects')}
                className="hero-cta group relative inline-flex min-h-[48px] items-center justify-center gap-2.5 overflow-hidden rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#070203] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.97]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-left scale-x-0 rounded-full bg-[#FF2A12] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
                <span className="relative z-10 transition-colors duration-200 group-hover:text-white">
                  Explore my work
                </span>
                <ArrowRight
                  className="relative z-10 h-4 w-4 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact"
                onClick={(e) => handleLink(e, '#contact')}
                className="hero-cta group relative inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-[10px] border border-white/20 bg-[rgba(40,6,6,0.42)] px-6 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-colors duration-200 hover:border-[#FFB300]/55 hover:bg-[rgba(255,179,0,0.14)]"
              >
                {/* Four FIVEFOLD 4px amber corner markers */}
                <span
                  aria-hidden="true"
                  className="absolute -top-0.5 -left-0.5 h-1 w-1 bg-[#FFB300] transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                />
                <span
                  aria-hidden="true"
                  className="absolute -top-0.5 -right-0.5 h-1 w-1 bg-[#FFB300] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 -left-0.5 h-1 w-1 bg-[#FFB300] transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:translate-y-0.5"
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 -right-0.5 h-1 w-1 bg-[#FFB300] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
                <span>Get in touch</span>
                <ArrowDownRight
                  className="h-4 w-4 text-[#FFB300] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right: Editorial ember-glass portrait card (real photograph preserved naturally) */}
          <div className="hero-portrait flex justify-center lg:col-span-5 lg:justify-end">
            <figure className="group relative w-full max-w-[270px] sm:max-w-[330px] md:max-w-[350px] lg:max-w-[390px] xl:max-w-[420px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-5 rounded-[2.6rem] bg-gradient-to-br from-[#FF7A00]/22 via-transparent to-[#FF2A12]/22 opacity-80 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
              />
              <div className="glass-panel relative rounded-[28px] p-3.5 transition-all duration-300 group-hover:border-[#FFB300]/40">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[20px] border border-white/12 bg-[#070203]/50">
                  <img
                    src={profile.profileImage}
                    alt={`Portrait of ${profile.name}`}
                    width={960}
                    height={1280}
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    style={{ objectPosition: '50% 60%' }}
                  />
                </div>

                <figcaption className="mt-3.5 flex items-center justify-between px-1.5 pb-0.5">
                  <div>
                    <p className="font-display text-base font-semibold leading-tight text-white">
                      {profile.name}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
                      {profile.shortLocation}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5" aria-hidden="true">
                    <span className="ff-dot" />
                    <span className="ff-dot" />
                    <span className="ff-dot" />
                  </span>
                </figcaption>
              </div>
            </figure>
          </div>
        </div>

        {/* Social strip + scroll cue */}
        <div className="hero-social mt-10 flex w-full flex-col justify-between gap-5 border-t border-white/14 pt-6 sm:mt-12 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2.5">
            <GitHubLinkButton variant="pill" label="GitHub" />
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/14 bg-[rgba(40,6,6,0.42)] px-4 py-2 text-sm font-medium text-white backdrop-blur-md transition-all hover:border-[#FFB300]/50 hover:text-[#FFB300]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/14 bg-[rgba(40,6,6,0.42)] px-4 py-2 text-sm font-medium text-white backdrop-blur-md transition-all hover:border-[#FFB300]/50 hover:text-[#FFB300]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>

          <a
            href="#about"
            onClick={(e) => handleLink(e, '#about')}
            className="hero-scroll-cue inline-flex min-h-[44px] items-center gap-3 self-start font-mono text-[11px] uppercase tracking-[0.18em] text-white/70 transition-colors hover:text-[#FFB300] sm:self-auto"
          >
            <span>Scroll to explore</span>
            <span
              className="inline-flex h-7 w-4 items-start justify-center rounded-full border border-white/25 p-1"
              aria-hidden="true"
            >
              <span className="h-1.5 w-1 rounded-full bg-[#FFB300] animate-pulse-soft" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
