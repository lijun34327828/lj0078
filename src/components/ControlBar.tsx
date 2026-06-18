import { Undo2, Trash2, CheckCircle2, SkipForward, RotateCcw } from 'lucide-react';
import { useGameStore } from '@/store/gameStore';
import { getCurrentLevel, hasNextLevel } from '@/data/levels';

export default function ControlBar() {
  const {
    currentLevel,
    placedFlowers,
    history,
    undo,
    clearAll,
    submitJudge,
    nextLevel,
    judgeResult,
    completedLevels,
  } = useGameStore();

  const level = getCurrentLevel(currentLevel);
  const isCompleted = completedLevels.includes(level.id);
  const canUndo = history.length > 0;
  const canClear = placedFlowers.length > 0;
  const canSubmit = placedFlowers.length > 0;
  const canNext = hasNextLevel(currentLevel) && (judgeResult?.passed || isCompleted);

  return (
    <div className="bg-white rounded-2xl shadow-lg shadow-black/5 p-4 border border-white">
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        <button
          onClick={undo}
          disabled={!canUndo}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-full font-medium text-sm transition-all ${
            canUndo
              ? 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-md active:scale-95'
              : 'bg-gray-50 text-gray-300 cursor-not-allowed'
          }`}
        >
          <Undo2 size={16} />
          <span className="hidden sm:inline">撤销</span>
          {canUndo && (
            <span className="text-xs bg-white px-1.5 py-0.5 rounded-full text-gray-500">
              {history.length}
            </span>
          )}
        </button>

        <button
          onClick={clearAll}
          disabled={!canClear}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-full font-medium text-sm transition-all ${
            canClear
              ? 'bg-red-50 text-red-600 hover:bg-red-100 hover:shadow-md active:scale-95 border border-red-100'
              : 'bg-gray-50 text-gray-300 cursor-not-allowed'
          }`}
        >
          <Trash2 size={16} />
          <span className="hidden sm:inline">清空</span>
        </button>

        <div className="w-px h-6 bg-gray-200 mx-1 hidden sm:block" />

        <button
          onClick={submitJudge}
          disabled={!canSubmit}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold text-sm transition-all shadow-lg ${
            canSubmit
              ? 'bg-gradient-to-r from-mint-500 to-emerald-500 text-white hover:from-mint-600 hover:to-emerald-600 hover:shadow-mint-500/30 active:scale-95'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
          }`}
        >
          <CheckCircle2 size={18} />
          提交判定
        </button>

        {canNext && (
          <button
            onClick={nextLevel}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm bg-gradient-to-r from-rose-500 to-pink-500 text-white hover:from-rose-600 hover:to-pink-600 hover:shadow-lg hover:shadow-rose-500/30 transition-all active:scale-95 animate-fade-in"
          >
            <SkipForward size={16} />
            下一关
          </button>
        )}

        {judgeResult?.passed && !hasNextLevel(currentLevel) && (
          <div className="flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm bg-gradient-to-r from-amber-400 to-yellow-400 text-amber-900 animate-bounce-in">
            <RotateCcw size={16} />
            🎉 全部通关！
          </div>
        )}
      </div>
    </div>
  );
}
