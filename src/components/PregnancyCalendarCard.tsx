import React, { useMemo, useState } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import type { PregnancyAppState, PregnancyProfile } from '../types/pregnancy';
import { useAppLanguage } from '../utils/i18n';
import {
  computeGestationalInfo,
  formatDisplayDateVi,
  formatLocalDate,
  parseLocalDate,
} from '../utils/pregnancyCalc';

interface PregnancyCalendarCardProps {
  state: PregnancyAppState;
  profile: PregnancyProfile;
}

const WEEKDAYS_VI = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
const WEEKDAYS_EN = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const PregnancyCalendarCard: React.FC<PregnancyCalendarCardProps> = ({
  state,
  profile,
}) => {
  const { lang, tr } = useAppLanguage();
  const today = useMemo(() => new Date(), []);
  const todayStr = formatLocalDate(today);
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth()); // 0..11
  const [selectedDateStr, setSelectedDateStr] = useState(todayStr);

  const todayInfo = computeGestationalInfo(profile.inputMode, profile.referenceDate, today);
  const eddStr = formatLocalDate(todayInfo.eddDate);

  // Build lookup sets for dots
  const activityDates = useMemo(() => {
    const map = new Map<string, string[]>();
    const addNote = (d: string, label: string) => {
      const list = map.get(d) ?? [];
      list.push(label);
      map.set(d, list);
    };

    state.healthLogs.forEach((l) => {
      const parts: string[] = [];
      if (l.weightKg !== undefined) parts.push(`${l.weightKg} kg`);
      if (l.systolicBp !== undefined && l.diastolicBp !== undefined) {
        parts.push(`${tr('HA', 'BP')} ${l.systolicBp}/${l.diastolicBp}`);
      }
      if (parts.length > 0 || l.notes) {
        addNote(l.date, `${tr('Sức khỏe', 'Health')}: ${parts.join(' · ') || l.notes}`);
      }
    });

    state.ultrasoundPhotos.forEach((p) => {
      addNote(
        p.takenDate,
        `${tr(`Siêu âm tuần ${p.week}`, `Week ${p.week} Ultrasound`)}${p.notes ? `: ${p.notes}` : ''}`
      );
    });

    state.bellyRecords.forEach((b) => {
      addNote(
        b.date,
        tr(
          `Vòng bụng ${b.bellyCircumferenceCm} cm (Tuần ${b.week})`,
          `Belly ${b.bellyCircumferenceCm} cm (Week ${b.week})`
        )
      );
    });

    state.milestones.forEach((m) => {
      if (m.scheduledDate) {
        addNote(m.scheduledDate, `${tr('Lịch hẹn', 'Appointment')}: ${m.title}`);
      }
    });

    return map;
  }, [state.healthLogs, state.ultrasoundPhotos, state.bellyRecords, state.milestones, tr]);

  const calendarCells = useMemo(() => {
    const firstOfMonth = new Date(viewYear, viewMonth, 1);
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    // Convert JS getDay() (0=Sun..6=Sat) -> Monday-first offset (0=Mon..6=Sun)
    const startOffset = (firstOfMonth.getDay() + 6) % 7;

    const cells: (null | { day: number; dateStr: string })[] = [];
    for (let i = 0; i < startOffset; i++) {
      cells.push(null);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = formatLocalDate(new Date(viewYear, viewMonth, d));
      cells.push({ day: d, dateStr });
    }
    return cells;
  }, [viewYear, viewMonth]);

  const goPrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const goToday = () => {
    setViewYear(today.getFullYear());
    setViewMonth(today.getMonth());
    setSelectedDateStr(todayStr);
  };

  const selectedDateObj = parseLocalDate(selectedDateStr);
  const selectedWeekday = selectedDateObj.toLocaleDateString(lang === 'en' ? 'en-US' : 'vi-VN', {
    weekday: 'long',
  });
  const monthLabel =
    lang === 'en'
      ? new Date(viewYear, viewMonth, 1).toLocaleDateString('en-US', {
          month: 'short',
          year: 'numeric',
        })
      : `Tháng ${viewMonth + 1}/${viewYear}`;
  const weekdays = lang === 'en' ? WEEKDAYS_EN : WEEKDAYS_VI;
  const selectedEvents = activityDates.get(selectedDateStr) ?? [];
  const selectedGestInfo = computeGestationalInfo(
    profile.inputMode,
    profile.referenceDate,
    selectedDateObj
  );
  const isBeforeLmp = selectedDateObj.getTime() < todayInfo.lmpDate.getTime();
  const isEddDay = selectedDateStr === eddStr;

  return (
    <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-[#3D3136] flex items-center gap-1.5">
          <CalendarDays className="w-4 h-4 text-[#E87A90]" />
          {tr('Lịch ngày tháng năm', 'Pregnancy Calendar')}
        </h3>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={goPrevMonth}
            aria-label={tr('Tháng trước', 'Previous month')}
            className="w-7 h-7 rounded-xl bg-[#FAF2EE] hover:bg-[#F3E3DD] flex items-center justify-center text-[#5D4B52] cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-bold text-[#3D3136] min-w-[104px] text-center">
            {monthLabel}
          </span>
          <button
            type="button"
            onClick={goNextMonth}
            aria-label={tr('Tháng sau', 'Next month')}
            className="w-7 h-7 rounded-xl bg-[#FAF2EE] hover:bg-[#F3E3DD] flex items-center justify-center text-[#5D4B52] cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          {(viewYear !== today.getFullYear() ||
            viewMonth !== today.getMonth() ||
            selectedDateStr !== todayStr) && (
            <button
              type="button"
              onClick={goToday}
              className="ml-1 px-2 py-1 rounded-lg bg-[#FDF0F3] text-[#D65D76] text-[10px] font-bold cursor-pointer"
            >
              {tr('Hôm nay', 'Today')}
            </button>
          )}
        </div>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 gap-1 text-center">
        {weekdays.map((wd) => (
          <div key={wd} className="text-[10px] font-bold text-[#9A878E] py-1">
            {wd}
          </div>
        ))}

        {calendarCells.map((cell, idx) => {
          if (!cell) {
            return <div key={`empty-${idx}`} className="h-9" />;
          }
          const isToday = cell.dateStr === todayStr;
          const isSelected = cell.dateStr === selectedDateStr;
          const isEdd = cell.dateStr === eddStr;
          const hasActivity = activityDates.has(cell.dateStr);

          return (
            <button
              key={cell.dateStr}
              type="button"
              onClick={() => setSelectedDateStr(cell.dateStr)}
              className={`h-9 rounded-xl flex flex-col items-center justify-center relative text-xs font-bold transition cursor-pointer ${
                isToday
                  ? 'bg-[#E87A90] text-white shadow-xs'
                  : isEdd
                    ? 'bg-[#EFF7F3] text-[#3F7A61] border border-[#7BAE9B]'
                    : isSelected
                      ? 'bg-[#FDF0F3] text-[#D65D76] border border-[#E87A90]'
                      : 'text-[#3D3136] hover:bg-[#FAF4F1]'
              }`}
            >
              <span>{cell.day}</span>
              {(hasActivity || isEdd) && (
                <span
                  className={`w-1.5 h-1.5 rounded-full mt-0.5 ${
                    isToday
                      ? 'bg-white'
                      : isEdd
                        ? 'bg-[#5D9B84]'
                        : 'bg-[#E87A90]'
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Selected Day Info */}
      <div className="bg-[#FFF9F6] rounded-2xl p-3 border border-[#F5E7E3] space-y-1">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-bold text-[#3D3136] capitalize">
            {selectedWeekday}, {formatDisplayDateVi(selectedDateStr)}
          </p>
          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white text-[#D65D76] border border-[#F3D8DF]">
            {isBeforeLmp
              ? tr('Trước kỳ kinh cuối', 'Before LMP')
              : tr(
                  `Tuần ${selectedGestInfo.rawWeek} · ${selectedGestInfo.dayOfWeek} ngày`,
                  `Week ${selectedGestInfo.rawWeek} · Day ${selectedGestInfo.dayOfWeek}`
                )}
          </span>
        </div>

        {isEddDay && (
          <p className="text-xs font-bold text-[#3F7A61] flex items-center gap-1 pt-0.5">
            <Sparkles className="w-3.5 h-3.5" />{' '}
            {tr(
              `Ngày dự sinh (EDD) của ${profile.babyNickname}!`,
              `${profile.babyNickname}'s Estimated Due Date (EDD)!`
            )}
          </p>
        )}

        {selectedEvents.length > 0 ? (
          <div className="space-y-0.5 pt-0.5">
            {selectedEvents.map((ev, i) => (
              <p key={`${ev}-${i}`} className="text-[11px] text-[#5D4B52] flex items-start gap-1.5">
                <span className="text-[#E87A90]">•</span>
                <span>{ev}</span>
              </p>
            ))}
          </div>
        ) : (
          !isEddDay && (
            <p className="text-[11px] text-[#8A777D]">
              {tr(
                'Chưa có lịch hẹn hay ghi nhận sức khỏe nào vào ngày này.',
                'No appointments or health logs recorded for this day.'
              )}
            </p>
          )
        )}
      </div>
    </section>
  );
};
