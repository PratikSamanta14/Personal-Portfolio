import { ArrowUp, Github, Linkedin } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";

export function Footer() {
  const year = new Date().getFullYear();
  const { fullName, brandMark } = portfolioConfig.identity;
  const { githubUrl, linkedinUrl } = portfolioConfig.social;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/[0.07] bg-[#040605]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <a
            href="#home"
            className="font-mono text-sm font-semibold tracking-[0.18em] text-white hover:text-lime-300 transition-colors"
          >
            {brandMark}
          </a>
          <p className="mt-1.5 text-xs text-zinc-400">
            © {year} {fullName}. Crafted with clarity and restraint.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs font-mono text-zinc-400"
        >
          {portfolioConfig.navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-lime-300 transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="p-2.5 rounded-lg border border-white/10 bg-white/[0.03] text-zinc-300 hover:border-lime-400/40 hover:text-lime-200 transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          {linkedinUrl && (
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="p-2.5 rounded-lg border border-white/10 bg-white/[0.03] text-zinc-300 hover:border-lime-400/40 hover:text-lime-200 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          )}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="p-2.5 rounded-lg border border-white/10 bg-white/[0.03] text-zinc-300 hover:border-lime-400/40 hover:text-lime-200 transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
