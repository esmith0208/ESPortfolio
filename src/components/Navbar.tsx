import { useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { ESMonogram } from './BrandMarks';

export type PageView = 'home' | 'template';

interface NavbarProps {
  activeView: PageView;
  onNavigateHome: (sectionId?: string) => void;
  onOpenTemplate?: (slotId?: string) => void;
  onOpenResume?: () => void;
}

export function Navbar({
  activeView,
  onNavigateHome,
  onOpenResume
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001
  });

  const handleLink = (action: () => void) => {
    setMobileOpen(false);
    action();
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-[#F7F2E8]/95 backdrop-blur-xs border-b border-[#201C2B]/10 text-[#201C2B]">
      {/* Precision Scroll-Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#901F3B] origin-left z-50 pointer-events-none"
      />

      <div className="w-full px-6 sm:px-10 lg:px-14 xl:px-16 h-16 flex items-center justify-between gap-4">
        {/* Left: Clean Brand Lockup */}
        <button
          type="button"
          onClick={() => handleLink(() => onNavigateHome())}
          className="inline-flex items-center gap-2.5 group whitespace-nowrap shrink-0 focus:outline-none"
          aria-label="Emily Smith Home"
        >
          <ESMonogram className="w-8 h-8 transition-transform duration-300 group-hover:scale-105" />
          <span className="font-editorial font-semibold text-lg tracking-[-0.03em] leading-none text-[#201C2B]">
            Emily Smith
          </span>
        </button>

        {/* Center: Clean Editorial Navigation */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8 text-[13px] font-medium text-[#201C2B]/72"
        >
          <button
            type="button"
            onClick={() => onNavigateHome()}
            className={`whitespace-nowrap shrink-0 transition-colors relative py-1 ${
              activeView === 'home'
                ? 'text-[#201C2B] font-semibold'
                : 'hover:text-[#201C2B]'
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => onNavigateHome('work')}
            className={`whitespace-nowrap shrink-0 transition-colors relative py-1 ${
              activeView === 'template'
                ? 'text-[#901F3B] font-semibold'
                : 'hover:text-[#201C2B]'
            }`}
          >
            Work
            {activeView === 'template' && (
              <motion.span
                layoutId="navActiveBar"
                className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#901F3B]"
              />
            )}
          </button>
          <button
            type="button"
            onClick={() => onNavigateHome('about')}
            className="whitespace-nowrap shrink-0 hover:text-[#201C2B] transition-colors"
          >
            About
          </button>
          {onOpenResume && (
            <button
              type="button"
              onClick={onOpenResume}
              className="whitespace-nowrap shrink-0 hover:text-[#901F3B] transition-colors"
            >
              Résumé
            </button>
          )}
        </nav>

        {/* Right: Contact CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLink(() => onNavigateHome('contact'))}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-tight whitespace-nowrap shrink-0 bg-[#201C2B] text-[#F7F2E8] hover:bg-[#901F3B] transition-colors"
          >
            Contact
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 text-[#201C2B]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#F7F2E8] border-t border-[#201C2B]/10 px-6 py-6 flex flex-col gap-4">
          <button
            type="button"
            onClick={() => handleLink(() => onNavigateHome())}
            className="text-left font-editorial font-semibold text-xl text-[#201C2B] hover:text-[#901F3B]"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleLink(() => onNavigateHome('work'))}
            className="text-left font-editorial font-semibold text-xl text-[#201C2B] hover:text-[#901F3B]"
          >
            Work
          </button>
          <button
            type="button"
            onClick={() => handleLink(() => onNavigateHome('about'))}
            className="text-left font-editorial font-semibold text-xl text-[#201C2B] hover:text-[#901F3B]"
          >
            About
          </button>
          {onOpenResume && (
            <button
              type="button"
              onClick={() => handleLink(onOpenResume)}
              className="text-left font-editorial font-semibold text-xl text-[#201C2B] hover:text-[#901F3B]"
            >
              Résumé
            </button>
          )}
          <button
            type="button"
            onClick={() => handleLink(() => onNavigateHome('contact'))}
            className="mt-2 inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold bg-[#901F3B] text-[#F7F2E8]"
          >
            Contact
          </button>
        </div>
      )}
    </header>
  );
}
