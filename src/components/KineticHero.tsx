import { useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  useReducedMotion
} from 'motion/react';
import { ArrowDownRight, FileText } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

const ROTATING_PHRASES = [
  'stand out.',
  'connect.',
  'inspire.',
  'tell stories.',
  'make an impact.'
];

const SHOWCASE_IMAGES = [
  {
    id: 'tapwise',
    src: '/assets/portfolio/tapwise/cover_iphone_sunlit.png',
    alt: 'TapWise mobile app held in sunlit hands showing Screen Check interface'
  },
  {
    id: 'wine-about-it',
    src: '/assets/portfolio/home_canva/03_MAHJTU4DUdM_1254x1254.png',
    alt: 'Wine About It subscription packaging styled with wine and charcuterie'
  },
  {
    id: 'ever-after-by-eve',
    src: '/assets/portfolio/eae/extra_MAHEIPVZXM4_1800x1199.png',
    alt: 'Hands holding kraft wedding envelope sealed with Ever After by Eve dove sticker'
  }
];

interface KineticHeroProps {
  onExploreWork: () => void;
  onOpenResume: () => void;
}

export function KineticHero({ onExploreWork, onOpenResume }: KineticHeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [wordIdx, setWordIdx] = useState(0);

  // Smooth, intentional continuous loop with zero blank pauses and reduced-motion respect
  useEffect(() => {
    if (prefersReducedMotion) return;
    const intervalId = window.setInterval(() => {
      setWordIdx((prev) => (prev + 1) % ROTATING_PHRASES.length);
    }, 2200);
    return () => window.clearInterval(intervalId);
  }, [prefersReducedMotion]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 24]);
  const stageY = useTransform(scrollYProgress, [0, 1], [0, -18]);

  // Subtle depth parallax on pointer move (disabled under reduced motion)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 160, damping: 24 });
  const sy = useSpring(my, { stiffness: 160, damping: 24 });
  const primaryX = useTransform(sx, [-0.5, 0.5], [-5, 5]);
  const primaryY = useTransform(sy, [-0.5, 0.5], [-5, 5]);
  const secondaryX = useTransform(sx, [-0.5, 0.5], [8, -8]);
  const secondaryY = useTransform(sy, [-0.5, 0.5], [6, -6]);

  const handleStageMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      ref={heroRef}
      className="bg-[#F7F2E8] text-[#201C2B] pt-28 pb-14 md:pt-32 md:pb-20 overflow-hidden"
    >
      <div className="w-full px-6 sm:px-10 lg:px-14 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Left 6 Cols: Architectural Headline + Refined Rotating Accent Phrase */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: textY }}
            className="lg:col-span-6"
          >
            <h1 className="font-editorial font-semibold text-[clamp(2.55rem,5vw,5.1rem)] leading-[1.03] tracking-[-0.04em] text-[#201C2B]">
              <span className="block">Crafting marketing</span>
              <span className="block">and brands that</span>
              {/* Fixed-height, zero-layout-shift rotating slot */}
              <span
                aria-live="polite"
                className="relative block h-[1.18em] overflow-hidden text-[#901F3B] select-none"
              >
                {prefersReducedMotion ? (
                  <span className="block">{ROTATING_PHRASES[0]}</span>
                ) : (
                  <AnimatePresence initial={false} mode="popLayout">
                    <motion.span
                      key={ROTATING_PHRASES[wordIdx]}
                      initial={{ y: '85%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      exit={{ y: '-85%', opacity: 0 }}
                      transition={{
                        duration: 0.3,
                        ease: [0.22, 1, 0.36, 1]
                      }}
                      className="block whitespace-nowrap"
                    >
                      {ROTATING_PHRASES[wordIdx]}
                    </motion.span>
                  </AnimatePresence>
                )}
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#201C2B]/74 max-w-[48ch]">
              Brand designer and digital marketer combining audience insights,
              strategic thinking, and visual storytelling to create meaningful
              brand identities, campaigns, and digital experiences.
            </p>

            {/* Two Understated Primary Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onExploreWork}
                className="group inline-flex items-center gap-2 px-5 py-2.5 bg-[#201C2B] hover:bg-[#901F3B] text-[#F7F2E8] text-xs font-semibold tracking-wide transition-colors whitespace-nowrap"
              >
                Explore My Work
                <ArrowDownRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#201C2B]/25 hover:border-[#901F3B] text-[#201C2B] hover:text-[#901F3B] text-xs font-semibold tracking-wide transition-colors whitespace-nowrap"
              >
                <FileText className="w-3.5 h-3.5" />
                View Résumé
              </button>
            </div>
          </motion.div>

          {/* Right 6 Cols: Pure Non-Clickable Editorial Photography Collage */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: stageY }}
            onMouseLeave={() => {
              mx.set(0);
              my.set(0);
            }}
            className="lg:col-span-6"
          >
            <div
              ref={stageRef}
              onMouseMove={handleStageMove}
              className="relative w-full max-w-[700px] mx-auto lg:ml-auto lg:mr-0"
            >
              <div className="grid grid-cols-12 gap-3.5 sm:gap-4 items-end">
                {/* Left Column Stack */}
                <motion.div
                  style={
                    prefersReducedMotion
                      ? undefined
                      : { x: secondaryX, y: secondaryY }
                  }
                  className="col-span-5 flex flex-col gap-3.5 sm:gap-4"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.06 }}
                    className="relative aspect-[4/3.1] w-full overflow-hidden shadow-[0_20px_40px_-16px_rgba(32,28,43,0.26)]"
                  >
                    <ResilientImage
                      src={SHOWCASE_IMAGES[2].src}
                      alt={SHOWCASE_IMAGES[2].alt}
                      loading="eager"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.12 }}
                    className="relative aspect-[1/1.05] w-full overflow-hidden shadow-[0_20px_40px_-16px_rgba(32,28,43,0.26)]"
                  >
                    <ResilientImage
                      src={SHOWCASE_IMAGES[1].src}
                      alt={SHOWCASE_IMAGES[1].alt}
                      loading="eager"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </motion.div>

                {/* Right Column Anchor */}
                <motion.div
                  style={
                    prefersReducedMotion
                      ? undefined
                      : { x: primaryX, y: primaryY }
                  }
                  className="col-span-7"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    className="relative aspect-[4/4.85] w-full overflow-hidden shadow-[0_26px_52px_-16px_rgba(32,28,43,0.3)]"
                  >
                    <ResilientImage
                      src={SHOWCASE_IMAGES[0].src}
                      alt={SHOWCASE_IMAGES[0].alt}
                      loading="eager"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
