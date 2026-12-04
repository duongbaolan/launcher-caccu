import React from 'react';
import { Home } from 'lucide-react';
import { AccessibleButton } from './AccessibleButton';
import { SizeMetrics } from '../types';

interface BottomSafeBarProps {
  metrics: SizeMetrics;
  onGoHome: (holdMs: number) => void;
  leftSlot?: React.ReactNode;
  homeLabel?: string;
}

/**
 * Unified Bottom Navigation Anchor across ALL inner screens.
 * Keeps the Home button in one fixed, predictable bottom-right position
 * with a clean, high-contrast monochromatic design.
 */
export const BottomSafeBar: React.FC<BottomSafeBarProps> = ({
  metrics,
  onGoHome,
  leftSlot,
  homeLabel = 'TRANG CHỦ',
}) => {
  const safeTextPx = Math.min(24, Math.max(16, metrics.buttonTextPx - 2));
  const safeIconPx = Math.min(34, Math.max(22, metrics.buttonIconPx - 4));

  return (
    <footer className="shrink-0 bg-slate-900 border-t-2 border-slate-700 px-3 sm:px-4 py-2.5 flex items-center justify-between gap-2.5">
      <div className="flex-1 min-w-0 flex items-center gap-2.5">
        {leftSlot}
      </div>

      {/* Fixed Monochromatic Home Button at Bottom-Right */}
      <AccessibleButton
        onActivate={onGoHome}
        ariaLabel="Về Trang chủ"
        style={{
          minHeight: `${metrics.navButtonHeightPx}px`,
        }}
        className="shrink-0 min-w-[148px] sm:min-w-[176px] px-4 py-2 rounded-2xl bg-white text-slate-950 font-extrabold shadow-lg border-2 border-slate-300 flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2.5 text-center"
      >
        <Home
          style={{ width: safeIconPx, height: safeIconPx }}
          strokeWidth={2.75}
          className="shrink-0"
        />
        <span
          style={{ fontSize: `${safeTextPx}px` }}
          className="leading-tight"
        >
          {homeLabel}
        </span>
      </AccessibleButton>
    </footer>
  );
};
