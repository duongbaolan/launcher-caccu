import React from 'react';
import { ArrowLeft, Crown, Play } from 'lucide-react';
import { AccessibleButton } from '../components/AccessibleButton';
import { BottomSafeBar } from '../components/BottomSafeBar';
import { SafeImage } from '../components/SafeImage';
import { TopSafeNav } from '../components/TopSafeNav';
import { ASSET_IMAGES } from '../data/initialData';
import { SizeMetrics, YouTubeVideo } from '../types';

interface YouTubeListScreenProps {
  metrics: SizeMetrics;
  headingTitle: string;
  videos: YouTubeVideo[];
  onGoHome: (holdMs: number) => void;
  onGoBack: (holdMs: number) => void;
  onSelectVideo: (video: YouTubeVideo, holdMs: number) => void;
}

export const YouTubeListScreen: React.FC<YouTubeListScreenProps> = ({
  metrics,
  headingTitle,
  videos,
  onGoHome,
  onGoBack,
  onSelectVideo,
}) => {
  const safeTextPx = Math.min(24, Math.max(16, metrics.buttonTextPx - 2));
  const safeIconPx = Math.min(34, Math.max(22, metrics.buttonIconPx - 4));

  return (
    <div className="flex-1 w-full h-full bg-[#F5F5F7] flex flex-col overflow-hidden">
      <TopSafeNav
        title={headingTitle}
        metrics={metrics}
        rightSlot={
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-slate-100 border border-slate-300">
            <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-red-600 shrink-0">
              <SafeImage
                src={ASSET_IMAGES.sonMinh}
                alt="YouTube Premium"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-xs font-extrabold text-slate-800 hidden sm:inline-flex items-center gap-1">
              <Crown className="w-3.5 h-3.5 text-amber-600" />
              Premium
            </span>
          </div>
        }
      />

      <div className="flex-1 overflow-y-auto p-4 sm:p-5 flex flex-col gap-4">
        <p
          style={{ fontSize: `${metrics.buttonTextPx}px` }}
          className="font-extrabold text-slate-900"
        >
          Bấm vào video muốn xem:
        </p>

        <div
          style={{ gap: `${metrics.gridGapPx}px` }}
          className="grid grid-cols-1 gap-4"
        >
          {videos.map((video) => (
            <AccessibleButton
              key={video.id}
              onActivate={(holdMs) => onSelectVideo(video, holdMs)}
              style={{ padding: `${metrics.cardPaddingPx}px` }}
              className="w-full rounded-3xl bg-white border-4 border-slate-300 shadow-md flex items-center gap-5 text-left"
            >
              <div
                style={{ backgroundColor: video.accentColor }}
                className="w-40 sm:w-52 aspect-video rounded-2xl overflow-hidden shrink-0 relative flex items-center justify-center border-2 border-black/20 shadow"
              >
                {video.thumbnailUrl ? (
                  <SafeImage
                    src={video.thumbnailUrl}
                    alt={video.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-white/10 to-black/30">
                    <Play className="w-12 h-12 text-white" fill="currentColor" />
                  </div>
                )}
                <span className="absolute bottom-1.5 right-1.5 bg-black/85 text-white text-xs sm:text-sm font-mono-tabular font-bold px-2 py-0.5 rounded">
                  {video.duration}
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <div
                  style={{ fontSize: `${Math.min(28, Math.max(20, metrics.buttonTextPx + 2))}px` }}
                  className="font-extrabold text-slate-950 leading-snug"
                >
                  {video.title}
                </div>
                <div
                  style={{ fontSize: `${metrics.buttonSubPx}px` }}
                  className="font-bold text-slate-700 mt-1.5"
                >
                  {video.channel} · Thời lượng {video.duration}
                </div>
              </div>

              <div className="shrink-0 hidden sm:flex items-center gap-2 px-5 py-3 rounded-2xl bg-red-600 text-white font-extrabold shadow border-2 border-red-900">
                <Play className="w-6 h-6" fill="currentColor" />
                <span style={{ fontSize: `${Math.min(20, metrics.buttonSubPx + 2)}px` }}>
                  XEM NGAY
                </span>
              </div>
            </AccessibleButton>
          ))}
        </div>
      </div>

      {/* Unified Fixed Bottom Navigation */}
      <BottomSafeBar
        metrics={metrics}
        onGoHome={onGoHome}
        leftSlot={
          <AccessibleButton
            onActivate={onGoBack}
            style={{ minHeight: `${metrics.navButtonHeightPx}px` }}
            className="rounded-2xl bg-slate-700 text-white font-extrabold flex items-center justify-center gap-2.5 px-5 py-2.5 shadow-lg border-2 border-slate-400"
          >
            <ArrowLeft
              style={{ width: safeIconPx, height: safeIconPx }}
              strokeWidth={2.75}
            />
            <span style={{ fontSize: `${safeTextPx}px` }}>CHỌN CHỦ ĐỀ</span>
          </AccessibleButton>
        }
      />
    </div>
  );
};
