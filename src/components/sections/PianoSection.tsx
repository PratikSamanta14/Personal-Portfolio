import { motion } from "framer-motion";
import { ArrowUpRight, Music2 } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";

const WAVEFORM_BARS = [
  10, 18, 26, 14, 32, 20, 12, 28, 36, 16, 24, 12, 30, 20, 38, 16, 26, 12, 22,
  34, 18, 28, 14, 22,
];

export function PianoSection() {
  const { prefersReducedMotion } = useDeviceCapabilities();

  return (
    <section
      id="piano"
      aria-labelledby="piano-heading"
      className="relative isolate overflow-hidden border-t border-white/[0.06] bg-gradient-to-b from-[#050807] via-[#0b0914] to-[#050807] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[58rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.13),transparent_65%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-emerald-950/10 to-transparent"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-14 max-w-2xl text-center sm:mb-16"
        >
          <p className="mb-4 font-mono text-xs tracking-[0.22em] text-violet-200/75">
            OFF THE CLOCK · ON THE KEYS
          </p>
          <h2
            id="piano-heading"
            className="font-serif text-4xl font-semibold tracking-tight text-stone-50 sm:text-5xl md:text-6xl"
          >
            Piano Sessions.
          </h2>
          <p className="mt-4 font-serif text-lg italic text-stone-300 sm:text-xl">
            A few familiar melodies, played in my own key.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {portfolioConfig.pianoCovers.map((cover, index) => (
            <motion.a
              key={cover.url}
              href={cover.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Watch my piano cover of ${cover.title} on Instagram (opens in a new tab)`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.45,
                delay: index * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative isolate overflow-hidden rounded-2xl border border-violet-200/15 bg-gradient-to-br from-[#11101c] via-[#0c0d16] to-[#080d11] p-6 transition-colors duration-300 hover:border-violet-200/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 sm:p-7"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-16 -z-10 h-48 w-48 rounded-full bg-violet-500/10 blur-3xl transition-colors duration-500 group-hover:bg-fuchsia-400/15"
              />

              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[10px] tracking-[0.18em] text-violet-200/70">
                  {String(index + 1).padStart(2, "0")} / PIANO COVER
                </span>
                <ArrowUpRight className="h-4 w-4 text-stone-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-200" />
              </div>

              <div className="mt-8 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.16em] text-stone-500">
                    A MELODY FOR
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium leading-tight text-stone-100 transition-colors group-hover:text-violet-100 sm:text-3xl">
                    {cover.title}
                  </h3>
                </div>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-violet-200/20 bg-violet-300/[0.08] text-violet-100 shadow-[0_0_28px_rgba(167,139,250,0.08)] transition-all duration-300 group-hover:scale-105 group-hover:border-violet-200/40 group-hover:bg-violet-300/[0.14]">
                  <Music2 className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>

              <div
                aria-hidden="true"
                className="mt-8 flex h-10 items-end justify-center gap-[3px] overflow-hidden"
              >
                {WAVEFORM_BARS.map((height, barIndex) => (
                  <motion.span
                    key={barIndex}
                    animate={{
                      scaleY: prefersReducedMotion
                        ? 1
                        : [0.35, 0.8, 0.5, 1, 0.35],
                      opacity: prefersReducedMotion
                        ? 0.45
                        : [0.35, 0.75, 0.5, 0.9, 0.35],
                    }}
                    transition={{
                      duration: 1.25 + (barIndex % 5) * 0.16,
                      delay: barIndex * 0.035,
                      repeat: prefersReducedMotion ? 0 : Infinity,
                      ease: "easeInOut",
                    }}
                    style={{
                      height,
                      transformOrigin: "bottom",
                    }}
                    className="w-[3px] shrink-0 rounded-full bg-gradient-to-t from-violet-400/35 via-violet-300/80 to-fuchsia-200"
                  />
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
                <span className="font-mono text-[10px] tracking-[0.14em] text-stone-400 transition-colors group-hover:text-stone-200">
                  LISTEN ON INSTAGRAM
                </span>
                <span className="h-px flex-1 bg-gradient-to-r from-violet-200/20 to-transparent" />
                <Music2 className="h-3.5 w-3.5 text-violet-200/70" aria-hidden="true" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
