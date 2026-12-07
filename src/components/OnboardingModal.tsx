import React, { useState } from 'react';
import { CalendarHeart, Sparkles } from 'lucide-react';
import type { DateInputMode, PregnancyProfile } from '../types/pregnancy';
import { addDays, formatLocalDate } from '../utils/pregnancyCalc';

interface OnboardingModalProps {
  initialProfile?: PregnancyProfile | null;
  onSave: (profile: PregnancyProfile) => void;
  onLoadDemo?: () => void;
  onCancel?: () => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  initialProfile,
  onSave,
  onLoadDemo,
  onCancel,
}) => {
  const defaultEdd = formatLocalDate(addDays(new Date(), 120));

  const [momName, setMomName] = useState(initialProfile?.momName ?? '');
  const [babyNickname, setBabyNickname] = useState(initialProfile?.babyNickname ?? '');
  const [inputMode, setInputMode] = useState<DateInputMode>(initialProfile?.inputMode ?? 'edd');
  const [referenceDate, setReferenceDate] = useState(
    initialProfile?.referenceDate ?? defaultEdd
  );
  const [preWeight, setPreWeight] = useState(
    String(initialProfile?.prePregnancyWeightKg ?? 52)
  );
  const [heightCm, setHeightCm] = useState(String(initialProfile?.heightCm ?? 160));
  const [waterGoal, setWaterGoal] = useState(
    String(initialProfile?.dailyWaterGoalCups ?? 8)
  );
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = momName.trim() || 'Mẹ bầu';
    const trimmedBaby = babyNickname.trim() || 'Bé yêu';
    const weight = Number(preWeight);
    const height = Number(heightCm);
    const water = Number(waterGoal);

    if (!referenceDate) {
      setError('Vui lòng chọn ngày dự sinh hoặc ngày đầu kỳ kinh cuối.');
      return;
    }
    if (!Number.isFinite(weight) || weight < 30 || weight > 160) {
      setError('Cân nặng trước khi mang thai nên nằm trong khoảng 30–160 kg.');
      return;
    }
    if (!Number.isFinite(height) || height < 120 || height > 210) {
      setError('Chiều cao nên nằm trong khoảng 120–210 cm.');
      return;
    }

    setError('');
    onSave({
      momName: trimmedName,
      babyNickname: trimmedBaby,
      inputMode,
      referenceDate,
      prePregnancyWeightKg: weight,
      heightCm: height,
      dailyWaterGoalCups: Number.isFinite(water) && water >= 4 ? Math.min(16, water) : 8,
      createdAt: initialProfile?.createdAt ?? new Date().toISOString(),
    });
  };

  return (
    <div className="min-h-screen bg-[#FDF6F0] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl shadow-[#E87A90]/10 border border-[#F5E1E6] overflow-hidden">
        <div className="bg-gradient-to-br from-[#FDE7EC] via-[#FFF1EB] to-[#EAF4EF] px-6 pt-7 pb-6 text-center">
          <img
            src="./icon.svg"
            alt="Bé Tí Tẹo"
            className="w-16 h-16 mx-auto mb-3 rounded-2xl shadow-sm"
          />
          <h1 className="text-2xl font-bold text-[#3D3136]">
            {initialProfile ? 'Cập nhật hồ sơ thai kỳ' : 'Chào mừng đến với Bé Tí Tẹo'}
          </h1>
          <p className="text-sm text-[#6E5C63] mt-1">
            Đồng hành dịu dàng cùng mẹ suốt 40 tuần thai kỳ khỏe mạnh
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#6E5C63] mb-1">
                Tên của mẹ
              </label>
              <input
                type="text"
                value={momName}
                onChange={(e) => setMomName(e.target.value)}
                placeholder="VD: Minh Thư"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-sm focus:outline-none focus:border-[#E87A90]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#6E5C63] mb-1">
                Tên gọi ở nhà của bé
              </label>
              <input
                type="text"
                value={babyNickname}
                onChange={(e) => setBabyNickname(e.target.value)}
                placeholder="VD: Bé Mây, Bắp..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-sm focus:outline-none focus:border-[#E87A90]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#6E5C63] mb-1.5">
              Cách tính tuổi thai
            </label>
            <div className="grid grid-cols-2 gap-2 p-1 bg-[#FAF0EC] rounded-xl">
              <button
                type="button"
                onClick={() => setInputMode('edd')}
                className={`py-2 px-3 rounded-lg text-xs font-semibold transition ${
                  inputMode === 'edd'
                    ? 'bg-white text-[#D65D76] shadow-sm'
                    : 'text-[#7A686E]'
                }`}
              >
                Theo ngày dự sinh
              </button>
              <button
                type="button"
                onClick={() => setInputMode('lmp')}
                className={`py-2 px-3 rounded-lg text-xs font-semibold transition ${
                  inputMode === 'lmp'
                    ? 'bg-white text-[#D65D76] shadow-sm'
                    : 'text-[#7A686E]'
                }`}
              >
                Theo kỳ kinh cuối
              </button>
            </div>
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-[#6E5C63] mb-1">
              <CalendarHeart className="w-3.5 h-3.5 text-[#E87A90]" />
              {inputMode === 'edd' ? 'Ngày dự sinh (EDD)' : 'Ngày đầu kỳ kinh cuối (LMP)'}
            </label>
            <input
              type="date"
              value={referenceDate}
              onChange={(e) => setReferenceDate(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-sm focus:outline-none focus:border-[#E87A90]"
            />
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <div>
              <label className="block text-xs font-semibold text-[#6E5C63] mb-1">
                Cân nặng gốc (kg)
              </label>
              <input
                type="number"
                step="0.5"
                value={preWeight}
                onChange={(e) => setPreWeight(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-sm focus:outline-none focus:border-[#E87A90]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#6E5C63] mb-1">
                Chiều cao (cm)
              </label>
              <input
                type="number"
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-sm focus:outline-none focus:border-[#E87A90]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#6E5C63] mb-1">
                Mục tiêu nước (ly)
              </label>
              <input
                type="number"
                min="4"
                max="16"
                value={waterGoal}
                onChange={(e) => setWaterGoal(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-sm focus:outline-none focus:border-[#E87A90]"
              />
            </div>
          </div>

          {error && (
            <p className="text-xs text-[#C94A4A] bg-[#FDECEC] px-3 py-2 rounded-xl">{error}</p>
          )}

          <div className="pt-1 space-y-2.5">
            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-[#E87A90] hover:bg-[#DC667E] text-white font-bold text-sm shadow-md shadow-[#E87A90]/25 transition cursor-pointer"
            >
              {initialProfile ? 'Lưu thay đổi' : 'Bắt đầu theo dõi thai kỳ'}
            </button>

            {onLoadDemo && !initialProfile && (
              <button
                type="button"
                onClick={onLoadDemo}
                className="w-full py-2.5 rounded-2xl bg-[#EEF6F2] hover:bg-[#E1EFE8] text-[#4C826D] font-semibold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Trải nghiệm ngay với dữ liệu mẫu (Tuần 24)
              </button>
            )}

            {onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="w-full py-2 rounded-2xl text-[#7A686E] hover:bg-[#FAF0EC] text-xs font-semibold transition cursor-pointer"
              >
                Quay lại
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
