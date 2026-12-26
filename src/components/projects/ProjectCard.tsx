import { useState, MouseEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  BookOpen,
  ChevronDown,
  ExternalLink,
  FolderGit2,
} from "lucide-react";
import { ProjectItem } from "@/types/portfolio";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { ProjectIllustration } from "@/components/projects/ProjectIllustration";

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const [expanded, setExpanded] = useState(false);
  const { isMobile, prefersReducedMotion } = useDeviceCapabilities();

  const tiltEnabled = !isMobile && !prefersReducedMotion && !expanded;

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4.5, -4.5]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4.5, 4.5]), {
    stiffness: 220,
    damping: 22,
  });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (!tiltEnabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.article
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        tiltEnabled
          ? { rotateX, rotateY, transformPerspective: 1000 }
          : undefined
      }
      className={`group relative flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-surface p-6 transition-colors duration-300 ${project.accent.border}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${project.accent.glow}`}
      />

      <div className="relative z-10 space-y-4">
        {/* Clean unboxed category kicker */}
        <p className={`font-mono text-xs ${project.accent.label}`}>
          {project.category}
        </p>

        <ProjectIllustration
          illustrationKey={project.illustrationKey}
          title={project.title}
          screenshotUrl={project.screenshotUrl}
        />

        <div>
          <h3 className="text-xl font-bold tracking-tight text-white">
            {project.title}
          </h3>
          <p className="mt-1.5 text-sm text-zinc-400 leading-relaxed">
            {project.summary}
          </p>
        </div>

        {/* Clean unboxed technology list */}
        <p className="font-mono text-xs text-zinc-400 leading-relaxed">
          {project.stack.join(" · ")}
        </p>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, height: 0 }
              }
              animate={{ opacity: 1, height: "auto" }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, height: 0 }
              }
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-2 pt-4 border-t border-zinc-800/80 space-y-3.5 text-xs leading-relaxed">
                <div>
                  <p className={`font-mono font-semibold ${project.accent.text}`}>
                    Problem
                  </p>
                  <p className="mt-1 text-zinc-300">
                    {project.caseStudy.problem}
                  </p>
                </div>

                <div>
                  <p className={`font-mono font-semibold ${project.accent.text}`}>
                    Solution
                  </p>
                  <p className="mt-1 text-zinc-300">
                    {project.caseStudy.solution}
                  </p>
                </div>

                <div>
                  <p className={`font-mono font-semibold ${project.accent.text}`}>
                    Architecture
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-zinc-300 leading-relaxed">
                    {project.caseStudy.architecture}
                  </p>
                </div>

                <div>
                  <p className={`font-mono font-semibold ${project.accent.text}`}>
                    Contributions
                  </p>
                  <ul className="mt-1 list-disc list-inside space-y-1 text-zinc-400">
                    {project.caseStudy.contributions.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="relative z-10 mt-6 pt-4 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          data-cursor="interactive"
          className={`inline-flex items-center gap-1.5 font-mono text-xs transition-colors ${project.accent.text} hover:text-white whitespace-nowrap`}
        >
          <span>{expanded ? "Hide Case Study" : "Case Study"}</span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-200 ${
              expanded ? "rotate-180" : ""
            }`}
          />
        </button>

        <div className="flex flex-wrap items-center gap-2">
          {project.publicationUrl && (
            <a
              href={project.publicationUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="interactive"
              className="inline-flex items-center gap-1.5 rounded-lg border border-violet-400/35 bg-violet-500/10 px-3 py-1.5 font-mono text-[11px] text-violet-200 hover:bg-violet-500/20 transition-colors whitespace-nowrap"
            >
              <BookOpen className="h-3.5 w-3.5" />
              IEEE Publication
            </a>
          )}

          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="interactive"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-obsidian px-3 py-1.5 font-mono text-[11px] text-zinc-200 hover:border-lime-400/40 hover:text-lime-300 transition-colors whitespace-nowrap"
            >
              <FolderGit2 className="h-3.5 w-3.5" />
              GitHub
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="interactive"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-obsidian px-3 py-1.5 font-mono text-[11px] text-zinc-200 hover:border-lime-400/40 hover:text-lime-300 transition-colors whitespace-nowrap"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
