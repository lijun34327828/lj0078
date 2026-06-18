## 1. 架构设计

```mermaid
graph TD
    A["React 前端应用"] --> B["状态管理层 (Zustand)"]
    B --> C["游戏核心逻辑模块"]
    C --> D["花材数据模块"]
    C --> E["关卡数据模块"]
    C --> F["合规判定引擎"]
    A --> G["UI组件层"]
    G --> H["花材面板组件"]
    G --> I["网格画布组件"]
    G --> J["操作控制组件"]
    G --> K["判定结果弹窗组件"]
```

## 2. 技术描述

- **前端框架**：React@18 + TypeScript
- **构建工具**：Vite
- **样式方案**：TailwindCSS@3
- **状态管理**：Zustand
- **拖拽方案**：原生 HTML5 Drag & Drop API（无需额外依赖）
- **图标库**：Lucide React
- **后端**：无（纯前端单页应用，所有数据本地Mock）

## 3. 路由定义

| 路由 | 用途 |
|-------|---------|
| / | 游戏主页面，包含所有游戏功能 |

## 4. 数据模型

### 4.1 花材类型定义

```typescript
// 花材类别
type FlowerCategory = 'main' | 'leaf' | 'decoration'; // 主花 / 配叶 / 装饰花

// 花材定义
interface Flower {
  id: string;
  name: string;
  category: FlowerCategory;
  emoji: string;      // 花材展示图标
  color: string;      // 花材主题色
}
```

### 4.2 关卡定义

```typescript
// 数量范围要求
interface RangeRequirement {
  min: number;
  max: number;
}

// 关卡定义
interface Level {
  id: string;
  levelNumber: number;
  scene: string;              // 场景名称，如"婚礼"
  sceneEmoji: string;         // 场景图标
  sceneDescription: string;   // 场景描述
  gridCols: number;           // 网格列数 (9 或 3)
  gridRows: number;           // 网格行数 (8)
  requirements: {
    main: RangeRequirement;       // 主花数量要求
    leaf: RangeRequirement;       // 配叶数量要求
    decoration: RangeRequirement; // 装饰花数量要求
  };
}
```

### 4.3 放置项定义

```typescript
// 画布上已放置的花材项
interface PlacedFlower {
  id: string;           // 放置实例唯一ID
  flowerId: string;     // 关联花材ID
  category: FlowerCategory;
  row: number;          // 所在网格行
  col: number;          // 所在网格列
}
```

### 4.4 游戏状态

```typescript
interface GameState {
  currentLevel: number;        // 当前关卡索引
  placedFlowers: PlacedFlower[]; // 画布上已放置的花材
  history: PlacedFlower[][];    // 操作历史（用于撤销）
  isJudging: boolean;          // 是否正在判定
  judgeResult: JudgeResult | null; // 判定结果
  completedLevels: string[];   // 已通关关卡ID列表
}
```

### 4.5 判定结果

```typescript
interface JudgeResult {
  passed: boolean;
  issues: {
    category: FlowerCategory;
    categoryName: string;
    current: number;
    requiredMin: number;
    requiredMax: number;
    message: string;
  }[];
}
```

## 5. 核心功能模块

### 5.1 合规判定引擎
- 输入：当前关卡 requirements + placedFlowers
- 统计：按 category 分类统计数量
- 校验：每个类别数量是否在 [min, max] 范围内
- 输出：JudgeResult，包含所有不满足要求的类别详情

### 5.2 操作历史管理
- 每次放置花材：push 当前状态到 history
- 撤销操作：pop history，恢复上一状态
- 清空操作：清空 placedFlowers，保留 history 用于重做（可选）

### 5.3 拖拽交互
- 花材面板：draggable=true，携带 flower 数据
- 网格单元格：ondragover 高亮，ondrop 放置花材
- 放置时生成唯一 PlacedFlower 实例
