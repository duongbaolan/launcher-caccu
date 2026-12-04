import React from 'react';
import { Chrome, Folder, Home, Settings, ShieldCheck } from 'lucide-react';

interface StockHomeScreenProps {
  onReturnToElderlyLauncher: () => void;
}

export const StockHomeScreen: React.FC<StockHomeScreenProps> = ({
  onReturnToElderlyLauncher,
}) => {
  return (
    <div className="flex-1 w-full h-full bg-gradient-to-br from-slate-800 via-sky-950 to-slate-950 text-white flex flex-col justify-between p-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs font-semibold text-sky-300">
            Giao diện Android mặc định của máy (Giả lập)
          </div>
          <h1 className="text-2xl font-bold mt-0.5">
            Màn hình chính mặc định của máy tính bảng
          </h1>
        </div>

        <button
          type="button"
          onClick={onReturnToElderlyLauncher}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg cursor-pointer"
        >
          <Home className="w-4 h-4" />
          <span>MỞ GIAO DIỆN CÁC CỤ</span>
        </button>
      </div>

      {/* Simulated Stock Android App Icons */}
      <div className="grid grid-cols-4 gap-6 max-w-2xl mx-auto my-auto">
        <button
          type="button"
          onClick={onReturnToElderlyLauncher}
          className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 transition-colors cursor-pointer"
        >
          <div className="w-16 h-16 rounded-2xl bg-orange-500 flex items-center justify-center shadow-lg">
            <ShieldCheck className="w-9 h-9 text-white" />
          </div>
          <span className="text-sm font-bold text-center">Giao diện Các cụ</span>
        </button>

        <div className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white/5 opacity-70">
          <div className="w-16 h-16 rounded-2xl bg-slate-600 flex items-center justify-center">
            <Settings className="w-8 h-8 text-white" />
          </div>
          <span className="text-sm font-medium text-center">Cài đặt Android</span>
        </div>

        <div className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white/5 opacity-70">
          <div className="w-16 h-16 rounded-2xl bg-sky-600 flex items-center justify-center">
            <Chrome className="w-8 h-8 text-white" />
          </div>
          <span className="text-sm font-medium text-center">Trình duyệt</span>
        </div>

        <div className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white/5 opacity-70">
          <div className="w-16 h-16 rounded-2xl bg-amber-600 flex items-center justify-center">
            <Folder className="w-8 h-8 text-white" />
          </div>
          <span className="text-sm font-medium text-center">Tệp tin</span>
        </div>
      </div>

      <p className="text-center text-xs text-slate-300">
        Bấm vào biểu tượng &ldquo;Giao diện Các cụ&rdquo; hoặc bật lại từ Cổng hỗ trợ từ xa để quay lại màn hình đơn giản.
      </p>
    </div>
  );
};
