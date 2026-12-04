import React from 'react';
import {
  Check,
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
  FriendRequest,
  MissedCallState,
  NewPhotoMessageState,
  SizeMetrics,
} from '../types';

interface ZaloScreenProps {
  metrics: SizeMetrics;
  contacts: Contact[];
  showUnknownContacts: boolean;
  zaloColumns: 2 | 3;
  newPhotoMessage: NewPhotoMessageState;
  missedCall: MissedCallState;
  friendRequests: FriendRequest[];
  allowElderlyAcceptFriendRequest: boolean;
  onGoHome: (holdMs: number) => void;
  onViewNewPhoto: (holdMs: number) => void;
  onDismissNewPhoto: (holdMs: number) => void;
  onDismissMissedCall: (holdMs: number) => void;
  onCallContact: (contact: Contact, holdMs: number, fromMissedCall?: boolean) => void;
  onAcceptFriendRequest: (req: FriendRequest, holdMs: number) => void;
  onDeclineFriendRequest: (req: FriendRequest, holdMs: number) => void;
  onTestIncomingCall: (holdMs: number) => void;
}

export const ZaloScreen: React.FC<ZaloScreenProps> = ({
  metrics,
  contacts,
  showUnknownContacts,
  zaloColumns,
  newPhotoMessage,
  missedCall,
  friendRequests,
  allowElderlyAcceptFriendRequest,
  onGoHome,
  onViewNewPhoto,
  onDismissNewPhoto,
  onDismissMissedCall,
  onCallContact,
  onAcceptFriendRequest,
  onDeclineFriendRequest,
  onTestIncomingCall,
}) => {
  const familyContacts = contacts.filter((c) => !c.isUnknown);
  const unknownContacts = contacts.filter((c) => c.isUnknown);

  const missedCallContact = familyContacts.find(
    (c) => c.id === missedCall.contactId
  );
  const hasMissedCallBanner = missedCall.active && Boolean(missedCallContact);
  const hasBanner = newPhotoMessage.active || hasMissedCallBanner;

  const isThreeCol = zaloColumns === 3;
  const cardMinHeight = isThreeCol
    ? Math.max(116, metrics.avatarPx + 24)
    : Math.max(134, Math.round(metrics.avatarPx * 1.38));

  const contactNamePx = isThreeCol
    ? Math.min(26, Math.max(18, metrics.buttonTextPx - 2))
    : Math.min(34, Math.max(22, metrics.buttonTextPx + 4));

  const bannerTitlePx = Math.min(24, Math.max(17, metrics.buttonTextPx));
  // Uniform button text size across XEM ẢNH, GỌI LẠI, and BỎ QUA
  const bannerBtnTextPx = Math.min(20, Math.max(15, metrics.buttonTextPx - 2));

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
            <span>TEST CUỘC GỌI ĐẾN</span>
          </AccessibleButton>
        }
      />

      <div className="flex-1 overflow-y-auto p-4 sm:p-5 flex flex-col gap-5">
        {/* TOP NOTIFICATION BANNER: 2 columns (Left = New Photo, Right = Missed Call); Equal-sized action buttons */}
        {hasBanner && (
          <section
            aria-label="Thông báo quan trọng"
            className="grid grid-cols-2 gap-4 shrink-0"
          >
            {/* Left Column: New Photo Notification */}
            {newPhotoMessage.active ? (
              <div
                style={{ padding: `${metrics.cardPaddingPx}px` }}
                className="rounded-3xl bg-amber-100 border-4 border-amber-600 shadow-md flex flex-col justify-between gap-3"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-20 h-20 rounded-xl overflow-hidden border-2 border-amber-700 shrink-0 bg-amber-200">
                    <SafeImage
                      src={newPhotoMessage.imageUrl}
                      alt="Ảnh mới nhận"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div
                      style={{ fontSize: `${bannerTitlePx}px` }}
                      className="font-extrabold text-slate-950 leading-tight break-words"
                    >
                      Ảnh mới từ {newPhotoMessage.senderName}
                    </div>
                    <div
                      style={{ fontSize: `${metrics.buttonSubPx}px` }}
                      className="font-semibold text-amber-950 mt-0.5"
                    >
                      {newPhotoMessage.timeLabel}
                    </div>
                  </div>
                </div>

                {/* Equal-width, equal-font-size 2-column button grid */}
                <div className="grid grid-cols-2 gap-2.5">
                  <AccessibleButton
                    onActivate={onViewNewPhoto}
                    style={{
                      minHeight: `${metrics.navButtonHeightPx}px`,
                      fontSize: `${bannerBtnTextPx}px`,
                    }}
                    className="w-full rounded-2xl bg-amber-700 text-white font-extrabold flex items-center justify-center gap-1.5 px-2.5 py-2 shadow border-2 border-amber-950 text-center leading-tight"
                  >
                    <ImageIcon className="w-5 h-5 shrink-0" strokeWidth={2.5} />
                    <span className="break-words">XEM ẢNH</span>
                  </AccessibleButton>

                  <AccessibleButton
                    onActivate={onDismissNewPhoto}
                    ariaLabel="Bỏ qua thông báo ảnh mới"
                    style={{
                      minHeight: `${metrics.navButtonHeightPx}px`,
                      fontSize: `${bannerBtnTextPx}px`,
                    }}
                    className="w-full rounded-2xl bg-slate-700 text-white font-extrabold flex items-center justify-center gap-1.5 px-2.5 py-2 shadow border-2 border-slate-950 text-center leading-tight"
                  >
                    <X className="w-5 h-5 shrink-0" strokeWidth={2.75} />
                    <span className="break-words">BỎ QUA</span>
                  </AccessibleButton>
                </div>
              </div>
            ) : (
              <div aria-hidden="true" />
            )}

            {/* Right Column: Missed Call Notification */}
            {hasMissedCallBanner && missedCallContact ? (
              <div
                style={{ padding: `${metrics.cardPaddingPx}px` }}
                className="rounded-3xl bg-rose-100 border-4 border-rose-600 shadow-md flex flex-col justify-between gap-3"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-20 h-20 rounded-xl overflow-hidden border-2 border-rose-700 shrink-0 bg-rose-200 relative">
                    <SafeImage
                      src={missedCallContact.avatar}
                      alt={missedCallContact.name}
                      fallbackBg={missedCallContact.cardColor}
                      cropZoom={missedCallContact.cropZoom}
                      cropX={missedCallContact.cropX}
                      cropY={missedCallContact.cropY}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-1 right-1 p-1 rounded-lg bg-rose-700 text-white shadow">
                      <PhoneMissed className="w-4 h-4" strokeWidth={2.75} />
                    </div>
                  </div>
                  <div className="min-w-0">
                    <div
                      style={{ fontSize: `${bannerTitlePx}px` }}
                      className="font-extrabold text-rose-950 leading-tight break-words"
                    >
                      Gọi nhỡ từ {missedCallContact.name}
                    </div>
                    <div
                      style={{ fontSize: `${metrics.buttonSubPx}px` }}
                      className="font-semibold text-rose-900 mt-0.5"
                    >
                      {missedCall.timeLabel}
                    </div>
                  </div>
                </div>

                {/* Equal-width, equal-font-size 2-column button grid */}
                <div className="grid grid-cols-2 gap-2.5">
                  <AccessibleButton
                    onActivate={(holdMs) =>
                      onCallContact(missedCallContact, holdMs, true)
                    }
                    ariaLabel={`Gọi lại cho ${missedCallContact.name}`}
                    style={{
                      minHeight: `${metrics.navButtonHeightPx}px`,
                      fontSize: `${bannerBtnTextPx}px`,
                    }}
                    className="w-full rounded-2xl bg-rose-700 text-white font-extrabold flex items-center justify-center gap-1.5 px-2.5 py-2 shadow border-2 border-rose-950 text-center leading-tight"
                  >
                    <PhoneCall className="w-5 h-5 shrink-0" strokeWidth={2.5} />
                    <span className="break-words">GỌI LẠI</span>
                  </AccessibleButton>

                  <AccessibleButton
                    onActivate={onDismissMissedCall}
                    ariaLabel="Bỏ qua cuộc gọi nhỡ"
                    style={{
                      minHeight: `${metrics.navButtonHeightPx}px`,
                      fontSize: `${bannerBtnTextPx}px`,
                    }}
                    className="w-full rounded-2xl bg-slate-700 text-white font-extrabold flex items-center justify-center gap-1.5 px-2.5 py-2 shadow border-2 border-slate-950 text-center leading-tight"
                  >
                    <X className="w-5 h-5 shrink-0" strokeWidth={2.75} />
                    <span className="break-words">BỎ QUA</span>
                  </AccessibleButton>
                </div>
              </div>
            ) : (
              <div aria-hidden="true" />
            )}
          </section>
        )}

        {/* OPTIONAL FRIEND REQUESTS: Avatar + Full Contact Name + Stacked Vertical CHẤP NHẬN / TỪ CHỐI */}
        {allowElderlyAcceptFriendRequest && friendRequests.length > 0 && (
          <section
            aria-label="Lời mời kết bạn mới"
            className="flex flex-col gap-3 shrink-0"
          >
            {friendRequests.map((req) => (
              <div
                key={req.id}
                style={{ padding: `${metrics.cardPaddingPx}px` }}
                className="rounded-3xl bg-sky-100 border-4 border-sky-600 shadow-md flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4 min-w-0 flex-1">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-4 border-white shadow shrink-0 bg-sky-800">
                    <SafeImage
                      src={req.avatar}
                      alt={req.name}
                      fallbackBg="#0369A1"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div
                      style={{ fontSize: `${bannerTitlePx}px` }}
                      className="font-extrabold text-slate-950 leading-tight break-words"
                    >
                      Lời mời kết bạn từ {req.name}
                    </div>
                    <div
                      style={{ fontSize: `${metrics.buttonSubPx}px` }}
                      className="font-semibold text-sky-950 mt-1 break-words"
                    >
                      {req.note} · {req.timeLabel}
                    </div>
                  </div>
                </div>

                {/* Vertical Stack: CHẤP NHẬN & TỪ CHỐI */}
                <div className="flex flex-col gap-2.5 shrink-0 min-w-[178px]">
                  <AccessibleButton
                    onActivate={(holdMs) => onAcceptFriendRequest(req, holdMs)}
                    style={{
                      minHeight: `${Math.max(48, metrics.navButtonHeightPx - 8)}px`,
                      fontSize: `${bannerBtnTextPx}px`,
                    }}
                    className="w-full rounded-2xl bg-emerald-700 text-white font-extrabold flex items-center justify-center gap-2 px-5 py-2 shadow border-2 border-emerald-950"
                  >
                    <Check className="w-6 h-6 shrink-0" strokeWidth={2.75} />
                    <span>CHẤP NHẬN</span>
                  </AccessibleButton>

                  <AccessibleButton
                    onActivate={(holdMs) => onDeclineFriendRequest(req, holdMs)}
                    style={{
                      minHeight: `${Math.max(48, metrics.navButtonHeightPx - 8)}px`,
                      fontSize: `${bannerBtnTextPx}px`,
                    }}
                    className="w-full rounded-2xl bg-slate-700 text-white font-extrabold flex items-center justify-center gap-2 px-5 py-2 shadow border-2 border-slate-950"
                  >
                    <X className="w-5 h-5 shrink-0" strokeWidth={2.75} />
                    <span>TỪ CHỐI</span>
                  </AccessibleButton>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* FAMILY CONTACTS LIST: 2 or 3 columns per row, horizontal cards with 1:1 square avatar left + full name right */}
        <section aria-label="Danh sách người thân quen">
          <h2
            style={{ fontSize: `${metrics.headingPx}px` }}
            className="font-extrabold text-slate-900 mb-3"
          >
            Danh sách người thân quen
          </h2>

          <div
            style={{ gap: `${metrics.gridGapPx}px` }}
            className={`grid ${
              isThreeCol ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'
            }`}
          >
            {familyContacts.map((contact) => (
              <AccessibleButton
                key={contact.id}
                onActivate={(holdMs) => onCallContact(contact, holdMs, false)}
                ariaLabel={`Gọi video cho ${contact.name}`}
                style={{
                  backgroundColor: contact.cardColor,
                  color: contact.textColor,
                  padding: `${Math.max(10, metrics.cardPaddingPx - 2)}px`,
                  minHeight: `${cardMinHeight}px`,
                }}
                className="w-full rounded-3xl shadow-lg border-4 border-black/15 flex items-stretch gap-3.5 text-left"
              >
                {/* Left Side: Tall 1:1 Square Avatar Photo */}
                <div className="h-full aspect-square max-w-[46%] rounded-2xl overflow-hidden border-4 border-white/95 shrink-0 shadow-md self-center">
                  <SafeImage
                    src={contact.avatar}
                    alt={contact.name}
                    fallbackBg="#1E293B"
                    cropZoom={contact.cropZoom}
                    cropX={contact.cropX}
                    cropY={contact.cropY}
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
              className={`grid ${
                isThreeCol ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'
              }`}
            >
              {unknownContacts.map((contact) => (
                <AccessibleButton
                  key={contact.id}
                  onActivate={(holdMs) => onCallContact(contact, holdMs, false)}
                  ariaLabel={`Gọi video cho ${contact.name}`}
                  style={{
                    backgroundColor: contact.cardColor,
                    color: contact.textColor,
                    padding: `${Math.max(10, metrics.cardPaddingPx - 2)}px`,
                    minHeight: `${Math.max(104, cardMinHeight - 16)}px`,
                  }}
                  className="w-full rounded-3xl shadow border-4 border-slate-900/20 flex items-stretch gap-3.5 text-left"
                >
                  <div className="h-full aspect-square max-w-[44%] rounded-2xl overflow-hidden border-2 border-white/85 shrink-0 self-center">
                    <SafeImage
                      src={contact.avatar}
                      alt={contact.name}
                      fallbackBg="#1E293B"
                      cropZoom={contact.cropZoom}
                      cropX={contact.cropX}
                      cropY={contact.cropY}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex items-center">
                    <div
                      style={{ fontSize: `${Math.min(26, contactNamePx - 2)}px` }}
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
