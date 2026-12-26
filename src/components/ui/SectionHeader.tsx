import { motion } from "framer-motion";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: SectionHeaderProps) {
  const alignment =
    align === "center"
      ? "text-center mx-auto items-center"
      : "text-left items-start";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, rotateX: -7, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col max-w-2xl mb-10 ${alignment}`}
    >
      <div className="mb-2.5 flex items-center gap-2.5">
        <motion.span
          aria-hidden="true"
          initial={{ width: 0, opacity: 0 }}
          whileInView={{ width: 22, opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="h-px bg-lime-300 shadow-[0_0_8px_rgba(163,230,53,0.75)]"
        />
        <span className="font-mono text-xs tracking-[0.16em] text-lime-300/90">
          {eyebrow}
        </span>
      </div>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed max-w-[65ch]">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
