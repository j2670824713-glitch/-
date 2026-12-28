import { useEffect, useState } from 'react';
import { Check, Pause, Phone, Play, RotateCcw } from 'lucide-react';
import type {
  BreathingProtocolId,
  HotlineEntry,
  Locale,
  ReliefTab,
  VideoEntry,
} from '../types';
import type { UiCopy } from '../data/uiStrings';
import { BREATHING_PROTOCOLS, getBreathingState } from '../utils/logic';
import { VideoThumbnail } from './VideoThumbnail';

interface ReliefSanctuaryProps {
  copy: UiCopy;
  locale: Locale;
  activeTab: ReliefTab;
  onChangeTab: (tab: ReliefTab) => void;
  videos: VideoEntry[];
  hotlines: HotlineEntry[];
  onPlayVideo: (video: VideoEntry) => void;
}

const SOS_LAKE_IMG = '/src/assets/images/sos_calm_sanctuary_1798432725492.jpg';

export function ReliefSanctuary({
  copy,
  locale,
  activeTab,
  onChangeTab,
  videos,
  hotlines,
  onPlayVideo,
}: ReliefSanctuaryProps) {
  const [protocolId, setProtocolId] = useState<BreathingProtocolId>(
    activeTab === 'panic' ? 'four_seven_eight' : 'physiological_sigh'
  );
  const [isRunning, setIsRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [checkedSteps, setCheckedSteps] = useState<number[]>([]);

  useEffect(() => {
    setProtocolId(activeTab === 'panic' ? 'four_seven_eight' : 'physiological_sigh');
    setIsRunning(false);
    setElapsed(0);
  }, [activeTab]);

  useEffect(() => {
    if (!isRunning) return;
    const interval = window.setInterval(() => {
      setElapsed((prev) => prev + 0.2);
    }, 200);
    return () => window.clearInterval(interval);
  }, [isRunning]);

  const protocol = BREATHING_PROTOCOLS[protocolId];
  const breathState = getBreathingState(protocol, elapsed);

  const anxietyVideos = videos.filter((v) => v.section === 'anxiety');
  const panicVideos = videos.filter((v) => v.section === 'panic');
  const displayedVideos = activeTab === 'anxiety' ? anxietyVideos : panicVideos;

  const toggleStep = (count: number) => {
    setCheckedSteps((prev) =>
      prev.includes(count) ? prev.filter((item) => item !== count) : [...prev, count]
    );
  };

  const allGrounded = checkedSteps.length === copy.relief.groundingSteps.length;
  const activeScale = isRunning ? breathState.targetScale : 1;

  return (
    <div className="space-y-12 pt-4">
      {/* Serene Sanctuary Banner */}
      <section className="relative overflow-hidden border border-[#C6D4CE] bg-[#1F5242] text-[#FBF9F5]">
        <img
          src={SOS_LAKE_IMG}
          alt={copy.relief.title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#153A2E]/92 via-[#1F5242]/78 to-[#1F5242]/42"
        />
        <div className="relative px-6 py-10 sm:px-10 sm:py-12 space-y-5 max-w-3xl">
          <p className="text-xs text-[#DCE8E3] tracking-wide font-medium">{copy.relief.kicker}</p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold leading-tight text-[#FBF9F5]">
            {activeTab === 'anxiety'
              ? copy.relief.anxietyHeroTitle
              : copy.relief.panicHeroTitle}
          </h1>
          <p className="text-base text-[#EAF2EE]/95 leading-relaxed">
            {activeTab === 'anxiety' ? copy.relief.anxietyHeroDesc : copy.relief.panicHeroDesc}
          </p>
          <p className="text-xs sm:text-sm text-[#DCE8E3] pt-2 border-t border-[#FBF9F5]/25">
            {copy.relief.reassuranceLine}
          </p>
        </div>
      </section>

      {/* Acute Anxiety / Panic Attack Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#DDD5C7] pb-5">
        <div
          role="tablist"
          aria-label="Relief mode"
          className="inline-flex items-center gap-1 p-1 bg-[#ECF2EF] rounded-lg"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'anxiety'}
            onClick={() => onChangeTab('anxiety')}
            className={`px-4 py-2.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'anxiety'
                ? 'bg-[#1F5242] text-[#FBF9F5]'
                : 'text-[#1F5242] hover:bg-[#DCE7E2]'
            }`}
          >
            {copy.relief.tabs.anxiety}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'panic'}
            onClick={() => onChangeTab('panic')}
            className={`px-4 py-2.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'panic'
                ? 'bg-[#1F5242] text-[#FBF9F5]'
                : 'text-[#1F5242] hover:bg-[#DCE7E2]'
            }`}
          >
            {copy.relief.tabs.panic}
          </button>
        </div>

        <p className="text-xs text-[#57534E]">
          {activeTab === 'anxiety'
            ? copy.relief.anxietyVideosDesc
            : copy.relief.panicVideosDesc}
        </p>
      </div>

      {/* Primary Interactive Videos First for Immediate Relief */}
      <section className="space-y-6">
        <div className="space-y-1.5">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
            {activeTab === 'anxiety'
              ? copy.relief.anxietyVideosTitle
              : copy.relief.panicVideosTitle}
          </h2>
          <p className="text-sm text-[#57534E]">
            {activeTab === 'anxiety'
              ? copy.relief.anxietyVideosDesc
              : copy.relief.panicVideosDesc}
          </p>
        </div>

        <div
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            displayedVideos.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
          } gap-7`}
        >
          {displayedVideos.map((video) => (
            <article key={video.id} className="group flex flex-col gap-3">
              <button
                type="button"
                onClick={() => onPlayVideo(video)}
                className="text-left overflow-hidden border border-[#C6D4CE] cursor-pointer"
              >
                <VideoThumbnail video={video} title={video.title[locale]} />
              </button>
              <div className="space-y-1.5">
                <p className="text-xs text-[#57534E] tabular-nums">
                  <span>{video.channel}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{video.bestFor[locale]}</span>
                </p>
                <button
                  type="button"
                  onClick={() => onPlayVideo(video)}
                  className="text-left cursor-pointer"
                >
                  <h3 className="font-serif text-xl font-semibold text-[#1C1917] leading-snug group-hover:text-[#1F5242] transition-colors">
                    {video.title[locale]}
                  </h3>
                </button>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  {video.description[locale]}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Breathing Pacer + 5-4-3-2-1 Grounding Side by Side */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Visual Breathing Pacer */}
        <div className="lg:col-span-6 p-6 sm:p-8 border border-[#C6D4CE] bg-[#ECF2EF]/55 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
                {copy.relief.pacerTitle}
              </h2>
              <span className="text-xs font-mono tabular-nums text-[#1F5242]">
                {copy.relief.cyclesLabel}: {breathState.cycleCount}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {(Object.keys(BREATHING_PROTOCOLS) as BreathingProtocolId[]).map((pid) => {
                const selected = protocolId === pid;
                return (
                  <button
                    key={pid}
                    type="button"
                    onClick={() => {
                      setProtocolId(pid);
                      setIsRunning(false);
                      setElapsed(0);
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      selected
                        ? 'bg-[#1F5242] text-[#FBF9F5]'
                        : 'bg-[#FBF9F5] text-[#1F5242] border border-[#C6D4CE] hover:bg-[#DCE7E2]'
                    }`}
                  >
                    {BREATHING_PROTOCOLS[pid].name[locale]}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-[#57534E]">{protocol.subtitle[locale]}</p>
          </div>

          <div className="flex flex-col items-center justify-center py-6">
            <div className="relative w-52 h-52 flex items-center justify-center">
              <div
                aria-hidden="true"
                className="breath-orb w-36 h-36 rounded-full bg-[#1F5242]/18 border border-[#1F5242]/45 flex items-center justify-center"
                style={{ transform: `scale(${activeScale})` }}
              >
                <div className="w-24 h-24 rounded-full bg-[#1F5242]/15" />
              </div>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                <span className="text-sm font-medium text-[#1F5242]">
                  {isRunning ? copy.relief.phases[breathState.phase] : copy.relief.readyLabel}
                </span>
                {isRunning && (
                  <span className="font-mono text-3xl tabular-nums text-[#1C1917] mt-1">
                    {breathState.secondsRemaining}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setIsRunning((prev) => !prev)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#FBF9F5] bg-[#1F5242] hover:bg-[#184134] rounded-md transition-colors cursor-pointer"
            >
              {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isRunning ? copy.relief.pauseLabel : copy.relief.startLabel}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setIsRunning(false);
                setElapsed(0);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#1F5242] border border-[#1F5242]/30 hover:bg-[#DCE7E2] rounded-md transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{copy.relief.resetLabel}</span>
            </button>
          </div>
        </div>

        {/* 5-4-3-2-1 Sensory Grounding Checklist */}
        <div className="lg:col-span-6 p-6 sm:p-8 border border-[#DDD5C7] bg-[#FBF9F5] flex flex-col justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
                {copy.relief.groundingTitle}
              </h2>
              <button
                type="button"
                onClick={() => setCheckedSteps([])}
                className="text-xs text-[#57534E] hover:text-[#1C1917] underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                {copy.relief.groundingReset}
              </button>
            </div>
            <p className="text-sm text-[#57534E]">{copy.relief.groundingSubtitle}</p>
          </div>

          <ul className="divide-y divide-[#E8E0D2]">
            {copy.relief.groundingSteps.map((step) => {
              const checked = checkedSteps.includes(step.count);
              return (
                <li key={step.count}>
                  <button
                    type="button"
                    onClick={() => toggleStep(step.count)}
                    aria-pressed={checked}
                    className="w-full py-3.5 text-left flex items-start gap-3.5 cursor-pointer group"
                  >
                    <span
                      className={`mt-0.5 w-6 h-6 rounded-md border flex items-center justify-center shrink-0 transition-colors font-mono text-xs tabular-nums ${
                        checked
                          ? 'bg-[#1F5242] border-[#1F5242] text-[#FBF9F5]'
                          : 'border-[#1C1917]/30 text-[#1C1917] group-hover:border-[#1F5242]'
                      }`}
                    >
                      {checked ? <Check className="w-3.5 h-3.5" /> : step.count}
                    </span>
                    <span className="space-y-0.5">
                      <span
                        className={`block text-sm font-semibold ${
                          checked ? 'text-[#1F5242] line-through' : 'text-[#1C1917]'
                        }`}
                      >
                        {step.label}
                      </span>
                      <span className="block text-xs text-[#57534E] leading-relaxed">
                        {step.prompt}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {allGrounded && (
            <p className="p-3.5 text-sm text-[#1F5242] bg-[#ECF2EF] border border-[#C6D4CE]">
              {copy.relief.groundingComplete}
            </p>
          )}
        </div>
      </section>

      {/* Emergency Support Notice */}
      <section className="p-6 sm:p-8 border border-[#DDD5C7] bg-[#F2EDE4]/55 space-y-5">
        <div className="space-y-1.5">
          <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
            {copy.relief.crisisTitle}
          </h2>
          <p className="text-sm text-[#57534E] max-w-3xl leading-relaxed">
            {copy.relief.crisisNote}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {hotlines.map((line) => (
            <div key={line.id} className="p-4 bg-[#FBF9F5] border border-[#DDD5C7] space-y-1.5">
              <p className="text-xs font-medium text-[#1F5242]">{line.regionName[locale]}</p>
              <p className="inline-flex items-center gap-1.5 font-mono text-sm tabular-nums text-[#1C1917]">
                <Phone className="w-3.5 h-3.5 text-[#1F5242] shrink-0" aria-hidden="true" />
                <span>{line.number}</span>
              </p>
              <p className="text-xs text-[#78716C]">{line.availability[locale]}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
