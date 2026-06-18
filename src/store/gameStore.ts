import { create } from 'zustand';
import { GameState, PlacedFlower, JudgeResult, Flower } from '@/types';
import { getCurrentLevel, hasNextLevel, levels } from '@/data/levels';
import { judgeArrangement } from '@/utils/judge';
import { calculateStars, loadLevelScore, saveLevelScore } from '@/utils/scoring';

interface GameActions {
  placeFlower: (flower: Omit<PlacedFlower, 'id'>) => void;
  removePlacedFlower: (placedId: string) => void;
  undo: () => void;
  clearAll: () => void;
  submitJudge: () => void;
  closeJudgeResult: () => void;
  nextLevel: () => void;
  goToLevel: (index: number) => void;
  setTouchDraggingFlower: (flower: Flower | null) => void;
  setTouchDragOverCell: (cell: string | null) => void;
  tickTimer: () => void;
  initLevelScores: () => void;
}

const generateId = (): string => {
  return 'placed_' + Math.random().toString(36).slice(2, 11) + Date.now().toString(36);
};

const initScores = (): Record<string, { bestStars: 0 | 1 | 2 | 3; bestTime: number | null }> => {
  const scores: Record<string, { bestStars: 0 | 1 | 2 | 3; bestTime: number | null }> = {};
  levels.forEach((level) => {
    scores[level.id] = { bestStars: 0, bestTime: null };
  });
  return scores;
};

export const useGameStore = create<GameState & GameActions>((set, get) => ({
  currentLevel: 0,
  placedFlowers: [],
  history: [],
  isJudging: false,
  judgeResult: null,
  completedLevels: [],
  touchDraggingFlower: null,
  touchDragOverCell: null,
  startTime: null,
  elapsedTime: 0,
  steps: 0,
  levelScores: initScores(),
  lastScore: null,

  initLevelScores: () => {
    const scores: Record<string, { bestStars: 0 | 1 | 2 | 3; bestTime: number | null }> = {};
    let completed: string[] = [];
    levels.forEach((level) => {
      const record = loadLevelScore(level.id);
      scores[level.id] = record;
      if (record.bestStars > 0) {
        completed.push(level.id);
      }
    });
    set({ levelScores: scores, completedLevels: completed });
  },

  tickTimer: () => {
    const { startTime, isJudging } = get();
    if (!startTime || isJudging) return;
    const now = Date.now();
    const elapsed = Math.floor((now - startTime) / 1000);
    set({ elapsedTime: elapsed });
  },

  placeFlower: (flower) => {
    const { placedFlowers, history, startTime, steps } = get();
    const newStartTime = startTime || Date.now();
    set({
      startTime: newStartTime,
      steps: steps + 1,
      history: [...history, [...placedFlowers]],
      placedFlowers: [
        ...placedFlowers.filter((p) => !(p.row === flower.row && p.col === flower.col)),
        { ...flower, id: generateId() },
      ],
      judgeResult: null,
    });
  },

  removePlacedFlower: (placedId) => {
    const { placedFlowers, history, steps } = get();
    const target = placedFlowers.find((p) => p.id === placedId);
    if (!target) return;
    set({
      steps: steps + 1,
      history: [...history, [...placedFlowers]],
      placedFlowers: placedFlowers.filter((p) => p.id !== placedId),
      judgeResult: null,
    });
  },

  undo: () => {
    const { history, placedFlowers, steps } = get();
    if (history.length === 0) return;
    const newHistory = [...history];
    const previous = newHistory.pop()!;
    set({
      steps: steps + 1,
      history: newHistory,
      placedFlowers: previous.length === 0 && placedFlowers.length > 0 ? [] : previous,
      judgeResult: null,
    });
  },

  clearAll: () => {
    const { placedFlowers, history, steps } = get();
    if (placedFlowers.length === 0) return;
    set({
      steps: steps + 1,
      history: [...history, [...placedFlowers]],
      placedFlowers: [],
      judgeResult: null,
    });
  },

  submitJudge: () => {
    const { placedFlowers, currentLevel, levelScores, elapsedTime, steps } = get();
    const level = getCurrentLevel(currentLevel);
    const result: JudgeResult = judgeArrangement(placedFlowers, level);

    let newLevelScores = { ...levelScores };
    let lastScore = null;

    if (result.passed) {
      const scoreResult = calculateStars(level, elapsedTime, steps);
      lastScore = scoreResult;

      const currentRecord = levelScores[level.id] || { bestStars: 0, bestTime: null };
      const newStars = Math.max(currentRecord.bestStars, scoreResult.stars) as 0 | 1 | 2 | 3;
      const newTime =
        currentRecord.bestTime === null
          ? scoreResult.timeUsed
          : Math.min(currentRecord.bestTime, scoreResult.timeUsed);

      newLevelScores[level.id] = {
        bestStars: newStars,
        bestTime: newTime,
      };

      saveLevelScore(level.id, {
        bestStars: newStars,
        bestTime: newTime,
      });
    }

    set({
      isJudging: true,
      judgeResult: result,
      levelScores: newLevelScores,
      lastScore,
    });
  },

  closeJudgeResult: () => {
    set({
      isJudging: false,
      judgeResult: null,
    });
  },

  nextLevel: () => {
    const { currentLevel } = get();
    if (hasNextLevel(currentLevel)) {
      set({
        currentLevel: currentLevel + 1,
        placedFlowers: [],
        history: [],
        isJudging: false,
        judgeResult: null,
        startTime: null,
        elapsedTime: 0,
        steps: 0,
        lastScore: null,
      });
    }
  },

  goToLevel: (index) => {
    if (index >= 0 && index < levels.length) {
      set({
        currentLevel: index,
        placedFlowers: [],
        history: [],
        isJudging: false,
        judgeResult: null,
        startTime: null,
        elapsedTime: 0,
        steps: 0,
        lastScore: null,
      });
    }
  },

  setTouchDraggingFlower: (flower) => {
    set({ touchDraggingFlower: flower });
  },

  setTouchDragOverCell: (cell) => {
    set({ touchDragOverCell: cell });
  },
}));
