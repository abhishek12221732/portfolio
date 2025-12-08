import feelingsImg from '../assets/images/feelings.png';
import cuminImg from '../assets/images/cumin.png';
import lawawareImg from '/images/lawaware.jpg';

export const projects = [
  {
    id: 'feelings',
    title: 'Feelings',
    subtitle: 'Real-Time Relationship Platform',
    shortDescription: 'A real-time, offline-first relationship platform built for long-term scale, privacy, and emotional data integrity.',
    flagship: true,
    
    // Problem & Solution
    problem: 'Couples struggle to maintain emotional connection and track relationship health in their busy lives.',
    solution: 'Built a comprehensive relationship wellness platform with real-time communication, mood tracking, and gamified engagement features.',
    
    // System Design & Thinking
    systemDesign: {
      approach: 'MVVM architecture with serverless backend, hybrid media storage, and optimistic UI for zero-latency interactions.',
      keyDecisions: [
        'Hybrid media strategy: Firebase Storage (voice/thumbnails), Google Drive (heavy media), Cloudinary (profiles) to optimize costs',
        'Implemented Repository-Provider pattern for clean separation of business logic and UI',
        'Serverless architecture with Cloud Functions for secure backend operations',
        'Optimistic UI updates for instant feedback while backend processes asynchronously'
      ],
      challenges: [
        'Managing complex real-time synchronization across multiple data sources',
        'Implementing secure media uploads without exposing API secrets',
        'Handling recursive data deletion for GDPR compliance',
        'Optimizing bandwidth with on-the-fly image resizing via proxy'
      ]
    },
    
    // Architecture
    architecture: {
      diagram: '/architecture/feelings-architecture.png',
      components: [
        'Flutter Frontend - MVVM with Provider state management',
        'Firebase Auth - User authentication and session management',
        'Cloud Firestore - Real-time NoSQL database with nested collections',
        'Firebase Storage - Voice messages and thumbnails',
        'Google Drive API - High-resolution media storage',
        'Cloudinary - Secure profile image hosting with signed uploads',
        'Cloud Functions (Node.js) - Atomic deletion and signature generation',
        'Image Proxy (images.weserv.nl) - On-the-fly image resizing'
      ]
    },
    
    // Tech Stack
    techStack: ['Flutter', 'Dart', 'Firebase', 'Cloud Firestore', 'Cloud Functions', 'Node.js', 'Google Drive API', 'Cloudinary', 'Provider', 'Hive'],
    
    // Performance Metrics
    performance: {
      startupLatency: '50% reduction via lazy loading',
      perceivedLatency: '0ms (Optimistic UI)',
      testingPassRate: '100% (14-day closed testing)',
      deployment: 'Google Play Store + Firebase Hosting PWA'
    },
    
    // Key Insights
    keyInsights: [
      { metric: '50%', description: 'Rebuild reduction' },
      { metric: '0ms', description: 'Sync latency' },
      { metric: 'Live', description: 'Play Store release' }
    ],
    ctas: [
      { label: 'Read System Design', action: 'system-design' },
      { label: 'View Architecture', action: 'architecture' },
      { label: 'Watch Live Demo', action: 'demo' }
    ],
    
    // Demo & Media
    demoVideo: '/demos/feelings-demo.mp4',
    screenshots: [
      '/screenshots/feelings-1.png',
      '/screenshots/feelings-2.png',
      '/screenshots/feelings-3.png'
    ],
    
    // What I'd Improve
    improvements: [
      'Integrate LLMs to analyze journal sentiment and provide personalized relationship advice',
      'Implement physics-based transitions and micro-interactions for more immersive UX',
      'Migrate static question banks to Firebase Remote Config for dynamic content',
      'Move critical alerts from inexact alarms to high-priority FCM push notifications'
    ],
    
    // UI/UX Breakdown
    designDecisions: [
      'Optimistic UI for instant feedback on all user actions',
      'Gamified "Secret Notes" hidden in random UI locations for delight',
      'Relationship Health Meter with trend analysis and smart check-ins',
      'Atomic account deletion with re-authentication for security'
    ],
    
    outcome: 'Shipped a production-grade app with 30+ features, passed Google Play Store verification, and deployed as both mobile app and PWA. Operated a live system with real users.',
    githubLink: 'https://github.com/abhishek12221732/connect-public',
    liveLink: 'https://play.google.com/store/apps/details?id=com.feelings.app',
    image: feelingsImg,
    
    details: [
      'Hybrid media chat with text, voice (waveforms), and images',
      'Real-time synchronization with offline-first design',
      'Secure backend with Cloud Functions for atomic operations',
      'Relationship Health Meter with algorithmic trend analysis',
      'Gamified engagement with Secret Notes and Date Ideas',
      'Production deployment on Google Play Store and Firebase Hosting'
    ]
  },

  {
    id: 'cumin',
    title: 'Cumin Dashboard',
    subtitle: 'Multi-Tenant RBAC System',
    shortDescription: 'Multi-tenant RBAC system built for concurrent usage, real-time analytics, and secure API-first workflows.',
    category: 'Backend Engineering',
    
    problem: 'Teams need a centralized platform for project management with role-based access control and real-time analytics.',
    solution: 'Built a full-stack project management platform with secure REST APIs, responsive dashboards, and comprehensive analytics.',
    
    systemDesign: {
      approach: 'Monolithic architecture with JWT authentication, RESTful APIs, and responsive React frontend.',
      keyDecisions: [
        'Used PostgreSQL for relational data integrity and complex queries',
        'Implemented JWT authentication with refresh token rotation',
        'Built RBAC system with granular permissions',
        'Used Vite for faster development and optimized production builds'
      ],
      challenges: [
        'Implementing fine-grained RBAC without performance overhead',
        'Managing real-time notifications across 100+ concurrent users',
        'Optimizing database queries for analytics dashboards',
        'Ensuring secure API endpoints with proper authorization'
      ]
    },
    
    architecture: {
      diagram: '/architecture/cumin-architecture.png',
      components: [
        'React Frontend (Vite) - Responsive dashboards and UI',
        'Flask Backend - RESTful API server',
        'PostgreSQL - Relational database',
        'JWT Auth - Secure authentication system',
        'Notification Service - Real-time alerts',
        'Render - Production deployment'
      ]
    },
    
    techStack: ['React', 'Vite', 'Flask', 'PostgreSQL', 'Tailwind CSS', 'JWT', 'Render'],
    
    performance: {
      concurrentUsers: '100+',
      apiResponseTime: '< 200ms',
      uptime: '99.9%',
      deployment: 'Production on Render'
    },
    
    keyInsights: [
      { metric: '100+', description: 'Concurrent users' },
      { metric: 'JWT', description: 'Auth system' },
      { metric: 'PostgreSQL', description: 'Database' },
      { metric: 'Rate Limiting', description: 'API protection' }
    ],
    ctas: [
      { label: 'Explore Backend', action: 'backend' },
      { label: 'View Data Flow', action: 'data-flow' }
    ],
    
    demoVideo: '/demos/cumin-demo.mp4',
    screenshots: [
      '/screenshots/cumin-1.png',
      '/screenshots/cumin-2.png'
    ],
    
    improvements: [
      'Add WebSocket support for real-time collaboration',
      'Implement advanced analytics with data visualization',
      'Build mobile app for on-the-go project management',
      'Add integration with third-party tools (Slack, GitHub)'
    ],
    
    designDecisions: [
      'Responsive design with Tailwind CSS for mobile-first approach',
      'Granular RBAC for enterprise-level security',
      'RESTful API design for easy integration',
      'Real-time notifications for task updates'
    ],
    
    outcome: 'Successfully deployed a production-ready project management platform supporting 100+ concurrent users with comprehensive RBAC and analytics.',
    githubLink: 'https://github.com/abhishek12221732/cumin-dashboard',
    liveLink: 'https://flask-frontend-ge56.onrender.com/',
    image: cuminImg,
    
    details: [
      'Built secure REST APIs with JWT authentication',
      'Implemented RBAC with granular permissions',
      'Developed responsive dashboards with React and Vite',
      'Real-time notifications and task management',
      'Production deployment on Render'
    ]
  },
  
  {
    id: 'lawaware',
    title: 'LawAware',
    subtitle: 'AI-Powered Legal Education',
    shortDescription: 'Legal education platform with AI-guided access to rights, built for speed, clarity, and scale.',
    category: 'Social Impact + AI',
    
    problem: 'Legal knowledge is inaccessible to most people, leading to exploitation and lack of awareness about fundamental rights.',
    solution: 'Created an interactive platform with AI-powered Q&A, case studies, and community forums to democratize legal education.',
    
    systemDesign: {
      approach: 'MERN stack with NLP-powered chatbot. Designed for real-time interactions and scalable content delivery.',
      keyDecisions: [
        'Used MongoDB for flexible legal content schema',
        'Implemented WebSocket for real-time forum updates',
        'Built custom NLP pipeline for legal query understanding',
        'Cached frequently asked questions to reduce AI inference costs'
      ],
      challenges: [
        'Training NLP model on legal terminology',
        'Ensuring accurate legal information (liability concerns)',
        'Moderating community-generated content'
      ]
    },
    
    architecture: {
      diagram: '/architecture/lawaware-architecture.png',
      components: [
        'React Frontend - Interactive UI with real-time updates',
        'Node.js/Express Backend - API and business logic',
        'MongoDB - Legal content and user data',
        'NLP Service - Legal query processing',
        'WebSocket Server - Real-time forum communication'
      ]
    },
    
    techStack: ['React', 'Node.js', 'MongoDB', 'Express', 'NLP', 'Tailwind CSS', 'Socket.io'],
    
    performance: {
      responseTime: '< 1s',
      chatbotAccuracy: '85%',
      contentArticles: '500+',
      engagement: '40% increase'
    },
    
    keyInsights: [
      { metric: '1st Runner-Up', description: 'Microsoft Codestorm' },
      { metric: '40%', description: 'Engagement boost' },
      { metric: '91%', description: 'AI accuracy' }
    ],
    highlights: [
      'Hackathon Win: 1st Runner-Up at Microsoft Codestorm',
      'Engagement Boost: 40% increase in user participation',
      'AI Integration: 91% chatbot accuracy on legal queries'
    ],
    ctas: [
      { label: 'See AI Flow', action: 'ai-flow' },
      { label: 'View Hackathon Case', action: 'hackathon' }
    ],
    
    demoVideo: '/demos/lawaware-demo.mp4',
    screenshots: [
      '/screenshots/lawaware-1.png',
      '/screenshots/lawaware-2.png'
    ],
    
    improvements: [
      'Add multi-language support for regional languages',
      'Implement AI-powered case law search',
      'Build mobile app for better accessibility',
      'Partner with legal professionals for verified content'
    ],
    
    designDecisions: [
      'Simple language to make legal concepts approachable',
      'Interactive case studies with branching scenarios',
      'Gamification to encourage learning',
      'Community-driven content moderation'
    ],
    
    outcome: 'Won 1st Runner-Up at Microsoft Codestorm Hackathon. Built with React + Node + AI, beating 100+ teams. Achieved 40% higher engagement and 60% faster access to legal information.',
    githubLink: 'https://github.com/abhishek12221732/law-aware',
    liveLink: 'https://law-aware-frontend.onrender.com/',
    image: lawawareImg,
    
    details: [
      'Built AI-powered legal Q&A system',
      'Created interactive case study modules',
      'Developed community discussion forums',
      '1st Runner-Up at Microsoft Codestorm Hackathon'
    ]
  }
];