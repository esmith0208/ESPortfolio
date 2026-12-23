import { useEffect, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform
} from 'motion/react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X
} from 'lucide-react';
import type {
  CaseStudyAsset,
  CaseStudyChapter,
  CaseStudyData,
  CopyCard
} from '../data/caseStudiesData';
import { ResilientImage } from './ResilientImage';
import { assetUrl } from '../utils/assetUrl';
import {
  CutoutMockup,
  PhoneMockup,
  WalkthroughPhoneMockup,
  ReelPhoneMockup,
  InstagramPhoneMockup,
  LaptopMockup,
  PrintSheetMockup
} from './MockupFrames';

function ZoomFigure({
  asset,
  aspect,
  fit = 'cover',
  onZoom,
  showCaption = true
}: {
  asset: CaseStudyAsset;
  aspect?: string;
  fit?: 'cover' | 'contain';
  surface?: string;
  onZoom: (asset: CaseStudyAsset) => void;
  showCaption?: boolean;
}) {
  if (asset.mediaType === 'video') {
    return (
      <ReelPhoneMockup
        asset={asset}
        poster={asset.poster}
        embeddedPhone={asset.embeddedPhone}
        showCaption={showCaption}
      />
    );
  }

  const presentation = asset.presentation ?? 'default';

  if (presentation === 'cutout') {
    return (
      <CutoutMockup
        asset={asset}
        aspect={aspect ?? asset.aspect ?? 'aspect-[4/4.2]'}
        onZoom={onZoom}
        showCaption={showCaption}
      />
    );
  }

  if (presentation === 'phone') {
    return (
      <PhoneMockup
        asset={asset}
        screenBg={asset.screenBg ?? 'bg-[#FFFFFF]'}
        fit={fit ?? asset.fit ?? 'contain'}
        showNotch={asset.showNotch ?? true}
        onZoom={onZoom}
        showCaption={showCaption}
      />
    );
  }

  if (presentation === 'instagram') {
    return (
      <InstagramPhoneMockup
        asset={asset}
        handle={asset.instagramHandle}
        onZoom={onZoom}
        showCaption={showCaption}
      />
    );
  }

  if (presentation === 'laptop') {
    return (
      <LaptopMockup
        asset={asset}
        screenBg={asset.screenBg ?? 'bg-[#FFFFFF]'}
        fit={fit ?? asset.fit ?? 'contain'}
        onZoom={onZoom}
        showCaption={showCaption}
      />
    );
  }

  if (presentation === 'print') {
    return (
      <PrintSheetMockup
        asset={asset}
        aspect={aspect ?? asset.aspect ?? 'aspect-[4/5]'}
        onZoom={onZoom}
        showCaption={showCaption}
      />
    );
  }

  const resolvedAspect = aspect ?? asset.aspect ?? 'aspect-[16/10]';
  const resolvedFit = fit ?? asset.fit ?? 'cover';

  return (
    <figure className="group">
      <button
        type="button"
        onClick={() => onZoom(asset)}
        className={`relative block w-full overflow-hidden text-left shadow-[0_18px_36px_-16px_rgba(32,28,43,0.22)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#901F3B] ${resolvedAspect}`}
      >
        <ResilientImage
          src={asset.src}
          alt={asset.alt}
          className={`w-full h-full ${
            resolvedFit === 'contain' ? 'object-contain' : 'object-cover'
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
          <strong className="font-semibold text-[#201C2B]">
            {asset.title}
          </strong>
        </figcaption>
      )}
    </figure>
  );
}

/**
 * Large Interactive Mockup Carousel with ONE persistent concise text block.
 * Mockup takes the visual lead; text stays brief and steady across slides.
 */
export function InteractiveMockupCarousel({
  slides,
  variant = 'instagram',
  handle = 'brand.official',
  eyebrow,
  heading,
  summary,
  copyCards,
  aspect,
  actionLink,
  onZoom
}: {
  slides: CaseStudyAsset[];
  variant?: 'instagram' | 'phone' | 'showcase' | 'print';
  handle?: string;
  eyebrow: string;
  heading: string;
  summary: string;
  copyCards?: CopyCard[];
  aspect?: string;
  actionLink?: { label: string; href: string };
  onZoom: (asset: CaseStudyAsset) => void;
}) {
  const [index, setIndex] = useState(0);
  const active = slides[index] ?? slides[0];

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  const isPhoneStyle = variant === 'instagram' || variant === 'phone';
  const stageColClass = isPhoneStyle ? 'lg:col-span-7' : 'lg:col-span-8';
  const copyColClass = isPhoneStyle ? 'lg:col-span-5' : 'lg:col-span-4';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
      {/* Large Visual Mockup Stage */}
      <div className={`${stageColClass} flex flex-col items-center`}>
        {variant === 'instagram' && (
          <div className="relative w-full flex items-center justify-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="hidden sm:flex w-10 h-10 shrink-0 rounded-full border border-[#201C2B]/18 hover:bg-[#201C2B] hover:border-[#201C2B] hover:text-[#F7F2E8] text-[#201C2B] items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="w-full max-w-[390px] rounded-[42px] bg-[#16151A] p-[11px] shadow-[0_30px_60px_-16px_rgba(32,28,43,0.42)] ring-1 ring-white/10">
              <div className="overflow-hidden rounded-[31px] bg-[#FFFFFF] text-[#201C2B]">
                <div className="pt-3 pb-2 px-5 flex items-center justify-between text-[10px] font-semibold text-[#201C2B]/75">
                  <span>9:41</span>
                  <span className="w-[68px] h-[16px] rounded-full bg-[#111015]" />
                  <span>5G</span>
                </div>

                <div className="px-4 py-2.5 border-y border-[#201C2B]/8 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-[#201C2B] text-[#F7F2E8] text-[10px] font-semibold flex items-center justify-center">
                      {handle[0].toUpperCase()}
                    </span>
                    <span className="text-[11px] font-semibold text-[#201C2B]">
                      {handle}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#201C2B]/50 tabular-nums">
                    {index + 1}/{slides.length}
                  </span>
                </div>

                <div
                  className={`relative w-full bg-[#F7F2E8] overflow-hidden ${
                    aspect ?? 'aspect-[4/4.35]'
                  }`}
                >
                  <AnimatePresence mode="wait">
                    <motion.button
                      key={active.src}
                      type="button"
                      onClick={() => onZoom(active)}
                      initial={{ opacity: 0.45, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0.45, x: -16 }}
                      transition={{ duration: 0.18 }}
                      className="group block w-full h-full focus:outline-none"
                    >
                      <ResilientImage
                        src={active.src}
                        alt={active.alt}
                        className={`w-full h-full ${
                          active.fit === 'contain'
                            ? 'object-contain'
                            : 'object-cover'
                        }`}
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-3 right-3 w-8 h-8 bg-[#201C2B]/85 text-[#F7F2E8] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </span>
                    </motion.button>
                  </AnimatePresence>

                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous slide"
                    className="sm:hidden absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#201C2B]/80 text-[#F7F2E8] flex items-center justify-center"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next slide"
                    className="sm:hidden absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#201C2B]/80 text-[#F7F2E8] flex items-center justify-center"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="py-3 px-4 flex items-center justify-center gap-1.5 border-t border-[#201C2B]/8">
                  {slides.map((s, idx) => (
                    <button
                      key={s.src}
                      type="button"
                      onClick={() => setIndex(idx)}
                      aria-label={`View slide ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === index
                          ? 'w-5 bg-[#901F3B]'
                          : 'w-1.5 bg-[#201C2B]/25 hover:bg-[#201C2B]/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="hidden sm:flex w-10 h-10 shrink-0 rounded-full border border-[#201C2B]/18 hover:bg-[#201C2B] hover:border-[#201C2B] hover:text-[#F7F2E8] text-[#201C2B] items-center justify-center transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {variant === 'phone' && (
          <div className="relative w-full flex flex-col items-center">
            <div className="w-full flex items-center justify-center gap-3 sm:gap-6">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous screen"
                className="w-10 h-10 shrink-0 rounded-full border border-[#201C2B]/18 hover:bg-[#201C2B] hover:border-[#201C2B] hover:text-[#F7F2E8] text-[#201C2B] flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="w-full max-w-[355px]">
                <AnimatePresence mode="wait">
                  <motion.button
                    key={active.src}
                    type="button"
                    onClick={() => onZoom(active)}
                    initial={{ opacity: 0.4, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0.4, x: -16 }}
                    transition={{ duration: 0.18 }}
                    className="group relative block w-full focus:outline-none"
                  >
                    {active.presentation === 'cutout' ? (
                      <div className="relative w-full aspect-[9/16.8] flex items-center justify-center">
                        <ResilientImage
                          src={active.src}
                          alt={active.alt}
                          className="w-full h-full max-h-[580px] object-contain drop-shadow-[0_26px_42px_rgba(32,28,43,0.22)]"
                        />
                      </div>
                    ) : (
                      <div className="rounded-[40px] bg-[#16151A] p-[10px] shadow-[0_28px_56px_-16px_rgba(32,28,43,0.42)] ring-1 ring-white/10">
                        <div
                          className={`relative overflow-hidden rounded-[30px] flex items-center justify-center ${
                            active.screenBg ?? 'bg-[#F6F4EE]'
                          } ${aspect ?? 'aspect-[9/19]'}`}
                        >
                          {active.showNotch !== false && (
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute top-2.5 left-1/2 -translate-x-1/2 z-10 w-[64px] h-[16px] rounded-full bg-[#111015]"
                            />
                          )}
                          <ResilientImage
                            src={active.src}
                            alt={active.alt}
                            className={`w-full h-full ${
                              active.fit === 'cover'
                                ? 'object-cover object-center'
                                : 'object-contain object-center'
                            }`}
                          />
                        </div>
                      </div>
                    )}
                    <span
                      aria-hidden="true"
                      className="absolute top-3 right-3 w-8 h-8 bg-[#201C2B]/85 text-[#F7F2E8] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </motion.button>
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={next}
                aria-label="Next screen"
                className="w-10 h-10 shrink-0 rounded-full border border-[#201C2B]/18 hover:bg-[#201C2B] hover:border-[#201C2B] hover:text-[#F7F2E8] text-[#201C2B] flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 flex items-center justify-center gap-2">
              {slides.map((s, idx) => (
                <button
                  key={s.src}
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={`View screen ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === index
                      ? 'w-6 bg-[#901F3B]'
                      : 'w-1.5 bg-[#201C2B]/25 hover:bg-[#201C2B]/50'
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        {(variant === 'showcase' || variant === 'print') && (
          <div className="w-full">
            <div className="relative group">
              <AnimatePresence mode="wait">
                <motion.button
                  key={active.src}
                  type="button"
                  onClick={() => onZoom(active)}
                  initial={{ opacity: 0.45, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0.45, x: -16 }}
                  transition={{ duration: 0.18 }}
                  className={`relative block w-full overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#901F3B] ${
                    variant === 'print'
                      ? `bg-[#FFFFFF] shadow-[0_24px_48px_-16px_rgba(32,28,43,0.24)] ring-1 ring-[#201C2B]/10 ${
                          aspect ?? 'aspect-[16/10.5]'
                        }`
                      : active.presentation === 'cutout'
                        ? 'flex items-center justify-center min-h-[340px] sm:min-h-[480px] py-3'
                        : active.fit === 'contain'
                          ? 'flex items-center justify-center min-h-[340px] sm:min-h-[480px]'
                          : `shadow-[0_24px_48px_-16px_rgba(32,28,43,0.24)] ${
                              aspect ?? 'aspect-[16/10.5]'
                            }`
                  }`}
                >
                  <ResilientImage
                    src={active.src}
                    alt={active.alt}
                    className={
                      variant === 'print'
                        ? 'w-full h-full object-contain'
                        : active.presentation === 'cutout'
                          ? 'max-h-[560px] max-w-full w-auto h-auto object-contain drop-shadow-[0_24px_34px_rgba(32,28,43,0.18)]'
                          : active.fit === 'contain'
                            ? 'max-h-[580px] max-w-full w-auto h-auto object-contain shadow-[0_22px_44px_-14px_rgba(32,28,43,0.24)]'
                            : 'w-full h-full object-cover'
                    }
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 w-8 h-8 bg-[#201C2B]/85 text-[#F7F2E8] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </motion.button>
              </AnimatePresence>

              <button
                type="button"
                onClick={prev}
                aria-label="Previous item"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#201C2B]/82 hover:bg-[#901F3B] text-[#F7F2E8] flex items-center justify-center transition-colors shadow-md"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next item"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#201C2B]/82 hover:bg-[#901F3B] text-[#F7F2E8] flex items-center justify-center transition-colors shadow-md"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-3.5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-1.5">
                {slides.map((s, idx) => (
                  <button
                    key={s.src}
                    type="button"
                    onClick={() => setIndex(idx)}
                    aria-label={`View item ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === index
                        ? 'w-6 bg-[#901F3B]'
                        : 'w-1.5 bg-[#201C2B]/25 hover:bg-[#201C2B]/50'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-[#201C2B]/55 tabular-nums">
                {index + 1} / {slides.length}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* ONE Persistent Ultra-Concise Text Column */}
      <div className={`${copyColClass} space-y-5`}>
        <div>
          <p className="text-xs font-semibold text-[#901F3B]">{eyebrow}</p>
          <h2 className="mt-2 font-editorial font-semibold text-2xl sm:text-3xl tracking-[-0.025em] text-[#201C2B] leading-[1.1]">
            {heading}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#201C2B]/74 leading-relaxed">
            {summary}
          </p>
        </div>

        {copyCards && copyCards.length > 0 && (
          <div className="space-y-3 border-t border-[#201C2B]/14 pt-4">
            {copyCards.map((card) => (
              <div key={card.title} className="space-y-1">
                <p className="text-xs font-semibold text-[#901F3B]">
                  {card.format}
                </p>
                <p className="text-sm text-[#201C2B]/82 leading-relaxed">
                  {card.caption}
                </p>
                <p className="text-xs font-semibold text-[#901F3B]/85">
                  {card.hashtags}
                </p>
              </div>
            ))}
          </div>
        )}

        <div className="pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#201C2B]/12">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              className="inline-flex items-center gap-1 px-3 py-1.5 border border-[#201C2B]/20 hover:bg-[#201C2B] hover:border-[#201C2B] hover:text-[#F7F2E8] text-xs font-semibold text-[#201C2B] transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              Prev
            </button>
            <button
              type="button"
              onClick={next}
              className="inline-flex items-center gap-1 px-3 py-1.5 border border-[#201C2B]/20 hover:bg-[#201C2B] hover:border-[#201C2B] hover:text-[#F7F2E8] text-xs font-semibold text-[#201C2B] transition-colors"
            >
              Next
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
            <span className="ml-1 text-xs text-[#201C2B]/55 tabular-nums">
              {index + 1} / {slides.length}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onZoom(active)}
              className="text-xs font-semibold text-[#201C2B]/70 hover:text-[#901F3B] transition-colors"
            >
              Zoom
            </button>
            {actionLink && (
              <a
                href={assetUrl(actionLink.href)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 text-xs font-semibold text-[#901F3B] hover:text-[#201C2B] transition-colors"
              >
                {actionLink.label}
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ChapterSection({
  studyId,
  chapter,
  onZoom
}: {
  studyId: string;
  chapter: CaseStudyChapter;
  onZoom: (asset: CaseStudyAsset) => void;
}) {
  const [activeTabId, setActiveTabId] = useState(
    chapter.tabs?.[0]?.id ?? ''
  );
  const activeTab =
    chapter.tabs?.find((t) => t.id === activeTabId) ?? chapter.tabs?.[0];

  const isCarouselLayout =
    chapter.layout === 'carousel-strip' ||
    chapter.layout === 'phone-carousel' ||
    chapter.layout === 'showcase-carousel' ||
    chapter.layout === 'print-carousel';
  const isSelfHeaderLayout =
    isCarouselLayout || chapter.layout === 'video-walkthrough';

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.28 }}
      className="w-full px-6 sm:px-10 lg:px-14 xl:px-16 py-12 md:py-16 border-b border-[#201C2B]/12"
    >
      {isCarouselLayout && chapter.assets && (
        <InteractiveMockupCarousel
          slides={chapter.assets}
          variant={
            chapter.layout === 'carousel-strip'
              ? 'instagram'
              : chapter.layout === 'phone-carousel'
                ? 'phone'
                : chapter.layout === 'print-carousel'
                  ? 'print'
                  : 'showcase'
          }
          handle={chapter.assets[0]?.instagramHandle ?? 'brand.official'}
          eyebrow={chapter.eyebrow}
          heading={chapter.heading}
          summary={chapter.summary}
          copyCards={chapter.copyCards}
          aspect={chapter.carouselAspect}
          actionLink={chapter.actionLink}
          onZoom={onZoom}
        />
      )}

      {chapter.layout === 'video-walkthrough' && chapter.assets?.[0] && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex justify-center">
            <WalkthroughPhoneMockup
              src={chapter.assets[0].src}
              alt={chapter.assets[0].alt}
              cropEmbeddedFrame={Boolean(chapter.assets[0].embeddedPhone)}
              maxWidthClass="max-w-[344px]"
            />
          </div>

          <div className="lg:col-span-6 space-y-5 max-w-[50ch]">
            <div>
              <p className="text-xs font-semibold text-[#901F3B]">
                {chapter.eyebrow}
              </p>
              <h2 className="mt-2 font-editorial font-semibold text-2xl sm:text-3xl tracking-[-0.025em] text-[#201C2B] leading-[1.1]">
                {chapter.heading}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#201C2B]/74 leading-relaxed">
                {chapter.summary}
              </p>
            </div>

            {chapter.copyCards && chapter.copyCards.length > 0 && (
              <div className="space-y-3 border-t border-[#201C2B]/14 pt-4">
                {chapter.copyCards.map((card) => (
                  <div key={card.title} className="space-y-1">
                    <p className="text-xs font-semibold text-[#901F3B]">
                      {card.format}
                    </p>
                    <p className="text-sm text-[#201C2B]/82 leading-relaxed">
                      {card.caption}
                    </p>
                    <p className="text-xs font-semibold text-[#901F3B]/85">
                      {card.hashtags}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {chapter.actionLink && (
              <div className="pt-2">
                <a
                  href={assetUrl(chapter.actionLink.href)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 px-5 py-2.5 bg-[#201C2B] hover:bg-[#901F3B] text-[#F7F2E8] text-xs font-semibold tracking-wide transition-colors whitespace-nowrap"
                >
                  {chapter.actionLink.label}
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {!isSelfHeaderLayout && (
        <div
          className={
            chapter.layout === 'tabbed' || chapter.actionLink
              ? 'flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8'
              : 'max-w-[58ch] mb-8'
          }
        >
          <div className="max-w-[56ch]">
            <p className="text-xs font-semibold text-[#901F3B]">
              {chapter.eyebrow}
            </p>
            <h2 className="mt-1.5 font-editorial font-semibold text-2xl sm:text-3xl tracking-[-0.025em] text-[#201C2B]">
              {chapter.heading}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#201C2B]/72 leading-relaxed">
              {chapter.summary}
            </p>
          </div>

          {chapter.actionLink && chapter.layout !== 'tabbed' && (
            <a
              href={assetUrl(chapter.actionLink.href)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-5 py-2.5 bg-[#201C2B] hover:bg-[#901F3B] text-[#F7F2E8] text-xs font-semibold tracking-wide transition-colors shrink-0 self-start lg:self-end whitespace-nowrap"
            >
              {chapter.actionLink.label}
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          )}

          {chapter.layout === 'tabbed' && chapter.tabs && (
            <div className="flex flex-wrap items-center gap-6 border-b border-[#201C2B]/14 self-start">
              {chapter.tabs.map((tab) => {
                const active = tab.id === activeTab?.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTabId(tab.id)}
                    className={`relative pb-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? 'text-[#201C2B]'
                        : 'text-[#201C2B]/50 hover:text-[#201C2B]'
                    }`}
                  >
                    {tab.label}
                    {active && (
                      <motion.span
                        layoutId={`tabLine-${studyId}-${chapter.index}`}
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 30
                        }}
                        className="absolute left-0 right-0 -bottom-px h-[2px] bg-[#901F3B]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {chapter.layout === 'two-up' && chapter.assets && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 items-start">
          {chapter.assets.map((asset) => (
            <motion.div
              key={asset.src}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
            >
              <ZoomFigure
                asset={asset}
                aspect={asset.aspect}
                fit={asset.fit}
                onZoom={onZoom}
              />
            </motion.div>
          ))}
        </div>
      )}

      {chapter.layout === 'three-up' && chapter.assets && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 items-start">
          {chapter.assets.map((asset) => (
            <motion.div
              key={asset.src}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
            >
              <ZoomFigure
                asset={asset}
                aspect={asset.aspect}
                fit={asset.fit}
                onZoom={onZoom}
              />
            </motion.div>
          ))}
        </div>
      )}

      {chapter.layout === 'feature-split' && chapter.assets && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {chapter.assets[0] && (
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="lg:col-span-6"
            >
              <ZoomFigure
                asset={chapter.assets[0]}
                aspect={chapter.assets[0].aspect}
                fit={chapter.assets[0].fit}
                onZoom={onZoom}
              />
            </motion.div>
          )}
          {chapter.assets[1] && (
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="lg:col-span-6"
            >
              <ZoomFigure
                asset={chapter.assets[1]}
                aspect={chapter.assets[1].aspect}
                fit={chapter.assets[1].fit}
                onZoom={onZoom}
              />
            </motion.div>
          )}
        </div>
      )}

      {chapter.layout === 'tabbed' && activeTab && (
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className={
              activeTab.columns === 1
                ? 'space-y-6'
                : activeTab.columns === 2
                  ? 'grid grid-cols-1 md:grid-cols-2 gap-7 items-start'
                  : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 items-start'
            }
          >
            {activeTab.assets.map((asset) => (
              <ZoomFigure
                key={asset.src}
                asset={asset}
                aspect={asset.aspect}
                fit={asset.fit}
                onZoom={onZoom}
                showCaption={false}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      )}

      {chapter.layout === 'single-feature' && chapter.assets && chapter.assets[0] && (
        <div className="w-full">
          <ZoomFigure
            asset={chapter.assets[0]}
            aspect={chapter.assets[0].aspect ?? 'aspect-[16/9.5]'}
            fit={chapter.assets[0].fit ?? 'contain'}
            onZoom={onZoom}
            showCaption={false}
          />
        </div>
      )}

      {chapter.layout === 'phone-grid' && chapter.assets && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
          {chapter.assets.map((asset) => (
            <div key={asset.src} className="w-full">
              <ZoomFigure
                asset={asset}
                fit={asset.fit ?? 'contain'}
                onZoom={onZoom}
                showCaption
              />
            </div>
          ))}
        </div>
      )}

      {chapter.layout === 'prototype-showcase' && chapter.assets && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {chapter.assets[0] && (
            <div className="lg:col-span-5 flex flex-col items-center">
              <ZoomFigure
                asset={chapter.assets[0]}
                onZoom={onZoom}
                showCaption
              />
            </div>
          )}

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
            {chapter.assets.slice(1).map((asset) => (
              <div key={asset.src} className="w-full">
                <ZoomFigure
                  asset={asset}
                  fit={asset.fit ?? 'contain'}
                  onZoom={onZoom}
                  showCaption
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {chapter.layout === 'reels-row' && chapter.assets && (
        <div
          className={`grid grid-cols-1 gap-8 items-start justify-items-center ${
            chapter.assets.length === 2
              ? 'sm:grid-cols-2 max-w-[780px] mx-auto'
              : 'sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {chapter.assets.map((asset) => (
            <div key={asset.src} className="w-full">
              <ZoomFigure
                asset={asset}
                aspect={asset.aspect}
                fit={asset.fit}
                onZoom={onZoom}
                showCaption
              />
            </div>
          ))}
        </div>
      )}

      {chapter.layout === 'copy-showcase' &&
        chapter.assets &&
        chapter.assets.length > 0 &&
        chapter.copyCards && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div
              className={
                chapter.assets.length > 1
                  ? 'lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 items-start'
                  : 'lg:col-span-6 flex justify-center'
              }
            >
              {chapter.assets.map((asset) => (
                <div
                  key={asset.src}
                  className={
                    chapter.assets!.length === 1 ? 'w-full max-w-[390px]' : 'w-full'
                  }
                >
                  <ZoomFigure
                    asset={asset}
                    aspect={asset.aspect}
                    fit={asset.fit}
                    onZoom={onZoom}
                    showCaption={chapter.assets!.length > 1}
                  />
                </div>
              ))}
            </div>

            <div
              className={
                chapter.assets.length > 1
                  ? 'lg:col-span-5 space-y-5'
                  : 'lg:col-span-6 space-y-5 max-w-[50ch]'
              }
            >
              {chapter.copyCards.map((card) => (
                <div
                  key={card.title}
                  className="border-t border-[#201C2B]/15 pt-4"
                >
                  <p className="text-xs font-semibold text-[#901F3B]">
                    {card.format} · {card.title}
                  </p>
                  <p className="mt-2 text-sm sm:text-base text-[#201C2B]/84 leading-relaxed">
                    {card.caption}
                  </p>
                  <p className="mt-2 text-xs font-semibold text-[#901F3B]/90">
                    {card.hashtags}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
    </motion.section>
  );
}

export function EditorialCaseStudy({ study }: { study: CaseStudyData }) {
  const heroFrameRef = useRef<HTMLDivElement>(null);
  const [lightbox, setLightbox] = useState<CaseStudyAsset | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroFrameRef,
    offset: ['start end', 'center center']
  });
  const heroScale = useTransform(scrollYProgress, [0, 1], [0.97, 1]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  return (
    <>
      {/* Header with Faded-Out Matching Cover Backdrop */}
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
            src={study.headerCollage}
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
            {study.index} · {study.category} · {study.term}
          </p>

          <h1 className="mt-2.5 font-editorial font-semibold text-[clamp(2.5rem,5.8vw,4.6rem)] leading-[0.98] tracking-[-0.035em] text-[#201C2B]">
            {study.title}
          </h1>

          <p className="mt-3 text-base sm:text-lg text-[#201C2B]/78 max-w-[58ch] leading-relaxed">
            {study.subtitle}
          </p>

          {/* Clean 4-Column Metadata Strip */}
          <div className="mt-7 pt-5 border-t border-[#201C2B]/14 grid grid-cols-2 sm:grid-cols-4 gap-5 text-xs">
            <div>
              <p className="text-[#201C2B]/55 font-medium">Role</p>
              <p className="mt-1 font-semibold text-[#201C2B]">
                {study.metadata.role}
              </p>
            </div>
            <div>
              <p className="text-[#201C2B]/55 font-medium">Timeline</p>
              <p className="mt-1 font-semibold text-[#201C2B]">
                {study.metadata.timeline}
              </p>
            </div>
            <div>
              <p className="text-[#201C2B]/55 font-medium">Deliverables</p>
              <p className="mt-1 font-semibold text-[#201C2B]">
                {study.metadata.deliverables}
              </p>
            </div>
            <div>
              <p className="text-[#201C2B]/55 font-medium">Tools</p>
              <p className="mt-1 font-semibold text-[#201C2B]">
                {study.metadata.tools}
              </p>
            </div>
          </div>
        </motion.header>
      </div>

      {/* Optional Large Unique Hero Visual */}
      {study.hero && (
        <div ref={heroFrameRef} className="w-full px-6 sm:px-10 lg:px-14 xl:px-16">
          <motion.div style={{ scale: heroScale }}>
            <ZoomFigure
              asset={study.hero}
              aspect={study.hero.aspect}
              fit={study.hero.fit}
              onZoom={setLightbox}
              showCaption={false}
            />
          </motion.div>
        </div>
      )}

      {/* Agency 4-Part Strategic Foundation (Overview · Challenge · Insights · Approach) + Process Strip */}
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
              {study.overview}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#901F3B]">
              Business Challenge
            </p>
            <p className="mt-2 text-sm sm:text-[15px] text-[#201C2B]/82 leading-relaxed">
              {study.challenge}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#901F3B]">
              Audience Insights
            </p>
            <p className="mt-2 text-sm sm:text-[15px] text-[#201C2B]/82 leading-relaxed">
              {study.audienceInsights}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#901F3B]">
              Strategic Approach
            </p>
            <p className="mt-2 text-sm sm:text-[15px] text-[#201C2B]/82 leading-relaxed">
              {study.strategicApproach}
            </p>
          </div>
        </div>

        {/* Short 5-Step Process Strip */}
        <ol className="mt-9 pt-6 border-t border-[#201C2B]/12 grid grid-cols-2 sm:grid-cols-5 gap-5">
          {study.process.map((step) => (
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

      {/* Big Visual Chapters (Creative Development → Final Deliverables) */}
      {study.chapters.map((chapter) => (
        <ChapterSection
          key={`${study.id}-${chapter.index}`}
          studyId={study.id}
          chapter={chapter}
          onZoom={setLightbox}
        />
      ))}

      {/* Part 7: Measuring Success / Strategic Impact */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.28 }}
        className="w-full px-6 sm:px-10 lg:px-14 xl:px-16 py-12 md:py-16"
      >
        <div className="max-w-[60ch]">
          <p className="text-xs font-semibold text-[#901F3B]">
            Evaluation Framework
          </p>
          <h2 className="mt-1.5 font-editorial font-semibold text-2xl sm:text-3xl tracking-[-0.025em] text-[#201C2B]">
            {study.evaluation.title}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#201C2B]/72 leading-relaxed">
            {study.evaluation.context}
          </p>
        </div>

        <div
          className={`mt-8 pt-7 border-t border-[#201C2B]/12 grid grid-cols-1 sm:grid-cols-2 gap-8 ${
            study.evaluation.measures.length >= 4
              ? 'lg:grid-cols-4'
              : 'lg:grid-cols-3'
          }`}
        >
          {study.evaluation.measures.map((measure, idx) => (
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

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 bg-[#201C2B]/90 p-4 sm:p-8 flex items-center justify-center"
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-[1120px] w-full bg-[#F7F2E8] border border-[#201C2B]/20 p-4 sm:p-6"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#201C2B]/12">
                <div>
                  <h3 className="font-editorial font-semibold text-lg text-[#201C2B]">
                    {lightbox.title}
                  </h3>
                  {lightbox.caption && (
                    <p className="mt-0.5 text-xs text-[#201C2B]/68">
                      {lightbox.caption}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  aria-label="Close preview"
                  className="p-2 text-[#201C2B]/65 hover:text-[#901F3B] transition-colors shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-4 bg-[#F7F2E8] max-h-[76vh] flex items-center justify-center overflow-hidden p-2">
                <ResilientImage
                  src={lightbox.src}
                  alt={lightbox.alt}
                  className="max-h-[74vh] w-auto object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
