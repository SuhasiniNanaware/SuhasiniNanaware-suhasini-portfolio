import { useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import {
  FILTER_OPTIONS,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';

interface ProjectsSectionProps {
  onOpenCaseStudy: (id: string) => void;
}

function BrowserDots() {
  return (
    <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
      <span className="w-2.5 h-2.5 rounded-full bg-light-outline-variant dark:bg-dark-outline" />
      <span className="w-2.5 h-2.5 rounded-full bg-light-secondary dark:bg-dark-secondary" />
      <span className="w-2.5 h-2.5 rounded-full bg-light-primary dark:bg-dark-primary" />
    </div>
  );
}

function ProjectMockup({ project }: { project: ProjectItem }) {
  if (project.mockupType === 'formaai') {
    return (
      <div className="relative overflow-hidden rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
        <div className="flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest">
          <BrowserDots />
          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
            {project.mockupUrl}
          </span>
          <span className="font-label text-label-sm text-light-primary dark:text-dark-primary shrink-0">
            {project.mockupBadge}
          </span>
        </div>
        <div
          data-reveal-media
          className="relative p-gutter-lg min-h-48 flex flex-col justify-between gap-gutter-md tech-grid group-hover:scale-[1.02] transition-transform duration-surface-enter ease-surface-enter"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-electric-lavender/10 via-transparent to-soft-periwinkle/10 pointer-events-none" />
          <div className="relative grid grid-cols-12 gap-gutter-sm items-center">
            <div className="col-span-7 flex flex-col gap-gutter-xs p-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container">
              <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">
                LangChain Schema
              </span>
              <div className="h-2.5 w-3/4 rounded-sm bg-light-surface-container-high dark:bg-dark-surface-container-high" />
              <div className="h-2.5 w-full rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container-low" />
              <div className="h-2.5 w-2/3 rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container-low" />
            </div>
            <div className="col-span-5 flex flex-col gap-gutter-xs p-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container">
              <span className="font-label text-label-sm text-light-secondary dark:text-dark-secondary">
                JWT Auth
              </span>
              <div className="h-6 rounded-sm border border-light-primary/40 dark:border-dark-primary/40 bg-light-primary/10 dark:bg-dark-primary/10 flex items-center px-gutter-xs">
                <span className="font-label text-label-sm text-light-primary dark:text-dark-primary truncate">
                  React Hook Form
                </span>
              </div>
            </div>
          </div>
          <div className="relative flex items-end justify-between gap-gutter-sm">
            <div>
              <p className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                {project.shortName}
              </p>
              <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {project.subtitle}
              </p>
            </div>
            <span className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container font-label text-label-sm text-light-primary dark:text-dark-primary border border-light-outline-variant dark:border-dark-outline-variant shrink-0">
              MERN · AI
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (project.mockupType === 'aegisvision') {
    return (
      <div className="relative overflow-hidden rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
        <div className="flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest">
          <BrowserDots />
          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
            {project.mockupUrl}
          </span>
          <span className="font-label text-label-sm text-light-secondary dark:text-dark-secondary tabular-nums shrink-0">
            {project.mockupBadge}
          </span>
        </div>
        <div
          data-reveal-media
          className="relative p-gutter-lg min-h-48 flex flex-col justify-between gap-gutter-md tech-grid group-hover:scale-[1.02] transition-transform duration-surface-enter ease-surface-enter"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-soft-periwinkle/15 via-transparent to-electric-lavender/10 pointer-events-none" />
          <div className="relative grid grid-cols-3 gap-gutter-xs">
            <div className="p-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">01 CV</span>
              <span className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">YOLOv8</span>
            </div>
            <div className="p-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-secondary dark:text-dark-secondary">02 API</span>
              <span className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">FastAPI</span>
            </div>
            <div className="p-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">03 Proof</span>
              <span className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">SHA-256</span>
            </div>
          </div>
          <div className="relative flex flex-wrap items-end justify-between gap-gutter-sm">
            <div className="min-w-0">
              <p className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                {project.shortName}
              </p>
              <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {project.subtitle}
              </p>
            </div>
            <span className="shrink-0 px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container font-label text-label-sm text-light-secondary dark:text-dark-secondary border border-light-outline-variant dark:border-dark-outline-variant">
              ESCI2027 CMT
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (project.mockupType === 'shivanjali') {
    return (
      <div className="relative overflow-hidden rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
        <div className="flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest">
          <BrowserDots />
          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
            {project.mockupUrl}
          </span>
          <span className="font-label text-label-sm text-light-primary dark:text-dark-primary shrink-0">
            {project.mockupBadge}
          </span>
        </div>
        <div
          data-reveal-media
          className="relative p-gutter-lg min-h-48 flex flex-col justify-between gap-gutter-md tech-grid group-hover:scale-[1.02] transition-transform duration-surface-enter ease-surface-enter"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-electric-lavender/10 via-transparent to-soft-periwinkle/10 pointer-events-none" />
          <svg
            className="absolute right-4 bottom-2 w-32 h-28 text-light-primary/20 dark:text-dark-primary/20 pointer-events-none"
            viewBox="0 0 128 104"
            fill="none"
            aria-hidden="true"
          >
            <path d="M12 92H116" stroke="currentColor" strokeWidth="1.25" />
            <rect x="20" y="34" width="38" height="58" stroke="currentColor" strokeWidth="1.25" />
            <rect x="58" y="18" width="46" height="74" stroke="currentColor" strokeWidth="1.25" />
            <path d="M70 34H92M70 48H92M70 62H92M30 48H48M30 62H48" stroke="currentColor" strokeWidth="1.25" />
          </svg>
          <div className="relative flex flex-wrap items-center gap-gutter-xs">
            <span className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
              Responsive Listings
            </span>
            <span className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm text-light-secondary dark:text-dark-secondary">
              Supabase
            </span>
          </div>
          <div className="relative">
            <p className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              {project.shortName}
            </p>
            <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {project.subtitle}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (project.mockupType === 'audittrail') {
    return (
      <div className="relative overflow-hidden rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
        <div className="flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest">
          <BrowserDots />
          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
            {project.mockupUrl}
          </span>
          <span className="font-label text-label-sm text-light-primary dark:text-dark-primary shrink-0">
            {project.mockupBadge}
          </span>
        </div>
        <div
          data-reveal-media
          className="relative p-gutter-lg min-h-48 flex flex-col justify-between gap-gutter-md tech-grid group-hover:scale-[1.02] transition-transform duration-surface-enter ease-surface-enter"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-soft-periwinkle/10 via-transparent to-electric-lavender/10 pointer-events-none" />
          <div className="relative flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between p-gutter-xs px-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container">
              <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">
                Container Event Log
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Synced
              </span>
            </div>
            <div className="flex items-center justify-between p-gutter-xs px-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container">
              <span className="font-label text-label-sm text-light-secondary dark:text-dark-secondary">
                Workflow State
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                MongoDB
              </span>
            </div>
          </div>
          <div className="relative">
            <p className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              {project.shortName}
            </p>
            <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {project.subtitle}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

function FeaturedProjectCard({
  project,
  delayMs,
  onOpenCaseStudy,
}: {
  project: ProjectItem;
  delayMs?: number;
  onOpenCaseStudy: (id: string) => void;
}) {
  return (
    <article
      data-reveal
      data-project-card
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className="group h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container shadow-sm hover:border-light-primary dark:hover:border-dark-primary hover:-translate-y-0.5 hover:shadow-lg transition-[transform,box-shadow,border-color] duration-surface-enter ease-surface-enter is-visible"
    >
      <div className="flex flex-col gap-gutter-md">
        <ProjectMockup project={project} />

        <header className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm uppercase text-light-primary dark:text-dark-primary">
            {project.categoryLabel}
          </span>
          <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            {project.title}
          </h3>
        </header>

        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {project.description}
        </p>

        {project.pipelineNote && (
          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {project.pipelineNote}
          </p>
        )}

        {project.researchNote && (
          <p className="font-body text-body-sm text-light-secondary dark:text-dark-secondary">
            {project.researchNote}
          </p>
        )}

        {project.footnote && (
          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {project.footnote}
          </p>
        )}

        <div data-stagger-tags className="flex flex-wrap gap-gutter-xs">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container-low font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <footer className="flex flex-wrap items-center gap-gutter-sm pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant">
        {project.links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={
              link.variant === 'primary'
                ? 'group/link inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-body text-label-lg hover:bg-light-primary-container dark:hover:bg-dark-primary-container dark:hover:text-dark-on-primary-container transition-colors duration-state-change whitespace-nowrap shrink-0'
                : 'group/link inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-label-lg hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-colors duration-state-change whitespace-nowrap shrink-0'
            }
          >
            <span>{link.label}</span>
            {link.icon === 'external' && (
              <ExternalLink
                className="w-4 h-4 group-hover/link:translate-x-0.5 transition-transform duration-state-change"
                aria-hidden="true"
              />
            )}
          </a>
        ))}

        {project.caseStudyId && (
          <button
            type="button"
            onClick={() => onOpenCaseStudy(project.caseStudyId!)}
            className="group/case inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-sm font-label text-label-md text-light-primary dark:text-dark-primary hover:underline ml-auto cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Case Study</span>
            <ArrowRight
              className="w-4 h-4 group-hover/case:translate-x-1 transition-transform duration-state-change"
              aria-hidden="true"
            />
          </button>
        )}

        {project.footerNote && project.links.length === 0 && (
          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {project.footerNote}
          </span>
        )}
      </footer>
    </article>
  );
}

function SecondaryProjectCard({
  project,
  delayMs,
}: {
  project: ProjectItem;
  delayMs?: number;
}) {
  if (project.mockupType === 'devfolio') {
    return (
      <article
        data-reveal
        data-project-card
        style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
        className="group h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container hover:border-light-primary dark:hover:border-dark-primary hover:-translate-y-0.5 hover:shadow-lg transition-[transform,box-shadow,border-color] duration-surface-enter ease-surface-enter is-visible"
      >
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-md items-center">
          {/* Realistic Smartphone Mockup */}
          <div className="sm:col-span-5 flex justify-center">
            <div
              data-reveal-media
              className="w-52 rounded-lg border-2 border-light-outline dark:border-dark-outline bg-light-surface-container-low dark:bg-dark-surface-container-lowest p-2 shadow-md group-hover:scale-[1.03] transition-transform duration-surface-enter ease-surface-enter"
            >
              <div className="flex items-center justify-center gap-1.5 pb-1.5" aria-hidden="true">
                <span className="w-8 h-1 rounded-full bg-light-outline-variant dark:bg-dark-outline-variant" />
              </div>
              <div className="rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container p-2.5 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-headline text-label-sm text-light-primary dark:text-dark-primary">
                    DevFolio
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    RN
                  </span>
                </div>
                <div className="p-1.5 rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant">
                  <p className="font-title text-label-sm text-light-on-surface dark:text-dark-on-surface">
                    ProjectCard
                  </p>
                  <p className="font-body text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    useState · Pressable
                  </p>
                </div>
                <div className="flex items-center justify-between gap-1.5 pt-1 border-t border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  <span className="text-light-primary dark:text-dark-primary">Home</span>
                  <span>About</span>
                  <span>Work</span>
                  <span>Mail</span>
                </div>
              </div>
            </div>
          </div>

          <div className="sm:col-span-7 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase text-light-primary dark:text-dark-primary">
              {project.categoryLabel}
            </span>
            <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              {project.title}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {project.description}
            </p>
            <div data-stagger-tags className="flex flex-wrap gap-gutter-xs pt-gutter-xs">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container-low font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <footer className="pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant">
          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {project.footerNote}
          </span>
        </footer>
      </article>
    );
  }

  return (
    <article
      data-reveal
      data-project-card
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className="group h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container hover:border-light-primary dark:hover:border-dark-primary hover:-translate-y-0.5 hover:shadow-lg transition-[transform,box-shadow,border-color] duration-surface-enter ease-surface-enter is-visible"
    >
      <div className="flex flex-col gap-gutter-sm">
        {project.mockupType === 'restaurant' && (
          <div className="flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-xs rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low mb-gutter-xs">
            <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <span className="w-2 h-2 rounded-full bg-light-outline-variant dark:bg-dark-outline" />
              <span className="w-2 h-2 rounded-full bg-light-secondary dark:bg-dark-secondary" />
              <span className="w-2 h-2 rounded-full bg-light-primary dark:bg-dark-primary" />
            </div>
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
              {project.mockupUrl}
            </span>
          </div>
        )}

        <span className="font-label text-label-sm uppercase text-light-primary dark:text-dark-primary">
          {project.categoryLabel}
        </span>
        <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
          {project.title}
        </h3>
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {project.description}
        </p>

        {project.links.length > 0 && (
          <div className="flex flex-wrap gap-gutter-xs pt-gutter-xs">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container-low font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {project.links.length > 0 ? (
        <footer className="flex flex-wrap items-center gap-gutter-sm pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant">
          {project.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={
                link.variant === 'primary'
                  ? 'group/link inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-body text-label-lg hover:bg-light-primary-container dark:hover:bg-dark-primary-container dark:hover:text-dark-on-primary-container transition-colors duration-state-change whitespace-nowrap shrink-0'
                  : 'inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-label-lg hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-colors duration-state-change whitespace-nowrap shrink-0'
              }
            >
              <span>{link.label}</span>
              {link.icon === 'external' && (
                <ExternalLink
                  className="w-4 h-4 group-hover/link:translate-x-0.5 transition-transform duration-state-change"
                  aria-hidden="true"
                />
              )}
            </a>
          ))}
        </footer>
      ) : (
        <footer className="flex flex-wrap gap-gutter-xs pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container-low font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
            >
              {tag}
            </span>
          ))}
        </footer>
      )}
    </article>
  );
}

export function ProjectsSection({ onOpenCaseStudy }: ProjectsSectionProps) {
  const [selectedFilter, setSelectedFilter] = useState<ProjectCategory>('all');

  const matchesFilter = (project: ProjectItem) =>
    selectedFilter === 'all' || project.categories.includes(selectedFilter);

  const featuredProjects = PROJECTS.filter((p) => p.featured && matchesFilter(p));
  const secondaryProjects = PROJECTS.filter((p) => !p.featured && matchesFilter(p));

  return (
    <section
      id="projects"
      className="border-b border-light-outline-variant dark:border-dark-outline-variant py-section-sm lg:py-section-lg bg-light-surface-container-low dark:bg-dark-surface-container-low"
    >
      <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span
              data-reveal
              className="font-label text-label-md uppercase text-light-primary dark:text-dark-primary"
            >
              Selected Engineering Work
            </span>
            <h2
              data-reveal
              style={{ transitionDelay: '60ms' }}
              className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface"
            >
              Featured Projects
            </h2>
            <p
              data-reveal
              style={{ transitionDelay: '140ms' }}
              className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant"
            >
              Full-stack applications, AI-integrated systems, mobile interfaces, and backend engineering projects.
            </p>
          </div>

          {/* Interactive Category Filter Chips */}
          <div
            data-reveal
            style={{ transitionDelay: '180ms' }}
            className="flex flex-wrap items-center gap-gutter-sm"
            role="group"
            aria-label="Filter projects by category"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = selectedFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedFilter(opt.id)}
                  className={`px-gutter-md py-gutter-xs rounded-sm font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary'
                      : 'border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Primary Featured Projects */}
        {featuredProjects.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch">
            {featuredProjects.map((project, idx) => (
              <FeaturedProjectCard
                key={project.id}
                project={project}
                delayMs={idx % 2 === 1 ? 80 : 0}
                onOpenCaseStudy={onOpenCaseStudy}
              />
            ))}
          </div>
        )}

        {/* Secondary Projects */}
        {secondaryProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {secondaryProjects.map((project, idx) => (
              <SecondaryProjectCard
                key={project.id}
                project={project}
                delayMs={idx % 2 === 1 ? 80 : 0}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
