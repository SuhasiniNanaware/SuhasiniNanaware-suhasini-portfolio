import { GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-light-outline-variant dark:border-dark-outline-variant py-section-sm lg:py-section-lg bg-light-surface-container-low dark:bg-dark-surface-container-low"
    >
      <div className="max-w-6xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
        {/* Education */}
        <div data-reveal className="flex flex-col gap-gutter-md">
          <span className="font-label text-label-md uppercase text-light-primary dark:text-dark-primary">
            Education
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Academic Background
          </h2>
          <article className="h-full p-gutter-lg rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low flex flex-col justify-between gap-gutter-md shadow-sm">
            <div className="flex items-start justify-between gap-gutter-md">
              <div>
                <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  {PROFILE.institution}
                </h3>
                <p className="font-body text-body-md text-light-primary dark:text-dark-primary">
                  {PROFILE.degreeLong}
                </p>
              </div>
              <GraduationCap
                className="w-6 h-6 text-light-primary dark:text-dark-primary shrink-0"
                aria-hidden="true"
              />
            </div>
            <div className="grid grid-cols-2 gap-gutter-md pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant">
              <div>
                <p className="font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Expected Graduation
                </p>
                <p className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  {PROFILE.graduationYear}
                </p>
              </div>
              <div>
                <p className="font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  CGPA
                </p>
                <p className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  {PROFILE.cgpa}
                </p>
              </div>
            </div>
          </article>
        </div>

        {/* Languages & International Interest */}
        <div
          data-reveal
          style={{ transitionDelay: '80ms' }}
          className="flex flex-col gap-gutter-md"
        >
          <span className="font-label text-label-md uppercase text-light-primary dark:text-dark-primary">
            Global Readiness
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Languages &amp; International Interest
          </h2>
          <article className="h-full p-gutter-lg rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low flex flex-col justify-between gap-gutter-md shadow-sm">
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                Japanese Language Study
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                JLPT N5 examination attempted (result pending). Currently progressing towards JLPT N4.
              </p>
            </div>
            <div className="pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant">
              <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface text-pretty">
                Actively preparing for international software engineering opportunities, including engineering roles with Japanese technology companies recruiting international graduates.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
