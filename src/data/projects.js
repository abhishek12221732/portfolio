import feelingsIcon from '../assets/images/feelings-icon.png';
import chat2pdfImg from '../assets/images/chat2pdf.png';
import cuminImg from '../assets/images/cumin.png';
import founderImg from '../assets/images/founder.png';

export const projects = [
  {
    id: 'chat-to-pdf',
    title: 'Chat to PDF Converter',
    subtitle: 'WhatsApp Export & Parsing Utility',
    shortDescription: 'Monetized Flutter utility converting multi-language WhatsApp chat exports with embedded media into clean, printable PDFs.',
    category: 'Mobile Utility · Team Hazelnut',
    flagship: true,

    problem: 'WhatsApp chat exports vary wildly across regional date formats, timezones, and Unicode scripts, making it painful to archive or print conversations with media intact.',
    solution: 'Built a fault-tolerant, locale-aware Regex multi-line parser in Flutter with Android Share Intent deep-linking, embedded image rendering, and RevenueCat dynamic pricing.',

    systemDesign: {
      approach: 'Streaming multi-line Regex parser paired with an isolate-friendly PDF layout engine and native Android Share Intent entry points.',
      keyDecisions: [
        'Designed a locale- and timezone-agnostic Regex state machine to handle 12h/24h formats, multi-line messages, and RTL/CJK/Devanagari scripts',
        'Integrated Android Share Intent deep-linking so users can export directly from WhatsApp in one tap',
        'Embedded inline images and attachments cleanly into paginated PDF documents without OOM crashes',
        'Implemented RevenueCat for dynamic pricing, paywalls, and subscription/one-time unlock management'
      ],
      challenges: [
        'Handling inconsistent WhatsApp export date/time delimiters across iOS, Android, and regional locales',
        'Rendering all Unicode scripts and emojis reliably inside generated PDFs',
        'Keeping memory usage flat when processing multi-thousand-line chats with embedded photos'
      ]
    },

    architecture: {
      components: [
        'Flutter UI - Clean export wizard with preview & customization',
        'Locale-Aware Chat Parser - Multi-line Regex engine for global date/time formats',
        'Share Intent Bridge - Direct launch from WhatsApp share sheet',
        'PDF Generation Engine - Paginated rendering with embedded media & Unicode fonts',
        'RevenueCat SDK - Dynamic pricing, entitlements, and purchase verification'
      ]
    },

    techStack: ['Flutter', 'Dart', 'Regex Parser', 'Share Intent', 'RevenueCat', 'PDF Engine', 'Google Play'],

    performance: {
      downloads: '7,000+ installs on Google Play',
      rating: '5.0 ★ (68 reviews)',
      revenue: '~₹4,000 / month',
      deployment: 'Google Play Store (Production)'
    },

    keyInsights: [
      { metric: '7,000+', description: 'Play Store downloads' },
      { metric: '5.0 ★', description: '68 user reviews' },
      { metric: '₹4K/mo', description: 'Recurring revenue' },
      { metric: 'Global', description: 'All languages & locales' }
    ],

    improvements: [
      'Add cloud backup and batch export for legal/enterprise archiving',
      'Support Telegram and Signal chat export formats',
      'Ship iOS version via App Store with SwiftUI share extension'
    ],

    designDecisions: [
      'One-tap Share Intent workflow directly from WhatsApp',
      'Customizable PDF themes, date range filters, and sender highlights',
      '100% on-device parsing for user privacy — chats never leave the phone'
    ],

    outcome: 'Scaled to 7,000+ downloads with a 5.0★ rating across 68 reviews and ~₹4,000/month in revenue under Team Hazelnut.',
    liveLink: 'https://play.google.com/store/apps/details?id=com.hazelnut.whatsapp_pdf_converter',
    liveLabel: 'Google Play',
    image: chat2pdfImg,

    details: [
      '7,000+ downloads and 5.0★ rating (68 reviews) on Google Play',
      'Generates ~₹4,000/month via RevenueCat dynamic pricing',
      'Complex multi-line Regex parser supporting all languages, characters, and timezones',
      'Supports embedded images and Share Intent deep-linking from WhatsApp'
    ]
  },

  {
    id: 'feelings',
    title: 'Feelings',
    subtitle: 'Real-Time Relationship Platform',
    shortDescription: 'A real-time, offline-first relationship platform built for long-term scale, privacy, and emotional data integrity.',
    category: 'Mobile & PWA · Team Hazelnut',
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
      startupLatency: '40% fewer widget rebuilds',
      perceivedLatency: '0ms (Optimistic UI) · <150ms sync',
      downloads: '3,000+ downloads on Google Play',
      deployment: 'Google Play Store + Firebase Hosting PWA'
    },
    
    // Key Insights
    keyInsights: [
      { metric: '3,000+', description: 'Play Store downloads' },
      { metric: '40%', description: 'Rebuild reduction' },
      { metric: '<150ms', description: 'Firestore sync' },
      { metric: 'Live', description: 'Play Store & PWA' }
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
    
    outcome: 'Shipped a production-grade app with 30+ features to 3,000+ users on Google Play and PWA. Currently overhauling the architecture and adding monetization.',
    githubLink: 'https://github.com/abhishek12221732/connect-public',
    liveLink: 'https://play.google.com/store/apps/details?id=com.feelings.app',
    liveLabel: 'Google Play',
    image: feelingsIcon,
    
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
    id: 'founder-dashboard',
    title: 'Founder Dashboard',
    subtitle: 'MVP Asset / Business OS',
    shortDescription: 'A production-ready internal tooling framework. Deployable in minutes, not months.',
    category: 'Internal Tooling',
    
    problem: 'Most internal tools are spaghetti code built in a weekend, lacking security, reliability, and scalability.',
    solution: 'Built an Execution Asset designed for speed, security, and reliability using the modern standard stack (React, TypeScript, Supabase).',
    
    systemDesign: {
      approach: 'Modular "Cookie-cutter" architecture enabling rapid addition of new modules (e.g., Inventory, CRM) with built-in RBAC and audit logging.',
      keyDecisions: [
        'Used Supabase for backend-as-a-service to accelerate development',
        'Implemented Native Role-Based Access Control (RBAC) securely at the database level',
        'Chosen Shadcn/UI for professional, accessible, and customizable components',
        'Integrated Zod for robust form validation and type safety'
      ],
      challenges: [
        'Designing a flexible architecture that accommodates various internal tooling needs',
        'Ensuring secure access control with different user roles (Admin vs. Viewer)',
        'Handling large datasets with high-performance data tables and server-side pagination'
      ]
    },
    
    architecture: {
      diagram: '/architecture/founder-architecture.png', // Placeholder or use generic
      components: [
        'React 18 + Vite - Frontend framework',
        'Supabase - Backend/DB (PostgreSQL + Auth + Realtime)',
        'React Query - State management and data fetching',
        'React Hook Form + Zod - Form handling and validation',
        'Recharts - Data visualization'
      ]
    },
    
    techStack: ['React 18', 'Vite', 'TypeScript', 'Tailwind CSS', 'Shadcn/UI', 'Supabase', 'React Query', 'Zod', 'Recharts'],
    
    performance: {
      deployment: 'Vercel + Supabase',
      buildSpeed: 'Blazing fast (Vite)',
      auditLog: 'Automatic tracking of all actions'
    },
    
    keyInsights: [
      { metric: '10min', description: 'New module setup' },
      { metric: 'RBAC', description: 'Built-in security' },
      { metric: 'Audit', description: 'Full activity log' }
    ],
    
    ctas: [
      { label: 'View Live App', action: 'live-app' },
      // { label: 'Watch Walkthrough', action: 'video-demo' } // Optional if we had a video link field that supports external
    ],
    
    demoVideo: 'https://drive.google.com/file/d/1ogNKcLbILLnSgZXlJdWDXTU7Vy3NmiZd/view?usp=sharing', // This might need untangling if the component expects a local path. I will use the string.
    screenshots: [
       // derived from hero or we can use placeholders if needed, but user didn't verify screenshots folder
    ],
    
    improvements: [
      'Add more pre-built modules for common business use cases',
      'Enhance mobile responsiveness for field operations',
      'Integrate AI for automated insights from data',
      'Add webhook support for external integrations'
    ],
    
    designDecisions: [
      'Drawer management system for editing records without context switching',
      'High-performance data tables with instant search and server-side pagination',
      'Real-time analytics dashboard for immediate business visibility',
      'Audit log "Black Box" for accountability and security'
    ],
    
    outcome: 'Created a business operating system that serves as a high-quality starting point for internal tools, ensuring security and speed.',
    githubLink: 'https://github.com/abhishek12221732/founder-dashboard',
    liveLink: 'https://founder-dashboard-phi.vercel.app/',
    image: founderImg,
    
    details: [
      'Secure Authentication & RBAC (Admin vs. Viewer)',
      'High-Performance Data Tables with Server-Side Pagination',
      'Professional Drawer Management System with Zod Validation',
      'Real-Time Analytics with Recharts',
      'Comprehensive Audit & Activity Log'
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
  }
];