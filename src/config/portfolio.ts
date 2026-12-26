import { PortfolioConfig } from "@/types/portfolio";

export const portfolioConfig: PortfolioConfig = {
  identity: {
    fullName: "Pratik Samanta",
    brandMark: "PS://NEXT",
    statusLabel: "EXPLORING. BUILDING. EVOLVING.",
    headline: "I BUILD WHAT'S NEXT.",
    subheading: "Engineering intelligent systems. Crafting digital experiences.",
    intro:
      "I'm Pratik Samanta — a Computer Science Engineering student, software developer and AI/ML enthusiast who loves turning ambitious ideas into meaningful products.",
    roles: [
      "Software Developer",
      "AI/ML Engineer",
      "GenAI Enthusiast",
      "Creative Problem Solver",
    ],
    degreeTrack: "B.Tech in Computer Science & Engineering",
    availabilityStatus: "Open to Software Engineering & AI/ML Opportunities",
    resumeUrl: "/Pratik%20Samanta%20Resume.pdf",
    contactFormEndpoint: undefined,
  },

  social: {
    githubUrl: "https://github.com/PratikSamanta14",
    githubUsername: "PratikSamanta14",
    linkedinUrl: undefined,
    email: "pratiksamanta14@gmail.com",
    location: "India",
  },

  navItems: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Beyond Logic", href: "#beyond-logic" },
    { label: "Contact", href: "#contact" },
  ],

  about: {
    paragraphs: [
      "I approach software engineering as a balance between rigorous systems thinking and expressive user experience. As a Computer Science Engineering student, my focus sits at the intersection of full-stack product architecture and applied machine learning.",
      "Whether designing responsive web interfaces or building applied AI/ML pipelines, I care deeply about clarity, maintainability, and turning ambitious ideas into working products.",
      "Outside code editors, I write poetry under 'Beyond the Logic' — exploring what cannot always be expressed in deterministic code.",
    ],
    principles: [
      {
        title: "First-Principles Engineering",
        detail:
          "Understanding algorithms, architecture, and data flow before reaching for abstractions.",
      },
      {
        title: "Applied Intelligence",
        detail:
          "Integrating AI/ML and GenAI where it solves concrete problems reliably.",
      },
      {
        title: "Crafted Interfaces",
        detail:
          "Treating responsiveness, accessibility, and motion restraint as core engineering.",
      },
    ],
  },

  skills: [
    {
      category: "Languages",
      description: "Core programming languages for software, systems, and ML.",
      items: [
        { name: "Python", focus: "ML pipelines, FastAPI & Flask backends" },
        { name: "TypeScript", focus: "Type-safe full-stack applications" },
        { name: "JavaScript", focus: "Frontend interactivity & Node.js" },
        { name: "C / C++", focus: "Data structures & systems foundations" },
        { name: "SQL", focus: "Relational modeling & queries" },
      ],
    },
    {
      category: "AI / ML & GenAI",
      description: "Frameworks and architectures for intelligent systems.",
      items: [
        { name: "TensorFlow", focus: "Deep sequence models (GRU / LSTM)" },
        { name: "Scikit-learn", focus: "Classical ML & model comparison" },
        { name: "Gemini API", focus: "Structured LLM document reasoning" },
        { name: "Tesseract OCR", focus: "Document text extraction" },
      ],
    },
    {
      category: "Web & Backend",
      description: "Full-stack frameworks and modern interface engineering.",
      items: [
        { name: "React / Next.js", focus: "Modular UI, SSR & App Router" },
        { name: "Tailwind CSS", focus: "Responsive design systems" },
        { name: "FastAPI & Flask", focus: "Python API services" },
        { name: "Node.js", focus: "Real-time & IoT telemetry backends" },
      ],
    },
    {
      category: "Blockchain & IoT",
      description: "Zero-knowledge cryptography and embedded telemetry.",
      items: [
        { name: "Circom & snark.JS", focus: "Zero-knowledge proof circuits" },
        { name: "Merkle Accumulator", focus: "Verifiable state membership" },
        { name: "ESP 32", focus: "IoT sensor hardware integration" },
        { name: "Git & GitHub", focus: "Version control & collaboration" },
      ],
    },
  ],

  projects: [
    {
      id: "trustlend",
      title: "TrustLend",
      category: "Full Stack · FinTech AI",
      filters: ["Full Stack", "AI & ML"],
      summary: "Loan document analyzer and fairness checker.",
      stack: ["React", "Flask", "Python", "Tesseract OCR", "Gemini API"],
      illustrationKey: "trustlend",
      accent: {
        label: "text-emerald-300",
        border: "hover:border-emerald-400/45",
        glow: "from-emerald-500/12 via-transparent to-transparent",
        text: "text-emerald-300",
        dot: "bg-emerald-400",
      },
      repoUrl: undefined,
      liveUrl: undefined,
      caseStudy: {
        problem:
          "Borrowers often struggle to interpret dense loan agreements, hidden clauses, and complex repayment terms across scanned or PDF documents.",
        solution:
          "A full-stack document analysis workflow that extracts text from loan files and evaluates clauses for clarity and fairness.",
        architecture:
          "React client interface → Flask Python API → Tesseract OCR text extraction pipeline → Gemini API structured clause & fairness analysis.",
        contributions: [
          "Built the React frontend for uploading documents and reviewing parsed findings.",
          "Integrated Tesseract OCR with a Python/Flask backend to extract text from loan documents.",
          "Connected Gemini API to evaluate extracted terms and highlight fairness observations.",
        ],
      },
    },
    {
      id: "respireai",
      title: "RespireAI",
      category: "AI & ML · Healthcare",
      filters: ["AI & ML", "Full Stack"],
      summary: "Respiratory disease prediction using cough and breath sounds.",
      stack: [
        "Python",
        "TensorFlow",
        "GRU",
        "LSTM",
        "React JS",
        "Tailwind CSS",
      ],
      illustrationKey: "respireai",
      accent: {
        label: "text-cyan-300",
        border: "hover:border-cyan-400/45",
        glow: "from-cyan-500/12 via-transparent to-transparent",
        text: "text-cyan-300",
        dot: "bg-cyan-400",
      },
      repoUrl: undefined,
      liveUrl: undefined,
      caseStudy: {
        problem:
          "Early screening for respiratory conditions often requires clinical visits and specialized diagnostic hardware that may not be immediately accessible.",
        solution:
          "An acoustic deep-learning pipeline paired with a web interface to analyze cough and breath audio signals for respiratory pattern screening.",
        architecture:
          "React JS + Tailwind CSS web UI → Python audio preprocessing → TensorFlow sequence models (GRU & LSTM) for temporal sound classification.",
        contributions: [
          "Implemented sequential deep learning pipelines in TensorFlow using GRU and LSTM architectures.",
          "Built a responsive React JS and Tailwind CSS interface for audio submission and prediction display.",
          "Structured end-to-end audio handling between the frontend and Python inference layer.",
        ],
      },
    },
    {
      id: "cryptonova",
      title: "CryptoNova",
      category: "AI & ML · Time-Series",
      filters: ["AI & ML"],
      summary:
        "Cryptocurrency forecasting platform comparing multiple machine learning models.",
      stack: ["React", "Python", "Scikit-learn", "LSTM"],
      illustrationKey: "cryptonova",
      accent: {
        label: "text-amber-300",
        border: "hover:border-amber-400/45",
        glow: "from-amber-500/12 via-transparent to-transparent",
        text: "text-amber-300",
        dot: "bg-amber-400",
      },
      repoUrl: undefined,
      liveUrl: undefined,
      caseStudy: {
        problem:
          "Single-model price forecasting pipelines make it difficult to evaluate how classical regression models behave relative to deep sequence networks on volatile crypto data.",
        solution:
          "A unified forecasting platform that runs and compares multiple classical ML and deep learning models side by side.",
        architecture:
          "React visualization layer → Python modeling backend → Scikit-learn baseline models alongside LSTM sequence forecasting.",
        contributions: [
          "Developed comparative forecasting pipelines combining Scikit-learn models and LSTM networks in Python.",
          "Built a React interface to present multi-model forecasts cleanly for side-by-side inspection.",
          "Standardized preprocessing so multiple model families operate on aligned historical series.",
        ],
      },
    },
    {
      id: "roadsense",
      title: "RoadSense",
      category: "IoT & AI · Infrastructure",
      filters: ["AI & ML", "Full Stack"],
      summary:
        "Real-time Soil Analysis & Road Construction AI System using IOT sensors.",
      stack: ["Python", "Node.js", "ESP 32", "FastAPI"],
      illustrationKey: "roadsense",
      accent: {
        label: "text-lime-300",
        border: "hover:border-lime-400/45",
        glow: "from-lime-500/12 via-transparent to-transparent",
        text: "text-lime-300",
        dot: "bg-lime-400",
      },
      repoUrl: undefined,
      liveUrl: undefined,
      caseStudy: {
        problem:
          "Road construction relies heavily on manual, delayed soil testing, making real-time site assessment difficult during active groundwork.",
        solution:
          "An IoT-connected soil sensing and AI analysis system that streams live field telemetry to evaluate soil readiness for construction.",
        architecture:
          "ESP 32 sensor hardware → Node.js ingestion service → FastAPI + Python AI analysis layer for real-time soil evaluation.",
        contributions: [
          "Connected ESP 32 IoT sensor telemetry to a Node.js backend for real-time data ingestion.",
          "Built FastAPI endpoints in Python to process live readings and run AI-based soil analysis.",
          "Unified hardware telemetry, backend routing, and inference into a single real-time pipeline.",
        ],
      },
    },
    {
      id: "paca-zkp",
      title: "PACA-ZKP",
      category: "Blockchain · Zero-Knowledge",
      filters: ["Blockchain"],
      summary:
        "Policy Adaptive Context Aware Zero Knowledge Proof based Authentication.",
      stack: ["Circom circuits", "snark.JS", "Merkle Accumulator"],
      illustrationKey: "pacazkp",
      accent: {
        label: "text-violet-300",
        border: "hover:border-violet-400/45",
        glow: "from-violet-500/12 via-transparent to-transparent",
        text: "text-violet-300",
        dot: "bg-violet-400",
      },
      repoUrl: undefined,
      liveUrl: undefined,
      publicationUrl: "https://ieeexplore.ieee.org/document/11688910",
      caseStudy: {
        problem:
          "Traditional authentication systems often expose sensitive identity attributes and struggle to adapt dynamically to changing context and access policies.",
        solution:
          "A policy-adaptive, context-aware authentication protocol leveraging zero-knowledge proofs so users prove eligibility without revealing underlying private credentials.",
        architecture:
          "Circom arithmetic constraint circuits → snark.JS proof generation & verification → Merkle Accumulator for dynamic membership and policy state.",
        contributions: [
          "Designed zero-knowledge authentication circuits in Circom for context-aware policy checks.",
          "Integrated snark.JS proof generation/verification with a Merkle Accumulator structure.",
          "Published the research work in IEEE Xplore (Document 11688910).",
        ],
      },
    },
  ],

  experience: [
    {
      id: "exp-iemrf",
      role: "Software Developer Intern",
      organization: "IEMRF",
      period: "December 2025 – February 2026",
      type: "Internship",
    },
    {
      id: "exp-algozenith",
      role: "Chapter Lead",
      organization: "AlgoZenith IEM Chapter",
      period: "July 2025 – June 2026",
      type: "Leadership",
    },
    {
      id: "exp-campaxe",
      role: "Software Development Intern",
      organization: "Campaxe",
      period: "May 2025 – August 2025",
      type: "Internship",
    },
  ],

  achievements: [
    {
      id: "ach-genspark",
      event: "GenSpark 1.0",
      award: "3rd Place",
      badge: "3rd Place",
      category: "Hackathon",
    },
    {
      id: "ach-triwizard-genai",
      event: "Triwizard Trials",
      award: "GenAI Track Winner",
      badge: "Track Winner",
      category: "AI Track",
    },
    {
      id: "ach-triwizard-agentic",
      event: "Triwizard Trials",
      award: "Agentic AI Track 2nd Runner-up",
      badge: "2nd Runner-up",
      category: "AI Track",
    },
    {
      id: "ach-hack-arena",
      event: "Hack Arena 2.0",
      award: "Kolkata Zonals 2nd Place and Delhi Grand Finale 5th Place",
      badge: "Zonals 2nd · Finale 5th",
      category: "Hackathon",
    },
  ],

  poetry: [
    {
      id: "echoes-of-the-unsaid",
      romanNumeral: "I",
      title: "Echoes of the Unsaid.",
      text: undefined,
    },
    {
      id: "beneath-the-silence",
      romanNumeral: "II",
      title: "Beneath the Silence.",
      text: undefined,
    },
    {
      id: "strings-of-life",
      romanNumeral: "III",
      title: "Strings of Life.",
      text: undefined,
    },
    {
      id: "faded-reflections",
      romanNumeral: "IV",
      title: "Faded Reflections.",
      text: undefined,
    },
    {
      id: "shades-of-darkness",
      romanNumeral: "V",
      title: "Shades of Darkness",
      text: undefined,
    },
    {
      id: "retreating-wave-of-life",
      romanNumeral: "VI",
      title: "Retreating Wave of Life",
      text: undefined,
    },
  ],
};
