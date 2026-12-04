import React, { useState } from 'react';
import {
  Activity,
  Check,
  CheckCircle2,
  CloudUpload,
  Columns2,
  Columns3,
  Crown,
  Edit3,
  Globe,
  KeyRound,
  MonitorSmartphone,
  Palette,
  Plus,
  ShieldCheck,
  Sliders,
  Smartphone,
  Trash2,
  Upload,
  UserPlus,
  Users,
  X,
  Youtube,
} from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import {
  ASSET_IMAGES,
  CARD_COLOR_PALETTE,
  DEFAULT_LAUNCHER_NAME,
} from '../data/initialData';
import {
  ActivityCategory,
  ActivityLogEntry,
  Contact,
  FriendRequest,
  ScreenId,
  SizeLevel,
  TopicIconType,
  YouTubeTopic,
} from '../types';

type CloudSection = 'chung' | 'zalo' | 'youtube' | 'launcher' | 'logs';

interface CloudPortalModalProps {
  currentSizeLevel: SizeLevel;
  currentDisplayName: string;
  currentShowUnknown: boolean;
  currentZaloColumns: 2 | 3;
  allowElderlyAcceptFriendRequest: boolean;
  autoSaveFamilyPhotos: boolean;
  friendRequests: FriendRequest[];
  currentScreen: ScreenId;
  currentContacts: Contact[];
  currentTopics: YouTubeTopic[];
  activityLogs: ActivityLogEntry[];
  onChangePinCode: (newPin: string) => void;
  onToggleAllowElderlyFriendAccept: (value: boolean) => void;
  onSimulateNewFriendRequest: () => void;
  onAcceptFriendRequest: (req: FriendRequest) => void;
  onDeclineFriendRequest: (req: FriendRequest) => void;
  onPushToTablet: (payload: {
    sizeLevel: SizeLevel;
    deviceDisplayName: string;
    showUnknownContacts: boolean;
    zaloColumns: 2 | 3;
    autoSaveFamilyPhotos: boolean;
    contacts: Contact[];
    youtubeTopics: YouTubeTopic[];
  }) => void;
  onRemoteSwitchLauncher: (target: 'home' | 'stock-home') => void;
  onClearLogs: () => void;
  onClose: () => void;
}

export const CloudPortalModal: React.FC<CloudPortalModalProps> = ({
  currentSizeLevel,
  currentDisplayName,
  currentShowUnknown,
  currentZaloColumns,
  allowElderlyAcceptFriendRequest,
  autoSaveFamilyPhotos,
  friendRequests,
  currentScreen,
  currentContacts,
  currentTopics,
  activityLogs,
  onChangePinCode,
  onToggleAllowElderlyFriendAccept,
  onSimulateNewFriendRequest,
  onAcceptFriendRequest,
  onDeclineFriendRequest,
  onPushToTablet,
  onRemoteSwitchLauncher,
  onClearLogs,
  onClose,
}) => {
  const [activeSection, setActiveSection] = useState<CloudSection>('chung');
  const [draftSize, setDraftSize] = useState<SizeLevel>(currentSizeLevel);
  const [draftName, setDraftName] = useState<string>(currentDisplayName);
  const [draftShowUnknown, setDraftShowUnknown] =
    useState<boolean>(currentShowUnknown);
  const [draftZaloColumns, setDraftZaloColumns] =
    useState<2 | 3>(currentZaloColumns);
  const [draftAutoSaveFamilyPhotos, setDraftAutoSaveFamilyPhotos] =
    useState<boolean>(autoSaveFamilyPhotos);
  const [draftContacts, setDraftContacts] =
    useState<Contact[]>(currentContacts);
  const [draftTopics, setDraftTopics] =
    useState<YouTubeTopic[]>(currentTopics);

  // PIN management (does NOT show old PIN; requires entering new PIN twice)
  const [newPinInput, setNewPinInput] = useState('');
  const [confirmPinInput, setConfirmPinInput] = useState('');
  const [pinNotice, setPinNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null
  );

  // Full Zalo Contact Editor & YouTube Topic Editor state (parity with Local Settings)
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  const [editingTopic, setEditingTopic] = useState<YouTubeTopic | null>(null);
  const [pushedNotice, setPushedNotice] = useState(false);
  const [logFilter, setLogFilter] = useState<ActivityCategory | 'ALL'>('ALL');

  const isInStockHome = currentScreen === 'stock-home';

  const handleNameBlur = () => {
    if (draftName === '') {
      setDraftName(DEFAULT_LAUNCHER_NAME);
    }
  };

  const handlePinSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{4}$/.test(newPinInput)) {
      setPinNotice({ type: 'err', text: 'Mã PIN mới phải gồm đúng 4 chữ số.' });
      return;
    }
    if (newPinInput !== confirmPinInput) {
      setPinNotice({
        type: 'err',
        text: 'Hai lần nhập mã PIN mới chưa trùng khớp. Vui lòng nhập lại.',
      });
      return;
    }
    onChangePinCode(newPinInput);
    setNewPinInput('');
    setConfirmPinInput('');
    setPinNotice({
      type: 'ok',
      text: 'Đã lưu và đồng bộ mã PIN mới lên máy tính bảng thành công.',
    });
  };

  const getFirstUnusedContactColor = () => {
    const used = new Set(draftContacts.map((c) => c.cardColor));
    return (
      CARD_COLOR_PALETTE.find((p) => !used.has(p.bg)) ||
      CARD_COLOR_PALETTE[draftContacts.length % CARD_COLOR_PALETTE.length]
    );
  };

  const getFirstUnusedTopicColor = () => {
    const used = new Set(draftTopics.map((t) => t.color));
    return (
      CARD_COLOR_PALETTE.find((p) => !used.has(p.bg)) ||
      CARD_COLOR_PALETTE[draftTopics.length % CARD_COLOR_PALETTE.length]
    );
  };

  const handleStartNewContact = () => {
    const colorPick = getFirstUnusedContactColor();
    setEditingContact({
      id: `c-cloud-${Date.now()}`,
      name: '',
      relation: '',
      avatar: ASSET_IMAGES.daughterLan,
      cardColor: colorPick.bg,
      textColor: colorPick.text,
      isUnknown: false,
      cropZoom: 1,
      cropX: 50,
      cropY: 35,
      sampleCaptions: [
        'Bố ơi, con gọi hỏi thăm sức khỏe bố đây ạ!',
        'Bố nhớ uống nước ấm và nghỉ ngơi đầy đủ nhé!',
      ],
    });
  };

  const handleAvatarFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingContact) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setEditingContact({
          ...editingContact,
          avatar: reader.result,
          cropZoom: 1,
          cropX: 50,
          cropY: 50,
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmitContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingContact || !editingContact.name.trim()) return;
    const cleaned: Contact = {
      ...editingContact,
      name: editingContact.name.trim(),
      relation: editingContact.relation.trim(),
    };
    setDraftContacts((prev) => {
      const exists = prev.some((c) => c.id === cleaned.id);
      return exists
        ? prev.map((c) => (c.id === cleaned.id ? cleaned : c))
        : [...prev, cleaned];
    });
    setEditingContact(null);
  };

  const handleAcceptRequestAndSyncDraft = (req: FriendRequest) => {
    onAcceptFriendRequest(req);
    const colorPick = getFirstUnusedContactColor();
    setDraftContacts((prev) => [
      ...prev,
      {
        id: `c-fr-sync-${Date.now()}`,
        name: req.name,
        relation: '',
        avatar: req.avatar,
        cardColor: colorPick.bg,
        textColor: colorPick.text,
        isUnknown: false,
        cropZoom: 1,
        cropX: 50,
        cropY: 35,
        sampleCaptions: [
          `Chào bác! Tôi là ${req.name} mới kết bạn Zalo với bác đây ạ!`,
        ],
      },
    ]);
  };

  const handleResetContactColors = () => {
    setDraftContacts((prev) =>
      prev.map((c, idx) => {
        const pick = CARD_COLOR_PALETTE[idx % CARD_COLOR_PALETTE.length];
        return {
          ...c,
          cardColor: pick.bg,
          textColor: pick.text,
        };
      })
    );
  };

  const handleStartNewTopic = () => {
    const colorPick = getFirstUnusedTopicColor();
    setEditingTopic({
      id: `t-cloud-${Date.now()}`,
      title: '',
      keywords: '',
      color: colorPick.bg,
      textColor: colorPick.text,
      icon: 'music',
    });
  };

  const handleSubmitTopic = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTopic || !editingTopic.title.trim()) return;
    const cleaned: YouTubeTopic = {
      ...editingTopic,
      title: editingTopic.title.trim(),
      keywords: editingTopic.keywords.trim() || editingTopic.title.trim(),
    };
    setDraftTopics((prev) => {
      const exists = prev.some((t) => t.id === cleaned.id);
      return exists
        ? prev.map((t) => (t.id === cleaned.id ? cleaned : t))
        : [...prev, cleaned];
    });
    setEditingTopic(null);
  };

  const handleResetTopicColors = () => {
    setDraftTopics((prev) =>
      prev.map((t, idx) => {
        const pick = CARD_COLOR_PALETTE[idx % CARD_COLOR_PALETTE.length];
        return {
          ...t,
          color: pick.bg,
          textColor: pick.text,
        };
      })
    );
  };

  const handlePushSync = () => {
    const safeName = draftName === '' ? DEFAULT_LAUNCHER_NAME : draftName;
    if (draftName === '') {
      setDraftName(DEFAULT_LAUNCHER_NAME);
    }
    onPushToTablet({
      sizeLevel: draftSize,
      deviceDisplayName: safeName,
      showUnknownContacts: draftShowUnknown,
      zaloColumns: draftZaloColumns,
      autoSaveFamilyPhotos: draftAutoSaveFamilyPhotos,
      contacts: draftContacts,
      youtubeTopics: draftTopics,
    });
    setPushedNotice(true);
    window.setTimeout(() => setPushedNotice(false), 3000);
  };

  const filteredLogs =
    logFilter === 'ALL'
      ? activityLogs
      : activityLogs.filter((entry) => entry.category === logFilter);

  const navItems: {
    id: CloudSection;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'chung', label: 'Chung', icon: Sliders },
    { id: 'zalo', label: 'Zalo', icon: Users },
    { id: 'youtube', label: 'Youtube', icon: Youtube },
    { id: 'launcher', label: 'Điều khiển Launcher', icon: MonitorSmartphone },
    { id: 'logs', label: `Nhật ký hoạt động (${activityLogs.length})`, icon: Activity },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label='CÀI ĐẶT TỪ XA "GIAO DIỆN CÁC CỤ"'
      className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
    >
      <div className="w-full max-w-5xl max-h-[92vh] bg-white rounded-2xl shadow-2xl border border-slate-300 flex flex-col overflow-hidden">
        {/* Simulated Browser Address Bar */}
        <div className="shrink-0 bg-slate-200 border-b border-slate-300 px-4 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" />
            <span className="w-3 h-3 rounded-full bg-amber-400 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
          </div>

          <div className="flex-1 max-w-xl bg-white border border-slate-300 rounded-lg px-3 py-1 text-xs font-mono-tabular text-slate-700 flex items-center gap-2 truncate">
            <Globe className="w-3.5 h-3.5 text-sky-600 shrink-0" />
            <span className="truncate">
              https://cloud.giaodiencaccu.vn/quan-ly-tu-xa/may-ong-noi
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
            <span>Đóng</span>
          </button>
        </div>

        {/* Portal Header */}
        <div className="shrink-0 bg-sky-900 text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold">
              CÀI ĐẶT TỪ XA &ldquo;GIAO DIỆN CÁC CỤ&rdquo;
            </h2>
            <p className="text-xs text-sky-200 mt-0.5">
              Chỉnh sửa cấu hình và cập nhật từ xa xuống máy tính bảng mà người cao tuổi không cần thao tác.
            </p>
          </div>

          <button
            type="button"
            onClick={handlePushSync}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm shadow-lg cursor-pointer shrink-0"
          >
            <CloudUpload className="w-5 h-5" />
            <span>Update máy các cụ</span>
          </button>
        </div>

        {pushedNotice && (
          <div className="shrink-0 bg-emerald-100 border-b border-emerald-300 px-5 py-2.5 text-emerald-950 text-sm font-bold flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
            <span>
              Đã đẩy cấu hình mới xuống máy tính bảng thành công!
            </span>
          </div>
        )}

        {/* Vertical Left Sidebar + Right Content Body */}
        <div className="flex-1 min-h-0 flex flex-col md:flex-row bg-slate-50 overflow-hidden">
          {/* Vertical Sidebar Navigation */}
          <aside className="shrink-0 md:w-60 bg-white border-b md:border-b-0 md:border-r border-slate-300 p-3 flex md:flex-col gap-1.5 overflow-x-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSection(item.id)}
                  className={`inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-extrabold transition-colors cursor-pointer whitespace-nowrap text-left ${
                    active
                      ? 'bg-sky-700 text-white shadow-sm'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </aside>

          {/* Main Section Content */}
          <div className="flex-1 overflow-y-auto p-5">
            {/* TAB CHUNG (Includes Name, Size Level, and PIN Management) */}
            {activeSection === 'chung' && (
              <div className="max-w-3xl flex flex-col gap-4">
                <section className="bg-white rounded-2xl border border-slate-300 p-4 shadow-sm">
                  <h3 className="text-sm font-extrabold text-slate-900 mb-3">
                    Tên hiển thị &amp; Kích thước nút bấm
                  </h3>

                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Tên thanh trên (gõ dấu cách nếu muốn ẩn):
                  </label>
                  <input
                    type="text"
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                    onBlur={handleNameBlur}
                    placeholder="Gõ dấu cách để ẩn tên trên thanh trạng thái..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-semibold mb-4"
                  />

                  <label className="block text-xs font-bold text-slate-600 mb-1.5">
                    Kích thước nút bấm &amp; chữ (Mức 1 – Mức 5):
                  </label>
                  <div className="grid grid-cols-5 gap-2">
                    {([1, 2, 3, 4, 5] as SizeLevel[]).map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setDraftSize(lvl)}
                        className={`py-2.5 rounded-xl border text-xs font-extrabold cursor-pointer ${
                          draftSize === lvl
                            ? 'bg-sky-700 text-white border-sky-900'
                            : 'bg-slate-100 text-slate-800 border-slate-300'
                        }`}
                      >
                        Mức {lvl}
                      </button>
                    ))}
                  </div>
                </section>

                {/* PIN Management (Does NOT display old PIN; requires typing new PIN twice) */}
                <section className="bg-white rounded-2xl border border-slate-300 p-4 shadow-sm">
                  <div className="flex items-center gap-2 mb-3">
                    <KeyRound className="w-5 h-5 text-sky-700" />
                    <h3 className="text-sm font-extrabold text-slate-900">
                      Đổi mã PIN vào Cài đặt
                    </h3>
                  </div>

                  <form
                    onSubmit={handlePinSave}
                    className="flex flex-wrap items-end gap-3"
                  >
                    <div className="flex-1 min-w-[160px]">
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Mã PIN mới (4 chữ số)
                      </label>
                      <input
                        type="password"
                        inputMode="numeric"
                        maxLength={4}
                        value={newPinInput}
                        onChange={(e) => {
                          setNewPinInput(e.target.value.replace(/\D/g, ''));
                          setPinNotice(null);
                        }}
                        placeholder="Nhập 4 số mới"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-mono-tabular font-bold"
                      />
                    </div>
                    <div className="flex-1 min-w-[160px]">
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Nhập lại mã PIN mới
                      </label>
                      <input
                        type="password"
                        inputMode="numeric"
                        maxLength={4}
                        value={confirmPinInput}
                        onChange={(e) => {
                          setConfirmPinInput(e.target.value.replace(/\D/g, ''));
                          setPinNotice(null);
                        }}
                        placeholder="Nhập lại 4 số mới"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-mono-tabular font-bold"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl bg-sky-700 hover:bg-sky-800 text-white font-bold text-sm cursor-pointer"
                    >
                      Lưu mã PIN
                    </button>
                  </form>

                  {pinNotice && (
                    <div
                      className={`mt-2.5 text-xs font-bold ${
                        pinNotice.type === 'ok' ? 'text-emerald-700' : 'text-rose-600'
                      }`}
                    >
                      {pinNotice.text}
                    </div>
                  )}
                </section>
              </div>
            )}

            {/* TAB ZALO — Full Feature Parity with Local Settings */}
            {activeSection === 'zalo' && (
              <div className="max-w-4xl flex flex-col gap-4">
                {/* Card 1: Unknown Contact Toggle, Auto-Save Family Photos & 2/3-Column Layout Selector */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white rounded-2xl border border-slate-300 p-4 flex flex-col gap-3 justify-center">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={draftShowUnknown}
                        onChange={(e) => setDraftShowUnknown(e.target.checked)}
                        className="w-5 h-5 accent-sky-700 cursor-pointer shrink-0"
                      />
                      <div>
                        <div className="text-sm font-extrabold text-slate-900">
                          Hiển thị contact lạ
                        </div>
                        <div className="text-xs text-slate-600">
                          Khi tắt, chỉ hiện danh sách người thân quen trên Zalo.
                        </div>
                      </div>
                    </label>

                    <label className="flex items-center gap-3 pt-2.5 border-t border-slate-200 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={draftAutoSaveFamilyPhotos}
                        onChange={(e) => setDraftAutoSaveFamilyPhotos(e.target.checked)}
                        className="w-5 h-5 accent-sky-700 cursor-pointer shrink-0"
                      />
                      <div>
                        <div className="text-sm font-extrabold text-slate-900">
                          Tự động lưu ảnh từ người thân
                        </div>
                        <div className="text-xs text-slate-600">
                          Tự động mở và lưu ảnh mới gửi tới qua Zalo từ các contact người thân.
                        </div>
                      </div>
                    </label>
                  </div>

                  <div className="bg-white rounded-2xl border border-slate-300 p-4 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-extrabold text-slate-900">
                        Bố cục danh sách liên hệ
                      </div>
                      <div className="text-xs text-slate-600">
                        Chọn hiển thị 2 hoặc 3 ô trên mỗi hàng
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setDraftZaloColumns(2)}
                        className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold border-2 cursor-pointer ${
                          draftZaloColumns === 2
                            ? 'bg-sky-700 text-white border-sky-800'
                            : 'bg-slate-50 text-slate-700 border-slate-300'
                        }`}
                      >
                        <Columns2 className="w-4 h-4" />
                        <span>2 cột</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setDraftZaloColumns(3)}
                        className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold border-2 cursor-pointer ${
                          draftZaloColumns === 3
                            ? 'bg-sky-700 text-white border-sky-800'
                            : 'bg-slate-50 text-slate-700 border-slate-300'
                        }`}
                      >
                        <Columns3 className="w-4 h-4" />
                        <span>3 cột</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Card 2: Reset Default Colors & Add New Contact */}
                <div className="bg-white rounded-2xl border border-slate-300 p-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-sm font-extrabold text-slate-900">
                    Quản lý danh bạ ({draftContacts.length} liên hệ)
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleResetContactColors}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs sm:text-sm cursor-pointer"
                    >
                      <Palette className="w-4 h-4" />
                      <span>Đặt lại màu mặc định</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleStartNewContact}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-700 hover:bg-sky-800 text-white font-bold text-xs sm:text-sm cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Thêm người liên hệ mới</span>
                    </button>
                  </div>
                </div>

                {/* Card 3: Friend Request Notification Cards (1-Column Full-Width, No Truncation) & Self-Accept Checkbox */}
                <div className="bg-white rounded-2xl border border-slate-300 p-4 flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="text-sm font-extrabold text-slate-900">
                      Lời mời kết bạn mới ({friendRequests.length})
                    </div>

                    <button
                      type="button"
                      onClick={onSimulateNewFriendRequest}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-sky-700 hover:bg-sky-800 text-white font-bold text-xs cursor-pointer"
                    >
                      <UserPlus className="w-4 h-4" />
                      <span>Giả lập lời mời kết bạn mới</span>
                    </button>
                  </div>

                  {friendRequests.length > 0 ? (
                    <div className="flex flex-col gap-3">
                      {friendRequests.map((req) => (
                        <div
                          key={req.id}
                          className="w-full rounded-2xl bg-sky-50 border border-sky-200 p-3.5 flex items-center justify-between gap-4"
                        >
                          <div className="flex items-center gap-3.5 min-w-0 flex-1">
                            <div className="w-16 h-16 rounded-xl overflow-hidden border-2 border-white shadow shrink-0 bg-sky-700">
                              <SafeImage
                                src={req.avatar}
                                alt={req.name}
                                fallbackBg="#0369A1"
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="text-sm sm:text-base font-extrabold text-slate-900 break-words whitespace-normal leading-snug">
                                {req.name}
                              </div>
                              <div className="text-xs text-slate-600 mt-0.5 break-words whitespace-normal">
                                {req.note}
                              </div>
                              <div className="text-[11px] font-semibold text-sky-800 mt-0.5">
                                {req.timeLabel}
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-col gap-1.5 shrink-0 min-w-[124px]">
                            <button
                              type="button"
                              onClick={() => handleAcceptRequestAndSyncDraft(req)}
                              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                            >
                              <Check className="w-3.5 h-3.5 shrink-0" />
                              <span>Chấp nhận</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onDeclineFriendRequest(req)}
                              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-600 hover:bg-slate-700 text-white text-xs font-bold cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5 shrink-0" />
                              <span>Từ chối</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-xs text-slate-500">
                      Hiện không có lời mời kết bạn nào đang chờ duyệt.
                    </div>
                  )}

                  <label className="flex items-center gap-2.5 pt-2 border-t border-slate-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={allowElderlyAcceptFriendRequest}
                      onChange={(e) => onToggleAllowElderlyFriendAccept(e.target.checked)}
                      className="w-5 h-5 accent-sky-700 cursor-pointer"
                    />
                    <span className="text-sm font-extrabold text-slate-900">
                      Cho phép cụ tự chấp nhận kết bạn
                    </span>
                  </label>
                </div>

                {/* Full Contact Editor Form */}
                {editingContact && (
                  <form
                    onSubmit={handleSubmitContact}
                    className="bg-white rounded-2xl border-2 border-sky-600 p-5 shadow-md flex flex-col gap-4"
                  >
                    <h3 className="text-base font-extrabold text-slate-900">
                      Chỉnh sửa / Thêm Contact Zalo
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Tên hiển thị
                        </label>
                        <input
                          type="text"
                          required
                          value={editingContact.name}
                          onChange={(e) =>
                            setEditingContact({
                              ...editingContact,
                              name: e.target.value,
                            })
                          }
                          placeholder="Ví dụ: Con trai Nguyễn Văn Hùng"
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-semibold"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Ghi chú contact
                        </label>
                        <input
                          type="text"
                          value={editingContact.relation}
                          onChange={(e) =>
                            setEditingContact({
                              ...editingContact,
                              relation: e.target.value,
                            })
                          }
                          placeholder="Để trống nếu không cần ghi chú..."
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-semibold"
                        />
                      </div>
                    </div>

                    {/* Avatar Upload + Crop Editor (up to 10x) & Button Color */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                      <div className="flex flex-col gap-3">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1.5">
                            Ảnh đại diện (1:1) &amp; Cắt khung hình
                          </label>
                          <div className="flex items-center gap-4">
                            <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-slate-400 shrink-0 bg-slate-200">
                              <SafeImage
                                src={editingContact.avatar}
                                alt={editingContact.name || 'Ảnh đại diện'}
                                fallbackBg={editingContact.cardColor}
                                cropZoom={editingContact.cropZoom ?? 1}
                                cropX={editingContact.cropX ?? 50}
                                cropY={editingContact.cropY ?? 35}
                                className="w-full h-full object-cover"
                              />
                            </div>

                            <div className="flex-1 flex flex-col gap-2">
                              <label className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-xs font-bold text-slate-800 cursor-pointer">
                                <Upload className="w-4 h-4" />
                                <span>Tải ảnh từ máy</span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={handleAvatarFileUpload}
                                  className="hidden"
                                />
                              </label>

                              <div className="text-[11px] font-bold text-slate-600">
                                Phóng to crop: {(editingContact.cropZoom ?? 1).toFixed(1)}x
                              </div>
                              <input
                                type="range"
                                min={1}
                                max={10}
                                step={0.1}
                                value={editingContact.cropZoom ?? 1}
                                onChange={(e) =>
                                  setEditingContact({
                                    ...editingContact,
                                    cropZoom: Number(e.target.value),
                                  })
                                }
                                className="w-full accent-sky-700 cursor-pointer"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[11px] font-bold text-slate-600 mb-1">
                              Vị trí ngang: {editingContact.cropX ?? 50}%
                            </label>
                            <input
                              type="range"
                              min={0}
                              max={100}
                              value={editingContact.cropX ?? 50}
                              onChange={(e) =>
                                setEditingContact({
                                  ...editingContact,
                                  cropX: Number(e.target.value),
                                })
                              }
                              className="w-full accent-sky-700 cursor-pointer"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-bold text-slate-600 mb-1">
                              Vị trí dọc: {editingContact.cropY ?? 35}%
                            </label>
                            <input
                              type="range"
                              min={0}
                              max={100}
                              value={editingContact.cropY ?? 35}
                              onChange={(e) =>
                                setEditingContact({
                                  ...editingContact,
                                  cropY: Number(e.target.value),
                                })
                              }
                              className="w-full accent-sky-700 cursor-pointer"
                            />
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Màu nút
                        </label>
                        <div className="flex flex-wrap gap-1.5">
                          {CARD_COLOR_PALETTE.map((c) => (
                            <button
                              key={c.bg}
                              type="button"
                              onClick={() =>
                                setEditingContact({
                                  ...editingContact,
                                  cardColor: c.bg,
                                  textColor: c.text,
                                })
                              }
                              title={c.name}
                              style={{ backgroundColor: c.bg }}
                              className={`w-8 h-8 rounded-lg border-2 cursor-pointer flex items-center justify-center ${
                                editingContact.cardColor === c.bg
                                  ? 'border-slate-900 ring-2 ring-amber-400 scale-110'
                                  : 'border-black/20'
                              }`}
                            >
                              {editingContact.cardColor === c.bg && (
                                <Check
                                  className="w-4 h-4"
                                  style={{ color: c.text }}
                                  strokeWidth={3}
                                />
                              )}
                            </button>
                          ))}
                        </div>
                        <label className="flex items-center gap-2 mt-3 text-xs font-bold text-slate-700 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={!editingContact.isUnknown}
                            onChange={(e) =>
                              setEditingContact({
                                ...editingContact,
                                isUnknown: !e.target.checked,
                              })
                            }
                            className="w-4 h-4 accent-sky-700"
                          />
                          <span>Đánh dấu là Người thân</span>
                        </label>
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200">
                      <button
                        type="button"
                        onClick={() => setEditingContact(null)}
                        className="px-4 py-2 rounded-xl bg-slate-200 text-slate-800 font-bold text-sm cursor-pointer"
                      >
                        Hủy
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 rounded-xl bg-sky-700 text-white font-bold text-sm cursor-pointer"
                      >
                        Lưu Contact
                      </button>
                    </div>
                  </form>
                )}

                {/* Contact List Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {draftContacts.map((c) => (
                    <div
                      key={c.id}
                      className="bg-white rounded-2xl border border-slate-300 p-3.5 flex items-center justify-between gap-3 shadow-sm"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          style={{ backgroundColor: c.cardColor }}
                          className="w-14 h-14 rounded-xl overflow-hidden border-2 border-slate-300 shrink-0"
                        >
                          <SafeImage
                            src={c.avatar}
                            alt={c.name}
                            fallbackBg={c.cardColor}
                            cropZoom={c.cropZoom}
                            cropX={c.cropX}
                            cropY={c.cropY}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="font-extrabold text-slate-900 truncate">
                            {c.name}
                          </div>
                          <div className="text-xs text-slate-600 truncate">
                            {c.relation ? `${c.relation} · ` : ''}
                            {c.isUnknown ? 'Contact lạ' : 'Người thân'}
                          </div>
                          <div className="flex items-center gap-1.5 mt-1 text-[11px] font-semibold text-slate-500">
                            <span
                              style={{ backgroundColor: c.cardColor }}
                              className="w-3.5 h-3.5 rounded-full inline-block border border-black/15"
                            />
                            <span>Màu nút</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => setEditingContact(c)}
                          className="p-2 rounded-xl bg-slate-100 hover:bg-blue-50 text-blue-700 cursor-pointer"
                          title="Sửa thông tin"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        {draftContacts.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              setDraftContacts((prev) =>
                                prev.filter((item) => item.id !== c.id)
                              )
                            }
                            className="p-2 rounded-xl bg-slate-100 hover:bg-rose-50 text-rose-600 cursor-pointer"
                            title="Xóa contact"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB YOUTUBE — Full Topic Management Parity with Local Settings */}
            {activeSection === 'youtube' && (
              <div className="max-w-4xl flex flex-col gap-4">
                {/* YouTube Premium Mechanism Note */}
                <div className="bg-amber-50 rounded-2xl border border-amber-300 p-4 flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-amber-200/70 text-amber-800 shrink-0 mt-0.5">
                    <Crown className="w-5 h-5" />
                  </div>
                  <div className="text-sm text-amber-950">
                    <div className="font-extrabold">
                      Cơ chế tài khoản YouTube Premium (Không quảng cáo)
                    </div>
                    <p className="text-xs sm:text-sm text-amber-900 mt-1 leading-relaxed">
                      Tài khoản <strong>YouTube Premium</strong> được đăng nhập sẵn từ{' '}
                      <strong>giao diện Home mặc định của máy</strong>. Khi dùng &ldquo;{DEFAULT_LAUNCHER_NAME}&rdquo;, trạng thái đăng nhập được giữ nguyên để xem video không quảng cáo.
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-300 p-4 flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-base font-extrabold text-slate-900">
                    Chủ đề Youtube ({draftTopics.length})
                  </h3>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleResetTopicColors}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs sm:text-sm cursor-pointer"
                    >
                      <Palette className="w-4 h-4" />
                      <span>Đặt lại màu mặc định</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleStartNewTopic}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs sm:text-sm cursor-pointer shrink-0"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Thêm chủ đề mới</span>
                    </button>
                  </div>
                </div>

                {editingTopic && (
                  <form
                    onSubmit={handleSubmitTopic}
                    className="bg-white rounded-2xl border-2 border-red-500 p-5 shadow-md flex flex-col gap-4"
                  >
                    <h4 className="text-base font-extrabold text-slate-900">
                      Chỉnh sửa / Thêm Chủ đề Youtube
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Tên nút hiển thị trên màn hình Ông
                        </label>
                        <input
                          type="text"
                          required
                          value={editingTopic.title}
                          onChange={(e) =>
                            setEditingTopic({ ...editingTopic, title: e.target.value })
                          }
                          placeholder="Ví dụ: Thể dục dưỡng sinh"
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-semibold"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Từ khóa tìm kiếm YouTube
                        </label>
                        <input
                          type="text"
                          value={editingTopic.keywords}
                          onChange={(e) =>
                            setEditingTopic({
                              ...editingTopic,
                              keywords: e.target.value,
                            })
                          }
                          placeholder="Ví dụ: bài tập dưỡng sinh người cao tuổi"
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-semibold"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Biểu tượng
                        </label>
                        <select
                          value={editingTopic.icon}
                          onChange={(e) =>
                            setEditingTopic({
                              ...editingTopic,
                              icon: e.target.value as TopicIconType,
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-semibold bg-white"
                        >
                          <option value="music">Âm nhạc / Cải lương</option>
                          <option value="radio">Đài / Nhạc xưa</option>
                          <option value="tv">Truyền hình / Thời sự</option>
                          <option value="book">Kể chuyện / Lịch sử</option>
                          <option value="heart">Gia đình</option>
                          <option value="film">Phim / Video tổng hợp</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Màu nút
                        </label>
                        <div className="flex flex-wrap gap-1.5">
                          {CARD_COLOR_PALETTE.map((c) => (
                            <button
                              key={c.bg}
                              type="button"
                              onClick={() =>
                                setEditingTopic({
                                  ...editingTopic,
                                  color: c.bg,
                                  textColor: c.text,
                                })
                              }
                              title={c.name}
                              style={{ backgroundColor: c.bg }}
                              className={`w-8 h-8 rounded-lg border-2 cursor-pointer flex items-center justify-center ${
                                editingTopic.color === c.bg
                                  ? 'border-slate-900 ring-2 ring-amber-400 scale-110'
                                  : 'border-black/20'
                              }`}
                            >
                              {editingTopic.color === c.bg && (
                                <Check
                                  className="w-4 h-4"
                                  style={{ color: c.text }}
                                  strokeWidth={3}
                                />
                              )}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200">
                      <button
                        type="button"
                        onClick={() => setEditingTopic(null)}
                        className="px-4 py-2 rounded-xl bg-slate-200 text-slate-800 font-bold text-sm cursor-pointer"
                      >
                        Hủy
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 rounded-xl bg-red-600 text-white font-bold text-sm cursor-pointer"
                      >
                        Lưu Chủ đề
                      </button>
                    </div>
                  </form>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {draftTopics.map((topic) => (
                    <div
                      key={topic.id}
                      className="bg-white rounded-2xl border border-slate-300 p-4 flex items-center justify-between gap-3 shadow-sm"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          style={{ backgroundColor: topic.color }}
                          className="w-10 h-10 rounded-xl shrink-0 border border-black/15"
                        />
                        <div className="min-w-0">
                          <div className="font-extrabold text-slate-900 truncate">
                            {topic.title}
                          </div>
                          <div className="text-xs text-slate-500 truncate">
                            {topic.keywords}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => setEditingTopic(topic)}
                          className="p-2 rounded-xl bg-slate-100 hover:bg-blue-50 text-blue-700 cursor-pointer"
                          title="Sửa chủ đề"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        {draftTopics.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              setDraftTopics((prev) =>
                                prev.filter((item) => item.id !== topic.id)
                              )
                            }
                            className="p-2 rounded-xl bg-slate-100 hover:bg-rose-50 text-rose-600 cursor-pointer"
                            title="Xóa chủ đề"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSection === 'launcher' && (
              <div className="max-w-2xl flex flex-col gap-4">
                <section className="bg-white rounded-2xl border border-slate-300 p-5 shadow-sm flex flex-col gap-4">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900">
                      Chuyển đổi giao diện trên máy tính bảng từ xa
                    </h3>
                    <p className="text-xs text-slate-600 mt-1">
                      Chuyển nhanh giữa Launcher mặc định của Android (để hỗ trợ cài app, đăng nhập YouTube Premium) và &ldquo;{DEFAULT_LAUNCHER_NAME}&rdquo;.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => onRemoteSwitchLauncher('home')}
                      className={`p-4 rounded-2xl border-2 text-left flex items-center gap-3 cursor-pointer transition-all ${
                        !isInStockHome
                          ? 'bg-emerald-50 border-emerald-600 text-emerald-950'
                          : 'bg-slate-50 border-slate-300 text-slate-800 hover:bg-slate-100'
                      }`}
                    >
                      <div className="p-2.5 rounded-xl bg-emerald-600 text-white shrink-0">
                        <ShieldCheck className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="font-extrabold text-sm">
                          {DEFAULT_LAUNCHER_NAME}
                        </div>
                        <div className="text-xs opacity-75">
                          {!isInStockHome ? 'Đang kích hoạt' : 'Bấm để bật ngay'}
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => onRemoteSwitchLauncher('stock-home')}
                      className={`p-4 rounded-2xl border-2 text-left flex items-center gap-3 cursor-pointer transition-all ${
                        isInStockHome
                          ? 'bg-sky-50 border-sky-600 text-sky-950'
                          : 'bg-slate-50 border-slate-300 text-slate-800 hover:bg-slate-100'
                      }`}
                    >
                      <div className="p-2.5 rounded-xl bg-slate-800 text-white shrink-0">
                        <Smartphone className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="font-extrabold text-sm">
                          Android Home mặc định
                        </div>
                        <div className="text-xs opacity-75">
                          {isInStockHome ? 'Đang kích hoạt' : 'Bấm để chuyển sang'}
                        </div>
                      </div>
                    </button>
                  </div>
                </section>

                <section className="bg-indigo-50 rounded-2xl border border-indigo-200 p-4">
                  <div className="flex items-center gap-2 text-indigo-950 font-extrabold text-sm">
                    <MonitorSmartphone className="w-5 h-5 text-indigo-700" />
                    <span>Điều khiển màn hình trực tiếp (AnyDesk / Remote Desktop)</span>
                  </div>
                  <p className="text-xs text-indigo-900 mt-1.5 leading-relaxed">
                    Mã máy hỗ trợ từ xa: <span className="font-mono-tabular font-bold">GC-970-482</span>.
                  </p>
                </section>
              </div>
            )}

            {/* REMOTE ACTIVITY LOG TAB */}
            {activeSection === 'logs' && (
              <div className="flex flex-col gap-3">
                <div className="bg-white rounded-2xl border border-slate-300 p-3.5 flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(
                      [
                        'ALL',
                        'LAUNCHER',
                        'ZALO',
                        'YOUTUBE',
                        'CAMERA',
                        'SETTINGS',
                        'CLOUD',
                        'DEVICE',
                      ] as const
                    ).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setLogFilter(cat)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                          logFilter === cat
                            ? 'bg-slate-900 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {cat === 'ALL' ? 'Tất cả' : cat}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={onClearLogs}
                    className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold border border-rose-200 cursor-pointer"
                  >
                    Xóa nhật ký
                  </button>
                </div>

                <div className="bg-white rounded-2xl border border-slate-300 overflow-hidden shadow-sm">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-100 border-b border-slate-300 text-xs font-extrabold text-slate-700">
                        <th className="py-2.5 px-3.5 w-44">Thời gian</th>
                        <th className="py-2.5 px-3.5 w-24">Phân hệ</th>
                        <th className="py-2.5 px-3.5">Chi tiết thao tác</th>
                        <th className="py-2.5 px-3.5 w-28 text-right">Thời gian giữ</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                      {filteredLogs.length === 0 ? (
                        <tr>
                          <td
                            colSpan={4}
                            className="py-8 text-center text-slate-500 font-medium"
                          >
                            Chưa có thao tác nào được ghi lại.
                          </td>
                        </tr>
                      ) : (
                        filteredLogs.map((entry) => (
                          <tr key={entry.id} className="hover:bg-slate-50">
                            <td className="py-2 px-3.5 font-mono-tabular text-xs font-semibold text-slate-600 whitespace-nowrap">
                              {entry.timestamp}
                            </td>
                            <td className="py-2 px-3.5 text-xs font-extrabold text-slate-800">
                              {entry.category}
                            </td>
                            <td className="py-2 px-3.5 font-medium text-slate-900">
                              {entry.detail}
                            </td>
                            <td className="py-2 px-3.5 text-right font-mono-tabular text-xs font-semibold text-slate-600">
                              {entry.holdDurationMs !== undefined &&
                              entry.holdDurationMs > 0
                                ? `${(entry.holdDurationMs / 1000).toFixed(2)}s`
                                : '—'}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
