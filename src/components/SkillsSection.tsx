import { BrainCircuit, Database, Globe, Server, Terminal, Wrench } from 'lucide-react';
import { SKILL_GROUPS, type SkillGroup } from '../data/portfolioData';

function SkillIcon({ icon }: { icon: SkillGroup['icon'] }) {
  const cls = 'w-5 h-5 text-light-primary dark:text-dark-primary shrink-0';
  switch (icon) {
    case 'terminal':
      return <Terminal className={cls} aria-hidden="true" />;
    case 'globe':
      return <Globe className={cls} aria-hidden="true" />;
    case 'server':
      return <Server className={cls} aria-hidden="true" />;
    case 'database':
      return <Database className={cls} aria-hidden="true" />;
    case 'brain':
      return <BrainCircuit className={cls} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={cls} aria-hidden="true" />;
  }
}

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-light-outline-variant dark:border-dark-outline-variant py-section-sm lg:py-section-lg"
    >
      <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div data-reveal className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-label text-label-md uppercase text-light-primary dark:text-dark-primary">
            Capabilities
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Technical Skills
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {SKILL_GROUPS.map((group, idx) => (
            <div
              key={group.id}
              data-reveal
              style={{ transitionDelay: `${(idx % 3) * 60}ms` }}
              className="p-gutter-lg rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low hover:border-light-primary/60 dark:hover:border-dark-primary/60 transition-colors duration-state-change flex flex-col gap-gutter-md"
            >
              <div className="flex items-center gap-gutter-sm">
                <SkillIcon icon={group.icon} />
                <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  {group.title}
                </h3>
              </div>
              <div data-stagger-tags className="flex flex-wrap gap-gutter-xs">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-gutter-sm py-gutter-xs rounded-sm border border-transparent hover:border-light-outline-variant dark:hover:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container font-label text-label-md text-light-on-surface dark:text-dark-on-surface transition-colors duration-state-change"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
