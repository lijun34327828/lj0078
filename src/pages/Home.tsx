import { useState, useEffect } from 'react';
import LevelHeader from '@/components/LevelHeader';
import RequirementsPanel from '@/components/RequirementsPanel';
import FlowerPanel from '@/components/FlowerPanel';
import GridCanvas from '@/components/GridCanvas';
import ControlBar from '@/components/ControlBar';
import JudgeResultModal from '@/components/JudgeResultModal';
import LevelSelector from '@/components/LevelSelector';
import AchievementModal from '@/components/AchievementModal';
import { Flower2, Trophy, Star } from 'lucide-react';
import { useGameStore } from '@/store/gameStore';
import { levels } from '@/data/levels';

export default function Home() {
  const { initLevelScores, levelScores } = useGameStore();
  const [showAchievement, setShowAchievement] = useState(false);

  useEffect(() => {
    initLevelScores();
  }, [initLevelScores]);

  const totalStars = levels.reduce((sum, level) => {
    return sum + (levelScores[level.id]?.bestStars || 0);
  }, 0);

  return (
    <div className="min-h-screen py-6 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-6 flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg shadow-rose-500/30">
              <Flower2 size={26} className="text-white" />
            </div>
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold bg-gradient-to-r from-rose-600 via-pink-500 to-mint-600 bg-clip-text text-transparent">
                花艺搭配师
              </h1>
              <p className="text-xs text-gray-500">拖拽花材 · 创意搭配 · 闯关挑战</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowAchievement(true)}
              className="flex items-center gap-2 text-xs bg-gradient-to-r from-amber-400 to-orange-400 text-white px-4 py-2 rounded-full shadow-md shadow-amber-500/30 hover:shadow-lg hover:scale-105 transition-all"
            >
              <Trophy size={16} />
              <span className="font-semibold">成就</span>
              <span className="flex items-center gap-0.5 bg-white/20 px-2 py-0.5 rounded-full">
                <Star size={12} fill="currentColor" />
                {totalStars}
              </span>
            </button>
            <div className="flex items-center gap-2 text-xs text-gray-500 bg-white/80 backdrop-blur px-3 py-1.5 rounded-full shadow-sm">
              <span className="w-2 h-2 rounded-full bg-mint-500 animate-pulse" />
              共 6 个主题关卡
            </div>
          </div>
        </header>

        <div className="space-y-5">
          <LevelHeader />

          <LevelSelector />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-3 space-y-5 order-2 lg:order-1">
              <RequirementsPanel />
              <FlowerPanel />
            </div>

            <div className="lg:col-span-9 space-y-5 order-1 lg:order-2">
              <GridCanvas />
              <ControlBar />
            </div>
          </div>

          <footer className="text-center py-4 text-xs text-gray-400">
            <p>🌸 提示：刻意搭配错误的花材数量，可以快速测试游戏的校验逻辑</p>
          </footer>
        </div>
      </div>

      <JudgeResultModal />
      <AchievementModal isOpen={showAchievement} onClose={() => setShowAchievement(false)} />
    </div>
  );
}
