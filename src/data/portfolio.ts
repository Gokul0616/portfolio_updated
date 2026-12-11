export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: 'Lead Production' | 'Personal Systems' | 'Academic & Research';
  period: string;
  status: string;
  summary: string;
  problem: string;
  architecture: string[];
  contributions: string[];
  tech: string[];
  accentColor: string;
  links?: { label: string; url: string }[];
  interactiveType?: 'thermal' | 'curfew';
}

export interface WorkbenchArtifact {
  id: string;
  tag: string;
  title: string;
  metric: string;
  detail: string;
  stack: string;
  accent: string;
  initialX: number;
  initialY: number;
  rotate: number;
}

export const PROFILE = {
  name: 'Gokul R',
  role: 'Full Stack & React Native Developer',
  tagline: 'Shipping full-stack systems & mobile apps that hold up in the real world.',
  intro:
    "I'm a full-stack and mobile engineer based in Chennai with two years of experience building React Native apps, React web interfaces, and Java Spring Boot microservices on AWS. From leading a B2B textile supply-chain platform on Google Play to writing native Kotlin modules on Android, I care about software that feels fast, tactile, and reliable.",
  location: 'Chennai, India',
  relocation: 'Open to relocating to the UK, Canada, Australia & New Zealand (requires visa sponsorship)',
  email: 'gokul363info@gmail.com',
  phone: '+91 94439 14436',
  linkedin: 'https://linkedin.com/in/gokul--r',
  github: 'https://github.com/Gokul0616',
  availability: 'Open to Full Stack & React Native roles',
};

export const HERO_METRICS = [
  { value: '5', label: 'React Native Apps', sub: 'Built from scratch' },
  { value: '2', label: 'Google Play Apps', sub: 'Live in production' },
  { value: '6 mo', label: 'Project Lead', sub: 'Ultron B2B platform' },
  { value: '2 yrs', label: 'Full-Stack', sub: 'React · Spring Boot · AWS' },
];

export const WORKBENCH_ARTIFACTS: WorkbenchArtifact[] = [
  {
    id: 'mobile-apps',
    tag: 'REACT NATIVE',
    title: '5 Mobile Apps Built',
    metric: '2 Live on Play Store',
    detail:
      'Designed and built five React Native applications from scratch—owning UI, state management, API integration, and production releases.',
    stack: 'React Native · TypeScript · REST',
    accent: '#D9482B',
    initialX: 28,
    initialY: 36,
    rotate: -3,
  },
  {
    id: 'curfew-kotlin',
    tag: 'NATIVE ANDROID',
    title: 'Kotlin UsageStats Bridge',
    metric: '60s Foreground Poll',
    detail:
      'Native Android module using UsageStatsManager, foreground service, and overlay activity wired to React Native via Expo Modules API.',
    stack: 'Kotlin · Expo Modules · SQLite',
    accent: '#1E4D8C',
    initialX: 300,
    initialY: 22,
    rotate: 2.5,
  },
  {
    id: 'kafka-push',
    tag: 'EVENT-DRIVEN',
    title: 'Spring Boot + Kafka',
    metric: 'Real-time Alerts',
    detail:
      'Java Spring Boot microservices on PostgreSQL paired with Apache Kafka producers and Firebase push notifications, deployed on AWS.',
    stack: 'Spring Boot · Kafka · Firebase',
    accent: '#C88A1E',
    initialX: 575,
    initialY: 42,
    rotate: -2,
  },
  {
    id: 'experience-centre',
    tag: 'WEB SHOWROOM',
    title: 'Experience Centre UI',
    metric: 'Interactive ReactJS',
    detail:
      'Built an interactive ReactJS showroom-style web storefront for browsing and exploring product collections smoothly.',
    stack: 'React.js · Responsive UI · AWS',
    accent: '#2D7A5E',
    initialX: 155,
    initialY: 215,
    rotate: 1.8,
  },
  {
    id: 'ar-vr-bridge',
    tag: 'IJNRD 2023',
    title: 'AR/VR → Photoshop',
    metric: 'Published Research',
    detail:
      'Wireless object capture from mobile camera directly into Adobe Photoshop, published in IJNRD journal (2023).',
    stack: 'AR/VR · Wireless Bridge · Plugin',
    accent: '#7C4DFF',
    initialX: 445,
    initialY: 205,
    rotate: -2.8,
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ultron',
    code: 'CASE 01 / PRODUCTION',
    title: 'Ultron — B2B Textile Platform',
    subtitle: 'Mobile apps on Google Play, ReactJS Experience Centre & Spring Boot backend',
    category: 'Lead Production',
    period: 'Dec 2024 – Present',
    status: 'Buyer & Seller Apps Live on Google Play',
    summary:
      'Led mobile and web front-end delivery for a B2B textile platform—shipping buyer and seller apps to Google Play alongside an interactive ReactJS Experience Centre.',
    problem:
      'Needed a fast, reliable cross-platform mobile and web experience connecting buyers and sellers with real-time notifications and secure payments.',
    architecture: [
      'Five React Native applications built from scratch with clean state management and REST API integrations.',
      'Java Spring Boot microservices backed by PostgreSQL, Apache Kafka, Spring Security, and Firebase push notifications on AWS.',
      'Integrated payment gateway and OTP authentication flows.',
    ],
    contributions: [
      'Served as Project Lead for 6 months—planning sprints, owning technical decisions, reviewing code, and managing releases.',
      'Published the Buyer and Seller apps to Google Play and built the interactive ReactJS Experience Centre store.',
    ],
    tech: [
      'React Native',
      'React.js',
      'Java Spring Boot',
      'Apache Kafka',
      'PostgreSQL',
      'Firebase',
      'AWS',
    ],
    accentColor: '#D9482B',
  },
  {
    id: 'curfew',
    code: 'CASE 02 / PERSONAL SYSTEMS',
    title: 'Curfew — On-Device Android Screen-Time Limiter',
    subtitle: 'Privacy-first usage tracker & full-screen app blocker with custom Kotlin native module',
    category: 'Personal Systems',
    period: 'Personal Project',
    status: 'Built & Tested On-Device (Not Published)',
    summary:
      'A zero-network Android app that monitors per-app screen time in the background and enforces daily limits with a full-screen blocking overlay.',
    problem:
      'Existing screen-time tools often require cloud accounts or heavy telemetry. I wanted a strictly local, reliable limiter that works at the Android OS level using Expo and Kotlin.',
    architecture: [
      'Custom native Android module written in Kotlin (UsageStatsManager, foreground service, and overlay activity) bridged to React Native via the Expo Modules API.',
      'Background foreground service polls app usage every 60 seconds and triggers local notifications at 80% threshold and upon blocking.',
      'Local SQLite persistence for apps, daily limits (15m, 30m, 1h, 2h, or custom), usage logs, and block history with zero network calls.',
    ],
    contributions: [
      'Designed and built the dark-themed usage dashboard, app management screen, block history, and settings screens with Expo Router.',
      'Managed predictable local application state using React Context and useReducer.',
      'Planned next milestone: an integrated personal money management module with income/expense tracking, budgets, and charts.',
    ],
    tech: [
      'React Native (Expo)',
      'TypeScript',
      'Kotlin',
      'Expo Modules API',
      'SQLite',
      'Expo Router',
      'UsageStatsManager',
    ],
    accentColor: '#1E4D8C',
    interactiveType: 'curfew',
  },
  {
    id: 'money-manager',
    code: 'CASE 03 / PERSONAL FINANCE',
    title: 'Money Management App — Expense & Budget Tracker',
    subtitle: 'Local-first income & expense tracking, monthly budgets, and visual spending charts',
    category: 'Personal Systems',
    period: 'In Development',
    status: 'Next Milestone (Built on Curfew’s Local-First Stack)',
    summary:
      'A privacy-first personal finance mobile app designed for tracking daily income and expenses, setting category budgets, and visualizing spending trends with zero cloud dependency.',
    problem:
      'Most personal finance apps require bank-account linking or cloud sync. Building on Curfew’s on-device architecture, I am creating a fast, completely offline-capable budget and expense companion.',
    architecture: [
      'Cross-platform mobile UI built with React Native (Expo), TypeScript, and Expo Router.',
      'Local SQLite storage for transactions, recurring entries, income/expense categories, and monthly budget thresholds with zero network calls.',
      'Predictable client state managed with React Context and useReducer, paired with interactive spending breakdown charts.',
    ],
    contributions: [
      'Designing fast transaction entry flows for income and expenses with instant budget-remaining feedback.',
      'Building monthly budget limits and visual category charts to highlight spending patterns at a glance.',
      'Extending the shared SQLite + Expo Modules foundation established in Curfew.',
    ],
    tech: [
      'React Native (Expo)',
      'TypeScript',
      'Expo Router',
      'SQLite',
      'React Context',
      'useReducer',
      'Charts',
    ],
    accentColor: '#2D7A5E',
  },
  {
    id: 'arvr-photoshop',
    code: 'CASE 03 / PUBLISHED RESEARCH',
    title: 'AR/VR Cut-Copy-Paste App & Photoshop Plugin',
    subtitle: 'Wireless real-world object capture directly into Adobe Photoshop',
    category: 'Academic & Research',
    period: '2023',
    status: 'Published in IJNRD Journal',
    summary:
      'Built an AR/VR mobile application and companion Photoshop plugin allowing users to photograph a physical object and import it wirelessly into their canvas.',
    problem:
      'Bridging physical reference objects into digital design workflows usually requires manual file transfers and background cleanup.',
    architecture: [
      'Mobile AR/VR capture interface paired with a wireless transfer bridge to a custom Adobe Photoshop plugin.',
      'Peer-reviewed and published in the International Journal of Novel Research and Development (IJNRD, 2023).',
    ],
    contributions: [
      'Engineered the end-to-end capture-to-Photoshop pipeline and co-authored the published research paper.',
    ],
    tech: ['AR/VR', 'Mobile Capture', 'Photoshop Plugin', 'Wireless Transfer'],
    accentColor: '#C88A1E',
    links: [
      {
        label: 'Read IJNRD Paper',
        url: 'https://ijnrd.org/viewpaperforall.php?paper=IJNRD2305739',
      },
    ],
  },
  {
    id: 'vr-tourism',
    code: 'CASE 04 / IMMERSIVE WEB & VR',
    title: 'VR-Based Tourism System',
    subtitle: 'Immersive virtual exploration of cultural sites and destinations',
    category: 'Academic & Research',
    period: 'Academic Project',
    status: 'Completed Prototype',
    summary:
      'An immersive VR experience designed for exploring destinations and cultural landmarks through rich multimedia content and an approachable interface.',
    problem:
      'Making remote cultural and heritage sites accessible through intuitive spatial navigation for first-time VR users.',
    architecture: [
      'Interactive spatial scenes combining multimedia guides with low-friction navigation controls.',
    ],
    contributions: [
      'Built the interactive VR environment and user-facing navigation flows.',
    ],
    tech: ['Virtual Reality', 'Multimedia UI', 'Spatial Navigation'],
    accentColor: '#2D7A5E',
  },
];

export const EXPERIENCE = {
  company: 'SSB Software Solutions Pvt Ltd',
  location: 'Chennai, India',
  role: 'Associate Software Engineer / Full Stack Developer',
  period: 'December 2024 – Present',
  leadNote: 'Project Lead for Ultron · 6 Months',
  groups: [
    {
      heading: 'Mobile & Web Delivery',
      points: [
        'Led a two-developer team for 6 months—planning work, making technical decisions, reviewing code, and managing releases.',
        'Built five React Native apps from scratch and published the buyer and seller apps to Google Play.',
        'Built an interactive Experience Centre store in ReactJS for showroom-style product browsing.',
      ],
    },
    {
      heading: 'Backend, Cloud & AI-Assisted Workflow',
      points: [
        'Worked on Java Spring Boot microservices with PostgreSQL, Apache Kafka, Spring Security, and Firebase push notifications, deployed on AWS via Git CI/CD.',
        'Accelerated delivery using Claude Code, Google Antigravity, and OpenCode while keeping architecture and code review in my own hands.',
      ],
    },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    label: 'Frontend & Mobile',
    items: ['React Native', 'React.js', 'TypeScript', 'JavaScript (ES6+)', 'Expo / Expo Router', 'HTML5', 'CSS3'],
  },
  {
    id: 'backend',
    label: 'Backend & Systems',
    items: ['Java', 'Spring Boot', 'Spring Security', 'Apache Kafka', 'Node.js', 'Express.js', 'REST APIs', 'Microservices'],
  },
  {
    id: 'data',
    label: 'Data & Cloud',
    items: ['PostgreSQL', 'SQL', 'SQLite', 'MongoDB', 'AWS', 'Git & GitHub', 'CI/CD Pipelines', 'Firebase'],
  },
  {
    id: 'integrations',
    label: 'Integrations & Hardware',
    items: ['Razorpay Payments', 'Logic ERP APIs', 'WhatsApp Messaging', 'MSG91 SMS & OTP', 'Barcode & QR Scanning', 'Thermal Label Printing', 'Kotlin Native Modules'],
  },
  {
    id: 'ai',
    label: 'AI-Assisted Craft',
    items: ['Claude Code', 'Google Antigravity', 'OpenCode'],
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Engineering (B.E.), Computer Science and Engineering',
  school: 'Prathyusha Engineering College, Chennai, India',
  period: '2020 – 2024',
  cgpa: '8.04 / 10',
};

export const CERTIFICATIONS = [
  { title: 'Full Stack Development', issuer: 'Infosys Springboard' },
  { title: 'HTML, CSS, JavaScript', issuer: 'Udemy' },
  { title: 'Java and Python Programming', issuer: 'Core Certification' },
];

export const LANGUAGES = [
  { name: 'English', level: 'Full professional proficiency' },
  { name: 'Tamil', level: 'Native' },
  { name: 'Telugu', level: 'Basic understanding' },
];

export const FIT_CHECKLIST = [
  { id: 'rn', label: 'React Native mobile apps from scratch (iOS / Android / Expo)' },
  { id: 'fs', label: 'Full-stack React + Java Spring Boot microservices on AWS' },
  { id: 'int', label: 'Payments, ERP APIs, Kafka events, or OTP/push integrations' },
  { id: 'reloc', label: 'Relocation & visa sponsorship (UK, Canada, Australia, or NZ)' },
];

export const RESUMES = [
  {
    id: 'fullstack',
    label: 'Full Stack CV',
    region: 'General',
    href: '/resumes/Gokul_R_Full_Stack_Developer_CV.pdf',
    filename: 'Gokul_R_Full_Stack_Developer_CV.pdf',
  },
  {
    id: 'uk',
    label: 'UK Resume',
    region: 'London / UK',
    href: '/resumes/Gokul_R_Resume_UK.pdf',
    filename: 'Gokul_R_Resume_UK.pdf',
  },
  {
    id: 'canada',
    label: 'Canada Resume',
    region: 'Canada',
    href: '/resumes/Gokul_R_Resume_Canada.pdf',
    filename: 'Gokul_R_Resume_Canada.pdf',
  },
  {
    id: 'aunz',
    label: 'AU & NZ Resume',
    region: 'Australia / NZ',
    href: '/resumes/Gokul_R_Resume_AU_NZ.pdf',
    filename: 'Gokul_R_Resume_AU_NZ.pdf',
  },
];
