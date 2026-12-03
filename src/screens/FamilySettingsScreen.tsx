import React, { useState } from 'react';
import {
  Activity,
  ArrowLeft,
  CheckCircle2,
  Cloud,
  Crown,
  Edit3,
  Eraser,
  Globe,
  LayoutGrid,
  LogOut,
  Palette,
  Plus,
  RefreshCw,
  Sliders,
  Trash2,
  Upload,
  Users,
  Youtube,
} from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import {
  ASSET_IMAGES,
  CARD_COLOR_PALETTE,
  SIZE_CONFIGS,
} from '../data/initialData';
import {
  ActivityCategory,
  ActivityLogEntry,
  Contact,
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
  contacts: Contact[];
  youtubeTopics: YouTubeTopic[];
  activityLogs: ActivityLogEntry[];
  onChangeSizeLevel: (level: SizeLevel) => void;
  onChangeDeviceDisplayName: (name: string) => void;
  onSyncCloud: () => void;
  onOpenCloudSimulator: () => void;
  onExitToStockHome: () => void;
  onBackToElderlyHome: () => void;
  onToggleUnknownContacts: (value: boolean) => void;
  onSaveContact: (contact: Contact) => void;
  onDeleteContact: (id: string) => void;
  onResetContactColors: () => void;
  onSaveTopic: (topic: YouTubeTopic) => void;
  onDeleteTopic: (id: string) => void;
  onClearLogs: () => void;
}

const PRESET_AVATARS = [
  { label: 'Con gái Lan', url: ASSET_IMAGES.daughterLan },
  { label: 'Con trai Minh', url: ASSET_IMAGES.sonMinh },
  { label: 'Cháu Bo', url: ASSET_IMAGES.grandsonBo },
  { label: 'Cháu Bống', url: ASSET_IMAGES.granddaughterBong },
  { label: 'Không ảnh', url: '' },
];

export const FamilySettingsScreen: React.FC<FamilySettingsScreenProps> = ({
  sizeLevel,
  deviceDisplayName,
  lastSyncedAt,
  showUnknownContacts,
  contacts,
  youtubeTopics,
  activityLogs,
  onChangeSizeLevel,
  onChangeDeviceDisplayName,
  onSyncCloud,
  onOpenCloudSimulator,
  onExitToStockHome,
  onBackToElderlyHome,
  onToggleUnknownContacts,
  onSaveContact,
  onDeleteContact,
  onResetContactColors,
  onSaveTopic,
  onDeleteTopic,
  onClearLogs,
}) => {
  const [activeTab, setActiveTab] = useState<SettingsTab>('ui');
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  const [editingTopic, setEditingTopic] = useState<YouTubeTopic | null>(null);
  const [logFilter, setLogFilter] = useState<ActivityCategory | 'ALL'>('ALL');

  const currentMetrics = SIZE_CONFIGS[sizeLevel];

  const getFirstUnusedPaletteColor = () => {
    const used = new Set(contacts.map((c) => c.cardColor));
    const available = CARD_COLOR_PALETTE.find((p) => !used.has(p.bg));
    return available || CARD_COLOR_PALETTE[contacts.length % CARD_COLOR_PALETTE.length];
  };

  const handleStartNewContact = () => {
    const colorPick = getFirstUnusedPaletteColor();
    setEditingContact({
      id: `c-${Date.now()}`,
      name: '',
      relation: 'Người thân',
      avatar: ASSET_IMAGES.daughterLan,
      cardColor: colorPick.bg,
      textColor: colorPick.text,
      isUnknown: false,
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
        setEditingContact({ ...editingContact, avatar: reader.result });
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
      relation: editingContact.relation.trim() || 'Gia đình',
    });
    setEditingContact(null);
  };

  const handleStartNewTopic = () => {
    setEditingTopic({
      id: `t-${Date.now()}`,
      title: '',
      keywords: '',
      color: CARD_COLOR_PALETTE[1].bg,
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
            Cài Đặt Của Con Cháu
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
          { id: 'ui', label: '1. Giao diện & Cloud', icon: Sliders },
          { id: 'contacts', label: '2. Quản lý Contact Zalo', icon: Users },
          { id: 'youtube', label: '3. Chủ đề YouTube', icon: Youtube },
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
        {/* TAB 1: UI SIZE LEVELS (1-5), CUSTOM DEVICE NAME & CLOUD SYNC */}
        {activeTab === 'ui' && (
          <div className="max-w-4xl mx-auto flex flex-col gap-5">
            {/* Custom Top Status Bar Display Name */}
            <section className="bg-white rounded-2xl border border-slate-300 p-5 shadow-sm">
              <h2 className="text-base font-extrabold text-slate-900">
                Tên hiển thị trên thanh trạng thái phía trên
              </h2>
              <p className="text-xs text-slate-600 mt-0.5 mb-3">
                Có thể đổi sang tên bất kỳ (ví dụ: &ldquo;Máy của Ông Nội&rdquo;) hoặc xóa trống hoàn toàn để ẩn tên trên thanh trên.
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <input
                  type="text"
                  value={deviceDisplayName}
                  onChange={(e) => onChangeDeviceDisplayName(e.target.value)}
                  placeholder="Để trống nếu muốn ẩn tên trên thanh trạng thái..."
                  className="flex-1 min-w-[240px] px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold text-slate-900"
                />
                <button
                  type="button"
                  onClick={() => onChangeDeviceDisplayName('')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold cursor-pointer"
                >
                  <Eraser className="w-4 h-4" />
                  <span>Xóa trống (ẩn tên)</span>
                </button>
                <button
                  type="button"
                  onClick={() => onChangeDeviceDisplayName('An Tâm Tablet 9.7"')}
                  className="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 text-xs font-bold cursor-pointer"
                >
                  Khôi phục mặc định
                </button>
              </div>
            </section>

            {/* 5-Level Size Selector */}
            <section className="bg-white rounded-2xl border border-slate-300 p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900">
                    Kích thước nút bấm, icon &amp; chữ toàn ứng dụng (5 mức độ)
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

              {/* Instant Live Preview */}
              <div className="mt-5 p-4 rounded-2xl bg-slate-100 border border-slate-300 flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-bold text-slate-500 mb-1">
                    Xem trước kích thước thực tế ({currentMetrics.description}):
                  </div>
                  <div
                    style={{ fontSize: `${currentMetrics.headingPx}px` }}
                    className="font-extrabold text-slate-950 leading-tight"
                  >
                    Cỡ tiêu đề mẫu: Chúc Ông mạnh khỏe
                  </div>
                </div>
                <div
                  style={{
                    minHeight: `${currentMetrics.navButtonHeightPx}px`,
                    fontSize: `${currentMetrics.buttonTextPx}px`,
                  }}
                  className="px-5 py-2 rounded-2xl bg-emerald-700 text-white font-extrabold flex items-center gap-2 shrink-0 shadow"
                >
                  <LayoutGrid
                    style={{
                      width: currentMetrics.buttonIconPx,
                      height: currentMetrics.buttonIconPx,
                    }}
                  />
                  <span>Nút mẫu</span>
                </div>
              </div>
            </section>

            {/* Cloud Sync, Cloud Web Portal Simulator & System Launcher Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <section className="bg-white rounded-2xl border border-slate-300 p-5 shadow-sm flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-emerald-700 font-extrabold">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Đã đồng bộ cấu hình từ Cloud</span>
                  </div>
                  <p className="text-sm text-slate-600 mt-1.5">
                    Cài đặt danh bạ, cỡ chữ và chủ đề YouTube được sao lưu và tự động nhận đẩy xuống từ Website Cloud. Lần đồng bộ cuối:{' '}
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
                    <span>Mở Website Cấu hình từ xa (Cloud)</span>
                  </button>
                </div>
              </section>

              <section className="bg-white rounded-2xl border border-slate-300 p-5 shadow-sm flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-slate-900 font-extrabold">
                    <LogOut className="w-5 h-5 text-rose-600" />
                    <span>Thoát Launcher dành cho người cao tuổi</span>
                  </div>
                  <p className="text-sm text-slate-600 mt-1.5">
                    Giả lập thoát khỏi An Tâm Launcher để quay về giao diện Home Android gốc của máy tính bảng khi con cháu cần đăng nhập YouTube Premium hoặc sửa máy.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onExitToStockHome}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Thoát về Home gốc của máy</span>
                </button>
              </section>
            </div>
          </div>
        )}

        {/* TAB 2: MANAGE ZALO CONTACTS */}
        {activeTab === 'contacts' && (
          <div className="max-w-5xl mx-auto flex flex-col gap-4">
            <div className="bg-white rounded-2xl border border-slate-300 p-4 flex flex-wrap items-center justify-between gap-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showUnknownContacts}
                  onChange={(e) => onToggleUnknownContacts(e.target.checked)}
                  className="w-5 h-5 accent-blue-600 cursor-pointer"
                />
                <div>
                  <div className="text-sm font-extrabold text-slate-900">
                    Hiển thị contact lạ / số ngoài gia đình trong Zalo
                  </div>
                  <div className="text-xs text-slate-600">
                    Khi tắt, Ông chỉ nhìn thấy thẻ của con cháu trong gia đình để tránh gọi nhầm số lạ.
                  </div>
                </div>
              </label>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={onResetContactColors}
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm cursor-pointer"
                  title="Tự động gán lại màu nền thẻ không trùng nhau cho toàn bộ danh bạ"
                >
                  <Palette className="w-4 h-4" />
                  <span>Đặt lại màu contact</span>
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
                      Tên hiển thị cho Ông đọc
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
                      Ghi chú quản lý (cho Con Cháu)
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
                      placeholder="Ví dụ: Con trai út · Đà Nẵng"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-semibold"
                    />
                  </div>
                </div>

                {/* Avatar Customization */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Chọn ảnh đại diện mẫu hoặc tải ảnh lên
                    </label>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {PRESET_AVATARS.map((preset) => (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() =>
                            setEditingContact({
                              ...editingContact,
                              avatar: preset.url,
                            })
                          }
                          className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                            editingContact.avatar === preset.url
                              ? 'border-blue-600 bg-blue-50 text-blue-800'
                              : 'border-slate-300 bg-slate-50 text-slate-700'
                          }`}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                    <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-xs font-bold text-slate-800 cursor-pointer">
                      <Upload className="w-4 h-4" />
                      <span>Tải ảnh từ máy</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleAvatarFileUpload}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Màu nền thẻ (tự động tránh trùng, hoặc tùy chỉnh thủ công)
                    </label>
                    <div className="flex flex-wrap gap-2">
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
                          className={`w-9 h-9 rounded-xl border-2 cursor-pointer ${
                            editingContact.cardColor === c.bg
                              ? 'border-amber-300 ring-2 ring-slate-900 scale-110'
                              : 'border-black/20'
                          }`}
                        />
                      ))}
                    </div>
                    <label className="flex items-center gap-2 mt-3 text-xs font-bold text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(editingContact.isUnknown)}
                        onChange={(e) =>
                          setEditingContact({
                            ...editingContact,
                            isUnknown: e.target.checked,
                          })
                        }
                        className="w-4 h-4 accent-blue-600"
                      />
                      <span>Đánh dấu là Contact lạ (ngoài gia đình)</span>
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
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="font-extrabold text-slate-900 truncate">
                        {c.name}
                      </div>
                      <div className="text-xs text-slate-600 truncate">
                        {c.relation} · {c.isUnknown ? 'Contact lạ' : 'Gia đình'}
                      </div>
                      <div className="flex items-center gap-1.5 mt-1 text-[11px] font-semibold text-slate-500">
                        <span
                          style={{ backgroundColor: c.cardColor }}
                          className="w-3.5 h-3.5 rounded-full inline-block border border-black/15"
                        />
                        <span>Màu nền thẻ</span>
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

        {/* TAB 3: MANAGE YOUTUBE TOPICS + PREMIUM LOGIN MECHANISM NOTE */}
        {activeTab === 'youtube' && (
          <div className="max-w-4xl mx-auto flex flex-col gap-4">
            {/* Explicit Note on YouTube Premium Account Mechanism */}
            <div className="bg-amber-50 rounded-2xl border border-amber-300 p-4 flex items-start gap-3">
              <div className="p-2 rounded-xl bg-amber-200/70 text-amber-800 shrink-0 mt-0.5">
                <Crown className="w-5 h-5" />
              </div>
              <div className="text-sm text-amber-950">
                <div className="font-extrabold">
                  Cơ chế tài khoản YouTube Premium (Không quảng cáo)
                </div>
                <p className="text-xs sm:text-sm text-amber-900 mt-1 leading-relaxed">
                  Tài khoản <strong>YouTube Premium</strong> được con cháu đăng nhập sẵn từ{' '}
                  <strong>giao diện Home mặc định của máy (Android gốc)</strong>. Khi chuyển sang giao diện An Tâm Launcher này, ứng dụng tự động giữ nguyên trạng thái đã đăng nhập (hiển thị avatar tài khoản ở góc trên YouTube) để Ông xem video liền mạch không bị quảng cáo làm phiền.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-300 p-4 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-extrabold text-slate-900">
                  Các nút chủ đề ghim sẵn trên YouTube của Ông
                </h2>
                <p className="text-xs text-slate-600">
                  Thêm hoặc sửa từ khóa để Ông chỉ cần bấm 1 nút là xem đúng chương trình yêu thích.
                </p>
              </div>
              <button
                type="button"
                onClick={handleStartNewTopic}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm cursor-pointer shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Thêm chủ đề mới</span>
              </button>
            </div>

            {editingTopic && (
              <form
                onSubmit={handleSubmitTopic}
                className="bg-white rounded-2xl border-2 border-red-500 p-5 shadow-md flex flex-col gap-4"
              >
                <h3 className="text-base font-extrabold text-slate-900">
                  Chỉnh sửa / Thêm Chủ đề YouTube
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
                      Màu nút bấm
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {CARD_COLOR_PALETTE.map((c) => (
                        <button
                          key={c.bg}
                          type="button"
                          onClick={() =>
                            setEditingTopic({ ...editingTopic, color: c.bg })
                          }
                          style={{ backgroundColor: c.bg }}
                          className={`w-9 h-9 rounded-xl border-2 cursor-pointer ${
                            editingTopic.color === c.bg
                              ? 'border-amber-300 ring-2 ring-slate-900 scale-110'
                              : 'border-black/20'
                          }`}
                        />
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
                      className="w-10 h-10 rounded-xl shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="font-extrabold text-slate-900 truncate">
                        {topic.title}
                      </div>
                      <div className="text-xs text-slate-500 truncate">
                        Từ khóa: {topic.keywords}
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

        {/* TAB 4: REAL-TIME ACTIVITY LOG */}
        {activeTab === 'logs' && (
          <div className="max-w-5xl mx-auto flex flex-col gap-4">
            <div className="bg-white rounded-2xl border border-slate-300 p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {(['ALL', 'LAUNCHER', 'ZALO', 'YOUTUBE', 'CAMERA', 'SETTINGS', 'CLOUD', 'DEVICE'] as const).map(
                  (cat) => (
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
                  )
                )}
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
                    <th className="py-3 px-4 w-28">Thời gian</th>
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
                        <td className="py-2.5 px-4 font-mono-tabular text-xs font-semibold text-slate-600">
                          {entry.timestamp}
                        </td>
                        <td className="py-2.5 px-4 text-xs font-extrabold text-slate-800">
                          {entry.category}
                        </td>
                        <td className="py-2.5 px-4 font-medium text-slate-900">
                          {entry.detail}
                        </td>
                        <td className="py-2.5 px-4 text-right font-mono-tabular text-xs font-semibold text-slate-600">
                          {entry.holdDurationMs !== undefined && entry.holdDurationMs > 0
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
