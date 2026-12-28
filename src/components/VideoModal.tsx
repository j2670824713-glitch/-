import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import type { Locale, VideoEntry } from '../types';
import type { UiCopy } from '../data/uiStrings';

interface VideoModalProps {
  video: VideoEntry | null;
  locale: Locale;
  copy: UiCopy;
  onClose: () => void;
}

export function VideoModal({ video, locale, copy, onClose }: VideoModalProps) {
  useEffect(() => {
    if (!video) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [video, onClose]);

  if (!video) return null;

  const embedUrl = `https://www.youtube-nocookie.com/embed/${video.youtubeId}?rel=0&modestbranding=1&autoplay=1`;
  const watchUrl = `https://www.youtube.com/watch?v=${video.youtubeId}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1C1917]/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-[#FBF9F5] border border-[#DDD5C7] rounded-lg overflow-hidden shadow-2xl max-h-[92vh] overflow-y-auto"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-5 sm:px-6 py-4 border-b border-[#DDD5C7]">
          <div className="min-w-0">
            <p className="text-xs text-[#78716C] tabular-nums mb-1">
              <span>{video.channel}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>{video.duration}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>{video.publishedYear}</span>
            </p>
            <h2
              id="video-modal-title"
              className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] leading-snug"
            >
              {video.title[locale]}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.common.close}
            className="inline-flex items-center justify-center w-9 h-9 text-[#57534E] hover:text-[#1C1917] hover:bg-[#F2EDE4] rounded-md transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="w-full aspect-video bg-[#1C1917]">
          <iframe
            src={embedUrl}
            title={video.title[locale]}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <div className="px-5 sm:px-6 py-5 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm sm:text-base text-[#1C1917]/90 leading-relaxed">
              {video.description[locale]}
            </p>
            <p className="text-xs text-[#78716C]">
              <span>{copy.videos.bestForLabel}: {video.bestFor[locale]}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>{video.languageNote[locale]}</span>
            </p>
          </div>
          <a
            href={watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#1C1917] border border-[#1C1917]/25 hover:bg-[#F2EDE4] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <span>{copy.common.watchOnYoutube}</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
