import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Crown,
  Film,
  Heart,
  Mic,
  MicOff,
  Music,
  Radio,
  Tv,
} from 'lucide-react';
import { AccessibleButton } from '../components/AccessibleButton';
import { BottomSafeBar } from '../components/BottomSafeBar';
import { SafeImage } from '../components/SafeImage';
import { TopSafeNav } from '../components/TopSafeNav';
import { ASSET_IMAGES } from '../data/initialData';
import { SizeMetrics, TopicIconType, YouTubeTopic } from '../types';

interface YouTubeScreenProps {
  metrics: SizeMetrics;
  topics: YouTubeTopic[];
  onGoHome: (holdMs: number) => void;
  onSelectTopic: (topic: YouTubeTopic, holdMs: number) => void;
  onVoiceSearchMatch: (spokenQuery: string, holdMs: number) => void;
  onLogAction: (detail: string, holdMs?: number) => void;
}

const renderTopicIcon = (icon: TopicIconType, size: number) => {
  const props = { style: { width: size, height: size }, strokeWidth: 2.5 };
  switch (icon) {
    case 'music':
      return <Music {...props} />;
    case 'radio':
      return <Radio {...props} />;
    case 'tv':
      return <Tv {...props} />;
    case 'book':
      return <BookOpen {...props} />;
    case 'heart':
      return <Heart {...props} />;
    case 'film':
    default:
      return <Film {...props} />;
  }
};

export const YouTubeScreen: React.FC<YouTubeScreenProps> = ({
  metrics,
  topics,
  onGoHome,
  onSelectTopic,
  onVoiceSearchMatch,
  onLogAction,
}) => {
  const [isListening, setIsListening] = useState(false);
  const voiceTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (voiceTimerRef.current !== null) {
        window.clearTimeout(voiceTimerRef.current);
      }
    };
  }, []);

  const handleStartVoiceSearch = (holdMs: number) => {
    setIsListening(true);
    onLogAction('Bấm nút Tìm kiếm bằng giọng nói (Mic) trên YouTube', holdMs);
  };

  const handleSimulatePhrase = (phrase: string, holdMs: number) => {
    setIsListening(false);
    onVoiceSearchMatch(phrase, holdMs);
  };

  const handleStopListening = (holdMs: number) => {
    setIsListening(false);
    onLogAction('Đã tắt nghe giọng nói YouTube', holdMs);
  };

  return (
    <div className="relative flex-1 w-full h-full bg-[#F5F5F7] flex flex-col overflow-hidden">
      <TopSafeNav
        title="YouTube"
        metrics={metrics}
        rightSlot={
          <div
            title="Tài khoản YouTube Premium đã đăng nhập sẵn từ màn hình Home gốc"
            className="flex items-center gap-2.5 px-3 py-1.5 rounded-2xl bg-slate-100 border border-slate-300"
          >
            <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-red-600 shrink-0">
              <SafeImage
                src={ASSET_IMAGES.sonMinh}
                alt="Tài khoản YouTube Premium"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-left leading-tight hidden sm:block">
              <div className="text-xs font-extrabold text-slate-900 flex items-center gap-1">
                <Crown className="w-3.5 h-3.5 text-amber-600" />
                <span>YouTube Premium</span>
              </div>
              <div className="text-[11px] font-semibold text-slate-600">
                Gia đình Ông Nội
              </div>
            </div>
          </div>
        }
      />

      <div className="flex-1 overflow-y-auto p-4 sm:p-5 flex flex-col gap-5">
        {/* Giant Voice Search (Mic) Button — Shortened label */}
        <AccessibleButton
          onActivate={handleStartVoiceSearch}
          ariaLabel="Bấm để nói tìm kiếm"
          style={{
            minHeight: `${Math.max(80, metrics.navButtonHeightPx + 14)}px`,
            padding: `${metrics.cardPaddingPx}px`,
          }}
          className="w-full rounded-3xl bg-blue-700 text-white shadow-lg border-4 border-blue-950 flex items-center justify-center gap-4 shrink-0"
        >
          <div className="p-3 rounded-2xl bg-white/20 border-2 border-white/40 shrink-0">
            <Mic
              style={{
                width: Math.min(44, Math.max(30, metrics.buttonIconPx + 4)),
                height: Math.min(44, Math.max(30, metrics.buttonIconPx + 4)),
              }}
              strokeWidth={2.75}
            />
          </div>
          <span
            style={{ fontSize: `${Math.min(34, Math.max(22, metrics.headingPx))}px` }}
            className="font-extrabold leading-tight text-center"
          >
            Bấm để nói tìm kiếm
          </span>
        </AccessibleButton>

        {/* Pinned Topics Grid */}
        <section aria-label="Các chủ đề yêu thích">
          <h2
            style={{ fontSize: `${metrics.headingPx}px` }}
            className="font-extrabold text-slate-900 mb-3"
          >
            Chọn chương trình muốn xem:
          </h2>

          <div
            style={{ gap: `${metrics.gridGapPx}px` }}
            className="grid grid-cols-1 sm:grid-cols-2"
          >
            {topics.map((topic) => (
              <AccessibleButton
                key={topic.id}
                onActivate={(holdMs) => onSelectTopic(topic, holdMs)}
                style={{
                  backgroundColor: topic.color,
                  padding: `${metrics.cardPaddingPx}px`,
                  minHeight: `${Math.max(88, metrics.navButtonHeightPx + 20)}px`,
                }}
                className="w-full rounded-3xl text-white shadow-lg border-4 border-black/15 flex items-center gap-4 text-left"
              >
                <div className="p-3.5 rounded-2xl bg-white/20 shrink-0">
                  {renderTopicIcon(
                    topic.icon,
                    Math.min(42, Math.max(30, metrics.buttonIconPx + 2))
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div
                    style={{ fontSize: `${Math.min(30, Math.max(22, metrics.buttonTextPx + 2))}px` }}
                    className="font-extrabold leading-snug"
                  >
                    {topic.title}
                  </div>
                </div>
              </AccessibleButton>
            ))}
          </div>
        </section>
      </div>

      {/* Unified Fixed Bottom Navigation */}
      <BottomSafeBar metrics={metrics} onGoHome={onGoHome} />

      {/* Simulated Voice Listening Overlay */}
      {isListening && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Đang nghe giọng nói"
          className="absolute inset-0 z-40 bg-slate-950/92 text-white flex flex-col items-center justify-between p-6 text-center"
        >
          <div className="flex-1 flex flex-col items-center justify-center gap-5 max-w-2xl">
            <div className="w-28 h-28 rounded-full bg-blue-600 border-4 border-sky-300 flex items-center justify-center shadow-[0_0_50px_rgba(56,189,248,0.55)]">
              <Mic className="w-14 h-14 text-white animate-bounce" strokeWidth={2.5} />
            </div>

            <h2
              style={{ fontSize: `${Math.max(28, metrics.headingPx + 4)}px` }}
              className="font-extrabold text-amber-300"
            >
              Đang nghe giọng nói của Ông...
            </h2>
            <p
              style={{ fontSize: `${metrics.buttonTextPx}px` }}
              className="font-semibold text-slate-200"
            >
              Ông hãy nói tên bài hát, cải lương hoặc thời sự (hoặc bấm câu mẫu bên dưới để thử):
            </p>

            <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-3 mt-2">
              {['Cải lương Lan và Điệp', 'Nhạc Bolero xưa', 'Thời sự VTV hôm nay'].map(
                (phrase) => (
                  <AccessibleButton
                    key={phrase}
                    onActivate={(holdMs) => handleSimulatePhrase(phrase, holdMs)}
                    className="rounded-2xl bg-sky-700 text-white font-bold p-4 border-2 border-sky-300 text-base sm:text-lg"
                  >
                    “{phrase}”
                  </AccessibleButton>
                )
              )}
            </div>
          </div>

          <AccessibleButton
            onActivate={handleStopListening}
            style={{ minHeight: `${metrics.navButtonHeightPx}px` }}
            className="w-full max-w-md rounded-2xl bg-red-600 text-white font-extrabold flex items-center justify-center gap-3 px-6 py-4 border-2 border-red-300"
          >
            <MicOff className="w-7 h-7" />
            <span style={{ fontSize: `${Math.min(26, metrics.buttonTextPx)}px` }}>
              Đóng tìm kiếm
            </span>
          </AccessibleButton>
        </div>
      )}
    </div>
  );
};
