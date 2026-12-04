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
  Search,
  Tv,
} from 'lucide-react';
import { AccessibleButton } from '../components/AccessibleButton';
import { BottomSafeBar } from '../components/BottomSafeBar';
import { SafeImage } from '../components/SafeImage';
import { TopSafeNav } from '../components/TopSafeNav';
import { ASSET_IMAGES, getContrastTextColor } from '../data/initialData';
import { SizeMetrics, TopicIconType, YouTubeTopic } from '../types';

interface SpeechRecognitionResultItem {
  transcript: string;
}

interface SpeechRecognitionResult {
  isFinal: boolean;
  0: SpeechRecognitionResultItem;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResult>;
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  onstart: (() => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

type MicStatus = 'idle' | 'listening' | 'blocked' | 'unsupported' | 'ended';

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

function getSpeechRecognitionCtor(): SpeechRecognitionConstructor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

export const YouTubeScreen: React.FC<YouTubeScreenProps> = ({
  metrics,
  topics,
  onGoHome,
  onSelectTopic,
  onVoiceSearchMatch,
  onLogAction,
}) => {
  const [isListening, setIsListening] = useState(false);
  const [micStatus, setMicStatus] = useState<MicStatus>('idle');
  const [micHint, setMicHint] = useState('');
  const [spokenText, setSpokenText] = useState('');
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  const stopSpeechRecognition = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.onresult = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.onend = null;
        recognitionRef.current.abort();
      } catch {
        // Ignore cleanup error
      }
      recognitionRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      stopSpeechRecognition();
    };
  }, []);

  const startWebSpeechMic = () => {
    stopSpeechRecognition();
    const SpeechRec = getSpeechRecognitionCtor();
    if (!SpeechRec) {
      setMicStatus('unsupported');
      setMicHint(
        'Trình duyệt hoặc khung xem trước không hỗ trợ Web Speech API. Ông có thể gõ hoặc bấm câu mẫu bên dưới để kiểm thử.'
      );
      return;
    }

    try {
      const recognition = new SpeechRec();
      recognition.lang = 'vi-VN';
      recognition.interimResults = true;
      recognition.continuous = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setMicStatus('listening');
        setMicHint('Micro tiếng Việt đang nghe trực tiếp — Ông hãy nói...');
      };

      recognition.onresult = (event: SpeechRecognitionEventLike) => {
        let combined = '';
        let hasFinal = false;
        for (let i = 0; i < event.results.length; i++) {
          const res = event.results[i];
          combined += res[0]?.transcript || '';
          if (res.isFinal) {
            hasFinal = true;
          }
        }
        const cleaned = combined.trim();
        if (cleaned) {
          setSpokenText(cleaned);
        }
        if (hasFinal && cleaned) {
          stopSpeechRecognition();
          setIsListening(false);
          setMicStatus('idle');
          onVoiceSearchMatch(cleaned, 0);
        }
      };

      recognition.onerror = (event: SpeechRecognitionErrorEventLike) => {
        const errCode = event.error;
        if (errCode === 'not-allowed' || errCode === 'service-not-allowed' || errCode === 'audio-capture') {
          setMicStatus('blocked');
          setMicHint(
            'Micro đang bị chặn hoặc không có quyền truy cập trong khung xem trước. Hãy gõ hoặc chọn câu mẫu bên dưới để kiểm thử.'
          );
        } else {
          setMicStatus('ended');
          setMicHint(
            'Chưa nghe rõ giọng nói. Ông bấm "Nghe lại bằng Mic" hoặc gõ/chọn câu mẫu bên dưới.'
          );
        }
      };

      recognition.onend = () => {
        setMicStatus((prev) => (prev === 'listening' ? 'ended' : prev));
      };

      recognitionRef.current = recognition;
      setMicStatus('listening');
      setMicHint('Đang khởi động micro tiếng Việt (vi-VN)...');
      recognition.start();
    } catch {
      setMicStatus('blocked');
      setMicHint(
        'Không thể bật micro trong trình duyệt này. Hãy gõ hoặc chọn câu mẫu bên dưới để kiểm thử.'
      );
    }
  };

  const handleStartVoiceSearch = (holdMs: number) => {
    setSpokenText('');
    setIsListening(true);
    onLogAction('Bấm nút Tìm kiếm bằng giọng nói (Mic) trên YouTube', holdMs);
    startWebSpeechMic();
  };

  const handleSimulatePhrase = (phrase: string, holdMs: number) => {
    const trimmed = phrase.trim();
    if (!trimmed) return;
    stopSpeechRecognition();
    setIsListening(false);
    setMicStatus('idle');
    onVoiceSearchMatch(trimmed, holdMs);
  };

  const handleStopListening = (holdMs: number) => {
    stopSpeechRecognition();
    setIsListening(false);
    setMicStatus('idle');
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
        {/* Giant Voice Search (Mic) Button */}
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
            className="font-extrabold leading-tight text-center uppercase"
          >
            BẤM ĐỂ NÓI TÌM KIẾM
          </span>
        </AccessibleButton>

        {/* Pinned Topics Grid */}
        <section aria-label="Các chủ đề yêu thích">
          <h2
            style={{ fontSize: `${metrics.headingPx}px` }}
            className="font-extrabold text-slate-900 mb-3"
          >
            Chọn chủ đề muốn xem:
          </h2>

          <div
            style={{ gap: `${metrics.gridGapPx}px` }}
            className="grid grid-cols-1 sm:grid-cols-2"
          >
            {topics.map((topic) => {
              const fg = topic.textColor || getContrastTextColor(topic.color);
              const isDarkInk = fg !== '#FFFFFF';
              return (
                <AccessibleButton
                  key={topic.id}
                  onActivate={(holdMs) => onSelectTopic(topic, holdMs)}
                  style={{
                    backgroundColor: topic.color,
                    color: fg,
                    padding: `${metrics.cardPaddingPx}px`,
                    minHeight: `${Math.max(88, metrics.navButtonHeightPx + 20)}px`,
                  }}
                  className="w-full rounded-3xl shadow-lg border-4 border-black/15 flex items-center gap-4 text-left"
                >
                  <div
                    className={`p-3.5 rounded-2xl shrink-0 ${
                      isDarkInk ? 'bg-black/10' : 'bg-white/20'
                    }`}
                  >
                    {renderTopicIcon(
                      topic.icon,
                      Math.min(42, Math.max(30, metrics.buttonIconPx + 2))
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div
                      style={{ fontSize: `${Math.min(30, Math.max(22, metrics.buttonTextPx + 2))}px` }}
                      className="font-extrabold leading-snug uppercase"
                    >
                      {topic.title}
                    </div>
                  </div>
                </AccessibleButton>
              );
            })}
          </div>
        </section>
      </div>

      {/* Unified Fixed Bottom Navigation */}
      <BottomSafeBar metrics={metrics} onGoHome={onGoHome} />

      {/* Live Web Speech API (vi-VN) + Fallback Input & Quick Phrases Overlay */}
      {isListening && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Đang nghe giọng nói"
          className="absolute inset-0 z-40 bg-slate-950/94 text-white flex flex-col items-center justify-between p-5 sm:p-6 text-center overflow-y-auto"
        >
          <div className="flex-1 flex flex-col items-center justify-center gap-4 max-w-2xl w-full">
            <button
              type="button"
              onClick={startWebSpeechMic}
              className={`w-24 h-24 rounded-full border-4 flex items-center justify-center cursor-pointer transition-all ${
                micStatus === 'listening'
                  ? 'bg-blue-600 border-sky-300 shadow-[0_0_50px_rgba(56,189,248,0.6)]'
                  : 'bg-slate-800 border-slate-400 hover:bg-blue-700'
              }`}
              title="Bấm để thử bật lại Micro (Web Speech API tiếng Việt)"
            >
              <Mic
                className={`w-12 h-12 text-white ${
                  micStatus === 'listening' ? 'animate-bounce' : ''
                }`}
                strokeWidth={2.5}
              />
            </button>

            <h2
              style={{ fontSize: `${Math.max(24, metrics.headingPx + 2)}px` }}
              className="font-extrabold text-amber-300"
            >
              {micStatus === 'listening'
                ? 'Đang nghe giọng nói của Ông (vi-VN)...'
                : 'Kiểm thử tìm kiếm giọng nói'}
            </h2>

            <p
              style={{ fontSize: `${Math.max(15, metrics.buttonSubPx + 1)}px` }}
              className="font-semibold text-slate-200 max-w-xl"
            >
              {micHint ||
                'Ông hãy nói trực tiếp vào micro, hoặc gõ / chọn câu mẫu bên dưới:'}
            </p>

            {micStatus !== 'listening' && (
              <button
                type="button"
                onClick={startWebSpeechMic}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-extrabold border border-sky-300 cursor-pointer"
              >
                <Mic className="w-4 h-4" />
                <span>THỬ NGHE LẠI BẰNG MICRO</span>
              </button>
            )}

            {/* Always-available Text Input + Quick Sample Phrases */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSimulatePhrase(spokenText, 0);
              }}
              className="w-full flex flex-col sm:flex-row gap-2.5 mt-1"
            >
              <input
                type="text"
                value={spokenText}
                onChange={(e) => setSpokenText(e.target.value)}
                placeholder="Kết quả mic hoặc gõ giả lập (vd: Chèo cổ, Cải lương, Thời sự)..."
                className="flex-1 px-4 py-3 rounded-2xl bg-slate-900 border-2 border-sky-400 text-white placeholder-slate-400 text-base sm:text-lg font-bold focus:outline-none focus:border-amber-300"
              />
              <button
                type="submit"
                disabled={!spokenText.trim()}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-45 text-white font-extrabold text-base sm:text-lg border-2 border-emerald-300 cursor-pointer shrink-0"
              >
                <Search className="w-5 h-5" />
                <span>TÌM NGAY</span>
              </button>
            </form>

            <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-3 mt-1">
              {['Cải lương Lan và Điệp', 'Nhạc Bolero xưa', 'Thời sự VTV hôm nay'].map(
                (phrase) => (
                  <AccessibleButton
                    key={phrase}
                    onActivate={(holdMs) => handleSimulatePhrase(phrase, holdMs)}
                    className="rounded-2xl bg-sky-700 text-white font-bold p-3.5 border-2 border-sky-300 text-base uppercase"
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
            className="w-full max-w-md rounded-2xl bg-red-600 text-white font-extrabold flex items-center justify-center gap-3 px-6 py-4 border-2 border-red-300 mt-4 shrink-0"
          >
            <MicOff className="w-7 h-7" />
            <span style={{ fontSize: `${Math.min(26, metrics.buttonTextPx)}px` }}>
              ĐÓNG TÌM KIẾM
            </span>
          </AccessibleButton>
        </div>
      )}
    </div>
  );
};
