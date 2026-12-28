import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BREATHING_PROTOCOLS,
  filterBooks,
  filterCounselors,
  filterNews,
  filterVideos,
  getBreathingState,
  validateConsultationInput,
} from './logic';
import { BOOKS_DATA } from '../data/booksData';
import { VIDEOS_DATA } from '../data/videosData';
import { NEWS_DATA } from '../data/newsData';
import { COUNSELOR_DIRECTORY } from '../data/counselingData';

test('filterBooks narrows by thinker, saved ids, and multilingual search', () => {
  const jungOnly = filterBooks(BOOKS_DATA, 'jung', '', [], 'en');
  assert.ok(jungOnly.length > 0);
  assert.ok(jungOnly.every((b) => b.thinker === 'jung'));

  const savedOnly = filterBooks(BOOKS_DATA, 'saved', '', ['freud-ego-id'], 'zh');
  assert.equal(savedOnly.length, 1);
  assert.equal(savedOnly[0].id, 'freud-ego-id');

  const jpSearch = filterBooks(BOOKS_DATA, 'all', '夢判断', [], 'ja');
  assert.equal(jpSearch.length, 1);
  assert.equal(jpSearch[0].id, 'freud-interpretation-dreams');
});

test('filterVideos returns topic matches without losing multilingual search', () => {
  const recommended = VIDEOS_DATA.filter((v) => v.section === 'recommended');
  const interviews = filterVideos(recommended, 'interview', '', 'en');
  assert.equal(interviews.length, 1);
  assert.equal(interviews[0].youtubeId, 'MLh6Yn5iXug');

  const freudSearch = filterVideos(recommended, 'freud', 'CrashCourse', 'ko');
  assert.equal(freudSearch.length, 1);
  assert.equal(freudSearch[0].youtubeId, 'mUELAiHbCxc');
});

test('filterNews and filterCounselors isolate categories and languages cleanly', () => {
  const clinical = filterNews(NEWS_DATA, 'clinical');
  assert.equal(clinical.length, 1);
  assert.equal(clinical[0].category, 'clinical');

  const koCounselors = filterCounselors(COUNSELOR_DIRECTORY, 'all', 'ko');
  assert.equal(koCounselors.length, 1);
  assert.equal(koCounselors[0].id, 'c-park');

  const jungCounselors = filterCounselors(COUNSELOR_DIRECTORY, 'jungian', 'zh');
  assert.equal(jungCounselors.length, 1);
  assert.equal(jungCounselors[0].id, 'c-lin');
});

test('getBreathingState transitions smoothly across physiological sigh phases', () => {
  const protocol = BREATHING_PROTOCOLS.physiological_sigh; // 3s + 1s + 6s = 10s cycle

  const s0 = getBreathingState(protocol, 0.2);
  assert.equal(s0.phase, 'inhale');
  assert.equal(s0.cycleCount, 0);

  const s1 = getBreathingState(protocol, 3.3);
  assert.equal(s1.phase, 'inhale2');
  assert.equal(s1.cycleCount, 0);

  const s2 = getBreathingState(protocol, 5.0);
  assert.equal(s2.phase, 'exhale');
  assert.equal(s2.secondsRemaining, 5);
  assert.equal(s2.cycleCount, 0);

  const s3 = getBreathingState(protocol, 10.5);
  assert.equal(s3.phase, 'inhale');
  assert.equal(s3.cycleCount, 1);
});

test('validateConsultationInput flags empty or short required inputs', () => {
  const emptyErrors = validateConsultationInput({
    name: '   ',
    contact: '',
    concern: 'hi',
    modalityId: 'jungian',
  });
  assert.equal(emptyErrors.name, 'required');
  assert.equal(emptyErrors.contact, 'required');
  assert.equal(emptyErrors.concern, 'too_short');

  const valid = validateConsultationInput({
    name: 'Claire',
    contact: 'claire@example.com',
    concern: 'Experiencing recurring anxiety dreams this month.',
    modalityId: 'jungian',
  });
  assert.deepEqual(valid, {});
});
