import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Braces,
  Code2,
  Cpu,
  Database,
  FileText,
  GitBranch,
  Github,
  Linkedin,
  Terminal,
} from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";

interface HeroSectionProps {
  onOpenResume: () => void;
}

const EASE_CURVE = [0.22, 1, 0.36, 1] as const;

const TECH_ORBIT_NODES = [
  { label: "CODE", Icon: Code2, position: "left-1/2 top-0 -translate-x-1/2" },
  { label: "AI", Icon: Cpu, position: "right-[7%] top-[18%]" },
  { label: "DATA", Icon: Database, position: "right-0 top-1/2 -translate-y-1/2" },
  { label: "GIT", Icon: GitBranch, position: "right-[7%] bottom-[18%]" },
  { label: "DEV", Icon: Terminal, position: "left-1/2 bottom-0 -translate-x-1/2" },
  { label: "BUILD", Icon: Braces, position: "left-[7%] top-1/2 -translate-y-1/2" },
];

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const { identity, social } = portfolioConfig;
  const { prefersReducedMotion } = useDeviceCapabilities();

  const [roleIndex, setRoleIndex] = useState(0);
  const [portraitActivated, setPortraitActivated] = useState(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % identity.roles.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, [identity.roles.length]);

  const enterTransition = (delay: number) =>
    prefersReducedMotion
      ? { duration: 0.2 }
      : { duration: 0.65, delay, ease: EASE_CURVE };

  return (
    <section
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

          {/* Interactive tech orbit around the portrait */}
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
            <div className="relative flex h-[390px] w-full items-center justify-center sm:h-[480px] lg:h-[520px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-64 w-64 rounded-full bg-lime-400/10 blur-[90px]"
              />

              <motion.div
                aria-hidden="true"
                data-tech-orbit="tracks"
                animate={{ rotate: prefersReducedMotion ? 0 : 360 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : {
                        duration: portraitActivated ? 9 : 30,
                        repeat: Infinity,
                        ease: "linear",
                      }
                }
                className="pointer-events-none absolute h-[min(92vw,430px)] w-[min(92vw,430px)] drop-shadow-[0_0_8px_rgba(163,230,53,0.24)]"
              >
                <svg
                  viewBox="0 0 430 430"
                  className="absolute inset-0 h-full w-full overflow-visible"
                  fill="none"
                >
                  <ellipse
                    cx="215"
                    cy="215"
                    rx="202"
                    ry="151"
                    stroke="#a3e635"
                    strokeOpacity={portraitActivated ? "0.8" : "0.48"}
                    strokeWidth="1.2"
                    strokeDasharray="3 7"
                    transform="rotate(-28 215 215)"
                  />
                  <ellipse
                    cx="215"
                    cy="215"
                    rx="153"
                    ry="202"
                    stroke="#d9f99d"
                    strokeOpacity={portraitActivated ? "0.62" : "0.3"}
                    strokeWidth="1"
                    strokeDasharray="1 9"
                    transform="rotate(31 215 215)"
                  />
                  <path
                    d="M35 215h54l16-16h42m196 0h-42l-16 16h-42M215 35v39l16 16v42m0 196v-42l-16-16v-42"
                    stroke="#a3e635"
                    strokeOpacity={portraitActivated ? "0.72" : "0.38"}
                    strokeWidth="1"
                  />
                  <circle cx="105" cy="199" r="3" fill="#d9f99d" />
                  <circle cx="325" cy="231" r="3" fill="#d9f99d" />
                  <circle cx="231" cy="90" r="2.5" fill="#a3e635" />
                  <circle cx="199" cy="340" r="2.5" fill="#a3e635" />
                </svg>
              </motion.div>

              <motion.div
                aria-hidden="true"
                data-tech-orbit="nodes"
                animate={{ rotate: prefersReducedMotion ? 0 : -360 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : {
                        duration: portraitActivated ? 12 : 38,
                        repeat: Infinity,
                        ease: "linear",
                      }
                }
                className="pointer-events-none absolute h-[min(92vw,430px)] w-[min(92vw,430px)]"
              >
                {TECH_ORBIT_NODES.map(({ label, Icon, position }) => (
                  <motion.div
                    key={label}
                    aria-hidden="true"
                    animate={{ rotate: prefersReducedMotion ? 0 : 360 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : {
                            duration: portraitActivated ? 12 : 38,
                            repeat: Infinity,
                            ease: "linear",
                          }
                    }
                    className={`absolute ${position}`}
                  >
                    <motion.div
                      animate={
                        portraitActivated && !prefersReducedMotion
                          ? {
                              borderColor: [
                                "rgba(163,230,53,0.3)",
                                "rgba(217,249,157,0.9)",
                                "rgba(163,230,53,0.3)",
                              ],
                              boxShadow: [
                                "0 0 0 rgba(163,230,53,0)",
                                "0 0 18px rgba(163,230,53,0.35)",
                                "0 0 0 rgba(163,230,53,0)",
                              ],
                            }
                          : { borderColor: "rgba(163,230,53,0.3)" }
                      }
                      transition={
                        portraitActivated && !prefersReducedMotion
                          ? { duration: 1.8, repeat: Infinity }
                          : { duration: 0.3 }
                      }
                      className="flex items-center gap-1.5 rounded-full border bg-[#08100c]/90 px-2 py-1 text-lime-200 shadow-lg backdrop-blur-md sm:gap-2 sm:px-2.5 sm:py-1.5"
                    >
                      <Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                      <span className="font-mono text-[8px] tracking-[0.14em] sm:text-[9px]">
                        {label}
                      </span>
                    </motion.div>
                  </motion.div>
                ))}
              </motion.div>

              <div className="relative z-10 w-[min(76vw,340px)] sm:w-[min(64vw,360px)]">
                <motion.div
                  aria-hidden="true"
                  animate={
                    portraitActivated
                      ? { rotate: -11, scale: 1.06, opacity: 0.9 }
                      : { rotate: 3, scale: 1, opacity: 0.5 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.55,
                    ease: EASE_CURVE,
                  }}
                  className="pointer-events-none absolute -inset-4 rounded-[2rem] border border-lime-300/35"
                />

                <motion.button
                  type="button"
                  aria-pressed={portraitActivated}
                  aria-label={
                    portraitActivated
                      ? "Turn off creative portrait effect"
                      : "Activate creative portrait effect"
                  }
                  data-cursor="interactive"
                  onClick={() =>
                    setPortraitActivated((activated) => !activated)
                  }
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.025 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  animate={
                    portraitActivated
                      ? { y: -6, rotate: -1.2, scale: 1.025 }
                      : { y: 0, rotate: 0, scale: 1 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.45,
                    ease: EASE_CURVE,
                  }}
                  className="relative block aspect-[3/4] w-full overflow-visible rounded-[1.6rem] bg-transparent p-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300 focus-visible:ring-offset-4 focus-visible:ring-offset-[#050807]"
                >
                  <motion.img
                    src="/images/pratik-samanta-cutout.png"
                    alt="Portrait of Pratik Samanta"
                    animate={
                      portraitActivated
                        ? { scale: 1.055, filter: "drop-shadow(0 0 28px rgba(163,230,53,0.45))" }
                        : { scale: 1, filter: "drop-shadow(0 0 16px rgba(163,230,53,0.18))" }
                    }
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.45,
                      ease: EASE_CURVE,
                    }}
                    className="pointer-events-none h-full w-full object-contain object-bottom"
                    loading="eager"
                    decoding="async"
                  />

                  <AnimatePresence>
                    {portraitActivated && !prefersReducedMotion && (
                      <motion.div
                        key="portrait-pulse"
                        aria-hidden="true"
                        initial={{ opacity: 0.8, scale: 0.84 }}
                        animate={{ opacity: 0, scale: 1.48, rotate: 18 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.95, ease: "easeOut" }}
                        className="pointer-events-none absolute inset-0 rounded-[1.6rem] border border-lime-200/80"
                      />
                    )}
                  </AnimatePresence>

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050807]/85 via-[#050807]/25 to-transparent"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-2 top-3 flex items-center justify-between gap-2 sm:inset-x-4 sm:top-4"
                  >
                    <span className="rounded-md border border-white/15 bg-[#050807]/65 px-2 py-1 font-mono text-[9px] tracking-[0.16em] text-zinc-200 backdrop-blur-md">
                      PROFILE // 001
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-lime-300/30 bg-[#050807]/70 px-2 py-1 font-mono text-[9px] tracking-wider text-lime-200 backdrop-blur-md">
                      <motion.span
                        animate={
                          portraitActivated
                            ? { scale: [1, 1.7, 1], opacity: [1, 0.65, 1] }
                            : { scale: 1, opacity: 1 }
                        }
                        transition={
                          portraitActivated && !prefersReducedMotion
                            ? { duration: 0.8, repeat: Infinity }
                            : { duration: 0 }
                        }
                        className="h-1.5 w-1.5 rounded-full bg-lime-300 shadow-[0_0_8px_rgba(163,230,53,0.9)]"
                      />
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                          key={portraitActivated ? "creative" : "available"}
                          initial={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, y: 5 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, y: -5 }
                          }
                          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                        >
                          {portraitActivated ? "CREATIVE MODE" : "AVAILABLE"}
                        </motion.span>
                      </AnimatePresence>
                    </span>
                  </div>

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-5 bottom-5"
                  >
                    <p className="font-mono text-[9px] tracking-[0.22em] text-lime-300">
                      SOFTWARE / AI / SYSTEMS
                    </p>
                    <p className="mt-1 text-xl font-semibold tracking-tight text-white">
                      Pratik Samanta
                    </p>
                    <p className="mt-3 font-mono text-[9px] tracking-wider text-zinc-300">
                      {portraitActivated
                        ? "INTERACTION // ENGAGED"
                        : "CLICK TO INITIALIZE"}
                    </p>
                  </div>
                </motion.button>
              </div>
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
