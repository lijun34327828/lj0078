import { Star, Lock, ChevronRight } from 'lucide-react';
import { useGameStore } from '@/store/gameStore';
import { levels } from '@/data/levels';

export default function LevelSelector() {
  const { currentLevel, completedLevels, goToLevel, levelScores } = useGameStore();

  return (
    <div className="bg-white rounded-2xl shadow-lg shadow-black/5 p-5 border border-white">
      <h3 className="font-display text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
        <span className="w-1 h-6 bg-gradient-to-b from-purple-500 to-rose-500 rounded-full" />
        关卡选择
      </h3>
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {levels.map((level, idx) => {
          const isCompleted = completedLevels.includes(level.id);
          const isCurrent = currentLevel === idx;
          const isUnlocked = idx === 0 || completedLevels.includes(levels[idx - 1].id);
          const bestStars = levelScores[level.id]?.bestStars || 0;

          return (
            <button
              key={level.id}
              onClick={() => isUnlocked && goToLevel(idx)}
              disabled={!isUnlocked}
              className={`relative aspect-square rounded-xl flex flex-col items-center justify-center gap-1 p-2 transition-all ${
                isCurrent
                  ? 'bg-gradient-to-br from-rose-500 to-pink-600 text-white shadow-lg shadow-rose-500/30 scale-105'
                  : isCompleted
                  ? 'bg-gradient-to-br from-mint-50 to-emerald-50 text-mint-700 border-2 border-mint-200 hover:shadow-md hover:scale-105'
                  : isUnlocked
                  ? 'bg-gray-50 text-gray-700 border-2 border-gray-200 hover:border-rose-200 hover:bg-rose-50 hover:scale-105'
                  : 'bg-gray-100 text-gray-300 cursor-not-allowed border-2 border-gray-100'
              }`}
            >
              <span className="text-xl">{level.sceneEmoji}</span>
              <span className="text-xs font-bold">
                {level.levelNumber}
              </span>
              {bestStars > 0 && !isCurrent && (
                <div className="absolute top-1 right-1 flex gap-0.5">
                  {Array.from({ length: bestStars }).map((_, i) => (
                    <Star
                      key={i}
                      size={10}
                      className="text-yellow-400"
                      fill="currentColor"
                    />
                  ))}
                </div>
              )}
              {!isUnlocked && (
                <Lock size={12} className="absolute top-1 right-1 text-gray-300" />
              )}
              {isCurrent && (
                <ChevronRight size={12} className="absolute top-1 right-1 text-white" />
              )}
            </button>
          );
        })}
      </div>
      <p className="text-xs text-gray-400 text-center mt-3">
        通关当前关卡后解锁下一关
      </p>
    </div>
  );
}
