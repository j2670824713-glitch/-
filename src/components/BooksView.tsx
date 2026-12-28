import { useEffect, useState } from 'react';
import { Bookmark, BookmarkCheck, Search, X } from 'lucide-react';
import type { BookEntry, Locale, ThinkerFilter } from '../types';
import type { UiCopy } from '../data/uiStrings';
import { filterBooks } from '../utils/logic';
import { BookCoverArtwork } from './BookCoverArtwork';

interface BooksViewProps {
  copy: UiCopy;
  locale: Locale;
  books: BookEntry[];
  savedBookIds: string[];
  bookNotes: Record<string, string>;
  activeBook: BookEntry | null;
  onSelectBook: (book: BookEntry | null) => void;
  onToggleSaveBook: (bookId: string) => void;
  onUpdateNote: (bookId: string, note: string) => void;
}

export function BooksView({
  copy,
  locale,
  books,
  savedBookIds,
  bookNotes,
  activeBook,
  onSelectBook,
  onToggleSaveBook,
  onUpdateNote,
}: BooksViewProps) {
  const [thinkerFilter, setThinkerFilter] = useState<ThinkerFilter>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!activeBook) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onSelectBook(null);
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [activeBook, onSelectBook]);

  const filtered = filterBooks(books, thinkerFilter, query, savedBookIds, locale);
  const filters: { id: ThinkerFilter; label: string }[] = [
    { id: 'all', label: copy.common.all },
    { id: 'jung', label: copy.common.jung },
    { id: 'freud', label: copy.common.freud },
    { id: 'saved', label: `${copy.books.savedCountLabel} (${savedBookIds.length})` },
  ];

  return (
    <div className="space-y-10 pt-4">
      <div className="space-y-3 border-b border-[#DDD5C7] pb-7">
        <p className="text-xs text-[#9A3412] font-medium tracking-wide">{copy.books.kicker}</p>
        <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1C1917]">
          {copy.books.title}
        </h1>
        <p className="text-base text-[#57534E] max-w-2xl leading-relaxed">
          {copy.books.subtitle}
        </p>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter monographs"
          className="inline-flex items-center gap-1 p-1 bg-[#F2EDE4] rounded-lg overflow-x-auto no-scrollbar"
        >
          {filters.map((item) => {
            const active = thinkerFilter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setThinkerFilter(item.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-80">
          <Search
            className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={copy.common.searchPlaceholder}
            aria-label={copy.common.searchPlaceholder}
            className="w-full pl-9 pr-9 py-2.5 text-sm bg-[#FBF9F5] border border-[#DDD5C7] rounded-md text-[#1C1917] placeholder:text-[#78716C] focus:border-[#1C1917]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={copy.common.clearSearch}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#78716C] hover:text-[#1C1917] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Monograph Catalog Grid */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center space-y-4 border border-dashed border-[#DDD5C7] bg-[#F2EDE4]/40">
          <p className="text-sm text-[#57534E]">{copy.common.noResults}</p>
          <button
            type="button"
            onClick={() => {
              setThinkerFilter('all');
              setQuery('');
            }}
            className="px-4 py-2 text-sm font-medium text-[#1C1917] border border-[#1C1917]/25 hover:bg-[#F2EDE4] rounded-md transition-colors cursor-pointer"
          >
            {copy.common.resetFilters}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {filtered.map((book) => {
            const isSaved = savedBookIds.includes(book.id);
            return (
              <article key={book.id} className="group flex flex-col gap-4">
                <button
                  type="button"
                  onClick={() => onSelectBook(book)}
                  className="text-left cursor-pointer"
                >
                  <BookCoverArtwork book={book} displayTitle={book.title[locale]} />
                </button>

                <div className="flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-1.5">
                    <p className="text-xs text-[#78716C] tabular-nums">
                      <span>{book.accessionNo}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>{book.year}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>{book.pages} {copy.common.pages}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectBook(book)}
                      className="text-left cursor-pointer"
                    >
                      <h2 className="font-serif text-2xl font-semibold text-[#1C1917] group-hover:text-[#9A3412] transition-colors leading-snug">
                        {book.title[locale]}
                      </h2>
                    </button>
                    <p className="text-xs text-[#57534E]">{book.author[locale]}</p>
                    <p className="text-sm text-[#57534E] leading-relaxed line-clamp-3 pt-1">
                      {book.summary[locale]}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#E8E0D2]">
                    <button
                      type="button"
                      onClick={() => onSelectBook(book)}
                      className="text-sm font-medium text-[#1C1917] hover:text-[#9A3412] transition-colors cursor-pointer"
                    >
                      {copy.common.readMore}
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleSaveBook(book.id)}
                      aria-label={`${isSaved ? copy.common.savedBook : copy.common.saveBook}: ${book.title[locale]}`}
                      className={`inline-flex items-center gap-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        isSaved ? 'text-[#9A3412]' : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      {isSaved ? (
                        <BookmarkCheck className="w-4 h-4" />
                      ) : (
                        <Bookmark className="w-4 h-4" />
                      )}
                      <span>{isSaved ? copy.common.savedBook : copy.common.saveBook}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Book Dossier Modal */}
      {activeBook && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="book-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1C1917]/70 backdrop-blur-xs"
          onClick={() => onSelectBook(null)}
        >
          <div
            className="w-full max-w-4xl bg-[#FBF9F5] border border-[#DDD5C7] rounded-lg overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#FBF9F5] border-b border-[#DDD5C7]">
              <p className="text-xs font-mono tabular-nums text-[#78716C]">
                {copy.books.accessionLabel}: {activeBook.accessionNo}
              </p>
              <button
                type="button"
                onClick={() => onSelectBook(null)}
                aria-label={copy.common.close}
                className="inline-flex items-center justify-center w-9 h-9 text-[#57534E] hover:text-[#1C1917] hover:bg-[#F2EDE4] rounded-md cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8">
              <div className="md:col-span-4 space-y-4">
                <BookCoverArtwork
                  book={activeBook}
                  displayTitle={activeBook.title[locale]}
                />
                <button
                  type="button"
                  onClick={() => onToggleSaveBook(activeBook.id)}
                  className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                    savedBookIds.includes(activeBook.id)
                      ? 'bg-[#9A3412] text-[#FBF9F5]'
                      : 'border border-[#1C1917]/25 text-[#1C1917] hover:bg-[#F2EDE4]'
                  }`}
                >
                  {savedBookIds.includes(activeBook.id) ? (
                    <BookmarkCheck className="w-4 h-4" />
                  ) : (
                    <Bookmark className="w-4 h-4" />
                  )}
                  <span>
                    {savedBookIds.includes(activeBook.id)
                      ? copy.common.savedBook
                      : copy.common.saveBook}
                  </span>
                </button>
                <dl className="divide-y divide-[#E8E0D2] text-xs pt-2">
                  <div className="py-2 flex justify-between gap-2">
                    <dt className="text-[#78716C]">{copy.books.originalTitleLabel}</dt>
                    <dd className="text-[#1C1917] italic text-right">{activeBook.originalTitle}</dd>
                  </div>
                  <div className="py-2 flex justify-between gap-2 tabular-nums">
                    <dt className="text-[#78716C]">Year</dt>
                    <dd className="text-[#1C1917]">{activeBook.year}</dd>
                  </div>
                  <div className="py-2 flex justify-between gap-2 tabular-nums">
                    <dt className="text-[#78716C]">{copy.common.pages}</dt>
                    <dd className="text-[#1C1917]">{activeBook.pages}</dd>
                  </div>
                </dl>
              </div>

              <div className="md:col-span-8 space-y-6">
                <div className="space-y-2">
                  <p className="text-xs text-[#9A3412] font-medium">
                    {activeBook.author[locale]}
                  </p>
                  <h2
                    id="book-modal-title"
                    className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight"
                  >
                    {activeBook.title[locale]}
                  </h2>
                </div>

                <p className="text-base text-[#1C1917]/90 leading-[1.8]">
                  {activeBook.summary[locale]}
                </p>

                <blockquote className="py-5 border-t border-b border-[#DDD5C7] font-serif text-xl italic text-[#1C1917] leading-relaxed">
                  {activeBook.quote[locale]}
                </blockquote>

                <div className="space-y-2">
                  <h3 className="text-xs font-medium text-[#78716C]">
                    {copy.books.conceptsLabel}
                  </h3>
                  <p className="text-sm text-[#1C1917]">
                    {activeBook.concepts[locale].join('  ·  ')}
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xs font-medium text-[#78716C]">
                    {copy.books.chaptersLabel}
                  </h3>
                  <ul className="divide-y divide-[#E8E0D2] text-sm text-[#57534E]">
                    {activeBook.chapters[locale].map((chapter) => (
                      <li key={chapter} className="py-2">
                        {chapter}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2 pt-2">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="personal-book-note"
                      className="text-xs font-medium text-[#1C1917]"
                    >
                      {copy.books.personalNoteLabel}
                    </label>
                    {bookNotes[activeBook.id]?.trim() && (
                      <span className="text-xs text-[#1F5242]">{copy.books.noteSaved}</span>
                    )}
                  </div>
                  <textarea
                    id="personal-book-note"
                    rows={3}
                    value={bookNotes[activeBook.id] || ''}
                    onChange={(event) => onUpdateNote(activeBook.id, event.target.value)}
                    placeholder={copy.books.personalNotePlaceholder}
                    className="w-full p-3 text-sm bg-[#F2EDE4]/50 border border-[#DDD5C7] rounded-md text-[#1C1917] placeholder:text-[#78716C] focus:border-[#1C1917]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
