import React, { useMemo, useState } from 'react';
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  BookOpenCheck,
  CheckCircle2,
  ClipboardList,
  HeartHandshake,
  Plus,
  Scale,
  ShieldCheck,
  Smile,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import { SYMPTOM_OPTIONS } from '../data/handbookData';
import {
  getStageForWeek,
  PREGNANCY_STAGE_GUIDELINES,
} from '../data/stageGuidelines';
import type { HealthLog, MoodType, PregnancyProfile } from '../types/pregnancy';
import {
  computeGestationalInfo,
  evaluateHealthLogAlerts,
  formatDisplayDateVi,
  formatLocalDate,
  getWeightGainRecommendation,
} from '../utils/pregnancyCalc';
import { useAppLanguage } from '../utils/i18n';
import {
  localizeBmiCategory,
  localizeHealthAlert,
  localizeStageGuideline,
  localizeSymptom,
} from '../utils/i18nData';

interface HealthTabProps {
  profile: PregnancyProfile;
  logs: HealthLog[];
  doctorQuestions?: string[];
  onAddLog: (log: HealthLog) => void;
  onDeleteLog: (id: string) => void;
  onUpdateDoctorQuestions?: (questions: string[]) => void;
}

const MOOD_LIST: { value: MoodType; label: string; labelEn: string; emoji: string }[] = [
  { value: 'happy', label: 'Vui vẻ', labelEn: 'Happy', emoji: '😊' },
  { value: 'calm', label: 'Thư thái', labelEn: 'Calm', emoji: '😌' },
  { value: 'tired', label: 'Mệt mỏi', labelEn: 'Tired', emoji: '😴' },
  { value: 'emotional', label: 'Nhạy cảm', labelEn: 'Sensitive', emoji: '🥺' },
  { value: 'anxious', label: 'Lo lắng', labelEn: 'Anxious', emoji: '😟' },
];

export const HealthTab: React.FC<HealthTabProps> = ({
  profile,
  logs,
  doctorQuestions = [],
  onAddLog,
  onDeleteLog,
  onUpdateDoctorQuestions,
}) => {
  const { lang, tr } = useAppLanguage();
  const [subTab, setSubTab] = useState<'logs' | 'guidelines'>('logs');
  const [showDoctorPrep, setShowDoctorPrep] = useState(false);
  const [newQuestion, setNewQuestion] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [date, setDate] = useState(formatLocalDate(new Date()));
  const [time, setTime] = useState(() => {
    const now = new Date();
    return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  });
  const [weightKg, setWeightKg] = useState('');
  const [systolicBp, setSystolicBp] = useState('');
  const [diastolicBp, setDiastolicBp] = useState('');
  const [bloodSugar, setBloodSugar] = useState('');
  const [sugarTiming, setSugarTiming] = useState<'fasting' | 'postmeal'>('fasting');
  const [mood, setMood] = useState<MoodType>('happy');
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');

  const gestInfo = computeGestationalInfo(profile.inputMode, profile.referenceDate);
  const weightRec = getWeightGainRecommendation(profile, gestInfo.rawWeek);
  const currentStage = getStageForWeek(gestInfo.week);
  const [selectedStageId, setSelectedStageId] = useState<string>(currentStage.id);

  const sortedLogsDesc = useMemo(
    () => [...logs].sort((a, b) => `${b.date}${b.time}`.localeCompare(`${a.date}${a.time}`)),
    [logs]
  );

  const weightPoints = useMemo(() => {
    return [...logs]
      .filter((l): l is HealthLog & { weightKg: number } => typeof l.weightKg === 'number')
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(-10);
  }, [logs]);

  const latestWeight = weightPoints[weightPoints.length - 1]?.weightKg;
  const totalGain =
    latestWeight !== undefined
      ? Number((latestWeight - profile.prePregnancyWeightKg).toFixed(1))
      : null;

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptom) ? prev.filter((s) => s !== symptom) : [...prev, symptom]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const w = weightKg.trim() ? Number(weightKg) : undefined;
    const sys = systolicBp.trim() ? Number(systolicBp) : undefined;
    const dia = diastolicBp.trim() ? Number(diastolicBp) : undefined;
    const sugar = bloodSugar.trim() ? Number(bloodSugar) : undefined;

    if (
      w === undefined &&
      sys === undefined &&
      dia === undefined &&
      sugar === undefined &&
      selectedSymptoms.length === 0 &&
      !notes.trim()
    ) {
      setFormError('Mẹ hãy nhập ít nhất một chỉ số, triệu chứng hoặc ghi chú nhé.');
      return;
    }

    if ((sys !== undefined && dia === undefined) || (sys === undefined && dia !== undefined)) {
      setFormError('Vui lòng nhập đủ cả huyết áp tâm thu và tâm trương (VD: 115 / 75).');
      return;
    }

    setFormError('');
    const newLog: HealthLog = {
      id: `hl-${Date.now()}`,
      date,
      time,
      weightKg: w,
      systolicBp: sys,
      diastolicBp: dia,
      bloodSugarMmol: sugar,
      bloodSugarTiming: sugar !== undefined ? sugarTiming : undefined,
      mood,
      symptoms: selectedSymptoms,
      notes: notes.trim() || undefined,
    };

    onAddLog(newLog);
    setWeightKg('');
    setSystolicBp('');
    setDiastolicBp('');
    setBloodSugar('');
    setSelectedSymptoms([]);
    setNotes('');
    setShowForm(false);
  };

  return (
    <div className="space-y-4 pb-4">
      {/* Sub-tab Switcher */}
      <div className="grid grid-cols-2 gap-2 p-1.5 bg-[#F5E9E4] rounded-2xl">
        <button
          type="button"
          onClick={() => setSubTab('logs')}
          className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition ${
            subTab === 'logs' ? 'bg-white text-[#D65D76] shadow-xs' : 'text-[#6E5C63]'
          }`}
        >
          <Activity className="w-4 h-4" /> {tr('Nhật ký & Biểu đồ', 'Logs & Charts')}
        </button>
        <button
          type="button"
          onClick={() => setSubTab('guidelines')}
          className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition ${
            subTab === 'guidelines' ? 'bg-white text-[#D65D76] shadow-xs' : 'text-[#6E5C63]'
          }`}
        >
          <BookOpenCheck className="w-4 h-4" /> {tr('Lưu ý WHO & Bộ Y tế', 'WHO & MoH Guidelines')}
        </button>
      </div>

      {subTab === 'guidelines' ? (
        <StageGuidelinesView
          currentWeek={gestInfo.rawWeek}
          currentStageId={currentStage.id}
          selectedStageId={selectedStageId}
          onSelectStage={setSelectedStageId}
        />
      ) : (
        <>
          {/* Quick link banner to current week's WHO & MoH guideline */}
          <button
            type="button"
            onClick={() => {
              setSelectedStageId(currentStage.id);
              setSubTab('guidelines');
            }}
            className="w-full rounded-2xl bg-[#EEF7F3] hover:bg-[#E2F1EA] border border-[#CAE2D6] px-3.5 py-2.5 flex items-center justify-between gap-2 text-left cursor-pointer transition"
          >
            <div className="flex items-center gap-2 min-w-0">
              <ShieldCheck className="w-4 h-4 text-[#4C826D] shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#356351] truncate">
                  {tr(`Lưu ý tuần ${gestInfo.rawWeek} (WHO & Bộ Y tế VN)`, `Week ${gestInfo.rawWeek} Notes (WHO & MoH)`)}
                </p>
                <p className="text-[11px] text-[#567A6C] truncate">
                  {tr('Năng lượng:', 'Energy:')} {localizeStageGuideline(currentStage, lang).energyExtra} ·{' '}
                  {tr('Canxi:', 'Calcium:')} {localizeStageGuideline(currentStage, lang).calciumDaily}
                </p>
              </div>
            </div>
            <span className="text-[11px] font-bold text-[#4C826D] shrink-0">
              {tr('Xem →', 'View →')}
            </span>
          </button>

          {/* Header + Add CTA */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#3D3136]">
                {tr('Nhật ký sức khỏe mẹ', "Mom's Health Log")}
              </h2>
              <p className="text-xs text-[#7A686E]">
                {tr('BMI gốc:', 'Baseline BMI:')} {weightRec.bmi} ({localizeBmiCategory(weightRec.categoryLabel, lang)}) ·{' '}
                {tr('Khuyến nghị tăng', 'Target gain')} {weightRec.minTotalKg}–{weightRec.maxTotalKg} kg
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowForm((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#E87A90] hover:bg-[#DC667E] text-white text-xs font-bold shadow-sm cursor-pointer transition"
            >
              <Plus className="w-4 h-4" />
              {showForm ? tr('Đóng', 'Close') : tr('Ghi chỉ số', 'Log Vitals')}
            </button>
          </div>

      {/* Add Health Log Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl p-4 border border-[#F3D7DE] shadow-sm space-y-3.5"
        >
          <h3 className="text-sm font-bold text-[#3D3136]">
            {tr('Thêm bản ghi hôm nay', "Add Today's Health Log")}
          </h3>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[11px] font-semibold text-[#6E5C63] mb-1">
                {tr('Ngày', 'Date')}
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#6E5C63] mb-1">
                {tr('Giờ', 'Time')}
              </label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block text-[11px] font-semibold text-[#6E5C63] mb-1">
                {tr('Cân nặng (kg)', 'Weight (kg)')}
              </label>
              <input
                type="number"
                step="0.1"
                placeholder={tr('VD: 58.2', 'e.g. 58.2')}
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#6E5C63] mb-1">
                {tr('Huyết áp trên', 'Systolic BP')}
              </label>
              <input
                type="number"
                placeholder="115"
                value={systolicBp}
                onChange={(e) => setSystolicBp(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#6E5C63] mb-1">
                {tr('Huyết áp dưới', 'Diastolic BP')}
              </label>
              <input
                type="number"
                placeholder="75"
                value={diastolicBp}
                onChange={(e) => setDiastolicBp(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 items-end">
            <div>
              <label className="block text-[11px] font-semibold text-[#6E5C63] mb-1">
                {tr('Đường huyết (mmol/L)', 'Blood Sugar (mmol/L)')}
              </label>
              <input
                type="number"
                step="0.1"
                placeholder={tr('VD: 4.8', 'e.g. 4.8')}
                value={bloodSugar}
                onChange={(e) => setBloodSugar(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs"
              />
            </div>
            <div className="flex gap-1 bg-[#FAF0EC] p-1 rounded-xl">
              <button
                type="button"
                onClick={() => setSugarTiming('fasting')}
                className={`flex-1 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer ${
                  sugarTiming === 'fasting' ? 'bg-white text-[#D65D76] shadow-xs' : 'text-[#7A686E]'
                }`}
              >
                {tr('Lúc đói', 'Fasting')}
              </button>
              <button
                type="button"
                onClick={() => setSugarTiming('postmeal')}
                className={`flex-1 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer ${
                  sugarTiming === 'postmeal' ? 'bg-white text-[#D65D76] shadow-xs' : 'text-[#7A686E]'
                }`}
              >
                {tr('Sau ăn 1h', '1h Post-meal')}
              </button>
            </div>
          </div>

          {/* Mood */}
          <div>
            <label className="flex items-center gap-1 text-[11px] font-semibold text-[#6E5C63] mb-1.5">
              <Smile className="w-3.5 h-3.5 text-[#E87A90]" /> {tr('Tâm trạng của mẹ', "Mom's Mood")}
            </label>
            <div className="flex gap-1.5 flex-wrap">
              {MOOD_LIST.map((m) => (
                <button
                  key={m.value}
                  type="button"
                  onClick={() => setMood(m.value)}
                  className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                    mood === m.value
                      ? 'bg-[#FDF0F3] border-[#E87A90] text-[#D65D76]'
                      : 'bg-[#FFFBF9] border-[#EFE0DC] text-[#6E5C63]'
                  }`}
                >
                  {m.emoji} {lang === 'en' ? m.labelEn : m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Symptoms */}
          <div>
            <label className="block text-[11px] font-semibold text-[#6E5C63] mb-1.5">
              {tr('Triệu chứng (nếu có)', 'Symptoms (if any)')}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {SYMPTOM_OPTIONS.map((sym) => {
                const active = selectedSymptoms.includes(sym);
                return (
                  <button
                    key={sym}
                    type="button"
                    onClick={() => toggleSymptom(sym)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition cursor-pointer ${
                      active
                        ? 'bg-[#FFF0E8] border-[#E59877] text-[#B85C38]'
                        : 'bg-[#FAF6F4] border-transparent text-[#6E5C63]'
                    }`}
                  >
                    {sym && localizeSymptom(sym, lang)}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#6E5C63] mb-1">
              {tr('Ghi chú', 'Notes')}
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={tr('Cảm nhận của mẹ hoặc lời dặn của bác sĩ...', "How you feel or doctor's advice...")}
              className="w-full px-3 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs"
            />
          </div>

          {formError && (
            <p className="text-xs text-[#C94A4A] bg-[#FDECEC] px-3 py-2 rounded-xl">{formError}</p>
          )}

          <button
            type="submit"
            className="w-full py-2.5 rounded-2xl bg-[#E87A90] hover:bg-[#DC667E] text-white font-bold text-xs shadow-sm cursor-pointer"
          >
            {tr('Lưu bản ghi sức khỏe', 'Save Health Log')}
          </button>
        </form>
      )}

      {/* Weight Chart Card */}
      <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-sm font-bold text-[#3D3136] flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-[#E87A90]" /> {tr('Biểu đồ cân nặng', 'Weight Chart')}
            </h3>
            <p className="text-[11px] text-[#7A686E]">
              {totalGain !== null
                ? `${tr('Hiện tại', 'Current')} ${latestWeight} kg (${totalGain >= 0 ? '+' : ''}${totalGain} kg)`
                : `${tr('Gốc trước bầu:', 'Baseline:')} ${profile.prePregnancyWeightKg} kg`}
            </p>
          </div>
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#EFF7F3] text-[#4C826D]">
            {tr('Tuần', 'Week')} {gestInfo.rawWeek}: +{weightRec.expectedMinAtWeek}–{weightRec.expectedMaxAtWeek} kg
          </span>
        </div>

        <WeightSvgChart
          points={weightPoints}
          baselineWeight={profile.prePregnancyWeightKg}
        />
      </section>

      {/* Doctor Visit Prep Summary & Questions (inspired by Ovia Pregnancy) */}
      <section className="bg-white rounded-3xl border border-[#F3E4E0] shadow-xs overflow-hidden">
        <button
          type="button"
          onClick={() => setShowDoctorPrep((v) => !v)}
          className="w-full p-4 flex items-center justify-between text-left cursor-pointer"
        >
          <span className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5">
            <ClipboardList className="w-4 h-4 text-[#7BAE9B]" />
            {tr('Báo cáo & Câu hỏi đi khám bác sĩ', 'Doctor Visit Summary & Questions')}
            {doctorQuestions.length > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-[#EFF7F3] text-[#3F7A61] text-[10px]">
                {doctorQuestions.length}
              </span>
            )}
          </span>
          <span className="text-[11px] font-bold text-[#D65D76]">
            {showDoctorPrep ? tr('Thu gọn', 'Close') : tr('Mở', 'Open')}
          </span>
        </button>
        {showDoctorPrep && (
          <div className="px-4 pb-4 space-y-3 border-t border-[#F3E4E0] pt-3">
            <div className="bg-[#FFF9F6] rounded-2xl p-3 border border-[#F5E7E3] text-xs space-y-1 text-[#5D4B52]">
              <p className="font-bold text-[#3D3136]">
                {tr(`Tóm tắt tuần ${gestInfo.rawWeek} + ${gestInfo.dayOfWeek} ngày`, `Week ${gestInfo.rawWeek} + ${gestInfo.dayOfWeek}d Summary`)}
              </p>
              <p>
                • {tr('Cân nặng:', 'Weight:')}{' '}
                {latestWeight !== null
                  ? `${latestWeight} kg (${totalGain !== null && totalGain >= 0 ? '+' : ''}${totalGain} kg)`
                  : tr('Chưa cập nhật', 'Not logged')}
              </p>
              {sortedLogsDesc.find((l) => l.systolicBp !== undefined) && (
                <p>
                  • {tr('Huyết áp gần nhất:', 'Latest BP:')}{' '}
                  {sortedLogsDesc.find((l) => l.systolicBp !== undefined)?.systolicBp}/
                  {sortedLogsDesc.find((l) => l.systolicBp !== undefined)?.diastolicBp} mmHg
                </p>
              )}
              {sortedLogsDesc[0]?.symptoms.length ? (
                <p>
                  • {tr('Triệu chứng gần đây:', 'Recent symptoms:')}{' '}
                  {sortedLogsDesc[0].symptoms.map((s) => localizeSymptom(s, lang)).join(', ')}
                </p>
              ) : null}
            </div>

            {onUpdateDoctorQuestions && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newQuestion.trim()) return;
                  onUpdateDoctorQuestions([...doctorQuestions, newQuestion.trim()]);
                  setNewQuestion('');
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={newQuestion}
                  onChange={(e) => setNewQuestion(e.target.value)}
                  placeholder={tr('Ghi câu hỏi muốn hỏi bác sĩ lần tới...', 'Add question for your OB/GYN...')}
                  className="flex-1 px-3 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs"
                />
                <button
                  type="submit"
                  className="px-3 py-2 rounded-xl bg-[#7BAE9B] text-white text-xs font-bold cursor-pointer"
                >
                  {tr('Thêm', 'Add')}
                </button>
              </form>
            )}

            {doctorQuestions.length > 0 && (
              <div className="space-y-1.5">
                {doctorQuestions.map((q, idx) => (
                  <div
                    key={`${q}-${idx}`}
                    className="flex items-center justify-between gap-2 bg-[#FAF6F4] px-3 py-2 rounded-xl text-xs text-[#3D3136]"
                  >
                    <span>• {q}</span>
                    {onUpdateDoctorQuestions && (
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateDoctorQuestions(doctorQuestions.filter((_, i) => i !== idx))
                        }
                        aria-label={tr('Xóa câu hỏi', 'Remove question')}
                        className="text-[#B09BA3] hover:text-[#D9534F] cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Logs Timeline */}
      <section className="space-y-2.5">
        <h3 className="text-sm font-bold text-[#3D3136] flex items-center gap-1.5">
          <Activity className="w-4 h-4 text-[#7BAE9B]" />{' '}
          {tr(`Lịch sử ghi nhận (${sortedLogsDesc.length})`, `History (${sortedLogsDesc.length})`)}
        </h3>

        {sortedLogsDesc.length === 0 ? (
          <div className="bg-white rounded-3xl p-6 text-center border border-[#F3E4E0] text-xs text-[#7A686E]">
            {tr(
              'Chưa có bản ghi nào. Nhấn "Ghi chỉ số" để bắt đầu theo dõi cân nặng, huyết áp và cảm nhận hằng ngày nhé.',
              'No logs yet. Tap "Log Vitals" to start tracking weight, blood pressure, and daily mood.'
            )}
          </div>
        ) : (
          sortedLogsDesc.map((log) => {
            const alerts = evaluateHealthLogAlerts(log);
            const moodMeta = MOOD_LIST.find((m) => m.value === log.mood);

            return (
              <div
                key={log.id}
                className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#3D3136]">
                      {formatDisplayDateVi(log.date)} · {log.time}
                    </span>
                    {moodMeta && (
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#FAF2EE] text-[#5D4B52]">
                        {moodMeta.emoji} {lang === 'en' ? moodMeta.labelEn : moodMeta.label}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteLog(log.id)}
                    aria-label={tr('Xóa bản ghi', 'Delete log')}
                    className="p-1.5 rounded-xl text-[#B09BA3] hover:text-[#D9534F] hover:bg-[#FDECEC] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Metrics badges */}
                <div className="flex flex-wrap gap-2">
                  {log.weightKg !== undefined && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-xl bg-[#FDF0F3] text-[#C84E68]">
                      <Scale className="w-3.5 h-3.5" /> {log.weightKg} kg
                    </span>
                  )}
                  {log.systolicBp !== undefined && log.diastolicBp !== undefined && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-xl bg-[#EFF7F3] text-[#3F735F]">
                      {tr('HA', 'BP')}: {log.systolicBp}/{log.diastolicBp} mmHg
                    </span>
                  )}
                  {log.bloodSugarMmol !== undefined && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-xl bg-[#EEF5FA] text-[#3A7499]">
                      {tr('Đường huyết', 'Glucose')}: {log.bloodSugarMmol} mmol/L (
                      {log.bloodSugarTiming === 'postmeal'
                        ? tr('sau ăn', 'post-meal')
                        : tr('lúc đói', 'fasting')}
                      )
                    </span>
                  )}
                </div>

                {log.symptoms.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {log.symptoms.map((sym) => (
                      <span
                        key={sym}
                        className="text-[11px] px-2 py-0.5 rounded-full bg-[#FFF5EE] text-[#A85D3B]"
                      >
                        {localizeSymptom(sym, lang)}
                      </span>
                    ))}
                  </div>
                )}

                {log.notes && (
                  <p className="text-xs text-[#5D4B52] bg-[#FAF7F5] rounded-2xl px-3 py-2">
                    {log.notes}
                  </p>
                )}

                {alerts.map((rawAlert) => {
                  const alert = localizeHealthAlert(rawAlert, lang);
                  return (
                  <div
                    key={alert.title}
                    className={`rounded-2xl p-2.5 text-xs flex items-start gap-2 ${
                      alert.level === 'warning'
                        ? 'bg-[#FDECEC] text-[#A93838]'
                        : 'bg-[#FFF7E6] text-[#94661B]'
                    }`}
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold">{alert.title}</p>
                      <p className="text-[11px] mt-0.5">{alert.message}</p>
                    </div>
                  </div>
                  );
                })}
              </div>
            );
          })
        )}
      </section>
        </>
      )}
    </div>
  );
};

interface StageGuidelinesViewProps {
  currentWeek: number;
  currentStageId: string;
  selectedStageId: string;
  onSelectStage: (id: string) => void;
}

const StageGuidelinesView: React.FC<StageGuidelinesViewProps> = ({
  currentWeek,
  currentStageId,
  selectedStageId,
  onSelectStage,
}) => {
  const { lang, tr } = useAppLanguage();
  const activeStageRaw =
    PREGNANCY_STAGE_GUIDELINES.find((s) => s.id === selectedStageId) ??
    PREGNANCY_STAGE_GUIDELINES[0];
  const activeStage = localizeStageGuideline(activeStageRaw, lang);
  const isCurrent = activeStage.id === currentStageId;

  return (
    <div className="space-y-3.5">
      <div className="bg-gradient-to-br from-[#FDE8ED] to-[#EEF7F3] rounded-3xl p-4 border border-[#F3D8DF]">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-bold text-[#3D3136] flex items-center gap-1.5">
            <HeartHandshake className="w-4 h-4 text-[#D65D76]" />
            {tr('Khuyến nghị theo giai đoạn tuần thai', 'Stage-by-Stage Guidelines')}
          </h2>
          <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-white text-[#4C826D]">
            {tr('WHO & Bộ Y tế VN', 'WHO & Vietnam MoH')}
          </span>
        </div>
        <p className="text-xs text-[#6E5C63] mt-1">
          {tr('Mẹ đang ở', 'Currently at')}{' '}
          <span className="font-bold text-[#D65D76]">
            {tr(`Tuần ${currentWeek}`, `Week ${currentWeek}`)}
          </span>
          .{' '}
          {tr(
            'Chọn từng mốc bên dưới để xem chỉ số, vi chất và dấu hiệu cần lưu ý.',
            'Select any stage below to view targets, nutrients, and precautions.'
          )}
        </p>
      </div>

      {/* Stage selector pills */}
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {PREGNANCY_STAGE_GUIDELINES.map((stage) => {
          const selected = stage.id === activeStage.id;
          const current = stage.id === currentStageId;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => onSelectStage(stage.id)}
              className={`px-3 py-2 rounded-2xl text-xs font-bold whitespace-nowrap border transition cursor-pointer ${
                selected
                  ? 'bg-[#E87A90] border-[#E87A90] text-white shadow-xs'
                  : current
                    ? 'bg-[#FDF0F3] border-[#F0BAC7] text-[#D65D76]'
                    : 'bg-white border-[#EFE0DC] text-[#6E5C63]'
              }`}
            >
              {tr('Tuần', 'Wk')} {stage.weekFrom}–{stage.weekTo}{' '}
              {current ? tr('• Hiện tại', '• Current') : ''}
            </button>
          );
        })}
      </div>

      {/* Selected Stage Card */}
      <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-3.5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="text-[11px] font-bold text-[#D65D76]">
              {tr(`Tam cá nguyệt ${activeStage.trimester}`, `Trimester ${activeStage.trimester}`)} ·{' '}
              {tr(`Tuần ${activeStage.weekFrom}–${activeStage.weekTo}`, `Weeks ${activeStage.weekFrom}–${activeStage.weekTo}`)}
            </span>
            <h3 className="text-base font-bold text-[#3D3136] mt-0.5">{activeStage.title}</h3>
          </div>
          {isCurrent && (
            <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#EFF7F3] text-[#3F7A61] shrink-0">
              {tr('Giai đoạn hiện tại', 'Current Stage')}
            </span>
          )}
        </div>

        {/* Nutrition & Micronutrient specs (WHO & Viện Dinh dưỡng) */}
        <div className="grid grid-cols-1 gap-2 bg-[#FFF9F6] rounded-2xl p-3 border border-[#F5E7E3] text-xs">
          <div>
            <span className="font-bold text-[#3D3136]">
              {tr('Năng lượng (Viện Dinh dưỡng): ', 'Extra Energy: ')}
            </span>
            <span className="text-[#5D4B52]">{activeStage.energyExtra}</span>
          </div>
          <div>
            <span className="font-bold text-[#3D3136]">
              {tr('Sắt & Axit Folic (WHO / Bộ Y tế): ', 'Iron & Folic Acid (WHO): ')}
            </span>
            <span className="text-[#5D4B52]">{activeStage.ironFolic}</span>
          </div>
          <div>
            <span className="font-bold text-[#3D3136]">
              {tr('Canxi khuyến nghị: ', 'Recommended Calcium: ')}
            </span>
            <span className="text-[#5D4B52]">{activeStage.calciumDaily}</span>
          </div>
        </div>

        {/* WHO ANC Schedule */}
        <div className="rounded-2xl bg-[#EEF5FA] p-3 text-xs text-[#2E5B78]">
          <p className="font-bold mb-0.5">
            {tr('Lịch tiếp xúc chuẩn WHO (8 Contacts)', 'WHO Antenatal Contact Schedule')}
          </p>
          <p>{activeStage.whoContacts}</p>
        </div>

        {/* Bộ Y tế VN Focus */}
        <div className="space-y-1.5">
          <h4 className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#7BAE9B]" />
            {tr('Lưu ý chăm sóc & Khám thai (Bộ Y tế VN)', 'Antenatal Care Focus (MoH)')}
          </h4>
          <ul className="space-y-1.5 text-xs text-[#5D4B52]">
            {activeStage.mohFocus.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-[#7BAE9B] font-bold">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Health checks */}
        <div className="space-y-1.5">
          <h4 className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5">
            <Activity className="w-4 h-4 text-[#E87A90]" />
            {tr('Chỉ số & Xét nghiệm cần theo dõi', 'Checks & Lab Tests')}
          </h4>
          <ul className="space-y-1.5 text-xs text-[#5D4B52]">
            {activeStage.healthChecks.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-[#E87A90] font-bold">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Stage warning signs */}
        <div className="rounded-2xl bg-[#FDECEC] p-3 space-y-1.5">
          <h4 className="text-xs font-bold text-[#B03A3A] flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4" />
            {tr('Dấu hiệu nguy hiểm giai đoạn này cần đi khám ngay', 'Warning Signs — Seek Care Immediately')}
          </h4>
          <ul className="space-y-1 text-xs text-[#7D2E2E]">
            {activeStage.warningSigns.map((sign) => (
              <li key={sign} className="flex items-start gap-2">
                <span>•</span>
                <span>{sign}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-[11px] text-[#8A777D] italic border-t border-[#F3E4E0] pt-2">
          {tr('Nguồn:', 'Source:')} {activeStage.sourceNote}.
        </p>
      </section>
    </div>
  );
};

interface WeightSvgChartProps {
  points: (HealthLog & { weightKg: number })[];
  baselineWeight: number;
}

const WeightSvgChart: React.FC<WeightSvgChartProps> = ({ points, baselineWeight }) => {
  const { tr } = useAppLanguage();
  if (points.length < 2) {
    return (
      <div className="h-32 rounded-2xl bg-[#FFF9F6] border border-dashed border-[#EED9D3] flex items-center justify-center text-xs text-[#8A777D] text-center px-4">
        {tr(
          'Cần ít nhất 2 lần ghi cân nặng để hiển thị đường biểu đồ xu hướng.',
          'Log at least 2 weight entries to display the trend chart.'
        )}
      </div>
    );
  }

  const width = 340;
  const height = 140;
  const padX = 28;
  const padY = 20;

  const weights = points.map((p) => p.weightKg);
  const minW = Math.floor(Math.min(...weights, baselineWeight) - 1);
  const maxW = Math.ceil(Math.max(...weights, baselineWeight) + 1);
  const rangeW = Math.max(2, maxW - minW);

  const coords = points.map((p, idx) => {
    const x = padX + (idx / (points.length - 1)) * (width - padX * 2);
    const y = height - padY - ((p.weightKg - minW) / rangeW) * (height - padY * 2);
    return { x, y, point: p };
  });

  const linePath = coords
    .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(' ');

  const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${height - padY} L ${coords[0].x.toFixed(1)} ${height - padY} Z`;

  return (
    <div className="w-full overflow-hidden">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-36">
        <defs>
          <linearGradient id="weightArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E87A90" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#E87A90" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* Horizontal grid lines */}
        {[0, 0.5, 1].map((t) => {
          const y = height - padY - t * (height - padY * 2);
          const labelVal = (minW + t * rangeW).toFixed(0);
          return (
            <g key={t}>
              <line
                x1={padX}
                y1={y}
                x2={width - padX}
                y2={y}
                stroke="#F2E4E0"
                strokeDasharray="3 3"
              />
              <text x={4} y={y + 4} fontSize="9" fill="#9A878E">
                {labelVal}
              </text>
            </g>
          );
        })}

        <path d={areaPath} fill="url(#weightArea)" />
        <path
          d={linePath}
          fill="none"
          stroke="#E87A90"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {coords.map(({ x, y, point }) => (
          <g key={point.id}>
            <circle cx={x} cy={y} r="4" fill="#FFFFFF" stroke="#E87A90" strokeWidth="2.5" />
            <text
              x={x}
              y={y - 8}
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fill="#5D4B52"
            >
              {point.weightKg}
            </text>
            <text
              x={x}
              y={height - 4}
              textAnchor="middle"
              fontSize="8.5"
              fill="#9A878E"
            >
              {point.date.slice(5).replace('-', '/')}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};
