import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, ArrowUpRight } from 'lucide-react';
import { EMILY_INFO, RESUME_PDF_PATH } from '../data/siteData';
import { ESMonogram } from './BrandMarks';
import { assetUrl } from '../utils/assetUrl';

interface ContactFinaleProps {
  onOpenResume: () => void;
}

export function ContactFinale({ onOpenResume }: ContactFinaleProps) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMILY_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMILY_INFO.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="bg-[#201C2B] text-[#F7F2E8] scroll-mt-16"
    >
      <div className="w-full px-6 sm:px-10 lg:px-14 xl:px-16 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-6">
            <div className="flex items-center gap-3">
              <ESMonogram className="w-8 h-8" color="#F7F2E8" />
              <span className="font-editorial font-semibold text-lg tracking-[-0.02em] text-[#F7F2E8]">
                Emily Smith
              </span>
            </div>

            <h2 className="mt-6 font-editorial font-semibold text-4xl sm:text-5xl tracking-[-0.035em] leading-none text-[#F7F2E8]">
              Let&apos;s connect.
            </h2>

            <p className="mt-4 text-sm sm:text-[15px] text-[#F7F2E8]/74 max-w-[46ch] leading-relaxed">
              I&apos;m currently exploring full-time opportunities in digital
              marketing, brand design, social media, and creative strategy
              following my graduation in May 2027.
            </p>
          </div>

          <div className="md:col-span-6 space-y-5 md:pt-2">
            <div>
              <p className="text-xs font-medium text-[#F7F2E8]/55">Email</p>
              <div className="mt-1 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${EMILY_INFO.email}`}
                  className="text-base sm:text-lg font-medium text-[#F7F2E8] hover:text-[#BCC4FA] transition-colors break-all"
                >
                  {EMILY_INFO.email}
                </a>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold border border-[#F7F2E8]/25 hover:border-[#F7F2E8] text-[#F7F2E8]/90 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      Copy
                    </>
                  )}
                </motion.button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-4 border-t border-[#F7F2E8]/12 text-sm">
              <div>
                <p className="text-xs font-medium text-[#F7F2E8]/55">LinkedIn</p>
                <a
                  href={EMILY_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 text-[#F7F2E8]/90 hover:text-[#F7F2E8]"
                >
                  Profile
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div>
                <p className="text-xs font-medium text-[#F7F2E8]/55">Résumé</p>
                <div className="mt-1 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="text-[#F7F2E8]/90 hover:text-[#F7F2E8]"
                  >
                    View
                  </button>
                  <a
                    href={assetUrl(RESUME_PDF_PATH)}
                    download="Emily_Smith_Resume_2026.pdf"
                    className="text-[#F7F2E8]/90 hover:text-[#F7F2E8]"
                  >
                    Download PDF
                  </a>
                </div>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <p className="text-xs font-medium text-[#F7F2E8]/55">Location</p>
                <p className="mt-1 text-[#F7F2E8]/90 leading-snug">
                  {EMILY_INFO.location}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#F7F2E8]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F7F2E8]/50">
          <p>
            © {new Date().getFullYear()} Emily Smith · {EMILY_INFO.location}
          </p>
          <p>Brand Design · Digital Marketing · Strategic Storytelling</p>
        </div>
      </div>
    </footer>
  );
}
