import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { portfolioConfig } from "@/config/portfolio";
import { ProjectFilter } from "@/types/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectCard } from "@/components/projects/ProjectCard";

type FilterOption = "All" | ProjectFilter;

const FILTERS: FilterOption[] = [
  "All",
  "AI & ML",
  "Full Stack",
  "Blockchain",
];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const filteredProjects =
    activeFilter === "All"
      ? portfolioConfig.projects
      : portfolioConfig.projects.filter((project) =>
          project.filters.includes(activeFilter)
        );

  return (
    <section
      id="projects"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-section-grid border-t border-zinc-800/80"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeader
            eyebrow="Featured Projects"
            title="THINGS I'VE BUILT."
            subtitle="Experiments, ideas and solutions turned into working products."
          />

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-surface border border-zinc-800/90 lg:mb-10 w-fit"
          >
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter)}
                  data-cursor="interactive"
                  className={`px-3.5 py-1.5 rounded-lg font-mono text-xs transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? "bg-lime-400 text-obsidian font-semibold"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
