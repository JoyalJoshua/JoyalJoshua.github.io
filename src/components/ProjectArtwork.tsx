import type { ProjectItem } from '../data/projects';

interface ProjectArtworkProps {
  project: ProjectItem;
  className?: string;
}

/**
 * Renders the real project screenshot if project.image is provided.
 * Otherwise renders a bespoke abstract architectural CSS/SVG visual
 * representing the project theme — never posing as a fake screenshot.
 */
export function ProjectArtwork({ project, className = '' }: ProjectArtworkProps) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.title} preview`}
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${className}`}
      />
    );
  }

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#160404] ${className}`}
      aria-hidden="true"
    >
      {/* Ambient radial glow */}
      <div
        className="absolute inset-0 opacity-65 transition-transform duration-700 ease-out group-hover:scale-110"
        style={{
          background: `radial-gradient(65% 65% at 50% 42%, ${project.accent}36, transparent 70%), radial-gradient(50% 50% at 82% 85%, rgba(255,179,0,0.14), transparent 65%)`,
        }}
      />

      {/* Fine perspective dot grid */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Custom geometric motif per project */}
      <svg
        viewBox="0 0 320 180"
        className="relative z-10 h-full w-full max-w-[320px] p-4 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      >
        {project.visualTheme === 'persona' && (
          <g fill="none">
            <circle
              cx="160"
              cy="90"
              r="62"
              stroke={project.accent}
              strokeOpacity="0.4"
              strokeDasharray="4 6"
            />
            <circle cx="160" cy="90" r="38" stroke="#FFFFFF" strokeOpacity="0.22" />
            <circle
              cx="160"
              cy="90"
              r="14"
              fill={project.accent}
              fillOpacity="0.3"
              stroke={project.accent}
              strokeWidth="1.5"
            />
            <line x1="88" y1="54" x2="148" y2="82" stroke={project.accent} strokeOpacity="0.55" />
            <line x1="236" y1="62" x2="173" y2="84" stroke="#FFB300" strokeOpacity="0.55" />
            <line x1="108" y1="138" x2="150" y2="100" stroke="#FF2A12" strokeOpacity="0.55" />
            <line x1="226" y1="132" x2="172" y2="99" stroke={project.accent} strokeOpacity="0.55" />
            <circle cx="88" cy="54" r="5" fill="#FF7A00" />
            <circle cx="236" cy="62" r="5" fill="#FFB300" />
            <circle cx="108" cy="138" r="4" fill="#FF2A12" />
            <circle cx="226" cy="132" r="4.5" fill="#FFB300" />
          </g>
        )}

        {project.visualTheme === 'security' && (
          <g fill="none">
            <rect
              x="64"
              y="34"
              width="192"
              height="112"
              rx="12"
              stroke="rgba(255,255,255,0.16)"
              strokeDasharray="6 4"
            />
            <rect
              x="116"
              y="54"
              width="88"
              height="72"
              rx="6"
              stroke="#FFB300"
              strokeWidth="1.6"
              fill="#FFB300"
              fillOpacity="0.08"
            />
            <path
              d="M116 68 V54 H130 M190 54 H204 V68 M204 112 V126 H190 M130 126 H116 V112"
              stroke="#FFFFFF"
              strokeWidth="2.2"
            />
            <line
              x1="72"
              y1="90"
              x2="248"
              y2="90"
              stroke="#FFB300"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            <circle cx="160" cy="84" r="10" stroke="#FFFFFF" strokeOpacity="0.65" />
            <path d="M144 112 C144 100 176 100 176 112" stroke="#FFFFFF" strokeOpacity="0.5" />
          </g>
        )}

        {project.visualTheme === 'vistagram' && (
          <g fill="none">
            <rect
              x="74"
              y="32"
              width="102"
              height="116"
              rx="14"
              stroke="#FF2A12"
              strokeOpacity="0.65"
              fill="rgba(255,42,18,0.08)"
            />
            <rect
              x="150"
              y="46"
              width="96"
              height="102"
              rx="14"
              stroke="rgba(255,255,255,0.22)"
              fill="rgba(40,6,6,0.85)"
            />
            <rect
              x="88"
              y="48"
              width="74"
              height="58"
              rx="8"
              stroke="rgba(255,255,255,0.22)"
              fill="rgba(255,122,0,0.16)"
            />
            <circle cx="108" cy="68" r="7" fill="#FFB300" fillOpacity="0.7" />
            <path
              d="M90 100 L114 78 L136 96 L158 72"
              stroke="#FFFFFF"
              strokeOpacity="0.7"
              strokeWidth="1.4"
            />
            <rect
              x="166"
              y="64"
              width="64"
              height="50"
              rx="8"
              stroke="#FFB300"
              strokeOpacity="0.5"
              fill="rgba(255,179,0,0.08)"
            />
            <line
              x1="166"
              y1="128"
              x2="218"
              y2="128"
              stroke="rgba(255,255,255,0.38)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="88"
              y1="124"
              x2="140"
              y2="124"
              stroke="rgba(255,255,255,0.38)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        )}

        {project.visualTheme === 'visbench' && (
          <g fill="none">
            <rect
              x="54"
              y="34"
              width="212"
              height="112"
              rx="12"
              stroke="#FFB300"
              strokeOpacity="0.45"
              fill="rgba(40,6,6,0.75)"
            />
            <circle cx="72" cy="52" r="3" fill="#FFB300" />
            <circle cx="84" cy="52" r="3" fill="#FF2A12" />
            <circle cx="96" cy="52" r="3" fill="#FFB300" />
            <line x1="54" y1="66" x2="266" y2="66" stroke="rgba(255,255,255,0.1)" />
            <rect
              x="70"
              y="80"
              width="84"
              height="50"
              rx="6"
              stroke="rgba(255,255,255,0.18)"
              fill="rgba(255,179,0,0.12)"
            />
            <path
              d="M88 105 L96 97 L104 105 M116 97 L124 105 L116 113"
              stroke="#FFFFFF"
              strokeOpacity="0.78"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <line
              x1="170"
              y1="88"
              x2="246"
              y2="88"
              stroke="#FFB300"
              strokeOpacity="0.65"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <line
              x1="170"
              y1="104"
              x2="228"
              y2="104"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <line
              x1="170"
              y1="120"
              x2="240"
              y2="120"
              stroke="#FFB300"
              strokeOpacity="0.55"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </g>
        )}

        {project.visualTheme === 'plant' && (
          <g fill="none">
            <circle
              cx="160"
              cy="90"
              r="58"
              stroke="#34D399"
              strokeOpacity="0.28"
              strokeDasharray="4 6"
            />
            <path
              d="M160 132 C120 116 112 72 160 44 C208 72 200 116 160 132 Z"
              stroke="#34D399"
              strokeWidth="1.8"
              fill="#34D399"
              fillOpacity="0.14"
            />
            <line
              x1="160"
              y1="54"
              x2="160"
              y2="132"
              stroke="#FFFFFF"
              strokeOpacity="0.65"
              strokeWidth="1.4"
            />
            <path
              d="M160 78 L142 68 M160 94 L180 82 M160 110 L144 98"
              stroke="#FFFFFF"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            <line
              x1="92"
              y1="90"
              x2="228"
              y2="90"
              stroke="#FFB300"
              strokeOpacity="0.38"
              strokeDasharray="3 5"
            />
          </g>
        )}

        {project.visualTheme === 'pdf' && (
          <g fill="none">
            <rect
              x="108"
              y="28"
              width="96"
              height="124"
              rx="10"
              stroke="#38BDF8"
              strokeOpacity="0.62"
              fill="rgba(56,189,248,0.09)"
            />
            <path d="M174 28 V58 H204" stroke="#38BDF8" strokeOpacity="0.62" />
            <line
              x1="126"
              y1="74"
              x2="186"
              y2="74"
              stroke="#FFFFFF"
              strokeOpacity="0.62"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <line
              x1="126"
              y1="92"
              x2="186"
              y2="92"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="126"
              y1="108"
              x2="168"
              y2="108"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <rect
              x="126"
              y="122"
              width="44"
              height="16"
              rx="4"
              fill="#38BDF8"
              fillOpacity="0.28"
              stroke="#38BDF8"
              strokeOpacity="0.7"
            />
            <text
              x="148"
              y="133.5"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="8.5"
              fontFamily="ui-monospace, monospace"
              fontWeight="700"
            >
              PDF
            </text>
          </g>
        )}

        {project.visualTheme === 'student' && (
          <g fill="none">
            <rect
              x="66"
              y="34"
              width="188"
              height="112"
              rx="12"
              stroke="#818CF8"
              strokeOpacity="0.45"
              fill="rgba(40,6,6,0.78)"
            />
            <rect
              x="84"
              y="54"
              width="152"
              height="18"
              rx="4"
              fill="#818CF8"
              fillOpacity="0.18"
              stroke="#818CF8"
              strokeOpacity="0.4"
            />
            <rect
              x="84"
              y="82"
              width="152"
              height="14"
              rx="4"
              fill="rgba(255,255,255,0.05)"
              stroke="rgba(255,255,255,0.1)"
            />
            <rect
              x="84"
              y="104"
              width="152"
              height="14"
              rx="4"
              fill="rgba(255,255,255,0.05)"
              stroke="rgba(255,255,255,0.1)"
            />
            <rect x="84" y="126" width="112" height="10" rx="3" fill="rgba(255,179,0,0.2)" />
            <circle cx="96" cy="63" r="3" fill="#FFFFFF" />
            <line
              x1="108"
              y1="63"
              x2="176"
              y2="63"
              stroke="#FFFFFF"
              strokeOpacity="0.65"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>
        )}
      </svg>

      {/* Bottom corner abstract label */}
      <span className="absolute right-3.5 bottom-3 z-10 rounded-full border border-white/10 bg-[#070203]/75 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#D8C7C5] backdrop-blur-sm">
        Concept Visual
      </span>
    </div>
  );
}
