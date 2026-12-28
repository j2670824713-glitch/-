import type {
  BookEntry,
  BreathingProtocol,
  BreathingProtocolId,
  BreathingState,
  ConsultationRequest,
  CounselorProfile,
  Locale,
  LocalizedText,
  NewsArticle,
  TherapyModality,
  ThinkerFilter,
  VideoEntry,
  VideoTopicFilter,
} from '../types';

export const BREATHING_PROTOCOLS: Record<BreathingProtocolId, BreathingProtocol> = {
  physiological_sigh: {
    id: 'physiological_sigh',
    name: {
      zh: '生理性叹息',
      en: 'Physiological Sigh',
      ja: '生理的ため息',
      ko: '생리적 한숨',
    },
    subtitle: {
      zh: '两次吸气、一次长呼气 — 快速平复心率',
      en: 'Double inhale, long exhale — rapid autonomic downshift',
      ja: '2回の吸気と長い呼気 — 自律神経を素早く鎮静',
      ko: '두 번 들이마시고 길게 내쉬기 — 빠른 자율신경 안정',
    },
    steps: [
      { phase: 'inhale', seconds: 3, targetScale: 1.18 },
      { phase: 'inhale2', seconds: 1, targetScale: 1.32 },
      { phase: 'exhale', seconds: 6, targetScale: 0.78 },
    ],
  },
  box_breathing: {
    id: 'box_breathing',
    name: {
      zh: '箱式呼吸法 4-4-4-4',
      en: 'Box Breathing 4-4-4-4',
      ja: 'ボックスブリージング 4-4-4-4',
      ko: '박스 호흡 4-4-4-4',
    },
    subtitle: {
      zh: '均匀四拍节律 — 稳定思绪与专注',
      en: 'Balanced four-count cadence — steadies racing thoughts',
      ja: '均等な4拍リズム — 思考の昂ぶりを整える',
      ko: '균형 잡힌 4박자 리듬 — 복잡한 생각을 안정화',
    },
    steps: [
      { phase: 'inhale', seconds: 4, targetScale: 1.28 },
      { phase: 'hold', seconds: 4, targetScale: 1.28 },
      { phase: 'exhale', seconds: 4, targetScale: 0.78 },
      { phase: 'holdAfter', seconds: 4, targetScale: 0.78 },
    ],
  },
  four_seven_eight: {
    id: 'four_seven_eight',
    name: {
      zh: '4-7-8 深度放松呼吸',
      en: '4-7-8 Calming Breath',
      ja: '4-7-8 リラックス呼吸',
      ko: '4-7-8 이완 호흡',
    },
    subtitle: {
      zh: '延长屏息与呼气 — 适合惊恐余波与失眠焦虑',
      en: 'Extended exhale — ideal after panic surges or late-night anxiety',
      ja: '長い呼気 — パニック後の余波や夜の不安に',
      ko: '길게 내쉬는 호흡 — 공황 직후나 야간 불안에 적합',
    },
    steps: [
      { phase: 'inhale', seconds: 4, targetScale: 1.28 },
      { phase: 'hold', seconds: 7, targetScale: 1.28 },
      { phase: 'exhale', seconds: 8, targetScale: 0.76 },
    ],
  },
};

export function getLocalizedText(text: LocalizedText, locale: Locale): string {
  return text[locale] || text.en || text.zh;
}

export function getProtocolTotalDuration(protocol: BreathingProtocol): number {
  return protocol.steps.reduce((acc, step) => acc + step.seconds, 0);
}

export function getBreathingState(
  protocol: BreathingProtocol,
  elapsedSeconds: number
): BreathingState {
  const safeElapsed = Math.max(0, elapsedSeconds);
  const total = getProtocolTotalDuration(protocol);
  if (total <= 0) {
    return {
      phase: 'inhale',
      phaseIndex: 0,
      secondsRemaining: 0,
      phaseProgress: 0,
      cycleCount: 0,
      targetScale: 1,
    };
  }

  const cycleCount = Math.floor(safeElapsed / total);
  let remainder = safeElapsed % total;

  for (let i = 0; i < protocol.steps.length; i += 1) {
    const step = protocol.steps[i];
    if (remainder < step.seconds) {
      const phaseProgress = Math.min(1, Math.max(0, remainder / step.seconds));
      const secondsRemaining = Math.max(1, Math.ceil(step.seconds - remainder));
      return {
        phase: step.phase,
        phaseIndex: i,
        secondsRemaining,
        phaseProgress,
        cycleCount,
        targetScale: step.targetScale,
      };
    }
    remainder -= step.seconds;
  }

  const last = protocol.steps[protocol.steps.length - 1];
  return {
    phase: last.phase,
    phaseIndex: protocol.steps.length - 1,
    secondsRemaining: 1,
    phaseProgress: 1,
    cycleCount,
    targetScale: last.targetScale,
  };
}

export function filterBooks(
  books: BookEntry[],
  thinkerFilter: ThinkerFilter,
  query: string,
  savedIds: string[],
  locale: Locale
): BookEntry[] {
  const normalizedQuery = query.trim().toLowerCase();
  return books.filter((book) => {
    if (thinkerFilter === 'saved' && !savedIds.includes(book.id)) return false;
    if ((thinkerFilter === 'jung' || thinkerFilter === 'freud') && book.thinker !== thinkerFilter) {
      return false;
    }
    if (!normalizedQuery) return true;
    const haystack = [
      book.title[locale],
      book.title.en,
      book.title.zh,
      book.originalTitle,
      book.author[locale],
      book.summary[locale],
      ...book.concepts[locale],
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });
}

export function filterVideos(
  videos: VideoEntry[],
  topic: VideoTopicFilter,
  query: string,
  locale: Locale
): VideoEntry[] {
  const normalizedQuery = query.trim().toLowerCase();
  return videos.filter((video) => {
    if (topic !== 'all' && video.topic !== topic) return false;
    if (!normalizedQuery) return true;
    const haystack = [
      video.title[locale],
      video.title.en,
      video.channel,
      video.description[locale],
      video.bestFor[locale],
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });
}

export function filterNews(
  articles: NewsArticle[],
  category: 'all' | NewsArticle['category']
): NewsArticle[] {
  if (category === 'all') return articles;
  return articles.filter((item) => item.category === category);
}

export function filterCounselors(
  counselors: CounselorProfile[],
  modalityFilter: 'all' | TherapyModality['id'],
  languageFilter: 'all' | Locale
): CounselorProfile[] {
  return counselors.filter((profile) => {
    if (modalityFilter !== 'all' && profile.modalityId !== modalityFilter) return false;
    if (languageFilter !== 'all' && !profile.languages.includes(languageFilter)) return false;
    return true;
  });
}

export interface ConsultationValidationInput {
  name: string;
  contact: string;
  concern: string;
  modalityId: TherapyModality['id'];
}

export interface ConsultationValidationErrors {
  name?: 'required';
  contact?: 'required' | 'invalid';
  concern?: 'required' | 'too_short';
}

export function validateConsultationInput(
  input: ConsultationValidationInput
): ConsultationValidationErrors {
  const errors: ConsultationValidationErrors = {};
  if (!input.name.trim()) {
    errors.name = 'required';
  }
  const contactTrimmed = input.contact.trim();
  if (!contactTrimmed) {
    errors.contact = 'required';
  } else if (contactTrimmed.length < 5) {
    errors.contact = 'invalid';
  }
  const concernTrimmed = input.concern.trim();
  if (!concernTrimmed) {
    errors.concern = 'required';
  } else if (concernTrimmed.length < 8) {
    errors.concern = 'too_short';
  }
  return errors;
}

export function createConsultationRecord(
  input: Omit<ConsultationRequest, 'id' | 'createdAt'>,
  now: Date = new Date()
): ConsultationRequest {
  return {
    ...input,
    id: `req-${now.getTime()}-${Math.floor(Math.random() * 1000)}`,
    createdAt: now.toISOString(),
  };
}

export function safeLoadStorage<T>(key: string, fallback: T): T {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return fallback;
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function safeSaveStorage<T>(key: string, value: T): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private browsing errors cleanly
  }
}
