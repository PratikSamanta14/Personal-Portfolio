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
    linkedinUrl: "https://www.linkedin.com/in/pratik-samanta-31b5ba28b/",
    email: "pratiksamanta14@gmail.com",
    location: "India",
  },

  navItems: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Beyond Logic", href: "#beyond-logic" },
    { label: "Piano", href: "#piano" },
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
      description: "Programming languages listed on my resume.",
      items: [
        { name: "C", focus: "Programming and systems foundations" },
        { name: "C++", focus: "Object-oriented programming" },
        { name: "Java", focus: "Object-oriented programming" },
        { name: "SQL", focus: "Database queries" },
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
      screenshotUrl: "/images/trustlend/01-home.png",
      screenshots: [
        {
          src: "/images/trustlend/01-home.png",
          title: "TrustLend landing page",
          alt: "TrustLend landing page introducing AI-powered loan document analysis.",
          caption:
            "Landing page · Understand loan agreements before signing.",
        },
        {
          src: "/images/trustlend/02-features.png",
          title: "TrustLend feature overview",
          alt: "TrustLend feature cards for AI simplification, risk detection, fairness analysis, and more.",
          caption:
            "Features · Clause extraction, fairness scoring, AI chat, and loan comparison.",
        },
        {
          src: "/images/trustlend/03-analysis.png",
          title: "Loan document analysis",
          alt: "Loan document analysis screen with an unfair score and highlighted loan metrics.",
          caption:
            "Document analysis · Review extracted terms, risk indicators, and an executive summary.",
        },
        {
          src: "/images/trustlend/04-ai-chat.png",
          title: "TrustLend AI chat",
          alt: "AI chat explaining risky clauses from a selected loan document.",
          caption:
            "AI chat · Ask questions about a loan and get answers grounded in its clauses.",
        },
        {
          src: "/images/trustlend/05-loan-comparison.png",
          title: "Loan comparison dashboard",
          alt: "Side-by-side comparison of two loan agreements, including scores, rates, and risks.",
          caption:
            "Loan comparison · Compare key terms and risk indicators side by side.",
        },
      ],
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
      screenshotUrl: "/images/respireai/01-home.png",
      screenshots: [
        {
          src: "/images/respireai/01-home.png",
          title: "RespireAI landing page",
          alt: "RespireAI home page introducing AI-powered respiratory analysis.",
          caption: "Landing page · An introduction to respiratory analysis and monitoring.",
        },
        {
          src: "/images/respireai/02-workflow.png",
          title: "AI processing workflow",
          alt: "RespireAI explains the AI audio processing step in its analysis workflow.",
          caption: "How it works · Audio samples are analyzed with machine-learning models.",
        },
        {
          src: "/images/respireai/03-file-prediction.png",
          title: "Uploaded audio prediction",
          alt: "Uploaded audio analysis showing a COPD prediction and confidence breakdown.",
          caption: "File prediction · Upload an audio sample to view its predicted respiratory pattern.",
        },
        {
          src: "/images/respireai/04-analysis-report.png",
          title: "Respiratory analysis report",
          alt: "Generated respiratory analysis report with results, recommendations, and a medical disclaimer.",
          caption: "Analysis report · A downloadable report summarizes findings and recommendations.",
        },
        {
          src: "/images/respireai/05-recording-prediction.png",
          title: "Recording prediction",
          alt: "Recorded audio analysis showing a healthy or normal result and confidence breakdown.",
          caption: "Record and predict · Analyze a recording and review its prediction results.",
        },
      ],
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
      screenshotUrl: "/images/cryptonova/01-home.png",
      screenshots: [
        {
          src: "/images/cryptonova/01-home.png",
          title: "CryptoNova landing page",
          alt: "CryptoNova home page introducing AI-powered cryptocurrency price forecasts.",
          caption:
            "Landing page · An overview of CryptoNova's model-driven price predictions.",
        },
        {
          src: "/images/cryptonova/02-favorites-dashboard.png",
          title: "Favorites dashboard",
          alt: "CryptoNova dashboard showing favorite coins, market data, and AI predictions.",
          caption:
            "Dashboard · Review favorite assets alongside market data and AI sentiment.",
        },
        {
          src: "/images/cryptonova/03-predictions.png",
          title: "Bitcoin price predictions",
          alt: "Bitcoin price chart comparing actual prices with LSTM, Random Forest, and Linear Regression predictions.",
          caption:
            "Forecasts · Compare predictions from multiple models against historical prices.",
        },
        {
          src: "/images/cryptonova/04-portfolio.png",
          title: "CryptoNova portfolio",
          alt: "CryptoNova portfolio page with an asset allocation chart and cryptocurrency holdings.",
          caption:
            "Portfolio · Review asset allocation, holdings, and value changes.",
        },
      ],
      accent: {
        label: "text-amber-300",
        border: "hover:border-amber-400/45",
        glow: "from-amber-500/12 via-transparent to-transparent",
        text: "text-amber-300",
        dot: "bg-amber-400",
      },
      repoUrl: undefined,
      liveUrl: "https://crypto-nova-gz4z.vercel.app/",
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
      screenshotUrl: "/images/roadsense/01-dashboard.png",
      screenshots: [
        {
          src: "/images/roadsense/01-dashboard.png",
          title: "RoadSense control center",
          alt: "RoadSense dashboard for smart road construction and predictive maintenance.",
          caption:
            "Dashboard · A control center for live site monitoring and road maintenance.",
        },
        {
          src: "/images/roadsense/02-live-sensors.png",
          title: "Live sensor monitoring",
          alt: "RoadSense live readings for temperature, humidity, and soil moisture.",
          caption:
            "Live sensors · Monitor environmental readings from the construction site.",
        },
        {
          src: "/images/roadsense/03-crack-forecast.png",
          title: "Predictive crack forecasting",
          alt: "RoadSense crack forecast with estimated risk timing and structural integrity chart.",
          caption:
            "Crack forecast · Track predicted risk and structural integrity over time.",
        },
        {
          src: "/images/roadsense/04-iot-prototype.png",
          title: "IoT sensor prototype",
          alt: "RoadSense hardware prototype with a microcontroller, sensor, and connected breadboard wiring.",
          caption:
            "Hardware prototype · The connected sensor setup behind the live telemetry.",
        },
        {
          src: "/images/roadsense/05-material-recommendation.png",
          title: "Road material recommendation",
          alt: "Recommended road material composition shown with proportions and a chart.",
          caption:
            "Material recommendation · View suggested material proportions for the analyzed soil.",
        },
      ],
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
      screenshotUrl: "/images/paca-zkp/01-publication.jpeg",
      screenshots: [
        {
          src: "/images/paca-zkp/01-publication.jpeg",
          title: "IEEE Xplore publication",
          alt: "IEEE Xplore page for the PACA-ZKP paper, showing its title and author list.",
          caption:
            "Publication · PACA-ZKP research published on IEEE Xplore.",
        },
        {
          src: "/images/paca-zkp/02-merkle-proof.jpeg",
          title: "Global Merkle root construction",
          alt: "Diagram showing context rules hashed into pairs and combined into a global Merkle root.",
          caption:
            "Merkle proof · Context rules are hashed into a root used by the verifier.",
        },
        {
          src: "/images/paca-zkp/03-authentication-flow.jpeg",
          title: "PACA-ZKP authentication flow",
          alt: "Architecture showing attested telemetry flowing from a trusted context oracle through a prover and zero-knowledge proof to a verifier.",
          caption:
            "Authentication flow · The prover uses attested context and a zero-knowledge proof for verification.",
        },
      ],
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
      collage: [
        {
          src: "/images/achievements/genspark/01-award-portrait.png",
          alt: "Pratik Samanta holding the GenSpark 1.0 third-place trophy and certificate.",
        },
        {
          src: "/images/achievements/genspark/02-presentation.png",
          alt: "Pratik presenting a Go To Market Strategy at GenSpark 1.0.",
        },
        {
          src: "/images/achievements/genspark/03-trophy-certificates.png",
          alt: "GenSpark 1.0 third-place trophy and certificates of achievement.",
        },
        {
          src: "/images/achievements/genspark/04-award-ceremony.png",
          alt: "Pratik Samanta receiving an award on stage with event organizers.",
        },
        {
          src: "/images/achievements/genspark/05-team-photo.png",
          alt: "Pratik and a teammate holding their GenSpark 1.0 certificates.",
        },
      ],
    },
    {
      id: "ach-triwizard-tracks",
      event: "Triwizard Trials",
      award: "GenAI Track Winner · Agentic AI Track 2nd Runner-up",
      badge: "GenAI Winner · Agentic AI 2nd Runner-up",
      category: "AI Track",
      collage: [
        {
          src: "/images/achievements/triwizard/01-winning-team.png",
          alt: "Triwizard Trials team holding the blue winner's trophy.",
        },
        {
          src: "/images/achievements/triwizard/02-team-trophy.png",
          alt: "Three Triwizard Trials teammates seated together with their trophy and medals.",
        },
        {
          src: "/images/achievements/triwizard/03-trophy-medals.jpeg",
          alt: "Triwizard Trials trophy displayed with two team medals.",
        },
      ],
    },
    {
      id: "ach-hack-arena",
      event: "Hack Arena 2.0",
      award: "Kolkata Zonals 2nd Place and Delhi Grand Finale 5th Place",
      badge: "Zonals 2nd · Finale 5th",
      category: "Hackathon",
      collage: [
        {
          src: "/images/achievements/hack-arena-2.0/01-event-portrait.png",
          alt: "Pratik at the Hack Arena 2.0 event banner.",
        },
        {
          src: "/images/achievements/hack-arena-2.0/02-award-ceremony.png",
          alt: "Hack Arena 2.0 participants holding their certificates at the award ceremony.",
        },
        {
          src: "/images/achievements/hack-arena-2.0/03-participation-cards.png",
          alt: "Hack Arena 2.0 participation cards displayed in front of laptop screens.",
        },
        {
          src: "/images/achievements/hack-arena-2.0/04-certificates.png",
          alt: "Hack Arena 2.0 certificates of appreciation.",
        },
        {
          src: "/images/achievements/hack-arena-2.0/05-team-photo.png",
          alt: "Hack Arena 2.0 teammates posing together at the event.",
        },
      ],
    },
  ],

  pianoCovers: [
    {
      title: "Tum Hi Aana",
      url: "https://www.instagram.com/p/CcHf98llK8gqzfsrpY8Xzt896JwObDelWJA34o0/?cnvx=MTNzb3E1djFjc2lpZw==",
    },
    {
      title: "Main Rahoon Ya Na Rahoon",
      url: "https://www.instagram.com/reel/CjfKcb7sMXnMUiF6MqiTdKwIJY00iFPHPK7HXs0/?avpt=MTR0cGhsN3dybnkzdA==",
    },
    {
      title: "Pehle Bhi Mein",
      url: "https://www.instagram.com/reel/C1wpX84RZGcodk50vtt0O8Vd6r5jJaJLqOFvaw0/?hvrq=bmlzaG9zdnBxYzRh",
    },
    {
      title: "Humnava Mere",
      url: "https://www.instagram.com/reel/DhKam01h0nP4NLLWLv0_EPd9wjHJxVuTz1f7700/?bqrl=MTltYmhpdG9lNnJubA==",
    },
  ],

  poetry: [
    {
      id: "beneath-the-silence",
      romanNumeral: "I",
      title: "Beneath the Silence",
      text: `The day we stopped being us,
We unwrote our story
The days of forever ended !
And our paths no longer crossed.

After the last Sunset,
When the stars fell quiet
We faded like the autumn leaves,
Leaving behind the remnants of us.

The warmth which we once shared,
Turned pale with growing silence
Maybe in another lifetime, we could fulfill
The chapters left unfinished.....`,
      writtenNote: "~ Pratik",
    },
    {
      id: "strings-of-life",
      romanNumeral: "II",
      title: "Strings of Life",
      text: `The strings that's binds us all,
Woven through its tales,
Left somewhere unsaid,
Beneath the endless skies.

Some live in memories,
While some wander around,
Chasing the melodies,
That fade away, leaving echoes.`,
      writtenNote: "~ Pratik",
    },
    {
      id: "faded-reflections",
      romanNumeral: "III",
      title: "Faded Reflections",
      text: `Warmth once bloomed in glances.
Now, shadows fall apart tumultuously.
With each footstep, I search
for the lost reflections of the past.

A wordless scream mocks me,
by deafening the echoes of the past.
Walking down the faded bruise,
with grief scribbled all around.`,
      writtenNote: "~ Pratik",
    },
    {
      id: "shades-of-darkness",
      romanNumeral: "IV",
      title: "Shades of darkness",
      text: `At the end of a bright day,
What prevails is darkness!
Brightness fades away gradually,
But darkness remains.....

Everyone guides us in bright light
But only a few stays with us,
In the darkest of nights
When the lights are not bright!

When there is silence all over....
Be yourself and dedicate that hour,
For a better tomorrow
Which would only be yours !!`,
      writtenNote: "~ Pratik",
    },
    {
      id: "retreating-wave-of-life",
      romanNumeral: "V",
      title: "Retreating Wave of Life",
      text: `Life's like a sea with retreating waves,
The further you go, the more you realise!!
The turbulency of the waves,
And the strenuous efforts required to survive.

And the moment the sea becomes still,
Life feels to be futile!
And nothing seems pleasing,
Until somehow you get used to it,

One day the waves will cease,
And there would be silence all over;
That time you'll hear a shrill note
And it's the aura of Life !!`,
      writtenNote: "~ Pratik",
    },
    {
      id: "from-together-to-apart",
      romanNumeral: "VI",
      title: "From Together to Apart",
      text: `Turning off the lights,
And cherishing the moments we all had Once upon a time when we lived,
And enjoyed each other's company !

Now the lights are dim,
And it's that time when priority
Takes the centre stage !
Leaving behind everything else.

Friends turn strangers,
And memories fade to a gloomy past !
Each step leading to a distant tomorrow,
Closing down the rich bonds we shared !`,
      writtenNote: "~ Pratik",
    },
  ],
};
