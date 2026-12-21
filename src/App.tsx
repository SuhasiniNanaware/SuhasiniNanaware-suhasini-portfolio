/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { NAV_ITEMS, SiteHeader } from './components/SiteHeader';
import { SkillsSection } from './components/SkillsSection';
import { CASE_STUDIES, PROFILE } from './data/portfolioData';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return true;
    return document.documentElement.classList.contains('dark');
  });

  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [scrollY, setScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeCaseStudyId, setActiveCaseStudyId] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  const handleToggleTheme = useCallback(() => {
    const nextDark = !document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark', nextDark);
    setIsDark(nextDark);
    try {
      localStorage.setItem('sn-portfolio-theme', nextDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleNavigate = useCallback(
    (sectionId: string) => {
      const target = document.getElementById(sectionId);
      if (!target) return;
      const siteHeader = document.getElementById('site-header');
      const headerOffset = siteHeader ? siteHeader.offsetHeight + 8 : 72;
      const targetTop =
        target.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0) - headerOffset;
      window.scrollTo({
        top: Math.max(targetTop, 0),
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    },
    [prefersReducedMotion]
  );

  // Assign staggered delays to technology tags & arm scroll reveals
  useEffect(() => {
    if (prefersReducedMotion) return;

    document.querySelectorAll<HTMLElement>('[data-stagger-tags]').forEach((group) => {
      Array.from(group.children).forEach((child, i) => {
        (child as HTMLElement).style.transitionDelay = `${Math.min(i, 8) * 35}ms`;
      });
    });

    const revealEls = document.querySelectorAll<HTMLElement>('[data-reveal]');
    if (!('IntersectionObserver' in window) || !revealEls.length) return;

    let revealArmed = false;
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('reveal-pending');
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    const armScrollReveals = () => {
      if (revealArmed) return;
      revealArmed = true;
      revealEls.forEach((el) => {
        if (!el.classList.contains('is-visible') && el.getBoundingClientRect().top > window.innerHeight * 0.95) {
          el.classList.add('reveal-pending');
          revealObserver.observe(el);
        }
      });
    };

    window.addEventListener('scroll', armScrollReveals, { passive: true, once: true });
    return () => {
      window.removeEventListener('scroll', armScrollReveals);
      revealObserver.disconnect();
    };
  }, [prefersReducedMotion]);

  // Scroll tracking: progress bar, active section highlight, parallax, back-to-top
  useEffect(() => {
    let ticking = false;

    const update = () => {
      const y = window.scrollY || window.pageYOffset || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(Math.max(y / docHeight, 0), 1) : 0;

      setScrollY(y);
      setScrollProgress(progress);

      let current = 'home';
      if (docHeight > 0 && y >= docHeight - 40) {
        current = 'contact';
      } else {
        for (const id of SECTION_IDS) {
          const sec = document.getElementById(id);
          if (sec && sec.getBoundingClientRect().top <= 160) {
            current = id;
          }
        }
      }
      setActiveSection(current);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const activeCaseStudy = activeCaseStudyId ? CASE_STUDIES[activeCaseStudyId] ?? null : null;

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface dark:bg-dark-surface dark:text-dark-on-surface transition-colors duration-surface-enter ease-surface-enter">
      {/* Top Scroll Progress Indicator */}
      <div aria-hidden="true" className="fixed top-0 left-0 right-0 h-1 z-50 pointer-events-none bg-transparent">
        <div
          id="scroll-progress-bar"
          className="h-full w-full bg-gradient-to-r from-light-primary to-light-secondary dark:from-dark-primary dark:to-dark-secondary origin-left"
          style={{ transform: `scaleX(${scrollProgress.toFixed(4)})` }}
        />
      </div>

      {/* Sticky Solid Navbar */}
      <SiteHeader
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        activeSection={activeSection}
        isScrolled={scrollY > 12}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        <HeroSection
          scrollY={scrollY}
          prefersReducedMotion={prefersReducedMotion}
          onNavigate={handleNavigate}
          onViewResume={() => setResumeOpen(true)}
        />

        <AboutSection />

        <ExperienceSection onOpenCaseStudy={(id) => setActiveCaseStudyId(id)} />

        <ProjectsSection onOpenCaseStudy={(id) => setActiveCaseStudyId(id)} />

        <SkillsSection />

        <EducationSection />

        <ContactSection
          onViewResume={() => setResumeOpen(true)}
        />
      </main>

      {/* Footer */}
      <footer className="border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low pt-gutter-xl pb-24 sm:pb-gutter-xl">
        <div
          data-reveal
          className="max-w-6xl mx-auto px-page-margin flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md"
        >
          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            © 2026 {PROFILE.fullName} · Software &amp; Mobile Application Development
          </p>
          <div className="flex items-center gap-gutter-lg">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
            >
              Email
            </a>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <button
        id="back-to-top"
        type="button"
        aria-label="Back to top"
        aria-hidden={scrollY <= 420}
        tabIndex={scrollY > 420 ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })}
        className={`fixed bottom-6 right-6 z-30 inline-flex items-center justify-center w-11 h-11 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface shadow-md hover:border-light-primary dark:hover:border-dark-primary hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary transition-[opacity,transform,border-color] duration-state-change cursor-pointer ${
          scrollY > 420
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 pointer-events-none translate-y-2'
        }`}
      >
        <ArrowUp className="w-5 h-5" aria-hidden="true" />
      </button>

      {/* Modals */}
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />

      <CaseStudyModal
        study={activeCaseStudy}
        onClose={() => setActiveCaseStudyId(null)}
      />
    </div>
  );
}
