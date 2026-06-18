import { Level } from '@/types';

export interface ScoreResult {
  stars: 1 | 2 | 3;
  timeUsed: number;
  steps: number;
}

export interface LevelScoreRecord {
  bestStars: 0 | 1 | 2 | 3;
  bestTime: number | null;
}

const STORAGE_KEY_PREFIX = 'floral_arranger_score_';

export const getLevelScoreKey = (levelId: string): string => {
  return `${STORAGE_KEY_PREFIX}${levelId}`;
};

export const loadLevelScore = (levelId: string): LevelScoreRecord => {
  try {
    const raw = localStorage.getItem(getLevelScoreKey(levelId));
    if (!raw) return { bestStars: 0, bestTime: null };
    const parsed = JSON.parse(raw) as LevelScoreRecord;
    return {
      bestStars: parsed.bestStars || 0,
      bestTime: typeof parsed.bestTime === 'number' ? parsed.bestTime : null,
    };
  } catch {
    return { bestStars: 0, bestTime: null };
  }
};

export const saveLevelScore = (levelId: string, record: LevelScoreRecord): void => {
  try {
    localStorage.setItem(getLevelScoreKey(levelId), JSON.stringify(record));
  } catch {
    // ignore
  }
};

const computeStepBaseline = (level: Level): number => {
  const { main, leaf, decoration } = level.requirements;
  const minTotal = main.min + leaf.min + decoration.min;
  return Math.max(minTotal * 2, 10);
};

const computeTimeBaseline = (level: Level): number => {
  const { main, leaf, decoration } = level.requirements;
  const minTotal = main.min + leaf.min + decoration.min;
  return Math.max(minTotal * 8, 30);
};

export const calculateStars = (
  level: Level,
  timeUsed: number,
  steps: number
): ScoreResult => {
  const stepBaseline = computeStepBaseline(level);
  const timeBaseline = computeTimeBaseline(level);

  const stepRatio = steps / stepBaseline;
  const timeRatio = timeUsed / timeBaseline;

  const stepScore = stepRatio <= 1 ? 1 : Math.max(0, 1 - (stepRatio - 1) * 0.5);
  const timeScore = timeRatio <= 1 ? 1 : Math.max(0, 1 - (timeRatio - 1) * 0.3);
  const combined = (stepScore + timeScore) / 2;

  let stars: 1 | 2 | 3 = 1;
  if (combined >= 0.85) {
    stars = 3;
  } else if (combined >= 0.55) {
    stars = 2;
  }

  return {
    stars,
    timeUsed,
    steps,
  };
};

export const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};
