import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectCardProps {
  project: ProjectItem;
  onInspect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onInspect }: ProjectCardProps) {
  return (
    <article
      data-stagger-item
      className="group glass-card hover-sheen flex h-full flex-col overflow-hidden rounded-[1.75rem]"
    >
      {/* Visual preview area */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/8">
        <ProjectArtwork project={project} />

        <div className="absolute top-3.5 left-3.5 right-3.5 z-10 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#070203]/78 px-3 py-1 text-[11px] font-medium text-[#E4E4E7] backdrop-blur-md">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: project.accent }}
              aria-hidden="true"
            />
            {project.category}
          </span>

          {project.liveUrl && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-medium text-emerald-200 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" aria-hidden="true" />
              Live
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D8C7C5]">
          {project.shortTag}
        </p>

        <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-[#FFFFFF] sm:text-[1.35rem]">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-[#D8C7C5]">{project.description}</p>

        {/* Tech tags */}
        <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-[#D4D4D8]"
            >
              {tech}
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4 sm:pt-5">
          <button
            type="button"
            onClick={() => onInspect(project)}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:text-[#FFB300]"
          >
            <span>View Details</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-[#E4E4E7] transition-colors hover:border-[#FF7A00]/50 hover:text-white sm:h-10 sm:w-10"
              >
                <Github className="h-4 w-4" />
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open live site for ${project.title}`}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-white/14 bg-white/[0.05] px-3.5 py-2 text-xs font-medium text-[#FFFFFF] transition-all hover:border-[#FFB300]/55 hover:bg-white/[0.1] sm:min-h-[36px] sm:py-1.5"
              >
                <span>Live Demo</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#FFB300]" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
