import React, { useEffect, useState } from 'react';
import { Eye } from 'lucide-react';
import { RobotMascot } from './RobotMascot';
import { soundEngine } from '../utils/sound';

interface RestReminderModalProps {
  open: boolean;
  onResumeStudy: () => void;
}

export const RestReminderModal: React.FC<RestReminderModalProps> = ({
  open,
  onResumeStudy,
}) => {
  const [restSeconds, setRestSeconds] = useState(20);

  useEffect(() => {
    if (!open) return;
    setRestSeconds(20);
    const id = window.setInterval(() => {
      setRestSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#3B2335]/45 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rest-modal-title"
    >
      <div className="bg-[#FFF9FB] border border-[#F9C6D9] rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-xl space-y-5 animate-pop">
        <div className="inline-flex items-center gap-2 text-sm font-bold text-[#7E22CE]">
          <Eye className="w-4 h-4" />
          Góc Nghỉ Mắt Cùng Công Chúa Melody
        </div>

        <RobotMascot
          mood="sleepy"
          size="lg"
          message="Buổi học 15 phút của Công chúa Ánh Viên đã hoàn thành rồi! Con đứng dậy vươn vai, uống ngụm nước mát và nhìn ra xa cho đôi mắt nghỉ ngơi nhé!"
        />

        <div className="bg-[#F3E8FF] border border-[#DDD6FE] rounded-2xl p-4 text-center">
          <p className="text-xs font-bold text-[#6B21A8]">
            {restSeconds > 0
              ? 'Nhìn ra xa thư giãn mắt cùng Melody'
              : 'Đôi mắt của Công chúa Ánh Viên đã sáng khỏe trở lại rồi!'}
          </p>
          <p
            id="rest-modal-title"
            className="text-3xl sm:text-4xl font-extrabold font-mono text-[#4C1D95] tabular-nums mt-1"
          >
            {restSeconds > 0 ? `${restSeconds} giây` : 'Sẵn sàng!'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onResumeStudy();
          }}
          className="w-full min-h-[54px] px-4 py-3 rounded-2xl bg-[#E11D74] hover:bg-[#BE185D] text-white font-bold text-base shadow-sm active:scale-[0.98] transition-all"
        >
          Nghỉ xong rồi, học tiếp (+15 phút)
        </button>
      </div>
    </div>
  );
};
