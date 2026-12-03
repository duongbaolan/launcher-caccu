import React, { useEffect, useRef, useState } from 'react';
import {
  Camera,
  MessageCircleHeart,
  PhoneCall,
  Play,
  Settings,
  Sun,
} from 'lucide-react';
import { AccessibleButton } from '../components/AccessibleButton';
import { SizeMetrics } from '../types';

interface HomeScreenProps {
  metrics: SizeMetrics;
  timeText: string;
  dateText: string;
  batteryLevel: number;
  isCharging: boolean;
  zaloAlertCount: number;
  onOpenZalo: (holdMs: number) => void;
  onOpenYouTube: (holdMs: number) => void;
  onOpenCamera: (holdMs: number) => void;
  onUnlockSettingsRequest: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  metrics,
  timeText,
  dateText,
  batteryLevel,
  isCharging,
  zaloAlertCount,
  onOpenZalo,
  onOpenYouTube,
  onOpenCamera,
  onUnlockSettingsRequest,
}) => {
  const [secretTapCount, setSecretTapCount] = useState(0);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleSecretTap = () => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }

    const next = secretTapCount + 1;
    if (next >= 4) {
      setSecretTapCount(0);
      onUnlockSettingsRequest();
    } else {
      setSecretTapCount(next);
      resetTimerRef.current = window.setTimeout(() => {
        setSecretTapCount(0);
      }, 4000);
    }
  };

  return (
    <div className="relative flex-1 w-full h-full bg-[#F4F5F7] flex flex-col p-4 sm:p-5 overflow-hidden">
      {/* Faint Corner Settings Gear Icon (4 consecutive taps open Family PIN Lock) */}
      <button
        type="button"
        onClick={handleSecretTap}
        onContextMenu={(e) => e.preventDefault()}
        aria-label="Cài đặt dành cho con cháu (chạm 4 lần)"
        title="Chạm liên tiếp 4 lần để mở Cài đặt Con Cháu (PIN: 1234)"
        className="elderly-touch-target absolute top-2 right-2 z-20 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-slate-400/55 hover:text-slate-700 hover:bg-slate-200/70 transition-colors cursor-pointer"
      >
        <Settings className="w-6 h-6" strokeWidth={2} />
        {secretTapCount > 0 && (
          <span className="ml-0.5 text-[11px] font-bold text-slate-600">
            {secretTapCount}/4
          </span>
        )}
      </button>

      {/* Balanced 2x2 Tablet Launcher Grid */}
      <div
        style={{ gap: `${metrics.gridGapPx}px` }}
        className="flex-1 min-h-0 grid grid-cols-2 grid-rows-2"
      >
        {/* Tile 1: Zalo (Blue) — Icon + Large Name Only */}
        <AccessibleButton
          onActivate={onOpenZalo}
          ariaLabel="Mở Zalo"
          style={{
            backgroundColor: '#005CE6',
            padding: `${metrics.cardPaddingPx}px`,
          }}
          className="relative w-full h-full rounded-3xl text-white shadow-lg border-4 border-blue-900/30 flex flex-col items-center justify-center text-center gap-3 overflow-hidden"
        >
          {zaloAlertCount > 0 && (
            <div
              style={{ fontSize: `${Math.max(15, metrics.buttonSubPx)}px` }}
              className="absolute top-3 left-3 bg-amber-300 text-slate-950 font-extrabold px-3.5 py-1 rounded-xl shadow border-2 border-slate-950/20"
            >
              Có {zaloAlertCount} tin mới
            </div>
          )}

          <div className="flex items-center justify-center gap-3">
            <PhoneCall
              style={{ width: metrics.homeIconPx, height: metrics.homeIconPx }}
              strokeWidth={2.5}
            />
            <MessageCircleHeart
              style={{
                width: Math.round(metrics.homeIconPx * 0.8),
                height: Math.round(metrics.homeIconPx * 0.8),
              }}
              strokeWidth={2.4}
            />
          </div>
          <span
            style={{ fontSize: `${metrics.homeTitlePx}px` }}
            className="font-extrabold leading-tight tracking-tight"
          >
            Zalo
          </span>
        </AccessibleButton>

        {/* Tile 2: YouTube (Red) — Icon + Large Name Only */}
        <AccessibleButton
          onActivate={onOpenYouTube}
          ariaLabel="Mở YouTube"
          style={{
            backgroundColor: '#C81E1E',
            padding: `${metrics.cardPaddingPx}px`,
          }}
          className="relative w-full h-full rounded-3xl text-white shadow-lg border-4 border-red-950/30 flex flex-col items-center justify-center text-center gap-3 overflow-hidden"
        >
          <div className="p-3.5 rounded-2xl bg-white/20 border-2 border-white/40">
            <Play
              style={{ width: metrics.homeIconPx, height: metrics.homeIconPx }}
              fill="currentColor"
              strokeWidth={2}
            />
          </div>
          <span
            style={{ fontSize: `${metrics.homeTitlePx}px` }}
            className="font-extrabold leading-tight tracking-tight"
          >
            YouTube
          </span>
        </AccessibleButton>

        {/* Tile 3: Chụp ảnh (Dark Green) — Icon + Large Name Only */}
        <AccessibleButton
          onActivate={onOpenCamera}
          ariaLabel="Mở Chụp ảnh"
          style={{
            backgroundColor: '#15803D',
            padding: `${metrics.cardPaddingPx}px`,
          }}
          className="relative w-full h-full rounded-3xl text-white shadow-lg border-4 border-green-950/30 flex flex-col items-center justify-center text-center gap-3 overflow-hidden"
        >
          <Camera
            style={{ width: metrics.homeIconPx, height: metrics.homeIconPx }}
            strokeWidth={2.5}
          />
          <span
            style={{ fontSize: `${metrics.homeTitlePx}px` }}
            className="font-extrabold leading-tight tracking-tight"
          >
            Chụp ảnh
          </span>
        </AccessibleButton>

        {/* Tile 4: Balanced Calm Clock & Date Information Tile */}
        <div
          style={{ padding: `${metrics.cardPaddingPx}px` }}
          className="w-full h-full rounded-3xl bg-white border-4 border-slate-300 shadow-sm flex flex-col items-center justify-center text-center gap-2 select-none"
        >
          <div className="flex items-center gap-2 text-amber-700 font-bold">
            <Sun
              style={{
                width: Math.max(28, Math.round(metrics.homeIconPx * 0.55)),
                height: Math.max(28, Math.round(metrics.homeIconPx * 0.55)),
              }}
              strokeWidth={2.5}
            />
            <span style={{ fontSize: `${metrics.homeSubPx}px` }}>
              Chúc Ông ngày vui khỏe
            </span>
          </div>

          <div
            style={{ fontSize: `${Math.round(metrics.homeTitlePx * 1.15)}px` }}
            className="font-extrabold text-slate-950 font-mono-tabular leading-none tracking-tight"
          >
            {timeText}
          </div>

          <div
            style={{ fontSize: `${metrics.homeSubPx}px` }}
            className="font-bold text-slate-800"
          >
            {dateText}
          </div>

          <div
            style={{ fontSize: `${Math.max(14, metrics.homeSubPx - 3)}px` }}
            className="font-bold text-slate-600"
          >
            Pin máy: {batteryLevel}% {isCharging ? '· Đang cắm sạc' : '· Đủ dùng'}
          </div>
        </div>
      </div>
    </div>
  );
};
