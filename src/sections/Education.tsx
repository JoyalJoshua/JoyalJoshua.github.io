import { Compass, GraduationCap } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { educationEntries, learningTimeline } from '../data/journey';

export function Education() {
  return (
    <section id="education" className="section-spacing relative">
      <div className="section-container">
        <SectionHeading
          index="05"
          eyebrow="Education & Learning"
          title="My Journey"
          description="Academic foundation paired with hands-on exploration across software engineering, full-stack web apps, cloud computing, and AI."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Education column */}
          <div className="lg:col-span-5" data-reveal>
            <div className="mb-5 flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.18em] text-[#D8C7C5]">
              <GraduationCap className="h-4 w-4 text-[#FF7A00]" aria-hidden="true" />
              <span>Formal Education</span>
            </div>

            {educationEntries.map((entry) => (
              <article
                key={entry.id}
                className="glass-panel relative overflow-hidden rounded-[1.5rem] p-5 sm:rounded-[2rem] sm:p-7 lg:p-8"
              >
                <div
                  className="pointer-events-none absolute -top-20 -right-16 h-48 w-48 rounded-full bg-[#FF7A00]/20 blur-[65px]"
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <span className="inline-flex items-center rounded-full border border-[#FF7A00]/35 bg-[#FF7A00]/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.15em] text-[#C4B5FD]">
                    {entry.phase}
                  </span>

                  <h3 className="mt-5 font-display text-2xl font-semibold leading-snug tracking-tight text-[#FFFFFF]">
                    {entry.title}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-[#FFB300]">{entry.subtitle}</p>

                  <p className="mt-4 text-[15px] leading-relaxed text-[#D8C7C5]">
                    {entry.description}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {entry.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-[#D4D4D8]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          {/* Learning timeline column */}
          <div className="lg:col-span-7">
            <div
              className="mb-5 flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.18em] text-[#D8C7C5]"
              data-reveal
            >
              <Compass className="h-4 w-4 text-[#FFB300]" aria-hidden="true" />
              <span>Technical Exploration Timeline</span>
            </div>

            <ol
              className="relative space-y-5 border-l border-white/12 pl-6 sm:pl-8"
              data-stagger-group
            >
              {learningTimeline.map((item) => (
                <li key={item.id} data-stagger-item className="relative">
                  {/* Timeline node */}
                  <span
                    className="absolute -left-[31px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-white/25 bg-[#070203] sm:-left-[39px]"
                    aria-hidden="true"
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{
                        backgroundColor: item.accent,
                        boxShadow: `0 0 12px ${item.accent}`,
                      }}
                    />
                  </span>

                  <article className="glass-card rounded-[1.5rem] p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className="font-mono text-[11px] uppercase tracking-[0.16em]"
                        style={{ color: item.accent }}
                      >
                        {item.phase}
                      </span>
                      <span className="text-xs text-[#D8C7C5]">{item.subtitle}</span>
                    </div>

                    <h3 className="mt-2 font-display text-lg font-semibold tracking-tight text-[#FFFFFF] sm:text-xl">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#D8C7C5]">
                      {item.description}
                    </p>

                    <ul className="mt-4 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-[#D4D4D8]"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
