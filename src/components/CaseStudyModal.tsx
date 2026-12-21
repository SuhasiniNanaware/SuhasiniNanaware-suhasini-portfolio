import { useEffect } from 'react';
import { Check, Code2, ExternalLink, X } from 'lucide-react';
import type { CaseStudyDetail } from '../data/portfolioData';

interface CaseStudyModalProps {
  study: CaseStudyDetail | null;
  onClose: () => void;
}

export function CaseStudyModal({ study, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!study) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [study, onClose]);

  if (!study) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-dark-scrim/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="modal-panel-in relative w-full max-w-3xl max-h-[90vh] flex flex-col rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-start justify-between gap-gutter-md px-gutter-lg py-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm uppercase text-light-primary dark:text-dark-primary">
              {study.kicker}
            </span>
            <h2
              id="case-study-title"
              className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
            >
              {study.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-state-change shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-gutter-lg py-gutter-lg flex flex-col gap-gutter-lg">
          {/* Metadata Row */}
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pb-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant">
            <div>
              <dt className="font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Role
              </dt>
              <dd className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">
                {study.role}
              </dd>
            </div>
            <div>
              <dt className="font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Context
              </dt>
              <dd className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">
                {study.context}
              </dd>
            </div>
            <div>
              <dt className="font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Timeline
              </dt>
              <dd className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {study.timeline}
              </dd>
            </div>
          </dl>

          {/* Overview */}
          <section className="flex flex-col gap-gutter-xs">
            <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
              Overview
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {study.overview}
            </p>
          </section>

          {/* Problem */}
          <section className="flex flex-col gap-gutter-xs">
            <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
              Problem &amp; Engineering Goal
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {study.problem}
            </p>
          </section>

          {/* Architecture Layers */}
          <section className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
              System Architecture
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              {study.architecture.map((item) => (
                <div
                  key={item.layer}
                  className="p-gutter-md rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low flex flex-col gap-1"
                >
                  <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">
                    {item.layer}
                  </span>
                  <p className="font-title text-body-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {item.tech}
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Key Contributions */}
          <section className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
              Key Contributions
            </h3>
            <ul className="flex flex-col gap-gutter-xs">
              {study.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-gutter-sm font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
                >
                  <Check
                    className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
            {study.stack.map((tech) => (
              <span
                key={tech}
                className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container-low font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-gutter-sm px-gutter-lg py-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            {study.liveUrl && (
              <a
                href={study.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary hover:bg-light-primary-container dark:hover:bg-dark-primary-container dark:hover:text-dark-on-primary-container font-body text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
            {study.repoUrl && (
              <a
                href={study.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary font-body text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                <Code2 className="w-4 h-4" aria-hidden="true" />
                <span>GitHub Repository</span>
              </a>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change cursor-pointer"
          >
            Close
          </button>
        </footer>
      </div>
    </div>
  );
}
