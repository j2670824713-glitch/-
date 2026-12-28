import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { SectionId } from '../types';
import type { UiCopy } from '../data/uiStrings';

interface HeaderProps {
  copy: UiCopy;
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
  onOpenSos: () => void;
}

const NAV_ITEMS: SectionId[] = ['books', 'news', 'counseling', 'videos', 'relief'];

export function Header({ copy, activeSection, onNavigate, onOpenSos }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (section: SectionId) => {
    onNavigate(section);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-[#DDD5C7]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
        >
          {copy.brandTitle}
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]"
        >
          {NAV_ITEMS.map((section) => {
            const isActive = activeSection === section;
            return (
              <button
                key={section}
                type="button"
                onClick={() => handleSelect(section)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#1C1917] after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-[#1C1917]'
                    : 'hover:text-[#1C1917]'
                }`}
              >
                {copy.nav[section]}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenSos();
            }}
            className="px-4 py-2 text-xs sm:text-sm font-medium text-[#FBF9F5] bg-[#1F5242] hover:bg-[#184134] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copy.sosButton}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? copy.common.close : 'Menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#1C1917] hover:bg-[#F2EDE4] rounded-md transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="md:hidden border-t border-[#DDD5C7] bg-[#FBF9F5] px-5 py-3"
        >
          <div className="flex flex-col divide-y divide-[#E8E0D2]">
            {(['home', ...NAV_ITEMS] as SectionId[]).map((section) => {
              const isActive = activeSection === section;
              return (
                <button
                  key={section}
                  type="button"
                  onClick={() => handleSelect(section)}
                  className={`py-3 text-left text-base flex items-center justify-between cursor-pointer ${
                    isActive ? 'font-semibold text-[#1C1917]' : 'text-[#57534E]'
                  }`}
                >
                  <span>{copy.nav[section]}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
