import { Brain, Cloud, Code2, Cpu, Eye, Sparkles, Workflow, type LucideIcon } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { exploringTopics } from '../data/journey';

const TOPIC_ICONS: Record<string, LucideIcon> = {
  ai: Sparkles,
  ml: Brain,
  fullstack: Code2,
  cv: Eye,
  cloud: Cloud,
  automation: Workflow,
  'creative-web': Cpu,
};

export function Exploring() {
  return (
    <section id="exploring" className="section-spacing relative">
      <div className="section-container">
        <SectionHeading
          index="06"
          eyebrow="Currently Exploring"
          title="Always Exploring"
          description="Areas of computer science and creative technology where I am actively experimenting, reading, and building."
          align="center"
        />

        <div
          data-stagger-group
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {exploringTopics.map((topic, index) => {
            const Icon = TOPIC_ICONS[topic.id] ?? Sparkles;
            const spanWide =
              index === exploringTopics.length - 1 ? 'sm:col-span-2 lg:col-span-3' : '';

            return (
              <article
                key={topic.id}
                data-stagger-item
                className={`group glass-card hover-sheen relative overflow-hidden rounded-[1.5rem] p-5 sm:rounded-[1.6rem] sm:p-6 ${spanWide}`}
              >
                <div
                  className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full opacity-0 blur-[55px] transition-opacity duration-500 group-hover:opacity-100"
                  style={{ backgroundColor: `${topic.accent}44` }}
                  aria-hidden="true"
                />

                <div
                  className={`relative z-10 flex flex-col gap-4 ${
                    spanWide ? 'lg:flex-row lg:items-center lg:justify-between' : ''
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.04] transition-transform duration-300 group-hover:scale-105"
                      style={{ color: topic.accent }}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D8C7C5]">
                        {topic.focusArea}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-semibold text-[#FFFFFF]">
                        {topic.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#D8C7C5]">
                        {topic.caption}
                      </p>
                    </div>
                  </div>

                  {spanWide && (
                    <span className="inline-flex shrink-0 self-start rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-[#FFB300] lg:self-center">
                      WebGL · GSAP · Glassmorphism
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
