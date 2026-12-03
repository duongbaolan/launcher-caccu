import React, { useState } from 'react';
import {
  CheckCircle2,
  CloudUpload,
  Globe,
  MonitorSmartphone,
  Palette,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { ASSET_IMAGES, CARD_COLOR_PALETTE } from '../data/initialData';
import { Contact, SizeLevel, YouTubeTopic } from '../types';

interface CloudPortalModalProps {
  currentSizeLevel: SizeLevel;
  currentDisplayName: string;
  currentShowUnknown: boolean;
  currentContacts: Contact[];
  currentTopics: YouTubeTopic[];
  onPushToTablet: (payload: {
    sizeLevel: SizeLevel;
    deviceDisplayName: string;
    showUnknownContacts: boolean;
    contacts: Contact[];
    youtubeTopics: YouTubeTopic[];
  }) => void;
  onClose: () => void;
}

export const CloudPortalModal: React.FC<CloudPortalModalProps> = ({
  currentSizeLevel,
  currentDisplayName,
  currentShowUnknown,
  currentContacts,
  currentTopics,
  onPushToTablet,
  onClose,
}) => {
  const [draftSize, setDraftSize] = useState<SizeLevel>(currentSizeLevel);
  const [draftName, setDraftName] = useState<string>(currentDisplayName);
  const [draftShowUnknown, setDraftShowUnknown] =
    useState<boolean>(currentShowUnknown);
  const [draftContacts, setDraftContacts] =
    useState<Contact[]>(currentContacts);
  const [draftTopics, setDraftTopics] =
    useState<YouTubeTopic[]>(currentTopics);

  const [newContactName, setNewContactName] = useState('');
  const [newTopicTitle, setNewTopicTitle] = useState('');
  const [pushedNotice, setPushedNotice] = useState(false);

  const handleAddQuickContact = () => {
    const trimmed = newContactName.trim();
    if (!trimmed) return;
    const used = new Set(draftContacts.map((c) => c.cardColor));
    const colorPick =
      CARD_COLOR_PALETTE.find((p) => !used.has(p.bg)) ||
      CARD_COLOR_PALETTE[draftContacts.length % CARD_COLOR_PALETTE.length];

    setDraftContacts((prev) => [
      ...prev,
      {
        id: `c-cloud-${Date.now()}`,
        name: trimmed,
        relation: 'Thêm từ Cloud',
        avatar: ASSET_IMAGES.grandsonBo,
        cardColor: colorPick.bg,
        textColor: colorPick.text,
        isUnknown: false,
        sampleCaptions: [
          `Ông ơi, ${trimmed} gọi hỏi thăm Ông từ xa đây ạ!`,
        ],
      },
    ]);
    setNewContactName('');
  };

  const handleResetColors = () => {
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

  const handleAddQuickTopic = () => {
    const trimmed = newTopicTitle.trim();
    if (!trimmed) return;
    const pick = CARD_COLOR_PALETTE[draftTopics.length % CARD_COLOR_PALETTE.length];
    setDraftTopics((prev) => [
      ...prev,
      {
        id: `t-cloud-${Date.now()}`,
        title: trimmed,
        keywords: trimmed.toLowerCase(),
        color: pick.bg,
        icon: 'tv',
      },
    ]);
    setNewTopicTitle('');
  };

  const handlePushSync = () => {
    onPushToTablet({
      sizeLevel: draftSize,
      deviceDisplayName: draftName,
      showUnknownContacts: draftShowUnknown,
      contacts: draftContacts,
      youtubeTopics: draftTopics,
    });
    setPushedNotice(true);
    window.setTimeout(() => setPushedNotice(false), 3000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Giả lập Website Cấu hình từ xa trên Cloud"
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
              https://cloud.antamlauncher.vn/quan-ly-tu-xa/may-ong-noi
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
            <span>Đóng Web Cloud</span>
          </button>
        </div>

        {/* Portal Header */}
        <div className="shrink-0 bg-sky-900 text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold">
              Cổng Quản Lý Từ Xa Trên Cloud (Dành cho Con Cháu)
            </h2>
            <p className="text-xs text-sky-200 mt-0.5">
              Chỉnh sửa cấu hình từ máy tính/điện thoại cá nhân và đẩy đồng bộ tự động xuống máy tính bảng của Ông mà Ông không cần chạm tay.
            </p>
          </div>

          <button
            type="button"
            onClick={handlePushSync}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm shadow-lg cursor-pointer shrink-0"
          >
            <CloudUpload className="w-5 h-5" />
            <span>Đẩy đồng bộ xuống máy của Ông</span>
          </button>
        </div>

        {pushedNotice && (
          <div className="shrink-0 bg-emerald-100 border-b border-emerald-300 px-5 py-2.5 text-emerald-950 text-sm font-bold flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
            <span>
              Đã đẩy cấu hình mới từ Cloud xuống máy tính bảng thành công! Bạn có thể đóng cửa sổ này để kiểm tra ngay trên màn hình của Ông.
            </span>
          </div>
        )}

        {/* Portal Content Grid */}
        <div className="flex-1 overflow-y-auto p-5 grid grid-cols-1 md:grid-cols-2 gap-5 bg-slate-50">
          {/* Left Column: Display Name, Font Size, Remote Desktop Note */}
          <div className="flex flex-col gap-4">
            <section className="bg-white rounded-2xl border border-slate-300 p-4 shadow-sm">
              <h3 className="text-sm font-extrabold text-slate-900 mb-2">
                1. Tên hiển thị trên thanh trên &amp; Cỡ chữ
              </h3>

              <label className="block text-xs font-bold text-slate-600 mb-1">
                Tên thanh trên (để trống để ẩn hoàn toàn):
              </label>
              <div className="flex items-center gap-2 mb-3">
                <input
                  type="text"
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  placeholder="Để trống để không hiển thị tên..."
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-sm font-semibold"
                />
                <button
                  type="button"
                  onClick={() => setDraftName('')}
                  className="px-3 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-xs font-bold text-slate-800 cursor-pointer"
                >
                  Xóa trống
                </button>
              </div>

              <label className="block text-xs font-bold text-slate-600 mb-1.5">
                Mức kích thước giao diện (Mức 1 – Mức 5):
              </label>
              <div className="grid grid-cols-5 gap-2">
                {([1, 2, 3, 4, 5] as SizeLevel[]).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setDraftSize(lvl)}
                    className={`py-2 rounded-xl border text-xs font-extrabold cursor-pointer ${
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

            <section className="bg-white rounded-2xl border border-slate-300 p-4 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-extrabold text-slate-900">
                  2. Chủ đề YouTube ghim sẵn ({draftTopics.length})
                </h3>
              </div>

              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={newTopicTitle}
                  onChange={(e) => setNewTopicTitle(e.target.value)}
                  placeholder="Thêm chủ đề mới từ xa (vd: Kinh Phật, Chèo cổ)..."
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-sm font-semibold"
                />
                <button
                  type="button"
                  onClick={handleAddQuickTopic}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-red-600 text-white text-xs font-bold cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Thêm</span>
                </button>
              </div>

              <div className="flex flex-col gap-1.5 max-h-40 overflow-y-auto">
                {draftTopics.map((t) => (
                  <div
                    key={t.id}
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        style={{ backgroundColor: t.color }}
                        className="w-3.5 h-3.5 rounded-full shrink-0"
                      />
                      <span className="font-bold text-slate-900 truncate">
                        {t.title}
                      </span>
                    </div>
                    {draftTopics.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setDraftTopics((prev) =>
                            prev.filter((item) => item.id !== t.id)
                          )
                        }
                        className="text-rose-600 hover:text-rose-800 p-1 cursor-pointer"
                        title="Xóa chủ đề"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Remote Desktop / AnyDesk Note */}
            <section className="bg-indigo-50 rounded-2xl border border-indigo-200 p-4">
              <div className="flex items-center gap-2 text-indigo-950 font-extrabold text-sm">
                <MonitorSmartphone className="w-5 h-5 text-indigo-700" />
                <span>Hỗ trợ điều khiển màn hình từ xa (AnyDesk / Remote Desktop)</span>
              </div>
              <p className="text-xs text-indigo-900 mt-1.5 leading-relaxed">
                Ngoài việc đẩy cấu hình qua Cloud ở trên, khi cần mở trực tiếp Cài đặt trên máy tính bảng của Ông để xử lý sự cố (như kiểm tra Wi-Fi, đăng nhập lại YouTube Premium hay xem pin), con cháu có thể kết nối qua phần mềm điều khiển từ xa <strong>AnyDesk / Remote Desktop</strong> (Mã máy mẫu: <span className="font-mono-tabular font-bold">AN-TAM-970-482</span>).
              </p>
            </section>
          </div>

          {/* Right Column: Remote Zalo Contacts Management */}
          <div className="flex flex-col gap-4">
            <section className="bg-white rounded-2xl border border-slate-300 p-4 shadow-sm flex-1 flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h3 className="text-sm font-extrabold text-slate-900">
                  3. Quản lý Danh bạ Zalo từ xa ({draftContacts.length})
                </h3>
                <button
                  type="button"
                  onClick={handleResetColors}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-amber-600 text-white text-xs font-bold cursor-pointer"
                >
                  <Palette className="w-3.5 h-3.5" />
                  <span>Đặt lại màu không trùng</span>
                </button>
              </div>

              <label className="flex items-center gap-2.5 mb-3 text-xs font-bold text-slate-800 cursor-pointer bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                <input
                  type="checkbox"
                  checked={draftShowUnknown}
                  onChange={(e) => setDraftShowUnknown(e.target.checked)}
                  className="w-4 h-4 accent-sky-700"
                />
                <span>Cho phép hiển thị contact lạ trên Zalo của Ông</span>
              </label>

              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={newContactName}
                  onChange={(e) => setNewContactName(e.target.value)}
                  placeholder="Nhập tên người thân muốn thêm từ xa..."
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-sm font-semibold"
                />
                <button
                  type="button"
                  onClick={handleAddQuickContact}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Thêm</span>
                </button>
              </div>

              <div className="flex flex-col gap-2 overflow-y-auto max-h-72">
                {draftContacts.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200"
                  >
                    <div className="flex items-center gap-2.5 min-w-0 flex-1">
                      <span
                        style={{ backgroundColor: c.cardColor }}
                        className="w-5 h-5 rounded-md shrink-0 border border-black/20"
                      />
                      <input
                        type="text"
                        value={c.name}
                        onChange={(e) =>
                          setDraftContacts((prev) =>
                            prev.map((item) =>
                              item.id === c.id
                                ? { ...item, name: e.target.value }
                                : item
                            )
                          )
                        }
                        className="flex-1 min-w-0 px-2 py-1 rounded-lg border border-slate-300 bg-white text-sm font-bold text-slate-900"
                      />
                    </div>
                    <span className="text-[11px] font-semibold text-slate-500 shrink-0">
                      {c.isUnknown ? 'Lạ' : 'Gia đình'}
                    </span>
                    {draftContacts.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setDraftContacts((prev) =>
                            prev.filter((item) => item.id !== c.id)
                          )
                        }
                        className="text-rose-600 hover:text-rose-800 p-1 cursor-pointer"
                        title="Xóa contact"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
