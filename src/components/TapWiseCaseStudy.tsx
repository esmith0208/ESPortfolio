import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import {
  PhoneMockup,
  PrintSheetMockup,
  WalkthroughPhoneMockup
} from './MockupFrames';
import { InteractiveMockupCarousel } from './EditorialCaseStudy';
import type { CaseStudyAsset } from '../data/caseStudiesData';
import { assetUrl } from '../utils/assetUrl';

type ResearchTabId =
  | 'interviews'
  | 'affinity'
  | 'personas'
  | 'ideation'
  | 'competitors';
type PersonaId = 'evelyn' | 'robert' | 'maya';
type ChannelView = 'tips' | 'calendar' | 'web' | 'handout';

const TAPWISE_LIVE_URLS = {
  app: 'https://tapwisecompanion.ai.studio/',
  landingPage: 'https://gettapwise.ai.studio/'
};

const PROJECT_PROCESS = [
  { number: '01', title: 'Research', description: 'Interviewed older adults & family helpers.' },
  { number: '02', title: 'Brand System', description: 'Built WCAG AA visual & voice identity.' },
  { number: '03', title: 'AI Rules', description: 'Authored 17-page AI behavior manual.' },
  { number: '04', title: 'Test & Iterate', description: 'Mapped 20+ screens & ran usability tests.' },
  { number: '05', title: 'Prototype', description: 'Built functional AI companion prototype.' },
  { number: '06', title: 'Go-To-Market', description: 'Designed digital & offline launch kit.' }
];

const RESEARCH_INSIGHTS = [
  {
    title: 'Independence first.',
    body: 'Older adults want to understand screens themselves instead of handing over their phone.'
  },
  {
    title: 'Risk varies by tap.',
    body: 'Banking, healthcare, and account prompts require clear caution framing before acting.'
  },
  {
    title: 'Human backup matters.',
    body: 'AI handles immediate plain-language clarity; trusted helpers step in for high-stakes decisions.'
  }
];

const EVALUATION_MEASURES = [
  {
    label: 'User Comprehension',
    detail: 'Ability of older adults to accurately explain what a highlighted button or alert does after reading Brief, Standard, or Detailed guidance.'
  },
  {
    label: 'Successful Screen Checks',
    detail: 'Completion rate across uploading a screen, pinning an unfamiliar element, and deciding next steps without external intervention.'
  },
  {
    label: 'Digital Independence',
    detail: 'Self-reported confidence handling routine prompts independently while escalating sensitive actions cleanly to trusted helpers.'
  },
  {
    label: 'Usability Iteration Impact',
    detail: 'Prototype testing surfaced small subtext friction—directly driving larger base typography, clearer hierarchy, and a continuous text-size slider.'
  }
];

const BRAND_GUIDE_PAGES: CaseStudyAsset[] = [
  {
    src: '/assets/portfolio/tapwise/brand_logo.png',
    alt: 'TapWise logo system showing Primary, Monochrome, and Reversed lockups',
    title: 'Logo System',
    caption: 'Rounded T + coral cursor mark across primary, mono, and reversed lockups.'
  },
  {
    src: '/assets/portfolio/tapwise/brand_palette.png',
    alt: 'TapWise 6-color brand palette with hex codes',
    title: 'Color Palette',
    caption: 'Calm ivory, deep navy, teal, and high-visibility coral accents.'
  },
  {
    src: '/assets/portfolio/tapwise/brand_accessibility.png',
    alt: 'TapWise WCAG AA accessible color pairings sheet',
    title: 'WCAG AA Contrast Rules',
    caption: 'Approved text-to-surface pairings banning low-contrast combinations.'
  },
  {
    src: '/assets/portfolio/tapwise/brand_patterns.png',
    alt: 'TapWise Designed for Understanding UI pattern sheet and accessibility checklist',
    title: 'UI Patterns & Typography',
    caption: 'Clear Inter hierarchy, plain action labels, and equal Go Back choices.'
  }
];

const AI_MANUAL_PAGES: CaseStudyAsset[] = [
  {
    src: '/assets/portfolio/tapwise/manual/p01.png',
    alt: 'TapWise AI Behavior and Content Guidelines cover and 11-section structure',
    title: 'AI Guidelines Overview',
    caption: '11-section reference manual configuring tone, guidance depth, and privacy.'
  },
  {
    src: '/assets/portfolio/tapwise/manual/p02.png',
    alt: 'TapWise AI Guidelines page 2 defining Brief, Standard, and Detailed guidance levels',
    title: 'Tone & 3 Guidance Levels',
    caption: 'Bans condescending phrasing and defines Brief, Standard, and Detailed outputs.'
  },
  {
    src: '/assets/portfolio/tapwise/manual/p04.png',
    alt: 'TapWise AI Guidelines page 4 defining Routine, Review, Sensitive, and Human Check caution tiers',
    title: '4 Independent Caution Tiers',
    caption: 'Separates explanation depth from risk across Routine, Review, Sensitive, and Human Check.'
  },
  {
    src: '/assets/portfolio/tapwise/manual/p10.png',
    alt: 'TapWise AI Guidelines page 10 showing evaluation examples for scams and verification codes',
    title: 'Reference Evaluation Cases',
    caption: 'Test cases covering verification codes, appointments, deletion, and fake alerts.'
  }
];

const TAPWISE_TIPS_SLIDES: CaseStudyAsset[] = [
  {
    src: '/assets/portfolio/tapwise/tip_01.png',
    alt: 'TapWise Tip 01 social card: Hard to read text? Make it bigger.',
    title: 'TapWise Tip 01 · Text Size',
    caption: 'Quick readability tip guiding users to enlarge phone text.',
    instagramHandle: 'tapwise.app'
  },
  {
    src: '/assets/portfolio/tapwise/tip_02.png',
    alt: 'TapWise Tip 02 social card: Urgent message? Take a moment.',
    title: 'TapWise Tip 02 · Pause Before Tapping',
    caption: 'Calm scam-awareness reminder that urgent messages can wait.'
  }
];

const PERSONAS: {
  id: PersonaId;
  name: string;
  role: string;
  quote: string;
  src: string;
  alt: string;
}[] = [
  {
    id: 'evelyn',
    name: 'Evelyn Carter, 72',
    role: 'Primary · Cautious user',
    quote: '“I just want to understand what I’m agreeing to before I tap.”',
    src: '/assets/aistudio/1_184cd948.png',
    alt: 'User persona sheet for Evelyn Carter, age 72'
  },
  {
    id: 'robert',
    name: 'Robert Williams, 78',
    role: 'Primary · New to tech',
    quote: '“Explain what I’m looking at without assuming I already know.”',
    src: '/assets/aistudio/2_5b593919.png',
    alt: 'User persona sheet for Robert Williams, age 78'
  },
  {
    id: 'maya',
    name: 'Maya Brown, 32',
    role: 'Secondary · Family helper',
    quote: '“I want to help without doing everything for them.”',
    src: '/assets/aistudio/3_d06118f8.png',
    alt: 'User persona sheet for Maya Brown, age 32'
  }
];

const RESEARCH_ARTIFACTS: Record<
  Exclude<ResearchTabId, 'personas'>,
  CaseStudyAsset
> = {
  interviews: {
    src: '/assets/portfolio/tapwise/demo_insights.png',
    alt: 'Research Insights slide summarizing findings from interviews with older adults and family helpers',
    title: 'Interview Synthesis',
    caption: 'Unclear outcomes cause hesitation; clear guidance preserves independence.'
  },
  affinity: {
    src: '/assets/portfolio/tapwise/affinity_mapping.jpg',
    alt: 'Seven-column TapWise affinity map synthesizing interview insights',
    title: 'Interview Affinity Map',
    caption: 'Seven themes shaping plain explanations, caution tiers, and helper handoff.'
  },
  ideation: {
    src: '/assets/aistudio/Capstone__1__86301fa7.jpg',
    alt: 'Five How Might We ideation clusters mapping TapWise features',
    title: 'Feature Ideation',
    caption: 'Translated hesitation into tap-to-explain, caution ratings, and adjustable depth.'
  },
  competitors: {
    src: '/assets/portfolio/tapwise/demo_competitors.png',
    alt: 'Competitor comparison table contrasting MyChart, Erica, and Senior Planet against TapWise',
    title: 'Competitive Whitespace',
    caption: 'Bridges cross-app screen clarity and trusted family backup.'
  }
};

const ADDITIONAL_REPORTS = [
  {
    label: 'Social Launch Report',
    meta: 'Strategy & KPIs',
    href: '/assets/aistudio/Tapwise_Social_ReportCalendar__4__36014afe.pdf'
  },
  {
    label: 'User Test Report',
    meta: 'Annotated audit',
    href: '/assets/aistudio/annotated-TapWise_User_Test_Report_9697b3e5.pdf'
  }
];

function ClickableFigure({
  asset,
  aspect,
  fit = 'cover',
  onZoom,
  showCaption = false
}: {
  asset: CaseStudyAsset;
  aspect: string;
  fit?: 'cover' | 'contain';
  onZoom: (asset: CaseStudyAsset) => void;
  showCaption?: boolean;
}) {
  return (
    <figure className="group">
      <button
        type="button"
        onClick={() => onZoom(asset)}
        className={`relative block w-full overflow-hidden text-left shadow-[0_18px_36px_-16px_rgba(32,28,43,0.22)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#901F3B] ${aspect}`}
      >
        <ResilientImage
          src={asset.src}
          alt={asset.alt}
          className={`w-full h-full ${
            fit === 'contain' ? 'object-contain' : 'object-cover'
          } transition-transform duration-500 ease-out group-hover:scale-[1.02]`}
        />
        <span
          aria-hidden="true"
          className="absolute top-3 right-3 w-8 h-8 bg-[#201C2B] text-[#F7F2E8] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </span>
      </button>
      {showCaption && (
        <figcaption className="mt-2.5 text-xs text-[#201C2B]/65">
          <strong className="font-semibold text-[#201C2B]">{asset.title}</strong>
        </figcaption>
      )}
    </figure>
  );
}

export function TapWiseCaseStudy() {
  const [researchTab, setResearchTab] = useState<ResearchTabId>('interviews');
  const [activePersona, setActivePersona] = useState<PersonaId>('evelyn');
  const [channelView, setChannelView] = useState<ChannelView>('tips');
  const [lightbox, setLightbox] = useState<CaseStudyAsset | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const currentPersona =
    PERSONAS.find((p) => p.id === activePersona) ?? PERSONAS[0];

  return (
    <>
      {/* Header with Faded-Out Matching Studio Showcase Backdrop */}
      <div className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 select-none"
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.5) 58%, rgba(0,0,0,0) 100%)',
            maskImage:
              'linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.5) 58%, rgba(0,0,0,0) 100%)'
          }}
        >
          <ResilientImage
            src="/assets/portfolio/tapwise/thumb_v4.jpg"
            alt=""
            className="w-full h-full object-cover opacity-[0.16]"
          />
        </div>

        <motion.header
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full px-6 sm:px-10 lg:px-14 xl:px-16 pt-12 pb-8 md:pt-16 md:pb-10"
        >
          <p className="text-xs font-semibold text-[#901F3B]">
            01 · Product Design, Brand &amp; Marketing Strategy · Fall 2026
          </p>

          <h1 className="mt-2.5 font-editorial font-semibold text-[clamp(2.5rem,5.8vw,4.6rem)] leading-[0.98] tracking-[-0.035em] text-[#201C2B]">
            TapWise
          </h1>

          <p className="mt-3 text-base sm:text-lg text-[#201C2B]/78 max-w-[58ch] leading-relaxed">
            A human-centered mobile companion, accessible brand identity, AI
            guidance system, and integrated go-to-market launch strategy helping
            older adults navigate unfamiliar screens with confidence.
          </p>

          {/* Prominent Live Prototype & Landing Page Links */}
          <div className="mt-6 flex flex-wrap items-center gap-3.5">
            <a
              href={TAPWISE_LIVE_URLS.landingPage}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-5 py-2.5 bg-[#201C2B] hover:bg-[#901F3B] text-[#F7F2E8] text-xs font-semibold tracking-wide transition-colors whitespace-nowrap"
            >
              Explore the Landing Page
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={TAPWISE_LIVE_URLS.app}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-5 py-2.5 border border-[#201C2B]/25 hover:border-[#901F3B] text-[#201C2B] hover:text-[#901F3B] text-xs font-semibold tracking-wide transition-colors whitespace-nowrap"
            >
              View the Interactive Prototype
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* 4-Column Metadata Strip */}
          <div className="mt-8 pt-5 border-t border-[#201C2B]/14 grid grid-cols-2 sm:grid-cols-4 gap-5 text-xs">
            <div>
              <p className="text-[#201C2B]/55 font-medium">Role</p>
              <p className="mt-1 font-semibold text-[#201C2B]">
                Product Designer · Brand · Marketing Strategy
              </p>
            </div>
            <div>
              <p className="text-[#201C2B]/55 font-medium">Timeline</p>
              <p className="mt-1 font-semibold text-[#201C2B]">
                Fall 2026 · Concept to Working Prototype
              </p>
            </div>
            <div>
              <p className="text-[#201C2B]/55 font-medium">Deliverables</p>
              <p className="mt-1 font-semibold text-[#201C2B]">
                Prototype · AI Manual · Brand Guide · Launch Kit
              </p>
            </div>
            <div>
              <p className="text-[#201C2B]/55 font-medium">Tools</p>
              <p className="mt-1 font-semibold text-[#201C2B]">
                Figma · Adobe Suite · Canva · Prompt Engineering
              </p>
            </div>
          </div>
        </motion.header>
      </div>

      {/* 4-Part Strategic Foundation (Overview · Challenge · Insights · Approach) + 6-Step Process */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.28 }}
        className="w-full px-6 sm:px-10 lg:px-14 xl:px-16 py-10 md:py-12 border-b border-[#201C2B]/12"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          <div>
            <p className="text-xs font-semibold text-[#901F3B]">
              Project Overview
            </p>
            <p className="mt-2 text-sm sm:text-[15px] text-[#201C2B]/82 leading-relaxed">
              TapWise is an end-to-end multidisciplinary initiative spanning
              audience research, product positioning, WCAG AA visual branding,
              AI prompt governance, interactive prototyping, usability testing,
              and omnichannel go-to-market planning.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#901F3B]">
              Business Challenge
            </p>
            <p className="mt-2 text-sm sm:text-[15px] text-[#201C2B]/82 leading-relaxed">
              Banking, healthcare portals, and everyday alerts keep shifting
              mobile-first, leaving older adults hesitant before unfamiliar
              prompts and worried about scams—while existing tech-help tools
              either talk down to users or only work inside one proprietary app.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#901F3B]">
              Audience Insights
            </p>
            <p className="mt-2 text-sm sm:text-[15px] text-[#201C2B]/82 leading-relaxed">
              Interviews across two distinct segments—older adults seeking
              autonomy and younger family helpers—showed users want plain,
              dignified screen explanations first, transparent AI disclosure,
              and seamless human escalation for high-stakes decisions.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#901F3B]">
              Strategic Approach
            </p>
            <p className="mt-2 text-sm sm:text-[15px] text-[#201C2B]/82 leading-relaxed">
              Paired an accessible brand identity and 17-page AI behavior manual
              with a tested interactive companion app, then built a dual-channel
              launch strategy reaching family helpers on social media and older
              adults directly through library and community print handouts.
            </p>
          </div>
        </div>

        <ol className="mt-9 pt-6 border-t border-[#201C2B]/12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
          {PROJECT_PROCESS.map((step) => (
            <li key={step.number}>
              <span className="text-[11px] font-semibold text-[#901F3B] tabular-nums">
                {step.number}
              </span>
              <p className="mt-0.5 font-editorial font-semibold text-sm text-[#201C2B]">
                {step.title}
              </p>
              <p className="mt-1 text-xs text-[#201C2B]/66 leading-snug">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </motion.section>

      {/* Step 01: Research & Key Insights */}
      <section className="w-full px-6 sm:px-10 lg:px-14 xl:px-16 py-12 md:py-16 border-b border-[#201C2B]/12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7">
          <div className="max-w-[54ch]">
            <p className="text-xs font-semibold text-[#901F3B]">
              01 · Creative Development · Audience Research &amp; Positioning
            </p>
            <h2 className="mt-1.5 font-editorial font-semibold text-2xl sm:text-3xl tracking-[-0.025em] text-[#201C2B]">
              What interviews with older adults &amp; helpers revealed
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-5 border-b border-[#201C2B]/14 self-start">
            {(
              [
                { id: 'interviews', label: 'Insights' },
                { id: 'affinity', label: 'Affinity Map' },
                { id: 'personas', label: 'Personas' },
                { id: 'ideation', label: 'Ideation' },
                { id: 'competitors', label: 'Competitors' }
              ] as const
            ).map((tab) => {
              const active = researchTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setResearchTab(tab.id)}
                  className={`relative pb-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'text-[#201C2B]'
                      : 'text-[#201C2B]/50 hover:text-[#201C2B]'
                  }`}
                >
                  {tab.label}
                  {active && (
                    <motion.span
                      layoutId="tapwiseResearchTab"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute left-0 right-0 -bottom-px h-[2px] bg-[#901F3B]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tight 3-Column Findings Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-8 mb-8 border-b border-[#201C2B]/12">
          {RESEARCH_INSIGHTS.map((insight, idx) => (
            <div key={insight.title}>
              <p className="text-[11px] font-semibold text-[#901F3B] tabular-nums">
                0{idx + 1}
              </p>
              <h3 className="mt-1 font-editorial font-semibold text-base text-[#201C2B]">
                {insight.title}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#201C2B]/70 leading-relaxed">
                {insight.body}
              </p>
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {researchTab === 'personas' ? (
            <motion.div
              key="personas-panel"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mb-5">
                {PERSONAS.map((persona) => {
                  const selected = persona.id === activePersona;
                  return (
                    <button
                      key={persona.id}
                      type="button"
                      onClick={() => setActivePersona(persona.id)}
                      className={`p-3.5 text-left border transition-colors ${
                        selected
                          ? 'bg-[#201C2B] text-[#F7F2E8] border-[#201C2B]'
                          : 'bg-transparent text-[#201C2B] border-[#201C2B]/14 hover:border-[#901F3B]'
                      }`}
                    >
                      <p
                        className={`text-[11px] font-semibold ${
                          selected ? 'text-[#F7F2E8]/70' : 'text-[#901F3B]'
                        }`}
                      >
                        {persona.role}
                      </p>
                      <p className="mt-0.5 font-editorial font-semibold text-base">
                        {persona.name}
                      </p>
                      <p
                        className={`mt-1 text-xs leading-snug ${
                          selected ? 'text-[#F7F2E8]/78' : 'text-[#201C2B]/65'
                        }`}
                      >
                        {persona.quote}
                      </p>
                    </button>
                  );
                })}
              </div>

              <ClickableFigure
                aspect="aspect-[16/9.5]"
                fit="contain"
                onZoom={setLightbox}
                asset={{
                  src: currentPersona.src,
                  alt: currentPersona.alt,
                  title: currentPersona.name,
                  caption: currentPersona.quote
                }}
              />
            </motion.div>
          ) : (
            <motion.div
              key={researchTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              <ClickableFigure
                aspect="aspect-[16/9.5]"
                fit="contain"
                onZoom={setLightbox}
                asset={RESEARCH_ARTIFACTS[researchTab]}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Step 02: Accessible Brand Identity */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.28 }}
        className="w-full px-6 sm:px-10 lg:px-14 xl:px-16 py-12 md:py-16 border-b border-[#201C2B]/12"
      >
        <InteractiveMockupCarousel
          slides={BRAND_GUIDE_PAGES}
          variant="print"
          aspect="aspect-[16/10.2]"
          eyebrow="02 · Creative Development · Accessible Brand Identity"
          heading="Accessible by default, calm on every screen"
          summary="Built an 11-page brand system grounded in Inter legibility, warm ivory and teal surfaces, verified WCAG AA contrast pairings, and plain, respectful microcopy."
          actionLink={{
            label: 'Open 11-page Guide',
            href: '/assets/aistudio/TapWise_Brand_Guidelines_d6b1ed38.pdf'
          }}
          onZoom={setLightbox}
        />
      </motion.section>

      {/* Step 03: AI Behavior Guidelines & Prompt Development */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.28 }}
        className="w-full px-6 sm:px-10 lg:px-14 xl:px-16 py-12 md:py-16 border-b border-[#201C2B]/12"
      >
        <InteractiveMockupCarousel
          slides={AI_MANUAL_PAGES}
          variant="print"
          aspect="aspect-[8.5/10.5]"
          eyebrow="03 · Creative Development · AI Guidelines & Prompt Engineering"
          heading="Structured rules governing tone, depth & safety"
          summary="Authored a 17-page AI behavior manual defining non-condescending plain language, three explanation depths (Brief, Standard, Detailed), four independent risk tiers, and reference evaluation cases."
          actionLink={{
            label: 'Read 17-page PDF',
            href: '/assets/aistudio/Tapwise_AI_Training_Doc__1__6020bcec.pdf'
          }}
          onZoom={setLightbox}
        />
      </motion.section>

      {/* Step 04: Wireframes & Usability Testing Iteration */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.28 }}
        className="w-full px-6 sm:px-10 lg:px-14 xl:px-16 py-12 md:py-16 border-b border-[#201C2B]/12"
      >
        <div className="max-w-[58ch] mb-8">
          <p className="text-xs font-semibold text-[#901F3B]">
            04 · Creative Development · Wireframes &amp; Usability Testing
          </p>
          <h2 className="mt-1.5 font-editorial font-semibold text-2xl sm:text-3xl tracking-[-0.025em] text-[#201C2B]">
            Mapping 20+ screens &amp; iterating from older-adult testing
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#201C2B]/74 leading-relaxed">
            Built the complete Figma architecture and ran one-on-one usability
            testing with an older adult—uncovering subtext readability barriers
            that directly drove larger base typography, clearer hierarchy, and a
            continuous text-size slider in Settings.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <ClickableFigure
              aspect="aspect-[16/9]"
              fit="contain"
              showCaption
              onZoom={setLightbox}
              asset={{
                src: '/assets/aistudio/Screenshot_2026-12-23_at_3.35.12_AM_2da1f348.png',
                alt: 'Five TapWise Figma screens from Check Screen through Response and Request Help',
                title: 'Figma · Core Screen Check Flow',
                caption: 'Upload, AI disclosure modal, caution banner, and helper handoff.'
              }}
            />

            <ClickableFigure
              aspect="aspect-[16/9]"
              fit="contain"
              showCaption
              onZoom={setLightbox}
              asset={{
                src: '/assets/aistudio/Screenshot_2026-12-23_at_3.35.29_AM_9d25be22.png',
                alt: 'Complete TapWise Figma design system canvas displaying 20+ screens',
                title: 'Figma · Full 20+ Screen System',
                caption: 'Complete wireframes across onboarding, learn guides, settings, and requests.'
              }}
            />
          </div>

          <div className="lg:col-span-5">
            <PrintSheetMockup
              aspect="aspect-[1530/1980]"
              showCaption
              onZoom={setLightbox}
              asset={{
                src: '/assets/portfolio/tapwise/usertest_audit.png',
                alt: 'Annotated TapWise User Test Report flagging small subtext and proposing a continuous text-size slider',
                title: 'Usability Audit & Slider Upgrade',
                caption: 'Documents exact readability gaps resolved before prototype handoff.'
              }}
            />
          </div>
        </div>
      </motion.section>

      {/* Step 05: Final Deliverable — Dedicated Full-Size Prototype Walkthrough */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.28 }}
        className="w-full px-6 sm:px-10 lg:px-14 xl:px-16 py-12 md:py-16 border-b border-[#201C2B]/12"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex justify-center">
            <WalkthroughPhoneMockup
              src="/assets/aistudio/Untitled_design_018faedb.mp4"
              alt="TapWise full-size interactive mobile prototype walkthrough video"
              cropEmbeddedFrame={false}
              maxWidthClass="max-w-[364px]"
            />
          </div>

          <div className="lg:col-span-6 space-y-5 max-w-[48ch]">
            <div>
              <p className="text-xs font-semibold text-[#901F3B]">
                05 · Final Deliverable · Interactive Prototype Walkthrough
              </p>
              <h2 className="mt-2 font-editorial font-semibold text-2xl sm:text-3xl tracking-[-0.025em] text-[#201C2B] leading-[1.1]">
                Upload a screen, pin the button, read at your pace
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#201C2B]/74 leading-relaxed">
                Preview the working mobile companion end to end—covering privacy
                redaction, upfront AI disclosure, Brief / Standard / Detailed
                explanations, custom text sizing, and Trusted Helper handoff.
              </p>
            </div>

            <div className="pt-2">
              <a
                href={TAPWISE_LIVE_URLS.app}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-5 py-2.5 bg-[#201C2B] hover:bg-[#901F3B] text-[#F7F2E8] text-xs font-semibold tracking-wide transition-colors whitespace-nowrap"
              >
                View the Interactive Prototype
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Step 06: Final Deliverable — Core Working App Screens */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.28 }}
        className="w-full px-6 sm:px-10 lg:px-14 xl:px-16 py-12 md:py-16 border-b border-[#201C2B]/12"
      >
        <div className="max-w-[54ch] mb-8">
          <p className="text-xs font-semibold text-[#901F3B]">
            06 · Final Deliverable · Core App Interface
          </p>
          <h2 className="mt-1.5 font-editorial font-semibold text-2xl sm:text-3xl tracking-[-0.025em] text-[#201C2B]">
            Built for clarity from first tap to accessibility controls
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#201C2B]/72 leading-relaxed">
            Every final screen prioritizes clear visual hierarchy—from the
            single-action Home dashboard and pinned button analysis to the
            continuous text-size slider and read-aloud controls.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-10 items-start">
          <PhoneMockup
            screenBg="bg-[#F6F4EE]"
            screenAspect="aspect-[9/17.6]"
            fit="fill"
            onZoom={setLightbox}
            showCaption
            asset={{
              src: '/assets/portfolio/tapwise/screen_home.png',
              alt: 'TapWise Home screen reading Check Something On My Screen',
              title: 'Home Dashboard',
              caption: 'One clear primary action to check any unfamiliar screen.'
            }}
          />

          <PhoneMockup
            screenBg="bg-[#F6F4EE]"
            screenAspect="aspect-[9/17.6]"
            fit="fill"
            onZoom={setLightbox}
            showCaption
            asset={{
              src: '/assets/portfolio/tapwise/screen_decline_analysis.png',
              alt: 'TapWise Screen Check analysis highlighting Decline button with plain-language explanation',
              title: 'Screen Check Analysis',
              caption: 'Explains the pinned button across Brief, Standard, or Detailed depth.'
            }}
          />

          <PhoneMockup
            screenBg="bg-[#F6F4EE]"
            screenAspect="aspect-[9/17.6]"
            fit="scroll"
            onZoom={setLightbox}
            showCaption
            asset={{
              src: '/assets/portfolio/tapwise/screen_settings.png',
              alt: 'TapWise Settings screen with continuous text-size slider, read-aloud toggle, and helper code',
              title: 'Accessibility Settings',
              caption: 'Scroll inside screen for continuous text-size slider, read-aloud, and helper code.'
            }}
          />
        </div>
      </motion.section>

      {/* Step 07: Final Deliverables — Integrated Go-To-Market Launch Campaign */}
      <section className="w-full px-6 sm:px-10 lg:px-14 xl:px-16 py-12 md:py-16 border-b border-[#201C2B]/12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
          <div className="max-w-[54ch]">
            <p className="text-xs font-semibold text-[#901F3B]">
              07 · Final Deliverables · Integrated Launch Strategy
            </p>
            <h2 className="mt-1.5 font-editorial font-semibold text-2xl sm:text-3xl tracking-[-0.025em] text-[#201C2B]">
              Reaching older adults &amp; family helpers across digital &amp; print
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6 border-b border-[#201C2B]/14 self-start">
            {(
              [
                { id: 'tips', label: 'TapWise Tips' },
                { id: 'calendar', label: 'Content Calendar' },
                { id: 'web', label: 'Web & App' },
                { id: 'handout', label: 'Print Handout' }
              ] as const
            ).map((tab) => {
              const active = channelView === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setChannelView(tab.id)}
                  className={`relative pb-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'text-[#201C2B]'
                      : 'text-[#201C2B]/50 hover:text-[#201C2B]'
                  }`}
                >
                  {tab.label}
                  {active && (
                    <motion.span
                      layoutId="tapwiseChannelLine"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute left-0 right-0 -bottom-px h-[2px] bg-[#901F3B]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {channelView === 'tips' && (
            <motion.div
              key="tips"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              <InteractiveMockupCarousel
                slides={TAPWISE_TIPS_SLIDES}
                variant="instagram"
                handle="tapwise.app"
                aspect="aspect-[4/4.6]"
                eyebrow="Social Series · @tapwise.app"
                heading="An urgent message can wait."
                summary="High-contrast educational social cards building everyday phone confidence—from adjusting text size to pausing before tapping suspicious links."
                onZoom={setLightbox}
              />
            </motion.div>
          )}

          {channelView === 'calendar' && (
            <motion.div
              key="calendar"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <ClickableFigure
                aspect="aspect-[16/9.5]"
                fit="contain"
                onZoom={setLightbox}
                asset={{
                  src: '/assets/portfolio/tapwise/content_calendar.png',
                  alt: 'Proposed January 2027 TapWise Monthly Content Plan across Facebook, YouTube, Instagram, and In-Person channels',
                  title: 'Proposed Launch Calendar (Jan 2027)',
                  caption: 'Month-one omnichannel schedule spanning Facebook, YouTube, Instagram, and community hubs.'
                }}
              />
              <div className="flex justify-end">
                <a
                  href="https://docs.google.com/spreadsheets/d/1zzsDh-7cY053PTyVWWUOETEiDSLZRQPOWVebRZ3imlY/edit?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#901F3B] hover:text-[#201C2B] transition-colors"
                >
                  Open Full Calendar Sheet
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </motion.div>
          )}

          {channelView === 'web' && (
            <motion.div
              key="web"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start"
            >
              <div className="space-y-3.5">
                <ClickableFigure
                  asset={{
                    src: '/assets/portfolio/tapwise/cover_laptop.png',
                    alt: 'TapWise desktop landing page mockup on laptop',
                    title: 'TapWise Landing Page',
                    caption: 'Web entry point introducing Screen Check clearly.'
                  }}
                  aspect="aspect-[660/538]"
                  fit="cover"
                  onZoom={setLightbox}
                />
                <a
                  href={TAPWISE_LIVE_URLS.landingPage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 px-4 py-2 bg-[#201C2B] hover:bg-[#901F3B] text-[#F7F2E8] text-xs font-semibold transition-colors"
                >
                  Explore the Landing Page
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>

              <div className="space-y-3.5">
                <ClickableFigure
                  asset={{
                    src: '/assets/portfolio/tapwise/cover_iphone_sunlit.png',
                    alt: 'TapWise mobile app held in sunlit hands',
                    title: 'TapWise Interactive Prototype',
                    caption: 'Interactive mobile companion for screen explanations and helper requests.'
                  }}
                  aspect="aspect-[660/538]"
                  fit="cover"
                  onZoom={setLightbox}
                />
                <a
                  href={TAPWISE_LIVE_URLS.app}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 px-4 py-2 bg-[#901F3B] hover:bg-[#201C2B] text-[#F7F2E8] text-xs font-semibold transition-colors"
                >
                  View the Interactive Prototype
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </motion.div>
          )}

          {channelView === 'handout' && (
            <motion.div
              key="handout"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
            >
              <div className="lg:col-span-7 flex justify-center">
                <div className="w-full max-w-[420px]">
                  <PrintSheetMockup
                    aspect="aspect-[1073/1913]"
                    showCaption={false}
                    onZoom={setLightbox}
                    asset={{
                      src: '/assets/portfolio/tapwise/handout_cropped.png',
                      alt: 'TapWise printable community handout with three-step instructions and QR code',
                      title: 'TapWise Community Handout',
                      caption: 'Three-step Screen Check guide for libraries and senior centers.'
                    }}
                  />
                </div>
              </div>

              <div className="lg:col-span-5">
                <p className="text-xs font-semibold text-[#901F3B]">
                  Print Collateral · Offline Discovery
                </p>
                <h2 className="mt-2 font-editorial font-semibold text-2xl sm:text-3xl tracking-[-0.025em] text-[#201C2B] leading-[1.1]">
                  Help on paper, one scan away.
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#201C2B]/74 leading-relaxed">
                  High-contrast printable handout designed for public libraries,
                  senior centers, and family sharing—guiding readers into Screen
                  Check in three simple steps.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Additional Reports (Only Non-Featured Docs) */}
        <div className="mt-14 pt-8 border-t border-[#201C2B]/12">
          <p className="text-xs font-semibold text-[#901F3B] mb-4">
            Supporting Research &amp; Strategy Reports
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-[680px]">
            {ADDITIONAL_REPORTS.map((doc) => (
              <a
                key={doc.label}
                href={assetUrl(doc.href)}
                target="_blank"
                rel="noopener noreferrer"
                className="group px-4 py-3 hover:bg-[#201C2B] text-[#201C2B] hover:text-[#F7F2E8] border border-[#201C2B]/14 transition-colors flex items-center justify-between gap-2"
              >
                <div>
                  <span className="block text-xs font-semibold leading-snug">
                    {doc.label}
                  </span>
                  <span className="block text-[10px] opacity-60">
                    {doc.meta}
                  </span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-60 group-hover:opacity-100 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Part 7: Measuring Success & Prototype Evaluation */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.28 }}
        className="w-full px-6 sm:px-10 lg:px-14 xl:px-16 py-12 md:py-16"
      >
        <div className="max-w-[62ch]">
          <p className="text-xs font-semibold text-[#901F3B]">
            Evaluation Framework
          </p>
          <h2 className="mt-1.5 font-editorial font-semibold text-2xl sm:text-3xl tracking-[-0.025em] text-[#201C2B]">
            Measuring Success
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#201C2B]/72 leading-relaxed">
            Usability testing directly informed TapWise&apos;s continuous
            text-size slider and clearer visual hierarchy. These proposed
            measures define how product effectiveness and launch adoption would
            be evaluated across ongoing testing and rollout.
          </p>
        </div>

        <div className="mt-8 pt-7 border-t border-[#201C2B]/12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {EVALUATION_MEASURES.map((measure, idx) => (
            <div key={measure.label}>
              <p className="text-[11px] font-semibold text-[#901F3B] tabular-nums">
                0{idx + 1}
              </p>
              <h3 className="mt-1 font-editorial font-semibold text-base text-[#201C2B]">
                {measure.label}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-[#201C2B]/70 leading-relaxed">
                {measure.detail}
              </p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Fullscreen High-Resolution Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 bg-[#201C2B]/95 text-[#F7F2E8] p-4 sm:p-8 flex flex-col justify-between"
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.title}
          >
            <div className="max-w-[1280px] w-full mx-auto flex items-center justify-between gap-4">
              <div>
                <p className="font-editorial font-semibold text-base sm:text-lg">
                  {lightbox.title}
                </p>
                {lightbox.caption && (
                  <p className="text-xs text-[#F7F2E8]/68 mt-0.5 max-w-[70ch]">
                    {lightbox.caption}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="w-10 h-10 border border-[#F7F2E8]/25 hover:bg-[#901F3B] hover:border-[#901F3B] flex items-center justify-center transition-colors shrink-0"
                aria-label="Close image preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="flex-1 min-h-0 flex items-center justify-center py-5"
            >
              <ResilientImage
                src={lightbox.src}
                alt={lightbox.alt}
                className="max-h-full max-w-full object-contain"
              />
            </div>

            <p className="text-center text-[11px] text-[#F7F2E8]/45">
              Press Esc or click outside to close
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
