export type Locale = 'zh' | 'en' | 'ja' | 'ko';

export type SectionId = 'home' | 'books' | 'news' | 'counseling' | 'videos' | 'relief';

export type ReliefTab = 'anxiety' | 'panic';

export type ThinkerFilter = 'all' | 'jung' | 'freud' | 'saved';

export type VideoTopicFilter = 'all' | 'jung' | 'freud' | 'interview';

export type BreathingProtocolId = 'physiological_sigh' | 'box_breathing' | 'four_seven_eight';

export type BreathingPhaseKind = 'inhale' | 'inhale2' | 'hold' | 'exhale' | 'holdAfter';

export interface LocalizedText {
  zh: string;
  en: string;
  ja: string;
  ko: string;
}

export interface LocalizedList {
  zh: string[];
  en: string[];
  ja: string[];
  ko: string[];
}

export interface BookEntry {
  id: string;
  accessionNo: string;
  thinker: 'jung' | 'freud';
  author: LocalizedText;
  title: LocalizedText;
  originalTitle: string;
  year: number;
  pages: number;
  readingTimeMin: number;
  coverImage?: string;
  coverAccent: 'jung' | 'freud';
  coverMotif: 'mandala' | 'doorway' | 'labyrinth' | 'strata' | 'mirror' | 'pendulum';
  summary: LocalizedText;
  quote: LocalizedText;
  concepts: LocalizedList;
  chapters: LocalizedList;
}

export interface NewsArticle {
  id: string;
  issueNo: string;
  category: 'archive' | 'clinical' | 'symposium' | 'essay';
  date: string;
  readTimeMin: number;
  author: LocalizedText;
  title: LocalizedText;
  deck: LocalizedText;
  heroImage?: string;
  body: LocalizedList;
  citations: LocalizedList;
}

export interface VideoEntry {
  id: string;
  youtubeId: string;
  section: 'recommended' | 'anxiety' | 'panic';
  topic: 'jung' | 'freud' | 'interview' | 'breathing' | 'grounding' | 'talkdown';
  channel: string;
  duration: string;
  publishedYear: number;
  title: LocalizedText;
  description: LocalizedText;
  bestFor: LocalizedText;
  languageNote: LocalizedText;
}

export interface TherapyModality {
  id: 'jungian' | 'freudian' | 'cbt' | 'somatic';
  name: LocalizedText;
  origin: LocalizedText;
  focus: LocalizedText;
  sessionCadence: LocalizedText;
  description: LocalizedText;
}

export interface CounselorProfile {
  id: string;
  name: LocalizedText;
  credentials: LocalizedText;
  modalityId: TherapyModality['id'];
  languages: Locale[];
  format: LocalizedText;
  location: LocalizedText;
  focusAreas: LocalizedList;
  bio: LocalizedText;
}

export interface HotlineEntry {
  id: string;
  regionLocale: Locale;
  regionName: LocalizedText;
  serviceName: LocalizedText;
  number: string;
  availability: LocalizedText;
  note: LocalizedText;
}

export interface ConsultationRequest {
  id: string;
  name: string;
  contact: string;
  modalityId: TherapyModality['id'];
  preferredLanguage: Locale;
  preferredTime: 'morning' | 'afternoon' | 'evening';
  concern: string;
  createdAt: string;
}

export interface BreathingStep {
  phase: BreathingPhaseKind;
  seconds: number;
  targetScale: number;
}

export interface BreathingProtocol {
  id: BreathingProtocolId;
  name: LocalizedText;
  subtitle: LocalizedText;
  steps: BreathingStep[];
}

export interface BreathingState {
  phase: BreathingPhaseKind;
  phaseIndex: number;
  secondsRemaining: number;
  phaseProgress: number;
  cycleCount: number;
  targetScale: number;
}
