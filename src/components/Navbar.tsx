import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  FileText,
  Github,
  Linkedin,
  Menu,
  X,
} from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";

interface NavbarProps {
  onOpenResume: () => void;
}

export function Navbar({ onOpenResume }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("#home");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const sectionIds = portfolioConfig.navItems.map((i) =>
      i.href.replace("#", "")
    );
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveHash(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    if (mobileOpen) {
      wasOpenRef.current = true;
      closeButtonRef.current?.focus();
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      menuButtonRef.current?.focus();
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setActiveHash(href);
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          scrolled
            ? "bg-obsidian/92 border-b border-zinc-800/80 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            onClick={() => handleNavClick("#home")}
            className="font-mono text-sm font-semibold tracking-wider text-white hover:text-lime-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-lime-400 focus-visible:outline-offset-4 rounded"
          >
            {portfolioConfig.identity.brandMark}
          </a>

          {/* Zone 2: Clean Typography Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6"
          >
            {portfolioConfig.navItems.map((item) => {
              const isActive = activeHash === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-lime-400 focus-visible:outline-offset-4 rounded ${
                    isActive
                      ? "text-lime-300"
                      : "text-zinc-300 hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-lime-400"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenResume}
              data-cursor="interactive"
              className="hidden sm:inline-flex items-center gap-2 rounded-lg border border-lime-400/40 bg-lime-400/10 hover:bg-lime-400 hover:text-obsidian px-4 py-2 text-xs font-mono font-semibold text-lime-300 transition-colors whitespace-nowrap shrink-0"
            >
              <FileText className="h-3.5 w-3.5" />
              Resume
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-lg border border-zinc-800 bg-surface text-zinc-200 hover:text-lime-300 hover:border-lime-400/40 transition-colors"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-Over Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            <div
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-black/80"
            />

            <motion.aside
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-obsidian border-l border-zinc-800 flex flex-col justify-between p-6 shadow-2xl overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-zinc-800">
                  <div>
                    <p className="font-mono text-xs text-lime-300 tracking-widest">
                      {portfolioConfig.identity.brandMark}
                    </p>
                    <p className="text-sm font-semibold text-white mt-0.5">
                      {portfolioConfig.identity.fullName}
                    </p>
                  </div>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="h-10 w-10 rounded-lg border border-zinc-800 bg-surface flex items-center justify-center text-zinc-300 hover:text-white hover:border-lime-400/40 transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <p className="mt-5 text-xs font-mono text-zinc-400">
                  {portfolioConfig.identity.availabilityStatus}
                </p>

                <nav
                  aria-label="Mobile navigation links"
                  className="mt-6 space-y-1"
                >
                  {portfolioConfig.navItems.map((item, idx) => (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      onClick={() => handleNavClick(item.href)}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * idx }}
                      className={`group flex items-center justify-between rounded-xl px-4 py-3.5 border transition-colors ${
                        activeHash === item.href
                          ? "bg-lime-400/10 border-lime-400/35 text-lime-300"
                          : "border-transparent hover:border-zinc-800 hover:bg-surface text-zinc-200"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs tabular-nums text-lime-400/75">
                          0{idx + 1}
                        </span>
                        <span className="text-sm font-medium">{item.label}</span>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-zinc-500 group-hover:text-lime-300 transition-colors" />
                    </motion.a>
                  ))}
                </nav>
              </div>

              <div className="pt-6 mt-6 border-t border-zinc-800 space-y-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-lime-400 text-obsidian font-semibold py-3 text-sm hover:bg-lime-300 transition-colors"
                >
                  <FileText className="h-4 w-4" />
                  View / Download Resume
                </button>

                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-zinc-500">
                    Connect
                  </span>
                  <div className="flex items-center gap-2">
                    <a
                      href={portfolioConfig.social.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub Profile"
                      className="h-10 w-10 rounded-lg border border-zinc-800 bg-surface flex items-center justify-center text-zinc-300 hover:text-lime-300 hover:border-lime-400/40 transition-colors"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                    {portfolioConfig.social.linkedinUrl && (
                      <a
                        href={portfolioConfig.social.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn Profile"
                        className="h-10 w-10 rounded-lg border border-zinc-800 bg-surface flex items-center justify-center text-zinc-300 hover:text-lime-300 hover:border-lime-400/40 transition-colors"
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
