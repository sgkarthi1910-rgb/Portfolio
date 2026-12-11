export const personalInfo = {
  name: "Selva Guru Karthikeyan P",
  shortName: "Selva Guru",
  initials: "SGK",
  title: "AI & Data Science Student · Discord Bot & Software Developer",
  tagline: "I build practical machine learning pipelines, cross-platform mobile apps, and clean graphical interfaces that connect data-driven systems with thoughtful user experience.",
  location: "Tamil Nadu, India",
  timezone: "IST (UTC +5:30)",
  email: "sgkarthi1910@gmail.com",
  phone: "",
  github: "https://github.com/sgkarthi1910-rgb",
  linkedin: "https://www.linkedin.com/in/selva-guru-karthikeyan-409a43376",
  discord: "https://discord.com/users/1192870797191159829",
  twitter: "",
  availableForHire: true,
  status: "Open for Internships & Opportunities",
  bio: [
    "I am an Artificial Intelligence & Data Science undergraduate (2024–2028) with a strong focus on GUI architecture and graphics design. I enjoy working where machine learning meets everyday usability.",
    "On the engineering side, I build data science and classification pipelines in Python, develop cross-platform mobile applications with Flutter and React Native, and ship full-stack web apps with React and TypeScript.",
    "On the design side, I craft clean interfaces, component systems, and visual assets in Figma and Adobe Photoshop. My goal is to build software that is technically sound under the hood and effortless to use on the surface."
  ],
  approach: "Start with the user problem and data reality, keep the architecture modular and type-safe, and iterate on visual hierarchy until every interaction feels deliberate.",
  goals: "Seeking opportunities in AI/ML engineering, frontend or mobile development, and UI/UX design systems where I can contribute to real-world products.",
  focusAreas: [
    "Discord Bot Development (discord.py)",
    "Machine Learning & Exploratory Data Analysis",
    "GUI Architecture & Design Systems",
    "Cross-Platform Mobile Apps (Flutter & React Native)",
    "Modern Web Interfaces (React & TypeScript)"
  ]
};

export const skillsData = [
  {
    category: "Programming Languages",
    icon: "Terminal",
    skills: [
      { name: "Python", note: "Data Science & ML", icon: "Terminal" },
      { name: "Kotlin", note: "Android & JVM", icon: "Code2" },
      { name: "TypeScript", note: "Type-Safe Web & Mobile", icon: "FileCode" },
      { name: "JavaScript", note: "ES6+ & Node.js", icon: "Code2" },
      { name: "HTML5 & CSS3", note: "Semantic Markup & Layout", icon: "Layers" }
    ]
  },
  {
    category: "Frontend Development",
    icon: "Globe",
    skills: [
      { name: "React 19", note: "Component Architecture", icon: "Atom" },
      { name: "Next.js", note: "Web Applications", icon: "Globe" },
      { name: "Tailwind CSS", note: "Utility-First Styling", icon: "Palette" },
      { name: "NativeWind", note: "Mobile Styling", icon: "Palette" }
    ]
  },
  {
    category: "Backend Development",
    icon: "Server",
    skills: [
      { name: "Node.js", note: "Server Runtime", icon: "Server" },
      { name: "Firebase Auth", note: "User Authentication", icon: "ShieldCheck" },
      { name: "Better Auth", note: "Session Management", icon: "ShieldCheck" }
    ]
  },
  {
    category: "Database Technologies",
    icon: "Database",
    skills: [
      { name: "Cloud Firestore", note: "Real-Time NoSQL", icon: "Database" },
      { name: "MongoDB", note: "Document Storage", icon: "Database" },
      { name: "Firebase Cloud Storage", note: "Media & Asset Storage", icon: "HardDrive" }
    ]
  },
  {
    category: "Frameworks and Libraries",
    icon: "Boxes",
    skills: [
      { name: "Flutter", note: "Cross-Platform Mobile", icon: "Globe" },
      { name: "React Native & Expo", note: "Mobile Apps & Expo AV", icon: "Bot" },
      { name: "Scikit-Learn", note: "Classification & Tuning", icon: "Cpu" },
      { name: "Pandas & NumPy", note: "Data Manipulation", icon: "Network" },
      { name: "Matplotlib & Seaborn", note: "Data Visualization", icon: "Sparkles" }
    ]
  },
  {
    category: "Development Tools",
    icon: "GitBranch",
    skills: [
      { name: "Git & GitHub", note: "Version Control", icon: "GitBranch" },
      { name: "Discord Developer Portal", note: "Bot & App Integration", icon: "Bot" }
    ]
  },
  {
    category: "Other Technical Skills",
    icon: "Cpu",
    skills: [
      { name: "Exploratory Data Analysis (EDA)", note: "Heatmaps & Distributions", icon: "Network" },
      { name: "Design Systems & Tokens", note: "Typography & Consistency", icon: "Boxes" },
      { name: "Visual Identity & Graphic Assets", note: "Brand & Interface Graphics", icon: "Sparkles" }
    ]
  }
];

export const projectsData = [
  {
    id: "krishi-agro-assist",
    title: "Krishi AgroAssist - Multilingual Agricultural AI Mobile App",
    category: "Mobile & Web Apps",
    badge: "SIH Hackathon",
    description: "A multimodal agricultural mobile assistant designed for farmers, featuring multilingual interaction, voice assistance, and camera-based crop disease consultation.",
    fullDescription: "Developed for the Smart India Hackathon to assist farmers with accessible agricultural intelligence. Engineered with React Native, Expo, and NativeWind, featuring native Malayalam vernacular keyboard integration, audio voice note recording via Expo AV, camera-enabled leaf/crop condition diagnosis, and offline connectivity indicators.",
    technologies: ["React Native", "Expo", "TypeScript", "NativeWind", "Tailwind CSS", "Expo AV", "Lucide Icons"],
    metrics: "Multimodal Voice & Camera Assistant",
    image: "/projects/krishi-agro.jpg",
    demoUrl: "https://github.com/sgkarthi1910-rgb",
    githubUrl: "https://github.com/sgkarthi1910-rgb",
    highlights: [
      "Custom vernacular virtual keyboard support (Malayalam) for regional accessibility",
      "Audio recording and voice query input for hands-free farmer usability",
      "Camera capture and image attachment integration for crop disease consultation",
      "Real-time network connectivity detection with graceful offline messaging state"
    ]
  },
  {
    id: "ai-business-assistant",
    title: "AI Advertising & Fundraising Assistant for Small Businesses",
    category: "AI & Machine Learning",
    badge: "Full-Stack Web",
    description: "An end-to-end business growth engine leveraging AI for automated marketing content generation, campaign planning, and community fundraising support.",
    fullDescription: "A full-stack platform built with React 19, TypeScript, and Express in a Turborepo monorepo. It features a resource-aware AI growth manager that plans marketing campaigns based on budget and skill constraints, coupled with an interactive community fundraising pitch portal, skill matching, and social media posting workflows.",
    technologies: ["React 19", "TypeScript", "Tailwind CSS", "TanStack Router", "Node.js", "Express", "tRPC", "Better Auth", "MongoDB", "Turborepo"],
    metrics: "Type-Safe Full-Stack Monorepo",
    image: "/projects/ai-business.jpg",
    demoUrl: "https://github.com/sgkarthi1910-rgb",
    githubUrl: "https://github.com/sgkarthi1910-rgb",
    highlights: [
      "Automated marketing content generator and social media campaign planner",
      "Community-driven fundraising portal supporting milestone tracking and skill collaboration",
      "Type-safe end-to-end communication via tRPC with React 19 and Express",
      "Clean modern UI with Tailwind CSS and Radix UI accessible component primitives"
    ]
  },
  {
    id: "wine-quality-ml",
    title: "Wine Quality Prediction & Exploratory Data Analysis Pipeline",
    category: "Data Science & Analytics",
    badge: "Machine Learning",
    description: "An automated machine learning classification and exploratory data analysis pipeline evaluating physicochemical properties to predict quality ratings.",
    fullDescription: "An end-to-end data science study analyzing 11 physicochemical attributes (alcohol, volatile acidity, sulphates, etc.). Implements comprehensive exploratory data analysis (EDA) with correlation heatmaps, feature distribution plots, StandardScaler preprocessing, Random Forest classification, and hyperparameter tuning with GridSearchCV.",
    technologies: ["Python", "Scikit-Learn", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    metrics: "Random Forest & GridSearchCV Tuning",
    image: "/projects/wine-ml.jpg",
    demoUrl: "https://github.com/sgkarthi1910-rgb",
    githubUrl: "https://github.com/sgkarthi1910-rgb",
    highlights: [
      "Exploratory Data Analysis with correlation heatmaps and feature distributions",
      "StandardScaler normalization with 80:20 train-test stratification",
      "Random Forest Classifier tuned via GridSearchCV cross-validation",
      "Feature importance evaluation identifying key chemical drivers of quality"
    ]
  },
  {
    id: "alpha-discord-bot",
    title: "Alpha-bot — Modular Discord Administration & Automation Bot",
    category: "Discord Bots & Automation",
    badge: "Python · discord.py",
    description: "A modular Python Discord administration bot built with discord.py and aiosqlite for online communities, featuring automated welcomes, scheduled announcements, redemption code tracking, moderation, and reward simulation.",
    fullDescription: "Engineered in Python using discord.py 2.x, aiosqlite, aiohttp, and Pillow with a modular 7-cog architecture. Includes automated welcome/farewell embeds, SQLite-persisted scheduled announcements, redemption code tracking with auto-expiration, role-hierarchy moderation with audit logs, and a 90-pull pity probability simulator.",
    technologies: ["Python", "discord.py", "aiosqlite", "aiohttp", "Pillow", "Docker"],
    metrics: "7 Modular Cogs · SQLite Persistence",
    image: "/projects/alpha-bot.jpg",
    demoUrl: "https://github.com/sgkarthi1910-rgb/Alpha-bot",
    githubUrl: "https://github.com/sgkarthi1910-rgb/Alpha-bot",
    highlights: [
      "Modular 7-cog architecture for administration, announcements, moderation, and community tools",
      "Automated welcome/farewell embeds and SQLite-backed scheduled announcement dispatcher",
      "Redemption code manager with automated expiration monitoring",
      "Role-hierarchy moderation suite with audit logging and persistent SQLite state"
    ]
  },
  {
    id: "smp-discord-management-bot",
    title: "SMP Server Management Discord Bot",
    category: "Discord Bots & Automation",
    badge: "Python · discord.py",
    description: "A production-grade Discord management bot built with Python and discord.py featuring 600 functional commands, native TCP SLP/RakNet/Source RCON protocols, and an 8-tier staff hierarchy.",
    fullDescription: "Built in Python 3.11+ using discord.py 2.x and Async SQLite (aiosqlite in WAL mode) for multiplayer server communities. Implements 600 functional slash and prefix commands across moderation, tickets, music, leveling, giveaways, and live server integration using native async TCP Server List Ping (SLP), RakNet UDP, and Source RCON protocols.",
    technologies: ["Python", "discord.py", "aiosqlite", "aiohttp", "Source RCON", "TCP SLP / RakNet"],
    metrics: "600 Commands · 8-Tier Hierarchy",
    image: "/projects/minecraft-bot.jpg",
    demoUrl: "https://github.com/sgkarthi1910-rgb/Minecraft_bot",
    githubUrl: "https://github.com/sgkarthi1910-rgb/Minecraft_bot",
    highlights: [
      "600 functional commands organized into structured slash command groups and prefix dispatch",
      "Native async TCP Server List Ping (SLP), RakNet UDP, and Source RCON protocol integration",
      "8-level staff role hierarchy and security validation pipeline with persistent aiosqlite WAL storage",
      "Automated unittest suite validating the command catalog, permissions, database backups, and protocols"
    ]
  },
  {
    id: "nova-desktop-assistant",
    title: "NOVA — AI-Powered Universal Desktop Assistant for Windows",
    category: "Desktop & AI",
    badge: "Electron · React 19",
    description: "A Spotlight-inspired AI desktop command center and whole-laptop file search engine for Windows built with Electron, React 19, TypeScript, and local SQLite indexing.",
    fullDescription: "An Electron (v44) and React 19 desktop assistant toggled globally via Alt+Space. Indexes authorized Windows folders into a persistent local SQLite (sql.js) database for instant metadata and document content search (.pdf, .docx, .xlsx, .csv, code), paired with safe natural-language computer control featuring diff previews, Recycle Bin deletion, and one-click undo backups.",
    technologies: ["Electron", "React 19", "TypeScript", "Tailwind CSS", "SQLite (sql.js)", "Vitest"],
    metrics: "Alt+Space Spotlight · Local SQLite Index",
    image: "/projects/nova-assistant.jpg",
    demoUrl: "https://github.com/sgkarthi1910-rgb",
    githubUrl: "https://github.com/sgkarthi1910-rgb",
    highlights: [
      "Global Alt+Space Spotlight-style floating AI bar with voice-to-text input and live status feedback",
      "Persistent local SQLite (sql.js) indexing with full content search across PDFs, Word, Excel, and code",
      "Safety-first computer control with line-by-line diff previews, Recycle Bin deletion, and automatic backups",
      "Modular AI layer supporting offline heuristic planning alongside OpenAI, Gemini, Claude, Groq, and Ollama"
    ]
  },
  {
    id: "community-telemetry-android-app",
    title: "Multiplayer Server Telemetry & Community Android App",
    category: "Mobile & Web Apps",
    badge: "Kotlin · Jetpack Compose",
    description: "A Kotlin and Jetpack Compose community Android app featuring live TCP server telemetry, active player roster, Discord member counts, and store packs.",
    fullDescription: "A Kotlin and Jetpack Compose Android application (v1.7) paired with a Node.js backend and server plugin webhook integration. Retrieves live server status, latency, and MOTD via native TCP Server List Ping (SLP) and receives authoritative player playtime and leaderboard stats through a secured webhook.",
    technologies: ["Kotlin", "Jetpack Compose", "Android SDK", "Node.js", "TCP SLP", "Firebase"],
    metrics: "Android APK v1.7 · Live Server Telemetry",
    image: "/projects/mc-app.jpg",
    demoUrl: "https://github.com/sgkarthi1910-rgb/MC-App",
    githubUrl: "https://github.com/sgkarthi1910-rgb/MC-App",
    highlights: [
      "Native Android application built with Kotlin, Jetpack Compose, and Google Services",
      "Real-time server status, player count, latency, and MOTD via native TCP Server List Ping (SLP)",
      "Secured plugin webhook endpoint for playtime rewards and leaderboard synchronization",
      "Live Discord member counts, active player roster, and Discord-linked store packs"
    ]
  },
  {
    id: "flutter-student-management",
    title: "Student Management & Cloud Authentication App",
    category: "Mobile & Web Apps",
    badge: "Flutter & Firebase",
    description: "A cross-platform mobile application delivering real-time student record management, cloud synchronization, and role-based user authentication.",
    fullDescription: "Built with Flutter and Dart, connecting directly to Google Firebase backend services. Provides user login and signup flows with Firebase Auth, live reactive synchronization of student directory records using Cloud Firestore, and cloud asset storage for student profile media.",
    technologies: ["Flutter", "Dart", "Firebase Auth", "Cloud Firestore", "Firebase Storage", "Provider"],
    metrics: "Real-Time Cloud Synchronization",
    image: "/projects/student-app.jpg",
    demoUrl: "https://github.com/sgkarthi1910-rgb",
    githubUrl: "https://github.com/sgkarthi1910-rgb",
    highlights: [
      "Firebase Authentication for secure email and password sign-in flows",
      "Real-time NoSQL document CRUD operations using Cloud Firestore",
      "Cloud file upload and profile picture handling with Firebase Storage",
      "Reactive architecture with Provider for predictable UI state updates"
    ]
  }
];

export const experienceData = [
  {
    role: "Discord Bot Developer",
    organization: "Community & Server Automation Bots (Python / discord.py)",
    period: "2025 – 2026",
    type: "Specialization",
    description: "Architected and shipped production-grade Discord administration and community automation bots using Python, discord.py 2.x, and Async SQLite (aiosqlite).",
    bullets: [
      "Engineered a 600-command server management bot with an 8-tier staff hierarchy and native TCP SLP, RakNet UDP, and Source RCON protocols.",
      "Built Alpha-bot with 7 modular cogs for automated welcome/farewell embeds, SQLite-persisted scheduled announcements, redemption code tracking, and role-hierarchy moderation.",
      "Implemented persistent WAL-mode SQLite storage, automated unittest suites, and Docker / low-RAM deployment configurations."
    ]
  },
  {
    role: "Mobile & AI Application Developer",
    organization: "Smart India Hackathon (SIH) Project",
    period: "2024",
    type: "Hackathon",
    description: "Developed 'Krishi AgroAssist', an agricultural AI assistant mobile app empowering farmers with vernacular multimodal interaction.",
    bullets: [
      "Engineered an interactive mobile interface using React Native, Expo, and NativeWind with vernacular keyboard support (Malayalam).",
      "Integrated audio recording and voice-based question handling for hands-free farmer accessibility.",
      "Implemented image capture for crop disease consultation and offline connectivity indicators."
    ]
  },
  {
    role: "Flutter & Mobile App Development Intern",
    organization: "Student Management & Cloud System",
    period: "2024",
    type: "Internship",
    description: "Built and architected a cross-platform student record management and authentication mobile application.",
    bullets: [
      "Integrated Firebase Authentication with robust email-based user verification and state persistence.",
      "Engineered real-time CRUD data pipelines connecting Cloud Firestore for student records.",
      "Implemented profile media uploads using Firebase Cloud Storage and reactive UI state with Provider."
    ]
  }
];

export const educationData = [
  {
    degree: "Bachelor of Technology (B.Tech) in Artificial Intelligence & Data Science",
    institution: "Engineering College · Tamil Nadu, India",
    period: "2024 – 2028",
    details: "Core Coursework: Artificial Intelligence, Data Science, Machine Learning, Data Structures & Algorithms, Database Management Systems, and Human-Computer Interaction (HCI) / GUI Design."
  }
];

export const certificationsData = [
  {
    title: "Smart India Hackathon (SIH) Project Developer",
    issuer: "Ministry of Education & AICTE",
    date: "2024",
    badge: "Achievement",
    icon: "Sparkles"
  },
  {
    title: "Machine Learning & Exploratory Data Analysis with Python",
    issuer: "Scikit-Learn, Pandas & Seaborn Pipeline",
    date: "2024",
    badge: "Certification",
    icon: "Terminal"
  },
  {
    title: "Cross-Platform Mobile App Development (Flutter & Firebase)",
    issuer: "Dart, Cloud Firestore & Firebase Auth",
    date: "2024",
    badge: "Certification",
    icon: "Cpu"
  },
  {
    title: "Discord Bot Developer",
    issuer: "Python, discord.py, aiosqlite & Slash Commands",
    date: "2026",
    badge: "Specialization",
    icon: "Bot"
  }
];

export const terminalCommands = {
  help: [
    "Developer CLI Command Deck:",
    "  about        - View Profile (Selva Guru Karthikeyan P)",
    "  skills       - View Technical Skills",
    "  projects     - List Projects",
    "  contact      - Contact & Communication Channels",
    "  education    - Academic Background",
    "  clear        - Clear Terminal Output"
  ],
  about: [
    "Selva Guru Karthikeyan P",
    "Role: AI & Data Science Student | Discord Bot & Software Developer",
    "Location: Tamil Nadu, India",
    "Focus: Machine learning pipelines, mobile apps, and modern visual interfaces."
  ],
  skills: [
    "Languages  : Python, Kotlin, TypeScript, JavaScript, HTML5, CSS3",
    "Frontend   : React 19, Next.js, Tailwind CSS, NativeWind",
    "Backend    : Node.js, Firebase Auth, Better Auth",
    "Databases  : Cloud Firestore, MongoDB, Firebase Storage",
    "Frameworks : Flutter, React Native, Expo, Scikit-Learn, Pandas, NumPy",
    "Tools      : Git, GitHub, Discord Developer Portal"
  ],
  projects: [
    "1. Krishi AgroAssist  - Multilingual Agricultural AI Assistant (SIH)",
    "2. AI Ad & Fund Suite - AI Marketing & Fundraising Platform (React 19)",
    "3. Wine Quality ML    - Machine Learning Classification & EDA Pipeline (Python)",
    "4. Alpha-bot          - Modular Discord Administration Bot (discord.py)",
    "5. SMP Server Bot     - 600-Command Server Management Bot (discord.py)",
    "6. NOVA Assistant     - AI-Powered Windows Desktop Assistant (Electron)",
    "7. Server Companion   - Community Telemetry Android App (Kotlin / Compose)",
    "8. Student Manager    - Flutter & Firebase Mobile Record Management App"
  ],
  contact: [
    "Email    : sgkarthi1910@gmail.com",
    "LinkedIn : linkedin.com/in/selva-guru-karthikeyan-409a43376",
    "Discord  : https://discord.com/users/1192870797191159829",
    "GitHub   : github.com/sgkarthi1910-rgb",
    "Location : Tamil Nadu, India (IST UTC+5:30)"
  ],
  education: [
    "Degree     : B.Tech in Artificial Intelligence & Data Science",
    "Status     : Undergraduate Student (2024 - 2028)",
    "Location   : Tamil Nadu, India"
  ]
};
