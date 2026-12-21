import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

interface SiteHeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  activeSection: string;
  isScrolled: boolean;
  onNavigate: (sectionId: string) => void;
}

export function SiteHeader({
  isDark,
  onToggleTheme,
  activeSection,
  isScrolled,
  onNavigate,
}: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [iconRotated, setIconRotated] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handleThemeClick = () => {
    onToggleTheme();
    setIconRotated(true);
    window.setTimeout(() => setIconRotated(false), 260);
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      id="site-header"
      className={`sticky top-0 z-40 bg-light-surface dark:bg-dark-surface border-b transition-[shadow,border-color] duration-state-change ${
        isScrolled
          ? 'shadow-sm border-light-outline-variant dark:border-dark-outline-variant'
          : 'border-light-outline-variant/60 dark:border-dark-outline-variant/60'
      }`}
    >
      <div className="max-w-6xl mx-auto px-page-margin h-16 flex items-center justify-between gap-gutter-md">
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="flex items-center gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded group whitespace-nowrap shrink-0"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container font-headline text-title-lg text-light-primary dark:text-dark-primary group-hover:border-light-primary dark:group-hover:border-dark-primary transition-colors duration-state-change">
            {PROFILE.initials}
          </span>
          <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface hidden sm:inline">
            {PROFILE.name}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-gutter-lg">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                data-active={isActive ? 'true' : 'false'}
                aria-current={isActive ? 'location' : undefined}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`nav-link font-body text-label-lg whitespace-nowrap shrink-0 hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change ${
                  isActive
                    ? 'text-light-on-surface dark:text-dark-on-surface'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            id="theme-toggle"
            type="button"
            onClick={handleThemeClick}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high hover:border-light-primary dark:hover:border-dark-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary transition-colors duration-state-change ease-state-change"
          >
            <span
              className="inline-flex transition-transform duration-250 ease-out"
              style={{ transform: iconRotated ? 'rotate(180deg)' : 'rotate(0deg)' }}
            >
              {isDark ? <Sun className="w-5 h-5" aria-hidden="true" /> : <Moon className="w-5 h-5" aria-hidden="true" />}
            </span>
          </button>

          <button
            id="mobile-menu-btn"
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface px-page-margin py-gutter-lg"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-gutter-md">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`font-body text-body-lg py-gutter-xs ${
                    isActive
                      ? 'text-light-on-surface dark:text-dark-on-surface font-medium'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
