export type ProjectFilterKey = 'all' | 'featured' | 'ai-wellness' | 'fintech-productivity';

export interface ProjectItem {
  id: string;
  title: string;
  shortLabel: string;
  description: string;
  highlightsTitle: string;
  highlights: string[];
  technologies: string[];
  featured?: boolean;
  category: 'systems' | 'ai-wellness' | 'fintech-productivity';
  imageUrl?: string;
  galleryImages?: string[];
  visualVariant?: 'rpg' | 'ledger' | 'tasks';
  githubUrl?: string;
  liveDemoUrl?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  status: string;
  focusAreas: string[];
}

export const portfolioConfig = {
  personal: {
    name: 'Ayan Bagawan',
    initials: 'AB',
    availability: 'Open to Opportunities',
    heroGreeting: "Hi, I'm Ayan Bagawan",
    heroHeadline: 'Building Digital Experiences. Exploring Intelligent Systems.',
    heroDescription:
      "I'm a Computer Science Engineering student specializing in AI & ML, passionate about building practical software solutions, exploring emerging technologies, and turning ideas into meaningful products.",
    educationShort: 'B.Tech CSE (AI & ML)',
    educationFull:
      'B.Tech in Computer Science and Engineering (Artificial Intelligence and Machine Learning)',
    university: 'REVA University, Bengaluru',
    universityShort: 'REVA University',
    expectedGraduation: '2029',
  },

  social: {
    githubUrl: 'https://github.com/ayanbagwan2434',
    linkedInUrl: 'https://www.linkedin.com/in/ayan-bagwan-060a25415',
    email: 'ayanbagwan2434@gmail.com',
    // Optional: Add a Formspree or Web3Forms endpoint to enable live email delivery
    contactFormEndpoint: '',
  },

  resume: {
    heading: 'Want to Know More About My Journey?',
    description:
      'Explore my education, technical skills, projects, and learning journey in detail.',
    // Place your PDF in /public/resume.pdf or update this path
    pdfPath: '/resume.pdf',
  },

  about: {
    heading: 'A Little About Me',
    paragraphs: [
      "I'm currently pursuing my B.Tech in Computer Science and Engineering with a specialization in Artificial Intelligence and Machine Learning at REVA University, Bengaluru.",
      'I enjoy learning by building. My interests include software development, web technologies, AI-powered applications, and entrepreneurship. I like identifying everyday problems and transforming them into practical digital solutions.',
      'My long-term goal is to build impactful products, develop strong technical expertise, and explore opportunities in the startup ecosystem.',
    ],
    cards: [
      { label: 'Education', value: 'B.Tech CSE (AI & ML)' },
      { label: 'University', value: 'REVA University' },
      { label: 'Graduation', value: '2029' },
    ],
    interests: [
      'Software Development',
      'Artificial Intelligence',
      'Machine Learning',
      'Web Development',
      'Startups & Entrepreneurship',
    ],
  },

  education: [
    {
      degree: 'B.Tech – Computer Science and Engineering (AI & ML)',
      institution: 'REVA University, Bengaluru',
      period: '2025–2029',
      status: 'Currently Pursuing',
      focusAreas: [
        'Artificial Intelligence & Machine Learning Foundations',
        'Programming & Data Structures',
        'Database Management & Web Systems',
      ],
    },
  ] satisfies EducationEntry[],

  skills: [
    {
      id: 'languages',
      title: 'Programming Languages',
      subtitle: 'Core syntax & problem-solving',
      items: ['Python', 'C', 'JavaScript'],
    },
    {
      id: 'frontend',
      title: 'Frontend Development',
      subtitle: 'Responsive web interfaces',
      items: ['HTML', 'CSS', 'JavaScript'],
    },
    {
      id: 'backend',
      title: 'Backend and Database',
      subtitle: 'Data persistence & schemas',
      items: ['Supabase', 'SQL', 'DBMS'],
    },
    {
      id: 'tools',
      title: 'Tools and Technologies',
      subtitle: 'Workflow & modern engineering',
      items: ['Git', 'GitHub', 'AI Development Tools'],
    },
  ] satisfies SkillCategory[],

  projects: [
    {
      id: 'scholarflow-ai',
      title: 'ScholarFlow AI',
      shortLabel: 'Student Feedback Summariser',
      description:
        'An intelligent student support feedback platform built for higher education that transforms student opinions into actionable insights with real-time campus metrics.',
      highlightsTitle: 'Platform Capabilities',
      highlights: [
        'AI-powered summarisation & executive briefs',
        'Anonymous feedback with privacy separation',
        'Sentiment analysis & urgency triage',
        'Smart issue detection across campus',
      ],
      technologies: ['AI Summarisation', 'Sentiment Analysis', 'Web Platform', 'Vercel'],
      featured: true,
      category: 'ai-wellness',
      imageUrl: '/assets/aistudio/Screenshot_2026-12-10_222417_314896e9.png',
      galleryImages: [
        '/assets/aistudio/Screenshot_2026-12-10_222417_314896e9.png',
        '/assets/aistudio/Screenshot_2026-12-10_222426_d13e3863.png',
        '/assets/aistudio/Screenshot_2026-12-10_222409_6ea0d858.png',
      ],
      githubUrl: '',
      liveDemoUrl: 'https://supportfeedback.vercel.app',
    },
    {
      id: 'pharmareturn',
      title: 'PharmaReturn',
      shortLabel: 'Healthcare Logistics Concept',
      description:
        'A digital platform concept designed to address pharmaceutical returns and reduce medicine wastage by creating a structured return and recovery process.',
      highlightsTitle: 'Key Focus',
      highlights: [
        'Pharmaceutical return management',
        'Inventory recovery',
        'Reducing medicine wastage',
        'Digital workflow management',
      ],
      technologies: ['Web Platform', 'Workflow Systems', 'SQL', 'DBMS'],
      featured: true,
      category: 'systems',
      imageUrl: '/src/assets/images/project_pharmareturn_1796372834405.jpg',
      // Add actual repository or live demo URL when published:
      githubUrl: '',
      liveDemoUrl: '',
    },
    {
      id: 'subscription-expense-tracker',
      title: 'Subscription Expense Tracker',
      shortLabel: 'Recurring Billing Web App',
      description:
        'A web application that helps users track and manage their recurring subscriptions and expenses.',
      highlightsTitle: 'Key Features',
      highlights: [
        'User authentication',
        'Subscription management',
        'Expense tracking',
        'Database integration using Supabase',
      ],
      technologies: ['JavaScript', 'Supabase', 'SQL', 'HTML', 'CSS'],
      featured: true,
      category: 'fintech-productivity',
      imageUrl: '/src/assets/images/project_subscription_tracker_1796372834905.jpg',
      githubUrl: '',
      liveDemoUrl: '',
    },
    {
      id: 'heartify',
      title: 'Heartify',
      shortLabel: 'AI Mental Wellness Concept',
      description:
        'An AI-powered mental wellness platform concept that combines AI-based assistance with therapist discovery and appointment booking.',
      highlightsTitle: 'Core Capabilities',
      highlights: [
        'AI-based mental wellness assistance',
        'Therapist discovery experience',
        'Appointment booking workflow',
      ],
      technologies: ['AI Tools', 'Web Development', 'Product Design'],
      featured: false,
      category: 'ai-wellness',
      imageUrl: '/src/assets/images/project_heartify_1796372835976.jpg',
      githubUrl: '',
      liveDemoUrl: '',
    },
    {
      id: 'student-life-gamified-rpg',
      title: 'Student Life Gamified RPG',
      shortLabel: 'Gamified Productivity Concept',
      description:
        'A gamified productivity concept that transforms student activities and daily goals into an RPG-style progression system inspired by gaming mechanics.',
      highlightsTitle: 'Core Mechanics',
      highlights: [
        'RPG-style progression system',
        'Daily goals & quest framing',
        'Activity streaks and milestones',
      ],
      technologies: ['JavaScript', 'HTML', 'CSS', 'State Logic'],
      featured: false,
      category: 'fintech-productivity',
      visualVariant: 'rpg',
      githubUrl: '',
      liveDemoUrl: '',
    },
    {
      id: 'student-expense-tracker',
      title: 'Student Expense Tracker',
      shortLabel: 'Personal Finance App',
      description:
        'A simple financial management application designed to help students track expenses, monitor spending and manage budgets.',
      highlightsTitle: 'Key Capabilities',
      highlights: [
        'Daily expense logging',
        'Spending category monitoring',
        'Student budget management',
      ],
      technologies: ['JavaScript', 'HTML', 'CSS', 'SQL'],
      featured: false,
      category: 'fintech-productivity',
      visualVariant: 'ledger',
      githubUrl: '',
      liveDemoUrl: '',
    },
    {
      id: 'crud-todo-application',
      title: 'CRUD Todo Application',
      shortLabel: 'Task Management App',
      description:
        'A task management web application supporting Create, Read, Update and Delete operations.',
      highlightsTitle: 'Core Operations',
      highlights: [
        'Create and organize tasks',
        'Read and filter active items',
        'Update task status inline',
        'Delete completed entries',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript'],
      featured: false,
      category: 'fintech-productivity',
      visualVariant: 'tasks',
      githubUrl: '',
      liveDemoUrl: '',
    },
  ] satisfies ProjectItem[],

  contact: {
    heading: "Let's Build Something Together.",
    description:
      "I'm always interested in connecting with developers, exploring new ideas, collaborating on projects, and discussing opportunities.",
  },

  footer: {
    tagline: 'Designed & Built with curiosity.',
  },
} as const;
