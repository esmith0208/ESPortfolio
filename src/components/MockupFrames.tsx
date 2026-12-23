import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Maximize2, Play } from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import { assetUrl } from '../utils/assetUrl';

export interface MockupAsset {
  src: string;
  alt: string;
  title: string;
  caption: string;
}

/**
 * Floating transparent-background product/device cutout with a consistent
 * natural drop shadow directly on the site canvas (no colored box behind it).
 */
export function CutoutMockup({
  asset,
  aspect = 'aspect-[4/4.2]',
  maxHeight = 'max-h-[540px]',
  onZoom,
  showCaption = true
}: {
  asset: MockupAsset;
  aspect?: string;
  maxHeight?: string;
  onZoom?: (asset: MockupAsset) => void;
  showCaption?: boolean;
}) {
  const inner = (
    <div
      className={`relative w-full flex items-center justify-center py-3 sm:py-5 ${aspect}`}
    >
      <ResilientImage
        src={asset.src}
        alt={asset.alt}
        className={`w-full h-full ${maxHeight} object-contain drop-shadow-[0_22px_32px_rgba(32,28,43,0.18)] transition-transform duration-500 ease-out group-hover:-translate-y-1`}
      />

      {onZoom && (
        <span
          aria-hidden="true"
          className="absolute top-2 right-2 w-8 h-8 bg-[#201C2B] text-[#F7F2E8] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </span>
      )}
    </div>
  );

  return (
    <figure className="group">
      {onZoom ? (
        <button
          type="button"
          onClick={() => onZoom(asset)}
          className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#901F3B]"
        >
          {inner}
        </button>
      ) : (
        inner
      )}

      {showCaption && (
        <figcaption className="mt-3 text-xs text-[#201C2B]/65 leading-relaxed">
          <strong className="font-semibold text-[#201C2B]">
            {asset.title}
          </strong>
          {' — '}
          {asset.caption}
        </figcaption>
      )}
    </figure>
  );
}

/**
 * Floating matte-obsidian iPhone mockup sitting directly on the page canvas
 * with zero rectangular backdrop box behind it.
 * All phones share the exact same device geometry.
 * - fit="scroll": fills 100% phone width inside the fixed phone height with smooth vertical scroll for tall screens.
 * - fit="fill": fills the screen below the top Dynamic Island bar flush edge-to-edge.
 * - fit="contain": fits inside an exact 9:19.5 screen.
 * - fit="cover": fills an exact 9:19.5 screen edge-to-edge.
 */
export function PhoneMockup({
  asset,
  children,
  screenBg = 'bg-[#FFFFFF]',
  fit = 'contain',
  screenAspect = 'aspect-[9/19.5]',
  showNotch = true,
  onZoom,
  showCaption = true,
  compact = false
}: {
  asset?: MockupAsset;
  children?: ReactNode;
  backdrop?: string;
  screenBg?: string;
  fit?: 'cover' | 'contain' | 'fill' | 'scroll';
  screenAspect?: string;
  showNotch?: boolean;
  onZoom?: (asset: MockupAsset) => void;
  showCaption?: boolean;
  compact?: boolean;
}) {
  const isStacked = fit === 'fill' || fit === 'scroll';

  const frameContent = (
    <div
      className={`relative w-full flex items-center justify-center ${
        compact ? 'py-2' : 'py-3 sm:py-4'
      }`}
    >
      {/* Floating Matte Obsidian iPhone Shell */}
      <div
        className={`relative w-full ${
          compact ? 'max-w-[244px]' : 'max-w-[276px]'
        } rounded-[36px] bg-[#16151A] p-[9px] shadow-[0_24px_48px_-14px_rgba(32,28,43,0.36)] ring-1 ring-white/10 transition-transform duration-500 ease-out group-hover:-translate-y-1`}
      >
        <span
          aria-hidden="true"
          className="absolute -left-[2.5px] top-[72px] w-[2.5px] h-7 bg-[#2A2832] rounded-l-sm"
        />
        <span
          aria-hidden="true"
          className="absolute -left-[2.5px] top-[110px] w-[2.5px] h-11 bg-[#2A2832] rounded-l-sm"
        />
        <span
          aria-hidden="true"
          className="absolute -right-[2.5px] top-[96px] w-[2.5px] h-14 bg-[#2A2832] rounded-r-sm"
        />

        <div
          className={`relative overflow-hidden rounded-[27px] ${screenAspect} ${screenBg} ${
            isStacked ? 'flex flex-col' : 'flex items-center justify-center'
          }`}
        >
          {showNotch && isStacked && (
            <div
              aria-hidden="true"
              className={`w-full pt-2.5 pb-1.5 flex items-center justify-center shrink-0 ${screenBg}`}
            >
              <span className="w-[64px] h-[15px] rounded-full bg-[#111015]" />
            </div>
          )}

          {showNotch && !isStacked && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 z-10 w-[64px] h-[15px] rounded-full bg-[#111015]"
            />
          )}

          {children ? (
            children
          ) : asset && fit === 'scroll' ? (
            <div className="flex-1 min-h-0 w-full overflow-y-auto overscroll-contain">
              <ResilientImage
                src={asset.src}
                alt={asset.alt}
                className="w-full h-auto block"
              />
            </div>
          ) : asset && fit === 'fill' ? (
            <div className="flex-1 min-h-0 w-full overflow-hidden">
              <ResilientImage
                src={asset.src}
                alt={asset.alt}
                className="w-full h-full object-cover object-bottom block"
              />
            </div>
          ) : (
            asset && (
              <ResilientImage
                src={asset.src}
                alt={asset.alt}
                className={`w-full h-full ${
                  fit === 'cover'
                    ? 'object-cover object-center'
                    : showNotch
                      ? 'object-contain object-center pt-6 pb-1.5 px-1'
                      : 'object-contain object-center'
                }`}
              />
            )
          )}
        </div>

        {asset &&
          onZoom &&
          (fit === 'scroll' ? (
            <button
              type="button"
              onClick={() => onZoom(asset)}
              aria-label={`Expand ${asset.title}`}
              className="absolute top-3 right-3 z-20 w-8 h-8 bg-[#201C2B] text-[#F7F2E8] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 focus:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#901F3B]"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          ) : (
            <span
              aria-hidden="true"
              className="absolute top-3 right-3 z-20 w-8 h-8 bg-[#201C2B] text-[#F7F2E8] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </span>
          ))}
      </div>
    </div>
  );

  return (
    <figure className="group">
      {asset && onZoom && fit !== 'scroll' ? (
        <button
          type="button"
          onClick={() => onZoom(asset)}
          className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#901F3B]"
        >
          {frameContent}
        </button>
      ) : (
        frameContent
      )}

      {showCaption && asset && (
        <figcaption className="mt-3 text-xs text-[#201C2B]/65 leading-relaxed text-center max-w-[34ch] mx-auto">
          <strong className="font-semibold text-[#201C2B]">
            {asset.title}
          </strong>
          {' — '}
          {asset.caption}
        </figcaption>
      )}
    </figure>
  );
}

/**
 * Large matte-obsidian iPhone shell playing a full mobile prototype walkthrough
 * video cleanly edge-to-edge inside the phone screen with zero extra bar below.
 */
export function WalkthroughPhoneMockup({
  src,
  alt,
  cropEmbeddedFrame = false,
  maxWidthClass = 'max-w-[336px]'
}: {
  src: string;
  alt: string;
  cropEmbeddedFrame?: boolean;
  maxWidthClass?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(cropEmbeddedFrame);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    video.addEventListener('play', onPlay);
    video.addEventListener('pause', onPause);
    return () => {
      video.removeEventListener('play', onPlay);
      video.removeEventListener('pause', onPause);
    };
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
    } else {
      video.pause();
    }
  };

  return (
    <div className={`w-full ${maxWidthClass} mx-auto flex flex-col items-center`}>
      {/* Matte Obsidian iPhone Shell */}
      <div className="relative w-full rounded-[44px] bg-[#16151A] p-[11px] shadow-[0_32px_64px_-16px_rgba(32,28,43,0.44)] ring-1 ring-white/10">
        <span
          aria-hidden="true"
          className="absolute -left-[2.5px] top-[86px] w-[2.5px] h-8 bg-[#2A2832] rounded-l-sm"
        />
        <span
          aria-hidden="true"
          className="absolute -left-[2.5px] top-[130px] w-[2.5px] h-12 bg-[#2A2832] rounded-l-sm"
        />
        <span
          aria-hidden="true"
          className="absolute -right-[2.5px] top-[112px] w-[2.5px] h-16 bg-[#2A2832] rounded-r-sm"
        />

        {cropEmbeddedFrame ? (
          <div
            onClick={togglePlay}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                togglePlay();
              }
            }}
            aria-label={isPlaying ? 'Pause walkthrough video' : 'Play walkthrough video'}
            className="relative w-full aspect-[850/1872] overflow-hidden rounded-[33px] bg-[#111015] cursor-pointer group"
          >
            <video
              ref={videoRef}
              src={assetUrl(src)}
              autoPlay
              playsInline
              muted
              loop
              preload="auto"
              aria-label={alt}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[127.1%] h-[102.6%] max-w-none object-cover block"
            />
            {!isPlaying && (
              <span className="absolute inset-0 flex items-center justify-center bg-[#201C2B]/22 transition-colors group-hover:bg-[#201C2B]/32">
                <span className="w-14 h-14 rounded-full bg-[#201C2B]/90 text-[#F7F2E8] flex items-center justify-center shadow-xl">
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </span>
              </span>
            )}
          </div>
        ) : (
          <div className="relative w-full overflow-hidden rounded-[33px] bg-[#111015]">
            <video
              ref={videoRef}
              src={assetUrl(src)}
              controls
              playsInline
              muted
              loop
              preload="metadata"
              aria-label={alt}
              className="w-full h-auto block"
            />
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Floating matte-obsidian iPhone shell playing a real vertical MP4 Reel
 * directly on the page canvas with exact 9:16 uncropped framing.
 */
export function ReelPhoneMockup({
  asset,
  poster,
  embeddedPhone = false,
  showCaption = true
}: {
  asset: MockupAsset;
  poster?: string;
  embeddedPhone?: boolean;
  showCaption?: boolean;
}) {
  return (
    <figure className="group w-full flex flex-col items-center">
      <div className="relative w-full flex items-center justify-center py-2 sm:py-3">
        {embeddedPhone ? (
          <div className="relative w-full max-w-[296px] rounded-[34px] bg-[#FFFFFF] p-2 shadow-[0_24px_48px_-14px_rgba(32,28,43,0.3)] ring-1 ring-[#201C2B]/12">
            <div className="relative overflow-hidden rounded-[26px] aspect-[9/16] bg-[#FFFFFF] flex items-center justify-center">
              <video
                src={assetUrl(asset.src)}
                poster={poster ? assetUrl(poster) : undefined}
                controls
                playsInline
                muted
                loop
                preload="metadata"
                aria-label={asset.alt}
                className="w-full h-full object-contain object-center block"
              />
            </div>
          </div>
        ) : (
          <div className="relative w-full max-w-[282px] rounded-[34px] bg-[#16151A] p-[9px] shadow-[0_24px_48px_-14px_rgba(32,28,43,0.36)] ring-1 ring-white/10 transition-transform duration-500 ease-out group-hover:-translate-y-1">
            <span
              aria-hidden="true"
              className="absolute -left-[2.5px] top-[72px] w-[2.5px] h-7 bg-[#2A2832] rounded-l-sm"
            />
            <span
              aria-hidden="true"
              className="absolute -left-[2.5px] top-[110px] w-[2.5px] h-11 bg-[#2A2832] rounded-l-sm"
            />
            <span
              aria-hidden="true"
              className="absolute -right-[2.5px] top-[96px] w-[2.5px] h-14 bg-[#2A2832] rounded-r-sm"
            />

            <div className="relative overflow-hidden rounded-[25px] aspect-[9/16] bg-[#111015] flex items-center justify-center">
              <video
                src={assetUrl(asset.src)}
                poster={poster ? assetUrl(poster) : undefined}
                controls
                playsInline
                muted
                loop
                preload="metadata"
                aria-label={asset.alt}
                className="w-full h-full object-contain object-center block"
              />
            </div>
          </div>
        )}
      </div>

      {showCaption && (
        <figcaption className="mt-2.5 text-xs text-[#201C2B]/70 leading-snug text-center max-w-[30ch]">
          <strong className="font-semibold text-[#201C2B]">
            {asset.title}
          </strong>
        </figcaption>
      )}
    </figure>
  );
}

/**
 * Floating Instagram Mobile Feed iPhone mockup directly on the page canvas.
 */
export function InstagramPhoneMockup({
  asset,
  handle,
  onZoom,
  showCaption = true
}: {
  asset: MockupAsset;
  handle?: string;
  backdrop?: string;
  onZoom?: (asset: MockupAsset) => void;
  showCaption?: boolean;
}) {
  const inner = (
    <div className="relative w-full flex items-center justify-center py-2 sm:py-3">
      <div className="relative w-full max-w-[276px] rounded-[34px] bg-[#16151A] p-[9px] shadow-[0_24px_48px_-14px_rgba(32,28,43,0.34)] ring-1 ring-white/10 transition-transform duration-500 ease-out group-hover:-translate-y-1">
        <div className="relative overflow-hidden rounded-[25px] bg-[#FFFFFF] text-[#201C2B]">
          <div className="pt-2.5 pb-1.5 px-4 flex items-center justify-between text-[9px] font-semibold text-[#201C2B]/75">
            <span>9:41</span>
            <span className="w-[58px] h-[14px] rounded-full bg-[#111015]" />
            <span>5G</span>
          </div>

          <div className="px-3 py-2 border-y border-[#201C2B]/8 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-[#201C2B] text-[#F7F2E8] text-[9px] font-semibold flex items-center justify-center">
                {(handle ?? 'e')[0].toUpperCase()}
              </span>
              <span className="text-[10px] font-semibold text-[#201C2B] truncate max-w-[140px]">
                {handle ?? 'brand.official'}
              </span>
            </div>
            <span className="text-[10px] text-[#201C2B]/45 tracking-widest">
              •••
            </span>
          </div>

          <div className="aspect-[4/5] w-full bg-[#F7F2E8] overflow-hidden">
            <ResilientImage
              src={asset.src}
              alt={asset.alt}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="px-3 py-2.5 flex items-center justify-between text-[10px] text-[#201C2B]/65 border-t border-[#201C2B]/8">
            <div className="flex items-center gap-3 font-medium">
              <span>Like</span>
              <span>Comment</span>
              <span>Share</span>
            </div>
            <span className="font-medium">Save</span>
          </div>
        </div>

        {onZoom && (
          <span
            aria-hidden="true"
            className="absolute top-3 right-3 z-20 w-8 h-8 bg-[#201C2B] text-[#F7F2E8] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </span>
        )}
      </div>
    </div>
  );

  return (
    <figure className="group">
      {onZoom ? (
        <button
          type="button"
          onClick={() => onZoom(asset)}
          className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#901F3B]"
        >
          {inner}
        </button>
      ) : (
        inner
      )}

      {showCaption && (
        <figcaption className="mt-3 text-xs text-[#201C2B]/65 leading-relaxed text-center max-w-[34ch] mx-auto">
          <strong className="font-semibold text-[#201C2B]">
            {asset.title}
          </strong>
          {' — '}
          {asset.caption}
        </figcaption>
      )}
    </figure>
  );
}

/**
 * Floating MacBook laptop mockup sitting directly on the page canvas
 * with zero rectangular backdrop box behind it.
 */
export function LaptopMockup({
  asset,
  screenBg = 'bg-[#FFFFFF]',
  fit = 'contain',
  onZoom,
  showCaption = true
}: {
  asset: MockupAsset;
  backdrop?: string;
  screenBg?: string;
  fit?: 'cover' | 'contain';
  onZoom?: (asset: MockupAsset) => void;
  showCaption?: boolean;
}) {
  const inner = (
    <div className="relative w-full py-2 sm:py-3 flex flex-col items-center justify-center">
      {/* Laptop Lid & Display */}
      <div className="relative w-full max-w-[94%] rounded-t-[16px] bg-[#17161C] p-[8px] sm:p-[11px] shadow-[0_24px_48px_-18px_rgba(32,28,43,0.38)] ring-1 ring-white/10 transition-transform duration-500 ease-out group-hover:-translate-y-1">
        <div className="flex justify-center pb-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#353340]" />
        </div>

        <div
          className={`w-full aspect-[16/10] overflow-hidden rounded-[6px] ${screenBg}`}
        >
          <ResilientImage
            src={asset.src}
            alt={asset.alt}
            className={`w-full h-full ${
              fit === 'contain' ? 'object-contain p-2 sm:p-3' : 'object-cover'
            }`}
          />
        </div>

        {onZoom && (
          <span
            aria-hidden="true"
            className="absolute top-3 right-3 z-20 w-8 h-8 bg-[#201C2B] text-[#F7F2E8] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </span>
        )}
      </div>

      {/* Matte Aluminum Base Lip */}
      <div className="w-full h-[11px] sm:h-[13px] bg-[#D6D2CA] rounded-b-[10px] border-t border-[#201C2B]/15 flex items-start justify-center shadow-[0_12px_24px_-10px_rgba(32,28,43,0.3)]">
        <span className="w-16 sm:w-24 h-[4px] bg-[#B4AFA5] rounded-b-full" />
      </div>
    </div>
  );

  return (
    <figure className="group">
      {onZoom ? (
        <button
          type="button"
          onClick={() => onZoom(asset)}
          className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#901F3B]"
        >
          {inner}
        </button>
      ) : (
        inner
      )}

      {showCaption && (
        <figcaption className="mt-3 text-xs text-[#201C2B]/65 leading-relaxed">
          <strong className="font-semibold text-[#201C2B]">
            {asset.title}
          </strong>
          {' — '}
          {asset.caption}
        </figcaption>
      )}
    </figure>
  );
}

/**
 * Floating tactile print sheet sitting directly on the page canvas with crisp
 * physical paper shadow and zero outer mat box behind it.
 */
export function PrintSheetMockup({
  asset,
  aspect = 'aspect-[4/5]',
  onZoom,
  showCaption = true
}: {
  asset: MockupAsset;
  backdrop?: string;
  aspect?: string;
  onZoom?: (asset: MockupAsset) => void;
  showCaption?: boolean;
}) {
  const inner = (
    <div className="relative w-full py-2 flex items-center justify-center">
      <div
        className={`relative w-full overflow-hidden bg-[#FFFFFF] shadow-[0_18px_38px_-14px_rgba(32,28,43,0.24)] ring-1 ring-[#201C2B]/10 transition-transform duration-500 ease-out group-hover:-translate-y-1 ${aspect}`}
      >
        <ResilientImage
          src={asset.src}
          alt={asset.alt}
          className="w-full h-full object-contain"
        />

        {onZoom && (
          <span
            aria-hidden="true"
            className="absolute top-3 right-3 w-8 h-8 bg-[#201C2B] text-[#F7F2E8] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </span>
        )}
      </div>
    </div>
  );

  return (
    <figure className="group">
      {onZoom ? (
        <button
          type="button"
          onClick={() => onZoom(asset)}
          className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#901F3B]"
        >
          {inner}
        </button>
      ) : (
        inner
      )}

      {showCaption && (
        <figcaption className="mt-3 text-xs text-[#201C2B]/65 leading-relaxed">
          <strong className="font-semibold text-[#201C2B]">
            {asset.title}
          </strong>
          {' — '}
          {asset.caption}
        </figcaption>
      )}
    </figure>
  );
}
