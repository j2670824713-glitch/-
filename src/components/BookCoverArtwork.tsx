import { useState } from 'react';
import type { BookEntry } from '../types';

interface BookCoverArtworkProps {
  book: BookEntry;
  displayTitle: string;
  compact?: boolean;
}

export function BookCoverArtwork({ book, displayTitle, compact = false }: BookCoverArtworkProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const isJung = book.coverAccent === 'jung';
  const accentHex = isJung ? '#9A3412' : '#1E3A8A';
  const paperHex = isJung ? '#F4ECE4' : '#ECEFF4';

  if (book.coverImage && !imageFailed) {
    return (
      <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#F2EDE4] border border-[#DDD5C7]">
        <img
          src={book.coverImage}
          alt={displayTitle}
          referrerPolicy="no-referrer"
          onError={() => setImageFailed(true)}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className="relative w-full aspect-[3/4] overflow-hidden border border-[#DDD5C7] p-3.5"
      style={{ backgroundColor: paperHex }}
    >
      <div className="w-full h-full border border-[#1C1917]/15 flex flex-col justify-between p-4">
        <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-[#57534E]">
          <span>{book.accessionNo}</span>
          <span>{book.year}</span>
        </div>

        {/* Engraved geometric monograph motif */}
        <div className="flex-1 flex items-center justify-center my-2">
          <svg
            viewBox="0 0 180 180"
            className={compact ? 'w-32 h-32' : 'w-44 h-44'}
            aria-hidden="true"
          >
          {book.coverMotif === 'labyrinth' && (
            <g fill="none" stroke={accentHex} strokeWidth="1.2">
              <circle cx="90" cy="90" r="70" opacity="0.35" />
              <circle cx="90" cy="90" r="54" stroke="#1C1917" opacity="0.6" />
              <circle cx="90" cy="90" r="38" opacity="0.85" />
              <circle cx="90" cy="90" r="22" stroke="#1C1917" />
              <line x1="90" y1="12" x2="90" y2="168" opacity="0.35" />
              <line x1="12" y1="90" x2="168" y2="90" opacity="0.35" />
              <circle cx="90" cy="90" r="4" fill={accentHex} />
            </g>
          )}
          {book.coverMotif === 'strata' && (
            <g fill="none" stroke={accentHex} strokeWidth="1.2">
              <rect x="24" y="28" width="132" height="124" stroke="#1C1917" opacity="0.3" />
              <line x1="24" y1="58" x2="156" y2="58" opacity="0.9" />
              <line x1="24" y1="84" x2="156" y2="84" stroke="#1C1917" opacity="0.7" />
              <line x1="24" y1="112" x2="156" y2="112" opacity="0.55" />
              <path d="M24 128 Q90 70 156 128" opacity="0.8" />
              <path d="M24 140 Q90 96 156 140" stroke="#1C1917" opacity="0.5" />
            </g>
          )}
          {book.coverMotif === 'mirror' && (
            <g fill="none" stroke={accentHex} strokeWidth="1.2">
              <rect x="46" y="24" width="88" height="132" rx="44" opacity="0.85" />
              <line x1="30" y1="90" x2="150" y2="90" stroke="#1C1917" opacity="0.55" />
              <path d="M62 90 A28 28 0 0 1 118 90" stroke="#1C1917" />
              <path d="M62 90 A28 28 0 0 0 118 90" opacity="0.5" strokeDasharray="3 3" />
              <circle cx="90" cy="62" r="7" fill={accentHex} opacity="0.85" />
              <circle cx="90" cy="118" r="7" stroke={accentHex} opacity="0.65" />
            </g>
          )}
          {book.coverMotif === 'pendulum' && (
            <g fill="none" stroke={accentHex} strokeWidth="1.2">
              <line x1="36" y1="30" x2="144" y2="30" stroke="#1C1917" opacity="0.6" />
              <line x1="90" y1="30" x2="90" y2="132" opacity="0.4" strokeDasharray="3 3" />
              <line x1="90" y1="30" x2="54" y2="122" stroke="#1C1917" opacity="0.8" />
              <line x1="90" y1="30" x2="126" y2="122" opacity="0.8" />
              <circle cx="54" cy="126" r="10" stroke="#1C1917" opacity="0.8" />
              <circle cx="126" cy="126" r="10" fill={accentHex} opacity="0.2" stroke={accentHex} />
              <path d="M40 144 Q90 162 140 144" stroke="#1C1917" opacity="0.45" />
            </g>
          )}
          {(book.coverMotif === 'mandala' || book.coverMotif === 'doorway') && (
            <g fill="none" stroke={accentHex} strokeWidth="1.2">
              <circle cx="90" cy="90" r="64" opacity="0.6" />
              <circle cx="90" cy="90" r="36" stroke="#1C1917" />
              <path d="M90 26 L154 90 L90 154 L26 90 Z" opacity="0.55" />
            </g>
          )}
        </svg>
      </div>

      <div className="border-t border-[#1C1917]/15 pt-3">
        <p className="font-serif text-sm italic text-[#57534E] truncate">{book.originalTitle}</p>
      </div>
      </div>
    </div>
  );
}
