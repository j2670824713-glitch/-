import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type { Locale, NewsArticle } from '../types';
import type { UiCopy } from '../data/uiStrings';
import { filterNews } from '../utils/logic';

interface NewsViewProps {
  copy: UiCopy;
  locale: Locale;
  articles: NewsArticle[];
  activeArticle: NewsArticle | null;
  onSelectArticle: (article: NewsArticle | null) => void;
}

const CATEGORIES: ('all' | NewsArticle['category'])[] = [
  'all',
  'archive',
  'clinical',
  'symposium',
  'essay',
];

export function NewsView({
  copy,
  locale,
  articles,
  activeArticle,
  onSelectArticle,
}: NewsViewProps) {
  const [category, setCategory] = useState<'all' | NewsArticle['category']>('all');

  useEffect(() => {
    if (!activeArticle) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onSelectArticle(null);
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [activeArticle, onSelectArticle]);

  const filtered = filterNews(articles, category);
  const lead = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div className="space-y-10 pt-4">
      <div className="space-y-3 border-b border-[#DDD5C7] pb-7">
        <p className="text-xs text-[#1E3A8A] font-medium tracking-wide">{copy.news.kicker}</p>
        <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1C1917]">
          {copy.news.title}
        </h1>
        <p className="text-base text-[#57534E] max-w-2xl leading-relaxed">{copy.news.subtitle}</p>
      </div>

      {/* Category Filter */}
      <div
        role="tablist"
        aria-label="Filter journal categories"
        className="inline-flex items-center gap-1 p-1 bg-[#F2EDE4] rounded-lg overflow-x-auto no-scrollbar"
      >
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              {copy.news.categories[cat]}
            </button>
          );
        })}
      </div>

      {/* Lead Story */}
      {lead && (
        <button
          type="button"
          onClick={() => onSelectArticle(lead)}
          className="group w-full text-left grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border-b border-[#DDD5C7] pb-10 cursor-pointer"
        >
          {lead.heroImage && (
            <div className="lg:col-span-6 overflow-hidden border border-[#DDD5C7] bg-[#F2EDE4] aspect-[4/3] lg:aspect-auto">
              <img
                src={lead.heroImage}
                alt={lead.title[locale]}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
          )}
          <div className={`${lead.heroImage ? 'lg:col-span-6' : 'lg:col-span-12'} flex flex-col justify-center space-y-4`}>
            <p className="text-xs text-[#78716C] tabular-nums">
              <span>{copy.news.leadLabel}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>{lead.issueNo}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>{lead.date}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>{lead.readTimeMin} {copy.common.minutes}</span>
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight group-hover:text-[#1E3A8A] transition-colors">
              {lead.title[locale]}
            </h2>
            <p className="text-base text-[#57534E] leading-relaxed max-w-2xl">
              {lead.deck[locale]}
            </p>
            <p className="text-sm font-medium text-[#1C1917] pt-2">{copy.common.readMore} →</p>
          </div>
        </button>
      )}

      {/* Archive Dispatch Rows */}
      <div className="divide-y divide-[#DDD5C7]">
        {rest.map((article) => (
          <button
            key={article.id}
            type="button"
            onClick={() => onSelectArticle(article)}
            className="group w-full py-7 text-left grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline cursor-pointer"
          >
            <div className="md:col-span-3 text-xs text-[#78716C] tabular-nums space-y-1">
              <p className="font-medium text-[#1C1917]">{copy.news.categories[article.category]}</p>
              <p>
                {article.date} · {article.readTimeMin} {copy.common.minutes}
              </p>
            </div>
            <div className="md:col-span-7 space-y-2">
              <h3 className="font-serif text-2xl font-semibold text-[#1C1917] leading-snug group-hover:text-[#1E3A8A] transition-colors">
                {article.title[locale]}
              </h3>
              <p className="text-sm text-[#57534E] leading-relaxed">{article.deck[locale]}</p>
            </div>
            <div className="md:col-span-2 md:text-right text-sm font-medium text-[#1C1917] group-hover:text-[#1E3A8A]">
              {copy.common.readMore}
            </div>
          </button>
        ))}
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1C1917]/70 backdrop-blur-xs"
          onClick={() => onSelectArticle(null)}
        >
          <article
            className="w-full max-w-3xl bg-[#FBF9F5] border border-[#DDD5C7] rounded-lg overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#FBF9F5] border-b border-[#DDD5C7]">
              <p className="text-xs text-[#78716C] tabular-nums">
                {activeArticle.issueNo} · {activeArticle.date}
              </p>
              <button
                type="button"
                onClick={() => onSelectArticle(null)}
                aria-label={copy.common.close}
                className="inline-flex items-center justify-center w-9 h-9 text-[#57534E] hover:text-[#1C1917] hover:bg-[#F2EDE4] rounded-md cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 sm:px-10 py-8 sm:py-10 space-y-6">
              <div className="space-y-3 border-b border-[#DDD5C7] pb-6">
                <p className="text-xs font-medium text-[#1E3A8A]">
                  {copy.news.categories[activeArticle.category]} · {activeArticle.author[locale]}
                </p>
                <h2
                  id="article-modal-title"
                  className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight"
                >
                  {activeArticle.title[locale]}
                </h2>
                <p className="text-base text-[#57534E] leading-relaxed">
                  {activeArticle.deck[locale]}
                </p>
              </div>

              {activeArticle.heroImage && (
                <div className="aspect-[16/10] overflow-hidden border border-[#DDD5C7] bg-[#F2EDE4]">
                  <img
                    src={activeArticle.heroImage}
                    alt={activeArticle.title[locale]}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="space-y-5 max-w-prose text-[16px] text-[#1C1917]/90 leading-[1.85]">
                {activeArticle.body[locale].map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-6 border-t border-[#DDD5C7] space-y-2">
                <h3 className="text-xs font-medium text-[#78716C]">
                  {copy.news.citationsLabel}
                </h3>
                <ol className="list-decimal list-inside text-xs text-[#57534E] space-y-1.5 leading-relaxed">
                  {activeArticle.citations[locale].map((cite) => (
                    <li key={cite}>{cite}</li>
                  ))}
                </ol>
              </div>
            </div>
          </article>
        </div>
      )}
    </div>
  );
}
