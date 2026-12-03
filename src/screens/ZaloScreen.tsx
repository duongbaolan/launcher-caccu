import React from 'react';
import {
  Image as ImageIcon,
  PhoneCall,
  PhoneIncoming,
  PhoneMissed,
  Users,
  X,
} from 'lucide-react';
import { AccessibleButton } from '../components/AccessibleButton';
import { BottomSafeBar } from '../components/BottomSafeBar';
import { SafeImage } from '../components/SafeImage';
import { TopSafeNav } from '../components/TopSafeNav';
import {
  Contact,
  MissedCallState,
  NewPhotoMessageState,
  SizeMetrics,
} from '../types';

interface ZaloScreenProps {
  metrics: SizeMetrics;
  contacts: Contact[];
  showUnknownContacts: boolean;
  newPhotoMessage: NewPhotoMessageState;
  missedCall: MissedCallState;
  onGoHome: (holdMs: number) => void;
  onViewNewPhoto: (holdMs: number) => void;
  onDismissNewPhoto: (holdMs: number) => void;
  onInspectMissedCall: (holdMs: number) => void;
  onDismissMissedCall: (holdMs: number) => void;
  onCallContact: (contact: Contact, holdMs: number, fromMissedCall?: boolean) => void;
  onTestIncomingCall: (holdMs: number) => void;
}

export const ZaloScreen: React.FC<ZaloScreenProps> = ({
  metrics,
  contacts,
  showUnknownContacts,
  newPhotoMessage,
  missedCall,
  onGoHome,
  onViewNewPhoto,
  onDismissNewPhoto,
  onInspectMissedCall,
  onDismissMissedCall,
  onCallContact,
  onTestIncomingCall,
}) => {
  const familyContacts = contacts.filter((c) => !c.isUnknown);
  const unknownContacts = contacts.filter((c) => c.isUnknown);

  const missedCallContact = familyContacts.find(
    (c) => c.id === missedCall.contactId
  );
  const hasMissedCallBanner = missedCall.active && Boolean(missedCallContact);
  const hasBanner = newPhotoMessage.active || hasMissedCallBanner;

  const largeAvatarSize = Math.round(metrics.avatarPx * 1.25);
  const contactNamePx = Math.min(34, Math.max(22, metrics.buttonTextPx + 4));

  return (
    <div className="flex-1 w-full h-full bg-[#F2F4F8] flex flex-col overflow-hidden">
      <TopSafeNav
        title="Zalo Gia Đình"
        metrics={metrics}
        rightSlot={
          <AccessibleButton
            onActivate={onTestIncomingCall}
            ariaLabel="Test cuộc gọi đến"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow border border-emerald-900 whitespace-nowrap"
          >
            <PhoneIncoming className="w-4 h-4" />
            <span>Test cuộc gọi đến</span>
          </AccessibleButton>
        }
      />

      <div className="flex-1 overflow-y-auto p-4 sm:p-5 flex flex-col gap-5">
        {/* TOP NOTIFICATION BANNER: Completely hidden if neither photo message nor family missed call exists */}
        {hasBanner && (
          <section
            aria-label="Thông báo quan trọng"
            className="grid grid-cols-1 md:grid-cols-2 gap-4 shrink-0"
          >
            {newPhotoMessage.active && (
              <div
                style={{ padding: `${metrics.cardPaddingPx}px` }}
                className={`rounded-3xl bg-amber-100 border-4 border-amber-600 shadow-md flex flex-col justify-between gap-3 ${
                  !hasMissedCallBanner ? 'md:col-span-2' : ''
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-20 h-16 rounded-xl overflow-hidden border-2 border-amber-700 shrink-0 bg-amber-200">
                    <SafeImage
                      src={newPhotoMessage.imageUrl}
                      alt="Ảnh mới nhận"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div
                      style={{ fontSize: `${metrics.buttonTextPx}px` }}
                      className="font-extrabold text-slate-950 leading-tight"
                    >
                      Có ảnh mới từ {newPhotoMessage.senderName}
                    </div>
                    <div
                      style={{ fontSize: `${metrics.buttonSubPx}px` }}
                      className="font-semibold text-amber-950 mt-0.5"
                    >
                      {newPhotoMessage.timeLabel}
                    </div>
                  </div>
                </div>

                <div className="flex items-stretch gap-3">
                  <AccessibleButton
                    onActivate={onViewNewPhoto}
                    style={{
                      minHeight: `${metrics.navButtonHeightPx}px`,
                      fontSize: `${Math.min(24, metrics.buttonTextPx)}px`,
                    }}
                    className="flex-1 rounded-2xl bg-amber-700 text-white font-extrabold flex items-center justify-center gap-2.5 px-4 py-2.5 shadow border-2 border-amber-950 text-center leading-tight"
                  >
                    <ImageIcon
                      style={{
                        width: Math.min(34, metrics.buttonIconPx),
                        height: Math.min(34, metrics.buttonIconPx),
                      }}
                      strokeWidth={2.5}
                      className="shrink-0"
                    />
                    <span>Xem ảnh mới nhận</span>
                  </AccessibleButton>

                  <AccessibleButton
                    onActivate={onDismissNewPhoto}
                    ariaLabel="Bỏ qua thông báo ảnh mới"
                    style={{
                      minHeight: `${metrics.navButtonHeightPx}px`,
                      fontSize: `${Math.min(22, Math.max(16, metrics.buttonTextPx - 2))}px`,
                    }}
                    className="shrink-0 rounded-2xl bg-slate-700 text-white font-extrabold flex items-center justify-center gap-1.5 px-4 py-2.5 shadow border-2 border-slate-950"
                  >
                    <X className="w-5 h-5 shrink-0" strokeWidth={2.75} />
                    <span>Bỏ qua</span>
                  </AccessibleButton>
                </div>
              </div>
            )}

            {hasMissedCallBanner && missedCallContact && (
              <div
                style={{ padding: `${metrics.cardPaddingPx}px` }}
                className={`rounded-3xl bg-rose-100 border-4 border-rose-600 shadow-md flex flex-col justify-between gap-3 ${
                  !newPhotoMessage.active ? 'md:col-span-2' : ''
                }`}
              >
                {!missedCall.expanded ? (
                  /* Step 1: Clicking missed call item ONLY opens details, NEVER calls immediately */
                  <div className="flex flex-col gap-3 h-full justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-2xl bg-rose-700 text-white shrink-0">
                        <PhoneMissed
                          style={{
                            width: Math.min(34, metrics.buttonIconPx),
                            height: Math.min(34, metrics.buttonIconPx),
                          }}
                          strokeWidth={2.75}
                        />
                      </div>
                      <div>
                        <div
                          style={{ fontSize: `${metrics.buttonTextPx}px` }}
                          className="font-extrabold text-rose-950 leading-tight"
                        >
                          Có 1 cuộc gọi nhỡ
                        </div>
                        <div
                          style={{ fontSize: `${metrics.buttonSubPx}px` }}
                          className="font-semibold text-rose-900 mt-0.5"
                        >
                          Bấm Xem cuộc gọi nhỡ để biết ai đã gọi
                        </div>
                      </div>
                    </div>

                    <div className="flex items-stretch gap-3">
                      <AccessibleButton
                        onActivate={onInspectMissedCall}
                        ariaLabel="Xem thông tin cuộc gọi nhỡ"
                        style={{
                          minHeight: `${metrics.navButtonHeightPx}px`,
                          fontSize: `${Math.min(24, metrics.buttonTextPx)}px`,
                        }}
                        className="flex-1 rounded-2xl bg-rose-700 text-white font-extrabold flex items-center justify-center gap-2.5 px-4 py-2.5 shadow border-2 border-rose-950 text-center leading-tight"
                      >
                        <PhoneMissed className="w-6 h-6 shrink-0" strokeWidth={2.5} />
                        <span>Xem cuộc gọi nhỡ</span>
                      </AccessibleButton>

                      <AccessibleButton
                        onActivate={onDismissMissedCall}
                        ariaLabel="Bỏ qua cuộc gọi nhỡ"
                        style={{
                          minHeight: `${metrics.navButtonHeightPx}px`,
                          fontSize: `${Math.min(22, Math.max(16, metrics.buttonTextPx - 2))}px`,
                        }}
                        className="shrink-0 rounded-2xl bg-slate-700 text-white font-extrabold flex items-center justify-center gap-1.5 px-4 py-2.5 shadow border-2 border-slate-950"
                      >
                        <X className="w-5 h-5 shrink-0" strokeWidth={2.75} />
                        <span>Bỏ qua</span>
                      </AccessibleButton>
                    </div>
                  </div>
                ) : (
                  /* Step 2: Shows who called; user must tap the contact one more time to call back */
                  <div className="flex flex-col gap-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <PhoneMissed className="w-7 h-7 text-rose-700 shrink-0" />
                        <div>
                          <div
                            style={{ fontSize: `${metrics.buttonTextPx}px` }}
                            className="font-extrabold text-rose-950 leading-tight"
                          >
                            {missedCallContact.name} đã gọi nhỡ
                          </div>
                          <div
                            style={{ fontSize: `${metrics.buttonSubPx}px` }}
                            className="font-semibold text-rose-900"
                          >
                            {missedCall.timeLabel} · Bấm vào bên dưới để gọi lại
                          </div>
                        </div>
                      </div>

                      <AccessibleButton
                        onActivate={onDismissMissedCall}
                        ariaLabel="Bỏ qua cuộc gọi nhỡ"
                        className="shrink-0 rounded-xl bg-slate-700 text-white font-bold flex items-center gap-1 px-3 py-2 text-sm border border-slate-950"
                      >
                        <X className="w-4 h-4" />
                        <span>Bỏ qua</span>
                      </AccessibleButton>
                    </div>

                    <AccessibleButton
                      onActivate={(holdMs) =>
                        onCallContact(missedCallContact, holdMs, true)
                      }
                      style={{ backgroundColor: missedCallContact.cardColor }}
                      className="w-full rounded-2xl p-3 text-white flex items-center justify-between gap-3 shadow-md border-2 border-black/20"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <SafeImage
                          src={missedCallContact.avatar}
                          alt={missedCallContact.name}
                          fallbackBg="#1E293B"
                          className="w-16 h-16 rounded-xl object-cover border-2 border-white shrink-0"
                        />
                        <div className="text-left min-w-0">
                          <div
                            style={{ fontSize: `${Math.min(24, metrics.buttonTextPx)}px` }}
                            className="font-extrabold leading-tight"
                          >
                            Gọi lại {missedCallContact.name}
                          </div>
                        </div>
                      </div>
                      <PhoneCall
                        style={{
                          width: Math.min(32, metrics.buttonIconPx),
                          height: Math.min(32, metrics.buttonIconPx),
                        }}
                        className="shrink-0"
                      />
                    </AccessibleButton>
                  </div>
                )}
              </div>
            )}
          </section>
        )}

        {/* FAMILY CONTACTS LIST: 2-column horizontal cards (Large left avatar + Right full name up to 3 lines, no small video icon) */}
        <section aria-label="Danh sách con cháu">
          <h2
            style={{ fontSize: `${metrics.headingPx}px` }}
            className="font-extrabold text-slate-900 mb-3"
          >
            Bấm vào thẻ để gọi Video ngay
          </h2>

          <div
            style={{ gap: `${metrics.gridGapPx}px` }}
            className="grid grid-cols-1 sm:grid-cols-2"
          >
            {familyContacts.map((contact) => (
              <AccessibleButton
                key={contact.id}
                onActivate={(holdMs) => onCallContact(contact, holdMs, false)}
                ariaLabel={`Gọi video cho ${contact.name}`}
                style={{
                  backgroundColor: contact.cardColor,
                  color: contact.textColor,
                  padding: `${metrics.cardPaddingPx}px`,
                }}
                className="w-full rounded-3xl shadow-lg border-4 border-black/15 flex items-center gap-5 text-left"
              >
                {/* Left Side: Extra-large Avatar Photo */}
                <div
                  style={{
                    width: `${largeAvatarSize}px`,
                    height: `${largeAvatarSize}px`,
                  }}
                  className="rounded-2xl overflow-hidden border-4 border-white/95 shrink-0 shadow-md"
                >
                  <SafeImage
                    src={contact.avatar}
                    alt={contact.name}
                    fallbackBg="#1E293B"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Right Side: Full Name Only, Large & Clear, Up to 2-3 Lines */}
                <div className="flex-1 min-w-0 flex items-center">
                  <span
                    style={{ fontSize: `${contactNamePx}px` }}
                    className="font-extrabold leading-snug line-clamp-3 break-words"
                  >
                    {contact.name}
                  </span>
                </div>
              </AccessibleButton>
            ))}
          </div>
        </section>

        {/* UNKNOWN CONTACTS SECTION: Only visible when enabled in Family Settings */}
        {showUnknownContacts && unknownContacts.length > 0 && (
          <section
            aria-label="Danh bạ khác"
            className="pt-4 border-t-2 border-slate-300"
          >
            <h2
              style={{ fontSize: `${Math.max(20, metrics.headingPx - 2)}px` }}
              className="font-extrabold text-slate-800 mb-3 flex items-center gap-2.5"
            >
              <Users className="w-7 h-7 text-slate-700" />
              <span>Số khác / Ngoài gia đình</span>
            </h2>

            <div
              style={{ gap: `${metrics.gridGapPx}px` }}
              className="grid grid-cols-1 sm:grid-cols-2"
            >
              {unknownContacts.map((contact) => (
                <AccessibleButton
                  key={contact.id}
                  onActivate={(holdMs) => onCallContact(contact, holdMs, false)}
                  ariaLabel={`Gọi video cho ${contact.name}`}
                  style={{
                    backgroundColor: contact.cardColor,
                    color: contact.textColor,
                    padding: `${metrics.cardPaddingPx}px`,
                  }}
                  className="w-full rounded-3xl shadow border-4 border-slate-900/20 flex items-center gap-4 text-left"
                >
                  <div
                    style={{
                      width: `${Math.max(76, Math.round(largeAvatarSize * 0.85))}px`,
                      height: `${Math.max(76, Math.round(largeAvatarSize * 0.85))}px`,
                    }}
                    className="rounded-2xl overflow-hidden border-2 border-white/85 shrink-0"
                  >
                    <SafeImage
                      src={contact.avatar}
                      alt={contact.name}
                      fallbackBg="#1E293B"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div
                      style={{ fontSize: `${Math.min(28, contactNamePx - 2)}px` }}
                      className="font-extrabold leading-snug line-clamp-3 break-words"
                    >
                      {contact.name}
                    </div>
                  </div>
                </AccessibleButton>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Unified Fixed Bottom Navigation */}
      <BottomSafeBar metrics={metrics} onGoHome={onGoHome} />
    </div>
  );
};
