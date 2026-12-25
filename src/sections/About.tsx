import { ArrowUpRight, Calendar, GraduationCap, Languages, MapPin } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';

interface AboutProps {
  onNavigate?: (href: string) => void;
}

export function About({ onNavigate }: AboutProps) {
  const details = [
    {
      icon: GraduationCap,
      label: 'Education',
      value: profile.education,
      accent: '#FFB300',
    },
    {
      icon: Calendar,
      label: 'Expected Graduation',
      value: profile.expectedGraduation,
      accent: '#FF7A00',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: profile.shortLocation,
      accent: '#FF2A12',
    },
    {
      icon: Languages,
      label: 'Languages',
      value: profile.languages.join(', '),
      accent: '#FFB300',
    },
  ];

  const handleLink = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <section id="about" className="section-spacing relative">
      <div className="section-container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-16">
          {/* Left: Larger natural-proportion real portrait in FIVEFOLD glassmorphism frame */}
          <div className="lg:col-span-5" data-reveal>
            <figure className="glass-panel group relative mx-auto w-full max-w-[320px] overflow-hidden rounded-[24px] p-3 transition-all duration-500 sm:max-w-[380px] sm:rounded-[28px] sm:p-3.5 lg:max-w-[440px] hover:border-[#FFB300]/45 hover:shadow-[0_34px_90px_-24px_rgba(0,0,0,0.82),0_0_48px_-14px_rgba(255,122,0,0.28)]">
              <div
                className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-[#FF7A00]/18 blur-[70px] transition-opacity duration-500 group-hover:opacity-90"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#C4140E]/20 blur-[70px] transition-opacity duration-500 group-hover:opacity-90"
                aria-hidden="true"
              />

              <div className="relative z-10 flex flex-col">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[20px] border border-white/12 bg-[#070203]/50">
                  <img
                    src={profile.profileImage}
                    alt={`Portrait of ${profile.name}`}
                    width={960}
                    height={1280}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    style={{ objectPosition: '50% 58%' }}
                  />
                </div>

                <figcaption className="mt-4 flex items-center justify-between border-t border-white/12 px-2 pt-3.5 pb-1 text-xs">
                  <div>
                    <p className="font-display text-base font-semibold leading-tight text-white">
                      {profile.name}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
                      {profile.shortLocation}
                    </p>
                  </div>
                  <span className="font-mono text-[#FFB300]">
                    Class of {profile.expectedGraduation}
                  </span>
                </figcaption>
              </div>
            </figure>
          </div>

          {/* Right: Narrative & personal detail cards */}
          <div className="flex min-w-0 flex-col gap-6 sm:gap-8 lg:col-span-7">
            <SectionHeading index="01" eyebrow="About Me" title="Beyond the Code" />

            <div
              className="space-y-4 text-[clamp(0.95rem,1.2vw,1.0625rem)] leading-[1.72] text-white/84"
              data-reveal
            >
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2" data-stagger-group>
              {details.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    data-stagger-item
                    className="glass-card flex items-start gap-3.5 rounded-[20px] p-4"
                  >
                    <span
                      className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/14 bg-white/[0.05]"
                      style={{ color: item.accent }}
                    >
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-white/60">
                        {item.label}
                      </p>
                      <p className="mt-1 text-sm font-medium leading-snug text-white">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-4" data-reveal>
              <a
                href="#projects"
                onClick={(e) => handleLink(e, '#projects')}
                className="group relative inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-[10px] border border-white/20 bg-[rgba(40,6,6,0.42)] px-5 py-3 text-sm font-medium text-white backdrop-blur-md transition-all hover:border-[#FFB300]/55 hover:bg-[rgba(255,179,0,0.14)] sm:w-auto"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-0.5 -left-0.5 h-1 w-1 bg-[#FFB300]"
                />
                <span
                  aria-hidden="true"
                  className="absolute -top-0.5 -right-0.5 h-1 w-1 bg-[#FFB300]"
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 -left-0.5 h-1 w-1 bg-[#FFB300]"
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 -right-0.5 h-1 w-1 bg-[#FFB300]"
                />
                <span>View my projects</span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#FFB300] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
