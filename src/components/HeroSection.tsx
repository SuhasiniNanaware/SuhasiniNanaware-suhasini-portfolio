import { useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  Box,
  Briefcase,
  Code2,
  Download,
  ExternalLink,
  Loader2,
  Mail,
  Network,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  RESUME_FILENAME,
  RESUME_PDF_PATH,
  downloadVerifiedResume,
} from '../utils/resumeAsset';

interface HeroSectionProps {
  scrollY: number;
  prefersReducedMotion: boolean;
  onNavigate: (sectionId: string) => void;
  onViewResume: () => void;
}

export function HeroSection({
  scrollY,
  prefersReducedMotion,
  onNavigate,
  onViewResume,
}: HeroSectionProps) {
  const motifRef = useRef<HTMLDivElement | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  const handleDownloadClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (isDownloading) return;
    setIsDownloading(true);
    setDownloadError(null);
    try {
      await downloadVerifiedResume();
    } catch (err) {
      console.error('Hero resume download failed:', err);
      setDownloadError(
        err instanceof Error
          ? err.message
          : 'Unable to download resume PDF. Please try again.'
      );
    } finally {
      setIsDownloading(false);
    }
  };

  const heroHeight = typeof window !== 'undefined' ? window.innerHeight || 800 : 800;
  const applyParallax = !prefersReducedMotion && scrollY <= heroHeight * 1.15;
  const heroProgress = applyParallax ? Math.min(scrollY / heroHeight, 1) : 0;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !motifRef.current || window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    motifRef.current.style.transform = `translate3d(${(relX * 14).toFixed(1)}px, ${(relY * 14).toFixed(1)}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (!motifRef.current) return;
    motifRef.current.style.transform = 'translate3d(0, 0, 0)';
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden tech-grid border-b border-light-outline-variant dark:border-dark-outline-variant min-h-[calc(100vh-4rem)] flex items-center py-section-sm lg:py-section-lg"
    >
      {/* Layered ambient gradient orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-electric-lavender/15 blur-3xl will-change-transform"
        style={applyParallax ? { transform: `translate3d(0, ${(scrollY * 0.14).toFixed(1)}px, 0)` } : undefined}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 right-0 w-[28rem] h-[28rem] rounded-full bg-soft-periwinkle/15 blur-3xl will-change-transform"
        style={applyParallax ? { transform: `translate3d(0, ${(scrollY * -0.10).toFixed(1)}px, 0)` } : undefined}
      />

      <div className="relative w-full max-w-6xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Left Column: Identity, Headline, Actions */}
        <div
          className="lg:col-span-7 flex flex-col gap-gutter-lg will-change-transform"
          style={
            applyParallax
              ? {
                  transform: `translate3d(0, ${(scrollY * 0.06).toFixed(1)}px, 0)`,
                  opacity: Number((1 - heroProgress * 0.25).toFixed(3)),
                }
              : undefined
          }
        >
          {/* Availability / Status Indicator */}
          <div className="hero-stagger hero-delay-1 inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container w-fit shadow-sm">
            <span className="w-2 h-2 rounded-full bg-light-primary dark:bg-dark-primary shrink-0" aria-hidden="true" />
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {PROFILE.availability}
            </span>
          </div>

          <div className="hero-stagger hero-delay-2 flex flex-col gap-gutter-xs">
            <p className="font-label text-label-md uppercase tracking-wider text-light-primary dark:text-dark-primary">
              {PROFILE.fullName}
            </p>
            <p className="font-label text-label-md text-light-secondary dark:text-dark-secondary">
              {PROFILE.roleLine}
            </p>
          </div>

          <h1 className="hero-stagger hero-delay-2 font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
            {PROFILE.heroHeadlineStart}
            <span className="text-light-primary dark:text-dark-primary">{PROFILE.heroHeadlineHighlight}</span>
            {PROFILE.heroHeadlineEnd}
          </h1>

          <p className="hero-stagger hero-delay-3 font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
            {PROFILE.heroLead}
          </p>

          <div className="hero-stagger hero-delay-4 flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('projects');
              }}
              className="group inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary hover:bg-light-primary-container dark:hover:bg-dark-primary-container dark:hover:text-dark-on-primary-container hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary transition-[transform,background-color] duration-state-change ease-state-change shadow-sm whitespace-nowrap shrink-0"
            >
              <span className="font-body text-label-lg">View Projects</span>
              <ArrowDown className="w-4 h-4 transition-transform duration-state-change group-hover:translate-y-0.5" aria-hidden="true" />
            </a>

            <a
              href={RESUME_PDF_PATH}
              download={RESUME_FILENAME}
              onClick={handleDownloadClick}
              aria-busy={isDownloading}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high hover:border-light-primary dark:hover:border-dark-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
            >
              {isDownloading ? (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              ) : (
                <Download className="w-4 h-4" aria-hidden="true" />
              )}
              <span className="font-body text-label-lg">
                {isDownloading ? 'Downloading…' : 'Download Resume'}
              </span>
            </a>

            <button
              type="button"
              onClick={onViewResume}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high hover:border-light-primary dark:hover:border-dark-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
              <span className="font-body text-label-lg">View Resume</span>
            </button>
          </div>

          {downloadError && (
            <p
              role="alert"
              className="inline-flex items-center gap-gutter-xs font-body text-body-sm text-light-error dark:text-dark-error"
            >
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{downloadError}</span>
            </p>
          )}

          <div className="hero-stagger hero-delay-5 flex flex-wrap items-center gap-gutter-lg pt-gutter-sm">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
            >
              <Code2 className="w-4 h-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
            >
              <Briefcase className="w-4 h-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>
          </div>
        </div>

        {/* Right Column: Abstract 3D-Inspired Visual Composition + Engineering Dossier */}
        <aside
          className="lg:col-span-5 hero-stagger hero-delay-4 relative will-change-transform"
          style={
            applyParallax
              ? {
                  transform: `translate3d(0, ${(scrollY * 0.03).toFixed(1)}px, 0)`,
                  opacity: Number((1 - heroProgress * 0.2).toFixed(3)),
                }
              : undefined
          }
        >
          {/* Layered 3D-inspired abstract orb & geometric rings behind the dossier */}
          <div
            ref={motifRef}
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 flex items-center justify-center transition-transform duration-surface-enter ease-surface-enter"
          >
            <div className="w-72 h-72 rounded-full bg-gradient-to-tr from-electric-lavender/20 via-soft-periwinkle/15 to-transparent blur-2xl" />
            <svg
              className="absolute w-80 h-80 text-light-outline-variant dark:text-dark-outline-variant opacity-60"
              viewBox="0 0 320 320"
              fill="none"
            >
              <circle cx="160" cy="160" r="144" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
              <circle cx="160" cy="160" r="108" stroke="currentColor" strokeWidth="1" />
              <ellipse
                cx="160"
                cy="160"
                rx="144"
                ry="52"
                transform="rotate(-24 160 160)"
                stroke="currentColor"
                strokeWidth="0.9"
                strokeDasharray="3 5"
              />
            </svg>
          </div>

          {/* Floating Architecture Pill (Top Right) */}
          <div className="hidden sm:inline-flex hero-float absolute -top-4 right-4 z-10 items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-high shadow-md">
            <Box className="w-4 h-4 text-light-primary dark:text-dark-primary" aria-hidden="true" />
            <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
              Full-Stack · AI · Java
            </span>
          </div>

          {/* Candidate Profile Card */}
          <article className="relative z-0 flex flex-col gap-gutter-md p-gutter-lg rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container shadow-lg">
            <header className="flex items-center justify-between gap-gutter-sm pb-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase text-light-primary dark:text-dark-primary">
                  Candidate Profile
                </span>
                <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  Engineering Overview
                </h2>
              </div>
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-light-outline-variant dark:bg-dark-outline" />
                <span className="w-2.5 h-2.5 rounded-full bg-light-secondary dark:bg-dark-secondary" />
                <span className="w-2.5 h-2.5 rounded-full bg-light-primary dark:bg-dark-primary" />
              </div>
            </header>

            <dl className="flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <dt className="font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Degree
                </dt>
                <dd className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                  {PROFILE.degree}
                </dd>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <dt className="font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Institution
                </dt>
                <dd className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                  {PROFILE.institution}
                </dd>
              </div>
              <div className="grid grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <dt className="font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Graduation
                  </dt>
                  <dd className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    {PROFILE.graduation}
                  </dd>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <dt className="font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    CGPA
                  </dt>
                  <dd className="font-label text-label-md text-light-primary dark:text-dark-primary tabular-nums">
                    {PROFILE.cgpa}
                  </dd>
                </div>
              </div>
              <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
                <dt className="font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Target Roles
                </dt>
                <dd className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {PROFILE.targetRoles}
                </dd>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <dt className="font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Japanese Readiness
                </dt>
                <dd className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {PROFILE.japaneseReadiness}
                </dd>
              </div>
            </dl>
          </article>

          {/* Floating Integration Pill (Bottom Left) */}
          <div className="hidden sm:inline-flex hero-float-delayed absolute -bottom-4 left-4 z-10 items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-high shadow-md">
            <Network className="w-4 h-4 text-light-secondary dark:text-dark-secondary" aria-hidden="true" />
            <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
              4 Internships · 8 Projects
            </span>
          </div>
        </aside>
      </div>
    </section>
  );
}
