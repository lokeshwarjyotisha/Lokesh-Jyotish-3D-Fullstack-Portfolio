import {
  Project,
  ExperienceItem,
  EducationItem,
  SkillCategory,
  ServiceItem,
  AchievementItem,
  CertificateItem,
  TestimonialItem,
  StoryChapter
} from '../types';

export const PERSONAL_INFO = {
  name: 'Lokesh Jyotish',
  title: 'Full Stack Developer',
  tagline: 'Building Premium Web Experiences with Modern Technologies.',
  location: 'Mumbai, India',
  email: 'lokeshwarjyotisha85@gmail.com',
  phone: '+91 93263 46800',
  whatsapp: '919326346800',
  github: 'https://github.com/lokeshwarjyotisha',
  linkedin: 'https://www.linkedin.com/in/lokesh-jyotish-8b187b1a3/',
  instagram: 'https://www.instagram.com/_smarty.lokesh_/',
  bio: "Hello, I'm Lokesh Jyotish, a passionate Full Stack Developer based in Mumbai, India, focused on creating premium web applications with modern technologies. I enjoy building scalable backend systems, interactive frontends, and immersive 3D experiences. I constantly learn new technologies and love solving real-world problems."
};

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'hero',
    title: 'Welcome',
    speechText: "Hello 👋 I'm Lokesh Jyotish! Welcome to my red digital universe. Let me guide you through my journey.",
    avatarAction: 'wave'
  },
  {
    id: 'about',
    title: 'About Me',
    speechText: "I am a Full Stack Developer dedicated to crafting high-performance, elegant, and interactive web experiences.",
    avatarAction: 'explain'
  },
  {
    id: 'education',
    title: 'Education',
    speechText: "My academic journey began at G.J. College, Rambagh, Bihta, Patna where I earned my graduation degree.",
    avatarAction: 'point'
  },
  {
    id: 'experience',
    title: 'Work Experience',
    speechText: "From Property Negotiators (2016–2020) to international freelance clients, I've delivered dozens of live production sites!",
    avatarAction: 'explain'
  },
  {
    id: 'skills',
    title: 'Tech Stack',
    speechText: "Here are the technologies I master: React, Node.js, PHP, Laravel, MySQL, Three.js, GSAP & Tailwind CSS.",
    avatarAction: 'celebrate'
  },
  {
    id: 'projects',
    title: 'Featured Projects',
    speechText: "Explore my flagship builds — from enterprise ERPs and AI Resume Rankers to live international maritime portals.",
    avatarAction: 'point'
  },
  {
    id: 'services',
    title: 'Services Offered',
    speechText: "I help businesses build custom web apps, ERP systems, API integrations, and high-converting 3D portfolios.",
    avatarAction: 'explain'
  },
  {
    id: 'achievements',
    title: 'Achievements',
    speechText: "From Coding Ninjas Full Stack certification to 15+ live commercial launches — excellence is my standard.",
    avatarAction: 'celebrate'
  },
  {
    id: 'contact',
    title: 'Let\'s Connect',
    speechText: "Interested in working together? Send me a message or connect directly on WhatsApp!",
    avatarAction: 'wave'
  }
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: 'edu-1',
    degree: 'Graduation Degree (Bachelor)',
    institution: 'G.J. COLLEGE, RAMBAGH',
    location: 'Bihta, Patna, Bihar',
    period: 'Aug 2016 – Aug 2018',
    description: 'Completed Bachelor Graduation Degree program focusing on computer science fundamentals, analytical thinking, and mathematics.',
    highlights: [
      'Graduated from prestigious G.J. College, Rambagh, Bihta',
      'Strong academic foundation in analytical algorithms and database structures',
      'Actively participated in technical seminars and project competitions'
    ]
  },
  {
    id: 'edu-2',
    degree: 'Full Stack Development Certification',
    institution: 'Coding Ninjas',
    location: 'Online / Remote',
    period: '2020 – 2021',
    description: 'Intensive Full Stack Web Development program covering advanced MERN stack, data structures, backend engineering, and API architectures.',
    highlights: [
      'Mastered Data Structures & Algorithms in C++/JavaScript',
      'Built multi-module web applications with React, Node.js, Express & MongoDB',
      'Designed RESTful APIs with secure authentication and database optimization'
    ]
  }
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Web Developer / Core PHP Developer',
    company: 'Property Negotiators',
    period: 'Mar 2016 – Apr 2020',
    location: 'Patna, India',
    description: 'Spearheaded full-lifecycle website development, client consultation, database architecture, and server management using Core PHP and MySQL.',
    technologies: ['Core PHP', 'MySQL', 'JavaScript', 'HTML5', 'CSS3', 'REST API', 'cURL', 'Bootstrap'],
    highlights: [
      'Developed multiple dynamic websites from scratch using Core PHP and MySQL database schemas.',
      'Managed, customized, and maintained high-traffic live websites tailored to diverse client specifications.',
      'Integrated Cricbuzz API using PHP cURL to deliver real-time live cricket score updates.'
    ],
    notableProjects: [
      { name: 'runningtom.com', description: 'Dynamic web application' },
      { name: 'rahulart41.in', description: 'Creative portfolio & corporate site' },
      { name: 'humtum.mobi', url: 'http://humtum.mobi', description: 'Mobile portal maintained 2015–2020' },
      { name: 'wap2chat.xyz', description: 'Real-time mobile chat portal' },
      { name: 'frndzcafe.hostingoncloud.in', description: 'Social interactive community platform' },
      { name: 'Live Cricket Score API Engine', description: 'Real-time live scores using Cricbuzz API & PHP cURL' },
      { name: 'imexstarae.com', url: 'https://imexstarae.com', description: 'Custom corporate portal for international client' }
    ]
  },
  {
    id: 'exp-2',
    role: 'Freelance Full Stack Developer',
    company: 'Self-Employed / Global Clients',
    period: 'Apr 2020 – Present',
    location: 'Remote',
    description: 'Providing end-to-end full stack web development services for international shipping, maritime, insurance, and enterprise clients.',
    technologies: ['React', 'PHP', 'Laravel', 'Tailwind CSS', 'MySQL', 'Node.js', 'REST APIs', 'Three.js'],
    highlights: [
      'Designed and deployed custom enterprise websites and client portals for top-tier maritime and shipping brands.',
      'Developed custom ERP dashboards, billing systems, and automated authentication workflows.',
      'Maintained 100% client satisfaction across international client engagements.'
    ],
    notableProjects: [
      { name: 'Navisurance', url: 'https://navisurance.com/', description: 'Global Marine Insurance & Inspection Services' },
      { name: 'United Class', url: 'https://unitedclass.org/', description: 'Maritime Classification & Inspection Society' },
      { name: 'Admiralty MM', url: 'https://admiralty-mm.com/', description: 'Maritime Management & Consultancy' },
      { name: 'Al Daleel Co', url: 'https://aldaleel.co/', description: 'Business & Legal Consultancy Services' },
      { name: 'Kanha Sea Shipping', url: 'http://kanhaseashipping.com/', description: 'Sea Cargo & Freight Logistics Portal' },
      { name: 'Al Bader Ship Services', url: 'https://albadershipservices.com/', description: 'Marine Maintenance & Technical Support' }
    ]
  }
];

export const SKILLS_DATA: SkillCategory[] = [
  {
    category: 'Frontend Engineering',
    skills: [
      { name: 'React', level: 92, color: '#61dafb' },
      { name: 'JavaScript (ES6+)', level: 95, color: '#f7df1e' },
      { name: 'Tailwind CSS', level: 95, color: '#38bdf8' },
      { name: 'HTML5 / CSS3', level: 98, color: '#e34f26' },
      { name: 'Three.js', level: 85, color: '#a855f7' },
      { name: 'GSAP & Framer Motion', level: 90, color: '#ec4899' }
    ]
  },
  {
    category: 'Backend & Database',
    skills: [
      { name: 'PHP', level: 95, color: '#777bb4' },
      { name: 'Laravel', level: 90, color: '#ff2d20' },
      { name: 'MySQL', level: 92, color: '#00758f' },
      { name: 'RESTful APIs', level: 95, color: '#10b981' },
      { name: 'Authentication Systems', level: 90, color: '#f59e0b' },
      { name: 'Python Basics', level: 75, color: '#3776ab' }
    ]
  },
  {
    category: 'Tools & Architecture',
    skills: [
      { name: 'Git & GitHub', level: 92, color: '#f05032' },
      { name: 'Admin Dashboards', level: 95, color: '#8b5cf6' },
      { name: 'ERP Systems', level: 90, color: '#06b6d4' },
      { name: 'Responsive Design', level: 98, color: '#3b82f6' }
    ]
  }
];

export const ALL_SKILLS_LIST = [
  'HTML', 'CSS', 'JavaScript', 'React', 'PHP', 'Laravel', 
  'MySQL', 'Tailwind CSS', 'Python', 'Git', 'GitHub', 
  'Three.js', 'GSAP', 'Framer Motion', 'REST API', 'Responsive Design'
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'oceanic-erp',
    title: 'Oceanic Agency ERP',
    category: 'ERP',
    description: 'Enterprise resource planning system for maritime agencies with vessel tracking, invoicing, and fleet management.',
    longDescription: 'Oceanic Agency ERP is a full-featured management system designed specifically for shipping agencies. Features include automated invoice creation, port call scheduling, client accounts management, dynamic PDF billing, and role-based staff access.',
    tags: ['PHP', 'Laravel', 'MySQL', 'React', 'Tailwind CSS', 'REST API'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    highlights: [
      'Automated invoice generation & PDF export',
      'Real-time vessel port call tracking',
      'Comprehensive financial dashboard with analytics',
      'Role-based security & audit trails'
    ]
  },
  {
    id: 'resumeranker-ai',
    title: 'ResumeRanker AI',
    category: 'AI & Web Apps',
    description: 'AI-powered resume parsing and scoring platform comparing candidate resumes against targeted job descriptions.',
    longDescription: 'ResumeRanker AI leverages Gemini AI models to analyze candidate resumes against job descriptions in real time. It outputs a score match percentage, missing keyword suggestions, bullet-point improvements, and visual radar charts.',
    tags: ['React', 'Node.js', 'Express', 'Gemini AI API', 'Tailwind CSS'],
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    highlights: [
      'Instant AI resume analysis & match score',
      'Actionable recommendations for missing technical skills',
      'Interactive radar chart comparisons',
      'Exportable feedback reports'
    ]
  },
  {
    id: 'laravel-auth',
    title: 'Laravel Auth & Security System',
    category: 'PHP & Backend',
    description: 'Enterprise-grade authentication module with 2FA, OAuth2 social login, session management, and RBAC.',
    longDescription: 'A modular backend security engine built in Laravel providing multi-tenant role-based authorization, two-factor authentication via Google Authenticator, IP throttling, and detailed security audit logs.',
    tags: ['Laravel', 'PHP', 'MySQL', 'JWT', 'REST API', 'Security'],
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    highlights: [
      'Role-Based Access Control (RBAC)',
      'Two-Factor Authentication (2FA) support',
      'Rate limiting & anti-brute force defenses',
      'JWT token management for API clients'
    ]
  },
  {
    id: '3d-portfolio',
    title: 'Cinematic 3D Portfolio',
    category: 'AI & Web Apps',
    description: 'Ultra-premium interactive portfolio with 3D developer avatar guide, particle shaders, and GSAP storytelling.',
    longDescription: 'An Awwwards-inspired portfolio built with Three.js, Framer Motion, and GSAP. Features an interactive 3D virtual avatar that guides recruiters through career milestones, skills, and client projects.',
    tags: ['React', 'Three.js', 'GSAP', 'Framer Motion', 'Tailwind CSS'],
    image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    highlights: [
      'Interactive 3D developer guide avatar with head tracking',
      'Dynamic WebGL particle starfield and lighting',
      '3D rotating skills sphere',
      'Audio-synthesized UI feedback'
    ]
  },
  {
    id: 'music-player',
    title: 'Interactive Music Player',
    category: 'AI & Web Apps',
    description: 'Feature-rich web audio player with dynamic spectrum visualizer, custom equalizer, and playlist controls.',
    longDescription: 'An immersive web music application featuring real-time audio frequency visualizers rendered on HTML5 Canvas, smooth playlist re-ordering, volume boosters, and lyrics synchronization.',
    tags: ['React', 'Web Audio API', 'Canvas API', 'Tailwind CSS'],
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
    featured: false,
    highlights: [
      '60 FPS Canvas audio visualizer',
      'Custom frequency equalizer controls',
      'Responsive drag-and-drop playlist builder'
    ]
  },
  {
    id: 'seat-booking',
    title: 'Seat Booking Application',
    category: 'AI & Web Apps',
    description: 'Interactive venue seating arrangement grid with tier pricing, real-time seat lock, and payment checkout.',
    longDescription: 'A cinema & auditorium seat reservation system allowing users to select seats from an interactive 2D/3D seating grid with live seat status indicators and timeout holding timers.',
    tags: ['React', 'Redux', 'Node.js', 'Express', 'Tailwind CSS'],
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80',
    featured: false,
    highlights: [
      'Interactive 2D seating layout map',
      'Temporary seat locking mechanism',
      'Instant pricing tier updates'
    ]
  },
  {
    id: 'delivery-billing',
    title: 'Delivery Billing System',
    category: 'ERP',
    description: 'Logistics and billing management system with route distance calculator, invoice generation, and tax reports.',
    longDescription: 'Designed for logistics companies to automate delivery tracking, calculate dynamic tariffs based on weight/distance, generate tax-compliant invoices, and track outstanding customer balances.',
    tags: ['Core PHP', 'Laravel', 'MySQL', 'Bootstrap', 'REST API'],
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    featured: false,
    highlights: [
      'Dynamic tariff & weight-based pricing calculator',
      'Automated PDF invoice generation',
      'Customer payment tracking dashboard'
    ]
  },
  {
    id: 'navisurance-site',
    title: 'Navisurance Global Marine',
    category: 'Commercial & Client',
    description: 'Official corporate website and inspection portal for Navisurance marine insurance.',
    liveUrl: 'https://navisurance.com/',
    tags: ['Core PHP', 'MySQL', 'JavaScript', 'HTML5', 'CSS3'],
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
    client: 'Navisurance',
    featured: true,
    highlights: [
      'Live international marine consultancy website',
      'Dynamic quote request forms & inquiry management',
      'Mobile responsive design optimized for speed'
    ]
  },
  {
    id: 'unitedclass-site',
    title: 'United Class Inspection',
    category: 'Commercial & Client',
    description: 'Corporate web presence and service booking platform for United Class Marine Inspection.',
    liveUrl: 'https://unitedclass.org/',
    tags: ['Core PHP', 'Custom CMS', 'JavaScript', 'Responsive UI'],
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
    client: 'United Class',
    featured: true,
    highlights: [
      'Official maritime classification society portal',
      'Custom service catalog and inspection request portal'
    ]
  },
  {
    id: 'admiralty-site',
    title: 'Admiralty Maritime Services',
    category: 'Commercial & Client',
    description: 'Consultancy and vessel management web application for Admiralty MM.',
    liveUrl: 'https://admiralty-mm.com/',
    tags: ['PHP', 'MySQL', 'JavaScript', 'CSS3'],
    image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=80',
    client: 'Admiralty MM',
    featured: false,
    highlights: ['Maritime management showcase', 'Custom inquiry workflow']
  },
  {
    id: 'aldaleel-site',
    title: 'Al Daleel Business Solutions',
    category: 'Commercial & Client',
    description: 'Corporate business solutions portal for Middle East client Al Daleel Co.',
    liveUrl: 'https://aldaleel.co/',
    tags: ['Core PHP', 'Bootstrap', 'MySQL', 'Multilingual'],
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    client: 'Al Daleel Co',
    featured: false,
    highlights: ['Multi-lingual corporate portal', 'High security contact forms']
  },
  {
    id: 'kanhasea-site',
    title: 'Kanha Sea Shipping',
    category: 'Commercial & Client',
    description: 'Sea freight cargo tracking and logistics web portal for Kanha Sea Shipping.',
    liveUrl: 'http://kanhaseashshipping.com/',
    tags: ['PHP', 'MySQL', 'Dynamic UI', 'CSS3'],
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80',
    client: 'Kanha Sea Shipping',
    featured: false,
    highlights: ['Logistics services overview', 'Shipment inquiry portal']
  },
  {
    id: 'albader-site',
    title: 'Al Bader Ship Services',
    category: 'Commercial & Client',
    description: 'Marine repair and ship maintenance technical support portal.',
    liveUrl: 'https://albadershipservices.com/',
    tags: ['Core PHP', 'JavaScript', 'HTML5', 'CSS3'],
    image: 'https://images.unsplash.com/photo-1524522173746-f628baad3644?auto=format&fit=crop&w=1200&q=80',
    client: 'Al Bader Ship Services',
    featured: false,
    highlights: ['Marine technical services showcase', 'Responsive layout']
  }
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'srv-1',
    title: 'Full Stack Web Development',
    description: 'End-to-end web application development using React, PHP, Laravel, Node.js, and MySQL with robust backend architectures.',
    iconName: 'Code2',
    features: ['Custom SPA / MPA Architectures', 'Scalable Database Schemas', 'High Performance & Security', 'Modern Clean UI/UX']
  },
  {
    id: 'srv-2',
    title: 'Frontend & 3D Interactive UI',
    description: 'Crafting visually stunning Awwwards-grade websites with Three.js, GSAP animations, Framer Motion, and Tailwind CSS.',
    iconName: 'Sparkles',
    features: ['3D WebGL Graphics', '60 FPS GSAP Animations', 'Responsive Mobile Layouts', 'Dark / Cyber Aesthetics']
  },
  {
    id: 'srv-3',
    title: 'ERP & Admin Dashboards',
    description: 'Tailored enterprise resource planning solutions, billing engines, analytics dashboards, and workflow automation.',
    iconName: 'Layers',
    features: ['Real-time Data Visualizations', 'PDF Invoicing & Billing Engines', 'Role-Based User Permissions', 'Audit Logging & Security']
  },
  {
    id: 'srv-4',
    title: 'REST API & Backend Engineering',
    description: 'Designing high-throughput RESTful APIs, third-party API integrations (payment, cURL, AI), and authentication systems.',
    iconName: 'Cpu',
    features: ['JWT & OAuth Authentication', 'Third-Party API Integrations', 'Data Caching & Rate Limiting', 'Comprehensive API Documentation']
  }
];

export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    id: 'ach-1',
    title: 'Coding Ninjas Full Stack Program',
    organization: 'Coding Ninjas',
    date: 'Certified',
    description: 'Successfully completed rigorous full stack software development curriculum with high distinction.',
    badgeText: 'Full Stack Certified'
  },
  {
    id: 'ach-2',
    title: 'Graduated from G.J. College, Rambagh',
    organization: 'Bihta, Patna, Bihar',
    date: 'Aug 2016 – Aug 2018',
    description: 'Completed Bachelor degree with academic excellence in computer science and logical analytics.',
    badgeText: 'Graduation Degree'
  },
  {
    id: 'ach-3',
    title: '15+ Commercial Live Client Sites',
    organization: 'Property Negotiators & Freelance',
    date: '2016 – Present',
    description: 'Delivered high-impact live websites for international shipping, maritime, and corporate businesses.',
    badgeText: '15+ Live Deployments'
  },
  {
    id: 'ach-4',
    title: 'Core PHP & API Specialist',
    organization: 'Commercial Projects',
    date: 'Continuous',
    description: 'Engineered complex cURL API integrations (e.g., Cricbuzz Live Scores) and custom CMS engines.',
    badgeText: 'API Specialist'
  }
];

export const CERTIFICATES_DATA: CertificateItem[] = [
  {
    id: 'cert-1',
    title: 'Web Development | Front End',
    issuer: 'Coding Ninjas',
    issueDate: 'Certified',
    credentialUrl: 'https://ninjasfiles.s3.amazonaws.com/certificate_aff29beae1703a4c_e93aecdff37774f380ede8fcaa810d3e.pdf',
    thumbnailUrl: 'https://images.unsplash.com/photo-1593720213428-28a5b9e94613?auto=format&fit=crop&w=800&q=80',
    skills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js', 'Responsive Web UI', 'DOM Manipulation'],
    description: 'Official certification in Web Development & Front End engineering from Coding Ninjas, validating expertise in modern JavaScript frameworks, asynchronous programming, DOM architectures, and responsive user interfaces.',
    verified: true,
    certificateId: 'AFF29BEAE1703A4C'
  },
  {
    id: 'cert-2',
    title: 'Data Structure & Algorithms | Introduction to Python',
    issuer: 'Coding Ninjas',
    issueDate: 'Certified',
    credentialUrl: 'https://ninjasfiles.s3.amazonaws.com/certificate_cdaa5f37e5001ccc_4371976d3a139d9d8ee44566a941d716.pdf',
    thumbnailUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
    skills: ['Python', 'Data Structures', 'Algorithms', 'Recursion', 'Time & Space Complexity', 'OOPs'],
    description: 'Comprehensive certification in Data Structures & Algorithms with Python, mastering algorithmic complexity, dynamic arrays, linked lists, binary trees, sorting algorithms, and logical problem solving.',
    verified: true,
    certificateId: 'CDAA5F37E5001CCC'
  },
  {
    id: 'cert-3',
    title: 'Fundamentals of Artificial Intelligence',
    issuer: 'Coding Ninjas',
    issueDate: 'Certified',
    credentialUrl: 'https://ninjasfiles.s3.amazonaws.com/certificate-865593-8394d37ef7b3b15b1614d26a75370508.pdf',
    thumbnailUrl: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=800&q=80',
    skills: ['Artificial Intelligence', 'Machine Learning Foundations', 'State Space Search', 'Neural Networks', 'AI Logic'],
    description: 'Specialized certification in Artificial Intelligence fundamentals, covering heuristic search algorithms, decision trees, neural network principles, model optimization, and intelligent system workflows.',
    verified: true,
    certificateId: 'CN-865593-8394D37E'
  }
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 'test-1',
    name: 'Capt. R. K. Sharma',
    role: 'Director of Marine Operations',
    company: 'Navisurance Marine Services',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    content: 'Lokesh developed our core corporate inspection portal with incredible attention to detail. His understanding of backend PHP workflows and secure databases transformed our vessel audit cycle.',
    rating: 5,
    projectTitle: 'Navisurance Marine Portal',
    projectLink: 'https://navisurance.com/',
    location: 'Mumbai, India'
  },
  {
    id: 'test-2',
    name: 'Sarih Al-Mansoor',
    role: 'Managing Partner',
    company: 'Al Daleel Business Solutions',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    content: 'Extremely professional and highly skilled developer. Lokesh delivered our multi-lingual corporate web solution ahead of schedule with flawless mobile responsiveness and cURL API integrations.',
    rating: 5,
    projectTitle: 'Al Daleel Corporate Web',
    projectLink: 'https://aldaleel.co/',
    location: 'Dubai, UAE'
  },
  {
    id: 'test-3',
    name: 'Vikram Mehta',
    role: 'Head of Fleet Logistics',
    company: 'United Class Inspection Corp',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80',
    content: 'Working with Lokesh was a breeze. He built our custom CMS and inspection booking engine. The performance and security standards are outstanding.',
    rating: 5,
    projectTitle: 'United Class Portal',
    projectLink: 'https://unitedclass.org/',
    location: 'Singapore'
  },
  {
    id: 'test-4',
    name: 'Anand V. Nambiar',
    role: 'General Manager',
    company: 'Kanha Sea Shipping',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80',
    content: 'Lokesh created a clean, fast cargo tracking and shipping portal for Kanha Sea Shipping. Our international clients love the smooth UI and live shipment inquiry module.',
    rating: 5,
    projectTitle: 'Kanha Sea Shipping Portal',
    projectLink: 'http://kanhaseashshipping.com/',
    location: 'Gujarat, India'
  },
  {
    id: 'test-5',
    name: 'David Harrington',
    role: 'Senior Tech Lead',
    company: 'Oceanic ERP Systems',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    content: 'Lokesh’s Laravel and React skills are top tier. He built dynamic PDF generators, automated billing routines, and complex role-based access controllers for our enterprise agency ERP.',
    rating: 5,
    projectTitle: 'Oceanic Agency ERP',
    location: 'London, UK'
  }
];


