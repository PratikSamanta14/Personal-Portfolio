import { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { PoemReaderModal } from "@/components/sections/PoemReaderModal";

const AMBIENT_MOTES = [
  { id: "m1", className: "top-[16%] left-[12%] w-1 h-1", delay: 0, dur: 9 },
  { id: "m2", className: "top-[28%] right-[16%] w-1.5 h-1.5", delay: 1.4, dur: 11 },
  { id: "m3", className: "top-[54%] left-[8%] w-1 h-1", delay: 2.2, dur: 10 },
  { id: "m4", className: "bottom-[22%] right-[11%] w-1 h-1", delay: 0.7, dur: 12 },
  { id: "m5", className: "bottom-[36%] left-[42%] w-1.5 h-1.5", delay: 3.1, dur: 13 },
  { id: "m6", className: "top-[42%] right-[34%] w-1 h-1", delay: 1.9, dur: 9.5 },
];

export function BeyondLogicSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const { prefersReducedMotion } = useDeviceCapabilities();

  return (
    <section
      id="beyond-logic"
      aria-labelledby="beyond-logic-heading"
      className="relative overflow-hidden py-28 sm:py-36 border-t border-white/[0.06] bg-gradient-to-b from-[#050807] via-[#040407] to-[#040407]"
    >
      {/* Subtle warm amber celestial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[34rem] w-[52rem] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(226,184,123,0.12),transparent_65%)] blur-2xl"
      />

      {/* Ambient floating motes */}
      {!prefersReducedMotion &&
        AMBIENT_MOTES.map((mote) => (
          <motion.span
            key={mote.id}
            aria-hidden="true"
            initial={{ opacity: 0.15, y: 0 }}
            animate={{ opacity: [0.15, 0.55, 0.15], y: [-8, 8, -8] }}
            transition={{
              duration: mote.dur,
              delay: mote.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className={`pointer-events-none absolute rounded-full bg-[#e2b87b]/60 ${mote.className}`}
          />
        ))}

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="font-mono text-xs tracking-[0.22em] text-[#e2b87b]/85 mb-4">
            LITERARY ARCHIVE
          </p>
          <h2
            id="beyond-logic-heading"
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-stone-50"
          >
            BEYOND THE LOGIC.
          </h2>
          <p className="mt-4 font-serif italic text-lg sm:text-xl text-stone-300">
            Not everything can be expressed in code.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {portfolioConfig.poetry.map((poem, idx) => (
            <motion.button
              key={poem.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.45,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={() => setSelectedIndex(idx)}
              className="group text-left rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7 hover:border-[#e2b87b]/40 hover:bg-[#e2b87b]/[0.04] transition-all duration-300 flex flex-col justify-between min-h-[12rem]"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-sm tracking-[0.2em] text-[#e2b87b]/90">
                  {poem.romanNumeral}
                </span>
                <BookOpen className="w-4 h-4 text-stone-500 group-hover:text-[#e2b87b] transition-colors" />
              </div>

              <div className="mt-8">
                <h3 className="font-serif text-2xl font-medium text-stone-100 group-hover:text-[#f5deb8] transition-colors leading-snug">
                  {poem.title}
                </h3>
                <p className="mt-3 font-mono text-[11px] tracking-wider text-stone-400 group-hover:text-stone-300 transition-colors">
                  {poem.text ? "Open Poem →" : "Manuscript Pending →"}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <PoemReaderModal
        poems={portfolioConfig.poetry}
        activeIndex={selectedIndex}
        onClose={() => setSelectedIndex(null)}
        onSelectIndex={setSelectedIndex}
      />
    </section>
  );
}
