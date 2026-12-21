import { Check, Globe } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-light-outline-variant dark:border-dark-outline-variant py-section-sm lg:py-section-lg bg-light-surface-container-low dark:bg-dark-surface-container-low"
    >
      <div className="max-w-6xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        <div data-reveal className="lg:col-span-4 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md uppercase text-light-primary dark:text-dark-primary">
            About
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
            Engineering ideas into practical solutions.
          </h2>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
          <p
            data-reveal
            style={{ transitionDelay: '90ms' }}
            className="font-body text-body-lg text-light-on-surface dark:text-dark-on-surface max-w-prose text-pretty"
          >
            {PROFILE.aboutLead}
          </p>

          <blockquote
            data-reveal
            style={{ transitionDelay: '170ms' }}
            className="p-gutter-lg rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container"
          >
            <p className="font-editorial italic text-editorial-md text-light-on-surface dark:text-dark-on-surface text-pretty">
              {PROFILE.aboutQuote}
            </p>
          </blockquote>

          <div
            data-reveal
            style={{ transitionDelay: '240ms' }}
            className="flex flex-col gap-gutter-md"
          >
            <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
              Areas of Engineering Interest
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
              {PROFILE.interests.map((item) => (
                <li
                  key={item.label}
                  className={`flex items-center gap-gutter-sm text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant ${
                    item.icon === 'globe' ? 'sm:col-span-2' : ''
                  }`}
                >
                  {item.icon === 'globe' ? (
                    <Globe className="w-4 h-4 shrink-0 text-light-primary dark:text-dark-primary" aria-hidden="true" />
                  ) : (
                    <Check className="w-4 h-4 shrink-0 text-light-primary dark:text-dark-primary" aria-hidden="true" />
                  )}
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
