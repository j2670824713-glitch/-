import { ArrowRight } from 'lucide-react';
import type { BookEntry, Locale, NewsArticle, ReliefTab, SectionId, VideoEntry } from '../types';
import type { UiCopy } from '../data/uiStrings';
import { BookCoverArtwork } from './BookCoverArtwork';
import { VideoThumbnail } from './VideoThumbnail';

interface HomeViewProps {
  copy: UiCopy;
  locale: Locale;
  books: BookEntry[];
  news: NewsArticle[];
  videos: VideoEntry[];
  onNavigate: (section: SectionId) => void;
  onOpenRelief: (tab: ReliefTab) => void;
  onOpenBook: (book: BookEntry) => void;
  onOpenArticle: (article: NewsArticle) => void;
  onPlayVideo: (video: VideoEntry) => void;
}

const HERO_STUDY_IMG = '/src/assets/images/hero_psychoanalysis_study_1798432725081.jpg';
const SOS_LAKE_IMG = '/src/assets/images/sos_calm_sanctuary_1798432725492.jpg';

export function HomeView({
  copy,
  locale,
  books,
  news,
  videos,
  onNavigate,
  onOpenRelief,
  onOpenBook,
  onOpenArticle,
  onPlayVideo,
}: HomeViewProps) {
  const featuredBooks = books.slice(0, 3);
  const leadArticle = news[0];
  const secondaryArticles = news.slice(1, 3);
  const featuredVideos = videos.filter((v) => v.section === 'recommended').slice(0, 3);

  return (
    <div className="space-y-20 sm:space-y-24">
      {/* Editorial Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch pt-4 sm:pt-8">
        <div className="lg:col-span-6 flex flex-col justify-between py-1">
          <div className="space-y-6">
            <p className="text-xs tracking-wide text-[#9A3412] font-medium">
              {copy.home.kicker}
            </p>
            <h1 className="font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-semibold leading-[1.15] text-[#1C1917] max-w-xl">
              {copy.home.heroHeadline}
            </h1>
            <p className="text-base sm:text-[17px] text-[#57534E] leading-[1.75] max-w-xl">
              {copy.home.heroSubtitle}
            </p>
          </div>

          <div className="pt-8 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('books')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#FBF9F5] bg-[#1C1917] hover:bg-[#332E2A] rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{copy.home.heroPrimaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenRelief('anxiety')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#1F5242] bg-[#ECF2EF] hover:bg-[#DCE7E2] rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{copy.home.heroSecondaryCta}</span>
              </button>
            </div>
            <p className="text-xs text-[#78716C] border-t border-[#DDD5C7] pt-4">
              {copy.home.dialecticLabel}
            </p>
          </div>
        </div>

        <figure className="lg:col-span-6 flex flex-col">
          <div className="relative flex-1 min-h-[280px] lg:min-h-[420px] overflow-hidden border border-[#DDD5C7] bg-[#F2EDE4]">
            <img
              src={HERO_STUDY_IMG}
              alt={copy.home.figureCaption}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <figcaption className="mt-2.5 text-xs font-serif italic text-[#78716C]">
            {copy.home.figureCaption}
          </figcaption>
        </figure>
      </section>

      {/* Immediate Anxiety & Panic Calm Gateway */}
      <section className="relative overflow-hidden border border-[#C6D4CE] bg-[#1F5242] text-[#FBF9F5]">
        <img
          src={SOS_LAKE_IMG}
          alt={copy.relief.title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#153A2E]/92 via-[#1F5242]/76 to-[#1F5242]/42"
        />
        <div className="relative px-6 py-10 sm:px-12 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs text-[#D5E6DF] tracking-wide font-medium">
              {copy.home.reliefGatewayKicker}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold leading-snug text-[#FBF9F5]">
              {copy.home.reliefGatewayTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#EAF2EE]/90 leading-relaxed max-w-2xl">
              {copy.home.reliefGatewayDesc}
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
            <button
              type="button"
              onClick={() => onOpenRelief('anxiety')}
              className="px-5 py-3 text-sm font-medium text-[#1F5242] bg-[#FBF9F5] hover:bg-[#EDF2F0] rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              {copy.home.openAnxietyCta}
            </button>
            <button
              type="button"
              onClick={() => onOpenRelief('panic')}
              className="px-5 py-3 text-sm font-medium text-[#FBF9F5] border border-[#FBF9F5]/60 hover:bg-[#FBF9F5]/15 rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              {copy.home.openPanicCta}
            </button>
          </div>
        </div>
      </section>

      {/* Featured Books Shelf */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#DDD5C7] pb-5">
          <div className="space-y-1.5">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
              {copy.home.featuredBooksTitle}
            </h2>
            <p className="text-sm text-[#57534E]">{copy.home.featuredBooksDesc}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('books')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1C1917] hover:text-[#9A3412] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{copy.home.viewAllBooks}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredBooks.map((book) => (
            <button
              key={book.id}
              type="button"
              onClick={() => onOpenBook(book)}
              className="group text-left flex flex-col gap-4 cursor-pointer"
            >
              <BookCoverArtwork book={book} displayTitle={book.title[locale]} compact />
              <div className="space-y-1.5">
                <p className="text-xs text-[#78716C] tabular-nums">
                  <span>{book.thinker === 'jung' ? copy.common.jung : copy.common.freud}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{book.year}</span>
                </p>
                <h3 className="font-serif text-xl font-semibold text-[#1C1917] group-hover:text-[#9A3412] transition-colors">
                  {book.title[locale]}
                </h3>
                <p className="text-sm text-[#57534E] leading-relaxed line-clamp-2">
                  {book.summary[locale]}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Editorial Dispatches 2-Tier Preview */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#DDD5C7] pb-5">
          <div className="space-y-1.5">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
              {copy.home.latestNewsTitle}
            </h2>
            <p className="text-sm text-[#57534E]">{copy.home.latestNewsDesc}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('news')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1C1917] hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{copy.home.viewAllNews}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {leadArticle && (
            <button
              type="button"
              onClick={() => onOpenArticle(leadArticle)}
              className="group lg:col-span-7 text-left space-y-4 cursor-pointer"
            >
              {leadArticle.heroImage && (
                <div className="aspect-[4/3] overflow-hidden border border-[#DDD5C7] bg-[#F2EDE4]">
                  <img
                    src={leadArticle.heroImage}
                    alt={leadArticle.title[locale]}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              )}
              <div className="space-y-2">
                <p className="text-xs text-[#78716C] tabular-nums">
                  <span>{leadArticle.issueNo}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{leadArticle.date}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{leadArticle.readTimeMin} {copy.common.minutes}</span>
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] leading-snug group-hover:text-[#1E3A8A] transition-colors">
                  {leadArticle.title[locale]}
                </h3>
                <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                  {leadArticle.deck[locale]}
                </p>
              </div>
            </button>
          )}

          <div className="lg:col-span-5 flex flex-col divide-y divide-[#DDD5C7] border-t border-b border-[#DDD5C7]">
            {secondaryArticles.map((article) => (
              <button
                key={article.id}
                type="button"
                onClick={() => onOpenArticle(article)}
                className="group py-6 text-left space-y-2.5 flex-1 cursor-pointer"
              >
                <p className="text-xs text-[#78716C] tabular-nums">
                  <span>{copy.news.categories[article.category]}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{article.date}</span>
                </p>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] leading-snug group-hover:text-[#1E3A8A] transition-colors">
                  {article.title[locale]}
                </h3>
                <p className="text-sm text-[#57534E] leading-relaxed">{article.deck[locale]}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Recommended YouTube Preview */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#DDD5C7] pb-5">
          <div className="space-y-1.5">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
              {copy.home.videoPreviewTitle}
            </h2>
            <p className="text-sm text-[#57534E]">{copy.home.videoPreviewDesc}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('videos')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1C1917] hover:text-[#9A3412] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{copy.home.viewAllVideos}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {featuredVideos.map((video) => (
            <button
              key={video.id}
              type="button"
              onClick={() => onPlayVideo(video)}
              className="group text-left space-y-3 cursor-pointer"
            >
              <div className="overflow-hidden border border-[#DDD5C7]">
                <VideoThumbnail video={video} title={video.title[locale]} />
              </div>
              <div className="space-y-1.5">
                <p className="text-xs text-[#78716C] tabular-nums">
                  <span>{video.channel}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{video.publishedYear}</span>
                </p>
                <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#1C1917] leading-snug group-hover:text-[#9A3412] transition-colors">
                  {video.title[locale]}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
