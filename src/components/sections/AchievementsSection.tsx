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
          {portfolioConfig.achievements.map((item, idx) => {
            const collageLength = item.collage?.length ?? 0;

            return (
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
                className={`rounded-2xl border border-white/[0.08] bg-[#0a0f0d]/90 p-6 sm:p-7 flex flex-col justify-between hover:border-lime-400/35 transition-colors ${
                  item.image || item.collage
                    ? "md:col-span-2 md:grid md:grid-cols-2 md:items-center md:gap-8"
                    : ""
                }`}
              >
              <div>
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
              </div>

              {item.image && (
                <a
                  href={item.image.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${item.event} photo in a new tab`}
                  className="group mx-auto mt-6 flex w-fit max-w-full max-h-[28rem] items-center justify-center overflow-hidden rounded-xl border border-white/[0.08] bg-zinc-950/70 transition-colors hover:border-lime-400/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300 md:mt-0 md:justify-self-center"
                >
                  <img
                    src={item.image.src}
                    alt={item.image.alt}
                    className="block h-auto max-h-[28rem] w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                  />
                </a>
              )}

                {item.collage && (
                  <div
                    role="group"
                    aria-label={`${item.event} photo collage`}
                    className={`mx-auto mt-6 grid aspect-square w-full max-w-[40rem] gap-2 overflow-hidden rounded-xl border border-white/[0.08] bg-zinc-950/70 p-2 md:mt-0 md:justify-self-center ${
                      collageLength === 3
                        ? "grid-cols-2 grid-rows-2 md:aspect-[3/2] md:grid-cols-3 md:grid-rows-2"
                        : "grid-cols-2 grid-rows-3 md:aspect-[2/1] md:grid-cols-4 md:grid-rows-2"
                    }`}
                  >
                    {item.collage.map((photo, photoIndex) => (
                      <a
                        key={photo.src}
                        href={photo.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${item.event} photo ${photoIndex + 1} in a new tab`}
                        className={`group min-h-0 min-w-0 overflow-hidden rounded-lg border border-white/[0.08] bg-[#0a0f0d] transition-colors hover:border-lime-400/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300 ${
                          photoIndex === 0
                            ? "md:col-span-2 md:row-span-2"
                            : photoIndex === collageLength - 1
                              ? "col-span-2 md:col-span-1"
                              : ""
                        }`}
                      >
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                        />
                      </a>
                    ))}
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
