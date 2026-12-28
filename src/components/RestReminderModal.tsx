import React, { useEffect, useState } from 'react';
import { Eye } from 'lucide-react';
import { RobotMascot } from './RobotMascot';
import { soundEngine } from '../utils/sound';
import { usePersonalization } from '../context/PersonalizationContext';

interface RestReminderModalProps {
  open: boolean;
  onResumeStudy: () => void;
}

export const RestReminderModal: React.FC<RestReminderModalProps> = ({
  open,
  onResumeStudy,
}) => {
  const { themeConfig, titledChildName } = usePersonalization();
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
      <div className={`bg-white border-2 ${themeConfig.modalBorder} rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-xl space-y-5 animate-pop`}>
        <div className={`inline-flex items-center gap-2 text-sm font-bold ${themeConfig.accentText}`}>
          <Eye className="w-4 h-4" />
          Góc Nghỉ Mắt Cùng {themeConfig.companionName}
        </div>

        <RobotMascot
          mood="sleepy"
          size="lg"
          message={`Buổi học 20 phút của ${titledChildName} đã hoàn thành rồi! Con đứng dậy vươn vai, uống ngụm nước mát và nhìn ra xa cho đôi mắt nghỉ ngơi nhé!`}
        />

        <div className={`${themeConfig.softBg} border ${themeConfig.softBorder} rounded-2xl p-4 text-center`}>
          <p className={`text-xs font-bold ${themeConfig.accentText}`}>
            {restSeconds > 0
              ? `Nhìn ra xa thư giãn mắt cùng ${themeConfig.companionName}`
              : `Đôi mắt của ${titledChildName} đã sáng khỏe trở lại rồi!`}
          </p>
          <p
            id="rest-modal-title"
            className="text-3xl sm:text-4xl font-extrabold font-mono text-[#2B1B27] tabular-nums mt-1"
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
          className={`w-full min-h-[54px] px-4 py-3 rounded-2xl ${themeConfig.primaryBtn} text-white font-bold text-base shadow-sm active:scale-[0.98] transition-all`}
        >
          Nghỉ xong rồi, học tiếp (+20 phút)
        </button>
      </div>
    </div>
  );
};
