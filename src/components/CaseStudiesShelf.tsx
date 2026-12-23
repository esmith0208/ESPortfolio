import { useRef, useState, type MouseEvent } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform
} from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECT_SLOTS, type ProjectSlot } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

type DisciplineFilter = 'all' | 'brand' | 'social' | 'ux';

interface CaseStudiesShelfProps {
  onOpenTemplate: (slotId?: string) => void;
}

function matchesDiscipline(category: string, filter: DisciplineFilter): boolean {
  if (filter === 'all') return true;
  const c = category.toLowerCase();
  if (filter === 'brand')
    return c.includes('brand') || c.includes('packaging');
  if (filter === 'social')
    return (
      c.includes('marketing') ||
      c.includes('social') ||
      c.includes('campaign') ||
      c.includes('seo') ||
      c.includes('copywriting')
    );
  if (filter === 'ux')
    return c.includes('ux') || c.includes('product') || c.includes('digital experience');
  return true;
}

/**
 * Interactive Case Study card with subtle 3D physical print tilt on hover
 * and crisp sliding burgundy accent line. Zero text overlaid on imagery.
 */
function TiltCaseStudyCard({
  slot,
  isLead,
  onSelect
}: {
  slot: ProjectSlot;
  isLead: boolean;
  onSelect: () => void;
}) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 220, damping: 24 });
  const sy = useSpring(my, { stiffness: 220, damping: 24 });

  const rotateX = useTransform(sy, [-0.5, 0.5], [2, -2]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-2, 2]);

  const onMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.button
      ref={cardRef}
      type="button"
      layout
      onClick={onSelect}
      onMouseMove={onMove}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000
      }}
      className={`group text-left focus:outline-none ${
        isLead ? 'md:col-span-2' : ''
      }`}
    >
      <div className="relative overflow-hidden">
        <div
          className={`w-full overflow-hidden bg-[#EAE3D5] border border-[#201C2B]/12 ${
            isLead ? 'aspect-[16/8.2]' : 'aspect-[16/10.5]'
          }`}
        >
          <ResilientImage
            src={slot.previewImage}
            alt={slot.previewAlt}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
          />
        </div>
        {/* Crisp Sliding Burgundy Hover Hairline */}
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#901F3B] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
        />
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 text-xs font-medium text-[#201C2B]/60">
            <span className="text-[#901F3B] font-semibold">{slot.index}</span>
            <span>{slot.category}</span>
          </div>
          <h3 className="mt-1 font-editorial font-semibold text-2xl sm:text-[26px] tracking-[-0.025em] text-[#201C2B] group-hover:text-[#901F3B] transition-colors leading-tight">
            {slot.title}
          </h3>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-[#201C2B]/55 shrink-0">
          <span>{slot.term}</span>
          <ArrowUpRight className="w-4 h-4 text-[#201C2B]/40 group-hover:text-[#901F3B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </motion.button>
  );
}

export function CaseStudiesShelf({ onOpenTemplate }: CaseStudiesShelfProps) {
  const [filter, setFilter] = useState<DisciplineFilter>('all');

  const visibleSlots = PROJECT_SLOTS.filter((slot) =>
    matchesDiscipline(slot.category, filter)
  );

  return (
    <section
      id="work"
      className="bg-[#F7F2E8] text-[#201C2B] py-16 md:py-22 scroll-mt-16"
    >
      <div className="w-full px-6 sm:px-10 lg:px-14 xl:px-16">
        {/* Clean Heading + Spring Filter Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 pb-6 border-b border-[#201C2B]/12 mb-12">
          <h2 className="font-editorial font-semibold text-3xl sm:text-4xl tracking-[-0.03em] text-[#201C2B] leading-none">
            Selected Work
          </h2>

          <div className="flex flex-wrap items-center gap-5">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'social', label: 'Marketing & Social' },
                { id: 'brand', label: 'Brand' },
                { id: 'ux', label: 'Product UX' }
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`relative pb-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'text-[#201C2B]'
                      : 'text-[#201C2B]/55 hover:text-[#201C2B]'
                  }`}
                >
                  {tab.label}
                  {active && (
                    <motion.span
                      layoutId="workFilterLine"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#901F3B]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Spacious Animated Layout Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14"
        >
          {visibleSlots.map((slot, idx) => (
            <TiltCaseStudyCard
              key={slot.id}
              slot={slot}
              isLead={idx === 0 && filter === 'all'}
              onSelect={() => onOpenTemplate(slot.id)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
