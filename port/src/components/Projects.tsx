import { useState } from "react";
import { ExternalLink, Github, Info, Smartphone } from "lucide-react";
import ProjectModal, { type Project } from "./ProjectModal";
import { projects } from "../data/projects";
import type { MouseEvent as ReactMouseEvent } from "react";

export function Projects() {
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

  return (
    <section
      id="projects"
      className="py-20 bg-gray-50/50 dark:bg-gray-900 border-b border-gray-200/80 dark:border-gray-800 shadow-sm"
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-14">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-3">
            Featured Projects
          </h2>
          <div className="h-1.5 w-24 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full"></div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            return (
              <div
                key={index}
                className="group flex cursor-pointer flex-col justify-between
                  bg-white/70 dark:bg-gray-800/40 
                  backdrop-blur-md 
                  border border-gray-200/80 dark:border-gray-700/50 
                  rounded-2xl overflow-hidden 
                  transition-all duration-300 
                  hover:border-emerald-500/50 hover:shadow-xl hover:shadow-emerald-950/5 dark:hover:shadow-emerald-500/5 hover:-translate-y-1"
                onClick={(event) => handleCardClick(event, project)}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div>
                  {/* Image Preview with Glass Overlay */}
                  <div className="relative overflow-hidden h-44 shrink-0 bg-gray-100 dark:bg-gray-900">
                    <img
                      src={project.image}
                      alt={`Screenshot of ${project.title}`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <div
                      className={`absolute inset-0 bg-gray-950/70 backdrop-blur-xs flex items-center justify-center gap-3 transition-opacity duration-300 ${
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
                          className="flex items-center gap-2 px-4 py-2 bg-white/10 dark:bg-gray-900/80 border border-white/20 text-white rounded-lg text-xs font-semibold hover:border-emerald-500 transition-colors backdrop-blur-md"
                        >
                          <Github size={15} />
                          Source Code
                        </a>
                      ) : project.liveLink ? (
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 bg-white/10 dark:bg-gray-900/80 border border-white/20 text-white rounded-lg text-xs font-semibold hover:border-emerald-500 transition-colors backdrop-blur-md"
                        >
                          <ExternalLink size={15} />
                          Visit Platform
                        </a>
                      ) : null}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                        {project.category}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        aria-label={`Read the case study for ${project.title}`}
                        title="Case study"
                        className="-mr-2 rounded-full p-1.5 text-gray-400 transition-colors hover:bg-emerald-500/10 hover:text-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-gray-500 dark:hover:text-emerald-400"
                      >
                        <Info className="w-4 h-4" />
                      </button>
                    </div>

                    <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white group-hover:text-emerald-500 transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-6">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Footer Badges & Action */}
                <div className="p-6 pt-0 mt-auto">
                  <div className="flex flex-wrap gap-1.5 mb-5 border-t border-gray-200/60 dark:border-gray-700/40 pt-4">
                    {project.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 text-xs font-medium rounded-md bg-gray-100 dark:bg-gray-900/80 text-gray-700 dark:text-gray-300 border border-gray-200/80 dark:border-gray-700/50"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Dynamic Action Links */}
                  <div className="flex items-center gap-4">
                    {project.storeLinks ? (
                      project.storeLinks.map((store, sIdx) => (
                        <a
                          key={sIdx}
                          href={store.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-900 dark:text-white hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors"
                        >
                          <Smartphone size={13} className="text-emerald-500" />
                          {store.label}
                          <ExternalLink size={13} />
                        </a>
                      ))
                    ) : project.liveLink ? (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-900 dark:text-white hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors"
                      >
                        View Project <ExternalLink size={14} />
                      </a>
                    ) : project.githubLink ? (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-900 dark:text-white hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors"
                      >
                        Source Code <ExternalLink size={14} />
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {activeProject && (
        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </section>
  );
}
