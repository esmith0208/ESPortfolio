export type Discipline = 'all' | 'brand' | 'marketing' | 'ux';

export type CoverPresentation = 'bleed' | 'plinth-dark' | 'plinth-warm';

export type ChapterMediaLayout =
  | 'single-wide'
  | 'pair-balanced'
  | 'triptych-4-5'
  | 'carousel-connected'
  | 'phone-showcase'
  | 'masonry-natural';

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
  ratioClass?: string;
  fit?: 'cover' | 'contain';
  surface?: 'cream' | 'paper' | 'dark';
}

export interface ProjectChapter {
  number: string;
  title: string;
  story: string;
  layout: ChapterMediaLayout;
  images: ProjectImage[];
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  disciplines: Exclude<Discipline, 'all'>[];
  disciplineLabel: string;
  term: string;
  year: string;
  role: string;
  tools: string;
  coverImage: string;
  coverAlt: string;
  /** Controls framing so portrait phones/posters NEVER get distorted or awkwardly cropped */
  coverPresentation: CoverPresentation;
  chapters: ProjectChapter[];
  links?: ProjectLink[];
}

export const RESUME_PDF_PATH =
  '/assets/aistudio/Emily_Smith_Resume_2026.docx_dabcfaa3.pdf';

export const EMILY_PROFILE = {
  firstName: 'Emily',
  lastName: 'Smith',
  disciplineLine: 'Brand Design · Social Media · Digital Storytelling',
  heroLine:
    'Senior at Miami University crafting curious, clear, playful work across brand identity, social campaigns, and product UX.',
  heroVisual: '/assets/portfolio/home_canva/04_MAHIPoj8dDs_1080x1350.jpg',
  heroVisualAlt:
    'Collage of Emily Smith design and marketing work across laptop, strategy printouts, and mobile social campaigns',
  location: 'Oxford, OH · New York Metro',
  email: 'esmith0208321@gmail.com',
  phone: '201-407-0818',
  linkedin: 'https://www.linkedin.com/in/emily-smith08/',
  headshot: '/assets/portfolio/home_canva/02_MAHca3t1qbE_1594x1582.png',
  bioLead:
    'Hi, I’m Emily Smith! I’m a senior at Miami University studying Emerging Technology in Business and Design with a minor in Digital Marketing.',
  bioBody:
    'I’m drawn to brand design and social media because I love figuring out what gives a brand its personality and bringing that to life through visuals and copy. Outside of design, I’m usually drawing, taking photos, or looking for my next concert.'
};

export const PROJECTS: Project[] = [
  {
    id: 'wine-about-it',
    index: '01',
    title: 'Wine About It',
    subtitle: 'Visual Identity for a Wine & Charcuterie Subscription Box',
    summary:
      'A playful visual identity for a wine and charcuterie subscription box that makes a night in feel like an occasion.',
    disciplines: ['brand'],
    disciplineLabel: 'Brand & Packaging',
    term: 'Spring 2026',
    year: '2026',
    role: 'Brand Concept & Visual Identity Designer',
    tools: 'Adobe Illustrator · Photoshop · Canva',
    coverImage: '/assets/portfolio/home_canva/03_MAHJTU4DUdM_1254x1254.png',
    coverAlt:
      'Friends at a girls night with the Wine About It kraft mailer box and two-bottle wine carrier',
    coverPresentation: 'bleed',
    chapters: [
      {
        number: '01',
        title: 'Define the Brand Concept',
        story:
          'Wine About It is a subscription service for adults ages 21–30 who want to make a night in feel special without having to plan every detail. The box pairs curated wines with cheeses, crackers, spreads, and snacks for girls’ nights, date nights, or a casual get-together.',
        layout: 'single-wide',
        images: [
          {
            src: '/assets/portfolio/wai/02_MAHJTuyxzJQ_1920x1080.png',
            alt: 'Wine About It visual moodboard exploring warm wine nights, expressive typography, and charcuterie styling',
            caption:
              'Moodboard establishing the social, giftable night-in tone and expressive retro type direction.',
            ratioClass: 'aspect-[16/9]',
            fit: 'cover'
          }
        ]
      },
      {
        number: '02',
        title: 'Explore the Logo & Brand System',
        story:
          'I liked how the name sounded like something you’d say to a friend, so I carried that playful tone into hand-drawn logo explorations and flexible wordmark lockups—anchored by warm terracotta, deep crimson, and cream.',
        layout: 'masonry-natural',
        images: [
          {
            src: '/assets/portfolio/wai/08_MAHJTiN8QiI_932x520.png',
            alt: 'Original hand-drawn Wine About It logo sketches beside refined vector concepts',
            caption:
              'Early hand-drawn explorations refining the WAI wine-glass monogram and playful wordmarks.',
            ratioClass: 'aspect-[16/9]',
            fit: 'contain',
            surface: 'paper'
          },
          {
            src: '/assets/portfolio/wai/01_MAHJTsewIlo_1414x2000.png',
            alt: 'Wine About It Brand Style Guidelines showing approved logo variants, color palette, typography, and packaging inspiration',
            caption:
              'Brand Style Guidelines locking in approved logo variants, palette (#CC644E, #A5291F, #F6DDC0), and Candice + Agrandir typography.',
            ratioClass: 'aspect-[1414/2000]',
            fit: 'contain',
            surface: 'paper'
          }
        ]
      },
      {
        number: '03',
        title: 'Build the Unboxing & First-Box Experience',
        story:
          'To make Wine About It feel like a complete experience from doorstep to table, I extended the system across a kraft mailer box (“pour decisions inside”), patterned tissue, a two-bottle carrier, a QR pairing card, and a first-box gift wood-burned charcuterie board with branded cheese knives.',
        layout: 'masonry-natural',
        images: [
          {
            src: '/assets/portfolio/wai/03_MAHJSkA6aQo_1672x941.png',
            alt: 'Closed Wine About It kraft subscription mailer box with crimson belly band',
            caption: 'Corrugated kraft subscription box with illustrated wine-and-snack wrap.',
            ratioClass: 'aspect-[16/9]',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/wai/05_MAHJTUwEVYE_1122x1402.png',
            alt: 'Open Wine About It box with patterned tissue paper, crimson seal, and QR card',
            caption: 'Interior unboxing moment: “a little wine, a little unwind.”',
            ratioClass: 'aspect-[4/5]',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/wai/04_MAHJShmYf24_1122x1402.png',
            alt: 'Die-cut kraft two-bottle wine carrier reading Pairs well with girls night',
            caption: 'Two-bottle kraft wine carrier built for gifting and hosting.',
            ratioClass: 'aspect-[4/5]',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/wai/06_MAHJSv8xihk_1536x1024.png',
            alt: 'Hand holding Wine About It printed QR tasting card',
            caption: 'QR pairing insert bridging physical unboxing to tasting notes and board ideas.',
            ratioClass: 'aspect-[3/2]',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/wai/07_MAHJTue4Dns_1086x1448.png',
            alt: 'Overhead photo of friends around the wood-burned WAI charcuterie board and branded knives',
            caption: 'First-box gift: wood-burned WAI charcuterie board and cheese knives in real use.',
            ratioClass: 'aspect-[3/4]',
            fit: 'cover'
          }
        ]
      }
    ]
  },
  {
    id: 'tapwise',
    index: '02',
    title: 'TapWise',
    subtitle: 'AI-Assisted Mobile Companion for Everyday Screen Clarity',
    summary:
      'An accessible mobile app, WCAG AA brand system, and community launch strategy helping older adults navigate unfamiliar screens with confidence.',
    disciplines: ['ux', 'brand', 'marketing'],
    disciplineLabel: 'Product UX · Brand · Launch',
    term: 'Spring 2026',
    year: '2026',
    role: 'UX Researcher, Brand & Product Designer, Strategist',
    tools: 'React · Figma · Adobe Creative Suite · Canva',
    coverImage: '/assets/portfolio/tapwise/cover_iphone_sunlit.png',
    coverAlt:
      'Hand holding smartphone in warm sunlight displaying the TapWise Screen Check mobile app',
    coverPresentation: 'bleed',
    chapters: [
      {
        number: '01',
        title: 'User Research & Personas',
        story:
          'Everyday banking, healthcare, and verification apps change faster than users—60% of adults 50+ feel tech isn’t built for them and 92% want clear AI transparency. I built three user personas, affinity-mapped pain points, and refined the product concept with mentorship from Brightmine’s Head of UX.',
        layout: 'pair-balanced',
        images: [
          {
            src: '/assets/portfolio/tapwise/pitch_evidence.png',
            alt: 'Research slide detailing digital confidence gaps for older adults',
            caption: 'Research framing the independence and AI transparency gap for adults 50+.',
            ratioClass: 'aspect-[16/9]',
            fit: 'contain',
            surface: 'paper'
          },
          {
            src: '/assets/aistudio/1_184cd948.png',
            alt: 'Primary user persona Evelyn Carter age 72',
            caption: 'Primary persona Evelyn Carter (72), alongside Robert Williams (78) and helper Maya Brown (32).',
            ratioClass: 'aspect-[16/9]',
            fit: 'contain',
            surface: 'paper'
          }
        ]
      },
      {
        number: '02',
        title: 'WCAG AA Brand Identity & Mobile Prototype',
        story:
          'Authored an 11-page Visual & Verbal Brand Guidelines manual grounded in tested WCAG AA contrast ratios (“Clarity for every next step”), then coded a responsive React mobile prototype for checking unfamiliar screens with plain-language steps.',
        layout: 'pair-balanced',
        images: [
          {
            src: '/assets/portfolio/tapwise/brand_cover.png',
            alt: 'TapWise Visual and Verbal Brand Guidelines cover',
            caption: '11-page visual & verbal identity manual defining calm, reassuring brand voice.',
            ratioClass: 'aspect-[16/10]',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/tapwise/brand_accessibility.png',
            alt: 'TapWise WCAG AA color contrast test pairings',
            caption: 'Tested WCAG AA contrast ratios for regular and large text legibility.',
            ratioClass: 'aspect-[16/10]',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/tapwise/cover_iphone_sunlit.png',
            alt: 'TapWise coded mobile prototype held in sunlight',
            caption: 'Coded mobile prototype putting Check a Screen and clear detail controls first.',
            ratioClass: 'aspect-[3/2]',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/tapwise/cover_collage.png',
            alt: 'TapWise across mobile UI, social tips cards, laptop web app, and printed handout',
            caption: 'Brand identity in practice across mobile, social tips, web, and print.',
            ratioClass: 'aspect-[1474/1044]',
            fit: 'cover'
          }
        ]
      },
      {
        number: '03',
        title: 'Usability Testing & Community Launch Plan',
        story:
          'Usability testing with older adults directly informed larger base typography and a precision text-size slider. To reach users organically, I built a month-one launch calendar across Facebook, YouTube, and Instagram, weekly TapWise Tips graphics, and a printable library & senior-center handout.',
        layout: 'masonry-natural',
        images: [
          {
            src: '/assets/portfolio/tapwise/usertest_audit.png',
            alt: 'Annotated TapWise User Test Report highlighting typography improvements',
            caption: 'Annotated usability test findings driving typography and layout refinements.',
            ratioClass: 'aspect-[1530/1980]',
            fit: 'contain',
            surface: 'paper'
          },
          {
            src: '/assets/portfolio/tapwise/tip_01.png',
            alt: 'TapWise Tips social card explaining everyday phone icons',
            caption: 'TapWise Tips series turning common tech questions into calm, shareable cards.',
            ratioClass: 'aspect-[4/5]',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/tapwise/tip_02.png',
            alt: 'TapWise Tips social card on spotting suspicious links calmly',
            caption: 'Reassuring scam-spotting tips created for Facebook and family shares.',
            ratioClass: 'aspect-[4/5]',
            fit: 'cover'
          },
          {
            src: '/assets/aistudio/Final_Handout_ab980722.png',
            alt: 'TapWise printable community handout with QR code',
            caption: 'Printed handout designed for libraries, senior centers, and family helpers.',
            ratioClass: 'aspect-[1133/1999]',
            fit: 'contain',
            surface: 'paper'
          },
          {
            src: '/assets/portfolio/tapwise/content_calendar.png',
            alt: 'TapWise Monthly Content Plan across four channels',
            caption: 'Month-one launch calendar mapping educational content across digital and print.',
            ratioClass: 'aspect-[16/9]',
            fit: 'contain',
            surface: 'paper'
          }
        ]
      }
    ],
    links: [
      {
        label: 'Brand Guidelines PDF',
        href: '/assets/aistudio/TapWise_Brand_Guidelines_d6b1ed38.pdf'
      },
      {
        label: 'Social Launch Plan PDF',
        href: '/assets/aistudio/Tapwise_Social_ReportCalendar__4__36014afe.pdf'
      },
      {
        label: 'User Test Report PDF',
        href: '/assets/aistudio/annotated-TapWise_User_Test_Report_9697b3e5.pdf'
      },
      {
        label: 'Demo Day Deck PDF',
        href: '/assets/aistudio/Emily_Smith_Demo_Day_Presentation_6d0e0241.pdf'
      }
    ]
  },
  {
    id: 'cincinnati-museum-center',
    index: '03',
    title: 'Cincinnati Museum Center',
    subtitle: 'Mobile App Redesign — UX Research, Testing & AR Wayfinding',
    summary:
      'A mobile app redesign that helps museum visitors find exhibits, plan their visit, and access tickets in one place.',
    disciplines: ['ux'],
    disciplineLabel: 'UX Research & Product',
    term: 'Spring 2025',
    year: '2025',
    role: 'UX Researcher & Designer',
    tools: 'Figma · Illustrator · Interviews & Testing',
    coverImage: '/assets/portfolio/home_canva/06_MAHcaxjh1vA_598x1160.png',
    coverAlt:
      'Cincinnati Museum Center mobile app splash screen featuring Union Terminal',
    coverPresentation: 'plinth-dark',
    chapters: [
      {
        number: '01',
        title: 'Understand the Museum Visit',
        story:
          'My team used interviews and surveys with both museum visitors and staff to understand how people plan trips and find their way once they arrive. We turned what we learned into personas and journey maps that revealed navigation as the biggest visitor challenge.',
        layout: 'pair-balanced',
        images: [
          {
            src: '/assets/portfolio/cmc/08_MAHD-JzjUu0_1204x630.png',
            alt: 'Survey and interview synthesis for Cincinnati Museum Center',
            caption: 'Visitor and staff research pinpointing wayfinding, signage, and ticketing friction.',
            ratioClass: 'aspect-[1204/630]',
            fit: 'contain',
            surface: 'paper'
          },
          {
            src: '/assets/portfolio/cmc/02_MAHD-KM2GnY_1714x930.png',
            alt: 'User persona Hailey Hayes, a Cincinnati teacher and mother of three',
            caption: 'Primary persona Hailey Hayes guiding family-friendly planning and navigation flows.',
            ratioClass: 'aspect-[1714/930]',
            fit: 'contain',
            surface: 'paper'
          }
        ]
      },
      {
        number: '02',
        title: 'Design the Visitor Experience',
        story:
          'We created whiteboard wireframes for finding exhibits, navigating Union Terminal, building an itinerary, and accessing digital tickets. The Explore Center feature gave visitors a clear starting point for figuring out what to see next.',
        layout: 'pair-balanced',
        images: [
          {
            src: '/assets/portfolio/cmc/04_MAHD-Erif4U_1406x740.png',
            alt: 'Whiteboard mobile wireframes for CMC landing, member login, and guest sign-up',
            caption: 'Early onboarding flows separating quick Guest access from Member ticket sync.',
            ratioClass: 'aspect-[1406/740]',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/cmc/01_MAHD-HbQhcY_2400x1800.jpg',
            alt: 'Whiteboard mobile wireframes for Explore Center and My Collection',
            caption: 'Whiteboard flows mapping Explore Center discovery and My Collection itineraries.',
            ratioClass: 'aspect-[4/3]',
            fit: 'cover'
          }
        ]
      },
      {
        number: '03',
        title: 'Test the Interactive Prototype',
        story:
          'We built an interactive Figma prototype and tested it with common visitor tasks—refining how visitors move between Exhibits, map search, and live indoor AR directions before presenting the final concept to stakeholders.',
        layout: 'phone-showcase',
        images: [
          {
            src: '/assets/portfolio/home_canva/06_MAHcaxjh1vA_598x1160.png',
            alt: 'Union Terminal splash screen',
            caption: 'Architectural welcome celebrating Union Terminal.',
            ratioClass: 'aspect-[598/1160]',
            fit: 'contain',
            surface: 'dark'
          },
          {
            src: '/assets/portfolio/cmc/05_MAHca2riLgQ_730x1394.png',
            alt: 'Illustrated CMC login screen',
            caption: 'Playful illustrated Member login.',
            ratioClass: 'aspect-[730/1394]',
            fit: 'contain',
            surface: 'dark'
          },
          {
            src: '/assets/portfolio/cmc/03_MAHEHwxXnQI_792x1414.png',
            alt: 'CMC home screen with Exhibits, Events, and Rotunda map',
            caption: 'Home hub pairing Exhibits & Events with live map access.',
            ratioClass: 'aspect-[792/1414]',
            fit: 'contain',
            surface: 'dark'
          },
          {
            src: '/assets/portfolio/cmc/06_MAHca1CPls4_658x1430.png',
            alt: 'CMC map search for Exhibits, Events, Eats, and Essentials',
            caption: 'Quick-filter amenity and exhibit search.',
            ratioClass: 'aspect-[658/1430]',
            fit: 'contain',
            surface: 'dark'
          },
          {
            src: '/assets/portfolio/cmc/07_MAHcayPITkM_660x1358.png',
            alt: 'CMC live AR indoor walking directions inside Union Terminal',
            caption: 'Live AR indoor wayfinding through Union Terminal.',
            ratioClass: 'aspect-[660/1358]',
            fit: 'contain',
            surface: 'dark'
          }
        ]
      }
    ],
    links: [
      {
        label: 'Full Figma Prototype',
        href: 'https://www.figma.com/proto/9AhmsVUMBFu8QeGBr7uN7I/CMC-Wireframes?node-id=1-2353&p=f&t=nA5u1VGFt8F9WJFr-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1'
      }
    ]
  },
  {
    id: 'advanced-air',
    index: '04',
    title: 'Advanced Air',
    subtitle: 'Family Travel Content Strategy & SEO Campaign',
    summary:
      'A family travel content strategy with Instagram posts, Reels concepts, and a blog post informed by keyword research.',
    disciplines: ['marketing'],
    disciplineLabel: 'Content & SEO Strategy',
    term: 'Fall 2025',
    year: '2025',
    role: 'Digital Marketing & Content Strategist',
    tools: 'Ahrefs · Canva · Adobe Creative Suite · Google Workspace',
    coverImage: '/assets/portfolio/home_canva/07_MAHCKNxFF4k_518x496.png',
    coverAlt:
      'Three Advanced Air flight attendants smiling in front of a private jet with Same Flight Attendants dashed flight path',
    coverPresentation: 'bleed',
    chapters: [
      {
        number: '01',
        title: 'Research How Families Plan Trips',
        story:
          'I researched what families look for when planning a flight and used Ahrefs to explore the questions parents actually search for. Mapping those questions across the travel journey showed where Advanced Air could stand out with stress-free direct flights.',
        layout: 'pair-balanced',
        images: [
          {
            src: '/assets/portfolio/aa/04_MAHCWnKxiFQ_1024x768.jpg',
            alt: 'Six-stage family travel Customer Journey Map for Advanced Air',
            caption: 'Six-stage customer journey map connecting family travel questions from awareness to loyalty.',
            ratioClass: 'aspect-[4/3]',
            fit: 'contain',
            surface: 'paper'
          },
          {
            src: '/assets/portfolio/aa/07_MAHca5kUr7k_980x588.png',
            alt: '12-post multi-channel Advanced Air content calendar preview',
            caption: '12-post channel plan pairing TikTok Reels, Instagram carousels, Pinterest, and SEO blogs.',
            ratioClass: 'aspect-[16/10]',
            fit: 'contain',
            surface: 'paper'
          }
        ]
      },
      {
        number: '02',
        title: 'Develop the Connected Flight-Path Carousel',
        story:
          'I used the research to decide which ideas belonged on social media—building a continuous 1:1 Instagram carousel tied together by a single dashed navy flight path celebrating “Little Things Become Traditions.”',
        layout: 'carousel-connected',
        images: [
          {
            src: '/assets/portfolio/aa/05_MAHCKe7OL1Y_900x848.png',
            alt: 'Same Snacks in-flight hospitality slide',
            caption: 'Same Snacks — warm cabin hospitality.',
            ratioClass: 'aspect-square',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/aa/extra_MAHCKa6Xdjg_682x674.png',
            alt: 'Same Magic window view over snowy mountains',
            caption: 'Same Magic — direct mountain views.',
            ratioClass: 'aspect-square',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/aa/extra_MAHCKeCOMBI_676x666.png',
            alt: 'Same Smiles family outside Advanced Air jet',
            caption: 'Same Smiles — calm tarmac boarding.',
            ratioClass: 'aspect-square',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/aa/09_MAHCKbSjOP4_678x690.png',
            alt: 'Private jet white leather cabin interior',
            caption: 'Calm leather seating for the whole family.',
            ratioClass: 'aspect-square',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/aa/08_MAHCKciEnHQ_686x684.png',
            alt: 'Family skiing down snowy mountain slope',
            caption: 'Destination payoff in Mammoth Lakes & Taos.',
            ratioClass: 'aspect-square',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/aa/10_MAHCKQifB1g_680x680.png',
            alt: 'Book Your Next Tradition Today jet flying over snowy peaks',
            caption: 'Closing CTA: “Book Your Next Tradition Today.”',
            ratioClass: 'aspect-square',
            fit: 'cover'
          }
        ]
      },
      {
        number: '03',
        title: 'Create the Campaign Content & SEO Blog',
        story:
          'Across Instagram posts, short-form Reel concepts, and an Ahrefs-informed Mammoth Lakes family travel blog post, I kept the voice practical, warm, and approachable for parents planning their next getaway.',
        layout: 'phone-showcase',
        images: [
          {
            src: '/assets/portfolio/aa/02_MAHCWaNN6a4_873x1800.png',
            alt: 'Mobile Instagram feed preview of Advanced Air Little Things Become Traditions post',
            caption: 'In-feed Instagram carousel opener showcasing familiar crew and red-carpet boarding.',
            ratioClass: 'aspect-[873/1800]',
            fit: 'contain',
            surface: 'paper'
          },
          {
            src: '/assets/portfolio/aa/06_MAHCWSVobrA_528x1176.png',
            alt: 'Mobile preview of Advanced Air SEO destination blog post',
            caption: 'Search-focused Mammoth Lakes family travel blog written from Ahrefs keyword insights.',
            ratioClass: 'aspect-[528/1176]',
            fit: 'contain',
            surface: 'paper'
          }
        ]
      }
    ],
    links: [
      {
        label: 'Full Content Calendar',
        href: 'https://docs.google.com/spreadsheets/d/1IoN0f6f8IFoR5ZIUnj5_VabF-EuVzozWxDXh2UZn7HM/edit?usp=sharing'
      }
    ]
  },
  {
    id: 'ever-after-by-eve',
    index: '05',
    title: 'Ever After by Eve',
    subtitle: 'Brand Identity & Social Media Strategy for a Wedding Studio',
    summary:
      'A romantic hand-drawn visual identity, stationery suite, and competitor-backed social content strategy for a boutique wedding planner.',
    disciplines: ['brand', 'marketing'],
    disciplineLabel: 'Brand & Social Strategy',
    term: 'Spring 2026',
    year: '2026',
    role: 'Brand Researcher, Graphic & Content Designer',
    tools: 'Adobe Illustrator · Photoshop · Canva',
    coverImage: '/assets/portfolio/eae/extra_MAHEIPVZXM4_1800x1199.png',
    coverAlt:
      'Hands holding a kraft envelope sealed with the navy illustrated Ever After by Eve dove sticker',
    coverPresentation: 'bleed',
    chapters: [
      {
        number: '01',
        title: 'Original Sketches & Final Brand System',
        story:
          'Starting from romantic visual research and hand-drawn ink dove sketches, I created a timeless brand identity built on delicate line illustration, classic serif and script type, and a calm palette of slate blue, deep navy, and soft linen neutrals.',
        layout: 'masonry-natural',
        images: [
          {
            src: '/assets/portfolio/eae/03_MAHDMBzhkFo_2400x1350.jpg',
            alt: 'Original hand-drawn ink logo sketches for Ever After by Eve',
            caption: 'Original hand-drawn ink sketches developing the twin-dove ribbon mark.',
            ratioClass: 'aspect-[16/9]',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/eae/01_MAHDMZqTEag_2400x1791.png',
            alt: 'Ever After by Eve illustrated dove logo colorways',
            caption: 'Final emblem system in royal navy, slate blue, black, and reverse white.',
            ratioClass: 'aspect-[4/3]',
            fit: 'contain',
            surface: 'paper'
          },
          {
            src: '/assets/portfolio/eae/06_MAHEIEfuU8s_1414x2000.png',
            alt: 'Ever After by Eve Brand Style Guidelines',
            caption: 'Brand Style Guidelines documenting logo usage, palette, and typography.',
            ratioClass: 'aspect-[1414/2000]',
            fit: 'contain',
            surface: 'paper'
          }
        ]
      },
      {
        number: '02',
        title: 'Stationery & Wedding Planning Collateral',
        story:
          'Extended the brand into real-world touchpoints including dove-sealed kraft envelopes, minimalist business cards, and a structured Wedding Vendor Checklist designed to keep clients calm and organized.',
        layout: 'masonry-natural',
        images: [
          {
            src: '/assets/portfolio/eae/extra_MAHEIPVZXM4_1800x1199.png',
            alt: 'Kraft stationery envelope sealed with navy dove sticker',
            caption: 'Tactile kraft envelope finished with the illustrated dove seal.',
            ratioClass: 'aspect-[3/2]',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/eae/extra_MAHEHwUBd_c_1050x600.png',
            alt: 'Ever After by Eve slate-blue dove business card front',
            caption: 'Business card pairing the slate-blue dove emblem with airy serif contact details.',
            ratioClass: 'aspect-[1050/600]',
            fit: 'contain',
            surface: 'paper'
          },
          {
            src: '/assets/portfolio/eae/08_MAHEH_RYgek_1800x1200.png',
            alt: 'Ever After by Eve floral photo business card on notebook',
            caption: 'Editorial photo business card encouraging direct bridal inquiries.',
            ratioClass: 'aspect-[3/2]',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/eae/10_MAHEIIsVKz0_1199x1800.png',
            alt: 'Wedding Vendor Checklist client print guide',
            caption: 'Client-facing Wedding Vendor Checklist extending the slate-blue system.',
            ratioClass: 'aspect-[2/3]',
            fit: 'contain',
            surface: 'paper'
          }
        ]
      },
      {
        number: '03',
        title: 'Social Media Content & Strategy',
        story:
          'Researched wedding competitor engagement patterns and translated findings into a polished Instagram content calendar—combining local venue spotlight carousels, interactive “This or That” Stories, and warm consultation invites.',
        layout: 'masonry-natural',
        images: [
          {
            src: '/assets/portfolio/eae/extra_MAHHD9xSb9A_876x606.png',
            alt: 'Ever After by Eve Instagram consultation booking post on iPhone',
            caption: 'In-feed Instagram consultation invitation designed for high saves.',
            ratioClass: 'aspect-[876/606]',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/eae/extra_MAHGw6UXi0A_1080x1350.png',
            alt: 'Sauder Village wedding venue carousel slide',
            caption: 'Local venue spotlight carousel combining pricing, guest capacity, and florals.',
            ratioClass: 'aspect-[4/5]',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/eae/extra_MAHGw63nK90_1080x1350.png',
            alt: 'Ever After by Eve wedding planning carousel slide',
            caption: 'Cohesive navy-and-cream carousel series built to grow organic bridal discovery.',
            ratioClass: 'aspect-[4/5]',
            fit: 'cover'
          }
        ]
      }
    ]
  },
  {
    id: 'professional-writing-miami',
    index: '06',
    title: 'Professional Writing at Miami',
    subtitle: 'Promotional Campus Outreach Campaign & Advisor Toolkit',
    summary:
      'An outreach campaign that helps Miami students discover the Professional Writing minor, explore microcredentials, and plan electives.',
    disciplines: ['marketing', 'brand'],
    disciplineLabel: 'Campaign & Print Design',
    term: 'Fall 2026',
    year: '2026',
    role: 'Outreach Design, Content Development & Usability Research',
    tools: 'Adobe Creative Suite · Canva · Student Interviews',
    coverImage: '/assets/portfolio/home_canva/01_MAHcusXfAGE_2400x1351.jpg',
    coverAlt:
      'Professional Writing Minor posters displayed inside Miami University McVey Data Science Building',
    coverPresentation: 'bleed',
    chapters: [
      {
        number: '01',
        title: 'Review Existing Materials',
        story:
          'My team reviewed how Miami University introduces the Professional Writing minor. The course bulletin explained the requirements, but students still had to figure out how the minor connected to their major, career goals, or schedule.',
        layout: 'pair-balanced',
        images: [
          {
            src: '/assets/portfolio/pw/06_MAHcu_7itFo_1288x722.png',
            alt: 'Classroom presentation title slide for Professional Writing at Miami',
            caption: 'First-year classroom presentation introducing the minor and writing microcredentials.',
            ratioClass: 'aspect-[16/9]',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/pw/05_MAHcu548xrQ_2400x1328.png',
            alt: 'Peer university writing minor benchmark audit',
            caption: 'Audit of peer university writing minor positioning for STEM and business students.',
            ratioClass: 'aspect-[16/9]',
            fit: 'cover'
          }
        ]
      },
      {
        number: '02',
        title: 'Design Materials for Each Step',
        story:
          'We created major-specific posters connecting writing skills to Business, Engineering, Computer Science, and Data Analytics careers, unified under one shared Miami slate-blue, light tan, and crimson style guide.',
        layout: 'pair-balanced',
        images: [
          {
            src: '/assets/portfolio/home_canva/01_MAHcusXfAGE_2400x1351.jpg',
            alt: 'Data Analytics Professional Writing posters in McVey Data Science Building',
            caption: 'Hallway installation inside Miami University’s McVey Data Science Building.',
            ratioClass: 'aspect-[16/9]',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/pw/04_MAHcu2pZ_Fc_2400x1350.jpg',
            alt: 'Complete eight-poster major-specific series mounted on campus hallway wall',
            caption: 'Full 8-poster major-specific suite pairing campus photography with QR links.',
            ratioClass: 'aspect-[16/9]',
            fit: 'cover'
          }
        ]
      },
      {
        number: '03',
        title: 'Test & Refine the Designs',
        story:
          'We interviewed two Miami students and a first-year teaching assistant. Based on their feedback, we shortened the poster copy, made campus photos more prominent, added QR codes to the deck, and simplified this double-sided Course Planning Worksheet.',
        layout: 'single-wide',
        images: [
          {
            src: '/assets/portfolio/pw/02_MAHcu3zupB4_2400x1366.jpg',
            alt: 'Double-sided Course Planning Worksheet on warm wooden desk',
            caption: 'Refined double-sided advisor worksheet making minor requirements quick to scan.',
            ratioClass: 'aspect-[2400/1366]',
            fit: 'cover'
          }
        ]
      }
    ]
  },
  {
    id: 'oxvegas-designated-driver',
    index: '07',
    title: 'Designated Driver × OxVegas',
    subtitle: 'Social Creative & Copywriting for Two Oxford Venues',
    summary:
      'Distinct social voices and feed creative for two sister Oxford spots—an upscale indoor golf lounge and a late-night chicken institution.',
    disciplines: ['marketing', 'brand'],
    disciplineLabel: 'Social Creative & Copy',
    term: 'Spring 2026',
    year: '2026',
    role: 'Social Copywriter & Visual Designer',
    tools: 'Adobe Photoshop · Canva · Copywriting',
    coverImage: '/assets/portfolio/oxvegas/image2.jpg',
    coverAlt:
      'Designated Driver emerald social poster reading Golf Skills Optional, Good Times Required',
    coverPresentation: 'plinth-dark',
    chapters: [
      {
        number: '01',
        title: 'Designated Driver — Elevated Lounge Wit',
        story:
          'Positioned Oxford’s indoor golf lounge as an effortless cocktail night out with crisp emerald-and-ivory art direction (“Golf Skills Optional. Good Times Required.”), bay-booking copy, and a Group Chat short-form Reel concept.',
        layout: 'triptych-4-5',
        images: [
          {
            src: '/assets/portfolio/oxvegas/image2.jpg',
            alt: 'Designated Driver Golf Skills Optional social post',
            caption: 'Static feed hero graphic pairing cocktail-lounge wit with a direct bay-booking hook.',
            ratioClass: 'aspect-[4/5]',
            fit: 'cover'
          }
        ]
      },
      {
        number: '02',
        title: 'OxVegas Chicken — Late-Night Campus Energy',
        story:
          'Shifted completely into bold, playful late-night energy for OxVegas Chicken—featuring an interactive weekly Story-to-Carousel series (“What Happens in OxVegas…”) and 11 AM–3 AM weekend after-party promos.',
        layout: 'triptych-4-5',
        images: [
          {
            src: '/assets/portfolio/oxvegas/image5.jpg',
            alt: 'OxVegas Chicken What Happens in OxVegas carousel opener',
            caption: 'Interactive weekly Story-to-Carousel hook built for Uptown Oxford engagement.',
            ratioClass: 'aspect-[4/5]',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/oxvegas/image3.jpg',
            alt: 'OxVegas Chicken Make Us The After-Party late night promo',
            caption: 'High-contrast weekend hours promo targeting late-night campus foot traffic.',
            ratioClass: 'aspect-[4/5]',
            fit: 'cover'
          }
        ]
      }
    ]
  }
];

export const EXPERIENCE = [
  {
    id: 'lexisnexis',
    company: 'LexisNexis Risk Solutions (Brightmine)',
    role: 'Marketing & Editorial Intern',
    period: 'Jun 2025 – Present',
    detail:
      'Audience segmentation in Clay, SEO optimization of 1,000+ digital articles, 50+ authored overview pieces, and WordPress/CMS QA.'
  },
  {
    id: 'introships',
    company: 'Introships',
    role: 'Content Marketing Intern',
    period: 'Mar – May 2025',
    detail:
      'Instagram, email, and campus partnership campaigns reaching 500+ students (+10% engagement) across 30+ student organizations.'
  },
  {
    id: 'outlier',
    company: 'Outlier',
    role: 'LLM Content Analyst',
    period: 'Jan 2024 – Mar 2025',
    detail:
      'Edited 50+ AI-generated content pieces for clarity and tone; authored and fact-checked 200+ structured prompts.'
  }
];

export const EDUCATION = {
  school: 'Miami University',
  degree: 'B.A. Emerging Technology in Business & Design · Minor in Digital Marketing',
  details: 'May 2027 · 3.8 GPA · President’s List (6 Semesters)'
};
