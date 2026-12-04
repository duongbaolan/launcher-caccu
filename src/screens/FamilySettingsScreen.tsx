import React, { useState } from 'react';
import {
  Activity,
  ArrowLeft,
  Check,
  CheckCircle2,
  Cloud,
  Columns2,
  Columns3,
  Crown,
  Edit3,
  Globe,
  KeyRound,
  LogOut,
  Palette,
  Plus,
  RefreshCw,
  Sliders,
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
  SIZE_CONFIGS,
} from '../data/initialData';
import {
  ActivityCategory,
  ActivityLogEntry,
  Contact,
  FriendRequest,
  SizeLevel,
  TopicIconType,
  YouTubeTopic,
} from '../types';

type SettingsTab = 'ui' | 'contacts' | 'youtube' | 'logs';

interface FamilySettingsScreenProps {
  sizeLevel: SizeLevel;
  deviceDisplayName: string;
  lastSyncedAt: string;
  showUnknownContacts: boolean;
  zaloColumns: 2 | 3;
  allowElderlyAcceptFriendRequest: boolean;
  autoSaveFamilyPhotos: boolean;
  friendRequests: FriendRequest[];
  contacts: Contact[];
  youtubeTopics: YouTubeTopic[];
  activityLogs: ActivityLogEntry[];
  onChangeSizeLevel: (level: SizeLevel) => void;
  onChangeDeviceDisplayName: (name: string) => void;
  onChangePinCode: (newPin: string) => void;
  onTestPinModal: () => void;
  onSyncCloud: () => void;
  onOpenCloudSimulator: () => void;
  onExitToStockHome: () => void;
  onBackToElderlyHome: () => void;
  onToggleUnknownContacts: (value: boolean) => void;
  onChangeZaloColumns: (cols: 2 | 3) => void;
  onToggleAllowElderlyFriendAccept: (value: boolean) => void;
  onToggleAutoSaveFamilyPhotos: (value: boolean) => void;
  onSimulateNewFriendRequest: () => void;
  onAcceptFriendRequest: (req: FriendRequest) => void;
  onDeclineFriendRequest: (req: FriendRequest) => void;
  onSaveContact: (contact: Contact) => void;
  onDeleteContact: (id: string) => void;
  onResetContactColors: () => void;
  onSaveTopic: (topic: YouTubeTopic) => void;
  onDeleteTopic: (id: string) => void;
  onResetTopicColors: () => void;
  onClearLogs: () => void;
}

export const FamilySettingsScreen: React.FC<FamilySettingsScreenProps> = ({
  sizeLevel,
  deviceDisplayName,
  lastSyncedAt,
  showUnknownContacts,
  zaloColumns,
  allowElderlyAcceptFriendRequest,
  autoSaveFamilyPhotos,
  friendRequests,
  contacts,
  youtubeTopics,
  activityLogs,
  onChangeSizeLevel,
  onChangeDeviceDisplayName,
  onChangePinCode,
  onTestPinModal,
  onSyncCloud,
  onOpenCloudSimulator,
  onExitToStockHome,
  onBackToElderlyHome,
  onToggleUnknownContacts,
  onChangeZaloColumns,
  onToggleAllowElderlyFriendAccept,
  onToggleAutoSaveFamilyPhotos,
  onSimulateNewFriendRequest,
  onAcceptFriendRequest,
  onDeclineFriendRequest,
  onSaveContact,
  onDeleteContact,
  onResetContactColors,
  onSaveTopic,
  onDeleteTopic,
  onResetTopicColors,
  onClearLogs,
}) => {
  const [activeTab, setActiveTab] = useState<SettingsTab>('ui');
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  const [editingTopic, setEditingTopic] = useState<YouTubeTopic | null>(null);
  const [logFilter, setLogFilter] = useState<ActivityCategory | 'ALL'>('ALL');

  // PIN change local form (does not display old PIN; requires typing new PIN twice)
  const [newPinInput, setNewPinInput] = useState('');
  const [confirmPinInput, setConfirmPinInput] = useState('');
  const [pinNotice, setPinNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null
  );

  const currentMetrics = SIZE_CONFIGS[sizeLevel];

  const getFirstUnusedContactColor = () => {
    const used = new Set(contacts.map((c) => c.cardColor));
    const available = CARD_COLOR_PALETTE.find((p) => !used.has(p.bg));
    return (
      available || CARD_COLOR_PALETTE[contacts.length % CARD_COLOR_PALETTE.length]
    );
  };

  const getFirstUnusedTopicColor = () => {
    const used = new Set(youtubeTopics.map((t) => t.color));
    const available = CARD_COLOR_PALETTE.find((p) => !used.has(p.bg));
    return (
      available ||
      CARD_COLOR_PALETTE[youtubeTopics.length % CARD_COLOR_PALETTE.length]
    );
  };

  const handleLauncherNameBlur = () => {
    if (deviceDisplayName === '') {
      onChangeDeviceDisplayName(DEFAULT_LAUNCHER_NAME);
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
      text: 'Đã lưu mã PIN mới thành công. Bấm "Kiểm thử nhập PIN" để thử mở khóa.',
    });
  };

  const handleStartNewContact = () => {
    const colorPick = getFirstUnusedContactColor();
    setEditingContact({
      id: `c-${Date.now()}`,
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
    onSaveContact({
      ...editingContact,
      name: editingContact.name.trim(),
      relation: editingContact.relation.trim(),
    });
    setEditingContact(null);
  };

  const handleStartNewTopic = () => {
    const colorPick = getFirstUnusedTopicColor();
    setEditingTopic({
      id: `t-${Date.now()}`,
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
    onSaveTopic({
      ...editingTopic,
      title: editingTopic.title.trim(),
      keywords: editingTopic.keywords.trim() || editingTopic.title.trim(),
    });
    setEditingTopic(null);
  };

  const filteredLogs =
    logFilter === 'ALL'
      ? activityLogs
      : activityLogs.filter((entry) => entry.category === logFilter);

  return (
    <div className="flex-1 w-full h-full bg-slate-100 flex flex-col overflow-hidden">
      {/* Header */}
      <header className="shrink-0 bg-slate-900 text-white px-5 py-3.5 flex items-center justify-between gap-4 border-b border-slate-700">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBackToElderlyHome}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-sm cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Về màn hình của Ông</span>
          </button>
          <h1 className="text-lg font-extrabold tracking-tight">
            CÀI ĐẶT TẠI CHỖ
          </h1>
        </div>

        <div className="flex items-center gap-2 text-xs sm:text-sm text-emerald-300 font-semibold">
          <Cloud className="w-4 h-4" />
          <span>Đã đồng bộ cấu hình từ Cloud ({lastSyncedAt})</span>
        </div>
      </header>

      {/* 4 Tabs Navigation */}
      <nav className="shrink-0 bg-white border-b border-slate-300 px-5 pt-2 flex items-center gap-2 overflow-x-auto">
        {[
          { id: 'ui', label: '1. Chung', icon: Sliders },
          { id: 'contacts', label: '2. Zalo', icon: Users },
          { id: 'youtube', label: '3. Youtube', icon: Youtube },
          {
            id: 'logs',
            label: `4. Nhật ký hoạt động (${activityLogs.length})`,
            icon: Activity,
          },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as SettingsTab)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold border-b-4 transition-colors cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'border-blue-600 text-blue-700 bg-blue-50/60 rounded-t-xl'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Tab Body */}
      <div className="flex-1 overflow-y-auto p-5">
        {/* TAB 1: CHUNG */}
        {activeTab === 'ui' && (
          <div className="max-w-4xl mx-auto flex flex-col gap-5">
            {/* Custom Top Status Bar Display Name */}
            <section className="bg-white rounded-2xl border border-slate-300 p-5 shadow-sm">
              <h2 className="text-base font-extrabold text-slate-900">
                Tên hiển thị trên thanh trạng thái phía trên
              </h2>
              <p className="text-xs text-slate-600 mt-0.5 mb-3">
                Gõ dấu cách để bỏ trống tên hiển thị. Nếu xóa hết ký tự, hệ thống sẽ tự đặt lại mặc định &ldquo;{DEFAULT_LAUNCHER_NAME}&rdquo;.
              </p>
              <input
                type="text"
                value={deviceDisplayName}
                onChange={(e) => onChangeDeviceDisplayName(e.target.value)}
                onBlur={handleLauncherNameBlur}
                title="Gõ dấu cách để bỏ trống tên hiển thị"
                placeholder="Gõ dấu cách để bỏ trống tên hiển thị"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold text-slate-900"
              />
            </section>

            {/* 5-Level Size Selector */}
            <section className="bg-white rounded-2xl border border-slate-300 p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900">
                    Kích thước nút bấm &amp; chữ
                  </h2>
                  <p className="text-sm text-slate-600">
                    Thay đổi có hiệu lực ngay lập tức trên Home, Zalo, YouTube và Camera.
                  </p>
                </div>
                <span className="text-sm font-bold text-blue-700">
                  Đang chọn: {currentMetrics.label}
                </span>
              </div>

              <div className="grid grid-cols-5 gap-2.5">
                {([1, 2, 3, 4, 5] as SizeLevel[]).map((lvl) => {
                  const active = sizeLevel === lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => onChangeSizeLevel(lvl)}
                      className={`p-3 rounded-xl border-2 text-center transition-all cursor-pointer ${
                        active
                          ? 'border-blue-600 bg-blue-600 text-white shadow-md'
                          : 'border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-900'
                      }`}
                    >
                      <div className="text-base font-extrabold">Mức {lvl}</div>
                      <div
                        className={`text-xs mt-0.5 ${
                          active ? 'text-blue-100' : 'text-slate-500'
                        }`}
                      >
                        {lvl === 1
                          ? 'Vừa'
                          : lvl === 2
                          ? 'Lớn'
                          : lvl === 3
                          ? 'Rất lớn'
                          : lvl === 4
                          ? 'Siêu lớn'
                          : 'Cực đại'}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Change PIN: Does NOT show old PIN; requires typing new PIN twice */}
            <section className="bg-white rounded-2xl border border-slate-300 p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <div className="flex items-center gap-2">
                  <KeyRound className="w-5 h-5 text-blue-700" />
                  <h2 className="text-base font-extrabold text-slate-900">
                    Đổi mã PIN vào Cài đặt
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onTestPinModal}
                  className="px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs cursor-pointer"
                >
                  Kiểm thử nhập PIN
                </button>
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
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm cursor-pointer"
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

            {/* Cloud Sync & Exit Launcher */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <section className="bg-white rounded-2xl border border-slate-300 p-5 shadow-sm flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-emerald-700 font-extrabold">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Đã đồng bộ cấu hình từ Cloud</span>
                  </div>
                  <p className="text-sm text-slate-600 mt-1.5">
                    Lần đồng bộ cuối:{' '}
                    <span className="font-mono-tabular font-semibold">{lastSyncedAt}</span>.
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={onSyncCloud}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm cursor-pointer"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>Đồng bộ lại lên Cloud ngay</span>
                  </button>
                  <button
                    type="button"
                    onClick={onOpenCloudSimulator}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-800 hover:bg-sky-900 text-white font-bold text-sm cursor-pointer"
                  >
                    <Globe className="w-4 h-4" />
                    <span>Mở Cổng hỗ trợ từ xa (Cloud)</span>
                  </button>
                </div>
              </section>

              <section className="bg-white rounded-2xl border border-slate-300 p-5 shadow-sm flex flex-col justify-between gap-4">
                <div className="flex items-center gap-2 text-slate-900 font-extrabold">
                  <LogOut className="w-5 h-5 text-rose-600" />
                  <span>Hệ thống máy tính bảng</span>
                </div>
                <button
                  type="button"
                  onClick={onExitToStockHome}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Thoát &ldquo;Giao diện Các Cụ&rdquo;</span>
                </button>
              </section>
            </div>
          </div>
        )}

        {/* TAB 2: ZALO */}
        {activeTab === 'contacts' && (
          <div className="max-w-5xl mx-auto flex flex-col gap-4">
            {/* Separate Card 1: Unknown Contact Toggle & 2/3-Column Layout Selector */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl border border-slate-300 p-4 flex flex-col gap-3 justify-center">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showUnknownContacts}
                    onChange={(e) => onToggleUnknownContacts(e.target.checked)}
                    className="w-5 h-5 accent-blue-600 cursor-pointer shrink-0"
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
                    checked={autoSaveFamilyPhotos}
                    onChange={(e) => onToggleAutoSaveFamilyPhotos(e.target.checked)}
                    className="w-5 h-5 accent-blue-600 cursor-pointer shrink-0"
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
                    onClick={() => onChangeZaloColumns(2)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold border-2 cursor-pointer ${
                      zaloColumns === 2
                        ? 'bg-blue-600 text-white border-blue-700'
                        : 'bg-slate-50 text-slate-700 border-slate-300'
                    }`}
                  >
                    <Columns2 className="w-4 h-4" />
                    <span>2 cột</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeZaloColumns(3)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold border-2 cursor-pointer ${
                      zaloColumns === 3
                        ? 'bg-blue-600 text-white border-blue-700'
                        : 'bg-slate-50 text-slate-700 border-slate-300'
                    }`}
                  >
                    <Columns3 className="w-4 h-4" />
                    <span>3 cột</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Separate Card 2: Reset Default Colors & Add New Contact */}
            <div className="bg-white rounded-2xl border border-slate-300 p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="text-sm font-extrabold text-slate-900">
                Quản lý danh bạ ({contacts.length} liên hệ)
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={onResetContactColors}
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm cursor-pointer"
                >
                  <Palette className="w-4 h-4" />
                  <span>Đặt lại màu mặc định</span>
                </button>

                <button
                  type="button"
                  onClick={handleStartNewContact}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Thêm người liên hệ mới</span>
                </button>
              </div>
            </div>

            {/* Separate Card 3: Friend Request Notification Cards (Avatar + Name + Vertical Chấp nhận/Từ chối) & Checkbox directly below */}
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

                      {/* Stacked Vertically: Chấp nhận & Từ chối */}
                      <div className="flex flex-col gap-1.5 shrink-0 min-w-[124px]">
                        <button
                          type="button"
                          onClick={() => onAcceptFriendRequest(req)}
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

              {/* Checkbox placed right below the new friend request notification card(s) */}
              <label className="flex items-center gap-2.5 pt-2 border-t border-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={allowElderlyAcceptFriendRequest}
                  onChange={(e) => onToggleAllowElderlyFriendAccept(e.target.checked)}
                  className="w-5 h-5 accent-blue-600 cursor-pointer"
                />
                <span className="text-sm font-extrabold text-slate-900">
                  Cho phép cụ tự chấp nhận kết bạn
                </span>
              </label>
            </div>

            {editingContact && (
              <form
                onSubmit={handleSubmitContact}
                className="bg-white rounded-2xl border-2 border-blue-500 p-5 shadow-md flex flex-col gap-4"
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

                {/* Avatar Upload + Crop Editor & Button Color */}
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
                            className="w-full accent-blue-600 cursor-pointer"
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
                          className="w-full accent-blue-600 cursor-pointer"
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
                          className="w-full accent-blue-600 cursor-pointer"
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
                        className="w-4 h-4 accent-blue-600"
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
                    className="px-5 py-2 rounded-xl bg-blue-600 text-white font-bold text-sm cursor-pointer"
                  >
                    Lưu Contact
                  </button>
                </div>
              </form>
            )}

            {/* Contact List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {contacts.map((c) => (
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
                    {contacts.length > 1 && (
                      <button
                        type="button"
                        onClick={() => onDeleteContact(c.id)}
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

        {/* TAB 3: YOUTUBE */}
        {activeTab === 'youtube' && (
          <div className="max-w-4xl mx-auto flex flex-col gap-4">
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
              <h2 className="text-base font-extrabold text-slate-900">
                Chủ đề Youtube ({youtubeTopics.length})
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={onResetTopicColors}
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm cursor-pointer"
                >
                  <Palette className="w-4 h-4" />
                  <span>Đặt lại màu mặc định</span>
                </button>
                <button
                  type="button"
                  onClick={handleStartNewTopic}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm cursor-pointer shrink-0"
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
                <h3 className="text-base font-extrabold text-slate-900">
                  Chỉnh sửa / Thêm Chủ đề Youtube
                </h3>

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
                      Màu nút (20 màu đậm tối &amp; tươi sáng)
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
              {youtubeTopics.map((topic) => (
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
                    {youtubeTopics.length > 1 && (
                      <button
                        type="button"
                        onClick={() => onDeleteTopic(topic.id)}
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

        {/* TAB 4: NHẬT KÝ HOẠT ĐỘNG */}
        {activeTab === 'logs' && (
          <div className="max-w-5xl mx-auto flex flex-col gap-4">
            <div className="bg-white rounded-2xl border border-slate-300 p-4 flex flex-wrap items-center justify-between gap-3">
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
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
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
                    <th className="py-3 px-4 w-44">Thời gian</th>
                    <th className="py-3 px-4 w-28">Phân hệ</th>
                    <th className="py-3 px-4">Chi tiết thao tác</th>
                    <th className="py-3 px-4 w-32 text-right">Thời gian giữ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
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
                        <td className="py-2.5 px-4 font-mono-tabular text-xs font-semibold text-slate-600 whitespace-nowrap">
                          {entry.timestamp}
                        </td>
                        <td className="py-2.5 px-4 text-xs font-extrabold text-slate-800">
                          {entry.category}
                        </td>
                        <td className="py-2.5 px-4 font-medium text-slate-900">
                          {entry.detail}
                        </td>
                        <td className="py-2.5 px-4 text-right font-mono-tabular text-xs font-semibold text-slate-600">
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
  );
};
