import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Camera,
  CheckCircle2,
  ChevronRight,
  Circle,
  Dumbbell,
  Footprints,
  ImagePlus,
  Plus,
  RotateCcw,
  Ruler,
  Save,
  Square,
  Timer,
  Trash2,
  TrendingUp,
  Undo2,
  X,
} from 'lucide-react';
import { PRENATAL_EXERCISES } from '../data/exercisesData';
import { ExerciseDetailView } from './ExerciseDetailView';
import type {
  BellyGrowthRecord,
  ContractionRecord,
  KickSession,
  PregnancyProfile,
} from '../types/pregnancy';
import { compressImageFile } from '../utils/imageUpload';
import {
  computeGestationalInfo,
  evaluateContraction511,
  formatDisplayDateVi,
  formatDuration,
  formatLocalDate,
} from '../utils/pregnancyCalc';
import { useAppLanguage } from '../utils/i18n';
import { localizeExercise } from '../utils/i18nData';

interface BabyTrackerTabProps {
  profile: PregnancyProfile;
  babyNickname: string;
  kickSessions: KickSession[];
  contractions: ContractionRecord[];
  bellyRecords: BellyGrowthRecord[];
  exerciseLogs: Record<string, string[]>;
  onSaveKickSession: (session: KickSession) => void;
  onDeleteKickSession: (id: string) => void;
  onAddContraction: (record: ContractionRecord) => void;
  onDeleteContraction: (id: string) => void;
  onClearContractions: () => void;
  onAddBellyRecord: (record: BellyGrowthRecord) => void;
  onDeleteBellyRecord: (id: string) => void;
  onToggleExerciseToday: (exerciseId: string) => void;
}

export const BabyTrackerTab: React.FC<BabyTrackerTabProps> = ({
  profile,
  babyNickname,
  kickSessions,
  contractions,
  bellyRecords,
  exerciseLogs,
  onSaveKickSession,
  onDeleteKickSession,
  onAddContraction,
  onDeleteContraction,
  onClearContractions,
  onAddBellyRecord,
  onDeleteBellyRecord,
  onToggleExerciseToday,
}) => {
  const { tr } = useAppLanguage();
  const [mode, setMode] = useState<'kicks' | 'contractions' | 'exercises' | 'belly'>('kicks');
  const gestInfo = computeGestationalInfo(profile.inputMode, profile.referenceDate);

  return (
    <div className="space-y-4 pb-4">
      {/* 4 Sub-tabs Grid */}
      <div className="grid grid-cols-4 gap-1 p-1.5 bg-[#F5E9E4] rounded-2xl">
        {(
          [
            { id: 'kicks', label: tr('Bé đạp', 'Kicks'), icon: Footprints },
            { id: 'contractions', label: tr('Cơn gò', 'Contractions'), icon: Timer },
            { id: 'exercises', label: tr('Bài tập', 'Exercises'), icon: Dumbbell },
            { id: 'belly', label: tr('Bụng bầu', 'Belly'), icon: Ruler },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = mode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id)}
              className={`py-2 px-1 rounded-xl text-[11px] font-bold flex flex-col items-center justify-center gap-0.5 transition cursor-pointer ${
                active ? 'bg-white text-[#D65D76] shadow-xs' : 'text-[#6E5C63]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {mode === 'kicks' && (
        <KickCounterView
          babyNickname={babyNickname}
          sessions={kickSessions}
          onSave={onSaveKickSession}
          onDelete={onDeleteKickSession}
        />
      )}

      {mode === 'contractions' && (
        <ContractionTimerView
          contractions={contractions}
          onAdd={onAddContraction}
          onDelete={onDeleteContraction}
          onClear={onClearContractions}
        />
      )}

      {mode === 'exercises' && (
        <PrenatalExercisesView
          currentTrimester={gestInfo.trimester}
          exerciseLogs={exerciseLogs}
          onToggleExerciseToday={onToggleExerciseToday}
        />
      )}

      {mode === 'belly' && (
        <BellyGrowthView
          currentWeek={gestInfo.week}
          records={bellyRecords}
          onAddRecord={onAddBellyRecord}
          onDeleteRecord={onDeleteBellyRecord}
        />
      )}
    </div>
  );
};

interface KickCounterViewProps {
  babyNickname: string;
  sessions: KickSession[];
  onSave: (session: KickSession) => void;
  onDelete: (id: string) => void;
}

const KickCounterView: React.FC<KickCounterViewProps> = ({
  babyNickname,
  sessions,
  onSave,
  onDelete,
}) => {
  const { lang, tr } = useAppLanguage();
  const [isRunning, setIsRunning] = useState(false);
  const [startedAtMs, setStartedAtMs] = useState<number | null>(null);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [kicks, setKicks] = useState(0);
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!isRunning || startedAtMs === null) return;
    const interval = window.setInterval(() => {
      setElapsedSec(Math.floor((Date.now() - startedAtMs) / 1000));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isRunning, startedAtMs]);

  const handleKickTap = () => {
    if (!isRunning) {
      const now = Date.now();
      setStartedAtMs(now);
      setIsRunning(true);
      setElapsedSec(0);
      setKicks(1);
    } else {
      setKicks((k) => k + 1);
    }
  };

  const handleUndo = () => {
    setKicks((k) => Math.max(0, k - 1));
  };

  const handleReset = () => {
    setIsRunning(false);
    setStartedAtMs(null);
    setElapsedSec(0);
    setKicks(0);
    setNote('');
  };

  const handleSave = () => {
    if (kicks === 0 || startedAtMs === null) return;
    const now = Date.now();
    const durationSeconds = Math.max(1, Math.floor((now - startedAtMs) / 1000));
    onSave({
      id: `kick-${now}`,
      startedAt: new Date(startedAtMs).toISOString(),
      endedAt: new Date(now).toISOString(),
      durationSeconds,
      kickCount: kicks,
      notes: note.trim() || undefined,
    });
    handleReset();
  };

  const progressPct = Math.min(100, Math.round((kicks / 10) * 100));

  return (
    <div className="space-y-4">
      <section className="bg-white rounded-3xl p-5 border border-[#F3E4E0] shadow-xs text-center">
        <p className="text-xs text-[#7A686E]">
          {tr('Mục tiêu chuẩn:', 'Daily goal:')}{' '}
          <span className="font-bold text-[#3D3136]">
            {tr('10 cử động trong tối đa 2 giờ', '10 kicks within up to 2 hours')}
          </span>
        </p>

        {/* Big Tap Button */}
        <div className="my-5 flex flex-col items-center">
          <button
            type="button"
            onClick={handleKickTap}
            className={`w-40 h-40 rounded-full bg-gradient-to-br from-[#F9B7C5] to-[#E87A90] text-white shadow-lg shadow-[#E87A90]/30 flex flex-col items-center justify-center transition active:scale-95 cursor-pointer ${
              isRunning ? 'animate-gentle-pulse' : ''
            }`}
          >
            <Footprints className="w-10 h-10 mb-1" />
            <span className="text-3xl font-extrabold leading-none">{kicks}</span>
            <span className="text-xs font-semibold mt-1 opacity-95">
              {isRunning ? tr(`${babyNickname} vừa đạp!`, `${babyNickname} kicked!`) : tr('Chạm khi bé đạp', 'Tap on kick')}
            </span>
          </button>
        </div>

        {/* Timer & Progress */}
        <div className="bg-[#FFF9F6] rounded-2xl p-3 border border-[#F6E8E4]">
          <div className="flex justify-between text-xs font-bold text-[#5D4B52] mb-1.5">
            <span>{tr('Thời gian:', 'Elapsed:')} {formatDuration(elapsedSec)}</span>
            <span className={kicks >= 10 ? 'text-[#4C826D]' : 'text-[#D65D76]'}>
              {kicks}/10 {tr('lần', 'kicks')} {kicks >= 10 ? tr('✓ Đạt mốc', '✓ Goal met') : ''}
            </span>
          </div>
          <div className="h-2 bg-[#F2E4E0] rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${
                kicks >= 10 ? 'bg-[#6DB097]' : 'bg-[#E87A90]'
              }`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {isRunning && (
          <div className="mt-3 space-y-2.5">
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={tr('Ghi chú nhanh (VD: Sau ăn tối...)', 'Quick note (e.g. After dinner...)')}
              className="w-full px-3.5 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs"
            />
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleUndo}
                disabled={kicks === 0}
                className="px-3 py-2.5 rounded-2xl bg-[#FAF2EE] text-[#5D4B52] text-xs font-bold flex items-center gap-1 cursor-pointer disabled:opacity-40"
              >
                <Undo2 className="w-3.5 h-3.5" /> {tr('Hoàn tác', 'Undo')}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="px-3 py-2.5 rounded-2xl bg-[#FAF2EE] text-[#5D4B52] text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> {tr('Đặt lại', 'Reset')}
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={kicks === 0}
                className="flex-1 py-2.5 rounded-2xl bg-[#7BAE9B] hover:bg-[#669B87] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40"
              >
                <Save className="w-4 h-4" /> {tr('Lưu phiên', 'Save Session')}
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Kick History */}
      <section className="space-y-2">
        <h3 className="text-sm font-bold text-[#3D3136]">
          {tr(`Lịch sử đếm cử động (${sessions.length})`, `Kick History (${sessions.length})`)}
        </h3>
        {sessions.length === 0 ? (
          <div className="bg-white rounded-3xl p-5 text-center border border-[#F3E4E0] text-xs text-[#7A686E]">
            {tr(
              'Chưa có phiên đếm nào được lưu. Mẹ nên đếm cử động thai đều đặn từ tuần 28 trở đi nhé.',
              'No kick sessions saved yet. Daily kick counting is recommended from Week 28.'
            )}
          </div>
        ) : (
          [...sessions]
            .sort((a, b) => b.startedAt.localeCompare(a.startedAt))
            .map((s) => {
              const dt = new Date(s.startedAt);
              const locale = lang === 'en' ? 'en-US' : 'vi-VN';
              const dateLabel = dt.toLocaleDateString(locale, {
                day: '2-digit',
                month: '2-digit',
              });
              const timeLabel = dt.toLocaleTimeString(locale, {
                hour: '2-digit',
                minute: '2-digit',
              });
              const reachedGoal = s.kickCount >= 10 && s.durationSeconds <= 7200;
              return (
                <div
                  key={s.id}
                  className="bg-white rounded-2xl p-3.5 border border-[#F3E4E0] flex items-center justify-between gap-2"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#3D3136]">
                        {dateLabel} · {timeLabel}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          reachedGoal
                            ? 'bg-[#EFF7F3] text-[#4C826D]'
                            : 'bg-[#FFF5E8] text-[#B86B38]'
                        }`}
                      >
                        {s.kickCount} {tr('lần', 'kicks')} / {formatDuration(s.durationSeconds)}
                      </span>
                    </div>
                    {s.notes && <p className="text-[11px] text-[#7A686E] mt-1">{s.notes}</p>}
                  </div>
                  <button
                    type="button"
                    onClick={() => onDelete(s.id)}
                    aria-label={tr('Xóa phiên', 'Delete session')}
                    className="p-1.5 rounded-xl text-[#B09BA3] hover:text-[#D9534F] hover:bg-[#FDECEC] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })
        )}
      </section>
    </div>
  );
};

interface ContractionTimerViewProps {
  contractions: ContractionRecord[];
  onAdd: (record: ContractionRecord) => void;
  onDelete: (id: string) => void;
  onClear: () => void;
}

const ContractionTimerView: React.FC<ContractionTimerViewProps> = ({
  contractions,
  onAdd,
  onDelete,
  onClear,
}) => {
  const { lang, tr } = useAppLanguage();
  const [activeStartMs, setActiveStartMs] = useState<number | null>(null);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [intensity, setIntensity] = useState<'mild' | 'moderate' | 'strong'>('moderate');

  useEffect(() => {
    if (activeStartMs === null) return;
    const interval = window.setInterval(() => {
      setElapsedSec(Math.floor((Date.now() - activeStartMs) / 1000));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [activeStartMs]);

  const sortedDesc = [...contractions].sort((a, b) =>
    b.startedAt.localeCompare(a.startedAt)
  );
  const lastContraction = sortedDesc[0];

  const stats511 = evaluateContraction511(contractions);

  const handleToggle = () => {
    if (activeStartMs === null) {
      setActiveStartMs(Date.now());
      setElapsedSec(0);
    } else {
      const endMs = Date.now();
      const durationSeconds = Math.max(1, Math.floor((endMs - activeStartMs) / 1000));
      const intervalSeconds = lastContraction
        ? Math.max(
            0,
            Math.floor((activeStartMs - new Date(lastContraction.startedAt).getTime()) / 1000)
          )
        : undefined;

      onAdd({
        id: `con-${endMs}`,
        startedAt: new Date(activeStartMs).toISOString(),
        endedAt: new Date(endMs).toISOString(),
        durationSeconds,
        intervalSeconds,
        intensity,
      });
      setActiveStartMs(null);
      setElapsedSec(0);
    }
  };

  return (
    <div className="space-y-4">
      {/* 5-1-1 Alert Banner if triggered */}
      {stats511.shouldAlert && (
        <div className="rounded-3xl bg-[#FDECEC] border border-[#F5B8B8] p-4 flex items-start gap-2.5 text-[#A93838]">
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
          <div className="text-xs">
            <p className="font-bold">{tr('Đạt dấu hiệu quy tắc 5-1-1!', '5-1-1 Rule Triggered!')}</p>
            <p className="mt-0.5">
              {tr(
                'Các cơn gò xuất hiện đều đặn (cách nhau ≤ 5 phút, kéo dài ~1 phút trong khoảng 1 giờ). Mẹ hãy chuẩn bị đồ đi sinh và liên hệ ngay bệnh viện / bác sĩ!',
                'Contractions are ~5 mins apart, lasting ~1 min for ~1 hour. Pack your bag and call your hospital / doctor now!'
              )}
            </p>
          </div>
        </div>
      )}

      <section className="bg-white rounded-3xl p-5 border border-[#F3E4E0] shadow-xs text-center space-y-4">
        <div>
          <h3 className="text-sm font-bold text-[#3D3136]">
            {tr('Bộ đếm cơn gò chuyển dạ', 'Contraction Timer')}
          </h3>
          <p className="text-[11px] text-[#7A686E] mt-0.5">
            {tr(
              'Quy tắc 5-1-1: Gò cách nhau ≤ 5 phút · Kéo dài ≥ 1 phút · Liên tục trong 1 giờ',
              '5-1-1 Rule: ≤ 5 min apart · ≥ 1 min duration · Consistently for 1 hour'
            )}
          </p>
        </div>

        <button
          type="button"
          onClick={handleToggle}
          className={`w-40 h-40 mx-auto rounded-full text-white shadow-lg flex flex-col items-center justify-center transition active:scale-95 cursor-pointer ${
            activeStartMs !== null
              ? 'bg-gradient-to-br from-[#F08A6C] to-[#D95C5C] shadow-[#D95C5C]/30 animate-gentle-pulse'
              : 'bg-gradient-to-br from-[#8FC1AE] to-[#6A9E8B] shadow-[#6A9E8B]/25'
          }`}
        >
          {activeStartMs !== null ? (
            <>
              <Square className="w-8 h-8 mb-1 fill-current" />
              <span className="text-2xl font-extrabold">{formatDuration(elapsedSec)}</span>
              <span className="text-xs font-semibold mt-1">{tr('Hết cơn gò', 'End Contraction')}</span>
            </>
          ) : (
            <>
              <Activity className="w-9 h-9 mb-1" />
              <span className="text-sm font-bold">{tr('Bắt đầu gò', 'Start Timer')}</span>
              <span className="text-[11px] opacity-90 mt-0.5">
                {tr('Chạm khi bụng cứng lên', 'Tap when belly tightens')}
              </span>
            </>
          )}
        </button>

        {/* Intensity selector */}
        <div className="flex items-center justify-center gap-2">
          {(
            [
              { value: 'mild', label: tr('Nhẹ', 'Mild') },
              { value: 'moderate', label: tr('Vừa', 'Moderate') },
              { value: 'strong', label: tr('Mạnh', 'Strong') },
            ] as const
          ).map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setIntensity(item.value)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                intensity === item.value
                  ? 'bg-[#FDF0F3] border-[#E87A90] text-[#D65D76]'
                  : 'bg-[#FFFBF9] border-[#EFE0DC] text-[#6E5C63]'
              }`}
            >
              {tr('Mức', '')} {item.label}
            </button>
          ))}
        </div>

        {/* Summary Stats */}
        {contractions.length > 0 && (
          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <div className="bg-[#FFF9F6] rounded-2xl p-2.5 border border-[#F5E7E3]">
              <p className="text-[11px] text-[#7A686E]">{tr('TB thời lượng', 'Avg Duration')}</p>
              <p className="text-sm font-extrabold text-[#3D3136]">
                {formatDuration(stats511.avgDurationSec)}
              </p>
            </div>
            <div className="bg-[#FFF9F6] rounded-2xl p-2.5 border border-[#F5E7E3]">
              <p className="text-[11px] text-[#7A686E]">{tr('TB khoảng cách', 'Avg Frequency')}</p>
              <p className="text-sm font-extrabold text-[#3D3136]">
                {stats511.avgIntervalSec !== null
                  ? formatDuration(stats511.avgIntervalSec)
                  : '--:--'}
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Contractions History */}
      <section className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#3D3136]">
            {tr(`Các cơn gò gần đây (${contractions.length})`, `Recent Contractions (${contractions.length})`)}
          </h3>
          {contractions.length > 0 && (
            <button
              type="button"
              onClick={onClear}
              className="text-xs font-semibold text-[#C94A4A] hover:underline cursor-pointer"
            >
              {tr('Xóa tất cả', 'Clear All')}
            </button>
          )}
        </div>

        {sortedDesc.length === 0 ? (
          <div className="bg-white rounded-3xl p-5 text-center border border-[#F3E4E0] text-xs text-[#7A686E]">
            {tr('Chưa ghi nhận cơn gò nào.', 'No contractions logged yet.')}
          </div>
        ) : (
          sortedDesc.map((c) => {
            const startTime = new Date(c.startedAt).toLocaleTimeString(
              lang === 'en' ? 'en-US' : 'vi-VN',
              {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
              }
            );
            const intensityLabel =
              c.intensity === 'mild'
                ? tr('Nhẹ', 'Mild')
                : c.intensity === 'strong'
                  ? tr('Mạnh', 'Strong')
                  : tr('Vừa', 'Moderate');

            return (
              <div
                key={c.id}
                className="bg-white rounded-2xl p-3 border border-[#F3E4E0] flex items-center justify-between"
              >
                <div className="text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#3D3136]">{startTime}</span>
                    <span className="px-2 py-0.5 rounded-full bg-[#FDF0F3] text-[#C84E68] font-bold text-[10px]">
                      {tr('Kéo dài', 'Lasted')} {formatDuration(c.durationSeconds)}
                    </span>
                    <span className="text-[10px] text-[#7A686E] font-semibold">
                      ({intensityLabel})
                    </span>
                  </div>
                  {c.intervalSeconds !== undefined && (
                    <p className="text-[11px] text-[#7A686E] mt-0.5">
                      {tr('Cách cơn trước:', 'Interval:')} {formatDuration(c.intervalSeconds)}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => onDelete(c.id)}
                  aria-label={tr('Xóa cơn gò', 'Delete contraction')}
                  className="p-1.5 rounded-xl text-[#B09BA3] hover:text-[#D9534F] cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })
        )}
      </section>
    </div>
  );
};

interface PrenatalExercisesViewProps {
  currentTrimester: 1 | 2 | 3;
  exerciseLogs: Record<string, string[]>;
  onToggleExerciseToday: (exerciseId: string) => void;
}

const PrenatalExercisesView: React.FC<PrenatalExercisesViewProps> = ({
  currentTrimester,
  exerciseLogs,
  onToggleExerciseToday,
}) => {
  const { lang, tr } = useAppLanguage();
  const [trimesterFilter, setTrimesterFilter] = useState<'all' | 1 | 2 | 3>(currentTrimester);
  const [selectedExerciseId, setSelectedExerciseId] = useState<string | null>(null);
  const todayStr = formatLocalDate(new Date());
  const completedToday = exerciseLogs[todayStr] ?? [];

  const selectedExerciseRaw = selectedExerciseId
    ? PRENATAL_EXERCISES.find((e) => e.id === selectedExerciseId) ?? null
    : null;
  const selectedExercise = selectedExerciseRaw ? localizeExercise(selectedExerciseRaw, lang) : null;

  if (selectedExercise) {
    return (
      <ExerciseDetailView
        exercise={selectedExercise}
        isDoneToday={completedToday.includes(selectedExercise.id)}
        onToggleDoneToday={() => onToggleExerciseToday(selectedExercise.id)}
        onBack={() => setSelectedExerciseId(null)}
      />
    );
  }

  const filtered = PRENATAL_EXERCISES.filter(
    (ex) => trimesterFilter === 'all' || ex.trimesters.includes(trimesterFilter)
  ).map((ex) => localizeExercise(ex, lang));

  return (
    <div className="space-y-3.5">
      <section className="rounded-3xl bg-gradient-to-br from-[#FDE8ED] to-[#EEF7F3] p-4 border border-[#F3D8DF]">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-[#3D3136] flex items-center gap-1.5">
              <Dumbbell className="w-4 h-4 text-[#D65D76]" />
              {tr('Bài tập tốt cho mẹ & bé', 'Prenatal Exercises')}
            </h3>
            <p className="text-[11px] text-[#6E5C63] mt-0.5">
              {tr('Hôm nay đã tập:', 'Completed today:')}{' '}
              <span className="font-bold text-[#3F7A61]">
                {completedToday.length} {tr('bài', 'done')}
              </span>{' '}
              · {tr(`Gợi ý theo Tam cá nguyệt ${currentTrimester}`, `Suggested for Trimester ${currentTrimester}`)}
            </p>
          </div>
        </div>
      </section>

      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {(
          [
            { id: currentTrimester, label: `${tr('Quý', 'Tri')} ${currentTrimester} (${tr('Hiện tại', 'Now')})` },
            { id: 'all' as const, label: tr('Tất cả giai đoạn', 'All trimesters') },
            ...(currentTrimester !== 1 ? [{ id: 1 as const, label: tr('Quý 1', 'Tri 1') }] : []),
            ...(currentTrimester !== 2 ? [{ id: 2 as const, label: tr('Quý 2', 'Tri 2') }] : []),
            ...(currentTrimester !== 3 ? [{ id: 3 as const, label: tr('Quý 3', 'Tri 3') }] : []),
          ]
        ).map((item) => (
          <button
            key={String(item.id)}
            type="button"
            onClick={() => setTrimesterFilter(item.id)}
            className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap cursor-pointer transition ${
              trimesterFilter === item.id
                ? 'bg-[#E87A90] text-white'
                : 'bg-white text-[#6E5C63] border border-[#EFE0DC]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((ex) => {
          const done = completedToday.includes(ex.id);
          return (
            <article
              key={ex.id}
              className={`rounded-3xl p-4 border transition space-y-2.5 ${
                done ? 'bg-[#F5FBF8] border-[#CBE5D8]' : 'bg-white border-[#F3E4E0]'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <span className="w-10 h-10 rounded-2xl bg-[#FFF5F2] border border-[#F5E4DD] flex items-center justify-center text-xl shrink-0">
                    {ex.emoji}
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-[#3D3136]">{ex.title}</h4>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FDF0F3] text-[#D65D76]">
                        {ex.durationLabel}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#EFF7F3] text-[#3F7A61]">
                        {ex.intensity}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleExerciseToday(ex.id)}
                  className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold flex items-center gap-1 shrink-0 cursor-pointer transition ${
                    done
                      ? 'bg-[#7BAE9B] text-white'
                      : 'bg-[#FAF2EE] hover:bg-[#F3E3DD] text-[#5D4B52]'
                  }`}
                >
                  {done ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" /> {tr('Đã tập', 'Done')}
                    </>
                  ) : (
                    <>
                      <Circle className="w-3.5 h-3.5" /> {tr('Đánh dấu', 'Mark')}
                    </>
                  )}
                </button>
              </div>

              <div className="text-xs text-[#4F4046] bg-[#FFF9F6] rounded-2xl p-2.5 border border-[#F5E7E3]">
                <span className="font-bold text-[#D65D76]">{tr('Lợi ích: ', 'Benefits: ')}</span>
                {ex.benefitsForMomAndBaby}
              </div>

              <div className="space-y-1 text-xs text-[#5D4B52] pl-1">
                {ex.detailedSteps.map((step, idx) => (
                  <div key={step.title} className="flex items-start gap-2">
                    <span className="w-4 h-4 rounded-full bg-[#FAF0EC] text-[#D65D76] font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="font-semibold text-[#4F4046]">{step.title}</span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setSelectedExerciseId(ex.id)}
                className="w-full py-2.5 px-3 rounded-2xl bg-[#FDF0F3] hover:bg-[#FCE2E8] text-[#D65D76] text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition"
              >
                {tr('Xem hướng dẫn chi tiết & Tập theo bước', 'View Details & Guided Timer')}
                <ChevronRight className="w-4 h-4" />
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
};

interface BellyGrowthViewProps {
  currentWeek: number;
  records: BellyGrowthRecord[];
  onAddRecord: (record: BellyGrowthRecord) => void;
  onDeleteRecord: (id: string) => void;
}

const BellyGrowthView: React.FC<BellyGrowthViewProps> = ({
  currentWeek,
  records,
  onAddRecord,
  onDeleteRecord,
}) => {
  const { tr } = useAppLanguage();
  const [showForm, setShowForm] = useState(false);
  const [date, setDate] = useState(() => formatLocalDate(new Date()));
  const [week, setWeek] = useState(String(currentWeek));
  const [circumference, setCircumference] = useState('');
  const [fundalHeight, setFundalHeight] = useState('');
  const [notes, setNotes] = useState('');
  const [photoDataUrls, setPhotoDataUrls] = useState<string[]>([]);
  const [error, setError] = useState('');
  const photoInputRef = useRef<HTMLInputElement | null>(null);
  const cameraInputRef = useRef<HTMLInputElement | null>(null);

  const sortedAsc = useMemo(
    () => [...records].sort((a, b) => a.week - b.week || a.date.localeCompare(b.date)),
    [records]
  );
  const sortedDesc = useMemo(() => [...sortedAsc].reverse(), [sortedAsc]);
  const latest = sortedDesc[0];
  const first = sortedAsc[0];
  const totalDelta =
    latest && first && sortedAsc.length >= 2
      ? Number((latest.bellyCircumferenceCm - first.bellyCircumferenceCm).toFixed(1))
      : null;

  const handlePhotoPick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = '';
    if (files.length === 0) return;
    try {
      const nextUrls: string[] = [];
      for (const file of files) {
        nextUrls.push(await compressImageFile(file, 720, 0.78));
      }
      setPhotoDataUrls((prev) => [...prev, ...nextUrls]);
    } catch {
      setError('Không thể xử lý ảnh bụng bầu.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const circ = Number(circumference);
    const wk = Number(week);
    const fh = fundalHeight.trim() ? Number(fundalHeight) : undefined;

    if (!Number.isFinite(circ) || circ < 50 || circ > 180) {
      setError('Vòng bụng nên nằm trong khoảng 50–180 cm.');
      return;
    }
    if (!Number.isFinite(wk) || wk < 1 || wk > 42) {
      setError('Tuần thai phải từ 1 đến 42.');
      return;
    }

    setError('');
    onAddRecord({
      id: `belly-${Date.now()}`,
      date,
      week: Math.round(wk),
      bellyCircumferenceCm: Number(circ.toFixed(1)),
      fundalHeightCm: fh,
      photoDataUrl: photoDataUrls[0],
      photoDataUrls: photoDataUrls.length > 0 ? photoDataUrls : undefined,
      notes: notes.trim() || undefined,
    });
    setCircumference('');
    setFundalHeight('');
    setNotes('');
    setPhotoDataUrls([]);
    setShowForm(false);
  };

  return (
    <div className="space-y-3.5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-[#3D3136]">
            {tr('Tăng trưởng bụng bầu', 'Belly Growth Tracker')}
          </h3>
          <p className="text-[11px] text-[#7A686E]">
            {latest
              ? `${tr('Gần nhất:', 'Latest:')} ${latest.bellyCircumferenceCm} cm (${tr('Tuần', 'Week')} ${latest.week})${
                  totalDelta !== null ? ` · +${totalDelta} cm` : ''
                }`
              : tr('Theo dõi vòng bụng & bề cao tử cung qua từng tuần', 'Track belly size & fundal height week by week')}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="inline-flex items-center gap-1 px-3 py-2 rounded-2xl bg-[#E87A90] hover:bg-[#DC667E] text-white text-xs font-bold cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          {showForm ? tr('Đóng', 'Close') : tr('Đo bụng', 'Add Entry')}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl p-4 border border-[#F3D7DE] space-y-3"
        >
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[11px] font-semibold text-[#6E5C63] mb-1">
                {tr('Ngày đo', 'Date')}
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
                {tr('Tuần thai', 'Week')}
              </label>
              <input
                type="number"
                min={1}
                max={42}
                value={week}
                onChange={(e) => setWeek(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[11px] font-semibold text-[#6E5C63] mb-1">
                {tr('Vòng bụng (cm) *', 'Belly size (cm) *')}
              </label>
              <input
                type="number"
                step="0.5"
                required
                placeholder={tr('VD: 94.5', 'e.g. 94.5')}
                value={circumference}
                onChange={(e) => setCircumference(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#6E5C63] mb-1">
                {tr('Bề cao tử cung (cm)', 'Fundal height (cm)')}
              </label>
              <input
                type="number"
                step="0.5"
                placeholder={tr('VD: 24', 'e.g. 24')}
                value={fundalHeight}
                onChange={(e) => setFundalHeight(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs"
              />
            </div>
          </div>

          <input
            ref={photoInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handlePhotoPick}
            className="hidden"
          />
          <input
            ref={cameraInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handlePhotoPick}
            className="hidden"
          />

          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => photoInputRef.current?.click()}
                className="px-3 py-2 rounded-xl bg-[#FDF0F3] text-[#D65D76] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ImagePlus className="w-4 h-4" />
                {photoDataUrls.length > 0
                  ? tr(`+ Chọn thêm ảnh (${photoDataUrls.length})`, `+ Pick More (${photoDataUrls.length})`)
                  : tr('Chọn nhiều ảnh kỷ niệm', 'Pick Bump Photos')}
              </button>
              <button
                type="button"
                onClick={() => cameraInputRef.current?.click()}
                className="px-3 py-2 rounded-xl bg-[#EFF7F3] text-[#3F7A61] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Camera className="w-4 h-4" />
                {tr('Chụp thêm ảnh', 'Take Photo')}
              </button>
            </div>
            {photoDataUrls.length > 0 && (
              <div className="grid grid-cols-3 gap-2">
                {photoDataUrls.map((url, idx) => (
                  <div
                    key={idx}
                    className="relative rounded-xl overflow-hidden border border-[#F3E4E0] bg-[#FAF6F4]"
                  >
                    <img
                      src={url}
                      alt={tr(`Ảnh bụng bầu ${idx + 1}`, `Bump photo ${idx + 1}`)}
                      className="w-full h-20 object-cover"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setPhotoDataUrls((prev) => prev.filter((_, i) => i !== idx))
                      }
                      aria-label={tr('Xóa ảnh này', 'Remove photo')}
                      className="absolute top-1 right-1 p-1 rounded-full bg-black/60 text-white cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={tr('Ghi chú (VD: Bụng tròn hơn, bé đạp rõ...)', 'Notes (e.g. Baby bump growing...)')}
            className="w-full px-3 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs"
          />

          {error && (
            <p className="text-xs text-[#C94A4A] bg-[#FDECEC] px-3 py-2 rounded-xl">{error}</p>
          )}

          <button
            type="submit"
            className="w-full py-2.5 rounded-2xl bg-[#E87A90] text-white text-xs font-bold cursor-pointer"
          >
            {tr('Lưu số đo bụng bầu', 'Save Measurement')}
          </button>
        </form>
      )}

      {/* Chart + Reference */}
      <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-2.5">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-[#E87A90]" /> {tr('Biểu đồ vòng bụng (cm)', 'Belly Growth Chart (cm)')}
          </h4>
          {currentWeek >= 20 && currentWeek <= 36 && (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#EFF7F3] text-[#3F7A61]">
              {tr(`Bề cao TC chuẩn tuần ${currentWeek}:`, `Fundal Week ${currentWeek}:`)} ~{currentWeek - 2}–{currentWeek + 2} cm
            </span>
          )}
        </div>
        <BellyChart points={sortedAsc} />
      </section>

      {/* History */}
      <section className="space-y-2">
        <h4 className="text-sm font-bold text-[#3D3136]">
          {tr(`Nhật ký vòng bụng (${sortedDesc.length})`, `Belly Log (${sortedDesc.length})`)}
        </h4>
        {sortedDesc.length === 0 ? (
          <div className="bg-white rounded-3xl p-5 text-center border border-[#F3E4E0] text-xs text-[#7A686E]">
            {tr(
              'Chưa có số đo nào. Nhấn "Đo bụng" để lưu hành trình bụng bầu lớn lên mỗi tuần nhé.',
              'No measurements yet. Tap "Add Entry" to track weekly growth.'
            )}
          </div>
        ) : (
          sortedDesc.map((rec) => (
            <div
              key={rec.id}
              className="bg-white rounded-3xl p-3.5 border border-[#F3E4E0] space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-[#3D3136]">
                    {tr('Tuần', 'Week')} {rec.week} · {formatDisplayDateVi(rec.date)}
                  </span>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#FDF0F3] text-[#C84E68]">
                    {tr('Vòng bụng', 'Belly')} {rec.bellyCircumferenceCm} cm
                  </span>
                  {rec.fundalHeightCm !== undefined && (
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#EFF7F3] text-[#3F7A61]">
                      {tr('Bề cao TC', 'Fundal')} {rec.fundalHeightCm} cm
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteRecord(rec.id)}
                  aria-label={tr('Xóa số đo bụng', 'Delete record')}
                  className="p-1.5 rounded-xl text-[#B09BA3] hover:text-[#D9534F] cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              {(() => {
                const imgs =
                  rec.photoDataUrls && rec.photoDataUrls.length > 0
                    ? rec.photoDataUrls
                    : rec.photoDataUrl
                      ? [rec.photoDataUrl]
                      : [];
                if (imgs.length === 0) return null;
                return (
                  <div className={imgs.length > 1 ? 'grid grid-cols-2 gap-2' : ''}>
                    {imgs.map((src, idx) => (
                      <img
                        key={idx}
                        src={src}
                        alt={`Bụng bầu tuần ${rec.week} - ${idx + 1}`}
                        className={`w-full ${
                          imgs.length > 1 ? 'h-32' : 'h-40'
                        } object-cover rounded-2xl border border-[#F3E4E0]`}
                      />
                    ))}
                  </div>
                );
              })()}
              {rec.notes && <p className="text-xs text-[#6E5C63]">{rec.notes}</p>}
            </div>
          ))
        )}
      </section>
    </div>
  );
};

const BellyChart: React.FC<{ points: BellyGrowthRecord[] }> = ({ points }) => {
  const { tr } = useAppLanguage();
  if (points.length < 2) {
    return (
      <div className="h-28 rounded-2xl bg-[#FFF9F6] border border-dashed border-[#EED9D3] flex items-center justify-center text-xs text-[#8A777D] text-center px-4">
        {tr(
          'Cần ít nhất 2 lần đo vòng bụng để hiển thị biểu đồ tăng trưởng.',
          'Add at least 2 measurements to display the growth chart.'
        )}
      </div>
    );
  }

  const recent = points.slice(-8);
  const width = 340;
  const height = 130;
  const padX = 28;
  const padY = 20;

  const vals = recent.map((p) => p.bellyCircumferenceCm);
  const minV = Math.floor(Math.min(...vals) - 2);
  const maxV = Math.ceil(Math.max(...vals) + 2);
  const range = Math.max(4, maxV - minV);

  const coords = recent.map((p, idx) => {
    const x = padX + (idx / (recent.length - 1)) * (width - padX * 2);
    const y = height - padY - ((p.bellyCircumferenceCm - minV) / range) * (height - padY * 2);
    return { x, y, p };
  });

  const path = coords
    .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(' ');

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-32">
      <path
        d={path}
        fill="none"
        stroke="#7BAE9B"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {coords.map(({ x, y, p }) => (
        <g key={p.id}>
          <circle cx={x} cy={y} r="4" fill="#FFFFFF" stroke="#7BAE9B" strokeWidth="2.5" />
          <text x={x} y={y - 8} textAnchor="middle" fontSize="9" fontWeight="700" fill="#3F7A61">
            {p.bellyCircumferenceCm}
          </text>
          <text x={x} y={height - 4} textAnchor="middle" fontSize="8.5" fill="#9A878E">
            {tr('T', 'W')}{p.week}
          </text>
        </g>
      ))}
    </svg>
  );
};
