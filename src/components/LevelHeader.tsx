import { useEffect } from 'react';
import { Trophy, ChevronRight, Star, Clock, Footprints } from 'lucide-react';
import { useGameStore } from '@/store/gameStore';
import { getCurrentLevel, levels } from '@/data/levels';
import { formatTime } from '@/utils/scoring';

export default function LevelHeader() {
  const { currentLevel, completedLevels, elapsedTime, steps, levelScores, tickTimer } = useGameStore();
  const level = getCurrentLevel(currentLevel);
  const isCompleted = completedLevels.includes(level.id);
  const bestStars = levelScores[level.id]?.bestStars || 0;

  useEffect(() => {
    const interval = setInterval(() => {
      tickTimer();
    }, 1000);
    return () => clearInterval(interval);
  }, [tickTimer]);

  return (
    <div className="bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 rounded-2xl p-6 shadow-lg shadow-rose-500/20 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-8 w-20 h-20 bg-white/10 rounded-full translate-y-1/2" />
      <div className="relative z-10 flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center text-4xl shadow-inner">
            {level.sceneEmoji}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium tracking-wider bg-white/20 px-3 py-1 rounded-full">
                第 {level.levelNumber} 关
              </span>
              {isCompleted && (
                <span className="text-xs font-medium bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full flex items-center gap-1">
                  <Star size={12} fill="currentColor" />
                  已通关
                </span>
              )}
            </div>
            <h2 className="font-display text-2xl font-bold mt-1">{level.scene}</h2>
            <p className="text-sm text-white/80 mt-0.5">{level.sceneDescription}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <div className="text-center bg-white/15 backdrop-blur rounded-xl px-4 py-2 min-w-[72px]">
            <div className="flex items-center gap-1 text-xs text-white/70 justify-center">
              <Clock size={12} />
              用时
            </div>
            <div className="font-display text-lg font-bold">
              {formatTime(elapsedTime)}
            </div>
          </div>
          <div className="text-center bg-white/15 backdrop-blur rounded-xl px-4 py-2 min-w-[72px]">
            <div className="flex items-center gap-1 text-xs text-white/70 justify-center">
              <Footprints size={12} />
              步数
            </div>
            <div className="font-display text-lg font-bold">
              {steps}
            </div>
          </div>
          {bestStars > 0 && (
            <div className="text-center bg-yellow-400/20 backdrop-blur rounded-xl px-4 py-2 min-w-[72px]">
              <div className="flex items-center gap-1 text-xs text-yellow-200 justify-center">
                <Star size={12} fill="currentColor" />
                最佳
              </div>
              <div className="font-display text-lg font-bold text-yellow-300 flex items-center justify-center gap-0.5">
                {Array.from({ length: bestStars }).map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
            </div>
          )}
          <div className="text-center bg-white/15 backdrop-blur rounded-xl px-5 py-2">
            <div className="flex items-center gap-1 text-xs text-white/70">
              <Trophy size={12} />
              总进度
            </div>
            <div className="font-display text-xl font-bold">
              {completedLevels.length} <span className="text-white/60 text-base">/ {levels.length}</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-1">
            {levels.map((l, idx) => (
              <div
                key={l.id}
                className={`w-3 h-3 rounded-full transition-all ${
                  idx < currentLevel
                    ? 'bg-mint-400'
                    : idx === currentLevel
                    ? 'bg-white w-6 rounded-full'
                    : 'bg-white/30'
                }`}
              />
            ))}
          </div>
          {currentLevel < levels.length - 1 && (
            <ChevronRight size={24} className="opacity-60" />
          )}
        </div>
      </div>
    </div>
  );
}
