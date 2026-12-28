import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Clock,
  FileText,
  Trophy,
} from 'lucide-react';
import { ButChiProgress } from '../types';
import {
  HK1_REVIEW_SYLLABUS,
  REVIEW_HK1_MATH_EXAMS,
  REVIEW_HK1_VN_EXAMS,
  ReviewHK1MathExam,
  ReviewHK1VietnameseExam,
} from '../data/reviewExamHK1';
import { PinkRibbonBow } from './PinkRibbonBow';
import { soundEngine } from '../utils/sound';
import { usePersonalization } from '../context/PersonalizationContext';

interface ReviewExamHK1HubProps {
  progress: ButChiProgress;
  onStartVnExam: (exam: ReviewHK1VietnameseExam) => void;
  onStartMathExam: (exam: ReviewHK1MathExam) => void;
}

function formatScoreShort(val: number): string {
  const rounded = Math.round(val * 100) / 100;
  return Number.isInteger(rounded) ? `${rounded}` : rounded.toFixed(2).replace(/0$/, '');
}

export const ReviewExamHK1Hub: React.FC<ReviewExamHK1HubProps> = ({
  progress,
  onStartVnExam,
  onStartMathExam,
}) => {
  const { profile, themeConfig, titledChildName } = usePersonalization();
  const [syllabusOpen, setSyllabusOpen] = useState<boolean>(false);

  const statsMap = progress.reviewExamHK1Stats ?? {};
  const allExamIds = [
    ...REVIEW_HK1_VN_EXAMS.map((e) => e.id),
    ...REVIEW_HK1_MATH_EXAMS.map((e) => e.id),
  ];
  const completedCount = allExamIds.filter((id) => (statsMap[id]?.attempts ?? 0) > 0).length;

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 pt-5 sm:pt-7 pb-10 space-y-6">
      {/* HERO HEADER */}
      <section
        className={`rounded-3xl bg-white border ${themeConfig.softBorder} shadow-sm p-5 sm:p-6 space-y-4`}
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 min-w-0 flex-1">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wide text-rose-600">
              <ClipboardCheck className="w-4 h-4 shrink-0" />
              <span>Kiểm tra cuối học kì I · Tuần 1 đến tuần 17</span>
              {profile.theme === 'girl' && <PinkRibbonBow className="w-5 h-5" />}
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-black text-[#3B2335] tracking-tight">
              ÔN TẬP THI HK1
            </h1>
            <p className="text-sm text-[#6E4E66] font-semibold max-w-2xl">
              Bộ 6 đề thi thử bám sát trọn vẹn thông báo ôn tập cuối kì I cho{' '}
              <strong className="text-[#3B2335]">{titledChildName}</strong>: 3 đề Tiếng Việt chuẩn{' '}
              <strong>Đọc (10đ) + Viết (10đ)</strong> và 3 đề Toán phủ đủ <strong>9 chuyên đề trọng tâm</strong>.
            </p>
          </div>

          <div
            className={`rounded-2xl ${themeConfig.softBg} border ${themeConfig.softBorder} px-4 py-3 text-center shrink-0`}
          >
            <div className="text-[11px] font-extrabold text-[#6E4E66] uppercase">
              Tiến độ luyện đề
            </div>
            <div
              className={`font-display text-2xl font-black ${themeConfig.accentText} tabular-nums mt-0.5`}
            >
              {completedCount}/6 đề
            </div>
          </div>
        </div>

        {/* Collapsible Syllabus Overview (from the official notice) */}
        <div className="pt-1">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setSyllabusOpen((o) => !o);
            }}
            className="min-h-[42px] px-4 rounded-2xl bg-amber-50 hover:bg-amber-100/80 border border-amber-200 text-amber-900 text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 transition-colors"
          >
            <FileText className="w-4 h-4 text-amber-600" />
            <span>
              {syllabusOpen
                ? 'Thu gọn nội dung đề cương ôn tập Tuần 1–17'
                : 'Xem nội dung đề cương ôn tập Tuần 1–17 (Theo Thông báo)'}
            </span>
            {syllabusOpen ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>

          {syllabusOpen && (
            <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3.5 animate-pop">
              <div className="rounded-2xl bg-rose-50/55 border border-rose-200 p-4 space-y-2">
                <div className="text-sm font-black text-rose-800 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4" />
                  Môn Tiếng Việt (5 trọng tâm)
                </div>
                <ol className="list-decimal pl-5 space-y-1 text-xs sm:text-sm font-semibold text-[#4A2E45]">
                  {HK1_REVIEW_SYLLABUS.vietnamese.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ol>
              </div>

              <div className="rounded-2xl bg-sky-50/55 border border-sky-200 p-4 space-y-2">
                <div className="text-sm font-black text-sky-800 flex items-center gap-1.5">
                  <Calculator className="w-4 h-4" />
                  Môn Toán (9 chuyên đề)
                </div>
                <ol className="list-decimal pl-5 space-y-1 text-xs sm:text-sm font-semibold text-slate-700">
                  {HK1_REVIEW_SYLLABUS.math.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ol>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 1: MÔN TIẾNG VIỆT (3 ĐỀ) */}
      <section className="space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-2xl bg-rose-100 border border-rose-200 text-rose-600 flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" />
            </span>
            <div>
              <h2 className="font-display text-lg sm:text-xl font-black text-[#3B2335]">
                Môn Tiếng Việt — 3 Đề thi thử HK1
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-[#6E4E66]">
                Đầy đủ Đọc thành tiếng (3đ) · Đọc hiểu & LTVC (7đ) · Nghe – viết (4đ) · Viết đoạn văn (6đ)
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {REVIEW_HK1_VN_EXAMS.map((exam) => {
            const stat = statsMap[exam.id];
            const done = (stat?.attempts ?? 0) > 0;
            return (
              <div
                key={exam.id}
                className="rounded-3xl bg-white border border-rose-200/90 shadow-sm hover:shadow-md transition-shadow p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-xl bg-rose-50 border border-rose-200 text-xs font-black text-rose-700">
                      {exam.codeLabel}
                    </span>
                    <span className="text-xs font-bold text-slate-500 inline-flex items-center gap-1 tabular-nums">
                      <Clock className="w-3.5 h-3.5" />
                      {exam.suggestedMinutes} phút
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-extrabold text-[#3B2335] leading-snug">
                    {exam.title}
                  </h3>

                  <p className="text-xs text-[#6E4E66] font-semibold leading-relaxed">
                    {exam.themeSubtitle}
                  </p>

                  {done && stat && (
                    <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs font-extrabold text-emerald-800 space-y-0.5 tabular-nums">
                      <div className="flex items-center gap-1.5">
                        <Trophy className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span>
                          Đọc: {formatScoreShort(stat.bestReadScore ?? 0)}/10 · Viết:{' '}
                          {formatScoreShort(stat.bestWriteScore ?? 0)}/10
                        </span>
                      </div>
                      <div className="text-[11px] font-bold text-emerald-700/80">
                        Đã luyện {stat.attempts} lần
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onStartVnExam(exam);
                  }}
                  className="w-full min-h-[46px] px-4 rounded-2xl bg-rose-500 hover:bg-rose-600 text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-xs transition-colors"
                >
                  {done ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      Làm lại đề này
                    </>
                  ) : (
                    <>
                      Vào thi thử
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 2: MÔN TOÁN (3 ĐỀ) */}
      <section className="space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-2xl bg-sky-100 border border-sky-200 text-sky-600 flex items-center justify-center shrink-0">
              <Calculator className="w-5 h-5" />
            </span>
            <div>
              <h2 className="font-display text-lg sm:text-xl font-black text-[#3B2335]">
                Môn Toán — 3 Đề thi thử HK1
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-[#6E4E66]">
                Mỗi đề 12 câu (10 điểm) phủ trọn 9 chuyên đề: đặt tính, cân/can, hình học, thước kẻ vẽ đoạn thẳng, đồng hồ, lịch & 3 dạng lời văn
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {REVIEW_HK1_MATH_EXAMS.map((exam) => {
            const stat = statsMap[exam.id];
            const done = (stat?.attempts ?? 0) > 0;
            return (
              <div
                key={exam.id}
                className="rounded-3xl bg-white border border-sky-200/90 shadow-sm hover:shadow-md transition-shadow p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-xl bg-sky-50 border border-sky-200 text-xs font-black text-sky-700">
                      {exam.codeLabel}
                    </span>
                    <span className="text-xs font-bold text-slate-500 inline-flex items-center gap-1 tabular-nums">
                      <Clock className="w-3.5 h-3.5" />
                      {exam.suggestedMinutes} phút · {exam.questions.length} câu
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-extrabold text-[#3B2335] leading-snug">
                    {exam.title}
                  </h3>

                  <p className="text-xs text-[#6E4E66] font-semibold leading-relaxed">
                    {exam.themeSubtitle}
                  </p>

                  {done && stat && (
                    <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs font-extrabold text-emerald-800 space-y-0.5 tabular-nums">
                      <div className="flex items-center gap-1.5">
                        <Trophy className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span>
                          Điểm cao nhất: {formatScoreShort(stat.bestScore)}/
                          {formatScoreShort(stat.maxScore)} điểm
                        </span>
                      </div>
                      <div className="text-[11px] font-bold text-emerald-700/80">
                        Đã luyện {stat.attempts} lần
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onStartMathExam(exam);
                  }}
                  className="w-full min-h-[46px] px-4 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-xs transition-colors"
                >
                  {done ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      Làm lại đề này
                    </>
                  ) : (
                    <>
                      Vào thi thử
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
