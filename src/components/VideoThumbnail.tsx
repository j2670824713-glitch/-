import { useState } from 'react';
import { Play } from 'lucide-react';
import type { VideoEntry } from '../types';

interface VideoThumbnailProps {
  video: VideoEntry;
  title: string;
}

export function VideoThumbnail({ video, title }: VideoThumbnailProps) {
  const [failed, setFailed] = useState(false);

  const isCalm = video.section === 'anxiety' || video.section === 'panic';
  const accentBg =
    video.section === 'panic'
      ? 'from-[#1F5242] via-[#274C46] to-[#1B2B2A]'
      : video.section === 'anxiety'
      ? 'from-[#284B52] via-[#1F3E46] to-[#17282D]'
      : video.topic === 'jung'
      ? 'from-[#5A2A1A] via-[#3A2218] to-[#1C1917]'
      : 'from-[#1E335C] via-[#1B253A] to-[#1C1917]';

  return (
    <div className={`relative w-full aspect-video overflow-hidden bg-gradient-to-br ${accentBg}`}>
      {!failed ? (
        <img
          src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
          alt={title}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover opacity-90 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#FBF9F5]/85">
          <svg viewBox="0 0 80 80" className="w-12 h-12 mb-2 opacity-60" aria-hidden="true">
            <circle cx="40" cy="40" r="30" fill="none" stroke="currentColor" strokeWidth="1" />
            <circle cx="40" cy="40" r="18" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.6" />
          </svg>
          <span className="text-xs tracking-wide font-medium">{video.channel}</span>
        </div>
      )}

      {/* Subtle measured scrim for play button legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />

      <div className="absolute inset-0 flex items-center justify-center">
        <span
          className={`inline-flex items-center justify-center w-12 h-12 rounded-full transition-transform duration-200 group-hover:scale-105 ${
            isCalm
              ? 'bg-[#FBF9F5]/95 text-[#1F5242]'
              : 'bg-[#FBF9F5]/95 text-[#1C1917]'
          }`}
          aria-hidden="true"
        >
          <Play className="w-5 h-5 fill-current ml-0.5" />
        </span>
      </div>

      <div className="absolute bottom-2.5 right-3 text-xs font-mono tabular-nums text-[#FBF9F5]">
        {video.duration}
      </div>
    </div>
  );
}
