import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Apple,
  ArrowRight,
  Baby,
  Bell,
  Building2,
  CalendarHeart,
  Check,
  CheckCircle2,
  Circle,
  Copy,
  Crown,
  Download,
  Droplets,
  ExternalLink,
  Globe,
  HeartPulse,
  Hospital,
  Luggage,
  MapPin,
  Palette,
  Pill,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
  Settings,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Syringe,
  Trash2,
  Upload,
  UserRound,
} from 'lucide-react';
import {
  MATERNITY_INSURANCES,
  MATERNITY_VACCINES,
} from '../data/benefitsData';
import {
  FOOD_CATEGORIES,
  NUTRITION_GUIDE,
  type FoodCategory,
} from '../data/handbookData';
import {
  getProvincesForRegion,
  HOSPITAL_MATERNITY_PACKAGES,
  HOSPITAL_REGIONS,
  HOSPITAL_TIERS,
  mergeHospitalPackagesWithLiveRates,
  type HospitalRegion,
  type HospitalTier,
  type LiveHospitalRatesFeed,
} from '../data/hospitalPackagesData';
import {
  GENDER_LABELS,
  sendBrowserNotification,
  THEME_OPTIONS,
  UI_COPY,
} from '../utils/appPreferences';
import { fetchLiveHospitalRates, verifyPreActivationCode } from '../utils/firebaseSync';
import { useAppLanguage } from '../utils/i18n';
import type {
  AppSettings,
  BabyGender,
  ChecklistItem,
  DateInputMode,
  PregnancyAppState,
  PregnancyProfile,
  PremiumPackageState,
} from '../types/pregnancy';

interface HandbookTabProps {
  state: PregnancyAppState;
  profile: PregnancyProfile;
  appSettings: AppSettings;
  requestedSubTab?: 'settings' | null;
  onConsumeRequestedSubTab?: () => void;
  onToggleChecklist: (id: string) => void;
  onAddChecklistItem: (item: ChecklistItem) => void;
  onDeleteChecklistItem: (id: string) => void;
  onUpdateProfile: (next: PregnancyProfile) => void;
  onUpdateAppSettings: (next: AppSettings) => void;
  onActivatePremium: (next: PremiumPackageState) => void;
  onEditProfile: () => void;
  onImportState: (next: PregnancyAppState) => void;
  onLoadDemo: () => void;
  onResetAll: () => void;
}

const CATEGORY_LABELS: Record<ChecklistItem['category'], string> = {
  documents: 'Giấy tờ & Hồ sơ',
  mom: 'Đồ cho Mẹ',
  baby: 'Đồ cho Bé',
  support: 'Cho Người nhà',
};

export const HandbookTab: React.FC<HandbookTabProps> = ({
  state,
  profile,
  appSettings,
  requestedSubTab,
  onConsumeRequestedSubTab,
  onToggleChecklist,
  onAddChecklistItem,
  onDeleteChecklistItem,
  onUpdateProfile,
  onUpdateAppSettings,
  onActivatePremium,
  onEditProfile,
  onImportState,
  onLoadDemo,
  onResetAll,
}) => {
  const { tr } = useAppLanguage();
  const [subTab, setSubTab] = useState<'nutrition' | 'benefits' | 'hospitals' | 'bag' | 'settings'>('nutrition');

  useEffect(() => {
    if (requestedSubTab === 'settings') {
      setSubTab('settings');
      onConsumeRequestedSubTab?.();
    }
  }, [requestedSubTab, onConsumeRequestedSubTab]);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | FoodCategory>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'recommended' | 'limit' | 'avoid'>('all');
  const [benefitsFilter, setBenefitsFilter] = useState<'all' | 'insurance' | 'vaccine'>('all');
  const [benefitsSearch, setBenefitsSearch] = useState('');
  const [hospitalSearch, setHospitalSearch] = useState('');
  const [regionFilter, setRegionFilter] = useState<'all' | HospitalRegion>('all');
  const [provinceFilter, setProvinceFilter] = useState<string>('all');
  const [tierFilter, setTierFilter] = useState<'all' | HospitalTier>('all');
  const [liveRatesFeed, setLiveRatesFeed] = useState<LiveHospitalRatesFeed | null>(null);
  const [loadingRates, setLoadingRates] = useState(false);
  const [ratesSyncStatus, setRatesSyncStatus] = useState<'idle' | 'live' | 'offline'>('idle');

  // Inline Baby & Mom Settings form state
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

  const tabLabels = UI_COPY[appSettings.language].handbookTabs;

  const [newItemLabel, setNewItemLabel] = useState('');
  const [newItemCat, setNewItemCat] = useState<ChecklistItem['category']>('mom');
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

  const filteredNutrition = useMemo(() => {
    const q = search.trim().toLowerCase();
    return NUTRITION_GUIDE.filter((item) => {
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.detail.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.nutrients.some((n) => n.toLowerCase().includes(q))
      );
    });
  }, [search, categoryFilter, statusFilter]);

  const filteredInsurances = useMemo(() => {
    const q = benefitsSearch.trim().toLowerCase();
    if (!q) return MATERNITY_INSURANCES;
    return MATERNITY_INSURANCES.filter((ins) =>
      [ins.title, ins.badge, ins.whoNeeds, ins.contributionRule, ins.importantNote, ...ins.benefits]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }, [benefitsSearch]);

  const filteredVaccines = useMemo(() => {
    const q = benefitsSearch.trim().toLowerCase();
    if (!q) return MATERNITY_VACCINES;
    return MATERNITY_VACCINES.filter((vac) =>
      [vac.name, vac.timingLabel, vac.doses, vac.protection, vac.notes]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }, [benefitsSearch]);

  const refreshHospitalRates = useCallback(async () => {
    setLoadingRates(true);
    try {
      const feed = await fetchLiveHospitalRates();
      if (feed) {
        setLiveRatesFeed(feed);
        setRatesSyncStatus('live');
      } else {
        setRatesSyncStatus('offline');
      }
    } catch {
      setRatesSyncStatus('offline');
    } finally {
      setLoadingRates(false);
    }
  }, []);

  useEffect(() => {
    if (subTab === 'hospitals' && ratesSyncStatus === 'idle') {
      refreshHospitalRates();
    }
  }, [subTab, ratesSyncStatus, refreshHospitalRates]);

  const mergedHospitals = useMemo(
    () => mergeHospitalPackagesWithLiveRates(HOSPITAL_MATERNITY_PACKAGES, liveRatesFeed),
    [liveRatesFeed]
  );

  const availableProvinces = useMemo(
    () => getProvincesForRegion(regionFilter, mergedHospitals),
    [regionFilter, mergedHospitals]
  );

  const filteredHospitals = useMemo(() => {
    const q = hospitalSearch.trim().toLowerCase();
    return mergedHospitals.filter((hosp) => {
      if (regionFilter !== 'all' && hosp.region !== regionFilter) return false;
      if (provinceFilter !== 'all' && hosp.province !== provinceFilter) return false;
      if (tierFilter !== 'all' && hosp.type !== tierFilter) return false;
      if (!q) return true;
      return [
        hosp.hospitalName,
        hosp.region,
        hosp.province,
        hosp.city,
        hosp.type,
        hosp.priceReference,
        hosp.priceBreakdown.normalBirth,
        hosp.priceBreakdown.cSection,
        hosp.priceBreakdown.extraServices,
        hosp.insuranceSupport,
        hosp.highlight,
        ...hosp.packages,
        ...hosp.includedItems,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [mergedHospitals, hospitalSearch, regionFilter, provinceFilter, tierFilter]);

  const checkedBagCount = state.hospitalChecklist.filter((c) => c.checked).length;
  const bagProgress =
    state.hospitalChecklist.length > 0
      ? Math.round((checkedBagCount / state.hospitalChecklist.length) * 100)
      : 0;

  const handleAddBagItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemLabel.trim()) return;
    onAddChecklistItem({
      id: `bag-${Date.now()}`,
      label: newItemLabel.trim(),
      category: newItemCat,
      checked: false,
      isCustom: true,
    });
    setNewItemLabel('');
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `betiteo-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupMessage('Đã tải xuống tệp sao lưu dữ liệu thai kỳ.');
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as PregnancyAppState;
        if (!parsed || typeof parsed !== 'object' || !parsed.profile) {
          setBackupMessage('Tệp JSON không đúng định dạng dữ liệu Bé Tí Tẹo.');
          return;
        }
        onImportState(parsed);
        setBackupMessage('Khôi phục dữ liệu thành công!');
      } catch {
        setBackupMessage('Không thể đọc tệp sao lưu. Vui lòng kiểm tra lại.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-4 pb-4">
      <div className="grid grid-cols-5 gap-1 p-1.5 bg-[#F5E9E4] rounded-2xl">
        <button
          type="button"
          onClick={() => setSubTab('nutrition')}
          className={`py-1.5 px-0.5 rounded-xl text-[10px] font-bold flex flex-col items-center justify-center gap-0.5 cursor-pointer transition whitespace-nowrap ${
            subTab === 'nutrition' ? 'bg-white text-[#D65D76] shadow-xs' : 'text-[#6E5C63]'
          }`}
        >
          <Apple className="w-3.5 h-3.5 shrink-0" />
          <span>{tabLabels.nutrition}</span>
        </button>
        <button
          type="button"
          onClick={() => setSubTab('benefits')}
          className={`py-1.5 px-0.5 rounded-xl text-[10px] font-bold flex flex-col items-center justify-center gap-0.5 cursor-pointer transition whitespace-nowrap ${
            subTab === 'benefits' ? 'bg-white text-[#D65D76] shadow-xs' : 'text-[#6E5C63]'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
          <span>{tabLabels.benefits}</span>
        </button>
        <button
          type="button"
          onClick={() => setSubTab('hospitals')}
          className={`py-1.5 px-0.5 rounded-xl text-[10px] font-bold flex flex-col items-center justify-center gap-0.5 cursor-pointer transition whitespace-nowrap ${
            subTab === 'hospitals' ? 'bg-white text-[#D65D76] shadow-xs' : 'text-[#6E5C63]'
          }`}
        >
          <Hospital className="w-3.5 h-3.5 shrink-0" />
          <span>{tabLabels.hospitals}</span>
        </button>
        <button
          type="button"
          onClick={() => setSubTab('bag')}
          className={`py-1.5 px-0.5 rounded-xl text-[10px] font-bold flex flex-col items-center justify-center gap-0.5 cursor-pointer transition whitespace-nowrap ${
            subTab === 'bag' ? 'bg-white text-[#D65D76] shadow-xs' : 'text-[#6E5C63]'
          }`}
        >
          <Luggage className="w-3.5 h-3.5 shrink-0" />
          <span>{tabLabels.bag}</span>
        </button>
        <button
          type="button"
          onClick={() => setSubTab('settings')}
          className={`py-1.5 px-0.5 rounded-xl text-[10px] font-bold flex flex-col items-center justify-center gap-0.5 cursor-pointer transition whitespace-nowrap ${
            subTab === 'settings' ? 'bg-white text-[#D65D76] shadow-xs' : 'text-[#6E5C63]'
          }`}
        >
          <Settings className="w-3.5 h-3.5 shrink-0" />
          <span>{tabLabels.settings}</span>
        </button>
      </div>

      {subTab === 'nutrition' && (
        <div className="space-y-3">
          <div className="bg-gradient-to-r from-[#FDF0F3] to-[#EFF7F3] rounded-2xl px-3.5 py-2.5 border border-[#F3E4E0] flex items-center justify-between">
            <div>
              <h3 className="text-xs font-bold text-[#3D3136]">
                {tr('Thư viện thực phẩm mẹ bầu', 'Pregnancy Nutrition Library')}
              </h3>
              <p className="text-[11px] text-[#6E5C63]">
                {tr(
                  `Hoa quả · Rau củ · Nấm · Thịt cá · Sữa & Đồ uống (${NUTRITION_GUIDE.length} mục)`,
                  `Fruits · Veggies · Mushrooms · Meat & Fish · Dairy (${NUTRITION_GUIDE.length} items)`
                )}
              </p>
            </div>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-[#9A878E] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={tr(
                'Tìm hoa quả, rau củ Việt Nam, nấm, thịt cá, chất dinh dưỡng...',
                'Search fruits, veggies, mushrooms, meat, nutrients...'
              )}
              className="w-full pl-9 pr-4 py-2.5 rounded-2xl border border-[#EFE0DC] bg-white text-xs focus:outline-none focus:border-[#E87A90]"
            />
          </div>

          {/* Food group filter */}
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setCategoryFilter('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition ${
                categoryFilter === 'all'
                  ? 'bg-[#7BAE9B] text-white'
                  : 'bg-white text-[#6E5C63] border border-[#EFE0DC]'
              }`}
            >
              {tr('Tất cả nhóm', 'All groups')} ({NUTRITION_GUIDE.length})
            </button>
            {FOOD_CATEGORIES.map((cat) => {
              const count = NUTRITION_GUIDE.filter((n) => n.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition ${
                    categoryFilter === cat
                      ? 'bg-[#7BAE9B] text-white'
                      : 'bg-white text-[#6E5C63] border border-[#EFE0DC]'
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          {/* Safety status filter */}
          <div className="flex gap-1.5 flex-wrap">
            {(
              [
                { id: 'all', label: 'Mọi mức độ' },
                { id: 'recommended', label: 'Nên ăn' },
                { id: 'limit', label: 'Hạn chế' },
                { id: 'avoid', label: 'Cần tránh' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setStatusFilter(f.id)}
                className={`px-3 py-1 rounded-full text-[11px] font-bold cursor-pointer transition ${
                  statusFilter === f.id
                    ? 'bg-[#E87A90] text-white'
                    : 'bg-white text-[#6E5C63] border border-[#EFE0DC]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="space-y-2.5">
            {filteredNutrition.length === 0 ? (
              <div className="bg-white rounded-3xl p-6 text-center border border-[#F3E4E0] text-xs text-[#7A686E]">
                Không tìm thấy thực phẩm phù hợp với từ khóa hoặc bộ lọc hiện tại.
              </div>
            ) : (
              filteredNutrition.map((item) => {
                const badge =
                  item.status === 'recommended'
                    ? { label: 'Nên ăn', cls: 'bg-[#E8F5EE] text-[#3F7A61]' }
                    : item.status === 'limit'
                      ? { label: 'Hạn chế', cls: 'bg-[#FFF3E0] text-[#AD6B24]' }
                      : { label: 'Cần tránh', cls: 'bg-[#FDECEC] text-[#BA3E3E]' };

                return (
                  <div
                    key={item.id}
                    className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <span className="w-10 h-10 rounded-2xl bg-[#FFF6F2] border border-[#F5E4DD] flex items-center justify-center text-xl shrink-0">
                          {item.emoji}
                        </span>
                        <div className="min-w-0">
                          <span className="text-[10px] font-bold text-[#8A777D]">
                            {item.category}
                          </span>
                          <h4 className="text-sm font-bold text-[#3D3136] leading-snug">
                            {item.name}
                          </h4>
                        </div>
                      </div>
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0 ${badge.cls}`}>
                        {badge.label}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {item.nutrients.map((nut) => (
                        <span
                          key={nut}
                          className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#FAF4F1] text-[#6E5C63]"
                        >
                          {nut}
                        </span>
                      ))}
                    </div>

                    <p className="text-xs font-semibold text-[#5D4B52]">{item.summary}</p>
                    <p className="text-xs text-[#7A686E] leading-relaxed">{item.detail}</p>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {subTab === 'benefits' && (
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-[#FDF0F3] via-[#FFF6F1] to-[#EFF7F3] rounded-3xl p-4 border border-[#F3E4E0]">
            <h3 className="text-sm font-bold text-[#3D3136] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#D65D76]" />
              {tr('Quyền lợi bảo hiểm & vắc-xin mẹ bầu', 'Maternity Insurance & Vaccines')}
            </h3>
            <p className="text-xs text-[#6E5C63] mt-1 leading-relaxed">
              {tr(
                'Tổng hợp đầy đủ các loại bảo hiểm cần đóng (BHYT, BHXH cho Mẹ & Bố, BH thai sản thương mại) và lịch tiêm vắc-xin bảo vệ hai mẹ con.',
                'Summary of social & health insurance requirements (Mom & Dad) plus recommended pregnancy vaccines.'
              )}
            </p>
            <button
              type="button"
              onClick={() => setSubTab('hospitals')}
              className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#F2D5DD] text-[#C84E68] text-xs font-bold cursor-pointer hover:bg-[#FDF0F3]"
            >
              <Hospital className="w-3.5 h-3.5" />
              {tr(
                `Xem ${HOSPITAL_MATERNITY_PACKAGES.length} gói thai sản bệnh viện Bắc – Trung – Nam`,
                `Browse ${HOSPITAL_MATERNITY_PACKAGES.length} hospital maternity packages nationwide`
              )}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-[#9A878E] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={benefitsSearch}
              onChange={(e) => setBenefitsSearch(e.target.value)}
              placeholder={tr(
                'Tìm BHYT, BHXH, 270 ngày, Uốn ván, Tdap, RSV, Cúm...',
                'Search BHYT, BHXH, Tetanus, Tdap, RSV, Flu...'
              )}
              className="w-full pl-9 pr-4 py-2.5 rounded-2xl border border-[#EFE0DC] bg-white text-xs focus:outline-none focus:border-[#E87A90]"
            />
          </div>

          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {(
              [
                { id: 'all', label: tr('Tất cả quyền lợi', 'All benefits') },
                { id: 'insurance', label: `${tr('Bảo hiểm', 'Insurance')} (${MATERNITY_INSURANCES.length})` },
                { id: 'vaccine', label: `${tr('Vắc-xin', 'Vaccines')} (${MATERNITY_VACCINES.length})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setBenefitsFilter(tab.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition ${
                  benefitsFilter === tab.id
                    ? 'bg-[#7BAE9B] text-white'
                    : 'bg-white text-[#6E5C63] border border-[#EFE0DC]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* 1. Insurance Section */}
          {(benefitsFilter === 'all' || benefitsFilter === 'insurance') && (
            <section className="space-y-2.5">
              <h4 className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5 px-1">
                <ShieldCheck className="w-4 h-4 text-[#E87A90]" />
                Các loại bảo hiểm cần đóng &amp; quyền lợi ({filteredInsurances.length})
              </h4>
              {filteredInsurances.length === 0 ? (
                <p className="bg-white rounded-2xl p-4 text-center text-xs text-[#8A777D] border border-[#F3E4E0]">
                  Không tìm thấy mục bảo hiểm phù hợp.
                </p>
              ) : (
                filteredInsurances.map((ins) => {
                  const badgeStyle =
                    ins.badgeTone === 'required'
                      ? 'bg-[#FDF0F3] text-[#C84E68]'
                      : ins.badgeTone === 'timing'
                        ? 'bg-[#FFF3E0] text-[#AD6B24]'
                        : 'bg-[#EFF7F3] text-[#3F7A61]';
                  return (
                    <div
                      key={ins.id}
                      className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h5 className="text-sm font-bold text-[#3D3136] leading-snug">
                          {ins.title}
                        </h5>
                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0 ${badgeStyle}`}>
                          {ins.badge}
                        </span>
                      </div>
                      <p className="text-xs text-[#6E5C63]">
                        <span className="font-bold text-[#3D3136]">Đối tượng:</span> {ins.whoNeeds}
                      </p>
                      <div className="bg-[#FFF9F6] rounded-2xl p-2.5 border border-[#F5E7E3] text-xs text-[#5D4B52]">
                        <span className="font-bold text-[#B85C38]">Điều kiện đóng:</span>{' '}
                        {ins.contributionRule}
                      </div>
                      <ul className="space-y-1 text-xs text-[#5D4B52]">
                        {ins.benefits.map((b) => (
                          <li key={b} className="flex items-start gap-1.5 leading-relaxed">
                            <span className="text-[#7BAE9B] font-bold mt-0.5">✓</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="text-[11px] text-[#7A686E] bg-[#FAF6F4] px-3 py-2 rounded-xl">
                        <span className="font-bold text-[#3D3136]">Lưu ý:</span> {ins.importantNote}
                      </p>
                    </div>
                  );
                })
              )}
            </section>
          )}

          {/* 2. Vaccines Section */}
          {(benefitsFilter === 'all' || benefitsFilter === 'vaccine') && (
            <section className="space-y-2.5">
              <h4 className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5 px-1">
                <Syringe className="w-4 h-4 text-[#7BAE9B]" />
                Các mũi vắc-xin cần tiêm trong thai kỳ ({filteredVaccines.length})
              </h4>
              {filteredVaccines.length === 0 ? (
                <p className="bg-white rounded-2xl p-4 text-center text-xs text-[#8A777D] border border-[#F3E4E0]">
                  Không tìm thấy mục vắc-xin phù hợp.
                </p>
              ) : (
                filteredVaccines.map((vac) => {
                  const statusBadge =
                    vac.status === 'essential'
                      ? { label: 'Bắt buộc / Chuẩn Bộ Y tế', cls: 'bg-[#FDF0F3] text-[#C84E68]' }
                      : vac.status === 'recommended'
                        ? { label: 'Khuyến khích tiêm', cls: 'bg-[#E8F5EE] text-[#3F7A61]' }
                        : { label: 'Tránh khi đang bầu', cls: 'bg-[#FDECEC] text-[#BA3E3E]' };
                  return (
                    <div
                      key={vac.id}
                      className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <span className="text-[10px] font-bold text-[#7BAE9B] uppercase">
                            {vac.timingLabel}
                          </span>
                          <h5 className="text-sm font-bold text-[#3D3136] leading-snug mt-0.5">
                            {vac.name}
                          </h5>
                        </div>
                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0 ${statusBadge.cls}`}>
                          {statusBadge.label}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-[#5D4B52]">{vac.doses}</p>
                      <p className="text-xs text-[#6E5C63] leading-relaxed">{vac.protection}</p>
                      <p className="text-[11px] text-[#7A686E] bg-[#FFF9F6] px-3 py-2 rounded-xl border border-[#F5E7E3]">
                        {vac.notes}
                      </p>
                    </div>
                  );
                })
              )}
            </section>
          )}
        </div>
      )}

      {subTab === 'hospitals' && (
        <div className="space-y-3.5">
          <div className="bg-gradient-to-r from-[#EEF5FA] via-[#FDF0F3] to-[#EFF7F3] rounded-3xl p-4 border border-[#F3E4E0] space-y-2">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-sm font-bold text-[#3D3136] flex items-center gap-1.5">
                <Hospital className="w-4 h-4 text-[#D65D76] shrink-0" />
                {tr(
                  'Gói thai sản bệnh viện uy tín (Bắc – Trung – Nam)',
                  'Hospital Maternity Packages (North – Central – South)'
                )}
              </h3>
              <button
                type="button"
                onClick={refreshHospitalRates}
                disabled={loadingRates}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white border border-[#E4D6D1] text-[#3F7A61] text-[10px] font-bold shrink-0 cursor-pointer disabled:opacity-60"
              >
                <RefreshCw className={`w-3 h-3 ${loadingRates ? 'animate-spin' : ''}`} />
                {tr('Cập nhật giá', 'Refresh')}
              </button>
            </div>
            <p className="text-xs text-[#6E5C63] leading-relaxed">
              Chọn <span className="font-bold text-[#3D3136]">Miền → Tỉnh/Thành phố → Bệnh viện</span> để xem bảng giá tham khảo, quyền lợi từng gói và bảo lãnh bảo hiểm ({mergedHospitals.length} cơ sở).
            </p>
            <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
              <span
                className={`px-2 py-0.5 rounded-full font-bold ${
                  ratesSyncStatus === 'live'
                    ? 'bg-[#E8F5EE] text-[#2F6A52]'
                    : 'bg-white/80 text-[#6E5C63]'
                }`}
              >
                {ratesSyncStatus === 'live' && liveRatesFeed?.syncedAt
                  ? `Đồng bộ trực tuyến · ${new Date(liveRatesFeed.syncedAt).toLocaleDateString('vi-VN')}`
                  : 'Bảng giá chuẩn tham khảo 12/2026'}
              </span>
              {liveRatesFeed?.sourceNote && (
                <span className="text-[#7A686E]">{liveRatesFeed.sourceNote}</span>
              )}
            </div>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-[#9A878E] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={hospitalSearch}
              onChange={(e) => setHospitalSearch(e.target.value)}
              placeholder="Tìm Bắc Ninh, Hà Nội, Từ Dũ, Đà Nẵng, Cần Thơ, sinh mổ..."
              className="w-full pl-9 pr-4 py-2.5 rounded-2xl border border-[#EFE0DC] bg-white text-xs focus:outline-none focus:border-[#E87A90]"
            />
          </div>

          {/* Step 1: Region filter */}
          <div className="space-y-1.5">
            <p className="text-[10px] font-bold uppercase text-[#8A777D] px-1">
              1. Chọn Vùng miền
            </p>
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => {
                  setRegionFilter('all');
                  setProvinceFilter('all');
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition ${
                  regionFilter === 'all'
                    ? 'bg-[#7BAE9B] text-white'
                    : 'bg-white text-[#6E5C63] border border-[#EFE0DC]'
                }`}
              >
                Tất cả miền ({mergedHospitals.length})
              </button>
              {HOSPITAL_REGIONS.map((reg) => {
                const count = mergedHospitals.filter((h) => h.region === reg).length;
                return (
                  <button
                    key={reg}
                    type="button"
                    onClick={() => {
                      setRegionFilter(reg);
                      setProvinceFilter('all');
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition ${
                      regionFilter === reg
                        ? 'bg-[#7BAE9B] text-white'
                        : 'bg-white text-[#6E5C63] border border-[#EFE0DC]'
                    }`}
                  >
                    {reg} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Province sub-tabs within selected region */}
          <div className="space-y-1.5 bg-[#FFF9F6] p-2.5 rounded-2xl border border-[#F5E7E3]">
            <p className="text-[10px] font-bold uppercase text-[#B85C38] px-1">
              2. Tab nhỏ Tỉnh / Thành phố {regionFilter !== 'all' ? `(${regionFilter})` : '(Cả nước)'}
            </p>
            <div className="flex gap-1.5 overflow-x-auto pb-0.5">
              <button
                type="button"
                onClick={() => setProvinceFilter('all')}
                className={`px-2.5 py-1 rounded-xl text-[11px] font-bold whitespace-nowrap cursor-pointer transition ${
                  provinceFilter === 'all'
                    ? 'bg-[#D65D76] text-white'
                    : 'bg-white text-[#5D4B52] border border-[#EFE0DC]'
                }`}
              >
                Tất cả tỉnh ({availableProvinces.reduce((s, p) => s + p.count, 0)})
              </button>
              {availableProvinces.map((p) => (
                <button
                  key={p.province}
                  type="button"
                  onClick={() => setProvinceFilter(p.province)}
                  className={`px-2.5 py-1 rounded-xl text-[11px] font-bold whitespace-nowrap cursor-pointer transition ${
                    provinceFilter === p.province
                      ? 'bg-[#D65D76] text-white'
                      : 'bg-white text-[#5D4B52] border border-[#EFE0DC]'
                  }`}
                >
                  {p.province} ({p.count})
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Tier filter */}
          <div className="flex gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={() => setTierFilter('all')}
              className={`px-3 py-1 rounded-full text-[11px] font-bold cursor-pointer transition ${
                tierFilter === 'all'
                  ? 'bg-[#E87A90] text-white'
                  : 'bg-white text-[#6E5C63] border border-[#EFE0DC]'
              }`}
            >
              Mọi mô hình
            </button>
            {HOSPITAL_TIERS.map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setTierFilter(tier)}
                className={`px-3 py-1 rounded-full text-[11px] font-bold cursor-pointer transition ${
                  tierFilter === tier
                    ? 'bg-[#E87A90] text-white'
                    : 'bg-white text-[#6E5C63] border border-[#EFE0DC]'
                }`}
              >
                {tier}
              </button>
            ))}
          </div>

          {/* Breadcrumb indicator */}
          <p className="text-[11px] text-[#7A686E] px-1">
            Đang hiển thị: <span className="font-bold text-[#3D3136]">{regionFilter === 'all' ? 'Tất cả miền' : regionFilter}</span>
            {' → '}
            <span className="font-bold text-[#D65D76]">{provinceFilter === 'all' ? 'Tất cả tỉnh/TP' : provinceFilter}</span>
            {' · '}
            <span className="font-bold">{filteredHospitals.length} bệnh viện</span>
          </p>

          <div className="space-y-3">
            {filteredHospitals.length === 0 ? (
              <div className="bg-white rounded-3xl p-6 text-center border border-[#F3E4E0] text-xs text-[#7A686E]">
                Không tìm thấy bệnh viện phù hợp với bộ lọc hiện tại.
              </div>
            ) : (
              filteredHospitals.map((hosp) => (
                <div
                  key={hosp.id}
                  className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold text-[#8A777D]">
                        <span className="inline-flex items-center gap-0.5 text-[#D65D76]">
                          <MapPin className="w-3 h-3" /> {hosp.region} · {hosp.province}
                        </span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1">
                          <Building2 className="w-3 h-3 text-[#7BAE9B]" /> {hosp.city}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-[#3D3136] leading-snug mt-0.5">
                        {hosp.hospitalName}
                      </h4>
                    </div>
                    <span
                      className={`text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0 ${
                        hosp.type === 'Công lập tuyến đầu'
                          ? 'bg-[#EEF5FA] text-[#3A7499]'
                          : hosp.type === 'Bán công / Chuyên khoa'
                            ? 'bg-[#FFF3E0] text-[#AD6B24]'
                            : 'bg-[#FDF0F3] text-[#C84E68]'
                      }`}
                    >
                      {hosp.type}
                    </span>
                  </div>

                  {/* Detailed structured reference pricing box */}
                  <div className="bg-[#FFF8F2] border border-[#F5E1D0] rounded-2xl p-3 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold text-[#9E521C]">
                        Giá tham khảo các gói
                      </span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white text-[#8A6240] border border-[#F1DAC5]">
                        Cập nhật: {hosp.priceBreakdown.updatedAt}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#5D4B52] space-y-1">
                      <p>
                        <span className="font-bold text-[#3D3136]">• Sinh thường:</span>{' '}
                        {hosp.priceBreakdown.normalBirth}
                      </p>
                      <p>
                        <span className="font-bold text-[#3D3136]">• Sinh mổ:</span>{' '}
                        {hosp.priceBreakdown.cSection}
                      </p>
                      <p>
                        <span className="font-bold text-[#3D3136]">• Phòng &amp; dịch vụ:</span>{' '}
                        {hosp.priceBreakdown.extraServices}
                      </p>
                    </div>
                    {hosp.priceBreakdown.promoNote && (
                      <p className="text-[10px] font-semibold text-[#C84E68] bg-[#FDF0F3] px-2.5 py-1 rounded-xl">
                        Ưu đãi / Lưu ý gói: {hosp.priceBreakdown.promoNote}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {hosp.packages.map((pkg) => (
                      <span
                        key={pkg}
                        className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-[#FAF4F1] text-[#5D4B52]"
                      >
                        {pkg}
                      </span>
                    ))}
                  </div>

                  <ul className="space-y-1 text-xs text-[#5D4B52]">
                    {hosp.includedItems.map((item) => (
                      <li key={item} className="flex items-start gap-1.5 leading-relaxed">
                        <span className="text-[#E87A90] font-bold mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="text-[11px] text-[#3F7A61] bg-[#EFF7F3] px-3 py-2 rounded-xl">
                    <span className="font-bold">Bảo hiểm áp dụng:</span> {hosp.insuranceSupport}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    <p className="text-[11px] text-[#7A686E] italic flex-1">{hosp.highlight}</p>
                    <a
                      href={hosp.priceBreakdown.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#FAF2EE] hover:bg-[#F3E4DE] text-[#D65D76] text-[10px] font-bold"
                    >
                      Trang gốc <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>

          <section className="bg-[#FAF6F4] rounded-3xl p-4 border border-[#EFE2DD] space-y-1.5 text-xs text-[#5D4B52]">
            <h4 className="font-bold text-[#3D3136]">Kinh nghiệm đăng ký sinh &amp; làm hồ sơ sinh</h4>
            <p className="text-[11px] leading-relaxed">
              • <span className="font-bold">Thời điểm làm hồ sơ sinh:</span> Nên đến khoa Khám thai / Tư vấn của bệnh viện dự kiến sinh từ tuần <span className="font-bold">32–36</span> (hoặc đăng ký sớm từ tuần 12–22 nếu chọn gói thai sản trọn gói ở viện tư để tận dụng các mốc siêu âm 4D/5D).
            </p>
            <p className="text-[11px] leading-relaxed">
              • <span className="font-bold">Chọn mô hình phù hợp:</span> Thai kỳ có bệnh lý nền / nguy cơ cao nên ưu tiên viện công tuyến cuối (Phụ sản TW, Phụ sản HN, TW Huế, Sản – Nhi Đà Nẵng, Từ Dũ, Hùng Vương, Phụ sản Cần Thơ); nếu ưu tiên riêng tư, không chờ đợi và dùng bảo lãnh bảo hiểm sức khỏe, các viện tư nhân/quốc tế rất thuận tiện.
            </p>
            <p className="text-[11px] text-[#8A777D] leading-relaxed pt-1">
              Lưu ý: Mức giá hiển thị chỉ mang tính tham khảo tổng hợp từ các nguồn công khai; chi phí thực tế phụ thuộc vào thời điểm sinh, thai đơn/đôi, sinh thường/mổ, hạng phòng và chương trình ưu đãi từng viện.
            </p>
          </section>
        </div>
      )}

      {subTab === 'bag' && (
        <div className="space-y-4">
          <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0]">
            <div className="flex justify-between text-xs font-bold text-[#3D3136] mb-1.5">
              <span>{tr('Tiến độ chuẩn bị giỏ đi sinh', 'Hospital Bag Readiness')}</span>
              <span className="text-[#D65D76]">
                {checkedBagCount}/{state.hospitalChecklist.length} ({bagProgress}%)
              </span>
            </div>
            <div className="h-2.5 bg-[#FAF0EC] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#E87A90] to-[#7BAE9B] rounded-full transition-all"
                style={{ width: `${bagProgress}%` }}
              />
            </div>

            <form onSubmit={handleAddBagItem} className="flex gap-2 mt-3">
              <input
                type="text"
                value={newItemLabel}
                onChange={(e) => setNewItemLabel(e.target.value)}
                placeholder="Thêm món đồ cần mang..."
                className="flex-1 px-3 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs"
              />
              <select
                value={newItemCat}
                onChange={(e) => setNewItemCat(e.target.value as ChecklistItem['category'])}
                className="px-2 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs"
              >
                <option value="mom">Mẹ</option>
                <option value="baby">Bé</option>
                <option value="documents">Giấy tờ</option>
                <option value="support">Người nhà</option>
              </select>
              <button
                type="submit"
                aria-label="Thêm vào giỏ"
                className="px-3 py-2 rounded-xl bg-[#E87A90] text-white cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </form>
          </section>

          {(['documents', 'mom', 'baby', 'support'] as const).map((cat) => {
            const items = state.hospitalChecklist.filter((c) => c.category === cat);
            if (items.length === 0) return null;
            return (
              <section key={cat} className="bg-white rounded-3xl p-4 border border-[#F3E4E0] space-y-2">
                <h4 className="text-xs font-bold text-[#D65D76] uppercase tracking-wide">
                  {CATEGORY_LABELS[cat]}
                </h4>
                <div className="space-y-1.5">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-2 py-1"
                    >
                      <button
                        type="button"
                        onClick={() => onToggleChecklist(item.id)}
                        className="flex items-center gap-2.5 text-left flex-1 cursor-pointer"
                      >
                        {item.checked ? (
                          <CheckCircle2 className="w-4 h-4 text-[#5D9B84] shrink-0" />
                        ) : (
                          <Circle className="w-4 h-4 text-[#C7B3BA] shrink-0" />
                        )}
                        <span
                          className={`text-xs ${
                            item.checked
                              ? 'line-through text-[#8AA096]'
                              : 'text-[#3D3136] font-medium'
                          }`}
                        >
                          {item.label}
                        </span>
                      </button>
                      {item.isCustom && (
                        <button
                          type="button"
                          onClick={() => onDeleteChecklistItem(item.id)}
                          aria-label="Xóa món"
                          className="p-1 text-[#B09BA3] hover:text-[#D9534F] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {subTab === 'settings' && (
        <div className="space-y-4">
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-[#FDF0F3] via-[#FFF6F1] to-[#EFF7F3] rounded-3xl p-4 border border-[#F3E4E0] flex items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-[#3D3136] flex items-center gap-1.5">
                <Settings className="w-4 h-4 text-[#D65D76]" />
                {tr('Cài đặt & Hồ sơ Thai kỳ', 'Settings & Pregnancy Profile')}
              </h3>
              <p className="text-xs text-[#6E5C63] mt-0.5">
                {tr(
                  'Quản lý thông tin Em bé, Mẹ bầu, Ngôn ngữ, Giao diện & Lời nhắc thông minh.',
                  'Manage Baby & Mom profiles, Language, Theme & Smart Reminders.'
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={onEditProfile}
              className="px-2.5 py-1.5 rounded-xl bg-white border border-[#F2D5DD] text-[#D65D76] text-[11px] font-bold shrink-0 cursor-pointer"
            >
              {tr('Mở form nhanh', 'Quick form')}
            </button>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              const weight = Number(editPreWeight);
              const height = Number(editHeightCm);
              const water = Number(editWaterGoal);
              if (!editRefDate) {
                setProfileSaveMsg('Vui lòng chọn ngày dự sinh hoặc kỳ kinh cuối.');
                return;
              }
              if (!Number.isFinite(weight) || weight < 30 || weight > 160) {
                setProfileSaveMsg('Cân nặng trước mang thai nên từ 30–160 kg.');
                return;
              }
              if (!Number.isFinite(height) || height < 120 || height > 210) {
                setProfileSaveMsg('Chiều cao nên từ 120–210 cm.');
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
                dailyWaterGoalCups:
                  Number.isFinite(water) && water >= 4 ? Math.min(16, water) : 8,
              });
              setProfileSaveMsg('Đã lưu thông tin Em bé & Mẹ!');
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
                      onClick={() =>
                        onUpdateAppSettings({ ...appSettings, language: langOpt.id })
                      }
                      className={`p-2.5 rounded-2xl border text-left transition cursor-pointer ${
                        active
                          ? 'bg-[#FDF0F3] border-[#E87A90]'
                          : 'bg-[#FFFBF8] border-[#EFE0DC]'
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
                      onClick={() =>
                        onUpdateAppSettings({ ...appSettings, theme: themeItem.id })
                      }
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
                      'Bé Tí Tẹo · Nhắc nhẹ cho Mẹ 🌸',
                      `Đừng quên uống đủ ${editWaterGoal || 8} ly nước và vitamin hôm nay cùng ${editBabyName || 'bé'} nhé!`
                    );
                    setNotifyFeedback(
                      ok
                        ? 'Đã gửi thông báo thử nghiệm thành công!'
                        : 'Trình duyệt hiện chưa cấp quyền thông báo đẩy (nhưng lời nhắc trong app vẫn luôn hiển thị ở Tổng quan).'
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
                          <span className="block text-[10px]">Mỗi (giờ)</span>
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
                            <option value={1}>1 giờ</option>
                            <option value={2}>2 giờ</option>
                            <option value={3}>3 giờ</option>
                          </select>
                        </div>
                        <div>
                          <span className="block text-[10px]">Từ lúc</span>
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
                          <span className="block text-[10px]">Đến lúc</span>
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
                        <span>Nhắc trước lịch hẹn:</span>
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
                            <option value={1}>1 ngày</option>
                            <option value={2}>2 ngày</option>
                            <option value={3}>3 ngày</option>
                            <option value={7}>7 ngày</option>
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
                        <span>Giờ nhắc buổi tối:</span>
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
                Cài đặt ứng dụng Bé Tí Tẹo ngay
              </button>
            ) : installDone ? (
              <p className="text-xs text-[#3F7A61] bg-[#EFF7F3] px-3 py-2 rounded-xl font-semibold">
                Đã gửi yêu cầu cài đặt ứng dụng lên màn hình chính!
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
                  {copiedWebUrl ? 'Đã chép' : 'Chép link'}
                </button>
              </div>
              <p>
                <span className="font-bold text-[#3D3136]">iPhone / iPad (Safari):</span> Mở link trên bằng{' '}
                <span className="font-semibold">Safari</span> → bấm biểu tượng{' '}
                <span className="font-semibold">Chia sẻ</span> → chọn{' '}
                <span className="font-semibold">Thêm vào Màn hình chính (Add to Home Screen)</span> để dùng toàn màn hình như app riêng.
              </p>
              <p>
                <span className="font-bold text-[#3D3136]">Android:</span> Cài trực tiếp từ file{' '}
                <code className="font-mono">.apk</code> hoặc mở link bằng Chrome → menu{' '}
                <span className="font-semibold">⋮</span> →{' '}
                <span className="font-semibold">Cài đặt ứng dụng / Thêm vào Màn hình chính</span>.
              </p>
            </div>
          </section>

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
      )}
    </div>
  );
};
