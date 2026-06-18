import { useEffect, useMemo } from 'react';
import { X, CheckCircle2, XCircle, ArrowRight, AlertTriangle, Clock, Footprints, Star } from 'lucide-react';
import { useGameStore } from '@/store/gameStore';
import { hasNextLevel, getCurrentLevel } from '@/data/levels';
import { formatTime } from '@/utils/scoring';

const CONFETTI_COLORS = ['#ec4899', '#f472b6', '#22c55e', '#4ade80', '#facc15', '#f59e0b', '#a78bfa', '#60a5fa'];

export default function JudgeResultModal() {
  const { isJudging, judgeResult, closeJudgeResult, nextLevel, currentLevel, lastScore, levelScores } = useGameStore();

  const level = getCurrentLevel(currentLevel);
  const bestRecord = levelScores[level.id];
  const isNewBest = lastScore && bestRecord && lastScore.timeUsed === bestRecord.bestTime && lastScore.stars === bestRecord.bestStars;

  const confettiPieces = useMemo(() => {
    if (!judgeResult?.passed) return [];
    return Array.from({ length: 40 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 2 + Math.random() * 2,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      size: 6 + Math.random() * 8,
      shape: Math.random() > 0.5 ? 'rounded-full' : 'rounded-sm',
    }));
  }, [judgeResult]);

  useEffect(() => {
    if (!isJudging) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        closeJudgeResult();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isJudging, closeJudgeResult]);

  if (!isJudging || !judgeResult) return null;

  const passed = judgeResult.passed;
  const canNext = hasNextLevel(currentLevel);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={closeJudgeResult}
    >
      {passed && confettiPieces.map((p) => (
        <div
          key={p.id}
          className={`confetti-piece ${p.shape} animate-confetti-fall`}
          style={{
            left: `${p.left}%`,
            backgroundColor: p.color,
            width: p.size,
            height: p.size,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}

      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

      <div
        className={`relative bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-bounce-in ${
          !passed ? 'animate-shake' : ''
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={`h-32 flex items-center justify-center ${
            passed
              ? 'bg-gradient-to-br from-mint-400 via-emerald-400 to-mint-500'
              : 'bg-gradient-to-br from-rose-400 via-red-400 to-rose-500'
          }`}
        >
          <div className={`w-20 h-20 rounded-full bg-white/20 backdrop-blur flex items-center justify-center ${
            passed ? 'animate-bounce-in' : ''
          }`}>
            {passed ? (
              <CheckCircle2 size={48} className="text-white" strokeWidth={2.5} />
            ) : (
              <XCircle size={48} className="text-white" strokeWidth={2.5} />
            )}
          </div>
          <button
            onClick={closeJudgeResult}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white hover:bg-white/30 transition-all"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6">
          <h3 className={`font-display text-2xl font-bold text-center mb-2 ${
            passed ? 'text-mint-600' : 'text-rose-600'
          }`}>
            {passed ? '🎉 搭配完美！' : '❌ 搭配未达标'}
          </h3>
          <p className="text-center text-gray-500 text-sm mb-5">
            {passed ? '恭喜你顺利通关本关！' : '请根据下方提示调整你的搭配'}
          </p>

          {passed && lastScore && (
            <div className="mb-5 space-y-3">
              <div className="flex justify-center gap-2 py-2">
                {[1, 2, 3].map((star) => (
                  <Star
                    key={star}
                    size={36}
                    className={`transition-all duration-500 ${
                      star <= lastScore.stars
                        ? 'text-yellow-400 drop-shadow-lg scale-110'
                        : 'text-gray-200'
                    }`}
                    fill={star <= lastScore.stars ? 'currentColor' : 'none'}
                    style={{ animationDelay: `${star * 0.2}s` }}
                  />
                ))}
              </div>
              {isNewBest && (
                <p className="text-center text-yellow-500 font-semibold text-sm animate-pulse">
                  🏆 新纪录！
                </p>
              )}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-blue-50 rounded-xl p-3 text-center">
                  <div className="flex items-center justify-center gap-1 text-blue-400 text-xs mb-1">
                    <Clock size={14} />
                    通关用时
                  </div>
                  <div className="font-display text-xl font-bold text-blue-600">
                    {formatTime(lastScore.timeUsed)}
                  </div>
                </div>
                <div className="bg-purple-50 rounded-xl p-3 text-center">
                  <div className="flex items-center justify-center gap-1 text-purple-400 text-xs mb-1">
                    <Footprints size={14} />
                    操作步数
                  </div>
                  <div className="font-display text-xl font-bold text-purple-600">
                    {lastScore.steps}
                  </div>
                </div>
              </div>
            </div>
          )}

          {!passed && judgeResult.issues.length > 0 && (
            <div className="space-y-2 mb-5">
              {judgeResult.issues.map((issue, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3 bg-red-50 border border-red-100 rounded-xl animate-fade-in"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <AlertTriangle size={18} className="text-red-500 flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-red-700">{issue.categoryName}</p>
                    <p className="text-xs text-red-600 mt-0.5">{issue.message}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full">
                        当前: {issue.current}
                      </span>
                      <span className="text-xs text-gray-400">→</span>
                      <span className="text-xs bg-mint-100 text-mint-700 px-2 py-0.5 rounded-full">
                        需要: {issue.requiredMin}~{issue.requiredMax}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="flex gap-3">
            <button
              onClick={closeJudgeResult}
              className="flex-1 py-3 rounded-full font-semibold bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all"
            >
              继续调整
            </button>
            {passed && canNext && (
              <button
                onClick={() => {
                  closeJudgeResult();
                  nextLevel();
                }}
                className="flex-1 py-3 rounded-full font-semibold bg-gradient-to-r from-rose-500 to-pink-500 text-white hover:from-rose-600 hover:to-pink-600 hover:shadow-lg hover:shadow-rose-500/30 transition-all flex items-center justify-center gap-1"
              >
                下一关 <ArrowRight size={16} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
