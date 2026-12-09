import React, { useState } from 'react';
import {
  CalendarCheck2,
  CheckCircle2,
  Circle,
  Pill,
  Plus,
  Stethoscope,
  Syringe,
  TestTube2,
  Trash2,
} from 'lucide-react';
import type {
  MilestonePhase,
  PregnancyProfile,
  PrenatalMilestone,
  SupplementItem,
} from '../types/pregnancy';
import {
  addDays,
  computeGestationalInfo,
  formatDisplayDateVi,
  formatLocalDate,
} from '../utils/pregnancyCalc';
import { useAppLanguage } from '../utils/i18n';
import { localizeMilestone, localizeSupplement } from '../utils/i18nData';

interface ScheduleTabProps {
  profile: PregnancyProfile;
  milestones: PrenatalMilestone[];
  supplements: SupplementItem[];
  supplementLogs: Record<string, string[]>;
  onToggleMilestone: (id: string) => void;
  onUpdateMilestoneDetails: (id: string, scheduledDate?: string, notes?: string) => void;
  onAddMilestone: (milestone: PrenatalMilestone) => void;
  onDeleteMilestone: (id: string) => void;
  onToggleSupplementToday: (id: string) => void;
  onAddSupplement: (sup: SupplementItem) => void;
  onDeleteSupplement: (id: string) => void;
}

export const ScheduleTab: React.FC<ScheduleTabProps> = ({
  profile,
  milestones,
  supplements,
  supplementLogs,
  onToggleMilestone,
  onUpdateMilestoneDetails,
  onAddMilestone,
  onDeleteMilestone,
  onToggleSupplementToday,
  onAddSupplement,
  onDeleteSupplement,
}) => {
  const { lang, tr } = useAppLanguage();
  const [subTab, setSubTab] = useState<'milestones' | 'supplements'>('milestones');
  const [phaseFilter, setPhaseFilter] = useState<'all' | MilestonePhase>('all');
  const [showAddMilestone, setShowAddMilestone] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newPhase, setNewPhase] = useState<MilestonePhase>('pregnancy');
  const [newWeek, setNewWeek] = useState('28');
  const [newDate, setNewDate] = useState('');
  const [newCategory, setNewCategory] = useState<'checkup' | 'test' | 'vaccine'>('checkup');
  const [newDesc, setNewDesc] = useState('');

  const [showAddSup, setShowAddSup] = useState(false);
  const [supName, setSupName] = useState('');
  const [supDosage, setSupDosage] = useState('');
  const [supTime, setSupTime] = useState<SupplementItem['timeOfDay']>('Sáng');

  const gestInfo = computeGestationalInfo(profile.inputMode, profile.referenceDate);
  const todayStr = formatLocalDate(new Date());
  const checkedToday = supplementLogs[todayStr] ?? [];

  const handleCreateMilestone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const wk =
      newPhase === 'pre_pregnancy'
        ? 0
        : newPhase === 'postpartum'
          ? 42
          : Math.min(42, Math.max(1, Number(newWeek) || gestInfo.week));
    onAddMilestone({
      id: `m-custom-${Date.now()}`,
      phase: newPhase,
      timingLabel:
        newPhase === 'pre_pregnancy'
          ? 'Trước khi mang thai'
          : newPhase === 'postpartum'
            ? 'Sau khi sinh'
            : undefined,
      title: newTitle.trim(),
      weekFrom: wk,
      weekTo: wk,
      category: newCategory,
      description: newDesc.trim() || 'Lịch hẹn khám / xét nghiệm cá nhân.',
      completed: false,
      scheduledDate: newDate || undefined,
      isCustom: true,
    });
    setNewTitle('');
    setNewDate('');
    setNewDesc('');
    setShowAddMilestone(false);
  };

  const handleCreateSupplement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supName.trim()) return;
    onAddSupplement({
      id: `sup-${Date.now()}`,
      name: supName.trim(),
      dosage: supDosage.trim() || 'Theo chỉ định bác sĩ',
      timeOfDay: supTime,
      active: true,
    });
    setSupName('');
    setSupDosage('');
    setShowAddSup(false);
  };

  const completedCount = milestones.filter((m) => m.completed).length;
  const filteredMilestones = milestones
    .filter((m) => phaseFilter === 'all' || (m.phase ?? 'pregnancy') === phaseFilter)
    .sort((a, b) => a.weekFrom - b.weekFrom);

  return (
    <div className="space-y-4 pb-4">
      <div className="grid grid-cols-2 gap-2 p-1.5 bg-[#F5E9E4] rounded-2xl">
        <button
          type="button"
          onClick={() => setSubTab('milestones')}
          className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition ${
            subTab === 'milestones' ? 'bg-white text-[#D65D76] shadow-xs' : 'text-[#6E5C63]'
          }`}
        >
          <CalendarCheck2 className="w-4 h-4" /> {tr('Lịch khám', 'Checkups')} ({completedCount}/{milestones.length})
        </button>
        <button
          type="button"
          onClick={() => setSubTab('supplements')}
          className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition ${
            subTab === 'supplements' ? 'bg-white text-[#D65D76] shadow-xs' : 'text-[#6E5C63]'
          }`}
        >
          <Pill className="w-4 h-4" /> {tr('Vitamin', 'Vitamins')} ({checkedToday.length}/{supplements.length})
        </button>
      </div>

      {subTab === 'milestones' ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#7A686E]">
              {tr('Đầy đủ mốc khám & xét nghiệm', 'Milestones & tests:')}{' '}
              <span className="font-bold">{tr('Trước · Trong · Sau', 'Pre · During · Post')}</span>{' '}
              {tr('sinh.', 'birth.')}
            </p>
            <button
              type="button"
              onClick={() => setShowAddMilestone((v) => !v)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#E87A90] text-white text-xs font-bold shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> {tr('Thêm lịch', 'Add')}
            </button>
          </div>

          {/* Phase filter pills */}
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {(
              [
                { id: 'all', label: `${tr('Tất cả', 'All')} (${milestones.length})` },
                {
                  id: 'pre_pregnancy',
                  label: `${tr('Trước mang thai', 'Pre-pregnancy')} (${milestones.filter((m) => m.phase === 'pre_pregnancy').length})`,
                },
                {
                  id: 'pregnancy',
                  label: `${tr('Trong thai kỳ', 'Pregnancy')} (${milestones.filter((m) => (m.phase ?? 'pregnancy') === 'pregnancy').length})`,
                },
                {
                  id: 'postpartum',
                  label: `${tr('Sau sinh', 'Postpartum')} (${milestones.filter((m) => m.phase === 'postpartum').length})`,
                },
              ] as const
            ).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPhaseFilter(p.id)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap cursor-pointer transition ${
                  phaseFilter === p.id
                    ? 'bg-[#7BAE9B] text-white'
                    : 'bg-white text-[#6E5C63] border border-[#EFE0DC]'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          {showAddMilestone && (
            <form
              onSubmit={handleCreateMilestone}
              className="bg-white rounded-3xl p-4 border border-[#F3D7DE] space-y-3"
            >
              <h4 className="text-xs font-bold text-[#3D3136]">
                {tr('Thêm lịch khám / xét nghiệm mới', 'Add New Checkup / Test')}
              </h4>
              <div className="grid grid-cols-3 gap-1 bg-[#FAF0EC] p-1 rounded-xl">
                {(
                  [
                    { id: 'pre_pregnancy', label: tr('Trước thai', 'Pre-preg') },
                    { id: 'pregnancy', label: tr('Thai kỳ', 'Pregnancy') },
                    { id: 'postpartum', label: tr('Sau sinh', 'Postpartum') },
                  ] as const
                ).map((ph) => (
                  <button
                    key={ph.id}
                    type="button"
                    onClick={() => setNewPhase(ph.id)}
                    className={`py-1.5 rounded-lg text-[11px] font-bold cursor-pointer ${
                      newPhase === ph.id ? 'bg-white text-[#D65D76] shadow-xs' : 'text-[#7A686E]'
                    }`}
                  >
                    {ph.label}
                  </button>
                ))}
              </div>
              <input
                type="text"
                required
                placeholder={tr('VD: Xét nghiệm Rubella / Khám hậu sản...', 'e.g. Glucose test / Postpartum visit...')}
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs"
              />
              <div className="grid grid-cols-3 gap-2">
                {newPhase === 'pregnancy' && (
                  <div>
                    <label className="block text-[10px] font-semibold text-[#6E5C63] mb-1">
                      {tr('Tuần thai', 'Week')}
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={42}
                      value={newWeek}
                      onChange={(e) => setNewWeek(e.target.value)}
                      className="w-full px-2.5 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs"
                    />
                  </div>
                )}
                <div className={newPhase === 'pregnancy' ? '' : 'col-span-2'}>
                  <label className="block text-[10px] font-semibold text-[#6E5C63] mb-1">
                    {tr('Loại', 'Type')}
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) =>
                      setNewCategory(e.target.value as 'checkup' | 'test' | 'vaccine')
                    }
                    className="w-full px-2 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs"
                  >
                    <option value="checkup">{tr('Khám bệnh', 'Checkup')}</option>
                    <option value="test">{tr('Xét nghiệm', 'Lab Test')}</option>
                    <option value="vaccine">{tr('Tiêm phòng', 'Vaccine')}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-semibold text-[#6E5C63] mb-1">
                    {tr('Ngày hẹn', 'Date')}
                  </label>
                  <input
                    type="date"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full px-2 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs"
                  />
                </div>
              </div>
              <input
                type="text"
                placeholder={tr('Ghi chú thêm (không bắt buộc)', 'Additional notes (optional)')}
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-2xl bg-[#E87A90] text-white text-xs font-bold cursor-pointer"
              >
                {tr('Lưu lịch hẹn', 'Save Appointment')}
              </button>
            </form>
          )}

          {filteredMilestones.map((rawM) => {
              const m = localizeMilestone(rawM, lang);
              const phase = m.phase ?? 'pregnancy';
              const estStart = formatDisplayDateVi(
                formatLocalDate(addDays(gestInfo.lmpDate, m.weekFrom * 7))
              );
              const estEnd = formatDisplayDateVi(
                formatLocalDate(addDays(gestInfo.lmpDate, m.weekTo * 7))
              );
              const isCurrent =
                phase === 'pregnancy' &&
                !m.completed &&
                gestInfo.rawWeek >= m.weekFrom &&
                gestInfo.rawWeek <= m.weekTo;

              const CatIcon =
                m.category === 'vaccine'
                  ? Syringe
                  : m.category === 'test'
                    ? TestTube2
                    : Stethoscope;

              const phaseBadgeLabel =
                phase === 'pre_pregnancy'
                  ? tr('Trước mang thai', 'Pre-pregnancy')
                  : phase === 'postpartum'
                    ? tr('Sau sinh', 'Postpartum')
                    : `${tr('Tuần', 'Week')} ${m.weekFrom}${m.weekTo !== m.weekFrom ? `–${m.weekTo}` : ''}`;

              return (
                <div
                  key={m.id}
                  className={`rounded-3xl p-4 border transition space-y-2 ${
                    m.completed
                      ? 'bg-[#F8FBF9] border-[#D5E9DF] opacity-85'
                      : isCurrent
                        ? 'bg-[#FFF5F7] border-[#E87A90] shadow-xs'
                        : 'bg-white border-[#F3E4E0]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleMilestone(m.id)}
                      className="flex items-start gap-2.5 text-left flex-1 cursor-pointer"
                    >
                      {m.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-[#5D9B84] shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="w-5 h-5 text-[#C7B3BA] shrink-0 mt-0.5" />
                      )}
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              phase === 'pre_pregnancy'
                                ? 'bg-[#EEF5FA] text-[#3A7499]'
                                : phase === 'postpartum'
                                  ? 'bg-[#EFF7F3] text-[#3F7A61]'
                                  : 'bg-[#FAF0EC] text-[#8A5A4A]'
                            }`}
                          >
                            <CatIcon className="w-3 h-3" />
                            {phaseBadgeLabel}
                          </span>
                          {isCurrent && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#E87A90] text-white">
                              {tr('Đang đến mốc', 'Current window')}
                            </span>
                          )}
                        </div>
                        <h4
                          className={`text-sm font-bold mt-1 ${
                            m.completed ? 'line-through text-[#6D8B7F]' : 'text-[#3D3136]'
                          }`}
                        >
                          {m.title}
                        </h4>
                        <p className="text-xs text-[#6E5C63] mt-0.5">{m.description}</p>
                        <p className="text-[11px] text-[#9A848B] mt-1">
                          {m.timingLabel
                            ? `${tr('Thời điểm:', 'Timing:')} ${m.timingLabel}`
                            : `${tr('Dự kiến:', 'Est.:')} ${estStart}${m.weekTo !== m.weekFrom ? ` – ${estEnd}` : ''}`}
                        </p>
                      </div>
                    </button>

                    {m.isCustom && (
                      <button
                        type="button"
                        onClick={() => onDeleteMilestone(m.id)}
                        aria-label={tr('Xóa lịch', 'Delete milestone')}
                        className="p-1.5 text-[#B09BA3] hover:text-[#D9534F] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {/* Optional scheduled date & note */}
                  <div className="pl-7 grid grid-cols-2 gap-2 pt-1">
                    <input
                      type="date"
                      value={m.scheduledDate ?? ''}
                      onChange={(e) =>
                        onUpdateMilestoneDetails(m.id, e.target.value || undefined, m.notes)
                      }
                      aria-label={tr('Ngày hẹn thực tế', 'Actual appointment date')}
                      className="px-2.5 py-1.5 rounded-xl border border-[#EFE0DC] bg-white text-[11px] text-[#5D4B52]"
                    />
                    <input
                      type="text"
                      value={m.notes ?? ''}
                      onChange={(e) =>
                        onUpdateMilestoneDetails(m.id, m.scheduledDate, e.target.value)
                      }
                      placeholder={tr('Ghi chú kết quả...', 'Result notes...')}
                      className="px-2.5 py-1.5 rounded-xl border border-[#EFE0DC] bg-white text-[11px] text-[#5D4B52]"
                    />
                  </div>
                </div>
              );
            })}
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#7A686E]">
              {tr(
                `Đánh dấu các viên uống mẹ đã dùng trong ngày hôm nay (${formatDisplayDateVi(todayStr)}).`,
                `Check off supplements taken today (${formatDisplayDateVi(todayStr)}).`
              )}
            </p>
            <button
              type="button"
              onClick={() => setShowAddSup((v) => !v)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#7BAE9B] text-white text-xs font-bold shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> {tr('Thêm thuốc', 'Add')}
            </button>
          </div>

          {showAddSup && (
            <form
              onSubmit={handleCreateSupplement}
              className="bg-white rounded-3xl p-4 border border-[#CFE3DA] space-y-3"
            >
              <input
                type="text"
                required
                placeholder={tr('Tên thuốc / Vitamin (VD: Magie B6)', 'Supplement name (e.g. Magnesium B6)')}
                value={supName}
                onChange={(e) => setSupName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder={tr('Liều dùng (VD: 1 viên sau ăn)', 'Dosage (e.g. 1 tablet after meal)')}
                  value={supDosage}
                  onChange={(e) => setSupDosage(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs"
                />
                <select
                  value={supTime}
                  onChange={(e) => setSupTime(e.target.value as SupplementItem['timeOfDay'])}
                  className="px-3 py-2 rounded-xl border border-[#EFE0DC] bg-[#FFFBF8] text-xs"
                >
                  <option value="Sáng">{tr('Buổi Sáng', 'Morning')}</option>
                  <option value="Trưa">{tr('Buổi Trưa', 'Afternoon')}</option>
                  <option value="Tối">{tr('Buổi Tối', 'Evening')}</option>
                  <option value="Bất kỳ">{tr('Bất kỳ', 'Anytime')}</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-2xl bg-[#7BAE9B] text-white text-xs font-bold cursor-pointer"
              >
                {tr('Thêm vào danh sách', 'Add to List')}
              </button>
            </form>
          )}

          {supplements.map((rawSup) => {
            const sup = localizeSupplement(rawSup, lang);
            const done = checkedToday.includes(sup.id);
            const timeEn =
              sup.timeOfDay === 'Sáng'
                ? 'Morning'
                : sup.timeOfDay === 'Trưa'
                  ? 'Afternoon'
                  : sup.timeOfDay === 'Tối'
                    ? 'Evening'
                    : 'Anytime';
            return (
              <div
                key={sup.id}
                className={`rounded-3xl p-3.5 border flex items-center justify-between gap-2 transition ${
                  done
                    ? 'bg-[#EFF7F3] border-[#CBE5D8]'
                    : 'bg-white border-[#F3E4E0]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onToggleSupplementToday(sup.id)}
                  className="flex items-center gap-3 text-left flex-1 cursor-pointer"
                >
                  {done ? (
                    <CheckCircle2 className="w-5 h-5 text-[#5D9B84] shrink-0" />
                  ) : (
                    <Circle className="w-5 h-5 text-[#C7B3BA] shrink-0" />
                  )}
                  <div>
                    <p
                      className={`text-sm font-bold ${
                        done ? 'line-through text-[#6D8B7F]' : 'text-[#3D3136]'
                      }`}
                    >
                      {sup.name}
                    </p>
                    <p className="text-xs text-[#7A686E]">
                      {sup.dosage} · <span className="font-semibold">{tr(sup.timeOfDay, timeEn)}</span>
                    </p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteSupplement(sup.id)}
                  aria-label={tr('Xóa thuốc', 'Remove supplement')}
                  className="p-1.5 text-[#B09BA3] hover:text-[#D9534F] cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
