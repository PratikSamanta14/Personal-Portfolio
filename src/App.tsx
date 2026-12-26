import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { TerminalSection } from "@/components/sections/TerminalSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { GitHubActivitySection } from "@/components/sections/GitHubActivitySection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { BeyondLogicSection } from "@/components/sections/BeyondLogicSection";
import { PianoSection } from "@/components/sections/PianoSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/Footer";
import { ResumeModal } from "@/components/ResumeModal";
import { ScrollExperience } from "@/components/ui/ScrollExperience";

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050807] text-zinc-100 antialiased selection:bg-[#39ff14]/25 selection:text-lime-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-[#39ff14] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#050807]"
        >
          Skip to main content
        </a>

        <CustomCursor />
        <ScrollExperience />
        <Navbar onOpenResume={() => setResumeOpen(true)} />

        <main id="main-content">
          <HeroSection onOpenResume={() => setResumeOpen(true)} />
          <TerminalSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <GitHubActivitySection />
          <ExperienceSection />
          <AchievementsSection />
          <BeyondLogicSection />
          <PianoSection />
          <ContactSection onOpenResume={() => setResumeOpen(true)} />
        </main>

        <Footer />
        <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}
