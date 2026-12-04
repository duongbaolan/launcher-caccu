import React, { useEffect, useRef, useState } from 'react';
import {
  PhoneOff,
  RefreshCw,
  User,
  Video,
  VideoOff,
  Volume1,
  Volume2,
} from 'lucide-react';
import { AccessibleButton } from '../components/AccessibleButton';
import { BottomSafeBar } from '../components/BottomSafeBar';
import { SafeImage } from '../components/SafeImage';
import { ASSET_IMAGES } from '../data/initialData';
import { Contact, SizeMetrics } from '../types';

interface ZaloVideoCallScreenProps {
  metrics: SizeMetrics;
  contact: Contact;
  onEndCallToZalo: (holdMs: number) => void;
  onEndCallToHome: (holdMs: number) => void;
  onLogAction: (detail: string, holdMs?: number) => void;
}

export const ZaloVideoCallScreen: React.FC<ZaloVideoCallScreenProps> = ({
  metrics,
  contact,
  onEndCallToZalo,
  onEndCallToHome,
  onLogAction,
}) => {
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [captionIndex, setCaptionIndex] = useState(0);
  const [isCameraOff, setIsCameraOff] = useState(false);
  const [isRearCamera, setIsRearCamera] = useState(false);
  const [volume, setVolume] = useState(80);
  const [showVolumeBar, setShowVolumeBar] = useState(false);
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  const volumeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSecondsElapsed((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const lines = contact.sampleCaptions;
    if (!lines || lines.length <= 1) return;
    const interval = window.setInterval(() => {
      setCaptionIndex((prev) => (prev + 1) % lines.length);
    }, 4500);
    return () => window.clearInterval(interval);
  }, [contact.sampleCaptions]);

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
      `${delta > 0 ? 'Tăng' : 'Giảm'} âm lượng cuộc gọi lên ${nextVolume}%`,
      holdMs
    );
  };

  const handleToggleCamera = (holdMs: number) => {
    const next = !isCameraOff;
    setIsCameraOff(next);
    onLogAction(next ? 'Đã tắt camera khi gọi video' : 'Đã bật lại camera', holdMs);
  };

  const handleSwitchCamera = (holdMs: number) => {
    const next = !isRearCamera;
    setIsRearCamera(next);
    onLogAction(
      next ? 'Xoay sang Camera sau' : 'Xoay sang Camera trước',
      holdMs
    );
  };

  const formatDuration = (secs: number) => {
    const m = Math.floor(secs / 60)
      .toString()
      .padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const currentCaption =
    contact.sampleCaptions[captionIndex] ||
    `${contact.name}: Bố nghe con nói rõ không ạ?`;

  const controlTextPx = Math.min(22, Math.max(15, metrics.buttonTextPx - 3));
  const controlIconPx = Math.min(30, Math.max(22, metrics.buttonIconPx - 6));

  return (
    <div className="relative flex-1 w-full h-full bg-slate-950 overflow-hidden flex flex-col">
      {/* Full-Screen Remote Video Frame */}
      <div className="relative flex-1 min-h-0 w-full overflow-hidden">
        <SafeImage
          src={contact.avatar}
          alt={contact.name}
          fallbackBg={contact.cardColor}
          cropZoom={contact.cropZoom}
          cropX={contact.cropX}
          cropY={contact.cropY}
          className="w-full h-full object-cover object-center"
        />

        {/* Top-left Caller Info */}
        <div className="absolute top-3 left-3 bg-black/65 border-2 border-white/25 rounded-2xl px-4 py-2 text-white">
          <div
            style={{ fontSize: `${metrics.buttonTextPx}px` }}
            className="font-extrabold leading-tight"
          >
            {contact.name}
          </div>
          <div
            style={{ fontSize: `${metrics.buttonSubPx}px` }}
            className="font-mono-tabular font-bold text-emerald-300"
          >
            Đang nói chuyện · {formatDuration(secondsElapsed)}
          </div>
        </div>

        {/* Self-View PIP (Top-Right) — Vertical Portrait Aspect Ratio */}
        <div className="absolute top-3 right-3 w-24 sm:w-28 aspect-[3/4] rounded-2xl overflow-hidden border-4 border-white shadow-2xl bg-slate-900 flex flex-col items-center justify-center">
          {isCameraOff ? (
            <div className="w-full h-full bg-slate-800 flex flex-col items-center justify-center text-white p-2 text-center gap-1.5">
              <VideoOff className="w-8 h-8 text-rose-400" />
              <span className="text-xs font-bold leading-tight">Đã tắt camera</span>
            </div>
          ) : isRearCamera ? (
            <div className="relative w-full h-full">
              <SafeImage
                src={ASSET_IMAGES.gardenView}
                alt="Camera sau"
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-1.5 left-1.5 right-1.5 text-center bg-black/75 text-white text-[11px] font-bold px-1.5 py-0.5 rounded">
                Camera sau
              </span>
            </div>
          ) : (
            <div className="w-full h-full bg-gradient-to-b from-sky-900 to-slate-900 flex flex-col items-center justify-center text-white p-2 text-center gap-1">
              <User className="w-11 h-11 text-sky-200" />
              <span className="text-xs font-bold leading-tight">Hình của Ông</span>
            </div>
          )}
        </div>

        {/* Right Side: Tall Vertical Stacked Volume Controls with High Transparency */}
        <div className="absolute right-3 top-40 bottom-4 w-20 sm:w-24 flex flex-col gap-3 z-20">
          <AccessibleButton
            onActivate={(holdMs) => triggerVolumeChange(10, holdMs)}
            ariaLabel="Tăng tiếng"
            className="flex-1 rounded-2xl bg-teal-700/40 backdrop-blur-[2px] text-white px-2 py-3 shadow-lg border-2 border-teal-200/75 flex flex-col items-center justify-center gap-1.5"
          >
            <Volume2
              style={{
                width: controlIconPx,
                height: controlIconPx,
              }}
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
              style={{
                width: controlIconPx,
                height: controlIconPx,
              }}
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

        {/* Bottom Live Caption Area — Completely Transparent Background with High-Contrast Text Outline */}
        <div className="pointer-events-none absolute bottom-3 left-4 right-28 sm:right-32 z-10 bg-transparent">
          <p
            style={{ fontSize: `${metrics.captionPx}px` }}
            className="font-extrabold text-yellow-300 leading-snug caption-outline"
          >
            “{currentCaption}”
          </p>
        </div>
      </div>

      {/* Unified Bottom Navigation Bar: 3 Call Actions on Left + Fixed Monochromatic Trang chủ on Right */}
      <BottomSafeBar
        metrics={metrics}
        onGoHome={(holdMs) => {
          onLogAction('Bấm nút Trang chủ khi đang gọi video (mở hộp thoại hỏi)', holdMs);
          setShowExitConfirm(true);
        }}
        leftSlot={
          <div className="flex-1 grid grid-cols-3 gap-2.5">
            <AccessibleButton
              onActivate={onEndCallToZalo}
              ariaLabel="Dập máy"
              style={{ minHeight: `${metrics.navButtonHeightPx}px` }}
              className="rounded-2xl bg-red-600 text-white font-extrabold flex flex-col sm:flex-row items-center justify-center gap-1.5 px-2.5 py-2 shadow-lg border-2 border-red-300 text-center overflow-hidden"
            >
              <PhoneOff
                style={{ width: controlIconPx, height: controlIconPx }}
                strokeWidth={2.75}
                className="shrink-0"
              />
              <span
                style={{ fontSize: `${controlTextPx}px` }}
                className="leading-tight break-words"
              >
                DẬP MÁY
              </span>
            </AccessibleButton>

            <AccessibleButton
              onActivate={handleSwitchCamera}
              ariaLabel="Xoay camera"
              style={{ minHeight: `${metrics.navButtonHeightPx}px` }}
              className="rounded-2xl bg-blue-600 text-white font-extrabold flex flex-col sm:flex-row items-center justify-center gap-1.5 px-2.5 py-2 shadow-lg border-2 border-blue-300 text-center overflow-hidden"
            >
              <RefreshCw
                style={{ width: controlIconPx, height: controlIconPx }}
                strokeWidth={2.75}
                className="shrink-0"
              />
              <span
                style={{ fontSize: `${controlTextPx}px` }}
                className="leading-tight break-words"
              >
                XOAY CAMERA
              </span>
            </AccessibleButton>

            <AccessibleButton
              onActivate={handleToggleCamera}
              ariaLabel={isCameraOff ? 'Bật camera' : 'Tắt camera'}
              style={{ minHeight: `${metrics.navButtonHeightPx}px` }}
              className={`rounded-2xl text-white font-extrabold flex flex-col sm:flex-row items-center justify-center gap-1.5 px-2.5 py-2 shadow-lg border-2 text-center overflow-hidden ${
                isCameraOff
                  ? 'bg-slate-600 border-slate-300'
                  : 'bg-purple-700 border-purple-300'
              }`}
            >
              {isCameraOff ? (
                <Video
                  style={{ width: controlIconPx, height: controlIconPx }}
                  strokeWidth={2.75}
                  className="shrink-0"
                />
              ) : (
                <VideoOff
                  style={{ width: controlIconPx, height: controlIconPx }}
                  strokeWidth={2.75}
                  className="shrink-0"
                />
              )}
              <span
                style={{ fontSize: `${controlTextPx}px` }}
                className="leading-tight break-words"
              >
                {isCameraOff ? 'BẬT CAMERA' : 'TẮT CAMERA'}
              </span>
            </AccessibleButton>
          </div>
        }
      />

      {/* Confirmation Dialog when HOME is pressed during Video Call */}
      {showExitConfirm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Xác nhận dập máy"
          className="absolute inset-0 z-50 bg-black/85 flex items-center justify-center p-6"
        >
          <div className="w-full max-w-xl bg-white rounded-3xl border-4 border-slate-900 p-6 sm:p-8 shadow-2xl text-center flex flex-col gap-6">
            <h2
              style={{ fontSize: `${Math.max(28, metrics.headingPx + 4)}px` }}
              className="font-extrabold text-slate-950 leading-snug"
            >
              Bạn có muốn dập máy không?
            </h2>

            <div className="grid grid-cols-2 gap-5">
              <AccessibleButton
                onActivate={(holdMs) => {
                  setShowExitConfirm(false);
                  onEndCallToHome(holdMs);
                }}
                style={{ minHeight: `${Math.max(76, metrics.navButtonHeightPx + 12)}px` }}
                className="rounded-2xl bg-red-600 text-white font-extrabold flex items-center justify-center p-4 shadow-lg border-4 border-red-900"
              >
                <span style={{ fontSize: `${Math.max(24, metrics.buttonTextPx + 4)}px` }}>
                  CÓ
                </span>
              </AccessibleButton>

              <AccessibleButton
                onActivate={(holdMs) => {
                  onLogAction('Chọn Không dập máy, tiếp tục cuộc gọi', holdMs);
                  setShowExitConfirm(false);
                }}
                style={{ minHeight: `${Math.max(76, metrics.navButtonHeightPx + 12)}px` }}
                className="rounded-2xl bg-emerald-700 text-white font-extrabold flex items-center justify-center p-4 shadow-lg border-4 border-emerald-950"
              >
                <span style={{ fontSize: `${Math.max(24, metrics.buttonTextPx + 4)}px` }}>
                  KHÔNG
                </span>
              </AccessibleButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
