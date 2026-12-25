import { useEffect, useRef, useState } from 'react';
import { Layers, Pause, Play } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { skillRings, type SkillRing } from '../data/skills';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function Skills() {
  const [selectedId, setSelectedId] = useState<string>(skillRings[3].id); // Default to AI & ML center ring
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [motionPaused, setMotionPaused] = useState(false);
  const reducedMotion = useReducedMotion();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const isAnimating = !reducedMotion && !motionPaused;

  const activeId = hoveredId ?? selectedId;
  const activeRing: SkillRing = skillRings.find((r) => r.id === activeId) ?? skillRings[0];

  useEffect(() => {
    if (reducedMotion) {
      setMotionPaused(true);
    }
  }, [reducedMotion]);

  const handleKeyDown = (event: React.KeyboardEvent, index: number) => {
    let nextIndex = index;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      nextIndex = (index + 1) % skillRings.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      nextIndex = (index - 1 + skillRings.length) % skillRings.length;
    } else if (event.key === 'Home') {
      event.preventDefault();
      nextIndex = 0;
    } else if (event.key === 'End') {
      event.preventDefault();
      nextIndex = skillRings.length - 1;
    } else {
      return;
    }

    const nextRing = skillRings[nextIndex];
    setSelectedId(nextRing.id);
    setHoveredId(null);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section id="skills" className="section-spacing relative">
      <div className="section-container">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            index="02"
            eyebrow="Skills & Stack"
            title="Tools I Build With"
            description="Five interconnected technology rings representing languages, frameworks, AI tools, and infrastructure I have worked with or explored."
          />

          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setMotionPaused((prev) => !prev)}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#D8C7C5] transition-colors hover:border-[#FF7A00]/45 hover:text-[#FFFFFF] sm:min-h-[38px] sm:self-end"
            >
              {motionPaused ? (
                <>
                  <Play className="h-3.5 w-3.5 text-[#FFB300]" aria-hidden="true" />
                  <span>Play Orbit</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#FFB300]" aria-hidden="true" />
                  <span>Pause Orbit</span>
                </>
              )}
            </button>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 items-center gap-6 sm:mt-12 sm:gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Interactive FIVEFOLD Five-Ring Diagram */}
          <div className="min-w-0 lg:col-span-7" data-reveal>
            <div className="glass-panel relative overflow-hidden rounded-[1.5rem] p-3.5 sm:rounded-[2rem] sm:p-6">
              {/* Soft dynamic ring aura */}
              <div
                className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle at ${(activeRing.cx / 640) * 100}% ${(activeRing.cy / 520) * 100}%, ${activeRing.glow}, transparent 52%)`,
                  opacity: 0.45,
                }}
                aria-hidden="true"
              />

              {/* Subtle status label inside diagram frame */}
              <div className="relative z-10 mb-2 flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#D8C7C5] sm:px-2 sm:text-[11px] sm:tracking-[0.16em]">
                <span>Five-Ring Architecture</span>
                <span className="hidden sm:inline">Hover or select a ring</span>
                <span className="sm:hidden">Tap a ring or tab</span>
              </div>

              <svg
                viewBox="38 14 564 504"
                className="relative z-10 mx-auto h-auto w-full max-w-[600px] select-none overflow-hidden"
                role="img"
                aria-label="Interactive five-ring technology diagram showing Programming Languages, Frontend Development, Backend Development, AI and Machine Learning, and Tools and Databases"
              >
                <defs>
                  {skillRings.map((ring) => (
                    <radialGradient
                      key={`grad-${ring.id}`}
                      id={`ring-fill-${ring.id}`}
                      cx="50%"
                      cy="50%"
                      r="50%"
                    >
                      <stop offset="0%" stopColor={ring.accent} stopOpacity="0.22" />
                      <stop offset="72%" stopColor={ring.accent} stopOpacity="0.06" />
                      <stop offset="100%" stopColor={ring.accent} stopOpacity="0" />
                    </radialGradient>
                  ))}
                  <filter id="ringGlow" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Ambient outer harmonic compass ring */}
                <g
                  className={isAnimating ? 'animate-orbit-slow' : ''}
                  style={{ transformOrigin: '320px 266px' }}
                  aria-hidden="true"
                >
                  <circle
                    cx="320"
                    cy="266"
                    r="238"
                    fill="none"
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="1"
                    strokeDasharray="3 10"
                  />
                  <circle cx="320" cy="28" r="2.5" fill="rgba(255,122,0,0.6)" />
                  <circle cx="558" cy="266" r="2.5" fill="rgba(255,179,0,0.55)" />
                  <circle cx="320" cy="504" r="2.5" fill="rgba(255,42,18,0.55)" />
                  <circle cx="82" cy="266" r="2.5" fill="rgba(255,179,0,0.55)" />
                </g>

                {/* Interconnect lines between ring centers */}
                <g aria-hidden="true" opacity="0.28">
                  <line
                    x1="210"
                    y1="192"
                    x2="320"
                    y2="266"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="1"
                  />
                  <line
                    x1="430"
                    y1="192"
                    x2="320"
                    y2="266"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="1"
                  />
                  <line
                    x1="158"
                    y1="344"
                    x2="320"
                    y2="266"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="1"
                  />
                  <line
                    x1="482"
                    y1="344"
                    x2="320"
                    y2="266"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="1"
                  />
                  <line
                    x1="210"
                    y1="192"
                    x2="430"
                    y2="192"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="1"
                    strokeDasharray="3 5"
                  />
                  <line
                    x1="158"
                    y1="344"
                    x2="482"
                    y2="344"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="1"
                    strokeDasharray="3 5"
                  />
                </g>

                {/* Render 5 interactive rings; active ring renders last so it stays on top */}
                {[...skillRings]
                  .sort((a, b) => (a.id === activeId ? 1 : b.id === activeId ? -1 : 0))
                  .map((ring) => {
                    const isActive = ring.id === activeId;
                    const isSelected = ring.id === selectedId;
                    const originalIndex = skillRings.findIndex((item) => item.id === ring.id);

                    return (
                      <g
                        key={ring.id}
                        role="button"
                        tabIndex={0}
                        aria-label={`Ring ${ring.ringNumber}: ${ring.label} (${ring.technologies.length} technologies)`}
                        aria-pressed={isSelected}
                        onMouseEnter={() => setHoveredId(ring.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        onClick={() => {
                          setSelectedId(ring.id);
                          setHoveredId(null);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedId(ring.id);
                            setHoveredId(null);
                          } else {
                            handleKeyDown(e, originalIndex);
                          }
                        }}
                        className="skill-ring-node cursor-pointer focus-visible:outline-none"
                        style={{
                          transformOrigin: `${ring.cx}px ${ring.cy}px`,
                          transform: isActive ? 'scale(1.06)' : 'scale(1)',
                          opacity: hoveredId && !isActive ? 0.42 : 1,
                          transition:
                            'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease',
                        }}
                      >
                        {/* Accessible keyboard focus indicator ring */}
                        <circle
                          cx={ring.cx}
                          cy={ring.cy}
                          r={ring.radius + 6}
                          fill="none"
                          stroke="#FFB300"
                          strokeWidth="2"
                          strokeDasharray="6 4"
                          className="skill-ring-focus pointer-events-none opacity-0 transition-opacity duration-200"
                        />

                        {/* Soft translucent interior fill */}
                        <circle
                          cx={ring.cx}
                          cy={ring.cy}
                          r={ring.radius}
                          fill={`url(#ring-fill-${ring.id})`}
                        />

                        {/* Main ring stroke */}
                        <circle
                          cx={ring.cx}
                          cy={ring.cy}
                          r={ring.radius}
                          fill="none"
                          stroke={isActive ? ring.accent : 'rgba(255,255,255,0.22)'}
                          strokeWidth={isActive ? 2.4 : 1.25}
                          filter={isActive ? 'url(#ringGlow)' : undefined}
                          style={{
                            transition: 'stroke 0.3s ease, stroke-width 0.3s ease',
                          }}
                        />

                        {/* Subtle rotating orbital dashed inner arc */}
                        <circle
                          cx={ring.cx}
                          cy={ring.cy}
                          r={ring.radius - 11}
                          fill="none"
                          stroke={isActive ? ring.accent : 'rgba(255,255,255,0.1)'}
                          strokeWidth="1"
                          strokeDasharray={isActive ? '12 8' : '2 8'}
                          className={
                            isAnimating
                              ? originalIndex % 2 === 0
                                ? 'animate-orbit-slow'
                                : 'animate-orbit-reverse'
                              : ''
                          }
                          style={{
                            transformOrigin: `${ring.cx}px ${ring.cy}px`,
                            opacity: isActive ? 0.72 : 0.45,
                          }}
                        />

                        {/* Center anchor dot */}
                        <circle
                          cx={ring.cx + ring.labelOffsetX}
                          cy={ring.cy + ring.labelOffsetY - 22}
                          r={isActive ? 4 : 2.5}
                          fill={isActive ? ring.accent : 'rgba(255,255,255,0.4)'}
                        />

                        {/* Ring number */}
                        <text
                          x={ring.cx + ring.labelOffsetX}
                          y={ring.cy + ring.labelOffsetY - 4}
                          textAnchor="middle"
                          fill={isActive ? '#FFFFFF' : 'rgba(255,255,255,0.68)'}
                          fontSize="12"
                          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                          letterSpacing="0.16em"
                        >
                          {`0${ring.ringNumber}`}
                        </text>

                        {/* Ring short title */}
                        <text
                          x={ring.cx + ring.labelOffsetX}
                          y={ring.cy + ring.labelOffsetY + 17}
                          textAnchor="middle"
                          fill={isActive ? '#FFFFFF' : 'rgba(245,245,245,0.88)'}
                          fontSize="15.5"
                          fontWeight={isActive ? '700' : '600'}
                          fontFamily="'Outfit', 'Space Grotesk', system-ui, sans-serif"
                        >
                          {ring.shortLabel}
                        </text>
                      </g>
                    );
                  })}
              </svg>

              {/* Accessible tablist pills synchronized with rings (great on mobile & keyboard) */}
              <div
                role="tablist"
                aria-label="Technology skill categories"
                className="relative z-10 mt-3 flex flex-wrap justify-center gap-2 border-t border-white/8 pt-4"
              >
                {skillRings.map((ring, idx) => {
                  const isSelected = ring.id === selectedId;
                  return (
                    <button
                      key={ring.id}
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`skill-tab-${ring.id}`}
                      aria-selected={isSelected}
                      aria-controls="skill-detail-panel"
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => {
                        setSelectedId(ring.id);
                        setHoveredId(null);
                      }}
                      onMouseEnter={() => setHoveredId(ring.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onKeyDown={(e) => handleKeyDown(e, idx)}
                      className={`inline-flex min-h-[42px] items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-all sm:min-h-[36px] sm:py-1.5 ${
                        isSelected
                          ? 'border-white/25 bg-white/12 text-white shadow-[0_6px_18px_rgba(0,0,0,0.3)]'
                          : 'border-white/8 bg-white/[0.02] text-[#D8C7C5] hover:border-white/20 hover:text-[#FFFFFF]'
                      }`}
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: ring.accent }}
                        aria-hidden="true"
                      />
                      <span>{ring.shortLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Synchronized Glassmorphic Information Panel */}
          <div className="min-w-0 lg:col-span-5" data-reveal>
            <div
              id="skill-detail-panel"
              role="tabpanel"
              aria-labelledby={`skill-tab-${activeRing.id}`}
              key={activeRing.id}
              className="glass-panel animate-panel-in relative overflow-hidden rounded-[1.5rem] p-5 sm:rounded-[2rem] sm:p-7 lg:p-8"
            >
              <div
                className="pointer-events-none absolute -top-20 -right-20 h-52 w-52 rounded-full blur-[70px] transition-colors duration-500"
                style={{ backgroundColor: activeRing.glow }}
                aria-hidden="true"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#E4E4E7]">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: activeRing.accent }}
                      aria-hidden="true"
                    />
                    Ring 0{activeRing.ringNumber} / 05
                  </span>
                  <Layers className="h-4.5 w-4.5 text-[#D8C7C5]" aria-hidden="true" />
                </div>

                <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-[#FFFFFF] sm:text-3xl">
                  {activeRing.label}
                </h3>

                <p className="mt-3 text-[15px] leading-relaxed text-[#D8C7C5]">
                  {activeRing.description}
                </p>

                <div className="mt-7">
                  <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#D8C7C5]">
                    Technologies &amp; Concepts
                  </p>
                  <ul
                    className="flex flex-wrap gap-2.5"
                    aria-label={`${activeRing.label} technologies`}
                  >
                    {activeRing.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#160404]/75 px-3.5 py-2 text-sm font-medium text-[#FFFFFF] transition-colors hover:border-white/25"
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: activeRing.accent }}
                          aria-hidden="true"
                        />
                        <span>{tech}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-7 border-t border-white/8 pt-4 text-xs leading-relaxed text-[#D8C7C5]">
                  Represents technologies worked with or explored through coursework and personal
                  projects — without arbitrary proficiency ratings.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
