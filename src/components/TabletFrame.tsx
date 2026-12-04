import React from 'react';
import {
  BatteryCharging,
  BatteryFull,
  Bell,
  CloudDownload,
  Globe,
  ImagePlus,
  PhoneMissed,
  PlugZap,
  RotateCcw,
  Settings,
  Signal,
  SignalZero,
  Wifi,
} from 'lucide-react';
import { DEFAULT_WIFI_SSID } from '../data/initialData';
import { SizeLevel } from '../types';

interface TabletFrameProps {
  children: React.ReactNode;
  timeText: string;
  deviceDisplayName: string;
  wifiSsid?: string;
  batteryLevel: number;
  isCharging: boolean;
  hasSimSignal: boolean;
  sizeLevel: SizeLevel;
  pinCode: string;
  cloudSyncToast: string | null;
  onToggleCharging: () => void;
  onToggleSimSignal: () => void;
  onTriggerNewPhoto: () => void;
  onTriggerMissedCall: () => void;
  onClearZaloAlerts: () => void;
  onOpenSettingsDirect: () => void;
  onOpenCloudSimulator: () => void;
  onResetPrototype: () => void;
}

export const TabletFrame: React.FC<TabletFrameProps> = ({
  children,
  timeText,
  deviceDisplayName,
  wifiSsid = DEFAULT_WIFI_SSID,
  batteryLevel,
  isCharging,
  hasSimSignal,
  sizeLevel,
  pinCode,
  cloudSyncToast,
  onToggleCharging,
  onToggleSimSignal,
  onTriggerNewPhoto,
  onTriggerMissedCall,
  onClearZaloAlerts,
  onOpenSettingsDirect,
  onOpenCloudSimulator,
  onResetPrototype,
}) => {
  const trimmedName = deviceDisplayName.trim();

  return (
    <div className="min-h-screen w-full bg-slate-950 flex flex-col items-center justify-center p-2 sm:p-4 lg:p-5 gap-3">
      {/* 9.7-inch Android Tablet Chassis (4:3 Ratio) */}
      <div
        className="relative w-full max-w-[1040px] aspect-[4/3] bg-neutral-900 rounded-[28px] p-3 sm:p-4 shadow-[0_24px_70px_rgba(0,0,0,0.65)] border border-neutral-700/80 flex flex-col"
        aria-label="Khung máy tính bảng Android 9.7 inch"
      >
        {/* Front Camera Dot on Bezel */}
        <div className="absolute left-1.5 top-1/2 -translate-y-1/2 hidden sm:flex flex-col items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-neutral-800 border border-neutral-600" />
        </div>

        {/* Tablet Display Glass */}
        <div className="relative flex-1 w-full h-full bg-slate-100 rounded-[18px] overflow-hidden flex flex-col border border-black">
          {/* Android System Status Bar */}
          <div className="shrink-0 h-8 px-4 bg-slate-950 text-white flex items-center justify-between text-xs sm:text-sm font-semibold select-none">
            <div className="flex items-center gap-3 min-w-0">
              <span className="font-mono-tabular shrink-0">{timeText}</span>
              {trimmedName.length > 0 && (
                <>
                  <span className="text-slate-400 shrink-0">·</span>
                  <span className="text-slate-200 truncate">{trimmedName}</span>
                </>
              )}
            </div>
            <div className="flex items-center gap-4 shrink-0">
              {/* 4G / LTE Cellular Signal next to Wi-Fi */}
              <span
                className={`flex items-center gap-1.5 ${
                  hasSimSignal ? 'text-sky-300' : 'text-rose-400'
                }`}
              >
                {hasSimSignal ? (
                  <>
                    <Signal className="w-4 h-4" />
                    <span>4G LTE</span>
                  </>
                ) : (
                  <>
                    <SignalZero className="w-4 h-4" />
                    <span>Không có SIM</span>
                  </>
                )}
              </span>

              <span className="flex items-center gap-1.5 text-slate-200">
                <Wifi className="w-4 h-4" />
                <span>{wifiSsid}</span>
              </span>

              <span
                className={`flex items-center gap-1.5 font-mono-tabular ${
                  isCharging ? 'text-emerald-300' : 'text-white'
                }`}
              >
                {isCharging ? (
                  <BatteryCharging className="w-4 h-4 text-emerald-300" />
                ) : (
                  <BatteryFull className="w-4 h-4 text-emerald-400" />
                )}
                <span>
                  {batteryLevel}%{isCharging ? ' (Đang sạc)' : ''}
                </span>
              </span>
            </div>
          </div>

          {/* Active Screen Content */}
          <div className="relative flex-1 min-h-0 w-full flex flex-col overflow-hidden">
            {children}

            {/* Non-intrusive Auto-Sync Cloud Notification */}
            {cloudSyncToast && (
              <div
                role="status"
                aria-live="polite"
                className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 z-50 bg-slate-900/95 text-white border-2 border-sky-400 rounded-2xl px-4 py-2 shadow-2xl flex items-center gap-2 text-sm font-bold"
              >
                <CloudDownload className="w-4 h-4 text-sky-300 shrink-0" />
                <span>{cloudSyncToast}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quiet UX Evaluator Toolbar outside the 9.7" tablet bezel for testing scenarios */}
      <div className="w-full max-w-[1040px] flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-200 text-xs">
        <div className="flex items-center gap-2 text-slate-400 font-medium">
          <span>Bảng kiểm thử nguyên mẫu</span>
          <span aria-hidden="true">·</span>
          <span className="text-amber-300 font-semibold">
            Cỡ giao diện: Mức {sizeLevel}/5
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onTriggerNewPhoto}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            <ImagePlus className="w-3.5 h-3.5 text-sky-400" />
            <span>Gửi ảnh mới vào Zalo</span>
          </button>

          <button
            type="button"
            onClick={onTriggerMissedCall}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            <PhoneMissed className="w-3.5 h-3.5 text-rose-400" />
            <span>Tạo cuộc gọi nhỡ</span>
          </button>

          <button
            type="button"
            onClick={onClearZaloAlerts}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Bell className="w-3.5 h-3.5 text-slate-400" />
            <span>Ẩn hết báo Zalo</span>
          </button>

          <button
            type="button"
            onClick={onToggleSimSignal}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
              !hasSimSignal
                ? 'bg-rose-900/60 border-rose-500 text-rose-200'
                : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-100'
            }`}
          >
            {hasSimSignal ? (
              <SignalZero className="w-3.5 h-3.5 text-rose-400" />
            ) : (
              <Signal className="w-3.5 h-3.5 text-sky-400" />
            )}
            <span>{hasSimSignal ? 'Rút SIM / Mất sóng' : 'Lắp lại SIM 4G'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleCharging}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
              isCharging
                ? 'bg-emerald-900/60 border-emerald-600 text-emerald-200'
                : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-100'
            }`}
          >
            <PlugZap className="w-3.5 h-3.5 text-emerald-400" />
            <span>{isCharging ? 'Rút sạc' : 'Giả lập cắm sạc'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenCloudSimulator}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-sky-900/80 hover:bg-sky-800 text-sky-100 border border-sky-600 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Globe className="w-3.5 h-3.5 text-sky-300" />
            <span>Cổng hỗ trợ từ xa</span>
          </button>

          <button
            type="button"
            onClick={onOpenSettingsDirect}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Settings className="w-3.5 h-3.5 text-amber-400" />
            <span>Mở Cài đặt</span>
          </button>

          <button
            type="button"
            onClick={onResetPrototype}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Đặt lại mẫu</span>
          </button>
        </div>
      </div>
    </div>
  );
};
