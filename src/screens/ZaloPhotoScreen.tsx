import React from 'react';
import { ArrowLeft } from 'lucide-react';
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
  const safeTextPx = Math.min(24, Math.max(16, metrics.buttonTextPx - 2));
  const safeIconPx = Math.min(34, Math.max(22, metrics.buttonIconPx - 4));

  return (
    <div className="flex-1 w-full h-full bg-slate-950 flex flex-col overflow-hidden">
      {/* Full-Screen Image Stage */}
      <div className="relative flex-1 min-h-0 flex items-center justify-center bg-black p-3">
        <SafeImage
          src={photo.imageUrl}
          alt={photo.caption}
          className="max-w-full max-h-full object-contain rounded-2xl"
        />

        {/* High-Contrast Transparent Caption Overlay */}
        <div className="absolute bottom-3 left-5 right-5 text-white pointer-events-none">
          <div
            style={{ fontSize: `${metrics.buttonSubPx}px` }}
            className="font-extrabold text-amber-300 caption-outline"
          >
            Ảnh do {photo.senderName} gửi · {photo.timeLabel}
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
              Quay lại Zalo
            </span>
          </AccessibleButton>
        }
      />
    </div>
  );
};
