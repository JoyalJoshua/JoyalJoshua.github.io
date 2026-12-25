import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, ExternalLink, Github, X } from 'lucide-react';
import { ProjectArtwork } from '../components/ProjectArtwork';
import { ProjectCard } from '../components/ProjectCard';
import { SectionHeading } from '../components/SectionHeading';
import {
  projectCategories,
  projects,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects';
import { attachDialogLightDismissFallback } from '../utils/dialog';

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const detachFallback = attachDialogLightDismissFallback(dialog);
    const onClose = () => {
      dialog.returnValue = '';
      setSelectedProject(null);
    };

    dialog.addEventListener('close', onClose);
    return () => {
      detachFallback();
      dialog.removeEventListener('close', onClose);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedProject && !dialog.open) {
      dialog.showModal();
    } else if (!selectedProject && dialog.open) {
      dialog.close();
    }
  }, [selectedProject]);

  return (
    <section id="projects" className="section-spacing relative">
      <div className="section-container">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="03"
            eyebrow="Featured Projects"
            title="Things I've Built"
            description="Selected software, web, and AI projects built while exploring computer science, full-stack systems, and applied machine learning."
          />

          {/* Category filter pills */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
            data-reveal
          >
            {projectCategories.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[42px] rounded-full border px-4 py-2 text-xs font-medium transition-all sm:min-h-[38px] ${
                    isSelected
                      ? 'border-[#FF7A00]/60 bg-[#FF7A00]/20 text-white shadow-[0_6px_20px_rgba(255,122,0,0.22)]'
                      : 'border-white/10 bg-white/[0.03] text-[#D8C7C5] hover:border-white/25 hover:text-[#FFFFFF]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project cards grid: 1 col mobile -> 2 col tablet/small laptop -> 3 col desktop */}
        <div
          key={activeCategory}
          data-stagger-group
          className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onInspect={(item) => setSelectedProject(item)}
            />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <p className="mt-10 text-center text-sm text-[#D8C7C5]">
            No projects found in this category yet.
          </p>
        )}
      </div>

      {/* Native accessible modal dialog for project details */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="project-modal-title"
        className="overflow-y-auto"
      >
        {selectedProject && (
          <div className="relative">
            {/* Header artwork */}
            <div className="relative aspect-[16/8.2] w-full overflow-hidden border-b border-white/10">
              <ProjectArtwork project={selectedProject} />
              <form method="dialog" className="absolute top-3 right-3 z-20 sm:top-4 sm:right-4">
                <button
                  type="submit"
                  autoFocus
                  aria-label="Close project details"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#070203]/85 text-[#FFFFFF] backdrop-blur-md transition-colors hover:border-[#FFB300]/60 hover:bg-[#280606]"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </form>
              <div className="absolute bottom-3 left-4 z-10 flex flex-wrap items-center gap-2 sm:bottom-4 sm:left-6">
                <span className="rounded-full border border-white/15 bg-[#070203]/80 px-3 py-1 text-xs font-medium text-[#FFFFFF] backdrop-blur-md">
                  {selectedProject.category}
                </span>
                {selectedProject.statusLabel && (
                  <span className="rounded-full border border-white/15 bg-[#070203]/80 px-3 py-1 text-xs font-mono uppercase tracking-wider text-[#FFB300] backdrop-blur-md">
                    {selectedProject.statusLabel}
                  </span>
                )}
              </div>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D8C7C5]">
                {selectedProject.shortTag}
              </p>
              <h1
                id="project-modal-title"
                className="mt-2 font-display text-2xl font-bold tracking-tight text-[#FFFFFF] sm:text-3xl"
              >
                {selectedProject.title}
              </h1>

              <p className="mt-4 text-[15px] leading-relaxed text-[#D4D4D8]">
                {selectedProject.longDescription}
              </p>

              {/* Verified highlights */}
              <div className="mt-6">
                <h2 className="text-xs font-medium uppercase tracking-[0.18em] text-[#D8C7C5]">
                  Scope &amp; Highlights
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#D4D4D8]">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: selectedProject.accent }}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div className="mt-6">
                <h2 className="text-xs font-medium uppercase tracking-[0.18em] text-[#D8C7C5]">
                  Technologies
                </h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#FFFFFF]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Links footer */}
              <div className="mt-8 flex flex-col-reverse items-stretch justify-between gap-3 border-t border-white/10 pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF7A00] to-[#FF2A12] px-5 py-2.5 text-xs font-semibold text-white transition-all hover:opacity-95"
                    >
                      <span>Open Live Website</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/14 bg-white/[0.05] px-5 py-2.5 text-xs font-semibold text-[#FFFFFF] transition-colors hover:border-[#FF7A00]/50"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View Repository</span>
                    </a>
                  )}
                  {!selectedProject.liveUrl && !selectedProject.githubUrl && (
                    <span className="text-xs text-[#D8C7C5]">
                      No verified public deployment or repository URL linked yet.
                    </span>
                  )}
                </div>

                <form method="dialog">
                  <button
                    type="submit"
                    className="min-h-[44px] w-full rounded-full border border-white/14 bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#D4D4D8] transition-colors hover:border-white/30 hover:text-white sm:w-auto"
                  >
                    Close
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
