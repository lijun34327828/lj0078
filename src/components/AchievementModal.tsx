import { useEffect } from 'react';
import { X, Star, Clock, Trophy } from 'lucide-react';
import { useGameStore } from '@/store/gameStore';
import { levels } from '@/data/levels';
import { formatTime } from '@/utils/scoring';

interface AchievementModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AchievementModal({ isOpen, onClose }: AchievementModalProps) {
  const { levelScores } = useGameStore();

  const totalStars = levels.reduce((sum, level) => {
    return sum + (levelScores[level.id]?.bestStars || 0);
  }, 0);
  const maxStars = levels.length * 3;
  const progressPercent = (totalStars / maxStars) * 100;

  const completedLevels = levels.filter(
    (level) => (levelScores[level.id]?.bestStars || 0) > 0
  ).length;

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

      <div
        className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-bounce-in max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-br from-amber-400 via-yellow-400 to-orange-400 p-6 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-10 w-24 h-24 bg-white/10 rounded-full translate-y-1/2" />
          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl font-bold flex items-center gap-2">
                <Trophy size={28} />
                成就总览
              </h3>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white hover:bg-white/30 transition-all"
              >
                <X size={18} />
              </button>
            </div>
            <p className="text-white/80 text-sm mt-1">查看你的花艺搭配成就</p>
          </div>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-5 mb-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Star size={20} className="text-yellow-500" fill="currentColor" />
                <span className="font-semibold text-gray-700">累计星星</span>
              </div>
              <span className="font-display text-3xl font-bold text-yellow-600">
                {totalStars} <span className="text-lg text-yellow-400">/ {maxStars}</span>
              </span>
            </div>
            <div className="h-4 bg-yellow-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full transition-all duration-700 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="flex justify-between mt-2 text-xs text-gray-500">
              <span>已通关 {completedLevels} / {levels.length} 关</span>
              <span>{progressPercent.toFixed(0)}%</span>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-gray-700 text-sm">各关成绩</h4>
            {levels.map((level, idx) => {
              const record = levelScores[level.id];
              const stars = record?.bestStars || 0;
              const bestTime = record?.bestTime;

              return (
                <div
                  key={level.id}
                  className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
                    stars > 0
                      ? 'bg-mint-50 border border-mint-100'
                      : 'bg-gray-50 border border-gray-100'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl ${
                    stars > 0 ? 'bg-mint-100' : 'bg-gray-100'
                  }`}>
                    {level.sceneEmoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-gray-700 text-sm">
                        第{level.levelNumber}关
                      </span>
                      <span className="text-xs text-gray-400 truncate">
                        {level.scene}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 mt-1">
                      {[1, 2, 3].map((s) => (
                        <Star
                          key={s}
                          size={14}
                          className={s <= stars ? 'text-yellow-400' : 'text-gray-200'}
                          fill={s <= stars ? 'currentColor' : 'none'}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="text-right">
                    {bestTime !== null ? (
                      <div className="flex items-center gap-1 text-mint-600">
                        <Clock size={14} />
                        <span className="font-mono font-semibold text-sm">
                          {formatTime(bestTime)}
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs text-gray-400">未通关</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
