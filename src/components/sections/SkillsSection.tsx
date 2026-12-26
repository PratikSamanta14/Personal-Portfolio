import { useState } from "react";
import { motion } from "framer-motion";
import { portfolioConfig } from "@/config/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function SkillsSection() {
  const categories = ["All", ...portfolioConfig.skills.map((s) => s.category)];
  const [selected, setSelected] = useState("All");

  const visibleGroups =
    selected === "All"
      ? portfolioConfig.skills
      : portfolioConfig.skills.filter((s) => s.category === selected);

  return (
    <section
      id="skills"
      className="py-24 px-4 sm:px-6 lg:px-8 border-t border-zinc-800/80"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeader
            eyebrow="Technical Stack"
            title="Skills & Foundations"
            subtitle="Tools, languages, and Computer Science primitives I build with."
          />

          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-surface border border-zinc-800/90 md:mb-10 w-fit"
          >
            {categories.map((cat) => {
              const isSelected = selected === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelected(cat)}
                  data-cursor="interactive"
                  className={`px-3.5 py-1.5 rounded-lg font-mono text-xs transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? "bg-lime-400 text-obsidian font-semibold"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {visibleGroups.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: idx * 0.05, duration: 0.4 }}
              className="rounded-2xl border border-zinc-800/90 bg-surface p-6 hover:border-lime-400/35 transition-colors"
            >
              <div className="pb-4 mb-4 border-b border-zinc-800/80">
                <h3 className="text-lg font-semibold text-white">
                  {group.category}
                </h3>
                <p className="text-xs text-zinc-400 mt-1">
                  {group.description}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
                {group.items.map((item) => (
                  <div key={item.name} className="space-y-0.5">
                    <p className="font-mono text-sm font-medium text-lime-300">
                      {item.name}
                    </p>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {item.focus}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
