export interface Certification {
  id: string;
  title: string;
  issuer: string;
  issued: string;
  validUntil: string;
  credentialId: string;
  verifyUrl: string;
  image: string;
  imageAlt: string;
  summary: string;
}

export interface TrackerStop {
  id: string;
  title: string;
  organization: string;
  location: string;
  period: string;
  status: 'active' | 'completed';
  statusLabel: string;
  trackingCode: string;
  highlights: string[];
}

export interface ProjectHighlight {
  name: string;
  subtitle: string;
  coverImage: string;
  coverImageAlt: string;
  stack: string[];
  description: string;
  url?: string;
  articleUrl?: string;
}

export const profile = {
  fullName: "Akmal Rafi Nursya'bani",
  shortName: 'Akmal Rafi',
  initials: 'AR',
  role: 'Android Developer · Kotlin & Jetpack Compose · Indonesia',
  availability: 'Available for work',
  greeting: 'Hello!',
  heroHeadlinePrefix: 'Crafting thoughtful',
  heroHeadlineHighlight: 'Android experiences',
  heroHeadlineSuffix: 'with Kotlin & Compose.',
  heroSubcopy:
    'Certified Android Developer from Indonesia with a learn-then-adapt mindset. I translate real user requirements into clean, accessible Kotlin & Jetpack Compose apps that answer customer needs and meet business objectives.',
  metaDescription:
    "Akmal Rafi Nursya'bani — Android Developer specializing in Kotlin, Jetpack Compose, Material 3, and MVVM architecture from Indonesia.",
  location: 'Cibinong, West Java, Indonesia',
  email: 'akmalrafi81@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/akmalrafi',
  githubUrl: 'https://github.com/akmalrafinursyabani',
  avatar: '/images/akmal-profile.jpg',
  coreSkills: [
    'Kotlin',
    'Jetpack Compose',
    'Material 3',
    'MVVM & Clean Architecture',
    'TensorFlow Lite',
    'UI/UX & Technical Docs',
  ],
  softSkills: [
    'Never-ending Learning',
    'Adaptability',
    'User Empathy',
    'Clear Communication',
    'Structured Thinking',
    'Teamwork & Problem Solving',
  ],
  aboutParagraphs: [
    'I am an Information Systems graduate and Master Student of Management, pursuing on marketing concentration, with hands-on experience in Android application development using Kotlin, Jetpack Compose, and MVVM architecture. With a background in design and engineering, I turned user research and product goals into functional mobile apps, clear user stories, and maintainable codebases.',
    'With a background spanning UI/UX design, software engineering, and real-world small business operations (where I built and deployed a digital POS system for daily retail workflows), I bring both technical and practical product empathy to every project I deliver.',
  ],
  aboutPillars: [
    {
      label: 'Core Craft',
      value: 'Kotlin & Compose',
      detail: 'Declarative UI, Material 3 theming, MVVM & clean separation of concerns.',
    },
    {
      label: 'Mindset',
      value: 'Learn, Then Adapt',
      detail: '5 Dicoding certifications plus continuous study in Management & Android.',
    },
    {
      label: 'Product Lens',
      value: 'Design to Delivery',
      detail: 'From user research and developer handoff to shipping real-world tools.',
    },
  ],
  featuredProjects: [
    {
      name: 'Sip Saya Catat',
      subtitle: 'Local-First Notes App · v0.1.0-mvp',
      coverImage: '/images/blog/sip-saya-catat/hero-placeholder.svg',
      coverImageAlt: 'Sip Saya Catat local-first Android notes app preview placeholder',
      stack: ['Kotlin', 'Jetpack Compose', 'Room', 'Express API', 'QA Automation'],
      description:
        'Local-first Android notes app synced with an Express API and React Web client via a shared JSON block contract, backed by 111 automated tests.',
      url: 'https://github.com/akmalrafinursyabani/sip-saya-catat-docs',
      articleUrl: '/blog/sip-saya-catat-local-first-notes-app',
    },
    {
      name: 'BiteGuard AI',
      subtitle: 'Android Allergen Scanner Application',
      coverImage: '/images/projects/biteguard-ai.svg',
      coverImageAlt: 'BiteGuard AI Android allergen scanner placeholder cover',
      stack: ['Kotlin', 'Jetpack Compose', 'TensorFlow Lite', 'OCR'],
      description:
        'Scans product ingredient labels via OCR to detect hidden or scientific-name allergens using on-device model inference and personalised user profiles.',
      url: 'https://github.com/akmalrafinursyabani/BiteGuard_Android',
    },
    {
      name: 'e-Presensi Kota Solok',
      subtitle: 'Undergraduate Thesis · Android Attendance App',
      coverImage: '/images/projects/epresensi-solok.svg',
      coverImageAlt: 'e-Presensi Kota Solok Android attendance app placeholder cover',
      stack: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Geofencing'],
      description:
        'Location-based Android attendance application using geofencing verification and MVVM architecture for reliable employee check-ins.',
    },
    {
      name: 'Dicostory by Arafin',
      subtitle: 'Native Android Story-Sharing App',
      coverImage: '/images/projects/dicostory.svg',
      coverImageAlt: 'Dicostory by Arafin Android story-sharing app placeholder cover',
      stack: ['Kotlin', 'Clean Architecture', 'Android SDK'],
      description:
        'Native story-sharing Android app crafted with modern Android development standards and clean architecture practices.',
    },
  ] satisfies ProjectHighlight[],
  certifications: [
    {
      id: 'android-expert',
      title: 'Menjadi Android Developer Expert',
      issuer: 'Dicoding Indonesia',
      issued: 'Nov 2026',
      validUntil: 'Nov 2029',
      credentialId: 'L4PQWEYQ7PO1',
      verifyUrl: 'https://www.dicoding.com/certificates/L4PQWEYQ7PO1',
      image: '/images/certifications/dicoding-android-expert.png',
      imageAlt: 'Certificate preview for Menjadi Android Developer Expert by Dicoding Indonesia',
      summary:
        'Advanced Android engineering covering Clean Architecture, Reactive Programming, Dependency Injection, Modularization, Security, and CI/CD.',
    },
    {
      id: 'android-intermediate',
      title: 'Belajar Pengembangan Android Intermediate',
      issuer: 'Dicoding Indonesia',
      issued: 'Oct 2026',
      validUntil: 'Oct 2029',
      credentialId: '6RPNOYO24X2M',
      verifyUrl: 'https://www.dicoding.com/certificates/6RPNOYO24X2M',
      image: '/images/certifications/dicoding-android-inter.png',
      imageAlt: 'Certificate preview for Belajar Pengembangan Android Intermediate by Dicoding Indonesia',
      summary:
        'Advanced UI animations, localization, media & camera handling, geofencing/location services, Paging 3, and automated testing.',
    },
    {
      id: 'android-fundamental',
      title: 'Belajar Fundamental Aplikasi Android',
      issuer: 'Dicoding Indonesia',
      issued: 'Oct 2026',
      validUntil: 'Oct 2029',
      credentialId: '72ZDMVGRQZYW',
      verifyUrl: 'https://www.dicoding.com/certificates/72ZDMVGRQZYW',
      image: '/images/certifications/dicoding-android-fundamental.png',
      imageAlt: 'Certificate preview for Belajar Fundamental Aplikasi Android by Dicoding Indonesia',
      summary:
        'Core Android architecture components, Retrofit networking, Room local persistence, background scheduling, and unit/UI testing.',
    },
    {
      id: 'solid-principles',
      title: 'Belajar Prinsip Pemrograman SOLID',
      issuer: 'Dicoding Indonesia',
      issued: 'Oct 2026',
      validUntil: 'Oct 2029',
      credentialId: 'NVP7WQ4QRZR0',
      verifyUrl: 'https://www.dicoding.com/certificates/NVP7WQ4QRZR0',
      image: '/images/certifications/dicoding-solid.png',
      imageAlt: 'Certificate preview for Belajar Prinsip Pemrograman SOLID by Dicoding Indonesia',
      summary:
        'Object-oriented design mastery applying Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion.',
    },
    {
      id: 'devops-basics',
      title: 'Belajar Dasar-Dasar DevOps',
      issuer: 'Dicoding Indonesia',
      issued: 'Nov 2026',
      validUntil: 'Nov 2029',
      credentialId: 'JMZVLVQNQXN9',
      verifyUrl: 'https://www.dicoding.com/certificates/JMZVLVQNQXN9',
      image: '/images/certifications/dicoding-devops-basic.png',
      imageAlt: 'Certificate preview for Belajar Dasar-Dasar DevOps by Dicoding Indonesia',
      summary:
        'DevOps culture, CALMS principles, CI/CD delivery pipelines, automation practices, and reliable software lifecycle workflows.',
    },
  ] satisfies Certification[],
  workExperience: [
    {
      id: 'ray-juice',
      title: 'Small Business Owner',
      organization: 'Ray Juice',
      location: 'Cibinong, West Java, Indonesia',
      period: 'April 2026 – Present',
      status: 'active',
      statusLabel: 'Current',
      trackingCode: 'WRK-02',
      highlights: [
        'Built and implemented a digital Point of Sale (POS) system to record daily transactions and track sales data.',
        'Managed end-to-end supply chain, inventory planning, and daily store operations to improve and accelerate customer excellence.',
      ],
    },
    {
      id: 'indo-artha',
      title: 'UI/UX Designer',
      organization: 'Indo Artha Teknologi',
      location: 'Jakarta, Indonesia',
      period: 'August 2025 – April 2026',
      status: 'completed',
      statusLabel: '',
      trackingCode: 'WRK-01',
      highlights: [
        "Conducted user research to create data-driven designs for the company's digital product.",
        'Collaborated closely with developers during handoff to build and deploy features seamlessly.',
        'Archived and maintained product features in structured, team-ready technical documentation.',
      ],
    },
  ] satisfies TrackerStop[],
  educationMilestones: [
    {
      id: 'unpam',
      title: 'Master of Management (Marketing Concentration)',
      organization: 'Universitas Pamulang',
      location: 'South Tangerang, Indonesia',
      period: 'August 2026 – August 2028 (Expected)',
      status: 'active',
      statusLabel: 'In Progress',
      trackingCode: 'EDU-03',
      highlights: [
        'Expanding product and business leadership perspective with a focus on marketing strategy and customer-centric value delivery.',
      ],
    },
    {
      id: 'unand',
      title: 'Bachelor of Computer Science, Information Systems',
      organization: 'Universitas Andalas',
      location: 'Padang, West Sumatra, Indonesia',
      period: 'August 2020 – July 2025',
      status: 'completed',
      statusLabel: 'Completed',
      trackingCode: 'EDU-02',
      highlights: [
        'Completed undergraduate thesis building e-Presensi Kota Solok — a geofenced Android attendance app in Kotlin, Jetpack Compose, and MVVM.',
      ],
    },
    {
      id: 'smkn1-cibinong',
      title: 'Software Engineering',
      organization: 'SMKN 1 Cibinong',
      location: 'Cibinong, West Java, Indonesia',
      period: 'July 2017 – May 2020',
      status: 'completed',
      statusLabel: 'Completed',
      trackingCode: 'EDU-01',
      highlights: [
        'Built early software engineering foundations in programming logic, databases, and application development.',
      ],
    },
  ] satisfies TrackerStop[],
};
