/**
 * Structured Certificates & Credentials Archive
 * All metadata is sourced directly from the certificate files in /public/certificates/.
 * Empty optional fields are omitted in the UI rather than fabricated.
 */

export const certificatesData = [
  {
    id: 'simplilearn-ml-python',
    title: 'Machine Learning Using Python',
    issuer: 'Simplilearn SkillUP',
    issueDate: '2026-03-28',
    displayDate: 'Mar 28, 2026',
    expirationDate: '',
    credentialId: '78143265',
    verificationUrl: '',
    certificateType: 'Certificate of Completion',
    category: 'Artificial Intelligence',
    skills: ['Machine Learning', 'Python', 'Predictive Modeling'],
    description:
      'Completed the Machine Learning Using Python online course, strengthening practical foundations in Python-based ML workflows.',
    fileUrl: '/certificates/certificate-04.jpeg',
    fileType: 'image',
    featured: true,
  },
  {
    id: 'mindluster-operating-systems',
    title: 'Operating Systems',
    issuer: 'Mind Luster',
    issueDate: '2026-02-05',
    displayDate: 'Feb 05, 2026',
    expirationDate: '',
    credentialId: 'c6d9bf72',
    verificationUrl: '',
    certificateType: 'Certificate of Achievement',
    category: 'Other',
    skills: ['Operating Systems', 'System Architecture', 'Process Management'],
    description:
      'Completed the Operating Systems course covering core OS architecture, scheduling, and system-level concepts.',
    fileUrl: '/certificates/certificate-01.jpeg',
    fileType: 'image',
    featured: false,
  },
  {
    id: 'google-cloud-genai-studio',
    title: 'Introduction to Generative AI Studio',
    issuer: 'Google Cloud · Simplilearn SkillUP',
    issueDate: '2026-01-16',
    displayDate: 'Jan 16, 2026',
    expirationDate: '',
    credentialId: '4938112',
    verificationUrl: '',
    certificateType: 'Declaration of Completion',
    category: 'Cloud Computing',
    skills: ['Generative AI Studio', 'Google Cloud', 'AI Workflows'],
    description:
      'Completed the Google Cloud course Introduction to Generative AI Studio via Simplilearn SkillUP.',
    fileUrl: '/certificates/certificate-05.jpeg',
    fileType: 'image',
    featured: false,
  },
  {
    id: 'tata-forage-genai-analytics',
    title: 'GenAI Powered Data Analytics Job Simulation',
    issuer: 'Tata · Forage',
    issueDate: '2026-01-01',
    displayDate: 'Jan 01, 2026',
    expirationDate: '',
    credentialId: '',
    verificationUrl: '',
    certificateType: 'Certificate of Completion',
    category: 'Data Science',
    skills: [
      'Exploratory Data Analysis',
      'Risk Profiling',
      'AI Delinquency Prediction',
      'Data Storytelling',
    ],
    description:
      'Completed practical simulation tasks in exploratory data analysis, risk profiling, predicting delinquency with AI, and business data storytelling.',
    fileUrl: '/certificates/certificate-02.jpeg',
    fileType: 'image',
    featured: true,
  },
  {
    id: 'hackerrank-java-basic',
    title: 'Java (Basic)',
    issuer: 'HackerRank',
    issueDate: '2025-12-16',
    displayDate: 'Dec 16, 2025',
    expirationDate: '',
    credentialId: 'AD35B984DB90',
    verificationUrl: '',
    certificateType: 'Certificate of Accomplishment',
    category: 'Programming',
    skills: ['Java', 'Object-Oriented Programming', 'Problem Solving'],
    description:
      'Passed the HackerRank Java (Basic) skill certification assessment.',
    fileUrl: '/certificates/certificate-06.jpeg',
    fileType: 'image',
    featured: true,
  },
  {
    id: 'hp-life-ai-beginners',
    title: 'AI for Beginners',
    issuer: 'HP LIFE · HP Foundation',
    issueDate: '2025-10-13',
    displayDate: 'Oct 13, 2025',
    expirationDate: '',
    credentialId: '51717830-8804-4786-bccc-41e7429adf93',
    verificationUrl: '',
    certificateType: 'Certificate of Completion',
    category: 'Artificial Intelligence',
    skills: [
      'Artificial Intelligence',
      'Data in AI',
      'AI Ethics',
      'Business Applications',
    ],
    description:
      'Completed the HP LIFE online course on key AI concepts, business applications, the role of data, and ethical implications.',
    fileUrl: '/certificates/certificate-08.jpeg',
    fileType: 'image',
    featured: false,
  },
  {
    id: 'talrop-industrial-visit',
    title: 'Industrial Visit — IT Head Office',
    issuer: 'Talrop',
    issueDate: '2025-03-15',
    displayDate: 'Mar 15, 2025',
    expirationDate: '',
    credentialId: '',
    verificationUrl: '',
    certificateType: 'Certificate of Participation',
    category: 'Other',
    skills: ['Industry Exposure', 'IT Operations'],
    description:
      'Actively participated in the Industrial Visit conducted by Talrop at Talrop IT Head Office, Maradu, Kochi.',
    fileUrl: '/certificates/certificate-03.jpeg',
    fileType: 'image',
    featured: false,
  },
  {
    id: 'codsoft-python-internship',
    title: 'Python Programming Virtual Internship',
    issuer: 'CodSoft',
    issueDate: '2025-01-28',
    displayDate: 'Jan 28, 2025',
    expirationDate: '',
    credentialId: '944c82c',
    verificationUrl: '',
    certificateType: 'Certificate of Completion',
    category: 'Programming',
    skills: ['Python', 'Project Implementation', 'Software Development'],
    description:
      'Completed a 4-week virtual internship program in Python Programming at CodSoft (25/12/2024 to 25/01/2025).',
    fileUrl: '/certificates/certificate-07.jpeg',
    fileType: 'image',
    featured: false,
  },
  {
    id: 'cisco-python-essentials-1',
    title: 'Python Essentials 1',
    issuer: 'Cisco Networking Academy · OpenEDG Python Institute',
    issueDate: '2024-12-19',
    displayDate: 'Dec 19, 2024',
    expirationDate: '',
    credentialId: '',
    verificationUrl: '',
    certificateType: 'Statement of Achievement',
    category: 'Programming',
    skills: [
      'Python 3',
      'Algorithmic Thinking',
      'Python Standard Library',
      'Debugging',
    ],
    description:
      'Achieved student-level credential for completing Python Essentials 1, covering Python 3 design, debugging, refactoring, and the Standard Library.',
    fileUrl: '/certificates/certificate-09.jpeg',
    fileType: 'image',
    featured: false,
  },
];

export function isValidExternalUrl(url) {
  if (!url || typeof url !== 'string') return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
