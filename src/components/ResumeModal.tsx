import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileDown, X } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const { identity } = portfolioConfig;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex flex-col w-full max-w-4xl max-h-[88vh] rounded-2xl border border-white/10 bg-[#0a0f0d] shadow-2xl overflow-hidden"
          >
            {/* Top action bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-white/[0.08] bg-[#070b09]">
              <div>
                <h2
                  id="resume-modal-title"
                  className="text-base font-bold text-white"
                >
                  {identity.fullName} — Resume Preview
                </h2>
                <p className="text-xs font-mono text-zinc-400">
                  Pratik Samanta Resume.pdf
                </p>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={identity.resumeUrl}
                  download="Pratik Samanta Resume.pdf"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#39ff14] text-[#050807] text-xs font-semibold hover:bg-lime-300 transition-colors"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  Download PDF
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="p-2 rounded-lg border border-white/10 bg-white/[0.03] text-zinc-300 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <iframe
              src={identity.resumeUrl}
              title={`${identity.fullName} resume PDF`}
              className="h-[72vh] w-full bg-white"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
