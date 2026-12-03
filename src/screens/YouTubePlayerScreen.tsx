import React, { useEffect, useState } from 'react';
import { ArrowLeft, Pause, Play, Volume2 } from 'lucide-react';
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

export const YouTubePlayerScreen: React.FC<YouTubePlayerScreenProps> = ({
  metrics,
  video,
  onGoHome,
  onGoBack,
  onLogAction,
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(14);
  const [lineIndex, setLineIndex] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 1));
    }, 600);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying || video.scriptLines.length <= 1) return;
    const lineTimer = window.setInterval(() => {
      setLineIndex((prev) => (prev + 1) % video.scriptLines.length);
    }, 4000);
    return () => window.clearInterval(lineTimer);
  }, [isPlaying, video.scriptLines.length]);

  const handleTogglePlay = (holdMs: number) => {
    const next = !isPlaying;
    setIsPlaying(next);
    onLogAction(
      `${next ? 'Phát tiếp' : 'Tạm dừng'} video: ${video.title}`,
      holdMs
    );
  };

  const currentLine =
    video.scriptLines[lineIndex] || 'Đang phát chương trình âm thanh rõ nét...';

  const controlTextPx = Math.min(24, Math.max(16, metrics.buttonTextPx - 2));
  const controlIconPx = Math.min(34, Math.max(22, metrics.buttonIconPx - 4));

  return (
    <div className="flex-1 w-full h-full bg-slate-950 text-white flex flex-col overflow-hidden">
      {/* Minimalist Video Stage */}
      <div
        style={{ backgroundColor: video.accentColor }}
        className="relative flex-1 min-h-0 flex flex-col items-center justify-center p-6 overflow-hidden"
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
          <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/85" />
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
            className="font-extrabold text-white leading-snug text-balance"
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

          {/* Transparent Outlined Subtitle / Lyrics */}
          <p
            style={{ fontSize: `${metrics.captionPx}px` }}
            className="font-extrabold text-yellow-300 leading-snug caption-outline px-2"
          >
            {currentLine}
          </p>
        </div>

        {/* Simple Progress Track */}
        <div className="relative z-10 w-full max-w-3xl mt-5">
          <div className="w-full h-3.5 bg-white/25 rounded-full overflow-hidden border border-white/30">
            <div
              style={{ width: `${progress}%` }}
              className="h-full bg-amber-400 transition-all duration-300"
            />
          </div>
        </div>
      </div>

      {/* ONLY 3 Giant Controls: Tạm dừng/Phát tiếp, Quay lại, + Fixed Trang chủ */}
      <BottomSafeBar
        metrics={metrics}
        onGoHome={onGoHome}
        leftSlot={
          <div className="flex-1 grid grid-cols-2 gap-3">
            <AccessibleButton
              onActivate={handleTogglePlay}
              style={{ minHeight: `${metrics.navButtonHeightPx}px` }}
              className={`rounded-2xl text-white font-extrabold flex items-center justify-center gap-2.5 px-4 py-2.5 shadow-lg border-2 ${
                isPlaying
                  ? 'bg-amber-600 border-amber-300'
                  : 'bg-emerald-600 border-emerald-300'
              }`}
            >
              {isPlaying ? (
                <Pause
                  style={{ width: controlIconPx, height: controlIconPx }}
                  strokeWidth={2.75}
                />
              ) : (
                <Play
                  style={{ width: controlIconPx, height: controlIconPx }}
                  fill="currentColor"
                  strokeWidth={2.5}
                />
              )}
              <span
                style={{ fontSize: `${controlTextPx}px` }}
                className="leading-tight"
              >
                {isPlaying ? 'Tạm dừng' : 'Phát tiếp'}
              </span>
            </AccessibleButton>

            <AccessibleButton
              onActivate={onGoBack}
              style={{ minHeight: `${metrics.navButtonHeightPx}px` }}
              className="rounded-2xl bg-slate-700 text-white font-extrabold flex items-center justify-center gap-2.5 px-4 py-2.5 shadow-lg border-2 border-slate-400"
            >
              <ArrowLeft
                style={{ width: controlIconPx, height: controlIconPx }}
                strokeWidth={2.75}
              />
              <span
                style={{ fontSize: `${controlTextPx}px` }}
                className="leading-tight"
              >
                Quay lại
              </span>
            </AccessibleButton>
          </div>
        }
      />
    </div>
  );
};
