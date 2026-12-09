import React, { useState } from 'react';
import { CalendarHeart, Loader2, Sparkles, Users } from 'lucide-react';
import type {
  BabyGender,
  DateInputMode,
  FamilyRole,
  JoinedFamilySession,
  PregnancyProfile,
} from '../types/pregnancy';
import { GENDER_LABELS } from '../utils/appPreferences';
import { useAppLanguage } from '../utils/i18n';
import { joinFamilyRoom, normalizeRoomCode } from '../utils/firebaseSync';
import { addDays, formatLocalDate } from '../utils/pregnancyCalc';

interface OnboardingModalProps {
  initialProfile?: PregnancyProfile | null;
  initialMode?: 'mom' | 'family';
  initialRoomCode?: string;
  onSave: (profile: PregnancyProfile) => void;
  onLoadDemo?: () => void;
  onJoinFamilyRoom?: (session: JoinedFamilySession) => void;
  onCancel?: () => void;
}

const FAMILY_ROLE_OPTIONS: FamilyRole[] = ['Bố của bé', 'Ông / Bà', 'Người thân chăm sóc'];

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  initialProfile,
  initialMode = 'mom',
  initialRoomCode = '',
  onSave,
  onLoadDemo,
  onJoinFamilyRoom,
  onCancel,
}) => {
  const { lang, tr } = useAppLanguage();
  const defaultEdd = formatLocalDate(addDays(new Date(), 120));

  const [mode, setMode] = useState<'mom' | 'family'>(
    initialProfile ? 'mom' : initialMode
  );
  const [roomCodeInput, setRoomCodeInput] = useState(initialRoomCode);
  const [relativeName, setRelativeName] = useState('');
  const [relativeRole, setRelativeRole] = useState<FamilyRole>('Bố của bé');
  const [joiningRoom, setJoiningRoom] = useState(false);

  const [momName, setMomName] = useState(initialProfile?.momName ?? '');
  const [babyNickname, setBabyNickname] = useState(initialProfile?.babyNickname ?? '');
  const [babyGender, setBabyGender] = useState<BabyGender>(
    initialProfile?.babyGender ?? 'unknown'
  );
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
      babyGender,
      inputMode,
      referenceDate,
      prePregnancyWeightKg: weight,
      heightCm: height,
      dailyWaterGoalCups: Number.isFinite(water) && water >= 4 ? Math.min(16, water) : 8,
      createdAt: initialProfile?.createdAt ?? new Date().toISOString(),
    });
  };

  const handleJoinRoomSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!onJoinFamilyRoom) return;
    const code = normalizeRoomCode(roomCodeInput);
    const name = relativeName.trim();
    if (!code) {
      setError('Vui lòng nhập Mã phòng gia đình do Mẹ gửi (ví dụ: BTT-4829).');
      return;
    }
    if (!name) {
      setError('Vui lòng nhập tên của bạn để hiển thị trong danh sách gia đình.');
      return;
    }

    setError('');
    setJoiningRoom(true);
    try {
      const { member } = await joinFamilyRoom(code, name, relativeRole);
      onJoinFamilyRoom({
        roomCode: code,
        memberId: member.id,
        memberName: member.name,
        memberRole: member.role,
        joinedAt: new Date().toISOString(),
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Không thể kết nối Phòng Gia Đình. Vui lòng kiểm tra mạng và thử lại.'
      );
    } finally {
      setJoiningRoom(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDF6F0] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl shadow-[#E87A90]/10 border border-[#F5E1E6] overflow-hidden">
        <div className="bg-gradient-to-br from-[#FDE7EC] via-[#FFF1EB] to-[#EAF4EF] px-6 pt-7 pb-5 text-center">
          <img
            src="./icon.svg"
            alt="Bé Tí Tẹo"
            className="w-16 h-16 mx-auto mb-3 rounded-2xl shadow-sm"
          />
          <h1 className="text-2xl font-bold text-[#3D3136]">
            {initialProfile
              ? tr('Cập nhật hồ sơ thai kỳ', 'Update Pregnancy Profile')
              : mode === 'family'
                ? tr('Tham gia Phòng Gia Đình', 'Join Family Room')
                : tr('Chào mừng đến với Bé Tí Tẹo', 'Welcome to Bé Tí Tẹo')}
          </h1>
          <p className="text-sm text-[#6E5C63] mt-1">
            {mode === 'family'
              ? tr(
                  'Theo dõi hành trình của Mẹ & Bé và nhắn tin trao đổi cùng gia đình',
                  "Follow Mom & Baby's journey and chat together as a family"
                )
              : tr(
                  'Đồng hành dịu dàng cùng mẹ suốt 40 tuần thai kỳ khỏe mạnh',
                  'Gentle pregnancy care companion across all 40 weeks'
                )}
          </p>

          {!initialProfile && onJoinFamilyRoom && (
            <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-2xl bg-white/80 p-1 border border-[#F3D7DE]">
              <button
                type="button"
                onClick={() => {
                  setMode('mom');
                  setError('');
                }}
                className={`py-2 px-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  mode === 'mom'
                    ? 'bg-[#E87A90] text-white shadow-xs'
                    : 'text-[#6E5C63] hover:text-[#3D3136]'
                }`}
              >
                {tr('Mẹ bầu dùng app', "I'm Mom")}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('family');
                  setError('');
                }}
                className={`py-2 px-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer ${
                  mode === 'family'
                    ? 'bg-[#7BAE9B] text-white shadow-xs'
                    : 'text-[#6E5C63] hover:text-[#3D3136]'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                {tr('Người thân (Bố/Ông Bà)', 'Family Member')}
              </button>
            </div>
          )}
        </div>

        {mode === 'family' && !initialProfile && onJoinFamilyRoom ? (
          <form onSubmit={handleJoinRoomSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#6E5C63] mb-1">
                {tr('Mã Phòng Gia Đình (do Mẹ tạo)', "Family Room Code (from Mom)")}
              </label>
              <input
                type="text"
                value={roomCodeInput}
                onChange={(e) => setRoomCodeInput(e.target.value.toUpperCase())}
                placeholder={tr('VD: BTT-4829', 'e.g. BTT-4829')}
                className="w-full px-3 py-2.5 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-sm font-mono font-bold tracking-wider uppercase focus:outline-none focus:border-[#7BAE9B]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#6E5C63] mb-1">
                  {tr('Tên của bạn', 'Your Name')}
                </label>
                <input
                  type="text"
                  value={relativeName}
                  onChange={(e) => setRelativeName(e.target.value)}
                  placeholder={tr('VD: Bố Hoàng', 'e.g. David')}
                  className="w-full px-3 py-2.5 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-sm focus:outline-none focus:border-[#7BAE9B]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#6E5C63] mb-1">
                  {tr('Vai trò', 'Role')}
                </label>
                <select
                  value={relativeRole}
                  onChange={(e) => setRelativeRole(e.target.value as FamilyRole)}
                  className="w-full px-3 py-2.5 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-sm focus:outline-none focus:border-[#7BAE9B]"
                >
                  {FAMILY_ROLE_OPTIONS.map((role) => (
                    <option key={role} value={role}>
                      {lang === 'en'
                        ? role === 'Bố của bé'
                          ? "Baby's Dad"
                          : role === 'Ông / Bà'
                            ? 'Grandparent'
                            : 'Caregiver'
                        : role}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {error && (
              <p className="text-xs text-[#C94A4A] bg-[#FDECEC] px-3 py-2 rounded-xl">{error}</p>
            )}

            <button
              type="submit"
              disabled={joiningRoom}
              className="w-full py-3 rounded-2xl bg-[#7BAE9B] hover:bg-[#679A87] disabled:opacity-60 text-white font-bold text-sm shadow-md shadow-[#7BAE9B]/25 transition flex items-center justify-center gap-2 cursor-pointer"
            >
              {joiningRoom ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  {tr('Đang kết nối phòng...', 'Connecting to room...')}
                </>
              ) : (
                tr('Vào Phòng Gia Đình ngay', 'Enter Family Room')
              )}
            </button>

            {onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="w-full py-2 rounded-2xl text-[#7A686E] hover:bg-[#FAF0EC] text-xs font-semibold transition cursor-pointer"
              >
                {tr('Quay lại', 'Back')}
              </button>
            )}
          </form>
        ) : (
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#6E5C63] mb-1">
                {tr('Tên của mẹ', "Mom's Name")}
              </label>
              <input
                type="text"
                value={momName}
                onChange={(e) => setMomName(e.target.value)}
                placeholder={tr('VD: Minh Thư', 'e.g. Sarah')}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-sm focus:outline-none focus:border-[#E87A90]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#6E5C63] mb-1">
                {tr('Tên gọi ở nhà của bé', "Baby's Nickname")}
              </label>
              <input
                type="text"
                value={babyNickname}
                onChange={(e) => setBabyNickname(e.target.value)}
                placeholder={tr('VD: Bé Mây, Bắp...', 'e.g. Little Cloud')}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-sm focus:outline-none focus:border-[#E87A90]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#6E5C63] mb-1.5">
              {tr('Giới tính của bé', "Baby's Gender")}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['unknown', 'girl', 'boy'] as const).map((g) => {
                const info = GENDER_LABELS[g];
                const active = babyGender === g;
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setBabyGender(g)}
                    className={`py-2 px-2 rounded-xl text-xs font-bold border transition flex items-center justify-center gap-1 cursor-pointer ${
                      active
                        ? 'bg-[#E87A90] text-white border-[#E87A90] shadow-xs'
                        : 'bg-[#FFFBF8] text-[#5D4B52] border-[#EFE0DC]'
                    }`}
                  >
                    <span>{info.emoji}</span>
                    <span>{lang === 'en' ? info.en : info.vi}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#6E5C63] mb-1.5">
              {tr('Cách tính tuổi thai', 'Dating Method')}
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
                {tr('Theo ngày dự sinh', 'By Due Date (EDD)')}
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
                {tr('Theo kỳ kinh cuối', 'By Last Period')}
              </button>
            </div>
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-[#6E5C63] mb-1">
              <CalendarHeart className="w-3.5 h-3.5 text-[#E87A90]" />
              {inputMode === 'edd'
                ? tr('Ngày dự sinh (EDD)', 'Estimated Due Date (EDD)')
                : tr('Ngày đầu kỳ kinh cuối (LMP)', 'First Day of LMP')}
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
                {tr('Cân nặng gốc (kg)', 'Pre-weight (kg)')}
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
                {tr('Chiều cao (cm)', 'Height (cm)')}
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
                {tr('Mục tiêu nước (ly)', 'Water goal (cups)')}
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
              {initialProfile
                ? tr('Lưu thay đổi', 'Save Changes')
                : tr('Bắt đầu theo dõi thai kỳ', 'Start Tracking')}
            </button>

            {onLoadDemo && !initialProfile && (
              <button
                type="button"
                onClick={onLoadDemo}
                className="w-full py-2.5 rounded-2xl bg-[#EEF6F2] hover:bg-[#E1EFE8] text-[#4C826D] font-semibold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                {tr('Trải nghiệm ngay với dữ liệu mẫu (Tuần 24)', 'Try Sample Data (Week 24)')}
              </button>
            )}

            {onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="w-full py-2 rounded-2xl text-[#7A686E] hover:bg-[#FAF0EC] text-xs font-semibold transition cursor-pointer"
              >
                {tr('Quay lại', 'Back')}
              </button>
            )}
          </div>
        </form>
        )}
      </div>
    </div>
  );
};
