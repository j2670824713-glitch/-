import { useState, type FormEvent } from 'react';
import { Check, Phone, Trash2 } from 'lucide-react';
import type {
  ConsultationRequest,
  CounselorProfile,
  HotlineEntry,
  Locale,
  TherapyModality,
} from '../types';
import { LOCALE_LABELS, type UiCopy } from '../data/uiStrings';
import {
  createConsultationRecord,
  filterCounselors,
  validateConsultationInput,
  type ConsultationValidationErrors,
} from '../utils/logic';

interface CounselingViewProps {
  copy: UiCopy;
  locale: Locale;
  modalities: TherapyModality[];
  counselors: CounselorProfile[];
  hotlines: HotlineEntry[];
  consultations: ConsultationRequest[];
  onAddConsultation: (record: ConsultationRequest) => void;
  onDeleteConsultation: (id: string) => void;
}

export function CounselingView({
  copy,
  locale,
  modalities,
  counselors,
  hotlines,
  consultations,
  onAddConsultation,
  onDeleteConsultation,
}: CounselingViewProps) {
  const [modalityFilter, setModalityFilter] = useState<'all' | TherapyModality['id']>('all');
  const [langFilter, setLangFilter] = useState<'all' | Locale>('all');

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [modalityId, setModalityId] = useState<TherapyModality['id']>('jungian');
  const [preferredLanguage, setPreferredLanguage] = useState<Locale>(locale);
  const [preferredTime, setPreferredTime] = useState<'morning' | 'afternoon' | 'evening'>('evening');
  const [concern, setConcern] = useState('');
  const [errors, setErrors] = useState<ConsultationValidationErrors>({});
  const [successVisible, setSuccessVisible] = useState(false);

  const visibleCounselors = filterCounselors(counselors, modalityFilter, langFilter);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateConsultationInput({
      name,
      contact,
      concern,
      modalityId,
    });
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      setSuccessVisible(false);
      return;
    }

    const record = createConsultationRecord({
      name: name.trim(),
      contact: contact.trim(),
      modalityId,
      preferredLanguage,
      preferredTime,
      concern: concern.trim(),
    });
    onAddConsultation(record);
    setName('');
    setContact('');
    setConcern('');
    setErrors({});
    setSuccessVisible(true);
  };

  const getModalityName = (id: TherapyModality['id']) =>
    modalities.find((m) => m.id === id)?.name[locale] || id;

  return (
    <div className="space-y-16 pt-4">
      <div className="space-y-3 border-b border-[#DDD5C7] pb-7">
        <p className="text-xs text-[#1F5242] font-medium tracking-wide">
          {copy.counseling.kicker}
        </p>
        <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1C1917]">
          {copy.counseling.title}
        </h1>
        <p className="text-base text-[#57534E] max-w-2xl leading-relaxed">
          {copy.counseling.subtitle}
        </p>
      </div>

      {/* Modalities Comparison */}
      <section className="space-y-6">
        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
          {copy.counseling.modalitiesTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {modalities.map((mod) => (
            <div
              key={mod.id}
              className="p-6 border border-[#DDD5C7] bg-[#FBF9F5] flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <p className="text-xs text-[#78716C]">{mod.origin[locale]}</p>
                <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
                  {mod.name[locale]}
                </h3>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  {mod.description[locale]}
                </p>
              </div>
              <dl className="divide-y divide-[#E8E0D2] text-xs pt-2">
                <div className="py-2 flex justify-between gap-4">
                  <dt className="text-[#78716C] shrink-0">{copy.books.conceptsLabel}</dt>
                  <dd className="text-[#1C1917] text-right">{mod.focus[locale]}</dd>
                </div>
                <div className="py-2 flex justify-between gap-4">
                  <dt className="text-[#78716C] shrink-0">{copy.counseling.cadenceLabel}</dt>
                  <dd className="text-[#1C1917] text-right tabular-nums">
                    {mod.sessionCadence[locale]}
                  </dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </section>

      {/* Reference Practitioners */}
      <section className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#DDD5C7] pb-4">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
            {copy.counseling.specialistsTitle}
          </h2>
          <div className="flex flex-wrap gap-3">
            <label className="flex items-center gap-2 text-xs text-[#57534E]">
              <span>{copy.counseling.modalityFilterLabel}</span>
              <select
                value={modalityFilter}
                onChange={(event) =>
                  setModalityIdFilter(event.target.value as 'all' | TherapyModality['id'])
                }
                className="px-2.5 py-1.5 text-sm bg-[#FBF9F5] border border-[#DDD5C7] rounded-md text-[#1C1917]"
              >
                <option value="all">{copy.common.all}</option>
                {modalities.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name[locale]}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex items-center gap-2 text-xs text-[#57534E]">
              <span>{copy.counseling.languageFilterLabel}</span>
              <select
                value={langFilter}
                onChange={(event) => setLangFilter(event.target.value as 'all' | Locale)}
                className="px-2.5 py-1.5 text-sm bg-[#FBF9F5] border border-[#DDD5C7] rounded-md text-[#1C1917]"
              >
                <option value="all">{copy.common.all}</option>
                {(['zh', 'en', 'ja', 'ko'] as Locale[]).map((loc) => (
                  <option key={loc} value={loc}>
                    {LOCALE_LABELS[loc]}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {visibleCounselors.length === 0 ? (
          <div className="py-12 text-center border border-dashed border-[#DDD5C7] bg-[#F2EDE4]/40 space-y-3">
            <p className="text-sm text-[#57534E]">{copy.common.noResults}</p>
            <button
              type="button"
              onClick={() => {
                setModalityFilter('all');
                setLangFilter('all');
              }}
              className="px-4 py-2 text-sm text-[#1C1917] border border-[#1C1917]/25 rounded-md hover:bg-[#F2EDE4] cursor-pointer"
            >
              {copy.common.resetFilters}
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#DDD5C7] border-b border-[#DDD5C7]">
            {visibleCounselors.map((profile) => (
              <div
                key={profile.id}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-start"
              >
                <div className="md:col-span-4 space-y-1">
                  <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
                    {profile.name[locale]}
                  </h3>
                  <p className="text-xs text-[#57534E]">{profile.credentials[locale]}</p>
                  <p className="text-xs text-[#78716C] pt-1">
                    {profile.languages.map((l) => LOCALE_LABELS[l]).join(' · ')}
                  </p>
                </div>
                <div className="md:col-span-5 space-y-2">
                  <p className="text-sm text-[#1C1917]/90 leading-relaxed">
                    {profile.bio[locale]}
                  </p>
                  <p className="text-xs text-[#78716C]">
                    {profile.focusAreas[locale].join(' · ')}
                  </p>
                </div>
                <div className="md:col-span-3 md:text-right space-y-2 text-xs text-[#57534E]">
                  <p>{profile.format[locale]}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setModalityId(profile.modalityId);
                      const formEl = document.getElementById('consultation-draft-form');
                      formEl?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex text-sm font-medium text-[#1F5242] hover:underline underline-offset-4 cursor-pointer"
                  >
                    {copy.counseling.formTitle} →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Consultation Draft Form + Saved History */}
      <section
        id="consultation-draft-form"
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
      >
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 p-6 sm:p-8 border border-[#DDD5C7] bg-[#F2EDE4]/45 space-y-5"
        >
          <div className="space-y-1.5">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
              {copy.counseling.formTitle}
            </h2>
            <p className="text-sm text-[#57534E]">{copy.counseling.formSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="c-name" className="text-xs font-medium text-[#1C1917]">
                {copy.counseling.nameLabel}
              </label>
              <input
                id="c-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder={copy.counseling.namePlaceholder}
                className="w-full px-3 py-2.5 text-sm bg-[#FBF9F5] border border-[#DDD5C7] rounded-md text-[#1C1917] placeholder:text-[#78716C]"
              />
              {errors.name && (
                <p className="text-xs text-[#9A3412]">{copy.counseling.errors.nameRequired}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="c-contact" className="text-xs font-medium text-[#1C1917]">
                {copy.counseling.contactLabel}
              </label>
              <input
                id="c-contact"
                type="text"
                value={contact}
                onChange={(e) => {
                  setContact(e.target.value);
                  if (errors.contact) setErrors((prev) => ({ ...prev, contact: undefined }));
                }}
                placeholder={copy.counseling.contactPlaceholder}
                className="w-full px-3 py-2.5 text-sm bg-[#FBF9F5] border border-[#DDD5C7] rounded-md text-[#1C1917] placeholder:text-[#78716C]"
              />
              {errors.contact && (
                <p className="text-xs text-[#9A3412]">
                  {errors.contact === 'required'
                    ? copy.counseling.errors.contactRequired
                    : copy.counseling.errors.contactInvalid}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="c-modality" className="text-xs font-medium text-[#1C1917]">
                {copy.counseling.modalitySelectLabel}
              </label>
              <select
                id="c-modality"
                value={modalityId}
                onChange={(e) => setModalityId(e.target.value as TherapyModality['id'])}
                className="w-full px-3 py-2.5 text-sm bg-[#FBF9F5] border border-[#DDD5C7] rounded-md text-[#1C1917]"
              >
                {modalities.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name[locale]}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="c-lang" className="text-xs font-medium text-[#1C1917]">
                {copy.counseling.preferredLangLabel}
              </label>
              <select
                id="c-lang"
                value={preferredLanguage}
                onChange={(e) => setPreferredLanguage(e.target.value as Locale)}
                className="w-full px-3 py-2.5 text-sm bg-[#FBF9F5] border border-[#DDD5C7] rounded-md text-[#1C1917]"
              >
                {(['zh', 'en', 'ja', 'ko'] as Locale[]).map((loc) => (
                  <option key={loc} value={loc}>
                    {LOCALE_LABELS[loc]}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="c-time" className="text-xs font-medium text-[#1C1917]">
                {copy.counseling.timeSlotLabel}
              </label>
              <select
                id="c-time"
                value={preferredTime}
                onChange={(e) =>
                  setPreferredTime(e.target.value as 'morning' | 'afternoon' | 'evening')
                }
                className="w-full px-3 py-2.5 text-sm bg-[#FBF9F5] border border-[#DDD5C7] rounded-md text-[#1C1917]"
              >
                <option value="morning">{copy.counseling.timeSlots.morning}</option>
                <option value="afternoon">{copy.counseling.timeSlots.afternoon}</option>
                <option value="evening">{copy.counseling.timeSlots.evening}</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="c-concern" className="text-xs font-medium text-[#1C1917]">
              {copy.counseling.concernLabel}
            </label>
            <textarea
              id="c-concern"
              rows={4}
              value={concern}
              onChange={(e) => {
                setConcern(e.target.value);
                if (errors.concern) setErrors((prev) => ({ ...prev, concern: undefined }));
              }}
              placeholder={copy.counseling.concernPlaceholder}
              className="w-full p-3 text-sm bg-[#FBF9F5] border border-[#DDD5C7] rounded-md text-[#1C1917] placeholder:text-[#78716C]"
            />
            {errors.concern && (
              <p className="text-xs text-[#9A3412]">
                {errors.concern === 'required'
                  ? copy.counseling.errors.concernRequired
                  : copy.counseling.errors.concernTooShort}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="submit"
              className="px-5 py-2.5 text-sm font-medium text-[#FBF9F5] bg-[#1C1917] hover:bg-[#332E2A] rounded-md transition-colors cursor-pointer"
            >
              {copy.counseling.submitButton}
            </button>
            {successVisible && (
              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1F5242]">
                <Check className="w-4 h-4" />
                <span>{copy.counseling.submittedSuccess}</span>
              </p>
            )}
          </div>
        </form>

        {/* Saved Drafts List */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
            {copy.counseling.historyTitle}
          </h3>
          {consultations.length === 0 ? (
            <p className="text-sm text-[#78716C] border border-dashed border-[#DDD5C7] p-6">
              {copy.counseling.historyEmpty}
            </p>
          ) : (
            <div className="divide-y divide-[#DDD5C7] border-t border-b border-[#DDD5C7]">
              {consultations.map((rec) => (
                <div key={rec.id} className="py-4 space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-[#1C1917]">{rec.name}</p>
                    <button
                      type="button"
                      onClick={() => onDeleteConsultation(rec.id)}
                      aria-label={`${copy.counseling.deleteRecord} ${rec.name}`}
                      className="text-[#78716C] hover:text-[#9A3412] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-[#78716C]">
                    {getModalityName(rec.modalityId)} · {LOCALE_LABELS[rec.preferredLanguage]} ·{' '}
                    {copy.counseling.timeSlots[rec.preferredTime]}
                  </p>
                  <p className="text-sm text-[#57534E] leading-relaxed">{rec.concern}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Crisis Hotlines */}
      <section className="space-y-5 border-t border-[#DDD5C7] pt-12">
        <div className="space-y-1.5">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
            {copy.counseling.hotlinesTitle}
          </h2>
          <p className="text-sm text-[#57534E]">{copy.counseling.hotlinesSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {hotlines.map((line) => (
            <div key={line.id} className="p-5 border border-[#DDD5C7] bg-[#FBF9F5] space-y-2.5">
              <p className="text-xs font-medium text-[#1F5242]">{line.regionName[locale]}</p>
              <p className="text-sm font-semibold text-[#1C1917] leading-snug">
                {line.serviceName[locale]}
              </p>
              <p className="inline-flex items-center gap-1.5 font-mono text-sm tabular-nums text-[#1C1917]">
                <Phone className="w-3.5 h-3.5 text-[#1F5242] shrink-0" aria-hidden="true" />
                <span>{line.number}</span>
              </p>
              <p className="text-xs text-[#78716C]">
                {line.availability[locale]} · {line.note[locale]}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );

  function setModalityIdFilter(val: 'all' | TherapyModality['id']) {
    setModalityFilter(val);
  }
}
