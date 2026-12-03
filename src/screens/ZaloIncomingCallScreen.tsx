import React from 'react';
import { PhoneIncoming, PhoneOff } from 'lucide-react';
import { AccessibleButton } from '../components/AccessibleButton';
import { SafeImage } from '../components/SafeImage';
import { Contact, SizeMetrics } from '../types';

interface ZaloIncomingCallScreenProps {
  metrics: SizeMetrics;
  caller: Contact;
  onAccept: (holdMs: number) => void;
  onDecline: (holdMs: number) => void;
}

export const ZaloIncomingCallScreen: React.FC<ZaloIncomingCallScreenProps> = ({
  metrics,
  caller,
  onAccept,
  onDecline,
}) => {
  return (
    <div className="flex-1 w-full h-full bg-slate-950 text-white flex flex-col items-center justify-between p-6 sm:p-8 overflow-hidden">
      {/* Caller Identity */}
      <div className="flex-1 flex flex-col items-center justify-center text-center gap-4">
        <div className="relative">
          <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden border-6 border-emerald-400 shadow-[0_0_40px_rgba(52,211,153,0.45)]">
            <SafeImage
              src={caller.avatar}
              alt={caller.name}
              fallbackBg={caller.cardColor}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div
          style={{ fontSize: `${metrics.buttonTextPx}px` }}
          className="font-bold text-emerald-300 tracking-wide"
        >
          Cuộc gọi Video đến...
        </div>

        <h1
          style={{ fontSize: `${metrics.homeTitlePx}px` }}
          className="font-extrabold text-white leading-tight"
        >
          {caller.name}
        </h1>
        <p
          style={{ fontSize: `${metrics.buttonSubPx}px` }}
          className="font-semibold text-slate-300"
        >
          {caller.relation}
        </p>
      </div>

      {/* Two Gigantic Differently Colored Buttons: TRẢ LỜI (Green) & TỪ CHỐI (Red) */}
      <div className="w-full max-w-3xl grid grid-cols-2 gap-6 shrink-0">
        <AccessibleButton
          onActivate={onDecline}
          ariaLabel="Từ chối cuộc gọi"
          style={{ minHeight: `${Math.max(100, metrics.navButtonHeightPx + 36)}px` }}
          className="rounded-3xl bg-red-600 text-white font-extrabold flex flex-col items-center justify-center gap-2 p-5 shadow-xl border-4 border-red-300"
        >
          <PhoneOff
            style={{
              width: Math.max(40, metrics.homeIconPx * 0.75),
              height: Math.max(40, metrics.homeIconPx * 0.75),
            }}
            strokeWidth={2.75}
          />
          <span style={{ fontSize: `${Math.max(24, metrics.headingPx)}px` }}>
            TỪ CHỐI
          </span>
        </AccessibleButton>

        <AccessibleButton
          onActivate={onAccept}
          ariaLabel="Trả lời cuộc gọi"
          style={{ minHeight: `${Math.max(100, metrics.navButtonHeightPx + 36)}px` }}
          className="rounded-3xl bg-emerald-600 text-white font-extrabold flex flex-col items-center justify-center gap-2 p-5 shadow-xl border-4 border-emerald-300"
        >
          <PhoneIncoming
            style={{
              width: Math.max(40, metrics.homeIconPx * 0.75),
              height: Math.max(40, metrics.homeIconPx * 0.75),
            }}
            strokeWidth={2.75}
          />
          <span style={{ fontSize: `${Math.max(24, metrics.headingPx)}px` }}>
            TRẢ LỜI
          </span>
        </AccessibleButton>
      </div>
    </div>
  );
};
