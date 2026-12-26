export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLinks {
  githubUrl: string;
  githubUsername: string;
  linkedinUrl?: string;
  email?: string;
  location: string;
}

export interface SkillGroup {
  category: string;
  description: string;
  items: {
    name: string;
    focus: string;
  }[];
}

export type ProjectFilter = "AI & ML" | "Full Stack" | "Blockchain";

export type ProjectIllustrationKey =
  | "trustlend"
  | "respireai"
  | "cryptonova"
  | "roadsense"
  | "pacazkp";

export interface ProjectCaseStudy {
  problem: string;
  solution: string;
  architecture: string;
  contributions: string[];
}

export interface ProjectScreenshot {
  src: string;
  title: string;
  alt: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  filters: ProjectFilter[];
  summary: string;
  stack: string[];
  illustrationKey: ProjectIllustrationKey;
  accent: {
    label: string;
    border: string;
    glow: string;
    text: string;
    dot: string;
  };
  screenshotUrl?: string;
  screenshots?: ProjectScreenshot[];
  repoUrl?: string;
  liveUrl?: string;
  publicationUrl?: string;
  caseStudy: ProjectCaseStudy;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: "Internship" | "Leadership";
  location?: string;
  highlights?: string[];
}

export interface AchievementItem {
  id: string;
  event: string;
  award: string;
  badge: string;
  category: "Hackathon" | "AI Track";
  date?: string;
  credentialUrl?: string;
  image?: {
    src: string;
    alt: string;
  };
  collage?: {
    src: string;
    alt: string;
  }[];
}

export interface PoemItem {
  id: string;
  romanNumeral: string;
  title: string;
  text?: string;
  writtenNote?: string;
}

export interface PianoCoverItem {
  title: string;
  url: string;
}

export interface PortfolioConfig {
  identity: {
    fullName: string;
    brandMark: string;
    statusLabel: string;
    headline: string;
    subheading: string;
    intro: string;
    roles: string[];
    degreeTrack: string;
    availabilityStatus: string;
    resumeUrl: string;
    contactFormEndpoint?: string;
  };
  social: SocialLinks;
  navItems: NavItem[];
  about: {
    paragraphs: string[];
    principles: { title: string; detail: string }[];
  };
  skills: SkillGroup[];
  projects: ProjectItem[];
  pianoCovers: PianoCoverItem[];
  experience: ExperienceItem[];
  achievements: AchievementItem[];
  poetry: PoemItem[];
}
