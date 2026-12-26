import { motion } from "framer-motion";
import { Cpu, GraduationCap, MapPin } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function AboutSection() {
  const { about, identity, social } = portfolioConfig;

  return (
    <section
      id="about"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-section-grid border-t border-zinc-800/80"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="About Me"
          title="Engineering with clarity, curiosity, and intent."
          subtitle="Bridging Computer Science fundamentals, applied AI/ML, and human-centered software craftsmanship."
        />

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-5"
          >
            {about.paragraphs.map((p, idx) => (
              <p
                key={idx}
                className="text-base text-zinc-300 leading-relaxed max-w-[65ch]"
              >
                {p}
              </p>
            ))}

            <div className="grid sm:grid-cols-3 gap-6 pt-6 mt-6 border-t border-zinc-800/80">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
                  <GraduationCap className="h-3.5 w-3.5 text-lime-300" />
                  Academic Track
                </div>
                <p className="text-sm font-medium text-zinc-100 mt-1.5">
                  {identity.degreeTrack}
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
                  <Cpu className="h-3.5 w-3.5 text-lime-300" />
                  Core Focus
                </div>
                <p className="text-sm font-medium text-zinc-100 mt-1.5">
                  Software &amp; AI/ML Systems
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
                  <MapPin className="h-3.5 w-3.5 text-lime-300" />
                  Location
                </div>
                <p className="text-sm font-medium text-zinc-100 mt-1.5">
                  {social.location}
                </p>
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-5 space-y-4">
            {about.principles.map((principle, idx) => (
              <motion.div
                key={principle.title}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: idx * 0.07, duration: 0.4 }}
                className="rounded-2xl border border-zinc-800/90 bg-surface p-5 hover:border-lime-400/35 transition-colors"
              >
                <h3 className="text-sm font-semibold text-white">
                  <span className="font-mono text-xs text-lime-300 tabular-nums mr-2">
                    0{idx + 1}.
                  </span>
                  {principle.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                  {principle.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
