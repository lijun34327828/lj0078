import { useState, useMemo, useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { useGameStore } from '@/store/gameStore';
import { getCurrentLevel } from '@/data/levels';
import { getFlowerById } from '@/data/flowers';
import type { Flower as FlowerType, PlacedFlower } from '@/types';

export default function GridCanvas() {
  const {
    currentLevel,
    placedFlowers,
    placeFlower,
    removePlacedFlower,
    judgeResult,
    touchDraggingFlower,
    setTouchDragOverCell,
    touchDragOverCell,
    setTouchDraggingFlower,
  } = useGameStore();
  const level = getCurrentLevel(currentLevel);
  const [dragOverCell, setDragOverCell] = useState<string | null>(null);
  const [hoveredPlaced, setHoveredPlaced] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const placedMap = useMemo(() => {
    const map = new Map<string, PlacedFlower>();
    for (const p of placedFlowers) {
      map.set(`${p.row}-${p.col}`, p);
    }
    return map;
  }, [placedFlowers]);

  const issueCategories = useMemo(() => {
    if (!judgeResult || judgeResult.passed) return new Set<string>();
    return new Set(judgeResult.issues.map((i) => i.category));
  }, [judgeResult]);

  const handleDragOver = (e: React.DragEvent, row: number, col: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
    setDragOverCell(`${row}-${col}`);
  };

  const handleDragLeave = () => {
    setDragOverCell(null);
  };

  const handleDrop = (e: React.DragEvent, row: number, col: number) => {
    e.preventDefault();
    setDragOverCell(null);
    try {
      const data = e.dataTransfer.getData('application/json');
      if (!data) return;
      const flower: FlowerType = JSON.parse(data);
      placeFlower({
        flowerId: flower.id,
        category: flower.category,
        row,
        col,
      });
    } catch (err) {
      console.error('Drop error:', err);
    }
  };

  const getCellFromPoint = (clientX: number, clientY: number): { row: number; col: number } | null => {
    const el = document.elementFromPoint(clientX, clientY) as HTMLElement | null;
    if (!el) return null;
    const cellEl = el.closest('[data-row][data-col]') as HTMLElement | null;
    if (!cellEl) return null;
    const row = parseInt(cellEl.dataset.row || '', 10);
    const col = parseInt(cellEl.dataset.col || '', 10);
    if (isNaN(row) || isNaN(col)) return null;
    return { row, col };
  };

  useEffect(() => {
    const handleTouchMove = (e: TouchEvent) => {
      if (!touchDraggingFlower) return;
      e.preventDefault();
      const touch = e.touches[0];
      const cell = getCellFromPoint(touch.clientX, touch.clientY);
      if (cell) {
        setTouchDragOverCell(`${cell.row}-${cell.col}`);
      } else {
        setTouchDragOverCell(null);
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (!touchDraggingFlower) return;
      const touch = e.changedTouches[0];
      const cell = getCellFromPoint(touch.clientX, touch.clientY);
      if (cell) {
        placeFlower({
          flowerId: touchDraggingFlower.id,
          category: touchDraggingFlower.category,
          row: cell.row,
          col: cell.col,
        });
      }
      setTouchDragOverCell(null);
      setTouchDraggingFlower(null);
    };

    const handleTouchCancel = () => {
      setTouchDragOverCell(null);
      setTouchDraggingFlower(null);
    };

    if (touchDraggingFlower) {
      window.addEventListener('touchmove', handleTouchMove, { passive: false });
      window.addEventListener('touchend', handleTouchEnd);
      window.addEventListener('touchcancel', handleTouchCancel);
    }

    return () => {
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('touchcancel', handleTouchCancel);
    };
  }, [touchDraggingFlower, setTouchDragOverCell, setTouchDraggingFlower, placeFlower]);

  const getCellStyle = (row: number, col: number): string => {
    const key = `${row}-${col}`;
    const isOver = dragOverCell === key || touchDragOverCell === key;
    const placed = placedMap.get(key);
    const hasIssue = placed && issueCategories.has(placed.category);

    let base = 'relative border transition-all duration-200 flex items-center justify-center aspect-square';

    if (isOver) {
      base += ' grid-cell-highlight';
    } else if (hasIssue) {
      base += ' bg-red-50 border-red-300';
    } else {
      base += ' bg-white/60 border-gray-200 hover:bg-white';
    }

    if (level.gridCols === 9) {
      base += ' rounded-sm';
    } else {
      base += ' rounded-lg';
    }

    return base;
  };

  const totalCells = level.gridCols * level.gridRows;
  const placedCount = placedFlowers.length;
  const usagePercent = Math.round((placedCount / totalCells) * 100);

  return (
    <div className="bg-white rounded-2xl shadow-lg shadow-black/5 p-5 border border-white flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-lg font-bold text-gray-800 flex items-center gap-2">
          <span className="w-1 h-6 bg-gradient-to-b from-mint-500 to-amber-500 rounded-full" />
          花束画布
        </h3>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span className="bg-gray-100 px-2 py-1 rounded-md font-medium">
            {level.gridCols} × {level.gridRows} 网格
          </span>
          <span className={`px-2 py-1 rounded-md font-medium ${
            usagePercent > 80 ? 'bg-mint-100 text-mint-700' : 'bg-gray-100'
          }`}>
            已用 {placedCount}/{totalCells}
          </span>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-rose-50/50 via-cream-50 to-mint-50/50 rounded-xl p-4 border border-gray-100 overflow-auto">
        <div
          ref={gridRef}
          className="grid gap-1"
          style={{
            gridTemplateColumns: `repeat(${level.gridCols}, minmax(0, 1fr))`,
            width: level.gridCols === 9 ? '100%' : '70%',
            maxWidth: level.gridCols === 9 ? '640px' : '300px',
          }}
        >
          {Array.from({ length: level.gridRows }).map((_, row) =>
            Array.from({ length: level.gridCols }).map((_, col) => {
              const key = `${row}-${col}`;
              const placed = placedMap.get(key);
              const flower = placed ? getFlowerById(placed.flowerId) : null;
              const isHovered = hoveredPlaced === placed?.id;
              const hasIssue = placed && issueCategories.has(placed.category);

              return (
                <div
                  key={key}
                  data-row={row}
                  data-col={col}
                  className={getCellStyle(row, col)}
                  onDragOver={(e) => handleDragOver(e, row, col)}
                  onDragLeave={handleDragLeave}
                  onDrop={(e) => handleDrop(e, row, col)}
                >
                  {flower && (
                    <div
                      className={`relative w-full h-full flex items-center justify-center animate-bounce-in cursor-pointer group ${
                        isHovered ? 'scale-110' : ''
                      }`}
                      onMouseEnter={() => setHoveredPlaced(placed.id)}
                      onMouseLeave={() => setHoveredPlaced(null)}
                      onClick={() => removePlacedFlower(placed.id)}
                    >
                      <span
                        className={`text-2xl md:text-3xl transition-all ${
                          hasIssue ? 'animate-pulse' : ''
                        }`}
                        style={{
                          filter: hasIssue
                            ? 'drop-shadow(0 0 4px rgba(239, 68, 68, 0.6))'
                            : 'drop-shadow(0 1px 2px rgba(0,0,0,0.1))',
                        }}
                      >
                        {flower.emoji}
                      </span>
                      <div
                        className={`absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-white transition-all ${
                          isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
                        }`}
                      >
                        <X size={10} />
                      </div>
                    </div>
                  )}
                  {!flower && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className={`w-2 h-2 rounded-full transition-opacity ${
                        dragOverCell === key || touchDragOverCell === key ? 'opacity-0' : 'opacity-20'
                      } bg-gray-300`} />
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      <p className="text-xs text-gray-400 text-center mt-3">
        提示：点击已放置的花材可将其移除
      </p>
    </div>
  );
}
