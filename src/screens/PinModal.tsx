import React, { useState } from 'react';
import { Delete, Lock, X } from 'lucide-react';

interface PinModalProps {
  expectedPin?: string;
  onSuccess: () => void;
  onCancel: () => void;
}

export const PinModal: React.FC<PinModalProps> = ({
  expectedPin = '1234',
  onSuccess,
  onCancel,
}) => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const handleDigit = (digit: string) => {
    if (pin.length >= 4) return;
    const next = pin + digit;
    setPin(next);
    setError('');

    if (next.length === 4) {
      if (next === expectedPin) {
        onSuccess();
      } else {
        setError('Mã PIN chưa đúng. Mã mặc định là 1234.');
        window.setTimeout(() => {
          setPin('');
        }, 450);
      }
    }
  };

  const handleBackspace = () => {
    setPin((prev) => prev.slice(0, -1));
    setError('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Nhập mã PIN Cài đặt của Con Cháu"
      className="absolute inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="w-full max-w-md bg-white rounded-3xl border-2 border-slate-300 shadow-2xl p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-blue-100 text-blue-700">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                Cài đặt của Con Cháu
              </h2>
              <p className="text-xs font-medium text-slate-500">
                Nhập mã PIN 4 số (mặc định: 1234)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Đóng bảng PIN"
            className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* PIN Dots */}
        <div className="flex items-center justify-center gap-4 py-2">
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              className={`w-12 h-12 rounded-2xl border-2 flex items-center justify-center text-2xl font-extrabold font-mono-tabular ${
                pin[idx]
                  ? 'border-blue-600 bg-blue-50 text-blue-900'
                  : 'border-slate-300 bg-slate-50 text-slate-400'
              }`}
            >
              {pin[idx] ? '•' : ''}
            </div>
          ))}
        </div>

        {error && (
          <div className="text-center text-sm font-bold text-red-600">
            {error}
          </div>
        )}

        {/* Numeric Keypad */}
        <div className="grid grid-cols-3 gap-2.5">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => handleDigit(d)}
              className="h-14 rounded-2xl bg-slate-100 hover:bg-slate-200 active:bg-blue-600 active:text-white text-2xl font-extrabold text-slate-900 border border-slate-300 transition-colors cursor-pointer"
            >
              {d}
            </button>
          ))}
          <button
            type="button"
            onClick={onCancel}
            className="h-14 rounded-2xl bg-slate-200 hover:bg-slate-300 text-sm font-bold text-slate-800 cursor-pointer"
          >
            Hủy
          </button>
          <button
            type="button"
            onClick={() => handleDigit('0')}
            className="h-14 rounded-2xl bg-slate-100 hover:bg-slate-200 active:bg-blue-600 active:text-white text-2xl font-extrabold text-slate-900 border border-slate-300 transition-colors cursor-pointer"
          >
            0
          </button>
          <button
            type="button"
            onClick={handleBackspace}
            aria-label="Xóa số"
            className="h-14 rounded-2xl bg-slate-200 hover:bg-slate-300 flex items-center justify-center text-slate-800 cursor-pointer"
          >
            <Delete className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};
