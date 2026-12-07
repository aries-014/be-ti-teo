import React from 'react';
import {
  ArrowLeft,
  Baby,
  CalendarHeart,
  Eye,
  Footprints,
  HeartPulse,
  Luggage,
  MessageCircleHeart,
  Ruler,
  Scale,
} from 'lucide-react';
import { getGuideForWeek } from '../data/weeklyGuide';
import type { FamilySharedSnapshot } from '../types/pregnancy';
import {
  computeGestationalInfo,
  formatDisplayDateVi,
  formatDuration,
  formatLocalDate,
} from '../utils/pregnancyCalc';

interface FamilySharedViewProps {
  snapshot: FamilySharedSnapshot;
  isPreview?: boolean;
  onExit: () => void;
}

export const FamilySharedView: React.FC<FamilySharedViewProps> = ({
  snapshot,
  isPreview = false,
  onExit,
}) => {
  const info = computeGestationalInfo(snapshot.inputMode, snapshot.referenceDate);
  const guide = getGuideForWeek(info.week);
  const eddStr = formatDisplayDateVi(formatLocalDate(info.eddDate));
  const sharedTimeStr = new Date(snapshot.sharedAt).toLocaleString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="min-h-screen bg-[#F7ECE6] flex justify-center">
      <div className="w-full max-w-md min-h-screen bg-[#FFFBF7] flex flex-col shadow-xl shadow-[#E87A90]/10">
        {/* Top Banner */}
        <header className="sticky top-0 z-20 bg-[#FFFBF7]/95 backdrop-blur-md border-b border-[#F3E4E0] px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-8 h-8 rounded-xl bg-[#FDF0F3] text-[#D65D76] flex items-center justify-center shrink-0">
              <Eye className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h1 className="text-sm font-bold text-[#3D3136] truncate">
                {isPreview ? 'Xem trước góc nhìn Gia đình' : 'Gia đình cùng theo dõi'}
              </h1>
              <p className="text-[11px] text-[#8A777D] truncate">
                Cập nhật lúc {sharedTimeStr} · Chỉ xem
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#FAF0EC] hover:bg-[#F2E2DC] text-[#5D4B52] text-xs font-bold shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {isPreview ? 'Đóng xem trước' : 'Về trang chính'}
          </button>
        </header>

        <main className="flex-1 p-4 space-y-4">
          {/* Hero Pregnancy Card */}
          <section className="rounded-3xl bg-gradient-to-br from-[#FDE3E9] via-[#FFF0E8] to-[#EBF5F0] p-5 border border-[#F6D7DF]">
            <p className="text-xs font-semibold text-[#7A686E]">
              Hành trình của Mẹ {snapshot.momName} & {snapshot.babyNickname} 🌸
            </p>
            <div className="flex items-end justify-between mt-1">
              <div>
                <h2 className="text-2xl font-bold text-[#3D3136]">
                  Tuần {info.rawWeek}{' '}
                  <span className="text-sm font-semibold text-[#D65D76]">
                    · {info.dayOfWeek} ngày
                  </span>
                </h2>
                <p className="text-xs text-[#6E5C63] mt-0.5">
                  Tam cá nguyệt {info.trimester} · Dự sinh {eddStr}
                </p>
              </div>
              <div className="bg-white/85 px-3 py-1.5 rounded-2xl text-right">
                <p className="text-[10px] text-[#7A686E] font-semibold">Còn lại</p>
                <p className="text-base font-extrabold text-[#D65D76]">{info.daysRemaining} ngày</p>
              </div>
            </div>

            <div className="mt-3 h-2 bg-white/75 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#F4A6B8] via-[#E87A90] to-[#7BAE9B]"
                style={{ width: `${info.progressPercent}%` }}
              />
            </div>
          </section>

          {/* Mom's Note to Family */}
          {snapshot.familyNote && (
            <section className="bg-[#FFF7F2] rounded-3xl p-4 border border-[#F5DFD3] flex items-start gap-2.5">
              <MessageCircleHeart className="w-5 h-5 text-[#E87A90] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-[#B85C38]">
                  Lời nhắn từ Mẹ {snapshot.momName}
                </p>
                <p className="text-xs text-[#4F4046] mt-1 leading-relaxed">
                  "{snapshot.familyNote}"
                </p>
              </div>
            </section>
          )}

          {/* Baby Growth */}
          {snapshot.permissions.babyGrowth && (
            <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-2.5">
              <h3 className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5">
                <Baby className="w-4 h-4 text-[#E87A90]" />
                {snapshot.babyNickname} tuần {info.week}
              </h3>
              <div className="flex items-center gap-3.5 bg-[#FFF9F6] rounded-2xl p-3 border border-[#F8EAE5]">
                <span className="w-14 h-14 rounded-2xl bg-[#FFEBF0] flex items-center justify-center text-3xl shrink-0">
                  {guide.emoji}
                </span>
                <div>
                  <p className="text-sm font-bold text-[#3D3136]">Cỡ {guide.fruitName}</p>
                  <div className="flex gap-2 mt-1 text-[11px] text-[#5D4B52]">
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
              <p className="text-xs text-[#5D4B52] leading-relaxed">{guide.babyHighlight}</p>
            </section>
          )}

          {/* Health Snapshot */}
          {snapshot.permissions.healthMetrics && (
            <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-2">
              <h3 className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5">
                <HeartPulse className="w-4 h-4 text-[#E87A90]" />
                Tình hình sức khỏe mẹ gần nhất
              </h3>
              {snapshot.latestHealth ? (
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-xl bg-[#FAF2EE] text-[#5D4B52] font-semibold">
                    Ngày {formatDisplayDateVi(snapshot.latestHealth.date)}
                  </span>
                  {snapshot.latestHealth.weightKg !== undefined && (
                    <span className="px-2.5 py-1 rounded-xl bg-[#FDF0F3] text-[#C84E68] font-bold">
                      {snapshot.latestHealth.weightKg} kg
                    </span>
                  )}
                  {snapshot.latestHealth.systolicBp !== undefined &&
                    snapshot.latestHealth.diastolicBp !== undefined && (
                      <span className="px-2.5 py-1 rounded-xl bg-[#EFF7F3] text-[#3F735F] font-bold">
                        HA: {snapshot.latestHealth.systolicBp}/{snapshot.latestHealth.diastolicBp} mmHg
                      </span>
                    )}
                </div>
              ) : (
                <p className="text-xs text-[#8A777D]">Mẹ chưa ghi nhận chỉ số sức khỏe mới.</p>
              )}
            </section>
          )}

          {/* Kicks & Contractions */}
          {snapshot.permissions.kickAndContractions && (
            <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-2">
              <h3 className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5">
                <Footprints className="w-4 h-4 text-[#7BAE9B]" />
                Cử động thai gần đây
              </h3>
              {snapshot.recentKicks && snapshot.recentKicks.length > 0 ? (
                <div className="space-y-1.5">
                  {snapshot.recentKicks.map((k, idx) => (
                    <div
                      key={`${k.startedAt}-${idx}`}
                      className="flex items-center justify-between text-xs bg-[#FAF6F4] rounded-xl px-3 py-2"
                    >
                      <span className="text-[#5D4B52]">
                        {new Date(k.startedAt).toLocaleDateString('vi-VN', {
                          day: '2-digit',
                          month: '2-digit',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                      <span className="font-bold text-[#4C826D]">
                        {k.kickCount} lần / {formatDuration(k.durationSeconds)}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-[#8A777D]">Chưa có phiên đếm bé đạp nào được lưu.</p>
              )}
            </section>
          )}

          {/* Upcoming Milestones & Hospital Bag */}
          {snapshot.permissions.scheduleAndBag && (
            <>
              <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-2">
                <h3 className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5">
                  <CalendarHeart className="w-4 h-4 text-[#E87A90]" />
                  Lịch khám sắp tới (gia đình nhớ đồng hành)
                </h3>
                {snapshot.upcomingMilestones && snapshot.upcomingMilestones.length > 0 ? (
                  <div className="space-y-1.5">
                    {snapshot.upcomingMilestones.map((m) => (
                      <div
                        key={m.title}
                        className="bg-[#FFF9F6] rounded-2xl p-2.5 border border-[#F5E7E3] text-xs"
                      >
                        <p className="font-bold text-[#3D3136]">{m.title}</p>
                        <p className="text-[11px] text-[#7A686E] mt-0.5">
                          Tuần {m.weekFrom}
                          {m.weekTo !== m.weekFrom ? `–${m.weekTo}` : ''}
                          {m.scheduledDate ? ` · Hẹn ngày ${formatDisplayDateVi(m.scheduledDate)}` : ''}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-[#8A777D]">Đã hoàn tất các mốc khám hiện tại.</p>
                )}
              </section>

              {snapshot.bagSummary && (
                <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-[#3D3136] flex items-center gap-1.5">
                      <Luggage className="w-4 h-4 text-[#7BAE9B]" />
                      Giỏ đồ đi sinh
                    </h3>
                    <span className="text-xs font-bold text-[#D65D76]">
                      {snapshot.bagSummary.checked}/{snapshot.bagSummary.total} món
                    </span>
                  </div>
                  {snapshot.bagSummary.pendingItems.length > 0 && (
                    <div className="text-xs text-[#6E5C63] space-y-1">
                      <p className="font-semibold text-[11px] text-[#8A777D]">
                        Đồ còn thiếu gia đình có thể phụ chuẩn bị:
                      </p>
                      {snapshot.bagSummary.pendingItems.map((item) => (
                        <p key={item} className="flex items-start gap-1.5">
                          <span className="text-[#E87A90]">•</span>
                          <span>{item}</span>
                        </p>
                      ))}
                    </div>
                  )}
                </section>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
};
