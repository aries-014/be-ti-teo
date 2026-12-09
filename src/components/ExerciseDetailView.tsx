import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Wind,
} from 'lucide-react';
import type { PrenatalExercise } from '../data/exercisesData';
import { useAppLanguage } from '../utils/i18n';
import { formatDuration } from '../utils/pregnancyCalc';
import { ExercisePoseArtwork } from './ExercisePoseArtwork';

interface ExerciseDetailViewProps {
  exercise: PrenatalExercise;
  isDoneToday: boolean;
  onToggleDoneToday: () => void;
  onBack: () => void;
}

export const ExerciseDetailView: React.FC<ExerciseDetailViewProps> = ({
  exercise,
  isDoneToday,
  onToggleDoneToday,
  onBack,
}) => {
  const { tr } = useAppLanguage();
  const [guidedOpen, setGuidedOpen] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [remainingSec, setRemainingSec] = useState(
    exercise.detailedSteps[0]?.durationSeconds ?? 30
  );
  const [isPlaying, setIsPlaying] = useState(false);

  const steps = exercise.detailedSteps;
  const activeStep = steps[stepIdx] ?? steps[0];

  useEffect(() => {
    if (!guidedOpen || !isPlaying) return;
    const timer = window.setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          if (stepIdx < steps.length - 1) {
            const nextIdx = stepIdx + 1;
            setStepIdx(nextIdx);
            return steps[nextIdx].durationSeconds;
          }
          setIsPlaying(false);
          if (!isDoneToday) {
            onToggleDoneToday();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [guidedOpen, isPlaying, stepIdx, steps, isDoneToday, onToggleDoneToday]);

  const startGuided = () => {
    setGuidedOpen(true);
    setStepIdx(0);
    setRemainingSec(steps[0]?.durationSeconds ?? 30);
    setIsPlaying(true);
  };

  const selectStep = (idx: number) => {
    const clamped = Math.max(0, Math.min(steps.length - 1, idx));
    setStepIdx(clamped);
    setRemainingSec(steps[clamped].durationSeconds);
  };

  return (
    <div className="space-y-3.5 pb-4">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#FAF0EC] hover:bg-[#F3E2DC] text-[#5D4B52] text-xs font-bold cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          {tr('Danh sách bài tập', 'Exercise list')}
        </button>

        <button
          type="button"
          onClick={onToggleDoneToday}
          className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 cursor-pointer transition ${
            isDoneToday
              ? 'bg-[#7BAE9B] text-white'
              : 'bg-[#FDF0F3] text-[#D65D76] hover:bg-[#FCE2E8]'
          }`}
        >
          {isDoneToday ? (
            <>
              <CheckCircle2 className="w-3.5 h-3.5" /> {tr('Đã tập hôm nay', 'Done today')}
            </>
          ) : (
            <>
              <Circle className="w-3.5 h-3.5" /> {tr('Đánh dấu hoàn thành', 'Mark completed')}
            </>
          )}
        </button>
      </div>

      {/* Hero Visual & Summary Card */}
      <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-3">
        <div className="flex items-start gap-3">
          <span className="w-11 h-11 rounded-2xl bg-[#FFF3F6] border border-[#F5DCE2] flex items-center justify-center text-2xl shrink-0">
            {exercise.emoji}
          </span>
          <div>
            <h3 className="text-base font-bold text-[#3D3136]">{exercise.title}</h3>
            <div className="flex flex-wrap gap-1.5 mt-1">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FDF0F3] text-[#D65D76] inline-flex items-center gap-1">
                <Clock className="w-3 h-3" /> {exercise.durationLabel}
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#EFF7F3] text-[#3F7A61]">
                {exercise.frequency}
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FAF2EE] text-[#6E5C63]">
                {tr(`Mức ${exercise.intensity}`, `Level: ${exercise.intensity}`)}
              </span>
            </div>
          </div>
        </div>

        {/* Anatomical Posture Artwork */}
        <ExercisePoseArtwork poseId={exercise.poseId} />

        <div className="text-xs text-[#4F4046] bg-[#FAF6F4] rounded-2xl p-3">
          <span className="font-bold text-[#D65D76]">{tr('Lợi ích cho mẹ & bé: ', 'Benefits: ')}</span>
          {exercise.benefitsForMomAndBaby}
        </div>

        <div className="grid grid-cols-1 gap-2 text-xs">
          <div className="bg-[#FFF9F6] rounded-2xl p-2.5 border border-[#F5E7E3]">
            <span className="font-bold text-[#3D3136]">{tr('Chuẩn bị: ', 'Preparation: ')}</span>
            <span className="text-[#5D4B52]">{exercise.equipment}</span>
          </div>
          <div className="bg-[#EEF7F3] rounded-2xl p-2.5 border border-[#D4E8DF] flex items-start gap-2 text-[#2E5D4B]">
            <Wind className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">{tr('Nhịp thở chuẩn: ', 'Breathing cue: ')}</span>
              <span>{exercise.breathingCue}</span>
            </div>
          </div>
        </div>

        {!guidedOpen && (
          <button
            type="button"
            onClick={startGuided}
            className="w-full py-3 rounded-2xl bg-[#E87A90] hover:bg-[#DC667E] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm cursor-pointer transition"
          >
            <Play className="w-4 h-4 fill-current" />{' '}
            {tr('Bắt đầu tập theo hướng dẫn từng bước', 'Start Guided Step-by-Step Session')}
          </button>
        )}
      </section>

      {/* Interactive Guided Step-by-Step Coach */}
      {guidedOpen && activeStep && (
        <section className="rounded-3xl bg-gradient-to-br from-[#FDE7EC] to-[#EFF7F3] p-4 border border-[#E87A90] shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#D65D76] flex items-center gap-1">
              <Sparkles className="w-4 h-4" />
              {tr(`Đang tập Bước ${stepIdx + 1}/${steps.length}`, `Step ${stepIdx + 1}/${steps.length}`)}
            </span>
            <span className="text-lg font-extrabold text-[#3D3136] tabular-nums">
              {formatDuration(remainingSec)}
            </span>
          </div>

          <div className="bg-white/90 rounded-2xl p-3 space-y-1">
            <p className="text-xs font-bold text-[#3D3136]">{activeStep.title}</p>
            <p className="text-xs text-[#4F4046] leading-relaxed">{activeStep.instruction}</p>
            {activeStep.tip && (
              <p className="text-[11px] text-[#3F7A61] font-semibold pt-1">
                💡 {tr('Mẹo:', 'Tip:')} {activeStep.tip}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => selectStep(stepIdx - 1)}
              disabled={stepIdx === 0}
              aria-label={tr('Bước trước', 'Previous step')}
              className="px-3 py-2 rounded-xl bg-white text-[#5D4B52] text-xs font-bold disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="flex-1 py-2 rounded-xl bg-[#E87A90] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-4 h-4" /> {tr('Tạm dừng', 'Pause')}
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" /> {tr('Tiếp tục', 'Resume')}
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => selectStep(stepIdx)}
              aria-label={tr('Đặt lại bước', 'Reset step')}
              className="px-3 py-2 rounded-xl bg-white text-[#5D4B52] text-xs font-bold cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => selectStep(stepIdx + 1)}
              disabled={stepIdx >= steps.length - 1}
              aria-label={tr('Bước tiếp', 'Next step')}
              className="px-3 py-2 rounded-xl bg-white text-[#5D4B52] text-xs font-bold disabled:opacity-40 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      )}

      {/* Detailed Step-by-Step Guide */}
      <section className="bg-white rounded-3xl p-4 border border-[#F3E4E0] shadow-xs space-y-3">
        <h4 className="text-sm font-bold text-[#3D3136]">
          {tr(`Hướng dẫn chi tiết từng bước (${steps.length} bước)`, `Step-by-Step Guide (${steps.length} steps)`)}
        </h4>
        <div className="space-y-2.5">
          {steps.map((step, idx) => {
            const isActive = guidedOpen && idx === stepIdx;
            return (
              <div
                key={step.title}
                onClick={() => {
                  if (guidedOpen) selectStep(idx);
                }}
                className={`rounded-2xl p-3 border transition space-y-1 ${
                  isActive
                    ? 'bg-[#FFF5F7] border-[#E87A90]'
                    : 'bg-[#FFFBF9] border-[#F3E4E0]'
                } ${guidedOpen ? 'cursor-pointer' : ''}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-[#E87A90] text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <h5 className="text-xs font-bold text-[#3D3136]">{step.title}</h5>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white text-[#7A686E] border border-[#EFE0DC] shrink-0">
                    ~{formatDuration(step.durationSeconds)}
                  </span>
                </div>
                <p className="text-xs text-[#5D4B52] leading-relaxed pl-7">
                  {step.instruction}
                </p>
                {step.tip && (
                  <p className="text-[11px] text-[#3F7A61] pl-7 font-semibold">
                    💡 {tr('Mẹo tư thế đúng:', 'Posture tip:')} {step.tip}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Caution & Stop Signs */}
      <section className="rounded-3xl bg-[#FFF8EB] border border-[#F4DFB6] p-4 space-y-2">
        <p className="text-xs text-[#855A18]">
          <span className="font-bold">{tr('Lưu ý an toàn: ', 'Safety note: ')}</span>
          {exercise.caution}
        </p>
        <div className="rounded-2xl bg-[#FDECEC] p-3 space-y-1">
          <p className="text-xs font-bold text-[#B03A3A] flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            {tr('Dừng tập ngay & liên hệ bác sĩ nếu thấy:', 'Stop immediately & contact your doctor if you notice:')}
          </p>
          {exercise.stopSigns.map((sign) => (
            <p key={sign} className="text-[11px] text-[#7D2E2E] flex items-start gap-1.5">
              <span>•</span>
              <span>{sign}</span>
            </p>
          ))}
        </div>
      </section>
    </div>
  );
};
