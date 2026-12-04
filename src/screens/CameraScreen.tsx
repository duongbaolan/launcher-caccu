import React, { useEffect, useRef, useState } from 'react';
import { Camera, CheckCircle2, Image as ImageIcon, RefreshCw, User } from 'lucide-react';
import { AccessibleButton } from '../components/AccessibleButton';
import { BottomSafeBar } from '../components/BottomSafeBar';
import { SafeImage } from '../components/SafeImage';
import { ASSET_IMAGES } from '../data/initialData';
import { SizeMetrics } from '../types';

interface CameraScreenProps {
  metrics: SizeMetrics;
  onGoHome: (holdMs: number) => void;
  onCapturePhoto: (isFrontCamera: boolean, holdMs: number, edgeSource?: string) => void;
  onOpenGallery: (holdMs: number) => void;
  onLogAction: (detail: string, holdMs?: number) => void;
}

export const CameraScreen: React.FC<CameraScreenProps> = ({
  metrics,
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

  const handleCapture = (holdMs: number, edgeSource?: string) => {
    setIsFlashing(true);
    setJustCaptured(true);

    if (flashTimerRef.current !== null) window.clearTimeout(flashTimerRef.current);
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);

    flashTimerRef.current = window.setTimeout(() => setIsFlashing(false), 180);
    toastTimerRef.current = window.setTimeout(() => setJustCaptured(false), 2000);

    onCapturePhoto(isFrontCamera, holdMs, edgeSource);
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
      {/* Maximized Live Viewfinder */}
      <div className="relative flex-1 min-h-0 m-2.5 rounded-3xl overflow-hidden border-2 border-slate-700 bg-black">
        <div className="relative z-0 w-full h-full">
          {isFrontCamera ? (
            <div className="w-full h-full bg-gradient-to-b from-slate-800 via-slate-900 to-slate-950 flex flex-col items-center justify-center text-white gap-3 p-6">
              <div className="w-36 h-36 rounded-full bg-sky-900/60 border-4 border-sky-300 flex items-center justify-center">
                <User className="w-20 h-20 text-sky-200" />
              </div>
              <div
                style={{ fontSize: `${metrics.buttonTextPx}px` }}
                className="font-extrabold text-sky-200"
              >
                Ông cười lên nhé!
              </div>
            </div>
          ) : (
            <SafeImage
              src={ASSET_IMAGES.gardenView}
              alt="Khung ngắm máy ảnh sân vườn"
              className="w-full h-full object-cover"
            />
          )}
        </div>

        {/* 3 Icon-Only Translucent (15%) 1:3 Rectangular Edge Shutters overlaid inside viewfinder (Top, Left, Right — excluding Bottom) */}
        {/* Top Edge Shutter: 108px x 36px (1:3 horizontal), 4px from top edge, centered horizontally */}
        <AccessibleButton
          onActivate={(holdMs) => handleCapture(holdMs, 'viền trên')}
          ariaLabel="Chụp ảnh (nút viền trên)"
          className="absolute top-[4px] left-1/2 -translate-x-1/2 w-[108px] h-[36px] z-20 rounded-md bg-white/15 hover:bg-white/25 border border-white/40 flex items-center justify-center text-white/95 shadow-sm"
        >
          <Camera className="w-5 h-5 drop-shadow" strokeWidth={2.5} />
        </AccessibleButton>

        {/* Left Edge Shutter: 36px x 108px (1:3 vertical), 4px from left edge, centered vertically */}
        <AccessibleButton
          onActivate={(holdMs) => handleCapture(holdMs, 'viền trái')}
          ariaLabel="Chụp ảnh (nút viền trái)"
          className="absolute left-[4px] top-1/2 -translate-y-1/2 w-[36px] h-[108px] z-20 rounded-md bg-white/15 hover:bg-white/25 border border-white/40 flex items-center justify-center text-white/95 shadow-sm"
        >
          <Camera className="w-5 h-5 drop-shadow" strokeWidth={2.5} />
        </AccessibleButton>

        {/* Right Edge Shutter: 36px x 108px (1:3 vertical), 4px from right edge, centered vertically */}
        <AccessibleButton
          onActivate={(holdMs) => handleCapture(holdMs, 'viền phải')}
          ariaLabel="Chụp ảnh (nút viền phải)"
          className="absolute right-[4px] top-1/2 -translate-y-1/2 w-[36px] h-[108px] z-20 rounded-md bg-white/15 hover:bg-white/25 border border-white/40 flex items-center justify-center text-white/95 shadow-sm"
        >
          <Camera className="w-5 h-5 drop-shadow" strokeWidth={2.5} />
        </AccessibleButton>

        {/* Shutter Flash */}
        {isFlashing && (
          <div className="absolute inset-0 bg-white z-30 pointer-events-none" />
        )}

        {/* Capture Success Banner */}
        {justCaptured && (
          <div className="absolute top-14 left-1/2 -translate-x-1/2 z-40 bg-emerald-700 text-white border-4 border-emerald-200 rounded-2xl px-5 py-3 shadow-2xl flex items-center gap-3">
            <CheckCircle2 className="w-8 h-8 text-emerald-200 shrink-0" />
            <span
              style={{ fontSize: `${metrics.buttonTextPx}px` }}
              className="font-extrabold whitespace-nowrap"
            >
              Đã chụp và lưu ảnh!
            </span>
          </div>
        )}
      </div>

      {/* Unified Bottom Navigation: Chuyển camera, Chụp ảnh, Xem ảnh + Fixed Trang chủ (ZERO Delete Button) */}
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
                CHUYỂN CAMERA
              </span>
            </AccessibleButton>

            <AccessibleButton
              onActivate={(holdMs) => handleCapture(holdMs)}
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
                CHỤP ẢNH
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
                XEM ẢNH
              </span>
            </AccessibleButton>
          </div>
        }
      />
    </div>
  );
};
