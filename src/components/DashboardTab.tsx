import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  BellRing,
  Calendar,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Droplets,
  Heart,
  ImagePlus,
  Pill,
  Ruler,
  Scale,
  Sparkles,
  Trash2,
  X,
  ZoomIn,
} from 'lucide-react';
import { EMERGENCY_WARNING_SIGNS } from '../data/handbookData';
import { getDailyPregnancyTip } from '../data/pregnancyCareExtras';
import { getGuideForWeek } from '../data/weeklyGuide';
import type {
  PregnancyAppState,
  PregnancyProfile,
  UltrasoundPhoto,
} from '../types/pregnancy';
import {
  buildActiveReminderBanners,
  GENDER_LABELS,
} from '../utils/appPreferences';
import { useAppLanguage } from '../utils/i18n';
import {
  localizeBmiCategory,
  localizeMilestone,
  localizeSupplement,
  localizeWarningSign,
  localizeWeeklyGuide,
} from '../utils/i18nData';
import { compressImageFile } from '../utils/imageUpload';
import {
  computeGestationalInfo,
  formatDisplayDateVi,
  formatLocalDate,
  getWeightGainRecommendation,
} from '../utils/pregnancyCalc';
import { PregnancyCalendarCard } from './PregnancyCalendarCard';

interface DashboardTabProps {
  state: PregnancyAppState;
  profile: PregnancyProfile;
  todayWaterCups: number;
  onUpdateWater: (cups: number) => void;
  onToggleSupplementToday: (supplementId: string) => void;
  onAddUltrasoundPhoto: (photo: UltrasoundPhoto) => void;
  onDeleteUltrasoundPhoto: (id: string) => void;
  onNavigateTab: (tab: 'overview' | 'health' | 'tracker' | 'schedule' | 'handbook') => void;
}

export const DashboardTab: React.FC<DashboardTabProps> = ({
  state,
  profile,
  todayWaterCups,
  onUpdateWater,
  onToggleSupplementToday,
  onAddUltrasoundPhoto,
  onDeleteUltrasoundPhoto,
  onNavigateTab,
}) => {
  const { lang, tr } = useAppLanguage();
  const info = computeGestationalInfo(profile.inputMode, profile.referenceDate);
  const [previewWeek, setPreviewWeek] = useState<number>(info.week);
  const [showWarnings, setShowWarnings] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const cameraInputRef = useRef<HTMLInputElement | null>(null);
  const [pendingPhotos, setPendingPhotos] = useState<string[]>([]);
  const [photoDate, setPhotoDate] = useState(() => formatLocalDate(new Date()));
  const [photoNotes, setPhotoNotes] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [isCompressing, setIsCompressing] = useState(false);
  const [zoomPhoto, setZoomPhoto] = useState<UltrasoundPhoto | null>(null);

  const guide = localizeWeeklyGuide(getGuideForWeek(previewWeek), lang);
  const isCurrentWeek = previewWeek === info.week;
  const genderInfo = GENDER_LABELS[profile.babyGender ?? 'unknown'];
  const activeReminders = buildActiveReminderBanners(state);
  const [dismissedReminders, setDismissedReminders] = useState(false);
  const dailyTip = getDailyPregnancyTip(info.trimester, new Date().getDate(), lang);

  const weekPhotos = state.ultrasoundPhotos
    .filter((p) => p.week === previewWeek)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  const otherWeeksWithPhotos = Array.from(
    new Set(
      state.ultrasoundPhotos
        .filter((p) => p.week !== previewWeek)
        .map((p) => p.week)
    )
  ).sort((a, b) => a - b);

  const handleFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = '';
    if (files.length === 0) return;
    setUploadError('');
    setIsCompressing(true);
    try {
      const compressedList: string[] = [];
      for (const file of files) {
        compressedList.push(await compressImageFile(file));
      }
      setPendingPhotos((prev) => [...prev, ...compressedList]);
      setPhotoDate(formatLocalDate(new Date()));
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : 'Không thể xử lý ảnh siêu âm.'
      );
    } finally {
      setIsCompressing(false);
    }
  };

  const handleSaveUltrasound = (e: React.FormEvent) => {
    e.preventDefault();
    if (pendingPhotos.length === 0) return;
    const baseTime = Date.now();
    pendingPhotos.forEach((dataUrl, idx) => {
      onAddUltrasoundPhoto({
        id: `us-${baseTime}-${idx}`,
        week: previewWeek,
        takenDate: photoDate,
        notes: photoNotes.trim() || undefined,
        dataUrl,
        createdAt: new Date(baseTime + idx).toISOString(),
      });
    });
    setPendingPhotos([]);
    setPhotoNotes('');
  };

  const todayStr = formatLocalDate(new Date());
  const checkedSupplements = state.supplementLogs[todayStr] ?? [];
  const activeSupplements = state.supplements.filter((s) => s.active);

  const latestWeightLog = [...state.healthLogs]
    .filter((l) => l.weightKg !== undefined)
    .sort((a, b) => b.date.localeCompare(a.date))[0];

  const weightRec = getWeightGainRecommendation(profile, info.rawWeek);
  const currentGain =
    latestWeightLog?.weightKg !== undefined
      ? Number((latestWeightLog.weightKg - profile.prePregnancyWeightKg).toFixed(1))
      : null;

  const nextMilestoneRaw = state.milestones
    .filter((m) => !m.completed && m.weekTo >= info.rawWeek)
    .sort((a, b) => a.weekFrom - b.weekFrom)[0];
  const nextMilestone = nextMilestoneRaw ? localizeMilestone(nextMilestoneRaw, lang) : undefined;

  const eddStr = formatDisplayDateVi(formatLocalDate(info.eddDate));
  const todayFullLabel = new Date().toLocaleDateString(lang === 'en' ? 'en-US' : 'vi-VN', {
    weekday: 'long',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  return (
    <div className="space-y-4 pb-4">
      {/* Greeting & Pregnancy Hero Card */}
      <section className="rounded-3xl bg-gradient-to-br from-[#FDE3E9] via-[#FFF0E8] to-[#EBF5F0] p-5 border border-[#F6D7DF] shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold text-[#8A6D75] capitalize">
              {todayFullLabel}
            </p>
            <p className="text-xs font-semibold text-[#8A6D75] mt-0.5">
              {tr(`Xin chào mẹ ${profile.momName} 🌸`, `Hello Mom ${profile.momName} 🌸`)}
            </p>
            <h2 className="text-2xl font-bold text-[#3D3136] mt-0.5">
              {tr(`Tuần ${info.rawWeek}`, `Week ${info.rawWeek}`)}{' '}
              <span className="text-base font-semibold text-[#D65D76]">
                · {info.dayOfWeek} {tr('ngày', 'days')}
              </span>
            </h2>
            <p className="text-xs text-[#6E5C63] mt-1 flex flex-wrap items-center gap-1.5">
              <span>
                {tr(`Tam cá nguyệt ${info.trimester}`, `Trimester ${info.trimester}`)} ·{' '}
                {tr('Cùng', 'With')}{' '}
                <span className="font-bold text-[#D65D76]">{profile.babyNickname}</span>
              </span>
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${genderInfo.badgeClass}`}>
                {genderInfo.emoji} {lang === 'en' ? genderInfo.en : genderInfo.vi}
              </span>
            </p>
          </div>
          <div className="bg-white/85 backdrop-blur px-3 py-2 rounded-2xl text-right border border-white shadow-xs shrink-0">
            <p className="text-[11px] font-semibold text-[#7A686E]">
              {tr('Còn lại', 'Remaining')}
            </p>
            <p className="text-lg font-extrabold text-[#D65D76] leading-tight">
              {info.daysRemaining} {tr('ngày', 'days')}
            </p>
            <p className="text-[10px] text-[#8A777D]">
              {tr('Dự sinh', 'EDD')} {eddStr}
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex justify-between text-[11px] font-semibold text-[#6E5C63] mb-1.5">
            <span>{tr('Hành trình thai kỳ', 'Pregnancy Journey')}</span>
            <span>
              {info.progressPercent}% ({tr('Tuần', 'Week')} {info.rawWeek}/40)
            </span>
          </div>
          <div className="h-2.5 w-full bg-white/75 rounded-full overflow-hidden p-0.5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#F4A6B8] via-[#E87A90] to-[#7BAE9B] transition-all duration-500"
              style={{ width: `${info.progressPercent}%` }}
            />
          </div>
        </div>
      </section>

      {/* Active App Reminders Banner */}
      {!dismissedReminders && activeReminders.length > 0 && (
        <section className="bg-[#FFF8F2] rounded-3xl p-3.5 border border-[#F5E1D0] space-y-2">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xs font-bold text-[#9E521C] flex items-center gap-1.5">
              <BellRing className="w-4 h-4 text-[#E87A90]" />
              {tr('Lời nhắc hôm nay', "Today's Reminders")} ({activeReminders.length})
            </h3>
            <button
              type="button"
              onClick={() => setDismissedReminders(true)}
              className="text-[11px] font-semibold text-[#8A777D] hover:text-[#3D3136] cursor-pointer"
            >
              {tr('Ẩn', 'Hide')}
            </button>
          </div>
          <div className="space-y-1.5">
            {activeReminders.map((rem) => (
              <div
                key={rem.id}
                className="bg-white rounded-2xl px-3 py-2 border border-[#F3E4E0] flex items-start justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#3D3136]">{rem.title}</p>
                  <p className="text-[11px] text-[#6E5C63]">{rem.message}</p>
                </div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#FDF0F3] text-[#C84E68] shrink-0">
                  {rem.timeLabel}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Daily Pregnancy Tip (inspired by What to Expect & BabyCenter) */}
      <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-extrabold uppercase tracking-wide px-2.5 py-0.5 rounded-full bg-[#FDF0F3] text-[#D65D76]">
            {tr('Góc mỗi ngày', 'Daily Tip')} · {dailyTip.tag}
          </span>
          <span className="text-[10px] font-semibold text-[#8A777D]">
            {tr(`Tam cá nguyệt ${info.trimester}`, `Trimester ${info.trimester}`)}
          </span>
        </div>
        <h3 className="text-xs font-bold text-[#3D3136] pt-0.5">{dailyTip.title}</h3>
        <p className="text-[11px] text-[#6E5C63] leading-relaxed">{dailyTip.body}</p>
      </section>

      {/* Baby Growth & Fruit Comparison Card */}
      <section className="bg-white rounded-3xl p-5 border border-[#F3E4E0] shadow-xs">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-xl bg-[#FDF0F3] text-[#E87A90] flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </span>
            <h3 className="font-bold text-sm text-[#3D3136]">
              {tr(`Sự phát triển tuần ${previewWeek}`, `Week ${previewWeek} Development`)}
            </h3>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setPreviewWeek((w) => Math.max(1, w - 1))}
              disabled={previewWeek <= 1}
              aria-label={tr('Tuần trước', 'Previous week')}
              className="w-7 h-7 rounded-xl bg-[#FAF2EE] hover:bg-[#F4E4DE] disabled:opacity-40 flex items-center justify-center text-[#5D4B52] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {!isCurrentWeek && (
              <button
                type="button"
                onClick={() => setPreviewWeek(info.week)}
                className="px-2 py-1 rounded-lg bg-[#FDF0F3] text-[#D65D76] text-[11px] font-bold cursor-pointer"
              >
                {tr('Hiện tại', 'Current')}
              </button>
            )}
            <button
              type="button"
              onClick={() => setPreviewWeek((w) => Math.min(42, w + 1))}
              disabled={previewWeek >= 42}
              aria-label={tr('Tuần sau', 'Next week')}
              className="w-7 h-7 rounded-xl bg-[#FAF2EE] hover:bg-[#F4E4DE] disabled:opacity-40 flex items-center justify-center text-[#5D4B52] cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Ultrasound Photo Upload & Gallery */}
        <div className="mb-3 space-y-2.5">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileSelected}
            className="hidden"
          />
          <input
            ref={cameraInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleFileSelected}
            className="hidden"
          />

          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-xs font-bold text-[#5D4B52] flex items-center gap-1.5">
              <Camera className="w-4 h-4 text-[#E87A90]" />
              {tr(`Ảnh siêu âm tuần ${previewWeek}`, `Week ${previewWeek} Ultrasound`)} ({weekPhotos.length})
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isCompressing}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#FDF0F3] hover:bg-[#FCE2E8] text-[#D65D76] text-xs font-bold cursor-pointer transition disabled:opacity-50"
              >
                <ImagePlus className="w-3.5 h-3.5" />
                {isCompressing ? tr('Đang tải...', 'Uploading...') : tr('Chọn nhiều ảnh', 'Pick Multiple')}
              </button>
              <button
                type="button"
                onClick={() => cameraInputRef.current?.click()}
                disabled={isCompressing}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#EFF7F3] hover:bg-[#DCEFE6] text-[#3F7A61] text-xs font-bold cursor-pointer transition disabled:opacity-50"
              >
                <Camera className="w-3.5 h-3.5" />
                {tr('Chụp ảnh', 'Camera')}
              </button>
            </div>
          </div>

          {uploadError && (
            <p className="text-xs text-[#C94A4A] bg-[#FDECEC] px-3 py-2 rounded-xl">
              {uploadError}
            </p>
          )}

          {/* Pending upload confirmation form */}
          {pendingPhotos.length > 0 && (
            <form
              onSubmit={handleSaveUltrasound}
              className="bg-[#FFF9F6] rounded-2xl p-3 border border-[#F3D7DE] space-y-2.5"
            >
              <div className="flex items-center justify-between text-[11px] font-bold text-[#5D4B52]">
                <span>
                  {tr(
                    `Đã chọn ${pendingPhotos.length} ảnh siêu âm`,
                    `${pendingPhotos.length} ultrasound photo(s) ready`
                  )}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="text-[#D65D76] hover:underline cursor-pointer"
                  >
                    + {tr('Thêm ảnh', 'Add more')}
                  </button>
                  <button
                    type="button"
                    onClick={() => cameraInputRef.current?.click()}
                    className="text-[#3F7A61] hover:underline cursor-pointer"
                  >
                    + {tr('Chụp tiếp', 'Snap more')}
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {pendingPhotos.map((dataUrl, idx) => (
                  <div
                    key={idx}
                    className="relative rounded-xl overflow-hidden bg-[#1D1A1B] border border-[#F3D7DE]"
                  >
                    <img
                      src={dataUrl}
                      alt={tr(`Xem trước ảnh ${idx + 1}`, `Preview ${idx + 1}`)}
                      className="w-full h-24 object-cover"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setPendingPhotos((prev) => prev.filter((_, i) => i !== idx))
                      }
                      aria-label={tr('Bỏ ảnh này', 'Remove photo')}
                      className="absolute top-1 right-1 p-1 rounded-full bg-black/65 text-white cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-semibold text-[#6E5C63] mb-1">
                    {tr('Ngày đi siêu âm', 'Scan Date')}
                  </label>
                  <input
                    type="date"
                    value={photoDate}
                    onChange={(e) => setPhotoDate(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-xl border border-[#EFE0DC] bg-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold text-[#6E5C63] mb-1">
                    {tr('Lưu vào tuần', 'Save to week')}
                  </label>
                  <div className="px-2.5 py-1.5 rounded-xl border border-[#EFE0DC] bg-[#FAF4F1] text-xs font-bold text-[#D65D76]">
                    {tr('Tuần', 'Week')} {previewWeek}
                  </div>
                </div>
              </div>
              <input
                type="text"
                value={photoNotes}
                onChange={(e) => setPhotoNotes(e.target.value)}
                placeholder={tr(
                  'Ghi chú siêu âm (VD: Tim thai 148 l/p, cân nặng 600g...)',
                  'Scan notes (e.g. Heartbeat 148 bpm, weight 600g...)'
                )}
                className="w-full px-3 py-2 rounded-xl border border-[#EFE0DC] bg-white text-xs"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setPendingPhotos([])}
                  className="px-3 py-2 rounded-xl bg-[#FAF2EE] text-[#6E5C63] text-xs font-bold cursor-pointer"
                >
                  {tr('Hủy', 'Cancel')}
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-xl bg-[#E87A90] hover:bg-[#DC667E] text-white text-xs font-bold cursor-pointer"
                >
                  {pendingPhotos.length > 1
                    ? tr(`Lưu tất cả (${pendingPhotos.length}) ảnh`, `Save All (${pendingPhotos.length}) Photos`)
                    : tr('Lưu ảnh siêu âm', 'Save Ultrasound')}
                </button>
              </div>
            </form>
          )}

          {/* Uploaded Ultrasound Gallery for Selected Week */}
          {weekPhotos.length > 0 ? (
            <div className="space-y-2">
              {weekPhotos.map((photo) => (
                <div
                  key={photo.id}
                  className="rounded-2xl overflow-hidden border border-[#F3E4E0] bg-[#FAF6F4]"
                >
                  <button
                    type="button"
                    onClick={() => setZoomPhoto(photo)}
                    className="relative w-full block bg-[#1D1A1B] group cursor-pointer"
                  >
                    <img
                      src={photo.dataUrl}
                      alt={photo.notes || `Ultrasound week ${photo.week}`}
                      className="w-full h-48 object-contain"
                    />
                    <span className="absolute bottom-2 right-2 px-2.5 py-1 rounded-full bg-black/55 text-white text-[10px] font-semibold inline-flex items-center gap-1">
                      <ZoomIn className="w-3 h-3" /> {tr('Phóng to', 'Zoom')}
                    </span>
                  </button>
                  <div className="px-3 py-2 flex items-center justify-between gap-2 bg-white">
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold text-[#3D3136]">
                        {tr('Chụp ngày', 'Taken')} {formatDisplayDateVi(photo.takenDate)}
                      </p>
                      {photo.notes && (
                        <p className="text-xs text-[#6E5C63] truncate">{photo.notes}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteUltrasoundPhoto(photo.id)}
                      aria-label={tr('Xóa ảnh siêu âm', 'Delete ultrasound photo')}
                      className="p-1.5 rounded-xl text-[#B09BA3] hover:text-[#D9534F] hover:bg-[#FDECEC] cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            pendingPhotos.length === 0 && (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full rounded-2xl border-2 border-dashed border-[#EED3DA] bg-[#FFF9FA] hover:bg-[#FDF0F3] py-6 px-4 flex flex-col items-center justify-center text-center transition cursor-pointer"
              >
                <span className="w-11 h-11 rounded-2xl bg-white shadow-xs flex items-center justify-center text-[#E87A90] mb-2">
                  <ImagePlus className="w-5 h-5" />
                </span>
                <p className="text-xs font-bold text-[#3D3136]">
                  {tr(`Chưa có ảnh siêu âm tuần ${previewWeek}`, `No Week ${previewWeek} ultrasound photo yet`)}
                </p>
                <p className="text-[11px] text-[#7A686E] mt-0.5">
                  {tr(
                    'Chạm để chọn nhiều ảnh hoặc chụp ảnh phiếu siêu âm của bé lưu vào đây',
                    "Tap to select multiple photos or capture baby's ultrasound scans"
                  )}
                </p>
              </button>
            )
          )}

          {/* Quick jump pills for other weeks that have ultrasound photos */}
          {otherWeeksWithPhotos.length > 0 && (
            <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
              <span className="text-[11px] text-[#7A686E]">
                {tr('Ảnh đã lưu ở tuần:', 'Saved weeks:')}
              </span>
              {otherWeeksWithPhotos.map((wk) => (
                <button
                  key={wk}
                  type="button"
                  onClick={() => setPreviewWeek(wk)}
                  className="px-2 py-0.5 rounded-full bg-[#FDF0F3] text-[#D65D76] text-[11px] font-bold cursor-pointer"
                >
                  {tr('Tuần', 'Wk')} {wk}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-4 bg-[#FFF9F6] rounded-2xl p-3.5 border border-[#F8EAE5]">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FFEBF0] to-[#FFF5E8] flex items-center justify-center text-3xl shrink-0 shadow-xs">
            {guide.emoji}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-[#7A686E]">
              {tr(`${profile.babyNickname} tuần này cỡ như`, `${profile.babyNickname} is the size of`)}
            </p>
            <p className="text-base font-bold text-[#3D3136] truncate">
              {guide.fruitName}
            </p>
            <div className="flex items-center gap-3 mt-1.5 text-xs text-[#5D4B52]">
              <span className="inline-flex items-center gap-1 bg-white px-2 py-0.5 rounded-lg border border-[#F3E4E0]">
                <Ruler className="w-3 h-3 text-[#E87A90]" /> ~{guide.lengthCm} cm
              </span>
              <span className="inline-flex items-center gap-1 bg-white px-2 py-0.5 rounded-lg border border-[#F3E4E0]">
                <Scale className="w-3 h-3 text-[#7BAE9B]" />{' '}
                {guide.weightGrams >= 1000
                  ? `${(guide.weightGrams / 1000).toFixed(2)} kg`
                  : `${guide.weightGrams} g`}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-3 space-y-2">
          <div className="text-xs leading-relaxed text-[#4F4046] bg-[#FAF6F4] rounded-2xl p-3">
            <span className="font-bold text-[#D65D76]">{tr('Bé đang lớn: ', 'Baby growth: ')}</span>
            {guide.babyHighlight}
          </div>
          <div className="text-xs leading-relaxed text-[#3F6355] bg-[#EFF7F3] rounded-2xl p-3">
            <span className="font-bold">{tr('Lời khuyên cho mẹ: ', 'Tip for Mom: ')}</span>
            {guide.momTip}
          </div>
        </div>
      </section>

      {/* Monthly Date Calendar */}
      <PregnancyCalendarCard state={state} profile={profile} />

      {/* Quick Daily Summary Grid: Water & Weight */}
      <div className="grid grid-cols-2 gap-3">
        {/* Water intake */}
        <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5">
                <Droplets className="w-4 h-4 text-[#5CA4B8]" /> {tr('Uống nước', 'Hydration')}
              </span>
              <span className="text-xs font-bold text-[#5CA4B8]">
                {todayWaterCups}/{profile.dailyWaterGoalCups} {tr('ly', 'cups')}
              </span>
            </div>
            <div className="h-1.5 bg-[#EDF6F9] rounded-full mt-2 overflow-hidden">
              <div
                className="h-full bg-[#6CB6CA] rounded-full transition-all"
                style={{
                  width: `${Math.min(100, Math.round((todayWaterCups / profile.dailyWaterGoalCups) * 100))}%`,
                }}
              />
            </div>
          </div>
          <div className="flex items-center gap-2 mt-3">
            <button
              type="button"
              onClick={() => onUpdateWater(Math.max(0, todayWaterCups - 1))}
              className="flex-1 py-1.5 rounded-xl bg-[#F6F1EE] hover:bg-[#EDE4DF] text-xs font-bold text-[#5D4B52] cursor-pointer"
            >
              {tr('-1 ly', '-1 cup')}
            </button>
            <button
              type="button"
              onClick={() => onUpdateWater(todayWaterCups + 1)}
              className="flex-1 py-1.5 rounded-xl bg-[#E6F4F8] hover:bg-[#D5ECF3] text-xs font-bold text-[#3A8499] cursor-pointer"
            >
              {tr('+1 ly', '+1 cup')}
            </button>
          </div>
        </section>

        {/* Weight status */}
        <button
          type="button"
          onClick={() => onNavigateTab('health')}
          className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs text-left hover:border-[#E87A90]/50 transition cursor-pointer flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5">
              <Heart className="w-4 h-4 text-[#E87A90]" /> {tr('Cân nặng mẹ', "Mom's Weight")}
            </span>
          </div>
          <div className="mt-2">
            {latestWeightLog?.weightKg ? (
              <>
                <p className="text-lg font-extrabold text-[#3D3136]">
                  {latestWeightLog.weightKg} kg
                </p>
                <p className="text-[11px] text-[#7A686E]">
                  {currentGain !== null && currentGain >= 0 ? `+${currentGain}` : currentGain} kg{' '}
                  {tr('so với trước bầu', 'from pre-pregnancy')}
                </p>
              </>
            ) : (
              <>
                <p className="text-xs font-semibold text-[#D65D76]">
                  {tr('Chưa ghi hôm nay', 'Not logged today')}
                </p>
                <p className="text-[11px] text-[#7A686E] mt-0.5">
                  {tr('Khuyến nghị tuần này:', 'Weekly target:')} +{weightRec.expectedMinAtWeek}–
                  {weightRec.expectedMaxAtWeek} kg ({localizeBmiCategory(weightRec.categoryLabel, lang)})
                </p>
              </>
            )}
          </div>
        </button>
      </div>

      {/* Today's Vitamins Quick Checklist */}
      <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs">
        <div className="flex items-center justify-between mb-2.5">
          <h3 className="text-sm font-bold text-[#3D3136] flex items-center gap-1.5">
            <Pill className="w-4 h-4 text-[#7BAE9B]" />
            {tr('Vitamin & thuốc hôm nay', "Today's Vitamins & Supplements")}
          </h3>
          <button
            type="button"
            onClick={() => onNavigateTab('schedule')}
            className="text-xs font-semibold text-[#D65D76] hover:underline cursor-pointer"
          >
            {tr('Quản lý', 'Manage')}
          </button>
        </div>
        <div className="space-y-2">
          {activeSupplements.map((rawSup) => {
            const sup = localizeSupplement(rawSup, lang);
            const done = checkedSupplements.includes(sup.id);
            const timeLabel =
              lang === 'en'
                ? sup.timeOfDay === 'Sáng'
                  ? 'Morning'
                  : sup.timeOfDay === 'Trưa'
                    ? 'Afternoon'
                    : sup.timeOfDay === 'Tối'
                      ? 'Evening'
                      : 'Anytime'
                : sup.timeOfDay;
            return (
              <button
                key={sup.id}
                type="button"
                onClick={() => onToggleSupplementToday(sup.id)}
                className={`w-full flex items-center justify-between p-2.5 rounded-2xl border text-left transition cursor-pointer ${
                  done
                    ? 'bg-[#EFF7F3] border-[#CBE5D8]'
                    : 'bg-[#FFFBF9] border-[#F3E4E0] hover:border-[#E87A90]/40'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {done ? (
                    <CheckCircle2 className="w-5 h-5 text-[#5D9B84] shrink-0" />
                  ) : (
                    <Circle className="w-5 h-5 text-[#C7B3BA] shrink-0" />
                  )}
                  <div className="min-w-0">
                    <p
                      className={`text-xs font-bold truncate ${
                        done ? 'line-through text-[#6D8B7F]' : 'text-[#3D3136]'
                      }`}
                    >
                      {sup.name}
                    </p>
                    <p className="text-[11px] text-[#7A686E] truncate">{sup.dosage}</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white text-[#7A686E] border border-[#EFE2DD] shrink-0 ml-2">
                  {timeLabel}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Upcoming Milestone */}
      {nextMilestone && (
        <button
          type="button"
          onClick={() => onNavigateTab('schedule')}
          className="w-full bg-[#FFF7F2] hover:bg-[#FFF1E9] rounded-3xl p-4 border border-[#F5DFD3] text-left transition cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#B86B4B] flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />{' '}
              {tr(
                `Mốc khám sắp tới (Tuần ${nextMilestone.weekFrom}–${nextMilestone.weekTo})`,
                `Upcoming Checkup (Weeks ${nextMilestone.weekFrom}–${nextMilestone.weekTo})`
              )}
            </span>
            <ChevronRight className="w-4 h-4 text-[#B86B4B]" />
          </div>
          <p className="text-sm font-bold text-[#3D3136] mt-1">{nextMilestone.title}</p>
          <p className="text-xs text-[#6E5C63] mt-0.5 line-clamp-2">{nextMilestone.description}</p>
        </button>
      )}

      {/* Emergency Warning Signs */}
      <section className="bg-white rounded-3xl border border-[#F6D5D5] overflow-hidden">
        <button
          type="button"
          onClick={() => setShowWarnings((v) => !v)}
          className="w-full p-4 flex items-center justify-between text-left cursor-pointer"
        >
          <span className="text-xs font-bold text-[#C44D4D] flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            {tr('Dấu hiệu cảnh báo cần đi khám ngay', 'Warning Signs — Seek Care')}
          </span>
          <span className="text-xs font-semibold text-[#C44D4D]">
            {showWarnings ? tr('Thu gọn', 'Collapse') : tr('Xem chi tiết', 'Details')}
          </span>
        </button>
        {showWarnings && (
          <div className="px-4 pb-4 space-y-1.5 border-t border-[#FBEAEA] pt-3">
            {EMERGENCY_WARNING_SIGNS.map((sign) => (
              <p key={sign} className="text-xs text-[#5D3D3D] flex items-start gap-2">
                <span className="text-[#D9534F] mt-0.5">•</span>
                <span>{localizeWarningSign(sign, lang)}</span>
              </p>
            ))}
            <p className="text-[11px] text-[#8A6868] pt-1 italic">
              {tr(
                'Lưu ý: Ứng dụng chỉ hỗ trợ theo dõi tại nhà, không thay thế chẩn đoán của bác sĩ chuyên khoa.',
                'Note: This app supports home tracking only and does not replace medical diagnosis.'
              )}
            </p>
          </div>
        )}
      </section>

      {/* Ultrasound Lightbox Zoom Modal */}
      {zoomPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex flex-col items-center justify-center p-4"
          onClick={() => setZoomPhoto(null)}
        >
          <div
            className="w-full max-w-md bg-[#1C1819] rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 text-white">
              <div>
                <p className="text-xs font-bold">
                  {tr(`Ảnh siêu âm Tuần ${zoomPhoto.week}`, `Week ${zoomPhoto.week} Ultrasound`)}
                </p>
                <p className="text-[11px] text-white/70">
                  {tr('Chụp ngày', 'Taken')} {formatDisplayDateVi(zoomPhoto.takenDate)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setZoomPhoto(null)}
                aria-label={tr('Đóng xem ảnh', 'Close viewer')}
                className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src={zoomPhoto.dataUrl}
              alt={zoomPhoto.notes || `Ảnh siêu âm tuần ${zoomPhoto.week}`}
              className="w-full max-h-[70vh] object-contain bg-black"
            />
            {zoomPhoto.notes && (
              <p className="px-4 py-3 text-xs text-white/90 border-t border-white/10">
                {zoomPhoto.notes}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
