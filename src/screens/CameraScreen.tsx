import React, { useEffect, useRef, useState } from 'react';
import { Camera, CheckCircle2, Image as ImageIcon, RefreshCw, User } from 'lucide-react';
import { AccessibleButton } from '../components/AccessibleButton';
import { BottomSafeBar } from '../components/BottomSafeBar';
import { SafeImage } from '../components/SafeImage';
import { TopSafeNav } from '../components/TopSafeNav';
import { ASSET_IMAGES } from '../data/initialData';
import { SizeMetrics } from '../types';

interface CameraScreenProps {
  metrics: SizeMetrics;
  photoCount: number;
  onGoHome: (holdMs: number) => void;
  onCapturePhoto: (isFrontCamera: boolean, holdMs: number) => void;
  onOpenGallery: (holdMs: number) => void;
  onLogAction: (detail: string, holdMs?: number) => void;
}

export const CameraScreen: React.FC<CameraScreenProps> = ({
  metrics,
  photoCount,
  onGoHome,
  onCapturePhoto,
  onOpenGallery,
  onLogAction,
}) => {
  const [isFrontCamera, setIsFrontCamera] = useState(false);
  const [isFlashing, setIsFlashing] = useState(false);
  const [justCaptured, setJustCaptured] = useState(false);
  const flashTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (flashTimerRef.current !== null) window.clearTimeout(flashTimerRef.current);
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const handleCapture = (holdMs: number) => {
    setIsFlashing(true);
    setJustCaptured(true);

    if (flashTimerRef.current !== null) window.clearTimeout(flashTimerRef.current);
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);

    flashTimerRef.current = window.setTimeout(() => setIsFlashing(false), 180);
    toastTimerRef.current = window.setTimeout(() => setJustCaptured(false), 2000);

    onCapturePhoto(isFrontCamera, holdMs);
  };

  const handleFlipCamera = (holdMs: number) => {
    const next = !isFrontCamera;
    setIsFrontCamera(next);
    onLogAction(
      next ? 'Chuyển sang Camera trước (tự chụp)' : 'Chuyển sang Camera sau (chụp cảnh)',
      holdMs
    );
  };

  const controlTextPx = Math.min(22, Math.max(15, metrics.buttonTextPx - 3));
  const controlIconPx = Math.min(30, Math.max(22, metrics.buttonIconPx - 6));

  return (
    <div className="flex-1 w-full h-full bg-slate-950 flex flex-col overflow-hidden">
      <TopSafeNav title="Chụp ảnh" metrics={metrics} />

      {/* Simulated Live Viewfinder */}
      <div className="relative flex-1 min-h-0 m-3 rounded-3xl overflow-hidden border-4 border-slate-700 bg-black flex items-center justify-center">
        {isFrontCamera ? (
          <div className="w-full h-full bg-gradient-to-b from-slate-800 via-slate-900 to-slate-950 flex flex-col items-center justify-center text-white gap-3 p-6">
            <div className="w-36 h-36 rounded-full bg-sky-900/60 border-4 border-sky-300 flex items-center justify-center">
              <User className="w-20 h-20 text-sky-200" />
            </div>
            <div
              style={{ fontSize: `${metrics.buttonTextPx}px` }}
              className="font-extrabold text-sky-200"
            >
              Camera trước — Ông cười lên nhé!
            </div>
          </div>
        ) : (
          <SafeImage
            src={ASSET_IMAGES.gardenView}
            alt="Khung ngắm máy ảnh sân vườn"
            className="w-full h-full object-cover"
          />
        )}

        {/* Viewfinder Focus Frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-8 border-2 border-white/35 rounded-2xl"
        />

        {/* Camera Mode Label */}
        <div className="absolute top-3 left-3 bg-black/75 border border-white/30 rounded-xl px-4 py-1.5 text-white font-bold text-sm sm:text-base">
          {isFrontCamera ? 'Đang dùng: Camera trước' : 'Đang dùng: Camera sau'}
        </div>

        {/* Shutter Flash */}
        {isFlashing && (
          <div className="absolute inset-0 bg-white z-20 pointer-events-none" />
        )}

        {/* Capture Success Banner */}
        {justCaptured && (
          <div className="absolute top-4 right-4 z-30 bg-emerald-700 text-white border-4 border-emerald-200 rounded-2xl px-5 py-3 shadow-2xl flex items-center gap-3">
            <CheckCircle2 className="w-8 h-8 text-emerald-200 shrink-0" />
            <span
              style={{ fontSize: `${metrics.buttonTextPx}px` }}
              className="font-extrabold"
            >
              Đã chụp và lưu ảnh!
            </span>
          </div>
        )}
      </div>

      {/* Unified Bottom Navigation: Chuyển camera, Chụp ảnh, Xem ảnh đã chụp + Fixed Trang chủ (ZERO Delete Button) */}
      <BottomSafeBar
        metrics={metrics}
        onGoHome={onGoHome}
        leftSlot={
          <div className="flex-1 grid grid-cols-3 gap-2.5">
            <AccessibleButton
              onActivate={handleFlipCamera}
              style={{ minHeight: `${metrics.navButtonHeightPx}px` }}
              className="rounded-2xl bg-blue-700 text-white font-extrabold flex flex-col sm:flex-row items-center justify-center gap-1.5 px-2.5 py-2 shadow-lg border-2 border-blue-300 text-center overflow-hidden"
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
                Chuyển camera
              </span>
            </AccessibleButton>

            <AccessibleButton
              onActivate={handleCapture}
              ariaLabel="Chụp ảnh"
              style={{ minHeight: `${metrics.navButtonHeightPx}px` }}
              className="rounded-2xl bg-emerald-600 text-white font-extrabold flex flex-col sm:flex-row items-center justify-center gap-1.5 px-2.5 py-2 shadow-xl border-4 border-white text-center overflow-hidden"
            >
              <Camera
                style={{
                  width: Math.min(34, controlIconPx + 4),
                  height: Math.min(34, controlIconPx + 4),
                }}
                strokeWidth={2.75}
                className="shrink-0"
              />
              <span
                style={{ fontSize: `${Math.min(24, controlTextPx + 2)}px` }}
                className="leading-tight break-words"
              >
                Chụp ảnh
              </span>
            </AccessibleButton>

            <AccessibleButton
              onActivate={onOpenGallery}
              style={{ minHeight: `${metrics.navButtonHeightPx}px` }}
              className="rounded-2xl bg-purple-700 text-white font-extrabold flex flex-col sm:flex-row items-center justify-center gap-1.5 px-2.5 py-2 shadow-lg border-2 border-purple-300 text-center overflow-hidden"
            >
              <ImageIcon
                style={{ width: controlIconPx, height: controlIconPx }}
                strokeWidth={2.75}
                className="shrink-0"
              />
              <span
                style={{ fontSize: `${controlTextPx}px` }}
                className="leading-tight break-words"
              >
                Xem ảnh đã chụp ({photoCount})
              </span>
            </AccessibleButton>
          </div>
        }
      />
    </div>
  );
};
