export const RESUME_PDF_PATH =
  '/assets/aistudio/Emily_Smith_Resume_2026.docx_dabcfaa3.pdf';

export const EMILY_INFO = {
  firstName: 'Emily',
  lastName: 'Smith',
  fullName: 'Emily Smith',
  handle: '@emilysmith.design',
  tagline: 'Brand Design · Digital Marketing · Strategic Storytelling',
  voice: ['Curious', 'Clear', 'Strategic'],
  location: 'New York Metropolitan Area / Oxford, OH',
  email: 'esmith0208321@gmail.com',
  phone: '201-407-0818',
  linkedin: 'https://www.linkedin.com/in/emily-smith08/',
  headshot: '/assets/portfolio/home_canva/02_MAHca3t1qbE_1594x1582.png',
  bioLead:
    "Hi, I'm Emily Smith — a multidisciplinary creative with a background in digital marketing, brand design, content strategy, and emerging technology.",
  bioParagraphs: [
    "I'm interested in the intersection of creativity and strategy, particularly how research, visual identity, and storytelling can shape the way audiences connect with brands.",
    "My professional experience includes enterprise marketing, audience segmentation, SEO-driven editorial content, digital content operations, and creative development. Through this work, I've developed an appreciation for both the analytical and creative sides of marketing, and the importance of understanding an audience before determining how to reach them.",
    "I'm currently completing my degree in Emerging Technology in Business and Design at Miami University with a minor in Digital Marketing. Outside of my professional work, I enjoy drawing, photography, film, and live music, all of which continue to influence my creative perspective."
  ],
  education: {
    school: 'Miami University',
    degree: 'B.A. Emerging Technology in Business & Design',
    minor: 'Minor in Digital Marketing',
    honors: "May 2027 · 3.8 GPA · President's List (6 Semesters)"
  }
};

export interface CapabilityGroup {
  category: string;
  skills: string[];
}

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    category: 'Marketing & Strategy',
    skills: [
      'Audience segmentation',
      'Market research',
      'SEO & search intent',
      'Campaign development',
      'Content strategy',
      'Social media strategy'
    ]
  },
  {
    category: 'Brand & Creative Design',
    skills: [
      'Visual identity',
      'Brand guidelines',
      'Typography',
      'Packaging design',
      'Print design',
      'Creative direction'
    ]
  },
  {
    category: 'Content & Communication',
    skills: [
      'Copywriting',
      'Editorial strategy',
      'Technical & professional writing',
      'CMS management',
      'Content quality assurance',
      'Brand voice consistency'
    ]
  },
  {
    category: 'Digital & Emerging Technology',
    skills: [
      'UX/UI design',
      'Interactive prototyping',
      'AI integration & prompt design',
      'Web development',
      'Motion design',
      '3D animation'
    ]
  }
];

export const SOFTWARE_TOOLS = [
  'Figma',
  'Adobe Illustrator',
  'Photoshop',
  'InDesign',
  'Cinema 4D',
  'Canva',
  'Ahrefs',
  'WordPress',
  'Clay',
  'React',
  'HTML/CSS',
  'Meta & Social Analytics'
];

export const EXPERIENCE_LIST = [
  {
    company: 'LexisNexis Risk Solutions (Brightmine)',
    role: 'Marketing & Editorial Intern',
    period: 'Jun 2025 – Present',
    highlight:
      'Segmented enterprise audiences in Clay, SEO-optimized 1,000+ digital articles, authored 50+ overview pieces, and led CMS quality assurance.'
  },
  {
    company: 'Introships',
    role: 'Content Marketing Intern',
    period: 'Mar – May 2025',
    highlight:
      'Built Instagram, email, and campus campaigns across 30+ student organizations—reaching 500+ students with +10% engagement lift.'
  },
  {
    company: 'Outlier',
    role: 'LLM Content Analyst',
    period: 'Jan 2024 – Mar 2025',
    highlight:
      'Edited 50+ AI-generated content pieces for clarity and brand voice; authored and fact-checked 200+ structured prompts.'
  }
];

export interface ProjectSlot {
  id: string;
  index: string;
  title: string;
  category: string;
  term: string;
  previewImage: string;
  previewAlt: string;
  tabBg: string;
  tabText: string;
  tagline: string;
}

export const PROJECT_SLOTS: ProjectSlot[] = [
  {
    id: 'tapwise',
    index: '01',
    title: 'TapWise',
    category: 'Product Design, Brand & Marketing Strategy',
    term: 'Fall 2026',
    previewImage: '/assets/portfolio/tapwise/thumb_v4.jpg',
    previewAlt:
      'TapWise mobile interface showcase displaying Home Dashboard, Screen Check Analysis, and Accessibility Settings across three phone mockups',
    tabBg: '#901F3B',
    tabText: '#F7F2E8',
    tagline:
      'Human-centered mobile product, WCAG AA brand identity, AI guidance manual & integrated launch strategy'
  },
  {
    id: 'ever-after-by-eve',
    index: '02',
    title: 'Ever After by Eve',
    category: 'Brand Identity & Social Strategy',
    term: 'Spring 2026',
    previewImage: '/assets/portfolio/eae/extra_MAHEIPVZXM4_1800x1199.png',
    previewAlt:
      'Hands holding a kraft wedding stationery envelope sealed with Ever After by Eve hand-illustrated navy dove logo',
    tabBg: '#F7F2E8',
    tabText: '#201C2B',
    tagline:
      'Boutique wedding planner brand positioning, hand-illustrated dove crest, client stationery & Instagram strategy'
  },
  {
    id: 'advanced-air',
    index: '03',
    title: 'Advanced Air',
    category: 'Digital Marketing, Social Content & SEO',
    term: 'Fall 2025',
    previewImage: '/assets/portfolio/aa/thumb_v4.jpg',
    previewAlt:
      'Advanced Air social campaign showcase featuring connected flight-path carousel frames and Mammoth Lakes postcard creative',
    tabBg: '#7D1731',
    tabText: '#F7F2E8',
    tagline:
      'Customer journey mapping, search-intent keyword strategy, family travel carousels & short-form Reels'
  },
  {
    id: 'oxvegas-designated-driver',
    index: '04',
    title: 'Designated Driver × OxVegas',
    category: 'Social Creative, Copywriting & Motion',
    term: 'Fall 2026',
    previewImage: '/assets/portfolio/oxvegas/thumb_v4.jpg',
    previewAlt:
      'Split composition contrasting Designated Driver emerald cocktail lounge creative with OxVegas Chicken crimson late-night campaign creative',
    tabBg: '#901F3B',
    tabText: '#F7F2E8',
    tagline:
      'Dual-brand social voice strategy, Cinema 4D 3D animated Reel, recurring series & local copywriting'
  },
  {
    id: 'wine-about-it',
    index: '05',
    title: 'Wine About It',
    category: 'Brand Strategy & Packaging Design',
    term: 'Spring 2026',
    previewImage: '/assets/portfolio/wai/expanded/open_box.jpg?v=2',
    previewAlt:
      'Open Wine About It kraft subscription mailer box showing interior lid copy, custom illustrated tissue paper, seal, and QR pairing card',
    tabBg: '#F7F2E8',
    tabText: '#201C2B',
    tagline:
      'Approachable subscription positioning, visual identity & tactile unboxing designed for adults 21–30'
  },
  {
    id: 'professional-writing',
    index: '06',
    title: 'Professional Writing at Miami',
    category: 'Audience Strategy & Integrated Campaign',
    term: 'Fall 2026',
    previewImage: '/assets/portfolio/pw/mcvey_zoom.jpg',
    previewAlt:
      'Major-targeted Professional Writing campus posters installed inside McVey Data Science Building',
    tabBg: '#BCC4FA',
    tabText: '#201C2B',
    tagline:
      'Major-segmented campus outreach, peer content audit, printed course guide & first-year presentation deck'
  },
  {
    id: 'cincinnati-museum-center',
    index: '07',
    title: 'Cincinnati Museum Center',
    category: 'UX Research & Digital Experience',
    term: 'Spring 2025',
    previewImage: '/assets/portfolio/cmc/thumb_v4.jpg',
    previewAlt:
      'Cincinnati Museum Center mobile app mockups showcasing Union Terminal welcome screen, interactive rotunda map, and indoor AR wayfinding',
    tabBg: '#BCC4FA',
    tabText: '#201C2B',
    tagline:
      'Visitor research, family personas, interactive mobile prototype & indoor AR rotunda wayfinding'
  }
];
