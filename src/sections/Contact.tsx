import { ArrowUpRight, Linkedin, Mail, MapPin } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';
import { GitHubLinkButton } from '../components/GitHubLinkButton';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';

export function Contact() {
  return (
    <section id="contact" className="section-spacing relative">
      <div className="section-container">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Direct contact info */}
          <div className="flex min-w-0 flex-col gap-7 sm:gap-8 lg:col-span-5">
            <SectionHeading
              index="07"
              eyebrow="Get In Touch"
              title="Let's Build Something Together"
              description="Have an idea, project, or opportunity? I'd love to connect and explore what we can create."
            />

            <div className="space-y-3.5" data-stagger-group>
              {/* Email card */}
              <a
                href={`mailto:${profile.email}`}
                data-stagger-item
                className="group glass-card flex items-center justify-between gap-4 rounded-2xl p-4"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#FFB300]">
                    <Mail className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wider text-[#D8C7C5]">
                      Email
                    </p>
                    <p className="truncate text-sm font-medium text-[#FFFFFF]">{profile.email}</p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#D8C7C5] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FFB300]"
                  aria-hidden="true"
                />
              </a>

              {/* LinkedIn card */}
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-stagger-item
                className="group glass-card flex items-center justify-between gap-4 rounded-2xl p-4"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#FF2A12]">
                    <Linkedin className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wider text-[#D8C7C5]">
                      LinkedIn
                    </p>
                    <p className="truncate text-sm font-medium text-[#FFFFFF]">Joyal Joshua</p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#D8C7C5] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF2A12]"
                  aria-hidden="true"
                />
              </a>

              {/* GitHub card (honest configurable URL handling) */}
              <div data-stagger-item>
                <GitHubLinkButton variant="card" />
              </div>

              {/* Location info */}
              <div
                data-stagger-item
                className="glass-card flex items-center gap-3.5 rounded-2xl p-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#FFB300]">
                  <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#D8C7C5]">
                    Based In
                  </p>
                  <p className="text-sm font-medium text-[#FFFFFF]">{profile.location}</p>
                </div>
              </div>
            </div>

            <div data-reveal>
              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full border border-[#FFB300]/35 bg-[#FFB300]/10 px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FFB300]/70 hover:bg-[#FFB300]/18 sm:w-auto"
              >
                <Mail className="h-4 w-4 text-[#FFB300]" aria-hidden="true" />
                <span>Email Me Directly</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right column: Contact form */}
          <div className="min-w-0 lg:col-span-7" data-reveal>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
