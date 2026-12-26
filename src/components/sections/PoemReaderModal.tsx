import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Feather, X } from "lucide-react";
import { PoemItem } from "@/types/portfolio";

interface PoemReaderModalProps {
  poems: PoemItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function PoemReaderModal({
  poems,
  activeIndex,
  onClose,
  onSelectIndex,
}: PoemReaderModalProps) {
  const [largeType, setLargeType] = useState(false);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < poems.length;
  const currentPoem = isOpen ? poems[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft") {
        onSelectIndex((activeIndex - 1 + poems.length) % poems.length);
      } else if (event.key === "ArrowRight") {
        onSelectIndex((activeIndex + 1) % poems.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, poems.length, onClose, onSelectIndex]);

  const handlePrev = () => {
    if (activeIndex === null) return;
    onSelectIndex((activeIndex - 1 + poems.length) % poems.length);
  };

  const handleNext = () => {
    if (activeIndex === null) return;
    onSelectIndex((activeIndex + 1) % poems.length);
  };

  return (
    <AnimatePresence>
      {isOpen && currentPoem && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="poem-reader-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[86vh] overflow-y-auto rounded-2xl border border-[#e2b87b]/25 bg-[#090910] p-7 sm:p-10 text-stone-100 shadow-2xl"
          >
            {/* Controls bar */}
            <div className="flex items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
              <span className="font-mono text-xs tracking-[0.18em] text-[#e2b87b]/90">
                BEYOND THE LOGIC · {currentPoem.romanNumeral}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setLargeType((prev) => !prev)}
                  className="px-3 py-1.5 rounded-lg border border-white/10 bg-white/[0.03] font-mono text-[11px] text-stone-300 hover:border-[#e2b87b]/40 hover:text-[#e2b87b] transition-colors"
                >
                  {largeType ? "Standard Type" : "Large Type"}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close poem reader"
                  className="p-2 rounded-lg border border-white/10 bg-white/[0.03] text-stone-300 hover:text-white hover:border-white/25 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Poem body */}
            <div className="py-10 sm:py-12">
              <p className="font-serif italic text-sm text-[#e2b87b]/80 mb-3">
                Piece {currentPoem.romanNumeral} of {poems.length}
              </p>
              <h3
                id="poem-reader-title"
                className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-stone-50"
              >
                {currentPoem.title}
              </h3>

              {currentPoem.text ? (
                <div
                  className={`mt-8 font-serif text-stone-200 whitespace-pre-wrap leading-relaxed ${
                    largeType ? "text-xl sm:text-2xl" : "text-base sm:text-lg"
                  }`}
                >
                  {currentPoem.text}
                </div>
              ) : (
                <div className="mt-8 rounded-xl border border-[#e2b87b]/20 bg-[#e2b87b]/[0.04] p-6 sm:p-7">
                  <Feather className="w-5 h-5 text-[#e2b87b]/85 mb-3" />
                  <p className="font-serif italic text-lg text-stone-200">
                    Full manuscript awaiting publication.
                  </p>
                  <p className="mt-2 text-sm text-stone-400 leading-relaxed">
                    Add the original verse for “{currentPoem.title}” inside{" "}
                    <code className="font-mono text-stone-200">
                      src/config/portfolio.ts
                    </code>{" "}
                    to render it verbatim here.
                  </p>
                </div>
              )}

              {currentPoem.writtenNote && (
                <p className="mt-8 text-right font-serif text-lg italic tracking-wide text-[#e2b87b]/90">
                  {currentPoem.writtenNote}
                </p>
              )}
            </div>

            {/* Footer pagination */}
            <div className="flex items-center justify-between pt-6 border-t border-white/[0.08]">
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/10 bg-white/[0.03] text-xs font-mono text-stone-200 hover:border-[#e2b87b]/40 hover:text-[#e2b87b] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>
              <span className="font-mono text-xs text-stone-400 tabular-nums">
                {activeIndex + 1} / {poems.length}
              </span>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/10 bg-white/[0.03] text-xs font-mono text-stone-200 hover:border-[#e2b87b]/40 hover:text-[#e2b87b] transition-colors"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
