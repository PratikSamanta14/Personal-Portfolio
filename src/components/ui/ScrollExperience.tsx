import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";

const SECTIONS = [
  { id: "home", label: "HOME" },
  { id: "terminal", label: "TERMINAL" },
  { id: "about", label: "ABOUT" },
  { id: "skills", label: "SKILLS" },
  { id: "projects", label: "PROJECTS" },
  { id: "github", label: "GITHUB" },
  { id: "experience", label: "EXPERIENCE" },
  { id: "achievements", label: "AWARDS" },
  { id: "beyond-logic", label: "BEYOND LOGIC" },
  { id: "piano", label: "PIANO" },
  { id: "contact", label: "CONTACT" },
];

export function ScrollExperience() {
  const [activeSection, setActiveSection] = useState("home");
  const [pulseSection, setPulseSection] = useState<string | null>(null);
  const previousSection = useRef<string | null>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("#main-content > section[id]")
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const section = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            section.classList.add("scroll-scanning");
            setActiveSection(section.id);
            if (
              previousSection.current &&
              previousSection.current !== section.id &&
              !window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ) {
              setPulseSection(section.id);
            }
            previousSection.current = section.id;
          } else {
            section.classList.remove("scroll-scanning");
          }
        }
      },
      { rootMargin: "-24% 0px -24% 0px" }
    );

    sections.forEach((section) => {
      section.classList.add("scroll-scene");
      observer.observe(section);
    });

    return () => {
      observer.disconnect();
      sections.forEach((section) => {
        section.classList.remove("scroll-scene", "scroll-scanning");
      });
    };
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {pulseSection && (
          <motion.div
            key={pulseSection}
            aria-hidden="true"
            data-section-pulse={pulseSection}
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-none fixed inset-0 z-[80] overflow-hidden"
          >
            <motion.div
              initial={{ opacity: 0.3, scale: 0.35 }}
              animate={{ opacity: 0, scale: 1.55 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-1/2 top-1/2 h-[min(78vw,720px)] w-[min(78vw,720px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(163,230,53,0.13)_0%,rgba(163,230,53,0.045)_38%,transparent_70%)]"
            />

            <motion.div
              initial={{ opacity: 0.7, scale: 0.68, rotate: -18 }}
              animate={{ opacity: 0, scale: 1.38, rotate: 12 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-1/2 top-1/2 h-[min(48vw,380px)] w-[min(48vw,380px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-lime-200/45 shadow-[0_0_34px_rgba(163,230,53,0.16)]"
            />

            <motion.div
              initial={{ opacity: 0.4, scale: 0.7, rotate: 30 }}
              animate={{ opacity: 0, scale: 1.2, rotate: -28 }}
              transition={{ duration: 0.72, ease: "easeOut" }}
              className="absolute left-1/2 top-1/2 h-[min(38vw,300px)] w-[min(58vw,500px)] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-dashed border-lime-200/35"
            />

            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.94 }}
              animate={{
                opacity: [0, 1, 1, 0],
                y: [8, 0, 0, -5],
                scale: [0.94, 1, 1, 0.98],
              }}
              transition={{
                duration: 0.9,
                times: [0, 0.18, 0.72, 1],
                ease: "easeOut",
              }}
              onAnimationComplete={() =>
                setPulseSection((current) =>
                  current === pulseSection ? null : current
                )
              }
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap border border-lime-300/35 bg-[#050807]/75 px-4 py-2.5 text-center shadow-[0_0_30px_rgba(163,230,53,0.14)] backdrop-blur-md"
            >
              <p className="font-mono text-[9px] tracking-[0.24em] text-lime-300">
                SIGNAL // {String(SECTIONS.findIndex(({ id }) => id === pulseSection) + 1).padStart(2, "0")}
              </p>
              <p className="mt-1 font-mono text-sm font-semibold tracking-[0.16em] text-white">
                {SECTIONS.find(({ id }) => id === pulseSection)?.label}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-px origin-left bg-gradient-to-r from-lime-300 via-emerald-300 to-lime-300 shadow-[0_0_12px_rgba(163,230,53,0.8)]"
        style={{ scaleX: progress }}
      />

      <nav
        aria-label="Scroll progress"
        className="fixed right-3 top-1/2 z-[40] hidden -translate-y-1/2 lg:block"
      >
        <div
          aria-hidden="true"
          className="absolute bottom-3 left-3 top-3 w-px bg-white/10"
        />
        <motion.div
          aria-hidden="true"
          className="absolute left-3 top-3 h-[calc(100%-1.5rem)] w-px origin-top bg-gradient-to-b from-lime-300 via-emerald-400 to-lime-300 shadow-[0_0_8px_rgba(163,230,53,0.65)]"
          style={{ scaleY: progress }}
        />

        <ol className="relative flex flex-col gap-1.5">
          {SECTIONS.map((section, index) => {
            const isActive = activeSection === section.id;
            return (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  aria-label={`Go to ${section.label.toLowerCase()} section`}
                  aria-current={isActive ? "location" : undefined}
                  className="group relative flex h-6 w-6 items-center justify-center"
                >
                  <motion.span
                    animate={{
                      width: isActive ? 10 : 4,
                      height: isActive ? 10 : 4,
                      opacity: isActive ? 1 : 0.45,
                      boxShadow: isActive
                        ? "0 0 12px rgba(163,230,53,0.9)"
                        : "0 0 0 rgba(163,230,53,0)",
                    }}
                    className="relative z-10 rounded-sm bg-lime-300"
                    transition={{ duration: 0.2 }}
                  />
                  <span
                    className={`pointer-events-none absolute right-full mr-2 whitespace-nowrap rounded border border-lime-300/20 bg-[#050807]/90 px-2 py-1 font-mono text-[9px] tracking-[0.14em] text-lime-200 opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100 ${
                      isActive ? "lg:opacity-100" : ""
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")} // {section.label}
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
