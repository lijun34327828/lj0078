import { Flower } from '@/types';

export const flowers: Flower[] = [
  {
    id: 'rose',
    name: '玫瑰',
    category: 'main',
    emoji: '🌹',
    color: '#E91E63',
  },
  {
    id: 'tulip',
    name: '郁金香',
    category: 'main',
    emoji: '🌷',
    color: '#FF5722',
  },
  {
    id: 'sunflower',
    name: '向日葵',
    category: 'main',
    emoji: '🌻',
    color: '#FFC107',
  },
  {
    id: 'cherry_blossom',
    name: '樱花',
    category: 'main',
    emoji: '🌸',
    color: '#F8BBD9',
  },
  {
    id: 'hibiscus',
    name: '木槿',
    category: 'main',
    emoji: '🌺',
    color: '#E91E63',
  },
  {
    id: 'eucalyptus',
    name: '尤加利叶',
    category: 'leaf',
    emoji: '🌿',
    color: '#4CAF50',
  },
  {
    id: 'leaf',
    name: '绿叶',
    category: 'leaf',
    emoji: '🍃',
    color: '#8BC34A',
  },
  {
    id: 'fern',
    name: '蕨类叶',
    category: 'leaf',
    emoji: '☘️',
    color: '#689F38',
  },
  {
    id: 'clover',
    name: '三叶草',
    category: 'leaf',
    emoji: '🍀',
    color: '#4CAF50',
  },
  {
    id: 'baby_breath',
    name: '满天星',
    category: 'decoration',
    emoji: '✨',
    color: '#FFFFFF',
  },
  {
    id: 'ribbon',
    name: '丝带',
    category: 'decoration',
    emoji: '🎀',
    color: '#E91E63',
  },
  {
    id: 'sparkle',
    name: '金粉',
    category: 'decoration',
    emoji: '💫',
    color: '#FFC107',
  },
  {
    id: 'heart',
    name: '爱心装饰',
    category: 'decoration',
    emoji: '💕',
    color: '#E91E63',
  },
  {
    id: 'butterfly',
    name: '蝴蝶',
    category: 'decoration',
    emoji: '🦋',
    color: '#9C27B0',
  },
];

export const getFlowerById = (id: string): Flower | undefined => {
  return flowers.find((f) => f.id === id);
};

export const getFlowersByCategory = (category: 'main' | 'leaf' | 'decoration'): Flower[] => {
  return flowers.filter((f) => f.category === category);
};
