import React, { useRef, useState } from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Hand,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { AccessibleButton } from '../components/AccessibleButton';
import { BottomSafeBar } from '../components/BottomSafeBar';
import { SafeImage } from '../components/SafeImage';
import { GalleryPhoto, SizeMetrics } from '../types';

interface GalleryScreenProps {
  metrics: SizeMetrics;
  photos: GalleryPhoto[];
  onGoHome: (holdMs: number) => void;
  onGoToCamera: (holdMs: number) => void;
  onLogAction: (detail: string, holdMs?: number) => void;
}

export const GalleryScreen: React.FC<GalleryScreenProps> = ({
  metrics,
  photos,
  onGoHome,
  onGoToCamera,
  onLogAction,
}) => {
  const [index, setIndex] = useState(0);
  const [zoomPercent, setZoomPercent] = useState(100);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const safeIndex = Math.min(index, Math.max(0, photos.length - 1));
  const currentPhoto = photos[safeIndex];

  const applyZoom = (next: number, holdMs?: number, logLabel?: string) => {
    const clamped = Math.max(100, Math.min(300, next));
    setZoomPercent(clamped);
    if (clamped === 100) {
      setPan({ x: 0, y: 0 });
    }
    if (logLabel) {
      onLogAction(logLabel, holdMs);
    }
  };

  const handlePrev = (holdMs: number) => {
    const nextIdx = (safeIndex - 1 + photos.length) % photos.length;
    setIndex(nextIdx);
    applyZoom(100);
    onLogAction(`Xem ảnh trước (${nextIdx + 1}/${photos.length})`, holdMs);
  };

  const handleNext = (holdMs: number) => {
    const nextIdx = (safeIndex + 1) % photos.length;
    setIndex(nextIdx);
    applyZoom(100);
    onLogAction(`Xem ảnh sau (${nextIdx + 1}/${photos.length})`, holdMs);
  };

  const handleZoomIn = (holdMs: number) => {
    const nextZoom = Math.min(300, zoomPercent + 50);
    applyZoom(nextZoom, holdMs, `Phóng to ảnh lên ${nextZoom}%`);
  };

  const handleZoomOut = (holdMs: number) => {
    const nextZoom = Math.max(100, zoomPercent - 50);
    applyZoom(nextZoom, holdMs, `Thu nhỏ ảnh về ${nextZoom}%`);
  };

  const handleResetZoom = (holdMs: number) => {
    applyZoom(100, holdMs, 'Đưa ảnh về kích thước mặc định 100%');
  };

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoomPercent <= 100) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: pan.x,
      origY: pan.y,
    };
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current?.active) return;
    setPan({
      x: dragRef.current.origX + (e.clientX - dragRef.current.startX),
      y: dragRef.current.origY + (e.clientY - dragRef.current.startY),
    });
  };

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragRef.current?.active) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
      dragRef.current = null;
    }
  };

  const controlTextPx = Math.min(22, Math.max(15, metrics.buttonTextPx - 3));
  const controlIconPx = Math.min(30, Math.max(22, metrics.buttonIconPx - 6));

  return (
    <div className="flex-1 w-full h-full bg-slate-950 flex flex-col overflow-hidden">
      {/* Full-Screen Photo Display with Interactive Finger-Zoom & Pan Controls (ZERO Delete Button) */}
      <div
        onPointerDown={handleStagePointerDown}
        onPointerMove={handleStagePointerMove}
        onPointerUp={handleStagePointerUp}
        onPointerCancel={handleStagePointerUp}
        onDoubleClick={() =>
          applyZoom(
            zoomPercent > 100 ? 100 : 200,
            0,
            zoomPercent > 100 ? 'Thu nhỏ ảnh về 100%' : 'Chạm đúp phóng to ảnh lên 200%'
          )
        }
        className={`relative flex-1 min-h-0 bg-black overflow-hidden flex items-center justify-center p-3 select-none ${
          zoomPercent > 100 ? 'cursor-grab active:cursor-grabbing' : ''
        }`}
      >
        {currentPhoto ? (
          <>
            <div
              style={{
                transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoomPercent / 100})`,
                transformOrigin: 'center center',
              }}
              className="transition-transform duration-150 max-w-full max-h-full flex items-center justify-center"
            >
              <SafeImage
                src={currentPhoto.imageUrl}
                alt={currentPhoto.title}
                className="max-w-full max-h-[58vh] object-contain rounded-2xl pointer-events-none"
              />
            </div>

            {/* Photo Info */}
            <div className="pointer-events-none absolute top-3 left-3 bg-black/75 border-2 border-white/25 rounded-2xl px-4 py-2 text-white max-w-[56%]">
              <div
                style={{ fontSize: `${Math.min(22, metrics.buttonTextPx)}px` }}
                className="font-extrabold leading-tight"
              >
                Ảnh {safeIndex + 1} / {photos.length}: {currentPhoto.title}
              </div>
              <div
                style={{ fontSize: `${metrics.buttonSubPx}px` }}
                className="font-semibold text-amber-300 mt-0.5"
              >
                {currentPhoto.capturedAt} · Đang phóng: {zoomPercent}%
                {zoomPercent > 100 ? ' · Kéo ngón tay để xem quanh ảnh' : ''}
              </div>
            </div>

            {/* Finger Zoom Test Controls (Phóng to / Thu nhỏ + Pinch Slider) */}
            <div className="absolute top-3 right-3 z-20 flex flex-col gap-2 items-end">
              <div className="flex items-center gap-2">
                <AccessibleButton
                  onActivate={handleZoomIn}
                  disabled={zoomPercent >= 300}
                  ariaLabel="Phóng to ảnh"
                  className="rounded-2xl bg-sky-700/90 text-white font-extrabold px-4 py-2.5 shadow-xl border-2 border-sky-200 flex items-center justify-center gap-2"
                >
                  <ZoomIn className="w-6 h-6 shrink-0" strokeWidth={2.5} />
                  <span className="text-base sm:text-lg whitespace-nowrap">
                    PHÓNG TO
                  </span>
                </AccessibleButton>

                <AccessibleButton
                  onActivate={handleZoomOut}
                  disabled={zoomPercent <= 100}
                  ariaLabel="Thu nhỏ ảnh"
                  className="rounded-2xl bg-slate-800/90 text-white font-extrabold px-4 py-2.5 shadow-xl border-2 border-slate-300 flex items-center justify-center gap-2"
                >
                  <ZoomOut className="w-6 h-6 shrink-0" strokeWidth={2.5} />
                  <span className="text-base sm:text-lg whitespace-nowrap">
                    THU NHỎ
                  </span>
                </AccessibleButton>

                {zoomPercent > 100 && (
                  <AccessibleButton
                    onActivate={handleResetZoom}
                    ariaLabel="Về cỡ 100%"
                    className="rounded-2xl bg-amber-600/95 text-white font-extrabold px-3.5 py-2.5 shadow-xl border-2 border-amber-200 flex items-center justify-center gap-1.5"
                  >
                    <RotateCcw className="w-5 h-5 shrink-0" strokeWidth={2.5} />
                    <span className="text-base whitespace-nowrap">100%</span>
                  </AccessibleButton>
                )}
              </div>

              <div className="bg-black/75 border border-white/25 rounded-2xl px-3.5 py-2 flex items-center gap-2.5 text-white text-xs font-bold">
                <Hand className="w-4 h-4 text-sky-300 shrink-0" />
                <span>Kéo phóng ngón tay: {zoomPercent}%</span>
                <input
                  type="range"
                  min={100}
                  max={300}
                  step={10}
                  value={zoomPercent}
                  onChange={(e) => applyZoom(Number(e.target.value))}
                  aria-label="Thanh trượt phóng to thu nhỏ ảnh bằng ngón tay"
                  className="w-24 accent-sky-400 cursor-pointer"
                />
              </div>
            </div>
          </>
        ) : (
          <div className="text-white text-2xl font-bold">Chưa có ảnh nào</div>
        )}
      </div>

      {/* Unified Bottom Controls: Ảnh trước, Ảnh sau, Chụp tiếp + Fixed Trang chủ (ZERO Delete button) */}
      <BottomSafeBar
        metrics={metrics}
        onGoHome={onGoHome}
        leftSlot={
          <div className="flex-1 grid grid-cols-3 gap-2.5">
            <AccessibleButton
              onActivate={handlePrev}
              disabled={photos.length <= 1}
              style={{ minHeight: `${metrics.navButtonHeightPx}px` }}
              className="rounded-2xl bg-blue-700 text-white font-extrabold flex flex-col sm:flex-row items-center justify-center gap-1.5 px-2.5 py-2 shadow-lg border-2 border-blue-300 text-center overflow-hidden"
            >
              <ChevronLeft
                style={{ width: controlIconPx, height: controlIconPx }}
                strokeWidth={2.75}
                className="shrink-0"
              />
              <span
                style={{ fontSize: `${controlTextPx}px` }}
                className="leading-tight"
              >
                ẢNH TRƯỚC
              </span>
            </AccessibleButton>

            <AccessibleButton
              onActivate={handleNext}
              disabled={photos.length <= 1}
              style={{ minHeight: `${metrics.navButtonHeightPx}px` }}
              className="rounded-2xl bg-indigo-700 text-white font-extrabold flex flex-col sm:flex-row items-center justify-center gap-1.5 px-2.5 py-2 shadow-lg border-2 border-indigo-300 text-center overflow-hidden"
            >
              <span
                style={{ fontSize: `${controlTextPx}px` }}
                className="leading-tight"
              >
                ẢNH SAU
              </span>
              <ChevronRight
                style={{ width: controlIconPx, height: controlIconPx }}
                strokeWidth={2.75}
                className="shrink-0"
              />
            </AccessibleButton>

            <AccessibleButton
              onActivate={onGoToCamera}
              style={{ minHeight: `${metrics.navButtonHeightPx}px` }}
              className="rounded-2xl bg-emerald-700 text-white font-extrabold flex flex-col sm:flex-row items-center justify-center gap-1.5 px-2.5 py-2 shadow-lg border-2 border-emerald-300 text-center overflow-hidden"
            >
              <Camera
                style={{ width: controlIconPx, height: controlIconPx }}
                strokeWidth={2.75}
                className="shrink-0"
              />
              <span
                style={{ fontSize: `${controlTextPx}px` }}
                className="leading-tight"
              >
                CHỤP TIẾP
              </span>
            </AccessibleButton>
          </div>
        }
      />
    </div>
  );
};
