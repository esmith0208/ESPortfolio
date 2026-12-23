import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, FileText } from 'lucide-react';
import {
  CAPABILITY_GROUPS,
  EMILY_INFO,
  EXPERIENCE_LIST,
  RESUME_PDF_PATH,
  SOFTWARE_TOOLS
} from '../data/siteData';
import { ResilientImage } from './ResilientImage';
import { assetUrl } from '../utils/assetUrl';

interface WhoAmISectionProps {
  onOpenResume: () => void;
  onJumpToContact: () => void;
}

export function WhoAmISection({
  onOpenResume,
  onJumpToContact
}: WhoAmISectionProps) {
  const portraitRef = useRef<HTMLDivElement>(null);
  const [hoveredExp, setHoveredExp] = useState<string>(
    EXPERIENCE_LIST[0].company
  );

  const { scrollYProgress } = useScroll({
    target: portraitRef,
    offset: ['start end', 'end start']
  });
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1.05, 1]);

  return (
    <section
      id="about"
      className="bg-[#F7F2E8] text-[#201C2B] py-20 md:py-26 border-t border-[#201C2B]/12 scroll-mt-16"
    >
      <div className="w-full px-6 sm:px-10 lg:px-14 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left 4 Cols: Editorial Portrait + Résumé Actions + Education */}
          <div ref={portraitRef} className="lg:col-span-4">
            <div className="aspect-[4/4.6] overflow-hidden bg-[#EAE3D5] border border-[#201C2B]/10">
              <motion.div
                style={{ scale: portraitScale }}
                className="w-full h-full"
              >
                <ResilientImage
                  src={EMILY_INFO.headshot}
                  alt="Portrait of Emily Smith"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={onOpenResume}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#201C2B] hover:bg-[#901F3B] text-[#F7F2E8] text-xs font-semibold tracking-wide transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                View Résumé
              </button>
              <a
                href={assetUrl(RESUME_PDF_PATH)}
                download="Emily_Smith_Resume_2026.pdf"
                className="inline-flex items-center gap-1 px-4 py-2.5 border border-[#201C2B]/20 hover:border-[#901F3B] hover:text-[#901F3B] text-xs font-semibold tracking-wide transition-colors"
              >
                PDF
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-[#201C2B]/12">
              <p className="text-xs font-semibold text-[#901F3B] mb-2">
                Education
              </p>
              <p className="text-sm font-semibold text-[#201C2B]">
                {EMILY_INFO.education.school}
              </p>
              <p className="text-xs text-[#201C2B]/72 mt-0.5 leading-relaxed">
                {EMILY_INFO.education.degree} · {EMILY_INFO.education.minor}
              </p>
              <p className="text-xs text-[#201C2B]/58 mt-0.5">
                {EMILY_INFO.education.honors}
              </p>
            </div>
          </div>

          {/* Right 8 Cols: Rewritten Bio + Experience Ledger + Categorized Capabilities */}
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold text-[#901F3B]">About</p>

            <h2 className="mt-3 font-editorial font-semibold text-3xl sm:text-[34px] leading-[1.16] tracking-[-0.03em] text-[#201C2B]">
              {EMILY_INFO.bioLead}
            </h2>

            <div className="mt-5 space-y-4 text-sm sm:text-base leading-relaxed text-[#201C2B]/76 max-w-[64ch]">
              {EMILY_INFO.bioParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 28)}>{paragraph}</p>
              ))}
            </div>

            {/* Experience — Scannable Ledger with Spring Hover Rail */}
            <div className="mt-12">
              <p className="text-xs font-semibold text-[#901F3B] pb-3 border-b border-[#201C2B]/12">
                Experience
              </p>

              <div className="divide-y divide-[#201C2B]/10">
                {EXPERIENCE_LIST.map((exp) => {
                  const active = hoveredExp === exp.company;
                  return (
                    <div
                      key={exp.company}
                      onMouseEnter={() => setHoveredExp(exp.company)}
                      className={`relative py-5 pl-4 -ml-4 pr-2 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 transition-colors duration-200 ${
                        active ? 'bg-[#EFE9DC]/65' : ''
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="expHoverRail"
                          transition={{
                            type: 'spring',
                            stiffness: 360,
                            damping: 30
                          }}
                          className="absolute left-0 top-0 bottom-0 w-[2.5px] bg-[#901F3B]"
                        />
                      )}

                      <div className="sm:col-span-4">
                        <p className="text-sm font-semibold text-[#201C2B]">
                          {exp.role}
                        </p>
                        <p className="text-xs text-[#201C2B]/66 mt-0.5">
                          {exp.company}
                        </p>
                        <p className="text-xs text-[#201C2B]/50 mt-0.5">
                          {exp.period}
                        </p>
                      </div>
                      <p className="sm:col-span-8 text-sm text-[#201C2B]/76 leading-relaxed">
                        {exp.highlight}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Categorized Capabilities Matrix */}
            <div className="mt-12 pt-8 border-t border-[#201C2B]/12">
              <p className="text-xs font-semibold text-[#901F3B] mb-6">
                Core Capabilities
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
                {CAPABILITY_GROUPS.map((group) => (
                  <div
                    key={group.category}
                    className="pt-4 border-t border-[#201C2B]/12"
                  >
                    <h3 className="font-editorial font-semibold text-base text-[#201C2B]">
                      {group.category}
                    </h3>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-[#201C2B]/74">
                      {group.skills.map((skill) => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Compact Software & Tools Row */}
              <div className="mt-8 pt-6 border-t border-[#201C2B]/12 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
                <p className="text-xs font-semibold text-[#901F3B] shrink-0">
                  Software &amp; Tools
                </p>
                <p className="text-sm text-[#201C2B]/76 leading-relaxed">
                  {SOFTWARE_TOOLS.join(' · ')}
                </p>
              </div>
            </div>

            <div className="mt-10">
              <button
                type="button"
                onClick={onJumpToContact}
                className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#901F3B] hover:text-[#201C2B] transition-colors"
              >
                Get in touch
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
