import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Baby,
  Bell,
  CalendarHeart,
  Check,
  Copy,
  Crown,
  Download,
  Droplets,
  ExternalLink,
  Globe,
  HeartPulse,
  Palette,
  Pill,
  RotateCcw,
  Save,
  Settings,
  Smartphone,
  Sparkles,
  Upload,
  UserRound,
} from 'lucide-react';
import type {
  AppSettings,
  BabyGender,
  DateInputMode,
  PregnancyAppState,
  PregnancyProfile,
  PremiumPackageState,
} from '../types/pregnancy';
import {
  GENDER_LABELS,
  sendBrowserNotification,
  THEME_OPTIONS,
} from '../utils/appPreferences';
import { verifyPreActivationCode } from '../utils/firebaseSync';
import { useAppLanguage } from '../utils/i18n';

interface SettingsTabProps {
  state: PregnancyAppState;
  profile: PregnancyProfile;
  appSettings: AppSettings;
  onUpdateProfile: (next: PregnancyProfile) => void;
  onUpdateAppSettings: (next: AppSettings) => void;
  onActivatePremium: (next: PremiumPackageState) => void;
  onEditProfile: () => void;
  onImportState: (next: PregnancyAppState) => void;
  onLoadDemo: () => void;
  onResetAll: () => void;
  onBack?: () => void;
}

export const SettingsTab: React.FC<SettingsTabProps> = ({
  state,
  profile,
  appSettings,
  onUpdateProfile,
  onUpdateAppSettings,
  onActivatePremium,
  onEditProfile,
  onImportState,
  onLoadDemo,
  onResetAll,
  onBack,
}) => {
  const { tr } = useAppLanguage();

  const [editBabyName, setEditBabyName] = useState(profile.babyNickname);
  const [editBabyGender, setEditBabyGender] = useState<BabyGender>(profile.babyGender ?? 'unknown');
  const [editInputMode, setEditInputMode] = useState<DateInputMode>(profile.inputMode);
  const [editRefDate, setEditRefDate] = useState(profile.referenceDate);
  const [editMomName, setEditMomName] = useState(profile.momName);
  const [editPreWeight, setEditPreWeight] = useState(String(profile.prePregnancyWeightKg));
  const [editHeightCm, setEditHeightCm] = useState(String(profile.heightCm));
  const [editWaterGoal, setEditWaterGoal] = useState(String(profile.dailyWaterGoalCups));
  const [profileSaveMsg, setProfileSaveMsg] = useState('');
  const [notifyFeedback, setNotifyFeedback] = useState('');
  const [settingsPreCode, setSettingsPreCode] = useState('');
  const [settingsPreMsg, setSettingsPreMsg] = useState('');
  const [checkingSettingsPre, setCheckingSettingsPre] = useState(false);

  const [backupMessage, setBackupMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [installPrompt, setInstallPrompt] = useState<{
    prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
  } | null>(null);
  const [installDone, setInstallDone] = useState(false);
  const [copiedWebUrl, setCopiedWebUrl] = useState(false);
  const webAppUrl = 'https://aries-014.github.io/be-ti-teo/';

  useEffect(() => {
    setEditBabyName(profile.babyNickname);
    setEditBabyGender(profile.babyGender ?? 'unknown');
    setEditInputMode(profile.inputMode);
    setEditRefDate(profile.referenceDate);
    setEditMomName(profile.momName);
    setEditPreWeight(String(profile.prePregnancyWeightKg));
    setEditHeightCm(String(profile.heightCm));
    setEditWaterGoal(String(profile.dailyWaterGoalCups));
  }, [profile]);

  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(
        e as unknown as {
          prompt: () => Promise<void>;
          userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
        }
      );
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', onBeforeInstall);
  }, []);

  const handleInstallPwa = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      setInstallDone(true);
      setInstallPrompt(null);
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `betiteo-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupMessage(
      tr('Đã tải xuống tệp sao lưu dữ liệu thai kỳ.', 'Downloaded pregnancy backup JSON file.')
    );
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as PregnancyAppState;
        if (!parsed || typeof parsed !== 'object' || !parsed.profile) {
          setBackupMessage(
            tr('Tệp JSON không đúng định dạng dữ liệu Bé Tí Tẹo.', 'Invalid Bé Tí Tẹo backup file.')
          );
          return;
        }
        onImportState(parsed);
        setBackupMessage(tr('Khôi phục dữ liệu thành công!', 'Backup restored successfully!'));
      } catch {
        setBackupMessage(
          tr('Không thể đọc tệp sao lưu. Vui lòng kiểm tra lại.', 'Could not read backup file.')
        );
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-4 pb-4">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#FDF0F3] via-[#FFF6F1] to-[#EFF7F3] rounded-3xl p-4 border border-[#F3E4E0] flex items-center justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-[#3D3136] flex items-center gap-1.5">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                aria-label={tr('Quay lại', 'Back')}
                className="w-7 h-7 rounded-xl bg-white border border-[#F2D5DD] flex items-center justify-center text-[#D65D76] cursor-pointer shrink-0 mr-0.5"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <Settings className="w-4 h-4 text-[#D65D76] shrink-0" />
            <span>{tr('Cài đặt & Hồ sơ Thai kỳ', 'Settings & Pregnancy Profile')}</span>
          </h3>
          <p className="text-xs text-[#6E5C63] mt-1">
            {tr(
              'Quản lý thông tin Em bé, Mẹ bầu, Ngôn ngữ, Giao diện, Gói Pre & Lời nhắc thông minh.',
              'Manage Baby & Mom profiles, Language, Theme, Premium Plan & Smart Reminders.'
            )}
          </p>
        </div>
        <button
          type="button"
          onClick={onEditProfile}
          className="px-2.5 py-1.5 rounded-xl bg-white border border-[#F2D5DD] text-[#D65D76] text-[11px] font-bold shrink-0 cursor-pointer"
        >
          {tr('Form nhanh', 'Quick form')}
        </button>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          const weight = Number(editPreWeight);
          const height = Number(editHeightCm);
          const water = Number(editWaterGoal);
          if (!editRefDate) {
            setProfileSaveMsg(
              tr('Vui lòng chọn ngày dự sinh hoặc kỳ kinh cuối.', 'Please pick a due date or LMP date.')
            );
            return;
          }
          if (!Number.isFinite(weight) || weight < 30 || weight > 160) {
            setProfileSaveMsg(
              tr('Cân nặng trước mang thai nên từ 30–160 kg.', 'Pre-pregnancy weight should be 30–160 kg.')
            );
            return;
          }
          if (!Number.isFinite(height) || height < 120 || height > 210) {
            setProfileSaveMsg(tr('Chiều cao nên từ 120–210 cm.', 'Height should be 120–210 cm.'));
            return;
          }
          onUpdateProfile({
            ...profile,
            babyNickname: editBabyName.trim() || 'Bé yêu',
            babyGender: editBabyGender,
            inputMode: editInputMode,
            referenceDate: editRefDate,
            momName: editMomName.trim() || 'Mẹ bầu',
            prePregnancyWeightKg: weight,
            heightCm: height,
            dailyWaterGoalCups: Number.isFinite(water) && water >= 4 ? Math.min(16, water) : 8,
          });
          setProfileSaveMsg(tr('Đã lưu thông tin Em bé & Mẹ!', 'Baby & Mom profile saved!'));
          window.setTimeout(() => setProfileSaveMsg(''), 2500);
        }}
        className="space-y-3"
      >
        {/* 1. BABY SECTION */}
        <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wide text-[#D65D76] flex items-center gap-1.5">
            <Baby className="w-4 h-4" />
            {tr('1. Thông tin Em bé', '1. Baby Information')}
          </h4>

          <div>
            <label className="block text-xs font-semibold text-[#6E5C63] mb-1">
              {tr('Tên gọi ở nhà của bé', "Baby's Nickname")}
            </label>
            <input
              type="text"
              value={editBabyName}
              onChange={(e) => setEditBabyName(e.target.value)}
              placeholder={tr('VD: Bé Mây, Bắp...', 'e.g. Little Cloud')}
              className="w-full px-3 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs font-semibold"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#6E5C63] mb-1.5">
              {tr('Giới tính của bé', "Baby's Gender")}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['unknown', 'girl', 'boy'] as const).map((g) => {
                const meta = GENDER_LABELS[g];
                const active = editBabyGender === g;
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() => {
                      setEditBabyGender(g);
                      onUpdateProfile({ ...profile, babyGender: g });
                    }}
                    className={`py-2 px-2 rounded-xl text-xs font-bold border transition flex items-center justify-center gap-1 cursor-pointer ${
                      active
                        ? 'bg-[#E87A90] text-white border-[#E87A90] shadow-xs'
                        : 'bg-[#FFFBF8] text-[#5D4B52] border-[#EFE0DC]'
                    }`}
                  >
                    <span>{meta.emoji}</span>
                    <span>{appSettings.language === 'en' ? meta.en : meta.vi}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-xs font-semibold text-[#6E5C63] mb-1">
                {tr('Cách tính tuổi thai', 'Dating Method')}
              </label>
              <select
                value={editInputMode}
                onChange={(e) => setEditInputMode(e.target.value as DateInputMode)}
                className="w-full px-3 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs font-semibold"
              >
                <option value="edd">{tr('Ngày dự sinh (EDD)', 'Due Date (EDD)')}</option>
                <option value="lmp">{tr('Kỳ kinh cuối (LMP)', 'Last Period (LMP)')}</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#6E5C63] mb-1">
                {editInputMode === 'edd'
                  ? tr('Ngày dự sinh', 'Due Date')
                  : tr('Ngày đầu KCC', 'First day of LMP')}
              </label>
              <input
                type="date"
                value={editRefDate}
                onChange={(e) => setEditRefDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs font-semibold"
              />
            </div>
          </div>
        </section>

        {/* 2. MOM SECTION */}
        <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wide text-[#7BAE9B] flex items-center gap-1.5">
            <UserRound className="w-4 h-4" />
            {tr('2. Hồ sơ & Mục tiêu của Mẹ', "2. Mom's Profile & Goals")}
          </h4>

          <div>
            <label className="block text-xs font-semibold text-[#6E5C63] mb-1">
              {tr('Tên của mẹ', "Mom's Name")}
            </label>
            <input
              type="text"
              value={editMomName}
              onChange={(e) => setEditMomName(e.target.value)}
              placeholder={tr('VD: Minh Thư', 'e.g. Sarah')}
              className="w-full px-3 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs font-semibold"
            />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block text-[11px] font-semibold text-[#6E5C63] mb-1">
                {tr('Cân nặng (kg)', 'Weight (kg)')}
              </label>
              <input
                type="number"
                step="0.5"
                value={editPreWeight}
                onChange={(e) => setEditPreWeight(e.target.value)}
                className="w-full px-2.5 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs font-semibold"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#6E5C63] mb-1">
                {tr('Chiều cao (cm)', 'Height (cm)')}
              </label>
              <input
                type="number"
                value={editHeightCm}
                onChange={(e) => setEditHeightCm(e.target.value)}
                className="w-full px-2.5 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs font-semibold"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#6E5C63] mb-1">
                {tr('Mục tiêu nước', 'Water goal')}
              </label>
              <input
                type="number"
                min="4"
                max="16"
                value={editWaterGoal}
                onChange={(e) => setEditWaterGoal(e.target.value)}
                className="w-full px-2.5 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs font-semibold"
              />
            </div>
          </div>

          {profileSaveMsg && (
            <p className="text-xs text-[#3F7A61] bg-[#EFF7F3] px-3 py-2 rounded-xl font-semibold">
              {profileSaveMsg}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-2.5 rounded-2xl bg-[#E87A90] hover:bg-[#DC667E] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            {tr('Lưu hồ sơ Em bé & Mẹ', 'Save Baby & Mom Profile')}
          </button>
        </section>
      </form>

      {/* 3. APP CONFIGURATION */}
      <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wide text-[#3D3136] flex items-center gap-1.5">
          <Settings className="w-4 h-4 text-[#E87A90]" />
          {tr('3. Cấu hình ứng dụng', '3. App Configuration')}
        </h4>

        {/* 3A. Language */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-[#7BAE9B]" />
            {tr('Ngôn ngữ hiển thị', 'Display Language')}
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { id: 'vi', label: 'Tiếng Việt 🇻🇳', sub: tr('Mặc định đầy đủ', 'Full Vietnamese') },
                { id: 'en', label: 'English 🇺🇸', sub: tr('Đồng bộ toàn giao diện', 'Synced app UI') },
              ] as const
            ).map((langOpt) => {
              const active = appSettings.language === langOpt.id;
              return (
                <button
                  key={langOpt.id}
                  type="button"
                  onClick={() => onUpdateAppSettings({ ...appSettings, language: langOpt.id })}
                  className={`p-2.5 rounded-2xl border text-left transition cursor-pointer ${
                    active ? 'bg-[#FDF0F3] border-[#E87A90]' : 'bg-[#FFFBF8] border-[#EFE0DC]'
                  }`}
                >
                  <p className="text-xs font-bold text-[#3D3136]">{langOpt.label}</p>
                  <p className="text-[10px] text-[#7A686E]">{langOpt.sub}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3B. Theme / Color Palette */}
        <div className="space-y-2 pt-1 border-t border-[#F3E4E0]">
          <label className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5">
            <Palette className="w-3.5 h-3.5 text-[#E87A90]" />
            {tr(
              `Giao diện & Chủ đề màu (${THEME_OPTIONS.length} mẫu)`,
              `Appearance & Theme (${THEME_OPTIONS.length} presets)`
            )}
          </label>
          <div className="grid grid-cols-2 gap-2">
            {THEME_OPTIONS.map((themeItem) => {
              const active = appSettings.theme === themeItem.id;
              return (
                <button
                  key={themeItem.id}
                  type="button"
                  onClick={() => onUpdateAppSettings({ ...appSettings, theme: themeItem.id })}
                  className={`p-2.5 rounded-2xl border text-left transition cursor-pointer space-y-1.5 ${
                    active
                      ? 'bg-[#FDF0F3] border-[#E87A90] ring-1 ring-[#E87A90]'
                      : 'bg-[#FFFBF8] border-[#EFE0DC]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <div className="flex items-center gap-1">
                      <span
                        className="w-4 h-4 rounded-full border border-black/15"
                        style={{ backgroundColor: themeItem.swatchBg }}
                      />
                      <span
                        className="w-4 h-4 rounded-full border border-black/15"
                        style={{ backgroundColor: themeItem.swatchPrimary }}
                      />
                      <span
                        className="w-4 h-4 rounded-full border border-black/15"
                        style={{ backgroundColor: themeItem.swatchSecondary }}
                      />
                    </div>
                    {active && <Check className="w-3.5 h-3.5 text-[#D65D76]" />}
                  </div>
                  <p className="text-[11px] font-bold text-[#3D3136] leading-tight">
                    {appSettings.language === 'en' ? themeItem.nameEn : themeItem.nameVi}
                  </p>
                  <p className="text-[10px] text-[#7A686E] leading-tight">
                    {appSettings.language === 'en'
                      ? themeItem.descriptionEn
                      : themeItem.descriptionVi}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3C. App Notifications & Smart Reminders */}
        <div className="space-y-2.5 pt-2 border-t border-[#F3E4E0]">
          <div className="flex items-center justify-between gap-2">
            <label className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5">
              <Bell className="w-3.5 h-3.5 text-[#E87A90]" />
              {tr('Thông báo ứng dụng & Lời nhắc', 'App Notifications & Reminders')}
            </label>
            <button
              type="button"
              onClick={() =>
                onUpdateAppSettings({
                  ...appSettings,
                  reminders: {
                    ...appSettings.reminders,
                    enabled: !appSettings.reminders.enabled,
                  },
                })
              }
              className={`w-11 h-6 rounded-full p-0.5 transition flex items-center cursor-pointer ${
                appSettings.reminders.enabled
                  ? 'bg-[#7BAE9B] justify-end'
                  : 'bg-[#D8C9C3] justify-start'
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-white shadow-xs" />
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={async () => {
                const ok = await sendBrowserNotification(
                  tr('Bé Tí Tẹo · Nhắc nhẹ cho Mẹ 🌸', 'Bé Tí Tẹo · Gentle Reminder 🌸'),
                  tr(
                    `Đừng quên uống đủ ${editWaterGoal || 8} ly nước và vitamin hôm nay cùng ${editBabyName || 'bé'} nhé!`,
                    `Remember to drink ${editWaterGoal || 8} cups of water and take vitamins today with ${editBabyName || 'baby'}!`
                  )
                );
                setNotifyFeedback(
                  ok
                    ? tr(
                        'Đã gửi thông báo thử nghiệm thành công!',
                        'Test notification sent successfully!'
                      )
                    : tr(
                        'Trình duyệt hiện chưa cấp quyền thông báo đẩy (nhưng lời nhắc trong app vẫn luôn hiển thị ở Tổng quan).',
                        'Browser push permission is not enabled yet (in-app reminders still appear on Overview).'
                      )
                );
              }}
              className="px-3 py-1.5 rounded-xl bg-[#EFF7F3] text-[#3F7A61] text-[11px] font-bold cursor-pointer"
            >
              {tr('Thử gửi thông báo', 'Send test notification')}
            </button>
            <span className="text-[10px] text-[#7A686E] self-center">
              {tr(
                'Lời nhắc đang bật sẽ hiện cả ở màn hình Tổng quan.',
                'Active reminders also appear on Overview.'
              )}
            </span>
          </div>

          {notifyFeedback && (
            <p className="text-[11px] text-[#3F7A61] bg-[#EFF7F3] px-3 py-2 rounded-xl">
              {notifyFeedback}
            </p>
          )}

          {appSettings.reminders.enabled && (
            <div className="space-y-2">
              {/* Medicine */}
              <div className="p-3 rounded-2xl bg-[#FAF6F4] border border-[#EFE0DC] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5">
                    <Pill className="w-3.5 h-3.5 text-[#E87A90]" />
                    {tr('Nhắc uống thuốc & Vitamin', 'Medicine & Vitamin Reminder')}
                  </span>
                  <input
                    type="checkbox"
                    checked={appSettings.reminders.medicine.enabled}
                    onChange={(e) =>
                      onUpdateAppSettings({
                        ...appSettings,
                        reminders: {
                          ...appSettings.reminders,
                          medicine: {
                            ...appSettings.reminders.medicine,
                            enabled: e.target.checked,
                          },
                        },
                      })
                    }
                    className="w-4 h-4 accent-[#E87A90] cursor-pointer"
                  />
                </div>
                {appSettings.reminders.medicine.enabled && (
                  <div className="flex items-center justify-between text-[11px] text-[#6E5C63]">
                    <span>{tr('Giờ nhắc hằng ngày:', 'Daily reminder time:')}</span>
                    <input
                      type="time"
                      value={appSettings.reminders.medicine.time}
                      onChange={(e) =>
                        onUpdateAppSettings({
                          ...appSettings,
                          reminders: {
                            ...appSettings.reminders,
                            medicine: {
                              ...appSettings.reminders.medicine,
                              time: e.target.value,
                            },
                          },
                        })
                      }
                      className="px-2 py-1 rounded-lg border border-[#EFE0DC] bg-white text-xs font-mono"
                    />
                  </div>
                )}
              </div>

              {/* Water */}
              <div className="p-3 rounded-2xl bg-[#FAF6F4] border border-[#EFE0DC] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5">
                    <Droplets className="w-3.5 h-3.5 text-[#3A7499]" />
                    {tr('Nhắc uống nước đều đặn', 'Daily Hydration Reminder')}
                  </span>
                  <input
                    type="checkbox"
                    checked={appSettings.reminders.water.enabled}
                    onChange={(e) =>
                      onUpdateAppSettings({
                        ...appSettings,
                        reminders: {
                          ...appSettings.reminders,
                          water: {
                            ...appSettings.reminders.water,
                            enabled: e.target.checked,
                          },
                        },
                      })
                    }
                    className="w-4 h-4 accent-[#7BAE9B] cursor-pointer"
                  />
                </div>
                {appSettings.reminders.water.enabled && (
                  <div className="grid grid-cols-3 gap-1.5 text-[11px] text-[#6E5C63]">
                    <div>
                      <span className="block text-[10px]">{tr('Mỗi (giờ)', 'Every')}</span>
                      <select
                        value={appSettings.reminders.water.intervalHours}
                        onChange={(e) =>
                          onUpdateAppSettings({
                            ...appSettings,
                            reminders: {
                              ...appSettings.reminders,
                              water: {
                                ...appSettings.reminders.water,
                                intervalHours: Number(e.target.value),
                              },
                            },
                          })
                        }
                        className="w-full px-2 py-1 rounded-lg border border-[#EFE0DC] bg-white text-xs"
                      >
                        <option value={1}>{tr('1 giờ', '1 hr')}</option>
                        <option value={2}>{tr('2 giờ', '2 hrs')}</option>
                        <option value={3}>{tr('3 giờ', '3 hrs')}</option>
                      </select>
                    </div>
                    <div>
                      <span className="block text-[10px]">{tr('Từ lúc', 'From')}</span>
                      <input
                        type="time"
                        value={appSettings.reminders.water.startTime}
                        onChange={(e) =>
                          onUpdateAppSettings({
                            ...appSettings,
                            reminders: {
                              ...appSettings.reminders,
                              water: {
                                ...appSettings.reminders.water,
                                startTime: e.target.value,
                              },
                            },
                          })
                        }
                        className="w-full px-1.5 py-1 rounded-lg border border-[#EFE0DC] bg-white text-[11px] font-mono"
                      />
                    </div>
                    <div>
                      <span className="block text-[10px]">{tr('Đến lúc', 'Until')}</span>
                      <input
                        type="time"
                        value={appSettings.reminders.water.endTime}
                        onChange={(e) =>
                          onUpdateAppSettings({
                            ...appSettings,
                            reminders: {
                              ...appSettings.reminders,
                              water: {
                                ...appSettings.reminders.water,
                                endTime: e.target.value,
                              },
                            },
                          })
                        }
                        className="w-full px-1.5 py-1 rounded-lg border border-[#EFE0DC] bg-white text-[11px] font-mono"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Checkup */}
              <div className="p-3 rounded-2xl bg-[#FAF6F4] border border-[#EFE0DC] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5">
                    <CalendarHeart className="w-3.5 h-3.5 text-[#D65D76]" />
                    {tr('Nhắc lịch khám thai & xét nghiệm', 'Prenatal Checkup Reminder')}
                  </span>
                  <input
                    type="checkbox"
                    checked={appSettings.reminders.checkup.enabled}
                    onChange={(e) =>
                      onUpdateAppSettings({
                        ...appSettings,
                        reminders: {
                          ...appSettings.reminders,
                          checkup: {
                            ...appSettings.reminders.checkup,
                            enabled: e.target.checked,
                          },
                        },
                      })
                    }
                    className="w-4 h-4 accent-[#E87A90] cursor-pointer"
                  />
                </div>
                {appSettings.reminders.checkup.enabled && (
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[#6E5C63]">
                    <span>{tr('Nhắc trước lịch hẹn:', 'Remind before:')}</span>
                    <div className="flex items-center gap-1.5">
                      <select
                        value={appSettings.reminders.checkup.daysBefore}
                        onChange={(e) =>
                          onUpdateAppSettings({
                            ...appSettings,
                            reminders: {
                              ...appSettings.reminders,
                              checkup: {
                                ...appSettings.reminders.checkup,
                                daysBefore: Number(e.target.value),
                              },
                            },
                          })
                        }
                        className="px-2 py-1 rounded-lg border border-[#EFE0DC] bg-white text-xs"
                      >
                        <option value={1}>{tr('1 ngày', '1 day')}</option>
                        <option value={2}>{tr('2 ngày', '2 days')}</option>
                        <option value={3}>{tr('3 ngày', '3 days')}</option>
                        <option value={7}>{tr('7 ngày', '7 days')}</option>
                      </select>
                      <input
                        type="time"
                        value={appSettings.reminders.checkup.time}
                        onChange={(e) =>
                          onUpdateAppSettings({
                            ...appSettings,
                            reminders: {
                              ...appSettings.reminders,
                              checkup: {
                                ...appSettings.reminders.checkup,
                                time: e.target.value,
                              },
                            },
                          })
                        }
                        className="px-2 py-1 rounded-lg border border-[#EFE0DC] bg-white text-xs font-mono"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Health */}
              <div className="p-3 rounded-2xl bg-[#FAF6F4] border border-[#EFE0DC] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5">
                    <HeartPulse className="w-3.5 h-3.5 text-[#7BAE9B]" />
                    {tr('Nhắc kiểm tra sức khỏe & Thai máy', 'Health & Kick Count Reminder')}
                  </span>
                  <input
                    type="checkbox"
                    checked={appSettings.reminders.health.enabled}
                    onChange={(e) =>
                      onUpdateAppSettings({
                        ...appSettings,
                        reminders: {
                          ...appSettings.reminders,
                          health: {
                            ...appSettings.reminders.health,
                            enabled: e.target.checked,
                          },
                        },
                      })
                    }
                    className="w-4 h-4 accent-[#7BAE9B] cursor-pointer"
                  />
                </div>
                {appSettings.reminders.health.enabled && (
                  <div className="flex items-center justify-between text-[11px] text-[#6E5C63]">
                    <span>{tr('Giờ nhắc buổi tối:', 'Evening reminder time:')}</span>
                    <input
                      type="time"
                      value={appSettings.reminders.health.time}
                      onChange={(e) =>
                        onUpdateAppSettings({
                          ...appSettings,
                          reminders: {
                            ...appSettings.reminders,
                            health: {
                              ...appSettings.reminders.health,
                              time: e.target.value,
                            },
                          },
                        })
                      }
                      className="px-2 py-1 rounded-lg border border-[#EFE0DC] bg-white text-xs font-mono"
                    />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. ACCOUNT TIER (FREE vs PRE) */}
      <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-[#3D3136] flex items-center gap-1.5">
            <Crown className="w-4 h-4 text-[#F59E0B]" />
            {tr('Gói tài khoản (Mục Gia đình)', 'Account Plan (Family Module)')}
          </h3>
          <span
            className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
              state.premiumPackage?.isPremium
                ? 'bg-[#FFF3CD] text-[#9E521C]'
                : 'bg-[#FAF4F1] text-[#6E5C63]'
            }`}
          >
            {state.premiumPackage?.isPremium
              ? tr('GÓI PRE 👑', 'PREMIUM 👑')
              : tr('MIỄN PHÍ', 'FREE PLAN')}
          </span>
        </div>

        {state.premiumPackage?.isPremium ? (
          <p className="text-xs text-[#3F7A61] bg-[#EFF7F3] px-3 py-2 rounded-xl">
            {tr(
              `Đã kích hoạt Gói Pre (Mã: ${state.premiumPackage.activationCode ?? 'VIP'}). Mẹ có thể sử dụng đầy đủ Phòng Gia Đình 2 chiều.`,
              `Premium active (Code: ${state.premiumPackage.activationCode ?? 'VIP'}). Full 2-way Family Room is unlocked.`
            )}
          </p>
        ) : (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!settingsPreCode.trim()) return;
              setCheckingSettingsPre(true);
              setSettingsPreMsg('');
              try {
                const res = await verifyPreActivationCode(settingsPreCode);
                onActivatePremium({
                  isPremium: true,
                  planType: res.planType,
                  activationCode: res.code,
                  activatedAt: new Date().toISOString(),
                });
                setSettingsPreCode('');
              } catch (err) {
                setSettingsPreMsg(
                  err instanceof Error
                    ? err.message
                    : tr('Mã kích hoạt không hợp lệ.', 'Invalid activation code.')
                );
              } finally {
                setCheckingSettingsPre(false);
              }
            }}
            className="space-y-2"
          >
            <p className="text-xs text-[#6E5C63]">
              {tr(
                'Mục Gia đình (đồng bộ 2 chiều qua 4G/Wi-Fi) thuộc Gói Pre. Nhập mã kích hoạt nếu mẹ đã mua gói:',
                'Family 2-way cloud sync requires a Premium plan. Enter your activation code if purchased:'
              )}
            </p>
            <div className="flex gap-2">
              <input
                type="text"
                value={settingsPreCode}
                onChange={(e) => setSettingsPreCode(e.target.value.toUpperCase())}
                placeholder={tr('Nhập mã kích hoạt Gói Pre...', 'Enter Pre code...')}
                className="flex-1 px-3 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs font-mono uppercase"
              />
              <button
                type="submit"
                disabled={checkingSettingsPre}
                className="px-3 py-2 rounded-xl bg-[#F59E0B] text-white text-xs font-bold cursor-pointer disabled:opacity-60"
              >
                {tr('Kích hoạt', 'Unlock')}
              </button>
            </div>
            {settingsPreMsg && (
              <p className="text-[11px] text-[#C94A4A] bg-[#FDECEC] px-3 py-1.5 rounded-xl">
                {settingsPreMsg}
              </p>
            )}
          </form>
        )}
      </section>

      {/* 5. INSTALL AS MOBILE APP */}
      <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] space-y-2.5">
        <h3 className="text-sm font-bold text-[#3D3136] flex items-center gap-1.5">
          <Smartphone className="w-4 h-4 text-[#E87A90]" />
          {tr('Cài đặt thành App trên điện thoại', 'Install App on Phone')}
        </h3>
        {installPrompt && !installDone ? (
          <button
            type="button"
            onClick={handleInstallPwa}
            className="w-full py-2.5 rounded-2xl bg-[#E87A90] hover:bg-[#DC667E] text-white text-xs font-bold cursor-pointer"
          >
            {tr('Cài đặt ứng dụng Bé Tí Tẹo ngay', 'Install Bé Tí Tẹo App Now')}
          </button>
        ) : installDone ? (
          <p className="text-xs text-[#3F7A61] bg-[#EFF7F3] px-3 py-2 rounded-xl font-semibold">
            {tr(
              'Đã gửi yêu cầu cài đặt ứng dụng lên màn hình chính!',
              'Home screen installation request sent!'
            )}
          </p>
        ) : null}
        <div className="text-xs text-[#6E5C63] space-y-2 bg-[#FFF9F6] rounded-2xl p-3 border border-[#F5E7E3]">
          <div className="flex items-center justify-between gap-2 bg-white px-2.5 py-2 rounded-xl border border-[#F1E0DC]">
            <a
              href={webAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-mono text-[#D65D76] truncate flex items-center gap-1 hover:underline"
            >
              <ExternalLink className="w-3 h-3 shrink-0" />
              <span className="truncate">{webAppUrl}</span>
            </a>
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(webAppUrl);
                  setCopiedWebUrl(true);
                  setTimeout(() => setCopiedWebUrl(false), 2000);
                } catch {
                  // Ignore clipboard restrictions
                }
              }}
              className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#FDF0F3] text-[#D65D76] font-bold text-[11px] cursor-pointer"
            >
              {copiedWebUrl ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              {copiedWebUrl ? tr('Đã chép', 'Copied') : tr('Chép link', 'Copy')}
            </button>
          </div>
          <p>
            <span className="font-bold text-[#3D3136]">iPhone / iPad (Safari):</span>{' '}
            {tr(
              'Mở link trên bằng Safari → bấm Chia sẻ → chọn Thêm vào Màn hình chính (Add to Home Screen) để dùng toàn màn hình.',
              'Open the link in Safari → tap Share → select Add to Home Screen for full-screen app mode.'
            )}
          </p>
          <p>
            <span className="font-bold text-[#3D3136]">Android:</span>{' '}
            {tr(
              'Cài trực tiếp từ file .apk hoặc mở link bằng Chrome → menu ⋮ → Cài đặt ứng dụng / Thêm vào Màn hình chính.',
              'Install directly from the .apk file or open in Chrome → menu ⋮ → Install app / Add to Home Screen.'
            )}
          </p>
        </div>
      </section>

      {/* 6. BACKUP & RESET */}
      <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] space-y-2.5">
        <h3 className="text-sm font-bold text-[#3D3136]">
          {tr('Sao lưu & Dữ liệu thiết bị', 'Backup & Device Data')}
        </h3>
        <p className="text-xs text-[#7A686E]">
          {tr(
            'Toàn bộ dữ liệu được lưu an toàn trực tiếp trên trình duyệt của bạn (LocalStorage). Mẹ có thể xuất tệp JSON để sao lưu khi đổi máy.',
            'All data is safely stored locally on your device. Export a JSON file anytime to back up before switching phones.'
          )}
        </p>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleExportJson}
            className="py-2.5 px-3 rounded-2xl bg-[#EFF7F3] text-[#3F7A61] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Download className="w-4 h-4" /> {tr('Xuất JSON', 'Export JSON')}
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="py-2.5 px-3 rounded-2xl bg-[#EEF5FA] text-[#3A7499] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Upload className="w-4 h-4" /> {tr('Nhập JSON', 'Import JSON')}
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleImportFile}
            className="hidden"
          />
        </div>

        {backupMessage && (
          <p className="text-xs text-[#4C826D] bg-[#EFF7F3] px-3 py-2 rounded-xl">
            {backupMessage}
          </p>
        )}

        <div className="pt-2 border-t border-[#F3E4E0] flex gap-2">
          <button
            type="button"
            onClick={onLoadDemo}
            className="flex-1 py-2 rounded-xl bg-[#FAF2EE] text-[#6E5C63] text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" /> {tr('Nạp dữ liệu mẫu', 'Load sample data')}
          </button>
          <button
            type="button"
            onClick={onResetAll}
            className="flex-1 py-2 rounded-xl bg-[#FDECEC] text-[#BA3E3E] text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> {tr('Đặt lại từ đầu', 'Reset all')}
          </button>
        </div>
      </section>
    </div>
  );
};
