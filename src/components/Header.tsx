import React from 'react';
import { Download, Menu, Moon, Sun } from 'lucide-react';
import { NAV_LINKS } from '../data/portfolioData';

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenCvModal: () => void;
  onOpenMobileMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  isDark,
  onToggleTheme,
  onOpenCvModal,
  onOpenMobileMenu,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-sm border-b border-light-outline-variant dark:border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
        <a
          href="#home"
          className="flex items-center gap-2.5 shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-sm bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-headline text-base font-semibold tracking-tight">
            FL
          </span>
          <span className="font-headline text-base font-semibold text-light-primary dark:text-dark-primary tracking-tight">
            Farhana Afrin Lija
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-4"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-xs font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary hover:underline underline-offset-4 decoration-accent transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            id="theme-toggle"
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface hover:border-accent transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-accent" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCvModal}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-body text-xs font-medium transition-colors duration-150 hover:bg-light-primary-container dark:hover:bg-dark-secondary whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download CV</span>
          </button>

          <button
            id="mobile-menu-open"
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-accent transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
};
