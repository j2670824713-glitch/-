import type { Locale, SectionId } from '../types';
import { LOCALE_LABELS, type UiCopy } from '../data/uiStrings';

interface FooterProps {
  copy: UiCopy;
  locale: Locale;
  onChangeLocale: (next: Locale) => void;
  onNavigate: (section: SectionId) => void;
}

const LOCALES: Locale[] = ['zh', 'en', 'ja', 'ko'];
const SECTIONS: SectionId[] = ['home', 'books', 'news', 'counseling', 'videos', 'relief'];

export function Footer({ copy, locale, onChangeLocale, onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#DDD5C7] bg-[#F2EDE4]/65 mt-20">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-3">
            <p className="font-serif text-2xl font-semibold text-[#1C1917]">
              {copy.brandTitle}
            </p>
            <p className="text-sm text-[#57534E] leading-relaxed max-w-md">
              {copy.footer.disclaimer}
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-medium text-[#78716C]">{copy.footer.sectionsHeading}</p>
            <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
              {SECTIONS.map((section) => (
                <button
                  key={section}
                  type="button"
                  onClick={() => onNavigate(section)}
                  className="text-left text-[#57534E] hover:text-[#1C1917] transition-colors cursor-pointer"
                >
                  {copy.nav[section]}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-medium text-[#78716C]">{copy.footer.languageHeading}</p>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
              {LOCALES.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => onChangeLocale(loc)}
                  className={`cursor-pointer transition-colors ${
                    loc === locale
                      ? 'text-[#1C1917] font-semibold underline underline-offset-4'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {LOCALE_LABELS[loc]}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#DDD5C7] text-xs text-[#78716C]">
          {copy.footer.rights}
        </div>
      </div>
    </footer>
  );
}
