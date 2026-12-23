export interface CaseStudyAsset {
  src: string;
  alt: string;
  title: string;
  caption: string;
  mediaType?: 'image' | 'video';
  poster?: string;
  embeddedPhone?: boolean;
  showNotch?: boolean;
  aspect?: string;
  fit?: 'cover' | 'contain';
  surface?: string;
  presentation?: 'default' | 'cutout' | 'phone' | 'laptop' | 'print' | 'instagram';
  screenBg?: string;
  instagramHandle?: string;
}

export interface ProcessStepItem {
  number: string;
  title: string;
  description: string;
}

export interface DeliverableItem {
  title: string;
  description: string;
}

export interface CopyCard {
  brand: string;
  format: string;
  title: string;
  caption: string;
  hashtags: string;
  note?: string;
}

export interface EvaluationMeasure {
  label: string;
  detail: string;
}

export interface CaseStudyEvaluation {
  title: 'Measuring Success' | 'Strategic Impact';
  context: string;
  measures: EvaluationMeasure[];
}

export type ChapterLayout =
  | 'two-up'
  | 'three-up'
  | 'feature-split'
  | 'single-feature'
  | 'phone-grid'
  | 'video-walkthrough'
  | 'prototype-showcase'
  | 'carousel-strip'
  | 'phone-carousel'
  | 'showcase-carousel'
  | 'print-carousel'
  | 'reels-row'
  | 'tabbed'
  | 'copy-showcase';

export interface CaseStudyChapter {
  index: string;
  eyebrow: string;
  heading: string;
  summary: string;
  layout: ChapterLayout;
  carouselAspect?: string;
  actionLink?: { label: string; href: string };
  assets?: CaseStudyAsset[];
  tabs?: {
    id: string;
    label: string;
    columns?: 1 | 2 | 3;
    assets: CaseStudyAsset[];
  }[];
  copyCards?: CopyCard[];
}

export interface CaseStudyData {
  id: string;
  index: string;
  title: string;
  headerCollage: string;
  category: string;
  term: string;
  subtitle: string;
  metadata: {
    role: string;
    timeline: string;
    deliverables: string;
    tools: string;
  };
  hero?: CaseStudyAsset;
  overview: string;
  challenge: string;
  audienceInsights: string;
  strategicApproach: string;
  outcome: string;
  process: ProcessStepItem[];
  deliverables: DeliverableItem[];
  chapters: CaseStudyChapter[];
  evaluation: CaseStudyEvaluation;
}

export const CASE_STUDIES: Record<string, CaseStudyData> = {
  'ever-after-by-eve': {
    id: 'ever-after-by-eve',
    index: '02',
    title: 'Ever After by Eve',
    headerCollage: '/assets/portfolio/eae/extra_MAHEIPVZXM4_1800x1199.png',
    category: 'Brand Identity & Social Strategy',
    term: 'Spring 2026',
    subtitle:
      'Comprehensive brand positioning, hand-illustrated visual identity, client onboarding stationery, and Instagram strategy for a boutique wedding planner.',
    metadata: {
      role: 'Brand Strategy · Visual Identity · Social Content',
      timeline: 'Spring 2026 · Brand & Social Proposal',
      deliverables: 'Brand Guide · Stationery · Carousels · Stories · Reels',
      tools: 'Illustrator · InDesign · Canva · CapCut'
    },
    overview:
      'Developed an end-to-end brand refresh and social media ecosystem for Ever After by Eve, uniting custom illustration, tactile onboarding stationery, and educational Instagram storytelling under one cohesive voice.',
    challenge:
      'The regional wedding market is saturated with indistinguishable minimalist templates. Ever After by Eve needed a distinctive, trustworthy identity and repeatable social strategy that establishes planning expertise while converting newly engaged couples into consultations.',
    audienceInsights:
      'Newly engaged couples feel overwhelmed by venue budgets, vendor coordination, and hidden timelines. They save practical planning guides early in discovery and choose planners whose work feels organized, warm, and emotionally reassuring.',
    strategicApproach:
      'Anchored the brand around a bespoke hand-illustrated dove crest and a dusty-blue, slate, and ivory palette—then extended that exact visual language from kraft welcome envelopes and a structured Vendor Checklist into save-worthy venue carousels, interactive Story polls, and bride-testimonial Reels.',
    outcome:
      'Delivered a complete physical-to-digital brand toolkit spanning brand guidelines, print stationery, a two-page client onboarding checklist, a 7-slide venue guide, interactive Stories, and two vertical Reels.',
    process: [
      { number: '01', title: 'Audit', description: 'Evaluated local wedding competitors & positioning.' },
      { number: '02', title: 'Direction', description: 'Built coastal-romantic visual territory.' },
      { number: '03', title: 'Identity', description: 'Hand-drew five marks; refined dove crest.' },
      { number: '04', title: 'Collateral', description: 'Designed stationery & client checklist.' },
      { number: '05', title: 'Social Kit', description: 'Built carousels, Stories & Reels.' }
    ],
    deliverables: [
      { title: 'Brand Identity', description: 'Hand-illustrated dove crest & style guide.' },
      { title: 'Client Onboarding', description: 'Sealed envelopes, cards & Vendor Checklist.' },
      { title: 'Educational Social', description: '7-slide venue guide & interactive Stories.' },
      { title: 'Video & Grid', description: 'Bride testimonial Reel, POV montage & feed post.' }
    ],
    chapters: [
      {
        index: '01',
        eyebrow: 'Creative Development · Direction & Logo Exploration',
        heading: 'Five hand-drawn concepts refined into the ribboned dove crest',
        summary:
          'Started with dusty-blue editorial references and five custom ink explorations—testing ring, chapel, couple, and floral silhouettes before selecting the ribboned doves for warmth and timeless elegance.',
        layout: 'two-up',
        assets: [
          {
            src: '/assets/portfolio/eae/extra_MAHEIDxD0mU_1624x904.png',
            alt: 'Ever After by Eve moodboard with dusty blue florals and illustrated wedding crests',
            title: 'Creative Direction Moodboard',
            caption: 'Coastal-navy romance paired with heirloom stationery texture.',
            aspect: 'aspect-[16/9.5]',
            fit: 'contain'
          },
          {
            src: '/assets/portfolio/eae/03_MAHDMBzhkFo_2400x1350.jpg',
            alt: 'Five hand-illustrated logo sketches including rings, chapel, couple, and ribboned doves',
            title: 'Hand-Illustrated Logo Concepts',
            caption: 'Five bespoke line-art directions leading to the final dove crest.',
            aspect: 'aspect-[16/9.5]',
            fit: 'contain'
          }
        ]
      },
      {
        index: '02',
        eyebrow: 'Creative Development · Visual System & Style Guide',
        heading: 'Physical-to-digital consistency in one reference guide',
        summary:
          'Codified four logo colorways, serif and script typography pairings, and slate-blue color tokens so every print piece, client PDF, and Instagram frame stays unmistakably on brand.',
        layout: 'feature-split',
        assets: [
          {
            src: '/assets/portfolio/eae/06_MAHEIEfuU8s_1414x2000.png',
            alt: 'Ever After by Eve Brand Style Guide documenting logos, blue palette, fonts, and mockups',
            title: 'Brand Style Guide',
            caption: 'Single-sheet brand reference governing logo usage, colors, and typography.',
            presentation: 'print',
            aspect: 'aspect-[1414/2000]'
          },
          {
            src: '/assets/portfolio/eae/01_MAHDMZqTEag_2400x1791.png',
            alt: 'Four Ever After by Eve dove logo variants in navy, charcoal, white, and sky blue',
            title: 'Logo Colorway Suite',
            caption: 'Engineered for crisp legibility across kraft paper, photography, and avatars.',
            presentation: 'print',
            aspect: 'aspect-[4/3]'
          }
        ]
      },
      {
        index: '03',
        eyebrow: 'Final Deliverables · Stationery & Client Onboarding',
        heading: 'Tactile touchpoints built for bridal expos & inquiry follow-up',
        summary:
          'Extended the dove identity to kraft envelope seals, floral business cards, and a two-page Wedding Vendor Checklist—giving prospective couples immediate planning value from their first consultation.',
        layout: 'two-up',
        assets: [
          {
            src: '/assets/portfolio/eae/extra_MAHEIPVZXM4_1800x1199.png',
            alt: 'Hands holding kraft wedding envelope sealed with Ever After by Eve circular navy dove sticker',
            title: 'Sealed Kraft Welcome Mailer',
            caption: 'Hand-illustrated circular dove seal elevating client welcome kits.',
            aspect: 'aspect-[3/2]',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/eae/08_MAHEH_RYgek_1800x1200.png',
            alt: 'Ever After by Eve floral business card styled on wooden desk',
            title: 'Editorial Business Card',
            caption: 'Tactile first impression designed for bridal expos and venue partnerships.',
            aspect: 'aspect-[3/2]',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/eae/expanded/checklist_p1.jpg',
            alt: 'Wedding Vendor Checklist page 1 styled on a sunlit light oak desk covering Venue, Ceremony, Catering, and Photography',
            title: 'Client Vendor Checklist · Page 1',
            caption: 'Organizes venue, ceremony, catering, and photography deposit milestones.',
            aspect: 'aspect-[3/2]',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/eae/expanded/checklist_p2.jpg',
            alt: 'Wedding Vendor Checklist page 2 styled on a sunlit light oak desk covering Florals, Music, Invitations, and Attire',
            title: 'Client Vendor Checklist · Page 2',
            caption: 'Tracks florals, entertainment, stationery, attire, and wedding-day logistics.',
            aspect: 'aspect-[3/2]',
            fit: 'cover'
          }
        ]
      },
      {
        index: '04',
        eyebrow: 'Final Deliverables · Educational Carousel',
        heading: '7-slide “Local Venues For Every Budget” guide',
        summary:
          'Structured an authority-building Instagram carousel comparing five regional venues by style, guest capacity, and budget tier—turning early wedding research into saves and direct consultation inquiries.',
        layout: 'carousel-strip',
        carouselAspect: 'aspect-[4/5]',
        assets: [
          {
            src: '/assets/portfolio/eae/venues/slide-01.jpg',
            alt: 'Ever After by Eve carousel cover reading Local Venues For Every Budget',
            title: '01 · Local Venues Cover',
            caption: 'High-utility opening hook built for newly engaged couples.',
            instagramHandle: 'everafterbyeve'
          },
          {
            src: '/assets/portfolio/eae/venues/slide-02.jpg',
            alt: 'Venue spotlight 1: Crystal Fountain Park wedding details and budget overview',
            title: '02 · Crystal Fountain Park',
            caption: 'Accessible outdoor option with clear capacity and budget framing.'
          },
          {
            src: '/assets/portfolio/eae/venues/slide-03.jpg',
            alt: 'Venue spotlight 2: Shady Brook Acres wedding details and capacity',
            title: '03 · Shady Brook Acres',
            caption: 'Rustic venue profile formatted for fast side-by-side comparison.'
          },
          {
            src: '/assets/portfolio/eae/venues/slide-04.jpg',
            alt: 'Venue spotlight 3: The Stables wedding venue guide slide',
            title: '04 · The Stables',
            caption: 'Mid-tier venue overview demonstrating local planner knowledge.'
          },
          {
            src: '/assets/portfolio/eae/venues/slide-05.jpg',
            alt: 'Venue spotlight 4: Sauder Village wedding venue details',
            title: '05 · Sauder Village',
            caption: 'Historic venue breakdown tailored for larger guest lists.'
          },
          {
            src: '/assets/portfolio/eae/venues/slide-06.jpg',
            alt: 'Venue spotlight 5: Stone Ridge Golf Club wedding venue overview',
            title: '06 · Stone Ridge Golf Club',
            caption: 'Classic ballroom and golf club showcase.'
          },
          {
            src: '/assets/portfolio/eae/venues/slide-07.jpg',
            alt: 'Closing carousel slide encouraging couples to book a planning consultation with Ever After by Eve',
            title: '07 · Consultation CTA',
            caption: 'Converts educational value directly into planning inquiries.'
          }
        ]
      },
      {
        index: '05',
        eyebrow: 'Final Deliverables · Interactive Stories',
        heading: '5-part “This or That” engagement series',
        summary:
          'Created a low-friction Instagram Story poll sequence encouraging couples to vote on ceremony, dining, and floral preferences—ending with Stressful vs. Simple planning with Eve.',
        layout: 'phone-carousel',
        carouselAspect: 'aspect-[9/16]',
        assets: [
          {
            src: '/assets/portfolio/eae/stories/story-01.jpg',
            alt: 'Ever After by Eve Instagram Story poll: Indoor vs Outdoor ceremony',
            title: '01 · Indoor vs. Outdoor',
            caption: 'Low-friction opening tap to lift Story completion and replies.',
            showNotch: false
          },
          {
            src: '/assets/portfolio/eae/stories/story-02.jpg',
            alt: 'Ever After by Eve Instagram Story poll: Plated Dinner vs Buffet',
            title: '02 · Plated vs. Buffet',
            caption: 'Reception poll styled cleanly inside the slate-and-ivory system.',
            showNotch: false
          },
          {
            src: '/assets/portfolio/eae/stories/story-03.jpg',
            alt: 'Ever After by Eve Instagram Story poll: Bold vs Simple florals',
            title: '03 · Bold vs. Simple',
            caption: 'Helps prospective clients articulate their aesthetic preferences.',
            showNotch: false
          },
          {
            src: '/assets/portfolio/eae/stories/story-04.jpg',
            alt: 'Ever After by Eve Instagram Story poll: Big vs Small guest list',
            title: '04 · Big vs. Small',
            caption: 'Naturally qualifies couples for full-service or day-of packages.',
            showNotch: false
          },
          {
            src: '/assets/portfolio/eae/stories/story-05.jpg',
            alt: 'Ever After by Eve Instagram Story closing slide: Stressful vs Simple planning',
            title: '05 · Stressful vs. Simple',
            caption: 'Closes the interactive sequence with Eve’s core value proposition.',
            showNotch: false
          }
        ]
      },
      {
        index: '06',
        eyebrow: 'Final Deliverables · Testimonials, Reels & Grid Storytelling',
        heading: 'Social proof paired with romantic visual storytelling',
        summary:
          'Completed the launch kit with a bride-testimonial Reel for trust, a wedding-day POV highlight Reel for aspiration, and a Polaroid collage post bringing cohesive color to the Instagram grid.',
        layout: 'reels-row',
        assets: [
          {
            src: '/assets/aistudio/Eve_video__1__d6d3606a.mp4',
            mediaType: 'video',
            poster: '/assets/aistudio/eve_post__1__654732f3.png',
            alt: 'Ever After by Eve vertical testimonial Reel titled A Message From Our Brides',
            title: '“A Message From Our Brides” Reel',
            caption: 'Client social proof reinforcing calm execution and trust.'
          },
          {
            src: '/assets/aistudio/Eve_video_05a60d32.mp4',
            mediaType: 'video',
            alt: 'Ever After by Eve vertical wedding montage Reel titled POV You Booked With Ever After by Eve',
            title: '“POV: You Booked With Eve” Reel',
            caption: 'Aspirational highlight Reel framing stress-free wedding moments.'
          },
          {
            src: '/assets/aistudio/Eve_Post_3d23f8f4.png',
            alt: 'Ever After by Eve Instagram feed post featuring layered Polaroid wedding photos on dusty blue backdrop',
            title: 'Polaroid Collage Feed Post',
            caption: 'Romantic grid storytelling uniting photography with brand blue.',
            presentation: 'instagram',
            instagramHandle: 'everafterbyeve'
          }
        ]
      }
    ],
    evaluation: {
      title: 'Measuring Success',
      context:
        'Proposed performance framework designed to evaluate brand resonance, audience trust, and lead conversion across physical and digital channels upon rollout.',
      measures: [
        {
          label: 'Content Saves & Shares',
          detail: 'Save rate on the “Local Venues For Every Budget” carousel and Vendor Checklist downloads as indicators of high planning utility.'
        },
        {
          label: 'Interactive Engagement',
          detail: 'Poll tap-throughs, Story completion rate, and direct replies across the 5-part “This or That” series.'
        },
        {
          label: 'Consultation Interest',
          detail: 'Profile link clicks, DMs, and consultation form inquiries driven from closing carousel CTAs and testimonial Reels.'
        },
        {
          label: 'Brand Consistency',
          detail: 'Unified recognition from bridal-expo stationery and welcome mailers to Instagram grid discovery.'
        }
      ]
    }
  },

  'advanced-air': {
    id: 'advanced-air',
    index: '03',
    title: 'Advanced Air',
    headerCollage: '/assets/portfolio/aa/thumb_v4.jpg',
    category: 'Digital Marketing, Social Content & SEO',
    term: 'Fall 2025',
    subtitle:
      'Journey-mapped digital marketing, search-intent keyword strategy, family travel carousels, and short-form Reels for a regional semi-private airline.',
    metadata: {
      role: 'Digital Strategy · SEO Research · Social Creative',
      timeline: 'Fall 2025 · Integrated Campaign Strategy',
      deliverables: 'Journey Map · SEO Plan · 2 Carousels · 2 Reels',
      tools: 'Ahrefs · Photoshop · Canva · CapCut'
    },
    overview:
      'Built an integrated SEO and social content strategy positioning Advanced Air as the effortless way for families to travel to regional mountain and coastal destinations without commercial airport stress.',
    challenge:
      'Many leisure travelers assume regional semi-private aviation is out of reach or strictly for corporate flyers. Advanced Air needed search-informed editorial content and warm social storytelling that demystifies private-terminal flying for vacationing families.',
    audienceInsights:
      'Parents planning ski trips and annual getaways dread crowded terminals, multi-hour security lines, and long mountain highway drives. Search behavior shows strong intent around destination-specific regional flights, yet low awareness of semi-private alternatives.',
    strategicApproach:
      'Mapped every deliverable to a specific stage of the 6-stage customer journey—pairing lower-competition regional search keywords for organic discovery with Awareness Reels, Consideration carousels highlighting cabin ease, and Booking Intent destination CTAs.',
    outcome:
      'Delivered a 6-stage customer journey map, keyword opportunity matrix, unified content roadmap, two journey-aligned Instagram carousels, and two short-form promotional Reels.',
    process: [
      { number: '01', title: 'Brand Audit', description: 'Reviewed positioning & category gaps.' },
      { number: '02', title: 'Journey Map', description: 'Mapped 6 family traveler stages.' },
      { number: '03', title: 'SEO Research', description: 'Identified regional search-intent gaps.' },
      { number: '04', title: 'Content Plan', description: 'Aligned blog, SEO & social pillars.' },
      { number: '05', title: 'Production', description: 'Produced carousels & vertical Reels.' }
    ],
    deliverables: [
      { title: 'Journey & SEO Plan', description: '6-stage map & keyword opportunity matrix.' },
      { title: 'Consideration Carousel', description: '6-slide connected flight-path story.' },
      { title: 'Booking Intent Carousel', description: '3-slide Mammoth Lakes postcard series.' },
      { title: 'Awareness Reels', description: 'Two fast-cut vertical destination Reels.' }
    ],
    chapters: [
      {
        index: '01',
        eyebrow: 'Creative Development · Journey Mapping & SEO Research',
        heading: 'Aligning search intent with family travel pain points',
        summary:
          'Audited traveler questions across six stages—from Problem Unaware through Retention—then paired regional ski and getaway keyword gaps in Ahrefs with a cross-channel editorial roadmap.',
        layout: 'tabbed',
        tabs: [
          {
            id: 'journey',
            label: 'Customer Journey',
            columns: 1,
            assets: [
              {
                src: '/assets/portfolio/aa/04_MAHCWnKxiFQ_1024x768.jpg',
                alt: 'Six-stage Advanced Air Customer Journey Map from Problem Unaware to Retention',
                title: '6-Stage Customer Journey Map',
                caption: 'Links family travel friction at each stage to targeted search and social content.',
                aspect: 'aspect-[16/10]',
                fit: 'contain'
              }
            ]
          },
          {
            id: 'seo',
            label: 'SEO Keywords',
            columns: 1,
            assets: [
              {
                src: '/assets/portfolio/aa/03_MAHCWg7kIao_2398x492.png',
                alt: 'SEO keyword opportunity table comparing search volume and family travel intent',
                title: 'SEO Keyword Opportunity Matrix',
                caption: 'Targets high-intent regional route and mountain getaway queries.',
                aspect: 'aspect-[16/5.5]',
                fit: 'contain'
              }
            ]
          },
          {
            id: 'roadmap',
            label: 'Content Plan',
            columns: 1,
            assets: [
              {
                src: '/assets/portfolio/aa/07_MAHca5kUr7k_980x588.png',
                alt: 'Advanced Air content strategy spreadsheet organizing messaging themes and channels',
                title: 'Content Implementation Plan',
                caption: 'Connects SEO landing pages, blog topics, carousels, and Reels by funnel stage.',
                aspect: 'aspect-[16/9.5]',
                fit: 'contain'
              }
            ]
          }
        ]
      },
      {
        index: '02',
        eyebrow: 'Final Deliverable · Consideration Stage · Flight-Path Carousel',
        heading: 'Demonstrating cabin ease across six connected frames',
        summary:
          'Built for the Consideration stage—answering “what is it actually like to fly Advanced Air?” A single dashed flight line guides viewers from warm tarmac boarding and crew hospitality directly into mountain memories and a booking CTA.',
        layout: 'carousel-strip',
        carouselAspect: 'aspect-square',
        assets: [
          {
            src: '/assets/portfolio/aa/extra_MAHCKeCOMBI_676x666.png',
            alt: 'Carousel slide 1: Family smiling in front of Advanced Air aircraft reading Same Smiles',
            title: '01 · Same Smiles',
            caption: 'Warm private-terminal boarding removes commercial airport anxiety.',
            instagramHandle: 'advancedairlines'
          },
          {
            src: '/assets/portfolio/aa/05_MAHCKe7OL1Y_900x848.png',
            alt: 'Carousel slide 2: Flight attendant offering snack basket reading Same Snacks',
            title: '02 · Same Snacks',
            caption: 'Highlights attentive crew hospitality tailored for traveling families.'
          },
          {
            src: '/assets/portfolio/aa/09_MAHCKbSjOP4_678x690.png',
            alt: 'Carousel slide 3: Clean spacious aircraft interior reading Same Seats',
            title: '03 · Same Seats',
            caption: 'Shows quiet, spacious seating as a tangible differentiator.'
          },
          {
            src: '/assets/portfolio/aa/extra_MAHCKa6Xdjg_682x674.png',
            alt: 'Carousel slide 4: Aerial view over snowy peaks reading Same Magic',
            title: '04 · Same Magic',
            caption: 'Builds destination anticipation descending over snow-covered peaks.'
          },
          {
            src: '/assets/portfolio/aa/08_MAHCKciEnHQ_686x684.png',
            alt: 'Carousel slide 5: Family skiing together on sunny slope reading New Memories',
            title: '05 · New Memories',
            caption: 'Connects easier travel directly to more energy on vacation.'
          },
          {
            src: '/assets/portfolio/aa/10_MAHCKQifB1g_680x680.png',
            alt: 'Carousel slide 6: Advanced Air plane over snowy peaks with Book Your Next Tradition Today CTA',
            title: '06 · Book Your Next Tradition',
            caption: 'Bridges Consideration into direct flight search and booking.'
          }
        ],
        copyCards: [
          {
            brand: 'Advanced Air',
            format: 'Consideration · Carousel Caption',
            title: 'Same Tradition, Stress-Free Skies',
            caption:
              '“Some moments are worth repeating—and with Advanced Air, they only get better. Skip crowded terminals and start your getaway the second you step aboard.”',
            hashtags: '#FamilyTravel #StressFreeSkies #TraditionTakesOff'
          }
        ]
      },
      {
        index: '03',
        eyebrow: 'Final Deliverable · Booking Intent Stage · Mammoth Lakes Carousel',
        heading: 'Destination storytelling aligned with high-intent route search',
        summary:
          'Built for the Booking Intent stage—pairing high-intent Mammoth Lakes flight interest with nostalgic Polaroid destination storytelling that contrasts highway traffic with direct mountain arrival.',
        layout: 'carousel-strip',
        carouselAspect: 'aspect-[4/5]',
        assets: [
          {
            src: '/assets/portfolio/aa/mammoth/slide-01.jpg',
            alt: 'Mammoth Lakes Polaroid carousel slide 1 showing family hiking and lakeside adventure snapshots',
            title: '01 · Mammoth Lakes Cover',
            caption: 'Captures destination desire with warm Polaroid editorial framing.',
            instagramHandle: 'advancedairlines'
          },
          {
            src: '/assets/portfolio/aa/mammoth/slide-02.jpg',
            alt: 'Mammoth Lakes Polaroid carousel slide 2 highlighting smooth boarding and family memories',
            title: '02 · Stress-Free Boarding',
            caption: 'Reinforces time saved compared to long mountain drives.'
          },
          {
            src: '/assets/portfolio/aa/mammoth/slide-03.jpg',
            alt: 'Mammoth Lakes Polaroid carousel slide 3 with closing getaway booking call to action',
            title: '03 · Plan Your Escape CTA',
            caption: 'Direct route call-to-action driving qualified booking clicks.'
          }
        ],
        copyCards: [
          {
            brand: 'Advanced Air',
            format: 'Booking Intent · Carousel Caption',
            title: 'Mammoth Lakes Escape',
            caption:
              '“Trade traffic and packed terminals for mountain air and lakeside mornings. Fly direct to Mammoth Lakes with Advanced Air and spend less time getting there—and more time making memories.”',
            hashtags: '#MammothLakes #AdvancedAir #FamilyGetaway'
          }
        ]
      },
      {
        index: '04',
        eyebrow: 'Final Deliverables · Awareness Stage · Short-Form Reels',
        heading: 'High-energy vertical video expanding top-of-funnel reach',
        summary:
          'Built for the Awareness stage—using fast-cut Polaroid collages and scrapbook pacing to introduce Advanced Air’s destinations and family-tradition positioning to new regional audiences.',
        layout: 'reels-row',
        assets: [
          {
            src: '/assets/aistudio/Advanced_Air_Reel_438a2ca6.mp4',
            mediaType: 'video',
            alt: 'Advanced Air vertical Reel showing More Laughs, More Escapes, More Adventure, More Memories photo collage',
            title: '“More Adventure” Awareness Reel',
            caption: 'Fast-cut coastal and alpine montage engineered for organic discovery.'
          },
          {
            src: '/assets/aistudio/More_Advanced_Air_reel_a601f56e.mp4',
            mediaType: 'video',
            alt: 'Advanced Air vertical scrapbook Reel highlighting Family Memories',
            title: '“Family Memories” Scrapbook Reel',
            caption: 'Emotional storytelling framing annual trips as effortless traditions.'
          }
        ]
      }
    ],
    evaluation: {
      title: 'Measuring Success',
      context:
        'Proposed measurement framework tying search-intent optimization and stage-specific social creative to qualified route interest.',
      measures: [
        {
          label: 'Search Visibility',
          detail: 'Organic impressions and ranking growth across targeted regional route and family ski-travel keyword clusters.'
        },
        {
          label: 'Social Engagement',
          detail: 'Carousel swipe-through rate, saves, and Awareness Reel reach among regional family audiences.'
        },
        {
          label: 'Website Visits',
          detail: 'Referral traffic from Instagram links and destination blog content into specific route pages.'
        },
        {
          label: 'Booking Intent',
          detail: 'Flight search initiations and schedule lookups driven from Booking Intent Mammoth Lakes and seasonal CTAs.'
        }
      ]
    }
  },

  'oxvegas-designated-driver': {
    id: 'oxvegas-designated-driver',
    index: '04',
    title: 'Designated Driver × OxVegas',
    headerCollage: '/assets/portfolio/oxvegas/thumb_v4.jpg',
    category: 'Social Creative, Copywriting & Motion',
    term: 'Fall 2026',
    subtitle:
      'Dual-brand social media strategy, distinct brand-voice copywriting, recurring UGC series, and Cinema 4D 3D animation for two sister hospitality venues.',
    metadata: {
      role: 'Social Strategy · Copywriting · 3D Motion Design',
      timeline: 'Fall 2026 · Dual-Brand Campaign',
      deliverables: 'Brand Voices · Cinema 4D Reel · Feed Graphic · UGC Carousel',
      tools: 'Cinema 4D · Photoshop · Canva · Copywriting'
    },
    overview:
      'Crafted a coordinated dual-brand social campaign for two sister venues in Oxford, Ohio—demonstrating sharp brand-voice adaptability while creating a natural cross-promotional loop between evening entertainment and late-night dining.',
    challenge:
      'Designated Driver (an indoor golf simulator and cocktail lounge) and OxVegas Chicken (a bustling late-night chicken spot) share ownership and a student market, yet occupy completely different moments of a night out. Posting interchangeable content would dilute both identities.',
    audienceInsights:
      'College students make weekend plans inside noisy group chats where indecisiveness stalls decisions. At 7 PM they want an inviting, low-pressure activity worth splitting with friends; after midnight they gravitate toward bold humor, craveable food visuals, and local campus culture.',
    strategicApproach:
      'Built two unmistakable voices: elevated, witty, and experience-focused for Designated Driver ($40/hr bay framing plus in-bay food delivery cross-promotion) versus playful, bold, and student-driven for OxVegas Chicken (anchored by a recurring anonymous UGC Story-to-Carousel confession series), elevated with a custom 3D animated Cinema 4D Reel.',
    outcome:
      'Delivered distinct brand-voice creative across both accounts—including a Cinema 4D animated “The Group Chat” Reel, emerald lounge feed creative with cross-promo copy, and the repeatable “What Happens in OxVegas…” carousel system.',
    process: [
      { number: '01', title: 'Voice Split', description: 'Defined distinct brand personalities.' },
      { number: '02', title: 'Culture', description: 'Mapped student weekend & group-chat habits.' },
      { number: '03', title: 'Concepts', description: 'Built recurring UGC & 3D Reel hooks.' },
      { number: '04', title: '3D & Design', description: 'Animated in Cinema 4D; designed social kits.' },
      { number: '05', title: 'Copywriting', description: 'Wrote cross-promotional Oxford CTAs.' }
    ],
    deliverables: [
      { title: 'Cinema 4D Reel', description: 'Featured 3D animated “The Group Chat” Reel.' },
      { title: 'Lounge Feed Post', description: 'Elevated emerald creative with $40/hr hook.' },
      { title: 'OxVegas UGC Series', description: 'Repeatable weekly student confession carousel.' },
      { title: 'Dual-Voice Copy', description: 'Distinct captions linking both sister brands.' }
    ],
    chapters: [
      {
        index: '01',
        eyebrow: 'Featured Spotlight · 3D Motion Design · Cinema 4D Reel',
        heading: '“The Group Chat” — 3D animated Reel built in Cinema 4D',
        summary:
          'To differentiate Designated Driver in fast-scrolling vertical feeds, I designed and animated a custom 3D text-message conversation in Cinema 4D—mirroring classic Friday-night group-chat indecision and resolving it directly into booking a golf bay.',
        layout: 'video-walkthrough',
        assets: [
          {
            src: '/assets/aistudio/Designated_Driver_Reel_78c1d8a3.mp4',
            mediaType: 'video',
            embeddedPhone: false,
            alt: 'Cinema 4D animated Designated Driver vertical Reel showing The Group Chat 3D text bubbles ending on Plans Made Book A Bay',
            title: '“The Group Chat” · Cinema 4D Animated Reel',
            caption: 'Custom 3D motion graphics turning weekend indecision into booked bays.'
          }
        ],
        copyCards: [
          {
            brand: 'Designated Driver',
            format: 'Cinema 4D Animated Reel · Caption',
            title: 'The Group Chat',
            caption:
              '“Finally, something the whole group chat can agree on. Indoor golf, good food, and friendly competition—book a bay through the link in bio.”',
            hashtags: '#DesignatedDriver #MiamiOH #OxfordOhio'
          }
        ]
      },
      {
        index: '02',
        eyebrow: 'Final Deliverable · Designated Driver Lounge · Elevated Voice',
        heading: 'Witty, experience-focused creative that removes golf intimidation',
        summary:
          'Positioned the lounge as approachable for non-golfers with crisp emerald art direction, transparent $40/hr bay pricing, and natural copywriting cross-promoting @oxvegaschicken delivery straight to the bay.',
        layout: 'copy-showcase',
        assets: [
          {
            src: '/assets/portfolio/oxvegas/image2.jpg',
            alt: 'Designated Driver emerald Instagram post reading Golf Skills Optional Good Times Required and Bays From $40/Hr',
            title: 'Golf Skills Optional · IG Feed',
            caption: 'Elevated, welcoming tone reframing indoor golf as a group hangout.',
            presentation: 'instagram',
            instagramHandle: 'designateddriveroxford'
          }
        ],
        copyCards: [
          {
            brand: 'Designated Driver',
            format: 'Instagram Feed · Cross-Promo Copy',
            title: 'Golf Skills Optional',
            caption:
              "“Whether you're shooting birdies or just here for the vibes, grab your friends, order @oxvegaschicken right to your bay, and make a night of it. Bays start at $40/hour—link in bio to book!”",
            hashtags: '#DesignatedDriver #MiamiOH #OxfordOhio'
          }
        ]
      },
      {
        index: '03',
        eyebrow: 'Final Deliverable · OxVegas Chicken · Playful Student Voice',
        heading: '“What Happens in OxVegas…” recurring UGC carousel series',
        summary:
          'Shifted gears to a bold, high-energy crimson visual identity built for late-night student culture—pairing craveable food photography with an anonymous weekly Story-submission carousel closing on 11 AM–3 AM weekend hours.',
        layout: 'carousel-strip',
        carouselAspect: 'aspect-[4/4.8]',
        assets: [
          {
            src: '/assets/portfolio/oxvegas/image5.jpg',
            alt: 'OxVegas Chicken carousel cover reading What Happens in OxVegas with chicken tender dipping into sauce',
            title: '01 · Scroll-Stopping Hook',
            caption: 'Crimson energy and craveable sauce dip drive immediate swipes.',
            instagramHandle: 'oxvegaschicken'
          },
          {
            src: '/assets/portfolio/oxvegas/image4.jpg',
            alt: 'OxVegas Chicken carousel template reading Anonymous Said above checkered food basket',
            title: '02 · Weekly UGC Template',
            caption: 'Repeatable confession layout fueled by weekly student Story replies.'
          },
          {
            src: '/assets/portfolio/oxvegas/image3.jpg',
            alt: 'OxVegas Chicken closing slide reading Make Us the After-Party with Weekend Hours 11 AM to 3 AM',
            title: '03 · Late-Night Hours CTA',
            caption: 'Converts campus humor directly into late-night foot traffic.'
          }
        ],
        copyCards: [
          {
            brand: 'OxVegas Chicken',
            format: 'Recurring Series · Carousel Caption',
            title: 'What Happens in OxVegas…',
            caption:
              "“Another weekend in Oxford, another round of anonymous confessions… Swipe to see what happened in OxVegas, and check our Stories to submit yours for next week! Love. Honor. Chicken.”",
            hashtags: '#OxVegasChicken #WhatHappensInOxVegas #MiamiOH'
          }
        ]
      }
    ],
    evaluation: {
      title: 'Measuring Success',
      context:
        'Proposed channel-specific evaluation framework distinguishing booking-driven lounge goals from community-driven late-night engagement.',
      measures: [
        {
          label: 'Designated Driver · Reel Completion',
          detail: 'Average watch time and completion rate on the Cinema 4D “The Group Chat” Reel.'
        },
        {
          label: 'Designated Driver · Booking Visits',
          detail: 'Shares to friend group chats and link-in-bio taps toward the $40/hr bay reservation page.'
        },
        {
          label: 'OxVegas · UGC Submissions',
          detail: 'Weekly anonymous Story question-box entries fueling the recurring carousel pipeline.'
        },
        {
          label: 'OxVegas · Shares & Repeat Engagement',
          detail: 'Carousel sends, saves, and week-over-week audience return around weekend drops.'
        }
      ]
    }
  },

  'wine-about-it': {
    id: 'wine-about-it',
    index: '05',
    title: 'Wine About It',
    headerCollage: '/assets/portfolio/wai/expanded/open_box.jpg?v=2',
    category: 'Brand Strategy & Packaging Design',
    term: 'Spring 2026',
    subtitle:
      'Strategic market positioning, playful visual identity, and tactile unboxing experience for a wine and charcuterie subscription brand targeting adults 21–30.',
    metadata: {
      role: 'Brand Strategy · Visual Identity · Packaging Design',
      timeline: 'Spring 2026 · Brand & Packaging Concept',
      deliverables: 'Positioning · Logo · Style Guide · Packaging Suite',
      tools: 'Illustrator · Photoshop · Canva'
    },
    overview:
      'Conceived and designed Wine About It as a direct-to-consumer wine and charcuterie subscription brand built to lower the barrier to wine discovery through warm wit, editorial craft, and a shareable unboxing ritual.',
    challenge:
      'Traditional wine marketing leans heavily on vineyard jargon and formal tasting notes—leaving young adults 21–30 feeling excluded or overwhelmed at the shelf. Subscription boxes in this space must earn immediate emotional connection and organic word-of-mouth to sustain retention.',
    audienceInsights:
      'Younger wine drinkers buy for social occasions—apartment nights in, catch-ups with friends, and casual gifting—far more than cellar collecting. They respond to approachable guidance, witty copy that mirrors how friends talk, and packaging photogenic enough to stay on the coffee table.',
    strategicApproach:
      'Positioned Wine About It as the antidote to pretension: pairing a custom illustrated wine-glass wordmark and rich burgundy-and-cream palette with layered tactile touchpoints—custom patterned tissue, interior lid copy, a QR pairing guide, and a two-bottle carrier built for social sharing.',
    outcome:
      'Delivered a unified brand positioning framework, illustrated logo system, style guidelines, lifestyle photography direction, and a five-piece tactile packaging suite.',
    process: [
      { number: '01', title: 'Market Research', description: 'Analyzed 21–30 wine & subscription habits.' },
      { number: '02', title: 'Positioning', description: 'Defined approachable, witty brand voice.' },
      { number: '03', title: 'Identity', description: 'Sketched & finalized illustrated brand mark.' },
      { number: '04', title: 'Guidelines', description: 'Codified palette, typography & photo tone.' },
      { number: '05', title: 'Unboxing', description: 'Designed mailer, tissue, QR card & carrier.' }
    ],
    deliverables: [
      { title: 'Brand Positioning', description: '21–30 approachable subscription strategy.' },
      { title: 'Visual Identity', description: 'Custom logo, palette, type & patterns.' },
      { title: 'Unboxing Experience', description: 'Kraft mailer, tissue, seal & QR insert.' },
      { title: 'Gift Carrier', description: 'Die-cut two-bottle social carrier.' }
    ],
    chapters: [
      {
        index: '01',
        eyebrow: 'Creative Development · Visual Exploration & Logo',
        heading: 'Translating casual social energy into a distinctive brand mark',
        summary:
          'Started with warm table-side moodboarding and hand-drawn ink explorations to capture conviviality and vintage diner charm before refining the final illustrated wine-glass mark.',
        layout: 'two-up',
        assets: [
          {
            src: '/assets/portfolio/wai/02_MAHJTuyxzJQ_1920x1080.png',
            alt: 'Wine About It brand moodboard with wine table photography and retro typography',
            title: 'Brand Moodboard',
            caption: 'Warm hospitality cues paired with expressive display typography.',
            aspect: 'aspect-[16/10]',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/wai/08_MAHJTiN8QiI_932x520.png',
            alt: 'Hand-drawn Wine About It logo sketches beside final red brand mark',
            title: 'Sketches to Final Brand Mark',
            caption: 'Hand-drawn concepts refined into a flexible, recognizable emblem.',
            aspect: 'aspect-[16/10]',
            fit: 'contain'
          }
        ]
      },
      {
        index: '02',
        eyebrow: 'Creative Development · Identity System & Art Direction',
        heading: 'Consistent brand voice from style sheet to tabletop photography',
        summary:
          'Documented color hierarchy, display and body typography, illustration patterns, and candid lifestyle direction so physical packaging and digital touchpoints feel effortlessly connected.',
        layout: 'feature-split',
        assets: [
          {
            src: '/assets/portfolio/wai/01_MAHJTsewIlo_1414x2000.png',
            alt: 'Wine About It Brand Style Guidelines showing logo variants, red and cream palette, and typography',
            title: 'Brand Style Guidelines',
            caption: 'Codifies lockups, warm red-and-cream palette, Candice display, and Agrandir body.',
            presentation: 'print',
            aspect: 'aspect-[1414/2000]'
          },
          {
            src: '/assets/portfolio/wai/07_MAHJTue4Dns_1086x1448.png',
            alt: 'Overhead photo of friends gathered around a charcuterie board and wine glasses',
            title: 'Lifestyle Art Direction',
            caption: 'Candid, inviting photography mirroring real nights in with friends.',
            aspect: 'aspect-[4/5.2]',
            fit: 'cover'
          }
        ]
      },
      {
        index: '03',
        eyebrow: 'Final Deliverables · Packaging & Unboxing Experience',
        heading: 'Designed to turn delivery day into a shareable social moment',
        summary:
          'Every structural layer rewards opening—from illustrated kraft exteriors and interior lid copy (“a little wine, a little unwind”) to a scannable QR pairing card that replaces wine intimidation with simple tasting guidance.',
        layout: 'showcase-carousel',
        carouselAspect: 'aspect-[3/2]',
        assets: [
          {
            src: '/assets/portfolio/wai/expanded/open_box.jpg?v=2',
            alt: 'Open Wine About It kraft subscription box with branded interior lid copy, illustrated tissue paper, seal, and welcome pairing card',
            title: 'Open Subscription Box',
            caption: 'Layered reveal pairing interior copy, custom tissue, seal, and QR card.',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/wai/expanded/closed_box.jpg?v=2',
            alt: 'Closed Wine About It kraft box with red illustrated border and terracotta seal reading Pour decisions inside',
            title: 'Closed Mailer Box',
            caption: 'Exterior line-art wrap and witty seal build anticipation on arrival.',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/wai/expanded/card.jpg',
            alt: 'Hand holding printed Wine About It welcome card reading Your night in has arrived with QR code',
            title: 'Welcome & QR Pairing Card',
            caption: 'Connects physical unboxing to approachable digital tasting notes.',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/wai/expanded/carrier.jpg?v=2',
            alt: 'Two-bottle kraft wine carrier with bottle display windows and Pairs well with girls night handle copy',
            title: 'Two-Bottle Gift Carrier',
            caption: 'Extends brand recognition into casual hosting and gifting occasions.',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/wai/expanded/tabletop.jpg',
            alt: 'Styled tabletop view of Wine About It packaging with wine glasses and charcuterie spread',
            title: 'Tabletop Lifestyle View',
            caption: 'Designed to feel natural right beside the charcuterie board.',
            fit: 'cover'
          }
        ]
      }
    ],
    evaluation: {
      title: 'Strategic Impact',
      context:
        'Proposed evaluation criteria focused on brand differentiation, subscription conversion, and organic unboxing advocacy.',
      measures: [
        {
          label: 'Brand Recognition',
          detail: 'Distinctive recall driven by the illustrated wine-glass mark, kraft-and-terracotta palette, and witty packaging copy.'
        },
        {
          label: 'Subscription Interest',
          detail: 'Conversion from approachable positioning and QR-guided tasting education among first-time 21–30 wine buyers.'
        },
        {
          label: 'Unboxing Experience',
          detail: 'Organic social sharing, tabletop photo posts, and repeat gifting sparked by tactile packaging details.'
        }
      ]
    }
  },

  'professional-writing': {
    id: 'professional-writing',
    index: '06',
    title: 'Professional Writing at Miami',
    headerCollage: '/assets/portfolio/pw/mcvey_zoom.jpg',
    category: 'Audience Strategy & Integrated Campaign',
    term: 'Fall 2026',
    subtitle:
      'Major-segmented recruitment strategy, peer content audit, campus print campaign, course planning guide, and UNV 101 deck for Miami University.',
    metadata: {
      role: 'Audience Strategy · Content Audit · Print & Presentation Design',
      timeline: 'Fall 2026 · Integrated Campus Campaign',
      deliverables: 'Peer Audit · 4 Major Posters · Advising Guide · 8-Slide Deck',
      tools: 'InDesign · Illustrator · Canva'
    },
    overview:
      'Designed an integrated audience communication campaign repositioning Miami University’s Professional Writing Minor from a niche English elective into a high-impact career differentiator for Business, Engineering, Data Science, and Computer Science students.',
    challenge:
      'Technical and business majors rarely connect a writing minor with career advancement, while existing department materials rely on dense academic catalog copy that students walk right past in campus hallways.',
    audienceInsights:
      'Conversations with non-humanities students and a peer-university content audit revealed two decisive barriers: students want immediate employer relevance tailored to their specific field, and they need credit requirements simplified into a quick, scannable roadmap.',
    strategicApproach:
      'Segmented messaging by academic major—giving Business, Engineering, Data Analytics, and Computer Science students tailored career hooks and relevant electives placed directly inside their home buildings—while maintaining strict Miami University brand compliance across posters, a double-sided advising handout, and an 8-slide UNV 101 presentation.',
    outcome:
      'Delivered a peer content audit, brand-compliance framework, four major-specific poster concepts installed across McVey and Benton Hall, a standalone course planning document, and an 8-slide first-year seminar deck.',
    process: [
      { number: '01', title: 'Content Audit', description: 'Benchmarked peer university program pages.' },
      { number: '02', title: 'Segmentation', description: 'Tailored hooks for STEM & business majors.' },
      { number: '03', title: 'Compliance', description: 'Aligned with Miami visual & WCAG rules.' },
      { number: '04', title: 'Print Suite', description: 'Created major posters & course guide.' },
      { number: '05', title: 'Presentation', description: 'Built 8-slide UNV 101 classroom deck.' }
    ],
    deliverables: [
      { title: 'Peer Content Audit', description: 'Scannability & quick-fact benchmark.' },
      { title: 'Segmented Posters', description: 'Tailored value per STEM & business major.' },
      { title: 'Course Planning Sheet', description: 'Simplified 15-credit visual advising sheet.' },
      { title: 'UNV 101 Deck', description: '8-slide first-year recruitment deck.' }
    ],
    chapters: [
      {
        index: '01',
        eyebrow: 'Creative Development · Content Audit & Brand Compliance',
        heading: 'Translating peer benchmarks inside institutional guidelines',
        summary:
          'Audited peer university writing programs to identify high-performing quick-fact structures, then locked typography, contrast ratios, and color hierarchy strictly inside Miami University’s official brand standards.',
        layout: 'two-up',
        assets: [
          {
            src: '/assets/portfolio/pw/05_MAHcu548xrQ_2400x1328.png',
            alt: 'Competitive university academic program webpage audit reviewing quick facts',
            title: 'Peer Program Content Audit',
            caption: 'Identified scannable career outcomes and quick-fact patterns.',
            aspect: 'aspect-[16/9.5]',
            fit: 'contain'
          },
          {
            src: '/assets/portfolio/pw/07_MAHcu6y4dt4_730x870.png',
            alt: 'Miami University brand compliance sheet showing slate blue, crimson, Georgia, and Arial contrast grid',
            title: 'Institutional Brand Compliance',
            caption: 'Enforced Miami crimson/slate palette, Georgia/Arial type, and WCAG contrast.',
            aspect: 'aspect-[16/9.5]',
            fit: 'contain'
          }
        ]
      },
      {
        index: '02',
        eyebrow: 'Final Deliverables · Segmented Campus Posters',
        heading: 'Tailoring career value differently for every academic major',
        summary:
          'Rather than one generic flyer, each poster adapts its headline, skills framing, and elective list to its building’s audience—highlighting data storytelling inside McVey Data Science, technical clarity for Engineering and CS in Benton Hall, and executive communication for Business majors.',
        layout: 'showcase-carousel',
        carouselAspect: 'aspect-[16/10]',
        assets: [
          {
            src: '/assets/portfolio/pw/mcvey_zoom.jpg',
            alt: 'Close-up of Data Analytics Professional Writing posters mounted on McVey Data Science stone wall',
            title: 'McVey Data Science Installation',
            caption: 'Positions writing around translating analytics into executive decisions.',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/pw/08_MAHcu1cDxbY_840x520.png',
            alt: 'Business Majors and Engineering Majors posters with tailored headlines, electives, and QR codes',
            title: 'Business & Engineering Posters',
            caption: 'Distinct employer-relevant hooks and curated electives per discipline.',
            fit: 'contain'
          },
          {
            src: '/assets/portfolio/pw/benton_zoom.jpg',
            alt: 'Zoomed-in view of all eight Professional Writing posters mounted on Benton Hall corridor wall',
            title: 'Benton Hall 8-Poster Suite',
            caption: 'Reaches Engineering, Computer Science, and Data students outside lecture halls.',
            fit: 'cover'
          }
        ]
      },
      {
        index: '03',
        eyebrow: 'Final Deliverable · Course Planning Document',
        heading: 'Simplifying 15 credits into a clear visual advising roadmap',
        summary:
          'Replaced dense catalog paragraphs with a double-sided course planning sheet laying out core requirements, career-aligned electives, and scannable advising QR codes.',
        layout: 'single-feature',
        assets: [
          {
            src: '/assets/portfolio/pw/02_MAHcu3zupB4_2400x1366.jpg',
            alt: 'Front and back of double-sided printed Professional Writing Minor course planning handout on wooden desk',
            title: 'Course Planning Document',
            caption: 'Visual 15-credit matrix built for student advising and self-planning.',
            aspect: 'aspect-[2400/1366]',
            fit: 'cover'
          }
        ]
      },
      {
        index: '04',
        eyebrow: 'Final Deliverable · UNV 101 Presentation Deck',
        heading: '8-slide classroom deck extending the campaign to first-year students',
        summary:
          'Maintained cross-channel visual consistency in an 8-slide UNV 101 presentation covering plain-language program value, 15-credit structure, shorter microcredentials, real portfolio projects, peer finance-major proof, and direct advising QR codes.',
        layout: 'showcase-carousel',
        carouselAspect: 'aspect-[16/9]',
        assets: [
          {
            src: '/assets/portfolio/pw/slides/slide-01.jpg',
            alt: 'UNV 101 slide 1: The Professional Writing Minor at Miami University title slide with campus archway',
            title: '01 · Title Slide',
            caption: 'Institutional archway opener aligned with campus print visuals.',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/pw/slides/slide-02.jpg',
            alt: 'UNV 101 slide 2: What Is Professional Writing overview with McVey atrium photo',
            title: '02 · What Is Professional Writing?',
            caption: 'Reframes writing around real workplace and technical communication.',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/pw/slides/slide-03.jpg',
            alt: 'UNV 101 slide 3: 15 Credit Hours, 3 Required Courses, and 19 Electives overview',
            title: '03 · Minor At a Glance',
            caption: 'Distills complex academic requirements into three fast facts.',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/pw/slides/slide-04.jpg',
            alt: 'UNV 101 slide 4: How Might This Minor Benefit You listing ENG 223, ENG 224, ENG 415, and electives',
            title: '04 · Courses & Career Value',
            caption: 'Maps core classes to business, data, legal, and medical tracks.',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/pw/slides/slide-05.jpg',
            alt: 'UNV 101 slide 5: Writing Microcredentials Are Even Shorter detailing three short tracks',
            title: '05 · Writing Microcredentials',
            caption: 'Introduces 2–3 course credential options for packed STEM schedules.',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/pw/slides/slide-06.jpg',
            alt: 'UNV 101 slide 6: Projects You Can Look Forward To featuring real student print work',
            title: '06 · Hands-On Projects',
            caption: 'Demonstrates practical client audits, guides, and portfolio outputs.',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/pw/slides/slide-07.jpg',
            alt: 'UNV 101 slide 7: Student testimonial from B.S. Finance Professional Writing minor',
            title: '07 · Peer Testimonial',
            caption: 'Finance major social proof validating employer appeal.',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/pw/slides/slide-08.jpg',
            alt: 'UNV 101 slide 8: Interested? Meet With an Advisor Today with scannable QR codes',
            title: '08 · Advising QR Close',
            caption: 'Direct scannable pathway into advising and minor declaration.',
            fit: 'cover'
          }
        ]
      }
    ],
    evaluation: {
      title: 'Measuring Success',
      context:
        'Proposed campaign metrics designed to track cross-building discovery and advising conversion across campus.',
      measures: [
        {
          label: 'QR Code Scans by Building',
          detail: 'Trackable QR links distinguishing engagement across McVey Data Science, Benton Hall, and UNV 101 slides.'
        },
        {
          label: 'Advising Interest',
          detail: 'Increase in advising appointments and course-planning guide pickups from STEM and business undergraduates.'
        },
        {
          label: 'Program Awareness',
          detail: 'Stronger recognition of Professional Writing electives and microcredentials among non-English majors.'
        }
      ]
    }
  },

  'cincinnati-museum-center': {
    id: 'cincinnati-museum-center',
    index: '07',
    title: 'Cincinnati Museum Center',
    headerCollage: '/assets/portfolio/cmc/thumb_v4.jpg',
    category: 'UX Research & Digital Experience',
    term: 'Spring 2025',
    subtitle:
      'Visitor research, experience mapping, and indoor AR wayfinding prototype translating historic Union Terminal into an intuitive digital companion.',
    metadata: {
      role: 'UX Research · Personas · Interaction & UI Design',
      timeline: 'Spring 2025 · UX Research & Prototype',
      deliverables: 'Visitor Research · Personas · Interactive Figma Prototype',
      tools: 'Figma · Surveys · Visitor & Staff Interviews'
    },
    overview:
      'Conducted primary visitor and staff research at Cincinnati Museum Center to uncover navigation bottlenecks inside Union Terminal, then translated those findings into an interactive mobile companion powered by indoor AR wayfinding.',
    challenge:
      'Historic Union Terminal houses multiple museums, an OMNIMAX theater, and layered concourses across several levels. First-time families frequently lose time deciphering static signage, locating elevators and restrooms, and balancing showtimes with kids’ attention spans.',
    audienceInsights:
      'Surveys and interviews with guests and museum employees pointed to three core friction points: disorientation inside the grand rotunda, friction locating essential amenities during busy hours, and parents wanting playful ways to keep children engaged between exhibits.',
    strategicApproach:
      'Structured the mobile experience around low-friction guest access (zero forced login), quick category filtering across Exhibits, Events, Eats, and Essentials, collectible discovery badges for kids, and camera-guided indoor AR routing overlaid directly onto Union Terminal’s physical corridors.',
    outcome:
      'Translated qualitative and quantitative research into user personas, whiteboard flows, high-fidelity mobile screens, and a clickable Figma prototype.',
    process: [
      { number: '01', title: 'Research', description: 'Surveyed guests & interviewed CMC staff.' },
      { number: '02', title: 'Synthesis', description: 'Mapped physical wayfinding pain points.' },
      { number: '03', title: 'Personas', description: 'Defined family visitor profile & goals.' },
      { number: '04', title: 'Flows', description: 'Whiteboarded guest entry & badge system.' },
      { number: '05', title: 'Prototype', description: 'Built interactive Figma & AR wayfinding.' }
    ],
    deliverables: [
      { title: 'Visitor Research', description: 'Guest surveys & staff interview synthesis.' },
      { title: 'User Personas', description: 'Family visitor mental models & friction.' },
      { title: 'Mobile UI System', description: 'Rotunda map, quick search & entry flows.' },
      { title: 'AR Wayfinding', description: 'Live indoor turn-by-turn camera routing.' }
    ],
    chapters: [
      {
        index: '01',
        eyebrow: 'Creative Development · Visitor Research & Personas',
        heading: 'Grounded in real visitor surveys & staff interviews',
        summary:
          'Synthesized visitor survey data and employee interviews to isolate recurring navigation and accessibility pain points—anchored by primary family persona Hailey Hayes.',
        layout: 'two-up',
        assets: [
          {
            src: '/assets/portfolio/cmc/08_MAHD-JzjUu0_1204x630.png',
            alt: 'Research synthesis slide summarizing survey, visitor interviews, and employee interviews',
            title: 'Survey & Interview Synthesis',
            caption: 'Core navigation, signage, and family planning takeaways.',
            aspect: 'aspect-[16/9]',
            fit: 'contain'
          },
          {
            src: '/assets/portfolio/cmc/02_MAHD-KM2GnY_1714x930.png',
            alt: 'User persona sheet for Hailey Hayes, teacher and mother of three visiting CMC',
            title: 'Persona · Hailey Hayes',
            caption: 'Parent balancing exhibit schedules, accessibility stops, and kids’ energy.',
            aspect: 'aspect-[16/9]',
            fit: 'contain'
          }
        ]
      },
      {
        index: '02',
        eyebrow: 'Creative Development · Experience Mapping & Wireframes',
        heading: 'Whiteboarding friction-free entry & family engagement',
        summary:
          'Mapped guest-first onboarding so visitors reach floor maps without account barriers, paired with collectible Explore Center badges designed to turn transitions between galleries into play.',
        layout: 'two-up',
        assets: [
          {
            src: '/assets/portfolio/cmc/01_MAHD-HbQhcY_2400x1800.jpg',
            alt: 'Whiteboard sketches mapping My Collection, Explore Center, and collectible museum badges',
            title: 'Experience & Gamification Flows',
            caption: 'Early architecture for exhibit discovery badges and family journeys.',
            aspect: 'aspect-[16/10]',
            fit: 'cover'
          },
          {
            src: '/assets/portfolio/cmc/04_MAHD-Erif4U_1406x740.png',
            alt: 'Whiteboard wireframes showing onboarding and guest entry screens',
            title: 'Guest Entry Wireframes',
            caption: 'Low-friction entry straight into maps and daily showtimes.',
            aspect: 'aspect-[16/10]',
            fit: 'cover'
          }
        ]
      },
      {
        index: '03',
        eyebrow: 'Final Deliverables · Core Mobile Interface',
        heading: 'Translating historic Union Terminal into intuitive digital wayfinding',
        summary:
          'Four core mobile screens uniting Union Terminal’s iconic architecture with practical utility—from guest welcome and rotunda floor maps to amenity filtering and live camera-guided indoor AR paths.',
        layout: 'phone-grid',
        assets: [
          {
            src: '/assets/portfolio/cmc/screens/screen_05.png',
            alt: 'CMC mobile onboarding screen with custom Union Terminal rotunda illustration',
            title: 'Welcome & Sign-In',
            caption: 'Member or instant guest access straight into navigation.',
            presentation: 'phone',
            showNotch: false,
            screenBg: 'bg-[#1D1827]',
            fit: 'contain'
          },
          {
            src: '/assets/portfolio/cmc/screens/screen_03.png',
            alt: 'CMC Home Hub featuring Exhibits and Events switcher and interactive rotunda map',
            title: 'Home Hub & Rotunda Map',
            caption: 'Live exhibit cards paired with an interactive rotunda floor map.',
            presentation: 'phone',
            showNotch: false,
            screenBg: 'bg-[#FFFFFF]',
            fit: 'contain'
          },
          {
            src: '/assets/portfolio/cmc/screens/screen_06.png',
            alt: 'CMC Search overlay filtering Exhibits, Events, Eats, and Essentials',
            title: 'Exhibit & Amenity Search',
            caption: 'One-tap filtering for exhibits, dining, elevators, and essentials.',
            presentation: 'phone',
            showNotch: false,
            screenBg: 'bg-[#FFFFFF]',
            fit: 'contain'
          },
          {
            src: '/assets/portfolio/cmc/screens/screen_07.png',
            alt: 'CMC indoor AR wayfinding view overlaying a glowing green path through Union Terminal',
            title: 'Indoor AR Wayfinding',
            caption: 'Camera-guided walking paths and time estimates inside the concourse.',
            presentation: 'phone',
            showNotch: false,
            screenBg: 'bg-[#FFFFFF]',
            fit: 'contain'
          }
        ]
      },
      {
        index: '04',
        eyebrow: 'Final Deliverable · Interactive Prototype Walkthrough',
        heading: 'Experience the Union Terminal mobile companion in motion',
        summary:
          'Preview the interactive Figma prototype across member entry, exhibit discovery, rotunda floor maps, Explore Center badges, and ticket access—or launch the full clickable prototype directly.',
        layout: 'video-walkthrough',
        actionLink: {
          label: 'Open Full Figma Prototype',
          href: 'https://www.figma.com/proto/9AhmsVUMBFu8QeGBr7uN7I/CMC-Wireframes?node-id=1-2353&p=f&t=nA5u1VGFt8F9WJFr-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1'
        },
        assets: [
          {
            src: '/assets/aistudio/CMC_Walkthrough_40aab777.mp4',
            mediaType: 'video',
            embeddedPhone: true,
            alt: 'Recorded interactive walkthrough of the Cincinnati Museum Center Figma mobile prototype',
            title: 'Prototype Walkthrough Video',
            caption: 'End-to-end flow across login, exhibits, maps, Explore Center, and tickets.'
          }
        ]
      }
    ],
    evaluation: {
      title: 'Measuring Success',
      context:
        'Proposed usability and visitor-experience benchmarks for testing and piloting the companion app on site.',
      measures: [
        {
          label: 'Navigation Effectiveness',
          detail: 'Time required for first-time visitors to locate target exhibits, OMNIMAX entrances, and accessible routes.'
        },
        {
          label: 'Task Completion',
          detail: 'Completion rate for core flows—filtering amenities, launching AR directions, and accessing tickets without assistance.'
        },
        {
          label: 'Visitor Satisfaction',
          detail: 'Post-visit ease-of-navigation ratings and reduction in directional bottlenecks reported by museum floor staff.'
        }
      ]
    }
  }
};
