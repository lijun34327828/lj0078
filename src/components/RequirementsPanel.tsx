import { Flower, Leaf, Sparkles } from 'lucide-react';
import { useGameStore } from '@/store/gameStore';
import { getCurrentLevel } from '@/data/levels';
import { countByCategory } from '@/utils/judge';
import type { FlowerCategory } from '@/types';

const categoryConfig = [
  { key: 'main' as FlowerCategory, name: '主花', icon: Flower, color: 'from-rose-500 to-pink-500', bg: 'bg-rose-50', text: 'text-rose-600', border: 'border-rose-200' },
  { key: 'leaf' as FlowerCategory, name: '配叶', icon: Leaf, color: 'from-mint-500 to-emerald-500', bg: 'bg-mint-50', text: 'text-mint-600', border: 'border-mint-200' },
  { key: 'decoration' as FlowerCategory, name: '装饰花', icon: Sparkles, color: 'from-amber-500 to-yellow-500', bg: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-200' },
];

export default function RequirementsPanel() {
  const { currentLevel, placedFlowers, judgeResult } = useGameStore();
  const level = getCurrentLevel(currentLevel);
  const counts = countByCategory(placedFlowers);

  const issueMap = new Map<string, boolean>();
  if (judgeResult) {
    for (const issue of judgeResult.issues) {
      issueMap.set(issue.category, true);
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg shadow-black/5 p-5 border border-white">
      <h3 className="font-display text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
        <span className="w-1 h-6 bg-gradient-to-b from-rose-500 to-mint-500 rounded-full" />
        搭配要求
      </h3>
      <div className="space-y-4">
        {categoryConfig.map((cat) => {
          const req = level.requirements[cat.key];
          const current = counts[cat.key];
          const hasIssue = issueMap.get(cat.key);
          const isOk = current >= req.min && current <= req.max;
          const Icon = cat.icon;

          const progressMin = Math.min(current / req.max, 1) * 100;
          const progressMax = (req.max / (req.max * 1.2)) * 100;

          return (
            <div
              key={cat.key}
              className={`rounded-xl p-3 ${cat.bg} border ${
                hasIssue ? 'border-red-400 animate-pulse-red' : cat.border
              } transition-all`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${cat.color} flex items-center justify-center text-white shadow-sm`}>
                    <Icon size={16} />
                  </div>
                  <span className={`font-semibold ${cat.text}`}>{cat.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-bold ${
                    hasIssue ? 'text-red-600' : isOk ? 'text-mint-600' : 'text-gray-500'
                  }`}>
                    {current}
                  </span>
                  <span className="text-xs text-gray-400">/</span>
                  <span className="text-xs text-gray-500">{req.min}~{req.max}</span>
                </div>
              </div>
              <div className="relative h-2 bg-white rounded-full overflow-hidden">
                <div
                  className={`absolute h-full rounded-full transition-all duration-500 ${
                    hasIssue ? 'bg-red-400' : `bg-gradient-to-r ${cat.color}`
                  }`}
                  style={{ width: `${progressMin}%` }}
                />
                <div
                  className="absolute h-full bg-gray-200/50 rounded-full"
                  style={{ width: `${progressMax}%`, left: 0 }}
                />
                <div
                  className="absolute top-0 h-full w-0.5 bg-gray-400"
                  style={{ left: `${(req.min / (req.max * 1.2)) * 100}%` }}
                />
              </div>
              {hasIssue && (
                <p className="text-xs text-red-600 mt-1 animate-fade-in">
                  {current < req.min ? `⚠ 还差 ${req.min - current} 个` : `⚠ 超出 ${current - req.max} 个`}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
