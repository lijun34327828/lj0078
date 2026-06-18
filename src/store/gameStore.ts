import { create } from 'zustand';
import { GameState, PlacedFlower, JudgeResult, Flower } from '@/types';
import { getCurrentLevel, hasNextLevel, levels } from '@/data/levels';
import { judgeArrangement } from '@/utils/judge';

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
}

const generateId = (): string => {
  return 'placed_' + Math.random().toString(36).slice(2, 11) + Date.now().toString(36);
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

  placeFlower: (flower) => {
    const { placedFlowers, history } = get();
    set({
      history: [...history, [...placedFlowers]],
      placedFlowers: [
        ...placedFlowers.filter((p) => !(p.row === flower.row && p.col === flower.col)),
        { ...flower, id: generateId() },
      ],
      judgeResult: null,
    });
  },

  removePlacedFlower: (placedId) => {
    const { placedFlowers, history } = get();
    const target = placedFlowers.find((p) => p.id === placedId);
    if (!target) return;
    set({
      history: [...history, [...placedFlowers]],
      placedFlowers: placedFlowers.filter((p) => p.id !== placedId),
      judgeResult: null,
    });
  },

  undo: () => {
    const { history, placedFlowers } = get();
    if (history.length === 0) return;
    const newHistory = [...history];
    const previous = newHistory.pop()!;
    set({
      history: newHistory,
      placedFlowers: previous.length === 0 && placedFlowers.length > 0 ? [] : previous,
      judgeResult: null,
    });
  },

  clearAll: () => {
    const { placedFlowers, history } = get();
    if (placedFlowers.length === 0) return;
    set({
      history: [...history, [...placedFlowers]],
      placedFlowers: [],
      judgeResult: null,
    });
  },

  submitJudge: () => {
    const { placedFlowers, currentLevel, completedLevels } = get();
    const level = getCurrentLevel(currentLevel);
    const result: JudgeResult = judgeArrangement(placedFlowers, level);
    const newCompleted = result.passed && !completedLevels.includes(level.id)
      ? [...completedLevels, level.id]
      : completedLevels;
    set({
      isJudging: true,
      judgeResult: result,
      completedLevels: newCompleted,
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
