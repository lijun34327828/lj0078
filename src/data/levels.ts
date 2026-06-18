import { Level } from '@/types';

export const levels: Level[] = [
  {
    id: 'level-1',
    levelNumber: 1,
    scene: '居家客厅',
    sceneEmoji: '🏠',
    sceneDescription: '温馨舒适的居家氛围，适合淡雅清新的花束',
    gridCols: 3,
    gridRows: 8,
    requirements: {
      main: { min: 2, max: 4 },
      leaf: { min: 2, max: 5 },
      decoration: { min: 1, max: 3 },
    },
  },
  {
    id: 'level-2',
    levelNumber: 2,
    scene: '浪漫婚礼',
    sceneEmoji: '💒',
    sceneDescription: '神圣浪漫的婚礼殿堂，需要饱满华丽的新娘花束',
    gridCols: 9,
    gridRows: 8,
    requirements: {
      main: { min: 10, max: 18 },
      leaf: { min: 8, max: 15 },
      decoration: { min: 5, max: 10 },
    },
  },
  {
    id: 'level-3',
    levelNumber: 3,
    scene: '生日派对',
    sceneEmoji: '🎉',
    sceneDescription: '欢乐热闹的生日派对，活泼缤纷的花束最受欢迎',
    gridCols: 9,
    gridRows: 8,
    requirements: {
      main: { min: 8, max: 15 },
      leaf: { min: 6, max: 12 },
      decoration: { min: 4, max: 8 },
    },
  },
  {
    id: 'level-4',
    levelNumber: 4,
    scene: '新春佳节',
    sceneEmoji: '🧧',
    sceneDescription: '喜庆热闹的春节氛围，红红火火的年花必不可少',
    gridCols: 9,
    gridRows: 8,
    requirements: {
      main: { min: 12, max: 20 },
      leaf: { min: 10, max: 18 },
      decoration: { min: 6, max: 12 },
    },
  },
  {
    id: 'level-5',
    levelNumber: 5,
    scene: '情人节',
    sceneEmoji: '💝',
    sceneDescription: '浪漫甜蜜的二人世界，表达爱意的专属花束',
    gridCols: 3,
    gridRows: 8,
    requirements: {
      main: { min: 3, max: 6 },
      leaf: { min: 2, max: 4 },
      decoration: { min: 2, max: 5 },
    },
  },
  {
    id: 'level-6',
    levelNumber: 6,
    scene: '毕业典礼',
    sceneEmoji: '🎓',
    sceneDescription: '青春洋溢的毕业时刻，朝气蓬勃的花束送去祝福',
    gridCols: 9,
    gridRows: 8,
    requirements: {
      main: { min: 9, max: 16 },
      leaf: { min: 7, max: 14 },
      decoration: { min: 5, max: 9 },
    },
  },
];

export const getCurrentLevel = (index: number): Level => {
  return levels[Math.min(index, levels.length - 1)];
};

export const hasNextLevel = (index: number): boolean => {
  return index < levels.length - 1;
};
