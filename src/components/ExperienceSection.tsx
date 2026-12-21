import { ArrowUpRight } from 'lucide-react';
import { EXPERIENCES, type ExperienceItem } from '../data/portfolioData';

interface ExperienceSectionProps {
  onOpenCaseStudy: (id: string) => void;
}

function ExperienceCard({
  item,
  delayMs,
  onOpenCaseStudy,
  compact = false,
}: {
  item: ExperienceItem;
  delayMs?: number;
  onOpenCaseStudy: (id: string) => void;
  compact?: boolean;
}) {
  return (
    <div
      data-reveal
      className="relative"
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {item.showDot && (
        <span
          data-timeline-dot
          aria-hidden="true"
          className={`absolute -left-8 lg:-left-10 top-6 w-3 h-3 rounded-full ring-4 ring-light-surface dark:ring-dark-surface ${
            item.dotColor === 'primary'
              ? 'bg-light-primary dark:bg-dark-primary'
              : 'bg-light-secondary dark:bg-dark-secondary'
          }`}
        />
      )}

      <article
        className={`${
          compact ? 'h-full' : ''
        } flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low hover:border-light-primary dark:hover:border-dark-primary shadow-sm transition-colors duration-state-change`}
      >
        <div className="flex flex-col gap-gutter-md">
          <header className="flex flex-wrap items-start justify-between gap-gutter-sm pb-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant">
            <div>
              <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                {item.company}
              </h3>
              <p className="font-body text-body-md text-light-primary dark:text-dark-primary">
                {item.role}
              </p>
            </div>
            <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              {item.period}
            </span>
          </header>

          {item.subProjects ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
              {item.subProjects.map((sub) => (
                <div key={sub.name}>
                  <h4 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface mb-gutter-xs">
                    {sub.name}
                  </h4>
                  <ul className="flex flex-col gap-gutter-xs text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant list-disc pl-gutter-md">
                    {sub.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : item.summary && item.bullets ? (
            <div className="flex flex-col gap-gutter-sm">
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {item.summary}
              </p>
              <ul
                className={`grid grid-cols-1 ${
                  item.bulletColumns === 3 ? 'sm:grid-cols-3' : ''
                } gap-gutter-xs text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant list-disc pl-gutter-md`}
              >
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ) : item.bullets ? (
            <ul className="flex flex-col gap-gutter-xs text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant list-disc pl-gutter-md">
              {item.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          ) : item.summary ? (
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {item.summary}
            </p>
          ) : null}
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant">
          <div className="flex flex-wrap gap-gutter-xs">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
              >
                {tag}
              </span>
            ))}
          </div>

          {item.caseStudyId && (
            <button
              type="button"
              onClick={() => onOpenCaseStudy(item.caseStudyId!)}
              className="group inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary dark:text-dark-primary hover:underline cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>FormaAI Case Study</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          )}
        </footer>
      </article>
    </div>
  );
}

export function ExperienceSection({ onOpenCaseStudy }: ExperienceSectionProps) {
  const [axlero, codveda, svavas, microIt] = EXPERIENCES;

  return (
    <section
      id="experience"
      className="border-b border-light-outline-variant dark:border-dark-outline-variant py-section-sm lg:py-section-lg"
    >
      <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span
            data-reveal
            className="font-label text-label-md uppercase text-light-primary dark:text-dark-primary"
          >
            Experience
          </span>
          <h2
            data-reveal
            style={{ transitionDelay: '60ms' }}
            className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface"
          >
            Internship Timeline
          </h2>
          <p
            data-reveal
            style={{ transitionDelay: '140ms' }}
            className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant"
          >
            Practical engineering internships across MERN-stack web applications, Java programming, and frontend UI implementation.
          </p>
        </div>

        <div className="relative border-l border-light-outline-variant dark:border-dark-outline-variant pl-gutter-lg lg:pl-gutter-xl flex flex-col gap-gutter-lg">
          <ExperienceCard item={axlero} onOpenCaseStudy={onOpenCaseStudy} />
          <ExperienceCard item={codveda} delayMs={80} onOpenCaseStudy={onOpenCaseStudy} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            <ExperienceCard item={svavas} delayMs={140} onOpenCaseStudy={onOpenCaseStudy} compact />
            <ExperienceCard item={microIt} delayMs={200} onOpenCaseStudy={onOpenCaseStudy} compact />
          </div>
        </div>
      </div>
    </section>
  );
}
