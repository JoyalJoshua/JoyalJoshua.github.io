import { ArrowUp, Linkedin, Mail } from 'lucide-react';
import { navItems } from '../data/navigation';
import { profile } from '../data/profile';
import { GitHubLinkButton } from './GitHubLinkButton';

interface FooterProps {
  onNavigate?: (href: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  const handleLink = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/14 bg-[#070203]/55 pt-16 pb-10 backdrop-blur-xl sm:pt-20 sm:pb-12">
      <div className="section-container">
        {/* Top row links & intro */}
        <div className="mb-12 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#FFB300]">
              {profile.name}
            </p>
            <p className="mt-2 max-w-sm text-sm text-white/75">
              {profile.role} · {profile.shortLocation}. Building experiences with code, creativity,
              and AI.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-5 gap-y-1 sm:gap-x-6 sm:gap-y-2.5"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLink(e, item.href)}
                className="inline-flex min-h-[44px] items-center text-sm text-white/72 transition-colors hover:text-[#FFB300] sm:min-h-0 sm:py-1"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Monumental FIVEFOLD-inspired wordmark */}
        <div className="overflow-hidden py-2 select-none" aria-hidden="true">
          <p className="whitespace-nowrap font-display text-[clamp(3.2rem,14.5vw,12.5rem)] font-semibold leading-[0.86] tracking-[-0.04em] text-white uppercase">
            JOYAL<span className="text-[#FF7A00]">.</span>
          </p>
        </div>

        {/* Bottom row: five dots loop + socials + back to top */}
        <div className="mt-8 flex flex-col items-start justify-between gap-6 border-t border-white/12 pt-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <span className="inline-flex items-center gap-1.5" aria-hidden="true">
              <span className="ff-dot" />
              <span className="ff-dot" />
              <span className="ff-dot" />
              <span className="ff-dot" />
              <span className="ff-dot" />
            </span>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/60">
              © {year} {profile.name} · {profile.shortLocation}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <GitHubLinkButton variant="icon" />
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[rgba(40,6,6,0.45)] text-white transition-all hover:border-[#FFB300]/55 hover:text-[#FFB300]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label={`Send email to ${profile.email}`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[rgba(40,6,6,0.45)] text-white transition-all hover:border-[#FFB300]/55 hover:text-[#FFB300]"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href="#home"
              onClick={(e) => handleLink(e, '#home')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 bg-[rgba(40,6,6,0.45)] px-4 py-2 text-xs font-medium text-white transition-all hover:border-[#FFB300]/55 hover:text-[#FFB300]"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5 text-[#FFB300]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
