import { PlacedFlower, Level, JudgeResult, JudgeIssue, FlowerCategory } from '@/types';

const CATEGORY_NAMES: Record<FlowerCategory, string> = {
  main: '主花',
  leaf: '配叶',
  decoration: '装饰花',
};

export const countByCategory = (placed: PlacedFlower[]): Record<FlowerCategory, number> => {
  const counts: Record<FlowerCategory, number> = {
    main: 0,
    leaf: 0,
    decoration: 0,
  };
  for (const p of placed) {
    counts[p.category]++;
  }
  return counts;
};

export const judgeArrangement = (placed: PlacedFlower[], level: Level): JudgeResult => {
  const counts = countByCategory(placed);
  const issues: JudgeIssue[] = [];

  const categories: FlowerCategory[] = ['main', 'leaf', 'decoration'];
  for (const cat of categories) {
    const req = level.requirements[cat];
    const current = counts[cat];
    if (current < req.min) {
      issues.push({
        category: cat,
        categoryName: CATEGORY_NAMES[cat],
        current,
        requiredMin: req.min,
        requiredMax: req.max,
        message: `${CATEGORY_NAMES[cat]}数量不足：当前 ${current} 个，至少需要 ${req.min} 个`,
      });
    } else if (current > req.max) {
      issues.push({
        category: cat,
        categoryName: CATEGORY_NAMES[cat],
        current,
        requiredMin: req.min,
        requiredMax: req.max,
        message: `${CATEGORY_NAMES[cat]}数量过多：当前 ${current} 个，最多允许 ${req.max} 个`,
      });
    }
  }

  return {
    passed: issues.length === 0,
    issues,
  };
};
