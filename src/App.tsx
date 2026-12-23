import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar, type PageView } from './components/Navbar';
import { KineticHero } from './components/KineticHero';
import { CredibilitySection } from './components/CredibilitySection';
import { CaseStudiesShelf } from './components/CaseStudiesShelf';
import { WhoAmISection } from './components/WhoAmISection';
import { ContactFinale } from './components/ContactFinale';
import { ProjectTemplateView } from './components/ProjectTemplateView';
import { ResumeModal } from './components/ResumeModal';
import { PROJECT_SLOTS } from './data/siteData';

const DEFAULT_TITLE =
  'Emily Smith — Brand Design, Digital Marketing & Strategic Storytelling';
const DEFAULT_DESCRIPTION =
  'Portfolio of Emily Smith — brand designer and digital marketer combining audience insights, strategic thinking, and visual storytelling.';

function parseHashRoute(): { view: PageView; slotId?: string } {
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (hash.startsWith('project/')) {
    const requestedId = decodeURIComponent(hash.slice('project/'.length));
    const match = PROJECT_SLOTS.find((s) => s.id === requestedId);
    if (match) {
      return { view: 'template', slotId: match.id };
    }
  }
  return { view: 'home' };
}

export default function App() {
  const initialRoute = parseHashRoute();
  const [activeView, setActiveView] = useState<PageView>(initialRoute.view);
  const [activeSlotId, setActiveSlotId] = useState<string>(
    initialRoute.slotId ?? PROJECT_SLOTS[0].id
  );
  const [resumeOpen, setResumeOpen] = useState(false);

  // Sync browser Back/Forward and direct hash URLs on GitHub Pages
  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute();
      setActiveView(next.view);
      if (next.slotId) {
        setActiveSlotId(next.slotId);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Dynamic project-specific page titles & meta description
  useEffect(() => {
    const descEl = document.querySelector('meta[name="description"]');
    if (activeView === 'template') {
      const slot =
        PROJECT_SLOTS.find((s) => s.id === activeSlotId) ?? PROJECT_SLOTS[0];
      document.title = `${slot.title} — ${slot.category} | Emily Smith`;
      if (descEl) {
        descEl.setAttribute('content', `${slot.title}: ${slot.tagline}`);
      }
    } else {
      document.title = DEFAULT_TITLE;
      if (descEl) {
        descEl.setAttribute('content', DEFAULT_DESCRIPTION);
      }
    }
  }, [activeView, activeSlotId]);

  const scrollToSection = useCallback((sectionId?: string) => {
    if (!sectionId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleNavigateHome = useCallback(
    (sectionId?: string) => {
      const targetHash = sectionId ? `#${sectionId}` : '';
      if (window.location.hash !== targetHash) {
        window.history.pushState(
          null,
          '',
          targetHash || `${window.location.pathname}${window.location.search}`
        );
      }
      if (activeView !== 'home') {
        setActiveView('home');
        window.setTimeout(() => scrollToSection(sectionId), 90);
      } else {
        scrollToSection(sectionId);
      }
    },
    [activeView, scrollToSection]
  );

  const handleOpenTemplate = useCallback(
    (slotId?: string) => {
      const nextSlotId = slotId ?? activeSlotId;
      setActiveSlotId(nextSlotId);
      setActiveView('template');
      const targetHash = `#project/${encodeURIComponent(nextSlotId)}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeSlotId]
  );

  return (
    <div className="min-h-screen bg-[#F7F2E8] text-[#201C2B] font-sans">
      <Navbar
        activeView={activeView}
        onNavigateHome={handleNavigateHome}
        onOpenTemplate={handleOpenTemplate}
        onOpenResume={() => setResumeOpen(true)}
      />

      <AnimatePresence mode="wait">
        {activeView === 'home' ? (
          <motion.main
            key="home-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <KineticHero
              onExploreWork={() => handleNavigateHome('work')}
              onOpenResume={() => setResumeOpen(true)}
            />
            <CredibilitySection />
            <CaseStudiesShelf onOpenTemplate={handleOpenTemplate} />
            <WhoAmISection
              onOpenResume={() => setResumeOpen(true)}
              onJumpToContact={() => handleNavigateHome('contact')}
            />
            <ContactFinale onOpenResume={() => setResumeOpen(true)} />
          </motion.main>
        ) : (
          <motion.main
            key="template-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <ProjectTemplateView
              activeSlotId={activeSlotId}
              onSelectSlot={(id) => handleOpenTemplate(id)}
              onBackHome={() => handleNavigateHome('work')}
              onJumpToContact={() => handleNavigateHome('contact')}
              onOpenResume={() => setResumeOpen(true)}
            />
          </motion.main>
        )}
      </AnimatePresence>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
