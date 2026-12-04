import React, { useEffect, useRef, useState } from 'react';
import {
  Camera,
  CloudRain,
  CloudSun,
  MessageCircleHeart,
  Moon,
  PhoneCall,
  Play,
  Settings,
  Sun,
} from 'lucide-react';
import { AccessibleButton } from '../components/AccessibleButton';
import { INITIAL_ACCUWEATHER_FORECAST } from '../data/initialData';
import { AccuWeatherSlot, SizeMetrics } from '../types';

interface HomeScreenProps {
  metrics: SizeMetrics;
  timeText: string;
  dateText: string;
  pinCode: string;
  zaloAlertCount: number;
  forecast?: {
    tonight: AccuWeatherSlot;
    tomorrowMorning: AccuWeatherSlot;
  };
  onOpenZalo: (holdMs: number) => void;
  onOpenYouTube: (holdMs: number) => void;
  onOpenCamera: (holdMs: number) => void;
  onUnlockSettingsRequest: () => void;
}

const renderWeatherIcon = (condition: AccuWeatherSlot['condition'], size: number) => {
  const props = { style: { width: size, height: size }, strokeWidth: 2.5 };
  switch (condition) {
    case 'rain':
      return <CloudRain {...props} className="text-sky-700 shrink-0" />;
    case 'cloudy':
      return <CloudSun {...props} className="text-amber-600 shrink-0" />;
    case 'moon':
      return <Moon {...props} className="text-indigo-700 shrink-0" />;
    case 'sun':
    default:
      return <Sun {...props} className="text-amber-500 shrink-0" />;
  }
};

export const HomeScreen: React.FC<HomeScreenProps> = ({
  metrics,
  timeText,
  dateText,
  pinCode,
  zaloAlertCount,
  forecast = INITIAL_ACCUWEATHER_FORECAST,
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

  const weatherIconSize = Math.max(22, Math.min(34, Math.round(metrics.homeSubPx * 1.35)));
  const weatherFontSize = Math.max(14, Math.min(22, metrics.homeSubPx - 1));
  const timeFontSize = Math.max(32, Math.min(54, Math.round(metrics.homeTitlePx * 1.05)));
  const dateFontSize = Math.max(16, Math.min(24, metrics.homeSubPx));

  return (
    <div className="relative flex-1 w-full h-full bg-[#F4F5F7] flex flex-col p-4 sm:p-5 overflow-hidden">
      {/* Faint Corner Settings Gear Icon (4 consecutive taps open Family PIN Lock) */}
      <button
        type="button"
        onClick={handleSecretTap}
        onContextMenu={(e) => e.preventDefault()}
        aria-label="Cài đặt dành cho con cháu (chạm 4 lần)"
        title="Chạm liên tiếp 4 lần để mở Cài đặt Con Cháu"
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
            ZALO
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
            YOUTUBE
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
            CHỤP ẢNH
          </span>
        </AccessibleButton>

        {/* Tile 4: Date, Time & Real-time AccuWeather Forecast (20h Tonight & 7h Tomorrow Morning) */}
        <div
          style={{ padding: `${Math.max(12, metrics.cardPaddingPx - 2)}px` }}
          className="w-full h-full rounded-3xl bg-white border-4 border-slate-300 shadow-sm flex flex-col justify-between text-center select-none overflow-hidden"
        >
          <div className="flex flex-col items-center justify-center pt-1">
            <div
              style={{ fontSize: `${timeFontSize}px` }}
              className="font-extrabold text-slate-950 font-mono-tabular leading-none tracking-tight"
            >
              {timeText}
            </div>
            <div
              style={{ fontSize: `${dateFontSize}px` }}
              className="font-extrabold text-slate-800 mt-1.5 leading-tight"
            >
              {dateText}
            </div>
          </div>

          <div className="w-full flex flex-col gap-2 mt-1">
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-2xl bg-sky-50 border-2 border-sky-200 px-2.5 py-2 flex flex-col items-center justify-center gap-1">
                <div className="flex items-center gap-1.5">
                  {renderWeatherIcon(forecast.tonight.condition, weatherIconSize)}
                  <span
                    style={{ fontSize: `${weatherFontSize + 2}px` }}
                    className="font-extrabold text-slate-950 font-mono-tabular"
                  >
                    {forecast.tonight.tempC}°C
                  </span>
                </div>
                <div
                  style={{ fontSize: `${Math.max(13, weatherFontSize - 2)}px` }}
                  className="font-extrabold text-sky-950 leading-tight"
                >
                  {forecast.tonight.label}
                </div>
                <div
                  style={{ fontSize: `${Math.max(12, weatherFontSize - 4)}px` }}
                  className="font-bold text-slate-700 leading-tight"
                >
                  {forecast.tonight.summary}
                </div>
              </div>

              <div className="rounded-2xl bg-amber-50 border-2 border-amber-200 px-2.5 py-2 flex flex-col items-center justify-center gap-1">
                <div className="flex items-center gap-1.5">
                  {renderWeatherIcon(
                    forecast.tomorrowMorning.condition,
                    weatherIconSize
                  )}
                  <span
                    style={{ fontSize: `${weatherFontSize + 2}px` }}
                    className="font-extrabold text-slate-950 font-mono-tabular"
                  >
                    {forecast.tomorrowMorning.tempC}°C
                  </span>
                </div>
                <div
                  style={{ fontSize: `${Math.max(13, weatherFontSize - 2)}px` }}
                  className="font-extrabold text-amber-950 leading-tight"
                >
                  {forecast.tomorrowMorning.label}
                </div>
                <div
                  style={{ fontSize: `${Math.max(12, weatherFontSize - 4)}px` }}
                  className="font-bold text-slate-700 leading-tight"
                >
                  {forecast.tomorrowMorning.summary}
                </div>
              </div>
            </div>

            <div className="text-[11px] font-bold text-slate-500 text-right pr-1">
              Thời tiết AccuWeather
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
