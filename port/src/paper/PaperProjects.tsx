import { useState } from "react";
import { ExternalLink, Github, Info, Smartphone } from "lucide-react";
import PaperProjectModal from "./PaperProjectModal";
import type { Project } from "../components/ProjectModal";
import { projects as baseProjects } from "../data/projects";
import type { MouseEvent as ReactMouseEvent } from "react";
import { Tape, type TapeVariant } from "./Tape";
import { StickyNote } from "./StickyNote";

export function PaperProjects() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const handleCardClick = (
    event: ReactMouseEvent<HTMLDivElement>,
    project: Project,
  ) => {
    if ((event.target as HTMLElement).closest("a, button")) return;
    if (window.getSelection()?.toString()) return;
    setActiveProject(project);
  };

  const paperStyles: Record<
    string,
    { tapeVariant: TapeVariant; rotation: number; tapeAngle: number }
  > = {
    Pick: { tapeVariant: "yellow", rotation: -1.2, tapeAngle: 2 },
    Kredo: { tapeVariant: "charcoal", rotation: 1.1, tapeAngle: -1.8 },
    EventDek: { tapeVariant: "mint", rotation: 1, tapeAngle: -1.5 },
    JOH: { tapeVariant: "mint", rotation: -1.1, tapeAngle: 1.5 },
    "MiFi Desk": { tapeVariant: "charcoal", rotation: 1.2, tapeAngle: -1.8 },
    DCraftHouse: { tapeVariant: "pink", rotation: -0.8, tapeAngle: 1.5 },
    Ignite: { tapeVariant: "clear", rotation: 1.4, tapeAngle: -2 },
    Crossfade: { tapeVariant: "pink", rotation: -1, tapeAngle: 1.8 },
  };

  const projects = baseProjects.map((project) => ({
    ...project,
    ...(paperStyles[project.title] ?? {
      tapeVariant: "yellow" as TapeVariant,
      rotation: 0,
      tapeAngle: 0,
    }),
  }));

  return (
    <section
      id="projects"
      className="py-20 md:py-28 border-b border-stone-200/90 relative"
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16 max-w-7xl mx-auto">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100/70 border border-emerald-300/60 text-emerald-800 text-xs font-semibold mb-3">
              <span>Selected Work</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-900 tracking-tight">
              Featured Projects
            </h2>
            <p className="text-stone-600 text-sm sm:text-base mt-2">
              Cross-platform mobile apps, offline AI engines, and developer tooling.
            </p>
          </div>

          <div className="shrink-0">
            <StickyNote
              color="pink"
              rotation={-1.5}
              tapeVariant="pink"
              tapeAngle={2}
              tapeWidth="w-20"
              className="py-2.5 px-4 shadow-sm"
            >
              <span className="text-sm font-bold text-rose-950">
                tap card for case study 📖
              </span>
            </StickyNote>
          </div>
        </div>

        {/* Project Cards Grid - 3 per row on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <div
              key={index}
              style={{ transform: `rotate(${project.rotation}deg)` }}
              className="group relative flex flex-col justify-between bg-white border border-stone-200/90 rounded-2xl overflow-hidden paper-shadow hover-wobble desk-tilt cursor-pointer transition-all duration-300"
              onClick={(event) => handleCardClick(event, project)}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Top Washi Tape */}
              <Tape
                variant={project.tapeVariant}
                angle={project.tapeAngle}
                width="w-28"
                position="top-center"
              />

              <div>
                {/* Photo Snapshot Container */}
                <div className="relative overflow-hidden h-44 sm:h-48 bg-stone-100 border-b border-stone-200/80">
                  <img
                    src={project.image}
                    alt={`Screenshot of ${project.title}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                  />

                  {/* Hover Overlay with Source Code link */}
                  <div
                    className={`absolute inset-0 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center gap-3 transition-opacity duration-200 ${
                      hoveredIndex === index
                        ? "opacity-100"
                        : "opacity-0 pointer-events-none"
                    }`}
                  >
                    {project.githubLink.includes("github.com") ? (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-white text-stone-900 rounded-full text-xs font-semibold shadow-md hover:bg-stone-100 transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Github size={14} />
                        Source Code
                      </a>
                    ) : project.liveLink ? (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-white text-stone-900 rounded-full text-xs font-semibold shadow-md hover:bg-stone-100 transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLink size={14} />
                        Live Platform
                      </a>
                    ) : null}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6">
                  {/* Category with Highlighter swash */}
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100/70 px-2 py-0.5 rounded-md">
                      {project.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      aria-label={`Read case study for ${project.title}`}
                      className="rounded-full p-1.5 text-stone-400 hover:text-stone-800 hover:bg-stone-100 transition-colors"
                    >
                      <Info className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold mb-2 text-stone-900 tracking-tight group-hover:text-emerald-700 transition-colors">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-stone-600 text-xs sm:text-[13px] leading-relaxed mb-4">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Card Footer: Tech Tags & Direct Links */}
              <div className="p-5 sm:p-6 pt-0 mt-auto">
                <div className="flex flex-wrap gap-1.5 mb-4 pt-4 border-t border-stone-100">
                  {project.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 text-[11px] font-mono rounded-md bg-stone-100 text-stone-700 border border-stone-200/60"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Direct Action Links */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {project.storeLinks ? (
                      project.storeLinks.map((store, sIdx) => (
                        <a
                          key={sIdx}
                          href={store.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-900 hover:text-emerald-700 transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Smartphone size={13} className="text-emerald-600" />
                          {store.label}
                          <ExternalLink size={12} />
                        </a>
                      ))
                    ) : project.liveLink ? (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-900 hover:text-emerald-700 transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Live Demo <ExternalLink size={13} />
                      </a>
                    ) : project.githubLink ? (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-900 hover:text-emerald-700 transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Source Code <ExternalLink size={13} />
                      </a>
                    ) : null}
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1"
                  >
                    <span>Read Study</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      {activeProject && (
        <PaperProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </section>
  );
}

export default PaperProjects;

