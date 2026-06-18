export type FlowerCategory = 'main' | 'leaf' | 'decoration';

export interface Flower {
  id: string;
  name: string;
  category: FlowerCategory;
  emoji: string;
  color: string;
}

export interface RangeRequirement {
  min: number;
  max: number;
}

export interface Level {
  id: string;
  levelNumber: number;
  scene: string;
  sceneEmoji: string;
  sceneDescription: string;
  gridCols: number;
  gridRows: number;
  requirements: {
    main: RangeRequirement;
    leaf: RangeRequirement;
    decoration: RangeRequirement;
  };
}

export interface PlacedFlower {
  id: string;
  flowerId: string;
  category: FlowerCategory;
  row: number;
  col: number;
}

export interface JudgeIssue {
  category: FlowerCategory;
  categoryName: string;
  current: number;
  requiredMin: number;
  requiredMax: number;
  message: string;
}

export interface JudgeResult {
  passed: boolean;
  issues: JudgeIssue[];
}

export interface LevelScoreRecord {
  bestStars: 0 | 1 | 2 | 3;
  bestTime: number | null;
}

export interface GameState {
  currentLevel: number;
  placedFlowers: PlacedFlower[];
  history: PlacedFlower[][];
  isJudging: boolean;
  judgeResult: JudgeResult | null;
  completedLevels: string[];
  touchDraggingFlower: Flower | null;
  touchDragOverCell: string | null;
  startTime: number | null;
  elapsedTime: number;
  steps: number;
  levelScores: Record<string, LevelScoreRecord>;
  lastScore: { stars: 1 | 2 | 3; timeUsed: number; steps: number } | null;
}
