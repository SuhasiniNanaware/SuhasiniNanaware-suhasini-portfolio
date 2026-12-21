export { RESUME_FILENAME, RESUME_PDF_PATH } from '../utils/resumeAsset';

export type ProjectCategory = 'all' | 'fullstack' | 'ai' | 'mobile';

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  dotColor: 'primary' | 'secondary';
  showDot: boolean;
  summary?: string;
  subProjects?: {
    name: string;
    bullets: string[];
  }[];
  bullets?: string[];
  bulletColumns?: 1 | 3;
  tags: string[];
  caseStudyId?: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  variant: 'primary' | 'secondary' | 'text';
  icon?: 'external' | 'arrow';
}

export interface ProjectItem {
  id: string;
  title: string;
  shortName: string;
  subtitle?: string;
  categoryLabel: string;
  categories: Exclude<ProjectCategory, 'all'>[];
  description: string;
  pipelineNote?: string;
  researchNote?: string;
  footnote?: string;
  tags: string[];
  featured: boolean;
  mockupType: 'formaai' | 'aegisvision' | 'shivanjali' | 'audittrail' | 'restaurant' | 'devfolio' | 'none';
  mockupUrl?: string;
  mockupBadge?: string;
  links: ProjectLink[];
  footerNote?: string;
  caseStudyId?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  icon: 'terminal' | 'globe' | 'server' | 'database' | 'brain' | 'wrench';
  skills: string[];
}

export interface CaseStudyDetail {
  id: string;
  title: string;
  kicker: string;
  context: string;
  role: string;
  timeline: string;
  overview: string;
  problem: string;
  architecture: {
    layer: string;
    tech: string;
    detail: string;
  }[];
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export const PROFILE = {
  initials: 'SN',
  name: 'Suhasini Nanaware',
  fullName: 'Suhasini Somnath Nanaware',
  roleLine: 'Software Engineer · Full-Stack Development | Java | AI-Integrated Applications',
  availability: 'B.Tech 2027 · Open to Software Engineering Roles (India & Japan)',
  heroHeadlineStart: 'Software Engineer building ',
  heroHeadlineHighlight: 'AI-integrated',
  heroHeadlineEnd: ' applications & scalable systems.',
  heroLead:
    'Software & Mobile Application Development engineering student with internship experience across full-stack web applications, Java programming, REST APIs, and system integration.',
  degree: 'B.Tech — Software & Mobile Application Development',
  degreeLong: 'Bachelor of Technology — Software & Mobile Application Development',
  institution: 'MIT ADT University, Pune',
  graduation: 'Expected 2027',
  graduationYear: '2027',
  cgpa: '7.90 / 10',
  targetRoles:
    'Software Engineer · Full-Stack Developer · Java Developer · Web & AI-Integrated Application Developer',
  japaneseReadiness: 'JLPT N5 attempted (result pending) · Progressing towards JLPT N4',
  email: 'suhasininanaware7@gmail.com',
  githubUrl: 'https://github.com/SuhasiniNanaware',
  githubDisplay: 'github.com/SuhasiniNanaware',
  linkedinUrl: 'https://www.linkedin.com/in/suhasini-nanaware-72116b330',
  linkedinDisplay: 'linkedin.com/in/suhasini-nanaware-72116b330',
  aboutLead:
    'I am a Software & Mobile Application Development engineering student interested in building practical, scalable software solutions. My experience includes full-stack web development, Java programming, REST API integration and AI-integrated applications. I enjoy solving engineering problems, learning new technologies and turning ideas into working products.',
  aboutQuote:
    '“I believe good software is built through strong fundamentals, thoughtful design, continuous learning and practical problem-solving.”',
  interests: [
    { label: 'Full-stack software engineering', icon: 'check' as const },
    { label: 'Backend development', icon: 'check' as const },
    { label: 'Java and object-oriented programming', icon: 'check' as const },
    { label: 'REST APIs and database systems', icon: 'check' as const },
    { label: 'AI-integrated applications', icon: 'check' as const },
    { label: 'Software architecture', icon: 'check' as const },
    { label: 'International engineering opportunities, including Japan', icon: 'globe' as const },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'axlero',
    company: 'Axlero',
    role: 'Web Development Intern',
    period: 'July 2026 – October 2026',
    dotColor: 'primary',
    showDot: true,
    subProjects: [
      {
        name: 'FormaAI',
        bullets: [
          'AI-assisted dynamic form workflows and React Hook Form integration',
          'JWT-based authentication and frontend/backend integration',
          'LangChain and custom AI orchestration',
        ],
      },
      {
        name: 'Audit Trail',
        bullets: [
          'Container-tracking and audit-trail application on the MERN stack',
          'Application workflows and data management',
        ],
      },
    ],
    tags: ['MongoDB', 'Express', 'React', 'Node.js', 'LangChain'],
    caseStudyId: 'formaai',
  },
  {
    id: 'codveda',
    company: 'Codveda',
    role: 'Java Development Intern',
    period: 'February 2026 – March 2026',
    dotColor: 'secondary',
    showDot: true,
    summary: 'Completed core Java development assignments and data-structure exercises:',
    bullets: [
      'Banking application',
      'Employee management',
      'Binary search tree',
      'Library management',
      'Number guessing game',
      'Factorial & programming exercises',
    ],
    bulletColumns: 3,
    tags: ['Java', 'OOP', 'Data Structures'],
  },
  {
    id: 'svavas',
    company: 'SVAVAS',
    role: 'Web Development Intern',
    period: 'June 2025 – August 2025',
    dotColor: 'secondary',
    showDot: true,
    bullets: [
      'Built product slider components for web interfaces',
      'Identified and resolved frontend UI bugs with mentor guidance',
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
  },
  {
    id: 'micro-it',
    company: 'Micro Information Technology',
    role: 'Web Development Intern',
    period: 'May 2025 – June 2025',
    dotColor: 'secondary',
    showDot: false,
    summary:
      'Completed a foundational web development internship focused on core web workflows.',
    tags: ['Web Development'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'formaai',
    title: 'FormaAI — AI-Augmented Dynamic Form Engine',
    shortName: 'FormaAI',
    subtitle: 'AI-Augmented Dynamic Form Engine',
    categoryLabel: 'Full-Stack Development | AI Integration',
    categories: ['fullstack', 'ai'],
    description:
      'An AI-assisted dynamic form application developed during the Axlero internship, combining full-stack web development with React Hook Form, JWT authentication, and LangChain orchestration.',
    tags: ['MongoDB', 'Express.js', 'React.js', 'TypeScript', 'React Hook Form', 'JWT', 'LangChain'],
    featured: true,
    mockupType: 'formaai',
    mockupUrl: 'forma-ai-mu.vercel.app',
    mockupBadge: 'Axlero',
    links: [
      { label: 'Live Demo', href: 'https://forma-ai-mu.vercel.app/', variant: 'primary', icon: 'external' },
      { label: 'GitHub Repository', href: 'https://github.com/SuhasiniNanaware/FormaAI', variant: 'secondary' },
    ],
    caseStudyId: 'formaai',
  },
  {
    id: 'aegisvision',
    title: 'Intelligent Mob Surveillance System / AegisVision',
    shortName: 'AegisVision',
    subtitle: 'Intelligent Mob Surveillance System',
    categoryLabel: 'AI | Computer Vision | Full-Stack Engineering',
    categories: ['ai', 'fullstack'],
    description:
      'Academic team project (LYSMAD02) for identifying potential crowd-related incidents, generating alerts, and securing evidence integrity via encrypted storage and blockchain verification.',
    pipelineNote:
      'Pipeline: Computer vision processing → detection & alert pipeline → FastAPI backend → React dashboard & MongoDB → AES-256/SHA-256 & Ethereum/Ganache verification.',
    researchNote:
      'Research paper: “A Literature Review on Intelligent Mob Surveillance Systems” (Paper ID: 1839, submitted to ESCI2027 CMT, Image & Signal Processing track).',
    tags: ['Python', 'YOLOv8', 'OpenCV', 'MediaPipe', 'FastAPI', 'Ethereum / Ganache'],
    featured: true,
    mockupType: 'aegisvision',
    mockupUrl: 'aegisvision · team lysmad02',
    mockupBadge: 'Paper ID: 1839',
    links: [],
    footerNote: 'Repository and public demo links unavailable',
  },
  {
    id: 'shivanjali-park',
    title: 'Shivanjali Park — Real Estate Website',
    shortName: 'Shivanjali Park',
    subtitle: 'Real Estate Website',
    categoryLabel: 'Full-Stack Web Development',
    categories: ['fullstack'],
    description:
      'A practical real-estate web application built with a responsive interface, Next.js and TypeScript frontend, Tailwind CSS styling, and Supabase backend integration.',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Vercel'],
    featured: true,
    mockupType: 'shivanjali',
    mockupUrl: 'shivanjali-park-website.vercel.app',
    mockupBadge: 'Next.js',
    links: [
      { label: 'Live Website', href: 'https://shivanjali-park-website.vercel.app/', variant: 'primary', icon: 'external' },
      { label: 'GitHub Repository', href: 'https://github.com/SuhasiniNanaware/Shivanjali-Park-website', variant: 'secondary' },
    ],
  },
  {
    id: 'audit-trail',
    title: 'Audit Trail — Container Tracking Application',
    shortName: 'Audit Trail',
    subtitle: 'Container Tracking & Audit-Trail Workflows',
    categoryLabel: 'Full-Stack Development',
    categories: ['fullstack'],
    description:
      'A MERN-stack application focused on container tracking and audit-trail workflows, developed during internship work at Axlero. Contributed to application workflows and data management.',
    footnote:
      'Note: Repository is hosted under a team collaborator’s GitHub account rather than Suhasini’s personal profile.',
    tags: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    featured: true,
    mockupType: 'audittrail',
    mockupUrl: 'audit-trail · axlero internship',
    mockupBadge: 'MERN',
    links: [
      {
        label: 'Project Repository (Team)',
        href: 'https://github.com/dinesh-226/Audit-Trai',
        variant: 'secondary',
        icon: 'external',
      },
    ],
  },
  {
    id: 'restaurant',
    title: 'Multi-Cuisine Restaurant Website',
    shortName: 'Gourmet Delight',
    categoryLabel: 'Web Development',
    categories: ['fullstack'],
    description:
      'A restaurant website project featuring a web frontend and backend application technologies (deployed link showcases the frontend interface).',
    tags: ['React', 'Java', 'Spring Boot', 'Spring Security', 'SQL'],
    featured: false,
    mockupType: 'restaurant',
    mockupUrl: 'gourment-delight-frontend.vercel.app',
    links: [
      {
        label: 'Live Frontend',
        href: 'https://gourment-delight-frontend.vercel.app/homepage.html',
        variant: 'primary',
        icon: 'external',
      },
      {
        label: 'GitHub Repository',
        href: 'https://github.com/SuhasiniNanaware/gourment-delight-frontend',
        variant: 'secondary',
      },
    ],
  },
  {
    id: 'devfolio',
    title: 'DevFolio Mobile Application',
    shortName: 'DevFolio',
    categoryLabel: 'Mobile Application Development',
    categories: ['mobile'],
    description:
      'A personal developer portfolio Android app built with React Native and TypeScript, featuring Home, About, Projects, and Contact screens, reusable ProjectCard components, useState selection, TextInput feedback, and Pressable interactions.',
    tags: ['React Native', 'TypeScript', 'React Navigation', 'Android'],
    featured: false,
    mockupType: 'devfolio',
    links: [],
    footerNote: 'Mobile application build (React Native Community CLI)',
  },
  {
    id: 'mlops-churn',
    title: 'MLOps Churn Prediction',
    shortName: 'MLOps Churn Prediction',
    categoryLabel: 'Machine Learning | MLOps',
    categories: ['ai'],
    description:
      'A churn-prediction project exploring machine learning workflows and structured feature management.',
    tags: ['Python', 'Feast'],
    featured: false,
    mockupType: 'none',
    links: [],
  },
  {
    id: 'ta2-sentiment',
    title: 'TA2 Sentiment Analysis',
    shortName: 'TA2 Sentiment Analysis',
    categoryLabel: 'Backend | Machine Learning',
    categories: ['ai', 'fullstack'],
    description:
      'A sentiment-analysis application combining a FastAPI backend service with Kubernetes and minikube deployment learning.',
    tags: ['FastAPI', 'Kubernetes / minikube'],
    featured: false,
    mockupType: 'none',
    links: [],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming',
    icon: 'terminal',
    skills: ['Java', 'JavaScript', 'TypeScript', 'Python', 'SQL'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'globe',
    skills: ['React', 'Next.js', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: 'server',
    skills: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'Spring Boot fundamentals'],
  },
  {
    id: 'database',
    title: 'Database',
    icon: 'database',
    skills: ['MongoDB', 'MySQL', 'Supabase'],
  },
  {
    id: 'ai-cv',
    title: 'AI & Computer Vision',
    icon: 'brain',
    skills: ['YOLOv8', 'OpenCV', 'MediaPipe', 'LangChain', 'MLOps fundamentals'],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    icon: 'wrench',
    skills: ['Git & GitHub', 'Android Studio', 'Docker', 'Kubernetes fundamentals', 'Ethereum / Ganache'],
  },
];

export const CASE_STUDIES: Record<string, CaseStudyDetail> = {
  formaai: {
    id: 'formaai',
    title: 'FormaAI — AI-Augmented Dynamic Form Engine',
    kicker: 'Internship Case Study · Axlero',
    context: 'Web Development Internship Project',
    role: 'Web Development Intern',
    timeline: 'July 2026 – October 2026',
    overview:
      'FormaAI is an AI-assisted dynamic form application built during my Web Development Internship at Axlero. It combines full-stack MERN engineering with React Hook Form, JWT-based authentication, and LangChain orchestration so users can create, validate, and manage dynamic form workflows seamlessly.',
    problem:
      'Building multi-step, schema-driven forms manually requires repetitive boilerplate, validation wiring, and state management. The goal was to integrate AI orchestration with structured React Hook Form schemas and secure API workflows to streamline dynamic form generation and submission.',
    architecture: [
      {
        layer: 'Frontend Layer',
        tech: 'React.js · TypeScript · React Hook Form',
        detail: 'Dynamic schema-driven form rendering with client-side validation and responsive workflow views.',
      },
      {
        layer: 'Authentication',
        tech: 'JWT · Protected Routes',
        detail: 'Token-based authentication securing user sessions and connecting frontend forms to backend endpoints.',
      },
      {
        layer: 'Backend & Persistence',
        tech: 'Node.js · Express.js · MongoDB',
        detail: 'REST APIs handling form schemas, user accounts, submissions, and structured data persistence.',
      },
      {
        layer: 'AI Orchestration',
        tech: 'LangChain · Custom AI Workflows',
        detail: 'Structured orchestration layer assisting dynamic form workflows and field generation logic.',
      },
    ],
    highlights: [
      'Integrated React Hook Form for clean dynamic field registration, error handling, and form state management.',
      'Implemented JWT-based authentication across frontend and backend routes for protected form workflows.',
      'Worked on connecting Express.js REST endpoints with MongoDB collections for reliable data persistence.',
      'Collaborated on LangChain and custom AI orchestration pipelines to support AI-assisted form generation.',
    ],
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'TypeScript', 'React Hook Form', 'JWT', 'LangChain'],
    liveUrl: 'https://forma-ai-mu.vercel.app/',
    repoUrl: 'https://github.com/SuhasiniNanaware/FormaAI',
  },
};

export const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All (8)' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'ai', label: 'AI & CV' },
  { id: 'mobile', label: 'Mobile' },
];
