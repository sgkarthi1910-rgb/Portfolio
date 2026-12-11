import { personalInfo, experienceData } from './portfolioData';
import { certificatesData } from './certificates';

/**
 * Structured, ATS-friendly Resume Data
 * Derived from verified portfolioData.js and certificates.js entries.
 */
export const resumeData = {
  lastUpdated: 'December 2026',
  files: {
    atsPdf: '/resume/Selva_Guru_Karthikeyan_ATS_Resume.pdf',
    atsDocx: '/resume/Selva_Guru_Karthikeyan_ATS_Resume.docx',
    visualPdf: '/resume/Selva_Guru_Karthikeyan_Visual_Resume.pdf',
  },
  header: {
    name: personalInfo.name,
    title: 'Artificial Intelligence & Data Science Undergraduate | Discord Bot & Software Developer',
    email: personalInfo.email,
    location: personalInfo.location,
    github: personalInfo.github,
    linkedin: personalInfo.linkedin,
    portfolio: 'https://github.com/sgkarthi1910-rgb',
  },
  summary:
    'Artificial Intelligence & Data Science undergraduate (2024–2028) experienced in building Python machine learning pipelines, Discord automation systems, Electron desktop utilities, and cross-platform mobile and web applications. Focused on modular software architecture, reliable backend persistence, and clean user experiences.',
  skills: [
    {
      label: 'Programming Languages',
      items: ['Python', 'Kotlin', 'TypeScript', 'JavaScript', 'Java (Basic)', 'HTML5', 'CSS3'],
    },
    {
      label: 'Frontend & Mobile',
      items: ['React 19', 'Next.js', 'React Native', 'Expo', 'Flutter', 'Tailwind CSS', 'NativeWind'],
    },
    {
      label: 'Backend & Databases',
      items: ['Node.js', 'Firebase Auth', 'Better Auth', 'Cloud Firestore', 'MongoDB', 'aiosqlite', 'SQLite'],
    },
    {
      label: 'AI, Data Science & Automation',
      items: ['Scikit-Learn', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Exploratory Data Analysis (EDA)', 'discord.py', 'Electron'],
    },
    {
      label: 'Developer Tools',
      items: ['Git', 'GitHub', 'Discord Developer Portal', 'Docker', 'Vitest'],
    },
  ],
  experience: [
    {
      role: 'Python Programming Virtual Intern',
      organization: 'CodSoft',
      period: 'Dec 2024 – Jan 2025',
      bullets: [
        'Completed a 4-week virtual internship program in Python programming, delivering assigned software tasks and project implementations.',
      ],
    },
    ...experienceData.map((exp) => ({
      role: exp.role,
      organization: exp.organization,
      period: exp.period,
      bullets: exp.bullets,
    })),
  ],
  projects: [
    {
      title: 'NOVA — AI-Powered Universal Desktop Assistant for Windows',
      stack: 'Electron, React 19, TypeScript, Tailwind CSS, SQLite (sql.js), Vitest',
      url: 'https://github.com/sgkarthi1910-rgb',
      bullets: [
        'Built a Spotlight-inspired Windows desktop command center toggled globally via Alt+Space with voice-to-text input.',
        'Implemented persistent local SQLite (sql.js) indexing for full content search across PDFs, Word, Excel, CSV, and code files.',
        'Engineered safety-first file automation featuring line-by-line diff previews, Recycle Bin deletion, and one-click undo backups.',
      ],
    },
    {
      title: 'SMP Server Management Discord Bot',
      stack: 'Python, discord.py, aiosqlite, aiohttp, Source RCON, TCP SLP / RakNet',
      url: 'https://github.com/sgkarthi1910-rgb/Minecraft_bot',
      bullets: [
        'Architected a production Discord management bot supporting 600 functional slash and prefix commands across 12 cogs.',
        'Implemented native async TCP Server List Ping (SLP), RakNet UDP, and Source RCON protocols.',
        'Built an 8-tier staff hierarchy security pipeline backed by persistent aiosqlite (WAL mode) and an automated unittest suite.',
      ],
    },
    {
      title: 'Alpha-bot — Modular Discord Administration & Automation Bot',
      stack: 'Python, discord.py, aiosqlite, aiohttp, Pillow, Docker',
      url: 'https://github.com/sgkarthi1910-rgb/Alpha-bot',
      bullets: [
        'Developed a modular 7-cog Discord administration bot with automated welcome/farewell embeds and SQLite-persisted scheduled announcements.',
        'Created a redemption code manager with automated expiration monitoring and a 90-pull pity simulator.',
      ],
    },
    {
      title: 'Krishi AgroAssist — Multilingual Agricultural AI Mobile App',
      stack: 'React Native, Expo, TypeScript, NativeWind, Tailwind CSS, Expo AV',
      url: 'https://github.com/sgkarthi1910-rgb',
      bullets: [
        'Developed a multimodal agricultural assistant for the Smart India Hackathon featuring Malayalam vernacular keyboard support.',
        'Integrated Expo AV voice note recording, camera-based crop consultation, and real-time offline connectivity detection.',
      ],
    },
    {
      title: 'Wine Quality Prediction & Exploratory Data Analysis Pipeline',
      stack: 'Python, Scikit-Learn, Pandas, NumPy, Matplotlib, Seaborn',
      url: 'https://github.com/sgkarthi1910-rgb',
      bullets: [
        'Conducted exploratory data analysis across 11 physicochemical attributes using correlation heatmaps and feature distributions.',
        'Built a Random Forest classification pipeline with StandardScaler normalization and GridSearchCV cross-validation.',
      ],
    },
  ],
  education: [
    {
      sno: 1,
      degree: 'B.Tech in Artificial Intelligence and Data Science',
      institution: 'Ramco Institute of Technology',
      period: '2024 – 2028',
      score: '7.58 CGPA',
      details: 'Pursuing 3rd year · Coursework: AI, Data Science, Machine Learning, DBMS',
    },
    {
      sno: 2,
      degree: 'Higher Secondary (HSC)',
      institution: 'Sri Jayendra Saraswati Swamigal Golden Jubilee Higher Secondary School',
      period: '2024',
      score: '85%',
      details: '',
    },
    {
      sno: 3,
      degree: 'SSLC',
      institution: 'Sri Jayendra Saraswati Swamigal Golden Jubilee Higher Secondary School',
      period: '2022',
      score: '92%',
      details: '',
    },
  ],
  certifications: certificatesData.map((c) => ({
    title: c.title,
    issuer: c.issuer,
    date: c.displayDate,
    credentialId: c.credentialId,
  })),
};
