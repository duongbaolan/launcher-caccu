import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Captions,
  CaptionsOff,
  Pause,
  Play,
  Volume1,
  Volume2,
} from 'lucide-react';
import { AccessibleButton } from '../components/AccessibleButton';
import { BottomSafeBar } from '../components/BottomSafeBar';
import { SafeImage } from '../components/SafeImage';
import { SizeMetrics, YouTubeVideo } from '../types';

interface YouTubePlayerScreenProps {
  metrics: SizeMetrics;
  video: YouTubeVideo;
  onGoHome: (holdMs: number) => void;
  onGoBack: (holdMs: number) => void;
  onLogAction: (detail: string, holdMs?: number) => void;
}

function formatSeconds(totalSeconds: number): string {
  const clamped = Math.max(0, Math.round(totalSeconds));
  const mins = Math.floor(clamped / 60)
    .toString()
    .padStart(2, '0');
  const secs = (clamped % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}

export const YouTubePlayerScreen: React.FC<YouTubePlayerScreenProps> = ({
  metrics,
  video,
  onGoHome,
  onGoBack,
  onLogAction,
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [progress, setProgress] = useState(14);
  const [lineIndex, setLineIndex] = useState(0);
  const [volume, setVolume] = useState(80);
  const [showVolumeBar, setShowVolumeBar] = useState(false);
  const [isScrubbing, setIsScrubbing] = useState(false);

  const volumeTimerRef = useRef<number | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const totalDurationSeconds = video.durationSeconds || 1800;

  useEffect(() => {
    if (!isPlaying || isScrubbing) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 0.5));
    }, 600);
    return () => window.clearInterval(timer);
  }, [isPlaying, isScrubbing]);

  useEffect(() => {
    if (!isPlaying || video.scriptLines.length <= 1) return;
    const lineTimer = window.setInterval(() => {
      setLineIndex((prev) => (prev + 1) % video.scriptLines.length);
    }, 4000);
    return () => window.clearInterval(lineTimer);
  }, [isPlaying, video.scriptLines.length]);

  useEffect(() => {
    return () => {
      if (volumeTimerRef.current !== null) {
        window.clearTimeout(volumeTimerRef.current);
      }
    };
  }, []);

  const triggerVolumeChange = (delta: number, holdMs: number) => {
    const nextVolume = Math.max(0, Math.min(100, volume + delta));
    setVolume(nextVolume);
    setShowVolumeBar(true);

    if (volumeTimerRef.current !== null) {
      window.clearTimeout(volumeTimerRef.current);
    }
    // Automatically disappears after exactly 1 second (1000ms)
    volumeTimerRef.current = window.setTimeout(() => {
      setShowVolumeBar(false);
      volumeTimerRef.current = null;
    }, 1000);

    onLogAction(
      `${delta > 0 ? 'Tăng' : 'Giảm'} âm lượng YouTube lên ${nextVolume}%`,
      holdMs
    );
  };

  const handleTogglePlay = (holdMs: number) => {
    const next = !isPlaying;
    setIsPlaying(next);
    onLogAction(
      `${next ? 'Phát tiếp' : 'Tạm dừng'} video: ${video.title}`,
      holdMs
    );
  };

  const handleToggleSubtitles = (holdMs: number) => {
    const next = !showSubtitles;
    setShowSubtitles(next);
    onLogAction(
      `${next ? 'Bật' : 'Tắt'} phụ đề khi xem video: ${video.title}`,
      holdMs
    );
  };

  const computeProgressFromClientX = (clientX: number): number => {
    const el = trackRef.current;
    if (!el) return progress;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return progress;
    const ratio = (clientX - rect.left) / rect.width;
    return Math.max(0, Math.min(100, Math.round(ratio * 100)));
  };

  const handleTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsScrubbing(true);
    setProgress(computeProgressFromClientX(e.clientX));
  };

  const handleTrackPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isScrubbing) return;
    setProgress(computeProgressFromClientX(e.clientX));
  };

  const handleTrackPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isScrubbing) return;
    const finalPct = computeProgressFromClientX(e.clientX);
    setProgress(finalPct);
    setIsScrubbing(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if not captured
    }
    const seekTime = formatSeconds((finalPct / 100) * totalDurationSeconds);
    onLogAction(`Tua ngón tay đến mốc ${seekTime} (${finalPct}%) trên YouTube`);
  };

  const currentLine =
    video.scriptLines[lineIndex] || 'Đang phát chương trình âm thanh rõ nét...';

  const currentSeconds = Math.round((progress / 100) * totalDurationSeconds);
  const controlTextPx = Math.min(22, Math.max(15, metrics.buttonTextPx - 3));
  const controlIconPx = Math.min(30, Math.max(22, metrics.buttonIconPx - 6));
  const volIconPx = Math.min(30, Math.max(22, metrics.buttonIconPx - 6));

  return (
    <div className="flex-1 w-full h-full bg-slate-950 text-white flex flex-col overflow-hidden">
      {/* Minimalist Video Stage */}
      <div
        style={{ backgroundColor: video.accentColor }}
        className="relative flex-1 min-h-0 flex flex-col items-center justify-center p-6 pr-28 sm:pr-32 overflow-hidden"
      >
        {video.thumbnailUrl ? (
          <div className="absolute inset-0">
            <SafeImage
              src={video.thumbnailUrl}
              alt={video.title}
              className="w-full h-full object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/50" />
          </div>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-black/85" />
        )}

        <div className="relative z-10 max-w-3xl text-center flex flex-col items-center gap-4">
          <div className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-black/70 border border-white/25">
            <Volume2 className="w-6 h-6 text-amber-300" />
            <span
              style={{ fontSize: `${metrics.buttonSubPx}px` }}
              className="font-bold text-amber-200"
            >
              {isPlaying ? 'Đang phát...' : 'Đã tạm dừng'} · {video.channel}
            </span>
          </div>

          <h1
            style={{ fontSize: `${Math.max(24, metrics.headingPx + 4)}px` }}
            className="font-extrabold text-white leading-snug text-balance caption-outline"
          >
            {video.title}
          </h1>

          {/* Animated Simulated Audio Equalizer */}
          <div className="flex items-end gap-2 h-10 my-1" aria-hidden="true">
            {[0.45, 0.9, 0.65, 1, 0.7, 0.85, 0.5].map((h, i) => (
              <div
                key={i}
                style={{
                  height: isPlaying ? `${Math.round(h * 100)}%` : '22%',
                }}
                className={`w-3 rounded-full bg-amber-300 transition-all duration-300 ${
                  isPlaying ? 'opacity-95' : 'opacity-40'
                }`}
              />
            ))}
          </div>

          {/* Transparent Outlined Subtitle / Lyrics (Default ON, togglable via Phụ đề button) */}
          {showSubtitles && (
            <p
              style={{ fontSize: `${metrics.captionPx}px` }}
              className="font-extrabold text-yellow-300 leading-snug caption-outline px-2"
            >
              {currentLine}
            </p>
          )}
        </div>

        {/* Finger Scrubbable Video Progress Bar */}
        <div className="relative z-10 w-full max-w-3xl mt-5 flex flex-col gap-2">
          <div className="flex items-center justify-between text-sm sm:text-base font-extrabold font-mono-tabular text-amber-200 caption-outline">
            <span>{formatSeconds(currentSeconds)}</span>
            <span className="text-xs sm:text-sm text-white/90 font-sans">
              Chạm hoặc kéo ngón tay trên thanh để tua video
            </span>
            <span>{video.duration}</span>
          </div>

          <div
            ref={trackRef}
            role="slider"
            aria-label="Thanh tua video YouTube"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress)}
            onPointerDown={handleTrackPointerDown}
            onPointerMove={handleTrackPointerMove}
            onPointerUp={handleTrackPointerUp}
            onPointerCancel={handleTrackPointerUp}
            className="relative w-full py-3 cursor-pointer touch-none flex items-center"
          >
            <div className="w-full h-5 bg-white/30 rounded-full overflow-hidden border-2 border-white/50">
              <div
                style={{ width: `${progress}%` }}
                className="h-full bg-amber-400"
              />
            </div>
            <div
              style={{ left: `calc(${progress}% - 14px)` }}
              className="absolute w-7 h-7 rounded-full bg-white border-4 border-amber-500 shadow-lg pointer-events-none"
            />
          </div>
        </div>

        {/* Right Side: Tall Vertical Semi-Transparent Volume Buttons */}
        <div className="absolute right-3 top-6 bottom-6 w-20 sm:w-24 flex flex-col gap-3 z-20">
          <AccessibleButton
            onActivate={(holdMs) => triggerVolumeChange(10, holdMs)}
            ariaLabel="Tăng tiếng"
            className="flex-1 rounded-2xl bg-teal-700/40 backdrop-blur-[2px] text-white px-2 py-3 shadow-lg border-2 border-teal-200/75 flex flex-col items-center justify-center gap-1.5"
          >
            <Volume2
              style={{ width: volIconPx, height: volIconPx }}
              strokeWidth={2.75}
            />
            <span
              style={{ fontSize: `${Math.min(18, Math.max(14, metrics.buttonSubPx))}px` }}
              className="font-extrabold leading-tight text-center caption-outline"
            >
              TĂNG TIẾNG
            </span>
          </AccessibleButton>

          <AccessibleButton
            onActivate={(holdMs) => triggerVolumeChange(-10, holdMs)}
            ariaLabel="Giảm tiếng"
            className="flex-1 rounded-2xl bg-amber-700/40 backdrop-blur-[2px] text-white px-2 py-3 shadow-lg border-2 border-amber-200/75 flex flex-col items-center justify-center gap-1.5"
          >
            <Volume1
              style={{ width: volIconPx, height: volIconPx }}
              strokeWidth={2.75}
            />
            <span
              style={{ fontSize: `${Math.min(18, Math.max(14, metrics.buttonSubPx))}px` }}
              className="font-extrabold leading-tight text-center caption-outline"
            >
              GIẢM TIẾNG
            </span>
          </AccessibleButton>
        </div>

        {/* Visual Volume Bar Column — Automatically disappears after 1 second */}
        {showVolumeBar && (
          <div
            role="status"
            aria-live="polite"
            className="absolute right-28 sm:right-32 top-1/2 -translate-y-1/2 z-30 bg-black/90 border-4 border-yellow-300 rounded-3xl px-5 py-4 flex flex-col items-center gap-3 shadow-2xl"
          >
            <div className="text-yellow-300 font-extrabold text-xl font-mono-tabular">
              {volume}%
            </div>
            <div className="w-8 h-40 bg-slate-700 rounded-full overflow-hidden flex flex-col justify-end border-2 border-slate-500">
              <div
                style={{ height: `${volume}%` }}
                className="w-full bg-emerald-400 transition-all duration-150"
              />
            </div>
            <div className="text-white font-bold text-sm">Âm lượng</div>
          </div>
        )}
      </div>

      {/* Swapped Order: Quay lại (Left), Tạm dừng/Phát tiếp (Middle), Phụ đề (Right-middle) + Fixed Trang chủ (Right) */}
      <BottomSafeBar
        metrics={metrics}
        onGoHome={onGoHome}
        leftSlot={
          <div className="flex-1 grid grid-cols-3 gap-2.5">
            <AccessibleButton
              onActivate={onGoBack}
              style={{ minHeight: `${metrics.navButtonHeightPx}px` }}
              className="rounded-2xl bg-slate-700 text-white font-extrabold flex flex-col sm:flex-row items-center justify-center gap-1.5 px-2.5 py-2 shadow-lg border-2 border-slate-400 text-center overflow-hidden"
            >
              <ArrowLeft
                style={{ width: controlIconPx, height: controlIconPx }}
                strokeWidth={2.75}
                className="shrink-0"
              />
              <span
                style={{ fontSize: `${controlTextPx}px` }}
                className="leading-tight break-words"
              >
                QUAY LẠI
              </span>
            </AccessibleButton>

            <AccessibleButton
              onActivate={handleTogglePlay}
              style={{ minHeight: `${metrics.navButtonHeightPx}px` }}
              className={`rounded-2xl text-white font-extrabold flex flex-col sm:flex-row items-center justify-center gap-1.5 px-2.5 py-2 shadow-lg border-2 text-center overflow-hidden ${
                isPlaying
                  ? 'bg-amber-600 border-amber-300'
                  : 'bg-emerald-600 border-emerald-300'
              }`}
            >
              {isPlaying ? (
                <Pause
                  style={{ width: controlIconPx, height: controlIconPx }}
                  strokeWidth={2.75}
                  className="shrink-0"
                />
              ) : (
                <Play
                  style={{ width: controlIconPx, height: controlIconPx }}
                  fill="currentColor"
                  strokeWidth={2.5}
                  className="shrink-0"
                />
              )}
              <span
                style={{ fontSize: `${controlTextPx}px` }}
                className="leading-tight break-words"
              >
                {isPlaying ? 'TẠM DỪNG' : 'PHÁT TIẾP'}
              </span>
            </AccessibleButton>

            <AccessibleButton
              onActivate={handleToggleSubtitles}
              ariaLabel={showSubtitles ? 'Tắt phụ đề' : 'Bật phụ đề'}
              style={{ minHeight: `${metrics.navButtonHeightPx}px` }}
              className={`rounded-2xl text-white font-extrabold flex flex-col sm:flex-row items-center justify-center gap-1.5 px-2.5 py-2 shadow-lg border-2 text-center overflow-hidden ${
                showSubtitles
                  ? 'bg-sky-700 border-sky-300'
                  : 'bg-slate-600 border-slate-400'
              }`}
            >
              {showSubtitles ? (
                <Captions
                  style={{ width: controlIconPx, height: controlIconPx }}
                  strokeWidth={2.75}
                  className="shrink-0"
                />
              ) : (
                <CaptionsOff
                  style={{ width: controlIconPx, height: controlIconPx }}
                  strokeWidth={2.75}
                  className="shrink-0"
                />
              )}
              <span
                style={{ fontSize: `${controlTextPx}px` }}
                className="leading-tight break-words"
              >
                {showSubtitles ? 'PHỤ ĐỀ: BẬT' : 'PHỤ ĐỀ: TẮT'}
              </span>
            </AccessibleButton>
          </div>
        }
      />
    </div>
  );
};
