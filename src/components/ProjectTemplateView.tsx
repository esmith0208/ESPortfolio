import { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PROJECT_SLOTS, type ProjectSlot } from '../data/siteData';
import { CASE_STUDIES } from '../data/caseStudiesData';
import { TapWiseCaseStudy } from './TapWiseCaseStudy';
import { EditorialCaseStudy } from './EditorialCaseStudy';

interface ProjectTemplateViewProps {
  activeSlotId: string;
  onSelectSlot: (slotId: string) => void;
  onBackHome: () => void;
  onJumpToContact: () => void;
  onOpenResume: () => void;
}

export function ProjectTemplateView({
  activeSlotId,
  onSelectSlot,
  onBackHome,
  onJumpToContact,
  onOpenResume
}: ProjectTemplateViewProps) {
  const slotIndex = Math.max(
    0,
    PROJECT_SLOTS.findIndex((s) => s.id === activeSlotId)
  );
  const currentSlot: ProjectSlot = PROJECT_SLOTS[slotIndex] ?? PROJECT_SLOTS[0];
  const nextSlot: ProjectSlot =
    PROJECT_SLOTS[(slotIndex + 1) % PROJECT_SLOTS.length];
  const study = CASE_STUDIES[currentSlot.id];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeSlotId]);

  return (
    <article className="pt-16 bg-[#F7F2E8] text-[#201C2B] min-h-screen">
      {/* Quiet Sub-Header for Switching Case Studies */}
      <div className="border-b border-[#201C2B]/10 bg-[#F7F2E8]">
        <div className="w-full px-6 sm:px-10 lg:px-14 xl:px-16 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#201C2B]/70 hover:text-[#901F3B] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Work
          </button>

          <div className="flex items-center gap-1.5 overflow-x-auto max-w-full">
            {PROJECT_SLOTS.map((slot) => {
              const active = slot.id === currentSlot.id;
              return (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => onSelectSlot(slot.id)}
                  title={`${slot.index} — ${slot.title}`}
                  className={`relative px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition-colors ${
                    active ? 'text-[#F7F2E8]' : 'text-[#201C2B]/55 hover:text-[#201C2B]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="templateSlotPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 bg-[#201C2B]"
                    />
                  )}
                  <span className="relative z-10">{slot.index}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {currentSlot.id === 'tapwise' ? (
        <TapWiseCaseStudy />
      ) : (
        study && <EditorialCaseStudy key={study.id} study={study} />
      )}

      {/* Quiet Next Project Footer */}
      <footer className="bg-[#201C2B] text-[#F7F2E8]">
        <div className="w-full px-6 sm:px-10 lg:px-14 xl:px-16 py-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-medium text-[#F7F2E8]/55">
              Next Case Study · {nextSlot.index}
            </p>
            <h2 className="mt-1 font-editorial font-semibold text-3xl sm:text-4xl tracking-[-0.03em] text-[#F7F2E8]">
              {nextSlot.title}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onSelectSlot(nextSlot.id)}
              className="group inline-flex items-center gap-2 px-5 py-2.5 bg-[#901F3B] hover:bg-[#F7F2E8] text-[#F7F2E8] hover:text-[#201C2B] text-xs font-semibold tracking-wide transition-colors"
            >
              Next Project
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
            <button
              type="button"
              onClick={onOpenResume}
              className="text-xs font-semibold text-[#F7F2E8]/75 hover:text-[#F7F2E8] transition-colors"
            >
              Résumé
            </button>
            <button
              type="button"
              onClick={onJumpToContact}
              className="text-xs font-semibold text-[#F7F2E8]/75 hover:text-[#F7F2E8] transition-colors"
            >
              Contact
            </button>
          </div>
        </div>
      </footer>
    </article>
  );
}
