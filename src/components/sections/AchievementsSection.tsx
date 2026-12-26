import { motion } from "framer-motion";
import { ArrowUpRight, Award, Sparkles, Trophy } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="relative py-24 sm:py-28 border-t border-white/[0.06] bg-section-grid"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div id="achievements-heading">
          <SectionHeader
            eyebrow="RECOGNITION"
            title="Achievements."
            subtitle="Hackathon placements and competitive AI track honors."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {portfolioConfig.achievements.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-2xl border border-white/[0.08] bg-[#0a0f0d]/90 p-6 sm:p-7 flex flex-col justify-between hover:border-lime-400/35 transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-lime-400/25 bg-lime-400/10 text-lime-300">
                  {item.category === "AI Track" ? (
                    <Sparkles className="w-5 h-5" />
                  ) : idx === 0 || idx === 3 ? (
                    <Trophy className="w-5 h-5" />
                  ) : (
                    <Award className="w-5 h-5" />
                  )}
                </div>

                <span className="font-mono text-xs text-zinc-400 text-right">
                  {item.category}
                  {item.date ? ` · ${item.date}` : ""}
                </span>
              </div>

              <div className="mt-6">
                <h3 className="text-xl font-bold text-white tracking-tight">
                  {item.event}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-lime-200/95 leading-relaxed">
                  {item.award}
                </p>
              </div>

              {item.credentialUrl && (
                <a
                  href={item.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-mono text-lime-300 hover:text-lime-200 transition-colors"
                >
                  View Credential
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
