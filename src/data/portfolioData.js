export const profile = {
  name: 'Abhishek Kumar Yadav',
  shortName: 'Abhishek',
  role: 'AI Product Engineer',
  headline: 'AI Product Engineer building high-craft mobile & full-stack systems.',
  subheadline:
    'Software Development Engineer (SDE-I) at Galaxy.ai (Magica AI) and Founder of Team Hazelnut. Shipping cross-platform Flutter & native SwiftUI experiences, serverless backends, and profitable consumer apps.',
  location: 'India',
  email: 'abhishek91272@gmail.com',
  phone: '+91 9122748272',
  resumeUrl:
    'https://drive.google.com/file/d/19P7yvLsOjNXLzU6jmrHF3RNjzL_Vh9-E/view?usp=sharing',
  socials: {
    github: 'https://github.com/abhishek12221732',
    linkedin: 'https://www.linkedin.com/in/abhishekkumar1732/',
    leetcode: 'https://leetcode.com/u/abhishek1732/',
    teamHazelnut: 'https://teamhazelnut.github.io/teamhazelnut/',
  },
  highlights: [
    { label: 'Current Role', value: 'SDE-I @ Galaxy.ai', detail: 'Promoted from Intern in 6 mo' },
    { label: 'App Installs', value: '10,000+', detail: 'Across 2 Play Store apps' },
    { label: 'Store Rating', value: '5.0 ★', detail: '68 reviews on Chat to PDF' },
    { label: 'Core Focus', value: 'Mobile & AI', detail: 'Flutter, SwiftUI & Full-Stack' },
  ],
};

export const experiences = [
  {
    id: 'galaxy-ai',
    company: 'Galaxy.ai (Magica AI)',
    role: 'Software Development Engineer - I',
    team: 'Mobile App Team',
    period: 'Nov 2026 – Present',
    badge: 'Current',
    previousRole: 'Software Engineering Intern (Flutter / Mobile App Team) · May 2026 – Nov 2026',
    summary:
      'Engineering core cross-platform mobile experiences for Magica AI (formerly Galaxy.ai), an all-in-one AI super agent and multi-model workspace on iOS and Android.',
    highlights: [
      'Architected and shipped the standalone Tools feature, enabling users to run specialized AI models individually with upfront credit cost estimation and streamlined workflows.',
      'Engineered v2 billing and credit usage tracking alongside in-app paywalls and subscription flows for tiered plans and real-time usage deduction.',
      'Developed native SwiftUI platform views to implement iOS Liquid Glass visual effects, bridging native iOS UI components into the Flutter codebase.',
      'Led large-scale code deduplication and targeted performance optimizations, reducing codebase redundancy and improving UI responsiveness and app stability.',
    ],
    stack: ['Flutter', 'Dart', 'SwiftUI', 'iOS Platform Views', 'In-App Purchases', 'AI Workflows'],
  },
  {
    id: 'team-hazelnut',
    company: 'Team Hazelnut',
    role: 'Founder & Lead Mobile Developer',
    team: 'Indie Studio · Play Store',
    period: 'Jan 2025 – Present',
    badge: 'Founder',
    summary:
      'Founded an independent app studio shipping production consumer utilities and real-time social products to 10,000+ users on Google Play.',
    highlights: [
      'Chat to PDF Converter: Built a Regex-based multi-line WhatsApp chat parser supporting all languages, timezones, and embedded media with Share Intent deep-linking and RevenueCat monetization (~7,000+ downloads, 5.0★, ~₹4,000/mo).',
      'Feelings: Engineered a modular Flutter architecture (Provider + Repository pattern) reducing widget rebuilds by 40%, backed by Firebase Firestore real-time sync (<150ms), Cloud Functions, and encrypted media handling (~3,000+ downloads).',
    ],
    stack: ['Flutter', 'Firebase', 'Cloud Functions', 'RevenueCat', 'Regex Parsing', 'PWA'],
  },
];

export const education = [
  {
    institution: 'Lovely Professional University, Punjab',
    degree: 'B.Tech in Computer Science and Engineering',
    period: '2022 – 2026',
    score: 'CGPA: 8.59',
    note: 'Summer Training in DSA & MongoDB (Jun–Jul 2024)',
  },
  {
    institution: 'O. P. Jindal School, Patratu',
    degree: 'Intermediate (PCM)',
    period: '2020 – 2021',
    score: '96.0%',
  },
];

export const skillGroups = [
  {
    title: 'Mobile & Native',
    items: ['Flutter', 'Dart', 'SwiftUI', 'iOS Platform Views', 'Provider', 'Hive', 'RevenueCat', 'Play Store & App Store'],
  },
  {
    title: 'Frontend & Product',
    items: ['React', 'TypeScript', 'JavaScript', 'Next.js', 'Tailwind CSS', 'Vite', 'Framer Motion'],
  },
  {
    title: 'Backend & Databases',
    items: ['Node.js', 'Express', 'Flask', 'Django', 'Firebase', 'Cloud Functions', 'Supabase', 'PostgreSQL'],
  },
  {
    title: 'Deployment & Release',
    items: ['GitHub Actions', 'Docker', 'GCP', 'Google Play Console', 'App Store Connect', 'RevenueCat', 'Git'],
  },
];
