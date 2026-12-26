import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Briefcase, Users } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });
  const beamScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative py-24 sm:py-28 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div id="experience-heading">
          <SectionHeader
            eyebrow="TIMELINE"
            title="Experience."
            subtitle="Internships and leadership roles building software systems and developer communities."
          />
        </div>

        <div ref={timelineRef} className="relative mt-12">
          {/* Static background rail */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-5 md:left-1/2 md:-translate-x-1/2 w-px bg-white/[0.1]"
          />
          {/* Scroll-driven illuminated connector beam */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: beamScaleY }}
            className="origin-top absolute top-0 bottom-0 left-5 md:left-1/2 md:-translate-x-1/2 w-px bg-gradient-to-b from-[#39ff14] via-emerald-400 to-lime-300 shadow-[0_0_12px_rgba(57,255,20,0.65)]"
          />

          <ol className="space-y-10 md:space-y-14">
            {portfolioConfig.experience.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <li
                  key={item.id}
                  className="relative grid grid-cols-1 md:grid-cols-2 items-center"
                >
                  {/* Node marker */}
                  <div
                    aria-hidden="true"
                    className="absolute left-5 md:left-1/2 -translate-x-1/2 top-7 md:top-1/2 md:-translate-y-1/2 z-10 flex items-center justify-center w-9 h-9 rounded-full border border-lime-400/50 bg-[#050807] text-lime-300 shadow-[0_0_20px_rgba(57,255,20,0.25)]"
                  >
                    {item.type === "Leadership" ? (
                      <Users className="w-4 h-4" />
                    ) : (
                      <Briefcase className="w-4 h-4" />
                    )}
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`pl-14 md:pl-0 ${
                      isLeft
                        ? "md:col-start-1 md:pr-12 md:text-right"
                        : "md:col-start-2 md:pl-12 md:text-left"
                    }`}
                  >
                    <article className="rounded-2xl border border-white/[0.08] bg-[#0a0f0d] p-6 hover:border-lime-400/30 transition-colors">
                      <p className="font-mono text-xs text-lime-300/90 tracking-wide">
                        {item.period} · {item.type}
                      </p>
                      <h3 className="mt-2 text-xl font-bold text-white tracking-tight">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-sm sm:text-base text-zinc-300">
                        {item.organization}
                        {item.location ? ` · ${item.location}` : ""}
                      </p>

                      {item.highlights && item.highlights.length > 0 && (
                        <ul
                          className={`mt-4 space-y-1.5 text-sm text-zinc-400 ${
                            isLeft ? "md:text-right" : "text-left"
                          }`}
                        >
                          {item.highlights.map((highlight) => (
                            <li key={highlight}>{highlight}</li>
                          ))}
                        </ul>
                      )}
                    </article>
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
