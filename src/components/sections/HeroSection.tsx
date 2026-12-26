import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  FileText,
  Github,
  Linkedin,
} from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import {
  DigitalSphereScene,
  MobileWireframeCore,
} from "@/components/three/DigitalSphereScene";

interface HeroSectionProps {
  onOpenResume: () => void;
}

const EASE_CURVE = [0.22, 1, 0.36, 1] as const;

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const { identity, social } = portfolioConfig;
  const { isMounted, isMobile, prefersReducedMotion, supportsWebGL } =
    useDeviceCapabilities();

  const [roleIndex, setRoleIndex] = useState(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { margin: "120px" });

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % identity.roles.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, [identity.roles.length]);

  useEffect(() => {
    if (isMobile || prefersReducedMotion) {
      pointerRef.current = { x: 0, y: 0 };
      return;
    }

    const handlePointerMove = (e: MouseEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    window.addEventListener("mousemove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("mousemove", handlePointerMove);
  }, [isMobile, prefersReducedMotion]);

  const use3D = isMounted && !isMobile && supportsWebGL;
  const enterTransition = (delay: number) =>
    prefersReducedMotion
      ? { duration: 0.2 }
      : { duration: 0.65, delay, ease: EASE_CURVE };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-between pt-28 pb-10 overflow-hidden bg-obsidian bg-hero-grid"
    >
      {/* Subtle neon-lime atmospheric lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 72% 44%, rgba(163, 230, 53, 0.085), transparent 44%), radial-gradient(circle at 18% 76%, rgba(132, 204, 22, 0.045), transparent 40%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,#050807_100%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Typography Column */}
          <div className="lg:col-span-7 space-y-6">
            <motion.p
              initial={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={enterTransition(0.05)}
              className="font-mono text-xs tracking-[0.22em] text-lime-300"
            >
              {identity.statusLabel}
            </motion.p>

            <motion.h1
              initial={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={enterTransition(0.12)}
              className="text-5xl sm:text-7xl lg:text-[5rem] xl:text-[6rem] font-extrabold tracking-[-0.035em] leading-[0.95] text-white"
            >
              I BUILD
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-lime-200 to-lime-400">
                WHAT&apos;S NEXT.
              </span>
            </motion.h1>

            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={enterTransition(0.2)}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <span className="font-mono text-xs text-zinc-500">Role</span>
              <span className="text-zinc-700" aria-hidden="true">
                ·
              </span>
              <div className="h-7 overflow-hidden flex items-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={identity.roles[roleIndex]}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { y: 14, opacity: 0 }
                    }
                    animate={{ y: 0, opacity: 1 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { y: -14, opacity: 0 }
                    }
                    transition={{ duration: 0.25, ease: EASE_CURVE }}
                    className="font-mono text-sm sm:text-base font-medium text-lime-300"
                  >
                    {identity.roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={enterTransition(0.28)}
              className="space-y-2.5 max-w-xl"
            >
              <p className="text-base sm:text-lg font-medium text-zinc-200">
                {identity.subheading}
              </p>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                {identity.intro}
              </p>
            </motion.div>

            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={enterTransition(0.35)}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <a
                href="#projects"
                data-cursor="interactive"
                className="group inline-flex items-center gap-2 rounded-xl bg-lime-400 hover:bg-lime-300 text-obsidian font-semibold px-6 py-3 text-sm transition-colors whitespace-nowrap shrink-0"
              >
                Explore Projects
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                data-cursor="interactive"
                className="inline-flex items-center gap-2 rounded-xl border border-lime-400/30 bg-surface hover:bg-lime-400/10 hover:border-lime-300/50 text-lime-200 font-mono text-sm px-5 py-3 transition-colors whitespace-nowrap shrink-0"
              >
                <FileText className="h-4 w-4" />
                Resume
              </button>

              <div className="flex items-center gap-2 sm:ml-1">
                <a
                  href={social.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  data-cursor="interactive"
                  className="h-11 w-11 rounded-xl border border-zinc-800 bg-surface hover:border-lime-400/40 hover:text-lime-300 flex items-center justify-center text-zinc-400 transition-colors"
                >
                  <Github className="h-4 w-4" />
                </a>
                {social.linkedinUrl && (
                  <a
                    href={social.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn Profile"
                    data-cursor="interactive"
                    className="h-11 w-11 rounded-xl border border-zinc-800 bg-surface hover:border-lime-400/40 hover:text-lime-300 flex items-center justify-center text-zinc-400 transition-colors"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                )}
              </div>
            </motion.div>
          </div>

          {/* 3D Floating Wireframe Energy Core */}
          <motion.div
            data-cursor="core"
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.94 }
            }
            animate={{ opacity: 1, scale: 1 }}
            transition={enterTransition(0.2)}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            <div className="w-full relative">
              {use3D ? (
                <DigitalSphereScene
                  pointerRef={pointerRef}
                  reducedMotion={prefersReducedMotion}
                  isInView={isInView}
                />
              ) : (
                <MobileWireframeCore reducedMotion={prefersReducedMotion} />
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#terminal"
        data-cursor="interactive"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={enterTransition(0.5)}
        className="relative z-10 mt-8 mx-auto inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-zinc-500 hover:text-lime-300 transition-colors"
      >
        <span>Scroll</span>
        <ArrowDown
          className={`h-3.5 w-3.5 text-lime-400 ${
            prefersReducedMotion ? "" : "animate-bounce"
          }`}
        />
      </motion.a>
    </section>
  );
}
