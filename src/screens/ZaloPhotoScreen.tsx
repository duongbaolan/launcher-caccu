import React, { useRef, useState } from 'react';
import { ArrowLeft, Hand, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { AccessibleButton } from '../components/AccessibleButton';
import { BottomSafeBar } from '../components/BottomSafeBar';
import { SafeImage } from '../components/SafeImage';
import { NewPhotoMessageState, SizeMetrics } from '../types';

interface ZaloPhotoScreenProps {
  metrics: SizeMetrics;
  photo: NewPhotoMessageState;
  onGoHome: (holdMs: number) => void;
  onBackToZalo: (holdMs: number) => void;
}

export const ZaloPhotoScreen: React.FC<ZaloPhotoScreenProps> = ({
  metrics,
  photo,
  onGoHome,
  onBackToZalo,
}) => {
  const [zoomPercent, setZoomPercent] = useState(100);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const safeTextPx = Math.min(24, Math.max(16, metrics.buttonTextPx - 2));
  const safeIconPx = Math.min(34, Math.max(22, metrics.buttonIconPx - 4));

  const applyZoom = (next: number) => {
    const clamped = Math.max(100, Math.min(300, next));
    setZoomPercent(clamped);
    if (clamped === 100) {
      setPan({ x: 0, y: 0 });
    }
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
        // Ignore if not captured
      }
      dragRef.current = null;
    }
  };

  return (
    <div className="flex-1 w-full h-full bg-slate-950 flex flex-col overflow-hidden">
      {/* Full-Screen Image Stage with Finger Zoom & Pan */}
      <div
        onPointerDown={handleStagePointerDown}
        onPointerMove={handleStagePointerMove}
        onPointerUp={handleStagePointerUp}
        onPointerCancel={handleStagePointerUp}
        onDoubleClick={() => applyZoom(zoomPercent > 100 ? 100 : 200)}
        className={`relative flex-1 min-h-0 flex items-center justify-center bg-black p-3 overflow-hidden select-none ${
          zoomPercent > 100 ? 'cursor-grab active:cursor-grabbing' : ''
        }`}
      >
        <div
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoomPercent / 100})`,
            transformOrigin: 'center center',
          }}
          className="transition-transform duration-150 max-w-full max-h-full flex items-center justify-center"
        >
          <SafeImage
            src={photo.imageUrl}
            alt={photo.caption}
            className="max-w-full max-h-[58vh] object-contain rounded-2xl pointer-events-none"
          />
        </div>

        {/* Finger Pinch / Zoom Controls */}
        <div className="absolute top-3 right-3 z-20 flex flex-col gap-2 items-end">
          <div className="flex items-center gap-2">
            <AccessibleButton
              onActivate={() => applyZoom(zoomPercent + 50)}
              disabled={zoomPercent >= 300}
              ariaLabel="Phóng to ảnh"
              className="rounded-2xl bg-sky-700/90 text-white font-extrabold px-4 py-2.5 shadow-xl border-2 border-sky-200 flex items-center gap-2"
            >
              <ZoomIn className="w-6 h-6 shrink-0" strokeWidth={2.5} />
              <span className="text-base whitespace-nowrap">PHÓNG TO</span>
            </AccessibleButton>

            <AccessibleButton
              onActivate={() => applyZoom(zoomPercent - 50)}
              disabled={zoomPercent <= 100}
              ariaLabel="Thu nhỏ ảnh"
              className="rounded-2xl bg-slate-800/90 text-white font-extrabold px-4 py-2.5 shadow-xl border-2 border-slate-300 flex items-center gap-2"
            >
              <ZoomOut className="w-6 h-6 shrink-0" strokeWidth={2.5} />
              <span className="text-base whitespace-nowrap">THU NHỎ</span>
            </AccessibleButton>

            {zoomPercent > 100 && (
              <AccessibleButton
                onActivate={() => applyZoom(100)}
                ariaLabel="Đưa ảnh về 100%"
                className="rounded-2xl bg-amber-600/95 text-white font-extrabold px-3.5 py-2.5 shadow-xl border-2 border-amber-200 flex items-center gap-1.5"
              >
                <RotateCcw className="w-5 h-5 shrink-0" strokeWidth={2.5} />
                <span className="text-base">100%</span>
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

        {/* High-Contrast Transparent Caption Overlay */}
        <div className="absolute bottom-3 left-5 right-5 text-white pointer-events-none">
          <div
            style={{ fontSize: `${metrics.buttonSubPx}px` }}
            className="font-extrabold text-amber-300 caption-outline"
          >
            Ảnh do {photo.senderName} gửi · {photo.timeLabel}
            {zoomPercent > 100 ? ' · Kéo ngón tay để di chuyển vùng xem' : ''}
          </div>
          <div
            style={{ fontSize: `${metrics.buttonTextPx}px` }}
            className="font-extrabold text-white mt-0.5 leading-snug caption-outline"
          >
            {photo.caption}
          </div>
        </div>
      </div>

      {/* Unified Bottom Safe Navigation */}
      <BottomSafeBar
        metrics={metrics}
        onGoHome={onGoHome}
        leftSlot={
          <AccessibleButton
            onActivate={onBackToZalo}
            style={{
              minHeight: `${metrics.navButtonHeightPx}px`,
            }}
            className="flex-1 max-w-md rounded-2xl bg-blue-600 text-white font-extrabold flex items-center justify-center gap-2.5 px-5 py-2.5 shadow-lg border-2 border-blue-300"
          >
            <ArrowLeft
              style={{ width: safeIconPx, height: safeIconPx }}
              strokeWidth={2.75}
              className="shrink-0"
            />
            <span style={{ fontSize: `${safeTextPx}px` }} className="leading-tight">
              QUAY LẠI ZALO
            </span>
          </AccessibleButton>
        }
      />
    </div>
  );
};
