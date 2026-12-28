import { useEffect, useState } from 'react';
import type {
  BookEntry,
  ConsultationRequest,
  Locale,
  NewsArticle,
  ReliefTab,
  SectionId,
  VideoEntry,
} from './types';
import { BOOKS_DATA } from './data/booksData';
import { NEWS_DATA } from './data/newsData';
import { VIDEOS_DATA } from './data/videosData';
import {
  COUNSELOR_DIRECTORY,
  CRISIS_HOTLINES,
  THERAPY_MODALITIES,
} from './data/counselingData';
import { LOCALE_LABELS, UI_COPY } from './data/uiStrings';
import { safeLoadStorage, safeSaveStorage } from './utils/logic';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { BooksView } from './components/BooksView';
import { NewsView } from './components/NewsView';
import { VideosView } from './components/VideosView';
import { CounselingView } from './components/CounselingView';
import { ReliefSanctuary } from './components/ReliefSanctuary';
import { VideoModal } from './components/VideoModal';

const STORAGE_KEYS = {
  locale: 'psyche_archive_locale_v1',
  savedBooks: 'psyche_archive_saved_books_v1',
  bookNotes: 'psyche_archive_book_notes_v1',
  consultations: 'psyche_archive_consultations_v1',
};

const ALL_LOCALES: Locale[] = ['zh', 'en', 'ja', 'ko'];
const HTML_LANG_MAP: Record<Locale, string> = {
  zh: 'zh-CN',
  en: 'en',
  ja: 'ja',
  ko: 'ko',
};

export default function App() {
  const [locale, setLocale] = useState<Locale>(() => {
    const saved = safeLoadStorage<string>(STORAGE_KEYS.locale, 'zh');
    return ALL_LOCALES.includes(saved as Locale) ? (saved as Locale) : 'zh';
  });
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [reliefTab, setReliefTab] = useState<ReliefTab>('anxiety');

  const [savedBookIds, setSavedBookIds] = useState<string[]>(() =>
    safeLoadStorage<string[]>(STORAGE_KEYS.savedBooks, ['jung-man-symbols'])
  );
  const [bookNotes, setBookNotes] = useState<Record<string, string>>(() =>
    safeLoadStorage<Record<string, string>>(STORAGE_KEYS.bookNotes, {})
  );
  const [consultations, setConsultations] = useState<ConsultationRequest[]>(() =>
    safeLoadStorage<ConsultationRequest[]>(STORAGE_KEYS.consultations, [])
  );

  const [activeBook, setActiveBook] = useState<BookEntry | null>(null);
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoEntry | null>(null);

  const copy = UI_COPY[locale];

  useEffect(() => {
    safeSaveStorage(STORAGE_KEYS.locale, locale);
    document.title = copy.pageTitle;
    document.documentElement.lang = HTML_LANG_MAP[locale];
  }, [locale, copy.pageTitle]);

  useEffect(() => {
    safeSaveStorage(STORAGE_KEYS.savedBooks, savedBookIds);
  }, [savedBookIds]);

  useEffect(() => {
    safeSaveStorage(STORAGE_KEYS.bookNotes, bookNotes);
  }, [bookNotes]);

  useEffect(() => {
    safeSaveStorage(STORAGE_KEYS.consultations, consultations);
  }, [consultations]);

  const navigateTo = (section: SectionId) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openRelief = (tab: ReliefTab) => {
    setReliefTab(tab);
    setActiveSection('relief');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBookFromHome = (book: BookEntry) => {
    setActiveSection('books');
    setActiveBook(book);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenArticleFromHome = (article: NewsArticle) => {
    setActiveSection('news');
    setActiveArticle(article);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleSaveBook = (bookId: string) => {
    setSavedBookIds((prev) =>
      prev.includes(bookId) ? prev.filter((id) => id !== bookId) : [...prev, bookId]
    );
  };

  const updateBookNote = (bookId: string, note: string) => {
    setBookNotes((prev) => ({ ...prev, [bookId]: note }));
  };

  const addConsultation = (record: ConsultationRequest) => {
    setConsultations((prev) => [record, ...prev]);
  };

  const deleteConsultation = (id: string) => {
    setConsultations((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1C1917]">
      <Header
        copy={copy}
        activeSection={activeSection}
        onNavigate={navigateTo}
        onOpenSos={() => openRelief('panic')}
      />

      <main className="flex-1 w-full max-w-[1240px] mx-auto px-5 sm:px-8">
        {/* Quiet 4-language editorial utility strip (below header, keeps Top Bar strictly 3 zones) */}
        <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-b border-[#E8E0D2] text-xs">
          <span className="text-[#78716C] truncate">{copy.editionNote}</span>
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center gap-4 shrink-0"
          >
            {ALL_LOCALES.map((loc) => {
              const selected = locale === loc;
              return (
                <button
                  key={loc}
                  type="button"
                  onClick={() => setLocale(loc)}
                  aria-pressed={selected}
                  className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    selected
                      ? 'text-[#1C1917] font-semibold underline underline-offset-4'
                      : 'text-[#78716C] hover:text-[#1C1917]'
                  }`}
                >
                  {LOCALE_LABELS[loc]}
                </button>
              );
            })}
          </div>
        </div>

        {activeSection === 'home' && (
          <HomeView
            copy={copy}
            locale={locale}
            books={BOOKS_DATA}
            news={NEWS_DATA}
            videos={VIDEOS_DATA}
            onNavigate={navigateTo}
            onOpenRelief={openRelief}
            onOpenBook={handleOpenBookFromHome}
            onOpenArticle={handleOpenArticleFromHome}
            onPlayVideo={setActiveVideo}
          />
        )}

        {activeSection === 'books' && (
          <BooksView
            copy={copy}
            locale={locale}
            books={BOOKS_DATA}
            savedBookIds={savedBookIds}
            bookNotes={bookNotes}
            activeBook={activeBook}
            onSelectBook={setActiveBook}
            onToggleSaveBook={toggleSaveBook}
            onUpdateNote={updateBookNote}
          />
        )}

        {activeSection === 'news' && (
          <NewsView
            copy={copy}
            locale={locale}
            articles={NEWS_DATA}
            activeArticle={activeArticle}
            onSelectArticle={setActiveArticle}
          />
        )}

        {activeSection === 'videos' && (
          <VideosView
            copy={copy}
            locale={locale}
            videos={VIDEOS_DATA}
            onPlayVideo={setActiveVideo}
          />
        )}

        {activeSection === 'counseling' && (
          <CounselingView
            copy={copy}
            locale={locale}
            modalities={THERAPY_MODALITIES}
            counselors={COUNSELOR_DIRECTORY}
            hotlines={CRISIS_HOTLINES}
            consultations={consultations}
            onAddConsultation={addConsultation}
            onDeleteConsultation={deleteConsultation}
          />
        )}

        {activeSection === 'relief' && (
          <ReliefSanctuary
            copy={copy}
            locale={locale}
            activeTab={reliefTab}
            onChangeTab={setReliefTab}
            videos={VIDEOS_DATA}
            hotlines={CRISIS_HOTLINES}
            onPlayVideo={setActiveVideo}
          />
        )}
      </main>

      <Footer
        copy={copy}
        locale={locale}
        onChangeLocale={setLocale}
        onNavigate={navigateTo}
      />

      <VideoModal
        video={activeVideo}
        locale={locale}
        copy={copy}
        onClose={() => setActiveVideo(null)}
      />
    </div>
  );
}
