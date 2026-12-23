import { motion } from 'motion/react';

const CREDIBILITY_HIGHLIGHTS = [
  {
    figure: '1,000+',
    label: 'Digital articles optimized',
    detail: 'SEO, discoverability, and content quality across high-volume publishing libraries.'
  },
  {
    figure: '50+',
    label: 'Editorial overview pieces authored',
    detail: 'Translating complex enterprise and B2B topics into clear, accessible content.'
  },
  {
    figure: 'Audience segmentation',
    label: 'Research & market mapping',
    detail: 'Enterprise audience research and market segmentation using Clay to sharpen targeting.'
  },
  {
    figure: 'Content operations',
    label: 'CMS & editorial quality',
    detail: 'CMS management, editorial quality assurance, and consistent brand voice at scale.'
  }
];

export function CredibilitySection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      aria-labelledby="credibility-heading"
      className="bg-[#F7F2E8] text-[#201C2B] border-y border-[#201C2B]/12"
    >
      <div className="w-full px-6 sm:px-10 lg:px-14 xl:px-16 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-9 border-b border-[#201C2B]/12">
          <div className="lg:col-span-5">
            <h2
              id="credibility-heading"
              className="font-editorial font-semibold text-2xl sm:text-3xl tracking-[-0.03em] text-[#201C2B] leading-[1.1]"
            >
              Where creativity meets strategy.
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-sm sm:text-base leading-relaxed text-[#201C2B]/74 max-w-[66ch]">
              My experience spans enterprise marketing, audience segmentation,
              editorial strategy, search optimization, and creative development.
              I bring a research-driven approach to understanding audiences,
              shaping messaging, and creating content that supports broader
              business objectives.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#201C2B]/12">
          {CREDIBILITY_HIGHLIGHTS.map((item, idx) => (
            <div
              key={item.figure}
              className={`py-6 sm:py-7 ${
                idx === 0
                  ? 'lg:pr-8'
                  : idx === CREDIBILITY_HIGHLIGHTS.length - 1
                    ? 'lg:pl-8'
                    : 'lg:px-8'
              } ${idx % 2 === 1 ? 'sm:pl-8 lg:pl-8' : 'sm:pr-8'}`}
            >
              <p className="font-editorial font-semibold text-2xl sm:text-[26px] tracking-[-0.03em] text-[#901F3B] leading-tight">
                {item.figure}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#201C2B]">
                {item.label}
              </p>
              <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#201C2B]/66">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
