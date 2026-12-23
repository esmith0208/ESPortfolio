import { useEffect } from 'react';
import { X, Download, ArrowUpRight } from 'lucide-react';
import { RESUME_PDF_PATH, EMILY_INFO } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const resumeUrl = assetUrl(RESUME_PDF_PATH);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Emily Smith Resume PDF Preview"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#201C2B]/85 backdrop-blur-xs p-4 md:p-8"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[920px] h-[88vh] bg-[#F7F2E8] border border-[#201C2B]/25 flex flex-col overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#201C2B]/15">
          <div>
            <h2 className="font-editorial font-semibold text-xl tracking-[-0.02em] leading-none text-[#201C2B]">
              Emily Smith — Resume
            </h2>
            <p className="text-xs text-[#201C2B]/60 mt-1">
              {EMILY_INFO.location}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={resumeUrl}
              download="Emily_Smith_Resume_2026.pdf"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#F7F2E8] bg-[#901F3B] hover:bg-[#201C2B] transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Download PDF
            </a>
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 text-xs font-medium text-[#201C2B] hover:text-[#901F3B] transition-colors whitespace-nowrap"
            >
              Open Tab
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex items-center justify-center w-9 h-9 text-[#201C2B] hover:text-[#901F3B] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-[#EAE3D5]">
          <iframe
            src={resumeUrl}
            title="Emily Smith Resume PDF"
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
