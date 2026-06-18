import { useState } from 'react';
import { Flower, Leaf, Sparkles } from 'lucide-react';
import { flowers, getFlowersByCategory } from '@/data/flowers';
import type { FlowerCategory, Flower as FlowerType } from '@/types';

const tabs: { key: FlowerCategory; name: string; icon: typeof Flower }[] = [
  { key: 'main', name: '主花', icon: Flower },
  { key: 'leaf', name: '配叶', icon: Leaf },
  { key: 'decoration', name: '装饰', icon: Sparkles },
];

interface FlowerPanelProps {
  onDragStart?: (flower: FlowerType) => void;
  onDragEnd?: () => void;
}

export default function FlowerPanel({ onDragStart, onDragEnd }: FlowerPanelProps) {
  const [activeTab, setActiveTab] = useState<FlowerCategory>('main');
  const activeFlowers = getFlowersByCategory(activeTab);

  const handleDragStart = (e: React.DragEvent, flower: FlowerType) => {
    e.dataTransfer.setData('application/json', JSON.stringify(flower));
    e.dataTransfer.effectAllowed = 'copy';
    onDragStart?.(flower);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg shadow-black/5 p-5 border border-white flex flex-col h-full max-h-[calc(100vh-200px)]">
      <h3 className="font-display text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
        <span className="w-1 h-6 bg-gradient-to-b from-amber-500 to-rose-500 rounded-full" />
        花材组件
      </h3>

      <div className="flex gap-1 p-1 bg-gray-100 rounded-xl mb-4">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          const count = getFlowersByCategory(tab.key).length;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 py-2 px-2 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1 ${
                isActive
                  ? 'bg-white shadow-sm text-gray-800'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Icon size={14} />
              <span className="hidden sm:inline">{tab.name}</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                isActive ? 'bg-rose-100 text-rose-600' : 'bg-gray-200 text-gray-500'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin pr-1">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {activeFlowers.map((flower) => (
            <div
              key={flower.id}
              draggable
              onDragStart={(e) => handleDragStart(e, flower)}
              onDragEnd={onDragEnd}
              className="group relative bg-gradient-to-br from-gray-50 to-white rounded-xl p-3 border border-gray-100 hover:border-rose-200 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-grab active:cursor-grabbing select-none"
              style={{ backgroundColor: flower.color + '08' }}
            >
              <div className="text-center">
                <div className="text-3xl mb-1 group-hover:scale-110 transition-transform">
                  {flower.emoji}
                </div>
                <p className="text-xs font-medium text-gray-700">{flower.name}</p>
              </div>
              <div
                className="absolute top-1 right-1 w-2 h-2 rounded-full"
                style={{ backgroundColor: flower.color }}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100">
        <p className="text-xs text-gray-400 text-center flex items-center justify-center gap-1">
          <span className="w-1 h-1 rounded-full bg-rose-400" />
          拖拽花材到右侧网格中
          <span className="w-1 h-1 rounded-full bg-rose-400" />
        </p>
      </div>

      <div className="hidden">
        {flowers.map((f) => (
          <span key={f.id} />
        ))}
      </div>
    </div>
  );
}
