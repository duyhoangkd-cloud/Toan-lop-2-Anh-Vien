import React, { useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Gift,
  Play,
  RefreshCw,
  RotateCcw,
  Star,
} from 'lucide-react';
import { ButChiProgress, MistakeTopicRecord, PlanetConfig, PlanetId } from '../types';
import { DINO_COLLECTION, TERM_1_PLANETS, getPlanetById } from '../data/curriculum';
import { soundEngine } from '../utils/sound';
import { StarConstellationChart } from './StarConstellationChart';
import { RobotMascot } from './RobotMascot';
import { usePersonalization } from '../context/PersonalizationContext';

interface ProgressViewProps {
  progress: ButChiProgress;
  onStartPlanet: (planet: PlanetConfig, openFlashcards: boolean) => void;
  onStartMistakeReview: (
    title: string,
    targets: { planetId: PlanetId; topicTag: string }[]
  ) => void;
  onStartExam: () => void;
  onOpenRewards: () => void;
  onResetProgress: () => void;
}

export const ProgressView: React.FC<ProgressViewProps> = ({
  progress,
  onStartPlanet,
  onStartMistakeReview,
  onStartExam,
  onOpenRewards,
  onResetProgress,
}) => {
  const { childName, titledChildName, themeConfig } = usePersonalization();
  const [confirmReset, setConfirmReset] = useState(false);

  const overallAccuracy =
    progress.totalAnswered > 0
      ? Math.round((progress.totalCorrect / progress.totalAnswered) * 100)
      : 0;

  const frequentMistakes: MistakeTopicRecord[] = Object.values(progress.mistakeLog)
    .filter((rec) => rec.wrongCount > 0)
    .sort((a, b) => b.wrongCount - a.wrongCount);

  const totalPlanetStars = TERM_1_PLANETS.reduce(
    (sum, p) => sum + (progress.planetStats[p.id]?.stars ?? 0),
    0
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-7">
      {/* Title & Rewards shortcut */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className={`text-sm font-bold ${themeConfig.accentText}`}>
            Tổng kết tiến độ học tập dành riêng cho {titledChildName} & Bố Mẹ
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#3B2335] mt-0.5">
            Tổng Kết Tiến Độ & Ôn Câu Sai
          </h1>
        </div>
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onOpenRewards();
          }}
          className="self-start sm:self-auto min-h-[46px] px-4 py-2 rounded-2xl bg-[#FFF3C4] hover:bg-[#FDE68A] border border-[#FCD34D] text-[#78350F] text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap transition-colors"
        >
          <Gift className="w-4 h-4 text-[#E11D74]" />
          Kho quà ({progress.goldStars} sao vàng)
        </button>
      </div>

      {/* Personalized Melody Report */}
      <RobotMascot
        mood={frequentMistakes.length === 0 ? 'celebrate' : 'happy'}
        size="sm"
        message={
          frequentMistakes.length > 0
            ? `Công chúa Ánh Viên đã gom được ${totalPlanetStars}/18 sao Lâu đài rồi! Melody ghi nhận ${frequentMistakes.length} dạng bài hay nhầm bên dưới — bấm "Ôn lại câu sai" để mình luyện thêm cho thật chắc nha!`
            : progress.totalAnswered > 0
            ? `Quá đỉnh Công chúa Ánh Viên ơi! Chưa có dạng bài nào làm khó được con với tỉ lệ đúng ${overallAccuracy}% luôn!`
            : 'Chào Công chúa Ánh Viên! Hãy bắt đầu khám phá 6 Lâu đài Học kì 1 để thắp sáng Biểu đồ Sao Vương Quốc bên dưới nhé!'
        }
      />

      {/* 4-column summary KPI strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-[#FFF9FB] border border-[#F9C6D9] rounded-2xl p-4 sm:p-5">
          <p className="text-xs sm:text-sm font-semibold text-[#6E4E66]">Sao vàng đang có</p>
          <p className="text-2xl sm:text-3xl font-extrabold text-[#D97706] tabular-nums mt-1">
            {progress.goldStars}
          </p>
        </div>
        <div className="bg-[#FFF9FB] border border-[#F9C6D9] rounded-2xl p-4 sm:p-5">
          <p className="text-xs sm:text-sm font-semibold text-[#6E4E66]">Sao 6 Lâu đài</p>
          <p className="text-2xl sm:text-3xl font-extrabold text-[#E11D74] tabular-nums mt-1">
            {totalPlanetStars}/18
          </p>
        </div>
        <div className="bg-[#FFF9FB] border border-[#F9C6D9] rounded-2xl p-4 sm:p-5">
          <p className="text-xs sm:text-sm font-semibold text-[#6E4E66]">Tỉ lệ làm đúng</p>
          <p className="text-2xl sm:text-3xl font-extrabold text-[#7E22CE] tabular-nums mt-1">
            {overallAccuracy}%
          </p>
        </div>
        <div className="bg-[#FFF9FB] border border-[#F9C6D9] rounded-2xl p-4 sm:p-5">
          <p className="text-xs sm:text-sm font-semibold text-[#6E4E66]">Chuỗi đúng kỷ lục</p>
          <p className="text-2xl sm:text-3xl font-extrabold text-[#BE185D] tabular-nums mt-1">
            {progress.bestCombo} câu
          </p>
        </div>
      </div>

      {/* STAR CHART FOR ALL 6 TERM 1 CASTLES */}
      <StarConstellationChart
        progress={progress}
        onSelectPlanet={(planet) => onStartPlanet(planet, false)}
      />

      {/* FREQUENT MISTAKE TOPICS + "ÔN LẠI CÂU SAI" SMART GENERATOR */}
      <section className={`bg-[#FFF9FB] border ${themeConfig.softBorder} rounded-3xl p-5 sm:p-6 shadow-sm space-y-5`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className={`text-xs sm:text-sm font-bold ${themeConfig.accentText}`}>
              {themeConfig.companionName} tự động tổng hợp các dạng toán {childName} cần rèn thêm
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#3B2335]">
              Các dạng bài tập {childName} hay làm sai
            </h2>
          </div>

          {frequentMistakes.length > 0 && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                const topTargets = frequentMistakes.slice(0, 4).map((m) => ({
                  planetId: m.planetId,
                  topicTag: m.topicTag,
                }));
                onStartMistakeReview(`Ôn lại câu sai cùng ${themeConfig.companionName}`, topTargets);
              }}
              className={`w-full md:w-auto min-h-[52px] px-6 py-3 rounded-2xl ${themeConfig.primaryBtn} text-white font-bold text-base shadow-sm active:scale-[0.98] transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0`}
            >
              <RefreshCw className="w-5 h-5" />
              Ôn lại câu sai ({frequentMistakes.length} dạng)
            </button>
          )}
        </div>

        {frequentMistakes.length === 0 ? (
          <div className={`${themeConfig.softBg} border ${themeConfig.softBorder} rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
            <div className="space-y-1">
              <p className={`text-base font-bold ${themeConfig.accentText}`}>
                Chưa ghi nhận dạng bài làm sai nào!
              </p>
              <p className="text-sm text-[#6E4E66]">
                Khi {titledChildName} luyện tập hoặc làm Đề Thi Thử HK1, bất kỳ dạng bài nào làm nhầm sẽ tự động lưu vào đây để {themeConfig.companionName} tạo đề luyện lại tương tự.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onStartExam();
              }}
              className="min-h-[46px] px-4 py-2 rounded-xl bg-white border border-[#F9C6D9] text-sm font-bold text-[#3B2335] hover:bg-[#FFE4EE] whitespace-nowrap shrink-0"
            >
              Thử sức Đề HK1 ngay
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#FFE4EE]">
            {frequentMistakes.map((item) => {
              const planet = getPlanetById(item.planetId);
              return (
                <div
                  key={item.key}
                  className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-[#E11D74] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-base font-extrabold text-[#3B2335]">
                        {item.topicTag}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#6E4E66] tabular-nums">
                        {planet ? planet.name : 'Toán 2'} · Nhầm {item.wrongCount} lần
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onStartMistakeReview(`Ôn lại: ${item.topicTag}`, [
                        { planetId: item.planetId, topicTag: item.topicTag },
                      ]);
                    }}
                    className="self-start sm:self-auto min-h-[44px] px-4 py-2 rounded-xl bg-[#FFE4EE] hover:bg-[#FFD1E3] border border-[#FF85B3] text-[#BE185D] font-bold text-sm inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Ôn lại câu sai dạng này
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Per-Castle Detailed Progress List */}
      <section className="bg-[#FFF9FB] border border-[#F9C6D9] rounded-3xl p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-xl font-extrabold text-[#3B2335]">
            Chi tiết từng Lâu đài Học kì 1
          </h2>
          <span className="text-xs sm:text-sm font-bold text-[#6E4E66] tabular-nums">
            {progress.unlockedDinos.length}/{DINO_COLLECTION.length} hộp quà đã mở
          </span>
        </div>

        <div className="divide-y divide-[#FFE4EE]">
          {TERM_1_PLANETS.map((planet) => {
            const st = progress.planetStats[planet.id];
            const pct =
              st && st.attempted > 0 ? Math.round((st.correct / st.attempted) * 100) : 0;
            const stars = st?.stars ?? 0;

            return (
              <div
                key={planet.id}
                className="py-4 first:pt-0 last:pb-0 flex flex-col md:flex-row md:items-center justify-between gap-3.5"
              >
                <div className="flex-1 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-extrabold text-[#3B2335]">
                      {planet.name}
                    </h3>
                    <div className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-[#6E4E66] tabular-nums">
                      <span className="inline-flex items-center gap-0.5">
                        {[1, 2, 3].map((s) => (
                          <Star
                            key={s}
                            className={`w-4 h-4 ${
                              s <= stars
                                ? 'text-[#F59E0B] fill-[#F59E0B]'
                                : 'text-[#F3D1E0] fill-[#FFE4EE]'
                            }`}
                          />
                        ))}
                      </span>
                      <span>
                        {st && st.attempted > 0
                          ? `${st.correct}/${st.attempted} câu (${pct}%)`
                          : 'Chưa luyện'}
                      </span>
                    </div>
                  </div>
                  <div className="w-full h-2.5 bg-[#FFE4EE] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${pct}%`,
                        backgroundColor:
                          pct >= 80 ? '#E11D74' : pct >= 50 ? '#F59E0B' : '#FF85B3',
                      }}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onStartPlanet(planet, true);
                    }}
                    className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FFF3C4]/80 border border-[#FCD34D] text-xs sm:text-sm font-bold text-[#3B2335] hover:bg-[#FFF3C4] inline-flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <BookOpen className="w-4 h-4 text-[#B45309]" />
                    Mẹo
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onStartPlanet(planet, false);
                    }}
                    className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#E11D74] hover:bg-[#BE185D] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    Ôn ngay
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Exam History */}
      <section className="bg-[#FFF9FB] border border-[#F9C6D9] rounded-3xl p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-extrabold text-[#3B2335]">
            Lịch sử Đề Thi Thử Học Kì 1
          </h2>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onStartExam();
            }}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#E11D74] hover:bg-[#BE185D] text-white text-sm font-bold whitespace-nowrap"
          >
            Làm đề mới
          </button>
        </div>

        {progress.examHistory.length === 0 ? (
          <p className="text-sm text-[#6E4E66] py-3">
            {titledChildName} chưa làm Đề Thi Thử Học Kì 1 nào. Bấm "Làm đề mới" để thử sức ngay nhé!
          </p>
        ) : (
          <div className="divide-y divide-[#FFE4EE]">
            {progress.examHistory.map((item) => {
              const dt = new Date(item.dateISO);
              const dateLabel = dt.toLocaleDateString('vi-VN', {
                day: '2-digit',
                month: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
              });
              const mins = Math.floor(item.durationSec / 60);
              const secs = item.durationSec % 60;
              return (
                <div
                  key={item.id}
                  className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <div className="text-sm font-bold text-[#3B2335] tabular-nums">
                      Đạt {item.scoreTen.toFixed(1).replace('.0', '')}/10 điểm · Đúng{' '}
                      {item.correctCount}/{item.totalQuestions} câu
                    </div>
                    <div className="text-xs text-[#6E4E66] mt-0.5 tabular-nums">
                      {dateLabel} · Thời gian {mins}p {secs}s
                      {item.weakPlanetIds.length > 0 &&
                        ` · Cần ôn: ${item.weakPlanetIds
                          .map((id) => getPlanetById(id)?.shortName)
                          .filter(Boolean)
                          .join(', ')}`}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Safe progress reset */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 text-sm text-[#6E4E66]">
        <span>Dữ liệu học tập và phần thưởng của {titledChildName} được lưu tự động trên thiết bị này.</span>
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="min-h-[44px] px-3 py-2 text-xs font-semibold text-[#6E4E66] hover:text-[#BE123C] inline-flex items-center gap-1.5 self-start sm:self-auto"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Đặt lại tiến độ từ đầu
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="min-h-[40px] px-3 py-1.5 rounded-xl bg-white border border-[#F9C6D9] text-xs font-bold text-[#3B2335]"
            >
              Giữ lại
            </button>
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                setConfirmReset(false);
              }}
              className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#E11D48] text-white text-xs font-bold"
            >
              Xác nhận xóa
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
