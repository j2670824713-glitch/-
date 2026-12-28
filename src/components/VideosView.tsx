import { useState } from 'react';
import { Search, X } from 'lucide-react';
import type { Locale, VideoEntry, VideoTopicFilter } from '../types';
import type { UiCopy } from '../data/uiStrings';
import { filterVideos } from '../utils/logic';
import { VideoThumbnail } from './VideoThumbnail';

interface VideosViewProps {
  copy: UiCopy;
  locale: Locale;
  videos: VideoEntry[];
  onPlayVideo: (video: VideoEntry) => void;
}

const TOPICS: VideoTopicFilter[] = ['all', 'jung', 'freud', 'interview'];

export function VideosView({ copy, locale, videos, onPlayVideo }: VideosViewProps) {
  const [topic, setTopic] = useState<VideoTopicFilter>('all');
  const [query, setQuery] = useState('');

  const lectureVideos = videos.filter((v) => v.section === 'recommended');
  const filtered = filterVideos(lectureVideos, topic, query, locale);

  return (
    <div className="space-y-10 pt-4">
      <div className="space-y-3 border-b border-[#DDD5C7] pb-7">
        <p className="text-xs text-[#9A3412] font-medium tracking-wide">{copy.videos.kicker}</p>
        <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1C1917]">
          {copy.videos.title}
        </h1>
        <p className="text-base text-[#57534E] max-w-2xl leading-relaxed">
          {copy.videos.subtitle}
        </p>
      </div>

      {/* Topic Filter & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter videos by topic"
          className="inline-flex items-center gap-1 p-1 bg-[#F2EDE4] rounded-lg overflow-x-auto no-scrollbar"
        >
          {TOPICS.map((item) => {
            const active = topic === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTopic(item)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {copy.videos.topics[item]}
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

      {/* Video Grid */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center space-y-4 border border-dashed border-[#DDD5C7] bg-[#F2EDE4]/40">
          <p className="text-sm text-[#57534E]">{copy.common.noResults}</p>
          <button
            type="button"
            onClick={() => {
              setTopic('all');
              setQuery('');
            }}
            className="px-4 py-2 text-sm font-medium text-[#1C1917] border border-[#1C1917]/25 hover:bg-[#F2EDE4] rounded-md transition-colors cursor-pointer"
          >
            {copy.common.resetFilters}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {filtered.map((video) => (
            <article key={video.id} className="group flex flex-col gap-3.5">
              <button
                type="button"
                onClick={() => onPlayVideo(video)}
                className="text-left overflow-hidden border border-[#DDD5C7] cursor-pointer"
              >
                <VideoThumbnail video={video} title={video.title[locale]} />
              </button>
              <div className="space-y-1.5 flex-1 flex flex-col">
                <p className="text-xs text-[#78716C] tabular-nums">
                  <span>{video.channel}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{video.publishedYear}</span>
                </p>
                <button
                  type="button"
                  onClick={() => onPlayVideo(video)}
                  className="text-left cursor-pointer"
                >
                  <h2 className="font-serif text-xl font-semibold text-[#1C1917] leading-snug group-hover:text-[#9A3412] transition-colors">
                    {video.title[locale]}
                  </h2>
                </button>
                <p className="text-sm text-[#57534E] leading-relaxed flex-1">
                  {video.description[locale]}
                </p>
                <p className="text-xs text-[#78716C] pt-2 border-t border-[#E8E0D2]">
                  {video.bestFor[locale]}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
