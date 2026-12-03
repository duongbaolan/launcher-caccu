import React from 'react';
import { SizeMetrics } from '../types';

interface TopSafeNavProps {
  title: string;
  metrics: SizeMetrics;
  leftSlot?: React.ReactNode;
  rightSlot?: React.ReactNode;
}

export const TopSafeNav: React.FC<TopSafeNavProps> = ({
  title,
  metrics,
  leftSlot,
  rightSlot,
}) => {
  return (
    <header className="shrink-0 flex items-center justify-between gap-3 px-4 py-3 bg-white border-b-2 border-slate-300 shadow-sm min-h-[64px]">
      <div className="shrink-0 flex items-center gap-2 min-w-[44px]">
        {leftSlot}
      </div>

      <h1
        style={{ fontSize: `${metrics.headingPx}px` }}
        className="font-extrabold text-slate-950 truncate text-center flex-1 px-2"
      >
        {title}
      </h1>

      <div className="shrink-0 flex items-center gap-2 min-w-[44px] justify-end">
        {rightSlot}
      </div>
    </header>
  );
};
